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

async function decodeEmbeddedImages(wireBuffer, imageEntries, isCancelled, deps = {}) {
  const createBitmap = deps.createImageBitmap ?? (typeof globalThis.createImageBitmap === 'function' ? globalThis.createImageBitmap : null);
  const BlobCtor = deps.Blob ?? (typeof globalThis.Blob === 'function' ? globalThis.Blob : null);
  const count = Array.isArray(imageEntries) ? imageEntries.length : 0;
  const bitmaps = new Array(count).fill(null);
  const images = new Array(count);
  let decodedCount = 0;

  if (count === 0) {
    return { bitmaps, images, decodedCount: 0 };
  }

  const concurrency = 4;
  let cursor = 0;

  async function workerLoop() {
    while (cursor < count) {
      if (isCancelled()) return;
      const idx = cursor++;
      const entry = imageEntries[idx];
      const byteOffset = entry?.byteOffset | 0;
      const byteLen = entry?.byteLen | 0;
      const mimeType = entry?.mimeType || 'image/png';
      const srgb = entry?.srgb !== false;
      const baseMeta = {
        index: idx,
        name: entry?.name || `image_${idx}`,
        mimeType,
        srgb,
        dedupKey: entry?.dedupKey || '',
        byteOffset,
        byteLen,
        width: 0,
        height: 0,
        decoded: false,
        fallbackReason: null,
      };

      if (byteLen <= 0 || byteOffset < 0 || byteOffset + byteLen > wireBuffer.byteLength) {
        baseMeta.fallbackReason = 'empty-or-oob-slice';
        images[idx] = baseMeta;
        continue;
      }

      if (!createBitmap || !BlobCtor) {
        baseMeta.fallbackReason = 'createImageBitmap-unavailable';
        images[idx] = baseMeta;
        continue;
      }

      try {
        const slice = new Uint8Array(wireBuffer, byteOffset, byteLen);
        const blob = new BlobCtor([slice], { type: mimeType });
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
        // Clean Safari WebKit fallback: leave raw encoded bytes inside `wireBuffer`
        // so the main thread can decode via Blob + HTMLImageElement if needed.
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
    return { bitmaps: [], images: [], decodedCount: 0 };
  }

  return { bitmaps, images, decodedCount };
}

/**
 * Creates a stateful message handler for the Rust Asset Web Worker (reusable in Node unit tests).
 *
 * @param {object} [deps]
 */
export function createWorkerMessageHandler(deps = {}) {
  const fetchFn = deps.fetch ?? (typeof globalThis.fetch === 'function' ? globalThis.fetch : null);
  const clock = deps.now ?? nowMs;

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
      let bitmaps = [];
      let images = [];
      let decodedImageCount = 0;

      if (shouldDecodeImages) {
        const tBmp0 = clock();
        const decoded = await decodeEmbeddedImages(wireBuffer, manifestImages, isCancelled, deps);
        bitmapDecodeMs = Math.max(0, clock() - tBmp0);
        bitmaps = decoded.bitmaps;
        images = decoded.images;
        decodedImageCount = decoded.decodedCount;
      } else {
        bitmaps = new Array(manifestImages.length).fill(null);
        images = manifestImages.map((entry, idx) => ({
          index: idx,
          name: entry?.name || `image_${idx}`,
          mimeType: entry?.mimeType || 'image/png',
          srgb: entry?.srgb !== false,
          dedupKey: entry?.dedupKey || '',
          byteOffset: entry?.byteOffset | 0,
          byteLen: entry?.byteLen | 0,
          width: 0,
          height: 0,
          decoded: false,
          fallbackReason: msg.decodeImages === false ? 'decode-disabled' : null,
        }));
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
