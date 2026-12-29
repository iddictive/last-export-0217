// Genuine browser ES-module Web Worker for the Rust GLB -> KAW1 Asset Pipeline.
// 100% standalone (zero shared `src/` imports -> zero Safari WebKit COEP cache hazards).
// Loads `public/kadr-pkg/kadr_web.js` once, parses GLB in Rust WASM into the 16B-aligned
// `KAW1` binary wire buffer, decodes embedded images off-thread via `createImageBitmap`,
// and transfers ONE `ArrayBuffer` + `ImageBitmap[]` back to main thread with ZERO copies.

export const KAW1_MAGIC = 0x3157414b; // "KAW1" little-endian u32
export const KAW1_VERSION = 1;
export const KAW1_HEADER_BYTES = 32;

const textDecoder = new TextDecoder('utf-8');

function nowMs() {
  return typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now();
}

function appendWorkerCacheBust(url) {
  if (typeof url !== 'string' || !url) return url;
  if (/^(?:data:|blob:|file:)/i.test(url)) return url;
  if (url.includes('worker=')) return url;
  return `${url}${url.includes('?') ? '&' : '?'}worker=1`;
}

function resolveDefaultPackageUrls(msg = {}) {
  const rawBase = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || './';
  const selfHref = typeof self !== 'undefined' && self.location?.href ? self.location.href : '';
  let baseDir = '';
  if (selfHref) {
    if (rawBase === './' || rawBase === '.') {
      const markerIdx = selfHref.match(/\/assets\//)?.index ?? -1;
      const srcIdx = selfHref.match(/\/src\//)?.index ?? -1;
      const cut = markerIdx !== -1 ? markerIdx + 1 : (srcIdx !== -1 ? srcIdx + 1 : -1);
      baseDir = cut !== -1 ? selfHref.slice(0, cut) : new URL('./', selfHref).href;
    } else {
      baseDir = new URL(rawBase, selfHref).href;
    }
  }
  const pkgUrl = msg.pkgUrl || (baseDir ? new URL('kadr-pkg/kadr_web.js', baseDir).href : './kadr-pkg/kadr_web.js');
  const wasmUrl = msg.wasmUrl || (baseDir ? new URL('kadr-pkg/kadr_web_bg.wasm', baseDir).href : './kadr-pkg/kadr_web_bg.wasm');
  return { pkgUrl, wasmUrl };
}

/**
 * Parses the 32-byte `KAW1` header and UTF-8 JSON manifest from an ArrayBuffer or Uint8Array.
 * Performs ZERO copies on the binary payload section.
 *
 * @param {ArrayBuffer|ArrayBufferView} input
 */
export function parseKaw1Header(input) {
  const bytes = input instanceof Uint8Array
    ? input
    : (input instanceof ArrayBuffer
      ? new Uint8Array(input)
      : (ArrayBuffer.isView(input)
        ? new Uint8Array(input.buffer, input.byteOffset, input.byteLength)
        : null));

  if (!bytes || bytes.byteLength < KAW1_HEADER_BYTES) {
    throw new Error(`Invalid KAW1 buffer: expected >= ${KAW1_HEADER_BYTES} bytes, got ${bytes?.byteLength ?? 0}`);
  }

  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const magic = dv.getUint32(0, true);
  if (magic !== KAW1_MAGIC) {
    throw new Error(`Invalid KAW1 magic: 0x${magic.toString(16)} (expected 0x${KAW1_MAGIC.toString(16)})`);
  }
  const version = dv.getUint32(4, true);
  if (version !== KAW1_VERSION) {
    throw new Error(`Unsupported KAW1 version: ${version}`);
  }
  const flags = dv.getUint32(8, true);
  const metaOffset = dv.getUint32(12, true);
  const metaByteLen = dv.getUint32(16, true);
  const binOffset = dv.getUint32(20, true);
  const binByteLen = dv.getUint32(24, true);
  const totalByteLen = dv.getUint32(28, true);

  if (metaOffset < KAW1_HEADER_BYTES || metaOffset + metaByteLen > bytes.byteLength) {
    throw new Error(`KAW1 metadata slice out of bounds (${metaOffset}+${metaByteLen} > ${bytes.byteLength})`);
  }
  if (binOffset + binByteLen > bytes.byteLength || totalByteLen > bytes.byteLength) {
    throw new Error(`KAW1 binary section out of bounds (${binOffset}+${binByteLen} > ${bytes.byteLength})`);
  }

  const metaJson = textDecoder.decode(bytes.subarray(metaOffset, metaOffset + metaByteLen));
  const manifest = JSON.parse(metaJson);

  return {
    header: {
      magic,
      version,
      flags,
      hasSkinned: (flags & 1) !== 0,
      hasImages: (flags & 2) !== 0,
      metaOffset,
      metaByteLen,
      binOffset,
      binByteLen,
      totalByteLen,
    },
    manifest,
  };
}

function toStandaloneArrayBuffer(u8) {
  if (u8 instanceof ArrayBuffer) return u8;
  if (ArrayBuffer.isView(u8)) {
    if (u8.byteOffset === 0 && u8.byteLength === u8.buffer.byteLength) {
      return u8.buffer;
    }
    return u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength);
  }
  throw new Error('Expected Uint8Array or ArrayBuffer from parse_glb_to_wire');
}

function closeBitmaps(list) {
  for (let i = 0; i < list.length; i++) {
    const bmp = list[i];
    if (bmp && typeof bmp.close === 'function') {
      try { bmp.close(); } catch { /* ignore */ }
    }
  }
}

const EXTERNAL_BLOB_CACHE_MAX_ENTRIES = 256;
const EXTERNAL_BLOB_CACHE_MAX_BYTES = 48 * 1024 * 1024;

function resolveExternalImageUri(rawUri, assetUrl) {
  if (typeof rawUri !== 'string' || !rawUri) return '';
  if (/^(?:https?:|data:|blob:)/i.test(rawUri)) return rawUri;
  const origin =
    typeof self !== 'undefined' && self.location?.origin && self.location.origin !== 'null'
      ? self.location.origin
      : '';
  if (rawUri.startsWith('/')) {
    return origin ? `${origin}${rawUri}` : rawUri;
  }
  const baseHref =
    assetUrl && /^https?:/i.test(assetUrl)
      ? assetUrl
      : (origin && assetUrl
        ? `${origin}${assetUrl.startsWith('/') ? '' : '/'}${assetUrl}`
        : (typeof self !== 'undefined' && self.location?.href ? self.location.href : ''));
  if (baseHref) {
    try { return new URL(rawUri, baseHref).href; } catch { /* fall through */ }
  }
  return rawUri;
}

function createExternalBlobCache(maxEntries = EXTERNAL_BLOB_CACHE_MAX_ENTRIES, maxBytes = EXTERNAL_BLOB_CACHE_MAX_BYTES) {
  const map = new Map();
  const inFlight = new Map();
  let totalBytes = 0;

  function getCached(key) {
    const entry = map.get(key);
    if (!entry) return null;
    map.delete(key);
    map.set(key, entry);
    return entry.blob;
  }

  function putCached(key, blob) {
    const size = Number(blob?.size) || 0;
    if (size <= 0 || size > maxBytes) return;
    const prev = map.get(key);
    if (prev) {
      totalBytes = Math.max(0, totalBytes - prev.size);
      map.delete(key);
    }
    map.set(key, { blob, size });
    totalBytes += size;
    while (map.size > maxEntries || totalBytes > maxBytes) {
      const oldestKey = map.keys().next().value;
      if (oldestKey === undefined) break;
      const oldest = map.get(oldestKey);
      map.delete(oldestKey);
      totalBytes = Math.max(0, totalBytes - (oldest?.size || 0));
    }
  }

  async function fetchBlobDedup(resolvedUri, fetchFn, BlobCtor, mimeType) {
    const cached = getCached(resolvedUri);
    if (cached) return { blob: cached, cacheHit: true };

    let pending = inFlight.get(resolvedUri);
    if (pending) {
      const blob = await pending;
      return { blob, cacheHit: true };
    }

    pending = (async () => {
      const res = await fetchFn(resolvedUri, { credentials: 'same-origin' });
      if (!res?.ok) {
        throw new Error(`HTTP ${res?.status ?? 0} fetching image ${resolvedUri}`);
      }
      let blob;
      if (typeof res.blob === 'function') {
        blob = await res.blob();
      } else if (typeof res.arrayBuffer === 'function' && BlobCtor) {
        const ab = await res.arrayBuffer();
        blob = new BlobCtor([ab], { type: res.headers?.get?.('content-type') || mimeType || 'image/webp' });
      } else {
        throw new Error(`Unsupported fetch response for ${resolvedUri}`);
      }
      putCached(resolvedUri, blob);
      return blob;
    })();

    inFlight.set(resolvedUri, pending);
    try {
      const blob = await pending;
      return { blob, cacheHit: false };
    } finally {
      if (inFlight.get(resolvedUri) === pending) {
        inFlight.delete(resolvedUri);
      }
    }
  }

  return { fetchBlobDedup, clear: () => { map.clear(); inFlight.clear(); totalBytes = 0; } };
}

async function decodeKaw1Images(wireBuffer, imageEntries, isCancelled, ctx) {
  const { deps, fetchFn, blobCache, assetUrl, skipUriSet } = ctx;
  const createBitmap = deps.createImageBitmap ?? (typeof globalThis.createImageBitmap === 'function' ? globalThis.createImageBitmap : null);
  const BlobCtor = deps.Blob ?? (typeof globalThis.Blob === 'function' ? globalThis.Blob : null);
  const count = Array.isArray(imageEntries) ? imageEntries.length : 0;
  const bitmaps = new Array(count).fill(null);
  const images = new Array(count);
  let decodedCount = 0;
  let externalCount = 0;
  let externalCacheHits = 0;

  if (count === 0) {
    return { bitmaps, images, decodedCount: 0, externalCount: 0, externalCacheHits: 0 };
  }

  const isSafari = typeof navigator !== 'undefined' &&
    /Safari\//.test(navigator.userAgent || '') &&
    !/Chrome|Chromium|Edg|OPR|Firefox/i.test(navigator.userAgent || '');
  const concurrency = isSafari ? 4 : 6;
  let cursor = 0;

  async function workerLoop() {
    while (cursor < count) {
      if (isCancelled()) return;
      const idx = cursor++;
      const entry = imageEntries[idx];
      const byteOffset = entry?.byteOffset | 0;
      const byteLen = entry?.byteLen | 0;
      const rawUri = typeof entry?.uri === 'string' && entry.uri.length > 0 ? entry.uri : '';
      const resolvedUri = rawUri ? resolveExternalImageUri(rawUri, assetUrl) : '';
      const isExternal = byteLen <= 0 && resolvedUri.length > 0;
      const mimeType = entry?.mimeType || (resolvedUri.endsWith('.webp') ? 'image/webp' : 'image/png');
      const srgb = entry?.srgb !== false;
      const baseMeta = {
        index: idx,
        name: entry?.name || `image_${idx}`,
        mimeType,
        srgb,
        dedupKey: entry?.dedupKey || '',
        uri: rawUri || null,
        resolvedUri: resolvedUri || null,
        external: isExternal,
        byteOffset,
        byteLen,
        width: 0,
        height: 0,
        decoded: false,
        cacheHit: false,
        skipped: false,
        fallbackReason: null,
      };

      if (isExternal) externalCount++;

      if (isExternal && skipUriSet && (skipUriSet.has(rawUri) || skipUriSet.has(resolvedUri))) {
        baseMeta.skipped = true;
        images[idx] = baseMeta;
        continue;
      }

      if (!isExternal && (byteLen <= 0 || byteOffset < 0 || byteOffset + byteLen > wireBuffer.byteLength)) {
        baseMeta.fallbackReason = 'empty-or-oob-slice';
        images[idx] = baseMeta;
        continue;
      }

      if (!createBitmap || (!isExternal && !BlobCtor)) {
        baseMeta.fallbackReason = 'createImageBitmap-unavailable';
        images[idx] = baseMeta;
        continue;
      }

      try {
        let blob;
        if (isExternal) {
          if (typeof fetchFn !== 'function') {
            baseMeta.fallbackReason = 'fetch-unavailable';
            images[idx] = baseMeta;
            continue;
          }
          const fetched = await blobCache.fetchBlobDedup(resolvedUri, fetchFn, BlobCtor, mimeType);
          if (isCancelled()) return;
          blob = fetched.blob;
          if (fetched.cacheHit) {
            baseMeta.cacheHit = true;
            externalCacheHits++;
          }
        } else {
          const slice = new Uint8Array(wireBuffer, byteOffset, byteLen);
          blob = new BlobCtor([slice], { type: mimeType });
        }

        // Call createImageBitmap(blob) with zero options: glTF images are already
        // top-left (flipY=false) and Safari WebKit rejects unsupported option bags.
        const bitmap = await createBitmap(blob);
        if (isCancelled()) {
          try { bitmap?.close?.(); } catch { /* ignore */ }
          return;
        }
        if (bitmap && bitmap.width > 0 && bitmap.height > 0) {
          bitmaps[idx] = bitmap;
          baseMeta.width = bitmap.width;
          baseMeta.height = bitmap.height;
          baseMeta.decoded = true;
          decodedCount++;
        } else {
          try { bitmap?.close?.(); } catch { /* ignore */ }
          baseMeta.fallbackReason = 'zero-dimension-bitmap';
        }
      } catch (err) {
        // Clean Safari WebKit fallback: leave raw bytes inside `wireBuffer` (or `uri`
        // for external WebPs) so main thread can decode via HTMLImageElement if needed.
        baseMeta.fallbackReason = err?.message || String(err);
      }
      images[idx] = baseMeta;
    }
  }

  const runners = [];
  const laneCount = Math.min(concurrency, count);
  for (let i = 0; i < laneCount; i++) {
    runners.push(workerLoop());
  }
  await Promise.all(runners);

  if (isCancelled()) {
    closeBitmaps(bitmaps);
    return { bitmaps: [], images: [], decodedCount: 0, externalCount, externalCacheHits };
  }

  return { bitmaps, images, decodedCount, externalCount, externalCacheHits };
}

/**
 * Creates a stateful message handler for the Rust Asset Web Worker (reusable in Node unit tests).
 *
 * @param {object} [deps]
 */
export function createWorkerMessageHandler(deps = {}) {
  const fetchFn = deps.fetch ?? (typeof globalThis.fetch === 'function' ? globalThis.fetch : null);
  const clock = deps.now ?? nowMs;
  const blobCache = createExternalBlobCache();

  let wasmModPromise = null;
  const cancelledIds = new Set();
  const activeAborts = new Map();

  async function ensureWasm(msg) {
    if (typeof deps.parseGlbToWire === 'function') {
      return { parse_glb_to_wire: deps.parseGlbToWire };
    }
    if (!wasmModPromise) {
      const { pkgUrl, wasmUrl } = resolveDefaultPackageUrls(msg);
      const importUrl = appendWorkerCacheBust(pkgUrl);
      wasmModPromise = (async () => {
        const mod = await import(/* @vite-ignore */ importUrl);
        if (typeof mod.default === 'function') {
          await mod.default({ module_or_path: wasmUrl });
        }
        if (typeof mod.parse_glb_to_wire !== 'function') {
          throw new Error('kadr_web.js does not export parse_glb_to_wire(u8)');
        }
        return mod;
      })().catch((err) => {
        wasmModPromise = null;
        throw err;
      });
    }
    return wasmModPromise;
  }

  function cancelRequest(id) {
    if (id === undefined || id === null) return;
    cancelledIds.add(id);
    const ac = activeAborts.get(id);
    if (ac) {
      try { ac.abort(); } catch { /* ignore */ }
      activeAborts.delete(id);
    }
  }

  async function handleMessage(msg) {
    if (!msg || typeof msg !== 'object') {
      return { response: null, transfer: [] };
    }
    const { id, type } = msg;

    if (type === 'cancel') {
      cancelRequest(id);
      return { response: null, transfer: [] };
    }

    if (type === 'ping') {
      return { response: { id, ok: true, kind: 'pong' }, transfer: [] };
    }

    if (type === 'init') {
      try {
        await ensureWasm(msg);
        return { response: { id, ok: true, kind: 'init' }, transfer: [] };
      } catch (err) {
        return { response: { id, ok: false, error: err?.message || String(err) }, transfer: [] };
      }
    }

    if (type !== 'load-glb') {
      return {
        response: { id, ok: false, error: `Unknown rust-asset-worker message type: ${String(type)}` },
        transfer: [],
      };
    }

    const isCancelled = () => cancelledIds.has(id);
    if (isCancelled()) {
      cancelledIds.delete(id);
      return { response: { id, ok: false, cancelled: true, url: msg.url || '' }, transfer: [] };
    }

    const tStart = clock();
    let fetchMs = 0;
    let rustParseMs = 0;
    let bitmapDecodeMs = 0;

    try {
      // Kick off WASM init concurrently with GLB network fetch for minimum latency.
      const wasmReady = ensureWasm(msg);

      let glbBytes;
      if (msg.bytes) {
        glbBytes = msg.bytes instanceof Uint8Array
          ? msg.bytes
          : (msg.bytes instanceof ArrayBuffer
            ? new Uint8Array(msg.bytes)
            : new Uint8Array(msg.bytes.buffer, msg.bytes.byteOffset, msg.bytes.byteLength));
      } else {
        if (typeof fetchFn !== 'function') {
          throw new Error('fetch is unavailable inside rust-asset-worker');
        }
        const url = msg.url;
        if (!url) throw new Error('load-glb requires url or bytes');
        const ac = typeof AbortController === 'function' ? new AbortController() : null;
        if (ac) activeAborts.set(id, ac);
        const tFetch0 = clock();
        try {
          const res = await fetchFn(url, {
            credentials: 'same-origin',
            signal: ac?.signal,
          });
          if (!res?.ok) {
            throw new Error(`HTTP ${res?.status ?? 0} fetching ${url}`);
          }
          const ab = await res.arrayBuffer();
          glbBytes = new Uint8Array(ab);
        } finally {
          if (ac) activeAborts.delete(id);
        }
        fetchMs = Math.max(0, clock() - tFetch0);
      }

      if (isCancelled()) {
        cancelledIds.delete(id);
        return { response: { id, ok: false, cancelled: true, url: msg.url || '' }, transfer: [] };
      }

      const wasm = await wasmReady;
      if (isCancelled()) {
        cancelledIds.delete(id);
        return { response: { id, ok: false, cancelled: true, url: msg.url || '' }, transfer: [] };
      }

      const tParse0 = clock();
      const rawWire = wasm.parse_glb_to_wire(glbBytes);
      rustParseMs = Math.max(0, clock() - tParse0);
      glbBytes = null; // allow GC of source GLB bytes before image decode

      const wireBuffer = toStandaloneArrayBuffer(rawWire);
      const { manifest } = parseKaw1Header(wireBuffer);

      if (isCancelled()) {
        cancelledIds.delete(id);
        return { response: { id, ok: false, cancelled: true, url: msg.url || '' }, transfer: [] };
      }

      const manifestImages = Array.isArray(manifest?.images) ? manifest.images : [];
      const shouldDecodeImages = msg.decodeImages !== false && manifestImages.length > 0;
      const skipUriSet = Array.isArray(msg.skipImageUris) && msg.skipImageUris.length > 0
        ? new Set(msg.skipImageUris)
        : null;
      let bitmaps = [];
      let images = [];
      let decodedImageCount = 0;
      let externalImageCount = 0;
      let externalCacheHits = 0;

      if (shouldDecodeImages) {
        const tBmp0 = clock();
        const decoded = await decodeKaw1Images(wireBuffer, manifestImages, isCancelled, {
          deps,
          fetchFn,
          blobCache,
          assetUrl: msg.url || '',
          skipUriSet,
        });
        bitmapDecodeMs = Math.max(0, clock() - tBmp0);
        bitmaps = decoded.bitmaps;
        images = decoded.images;
        decodedImageCount = decoded.decodedCount;
        externalImageCount = decoded.externalCount;
        externalCacheHits = decoded.externalCacheHits;
      } else {
        bitmaps = new Array(manifestImages.length).fill(null);
        images = manifestImages.map((entry, idx) => {
          const rawUri = typeof entry?.uri === 'string' && entry.uri.length > 0 ? entry.uri : '';
          const byteLen = entry?.byteLen | 0;
          const external = byteLen <= 0 && rawUri.length > 0;
          if (external) externalImageCount++;
          return {
            index: idx,
            name: entry?.name || `image_${idx}`,
            mimeType: entry?.mimeType || 'image/png',
            srgb: entry?.srgb !== false,
            dedupKey: entry?.dedupKey || '',
            uri: rawUri || null,
            resolvedUri: rawUri ? resolveExternalImageUri(rawUri, msg.url || '') : null,
            external,
            byteOffset: entry?.byteOffset | 0,
            byteLen,
            width: 0,
            height: 0,
            decoded: false,
            cacheHit: false,
            skipped: false,
            fallbackReason: msg.decodeImages === false ? 'decode-disabled' : null,
          };
        });
      }

      if (isCancelled()) {
        closeBitmaps(bitmaps);
        cancelledIds.delete(id);
        return { response: { id, ok: false, cancelled: true, url: msg.url || '' }, transfer: [] };
      }

      const stats = manifest?.stats || {};
      const meshes = Array.isArray(manifest?.meshes) ? manifest.meshes : [];
      let vertexBytes = Number.isFinite(stats.vertexBytes) ? stats.vertexBytes : 0;
      let indexBytes = Number.isFinite(stats.indexBytes) ? stats.indexBytes : 0;
      if (vertexBytes === 0 && meshes.length > 0) {
        for (let i = 0; i < meshes.length; i++) {
          vertexBytes += meshes[i]?.vertexByteLen | 0;
          indexBytes += meshes[i]?.indexByteLen | 0;
        }
      }

      const transfer = [wireBuffer];
      const seenTransfer = new Set(transfer);
      for (let i = 0; i < bitmaps.length; i++) {
        const bmp = bitmaps[i];
        if (bmp && !seenTransfer.has(bmp)) {
          seenTransfer.add(bmp);
          transfer.push(bmp);
        }
      }

      const telemetry = {
        fetchMs,
        rustParseMs,
        bitmapDecodeMs,
        totalMs: Math.max(0, clock() - tStart),
        meshCount: Number.isFinite(stats.meshCount) ? stats.meshCount : meshes.length,
        materialCount: Number.isFinite(stats.materialCount) ? stats.materialCount : (manifest?.materials?.length ?? 0),
        nodeCount: Number.isFinite(stats.nodeCount) ? stats.nodeCount : (manifest?.nodes?.length ?? 0),
        skinCount: Number.isFinite(stats.skinCount) ? stats.skinCount : (manifest?.skins?.length ?? 0),
        vertexBytes,
        indexBytes,
        imageCount: Number.isFinite(stats.imageCount) ? stats.imageCount : manifestImages.length,
        decodedImageCount,
        externalImageCount,
        externalCacheHits,
        wireBytes: wireBuffer.byteLength,
      };

      return {
        response: {
          id,
          ok: true,
          url: msg.url || '',
          wireBuffer,
          bitmaps,
          images,
          telemetry,
          postedAtMs: Date.now(),
        },
        transfer,
      };
    } catch (err) {
      if (isCancelled() || err?.name === 'AbortError') {
        cancelledIds.delete(id);
        return { response: { id, ok: false, cancelled: true, url: msg.url || '' }, transfer: [] };
      }
      return {
        response: {
          id,
          ok: false,
          url: msg.url || '',
          error: err?.message || String(err),
          telemetry: {
            fetchMs,
            rustParseMs,
            bitmapDecodeMs,
            totalMs: Math.max(0, clock() - tStart),
          },
        },
        transfer: [],
      };
    } finally {
      cancelledIds.delete(id);
      activeAborts.delete(id);
    }
  }

  return { handleMessage, cancelRequest };
}

const isWorkerScope =
  typeof self !== 'undefined' &&
  typeof self.postMessage === 'function' &&
  typeof document === 'undefined';

if (isWorkerScope) {
  const handler = createWorkerMessageHandler();
  self.addEventListener('message', (event) => {
    const msg = event?.data;
    if (!msg) return;
    if (msg.type === 'cancel') {
      handler.cancelRequest(msg.id);
      return;
    }
    handler.handleMessage(msg).then(({ response, transfer }) => {
      if (!response) return;
      try {
        self.postMessage(response, transfer);
      } catch {
        // Clean fallback if a non-transferable shim object appears in custom runtimes.
        self.postMessage(response);
      }
    });
  });
}
