// eBASH Potok Worker — Off-Main-Thread Multi-Core Spatial Culling, Light Scoring & Fleet Kinematics Kernel.
// Game-agnostic, renderer-agnostic (ZERO `three` imports, ZERO DOM dependencies).
// Operates over SharedArrayBuffer (lock-free SoA Float32Array/Uint32Array/Uint8Array) when crossOriginIsolated,
// or zero-copy Transferable ArrayBuffers as universal fallback.

export const POTOK_HDR = Object.freeze({
  FRAME_SEQ: 0,
  SPHERE_COUNT: 1,
  LIGHT_COUNT: 2,
  MAX_ACTIVE_LIGHTS: 3,
  VIS_SPHERES: 4,
  SEL_LIGHTS: 5,
  ELAPSED_US: 6,
  COMPLETED_FRAMES: 7,
  ACTIVE_GEN: 8,
  PENDING_SHARDS: 9,
  LAST_CAM_COUNT: 10,
  FRAME_MAX_SHARD_US: 11,
  FRAME_SUM_SHARD_US: 12,
  DROPPED_FRAMES: 13,
  COMPLETED_GEN: 14,
  ACTIVE_WORKERS: 15,
  SHARDS_DONE_MASK: 16,
  EXPECTED_SHARDS_MASK: 17,
  MAIN_FALLBACK_SHARDS: 18,
  WORKER_COMPLETED_SHARDS: 19,
  // ABI2: one independent ownership word per coordinator worker shard.
  SHARD_STATE_BASE:20,
});
export const POTOK_MAX_SHARD_STATES=8;
export const POTOK_SHARD_STATE=Object.freeze({UNCLAIMED:0,WORKER:1,MAIN:2,COMPLETE:3,MAIN_COMPLETE:4});
const CANCEL_CHECK_SPHERES=32;

export const MULTI_CAM_STRIDE = 32;

function atomicMaxI32(i32, idx, val) {
  let prev = Atomics.load(i32, idx);
  while (val > prev) {
    const seen = Atomics.compareExchange(i32, idx, prev, val);
    if (seen === prev) break;
    prev = seen;
  }
}

/**
 * 6-plane frustum + optional max-distance culling over packed bounding spheres (1 camera).
 * @param {Float32Array} spheres Packed [cx, cy, cz, radius] * count
 * @param {number} count
 * @param {Float32Array|number[]} planes Packed 6 * [nx, ny, nz, d] (nx*x + ny*y + nz*z + d >= -r)
 * @param {Float32Array|number[]|null} camPos [x, y, z]
 * @param {number} maxDist
 * @param {Uint8Array} outMask 1 = visible, 0 = culled
 * @returns {number} visibleCount
 */
export function cullBoundingSpheresKernel(spheres, count, planes, camPos, maxDist, outMask) {
  const hasCam = camPos && camPos.length >= 3 && Number.isFinite(maxDist) && maxDist > 0;
  const cx0 = hasCam ? camPos[0] : 0;
  const cy0 = hasCam ? camPos[1] : 0;
  const cz0 = hasCam ? camPos[2] : 0;
  const hasPlanes = planes && planes.length >= 24;
  let visibleCount = 0;

  for (let i = 0; i < count; i++) {
    const base = i * 4;
    const sx = spheres[base];
    const sy = spheres[base + 1];
    const sz = spheres[base + 2];
    const sr = spheres[base + 3];
    if (!(sr > 0)) {
      outMask[i] = 1;
      visibleCount++;
      continue;
    }

    if (hasCam) {
      const dx = sx - cx0;
      const dy = sy - cy0;
      const dz = sz - cz0;
      const reach = maxDist + sr;
      if (dx * dx + dy * dy + dz * dz > reach * reach) {
        outMask[i] = 0;
        continue;
      }
    }

    let inside = true;
    if (hasPlanes) {
      for (let p = 0; p < 24; p += 4) {
        const dist = planes[p] * sx + planes[p + 1] * sy + planes[p + 2] * sz + planes[p + 3];
        if (dist < -sr) {
          inside = false;
          break;
        }
      }
    }
    outMask[i] = inside ? 1 : 0;
    if (inside) visibleCount++;
  }
  return visibleCount;
}

/**
 * Sharded multi-camera 6-plane frustum + maxDist culling kernel (up to 32 simultaneous cameras).
 * Each camera slot in `multiCamerasF32` has stride 32:
 *   [0..23]:  6 normalized frustum planes (nx, ny, nz, d)
 *   [24..26]: camera world position (cx, cy, cz)
 *   [27]:     maxDist (<= 0 disables distance cap)
 *   [28..31]: projScreenMatrix clip-Z row (e2, e6, e10, e14)
 *
 * Radius conventions:
 *   sr < 0 or NaN : tombstoned / hidden slot -> visMask = 0
 *   sr === 0      : unbounded (`frustumCulled === false`) -> visMask = allMask
 *   sr > 0        : exact sphere test against all `camCount` cameras -> bit `k` set iff visible in camera `k`
 */
export function cullMultiCameraSpheresShardKernel(
  spheres,
  startIdx,
  endIdx,
  multiCamerasF32,
  camCount,
  outVisMaskU32,
  outMainViewZF32 = null,
  outCam0VisU8 = null
) {
  const count = Math.max(0, Math.min(32, camCount | 0));
  const allMask = count >= 32 ? 0xffffffff : (count <= 0 ? 0 : (((1 << count) - 1) >>> 0));
  const e2 = count > 0 ? multiCamerasF32[28] : 0;
  const e6 = count > 0 ? multiCamerasF32[29] : 0;
  const e10 = count > 0 ? multiCamerasF32[30] : 0;
  const e14 = count > 0 ? multiCamerasF32[31] : 0;

  let visibleCam0 = 0;
  let visibleAny = 0;

  for (let i = startIdx; i < endIdx; i++) {
    const sBase = i * 4;
    const sx = spheres[sBase];
    const sy = spheres[sBase + 1];
    const sz = spheres[sBase + 2];
    const sr = spheres[sBase + 3];

    if (!(sr >= 0)) {
      outVisMaskU32[i] = 0;
      if (outMainViewZF32) outMainViewZF32[i] = 0;
      if (outCam0VisU8) outCam0VisU8[i] = 0;
      continue;
    }

    if (outMainViewZF32) {
      outMainViewZF32[i] = sx * e2 + sy * e6 + sz * e10 + e14;
    }

    if (sr === 0) {
      outVisMaskU32[i] = allMask;
      const c0 = count > 0 ? 1 : 0;
      if (outCam0VisU8) outCam0VisU8[i] = c0;
      if (allMask !== 0) visibleAny++;
      visibleCam0 += c0;
      continue;
    }

    const negR = -sr;
    let mask = 0;
    for (let k = 0; k < count; k++) {
      const cBase = k * MULTI_CAM_STRIDE;
      const maxDist = multiCamerasF32[cBase + 27];
      if (maxDist > 0) {
        const dx = sx - multiCamerasF32[cBase + 24];
        const dy = sy - multiCamerasF32[cBase + 25];
        const dz = sz - multiCamerasF32[cBase + 26];
        const limit = maxDist + sr;
        if (dx * dx + dy * dy + dz * dz > limit * limit) continue;
      }

      if (
        sx * multiCamerasF32[cBase] + sy * multiCamerasF32[cBase + 1] + sz * multiCamerasF32[cBase + 2] + multiCamerasF32[cBase + 3] < negR ||
        sx * multiCamerasF32[cBase + 4] + sy * multiCamerasF32[cBase + 5] + sz * multiCamerasF32[cBase + 6] + multiCamerasF32[cBase + 7] < negR ||
        sx * multiCamerasF32[cBase + 8] + sy * multiCamerasF32[cBase + 9] + sz * multiCamerasF32[cBase + 10] + multiCamerasF32[cBase + 11] < negR ||
        sx * multiCamerasF32[cBase + 12] + sy * multiCamerasF32[cBase + 13] + sz * multiCamerasF32[cBase + 14] + multiCamerasF32[cBase + 15] < negR ||
        sx * multiCamerasF32[cBase + 16] + sy * multiCamerasF32[cBase + 17] + sz * multiCamerasF32[cBase + 18] + multiCamerasF32[cBase + 19] < negR ||
        sx * multiCamerasF32[cBase + 20] + sy * multiCamerasF32[cBase + 21] + sz * multiCamerasF32[cBase + 22] + multiCamerasF32[cBase + 23] < negR
      ) {
        continue;
      }
      mask |= (1 << k);
    }

    const uMask = mask >>> 0;
    outVisMaskU32[i] = uMask;
    const c0 = uMask & 1;
    if (outCam0VisU8) outCam0VisU8[i] = c0;
    if (uMask !== 0) visibleAny++;
    visibleCam0 += c0;
  }

  return { visibleCam0, visibleAny };
}

/**
 * Updates a single camera bit `slotIdx` across `[0, count)` spheres in place on `outVisMaskU32`.
 * Used when a late virtual camera (e.g. oblique planar reflection or shadow camera) computes its
 * final projection matrix inside `drawingPipeline.begin()`.
 */
export function cullSingleCameraBitKernel(
  spheres,
  count,
  camRecordF32,
  camOffset,
  slotIdx,
  outVisMaskU32
) {
  const bit = (1 << slotIdx) >>> 0;
  const clearMask = (~bit) >>> 0;
  const cBase = camOffset;
  const p0 = camRecordF32[cBase], p1 = camRecordF32[cBase + 1], p2 = camRecordF32[cBase + 2], p3 = camRecordF32[cBase + 3];
  const p4 = camRecordF32[cBase + 4], p5 = camRecordF32[cBase + 5], p6 = camRecordF32[cBase + 6], p7 = camRecordF32[cBase + 7];
  const p8 = camRecordF32[cBase + 8], p9 = camRecordF32[cBase + 9], p10 = camRecordF32[cBase + 10], p11 = camRecordF32[cBase + 11];
  const p12 = camRecordF32[cBase + 12], p13 = camRecordF32[cBase + 13], p14 = camRecordF32[cBase + 14], p15 = camRecordF32[cBase + 15];
  const p16 = camRecordF32[cBase + 16], p17 = camRecordF32[cBase + 17], p18 = camRecordF32[cBase + 18], p19 = camRecordF32[cBase + 19];
  const p20 = camRecordF32[cBase + 20], p21 = camRecordF32[cBase + 21], p22 = camRecordF32[cBase + 22], p23 = camRecordF32[cBase + 23];
  const cx = camRecordF32[cBase + 24], cy = camRecordF32[cBase + 25], cz = camRecordF32[cBase + 26];
  const maxDist = camRecordF32[cBase + 27];
  const hasDist = maxDist > 0;

  let visible = 0;
  for (let i = 0; i < count; i++) {
    const sBase = i * 4;
    const sx = spheres[sBase];
    const sy = spheres[sBase + 1];
    const sz = spheres[sBase + 2];
    const sr = spheres[sBase + 3];

    if (!(sr >= 0)) {
      outVisMaskU32[i] = (outVisMaskU32[i] & clearMask) >>> 0;
      continue;
    }
    if (sr === 0) {
      outVisMaskU32[i] = (outVisMaskU32[i] | bit) >>> 0;
      visible++;
      continue;
    }
    if (hasDist) {
      const dx = sx - cx;
      const dy = sy - cy;
      const dz = sz - cz;
      const lim = maxDist + sr;
      if (dx * dx + dy * dy + dz * dz > lim * lim) {
        outVisMaskU32[i] = (outVisMaskU32[i] & clearMask) >>> 0;
        continue;
      }
    }
    const negR = -sr;
    if (
      sx * p0 + sy * p1 + sz * p2 + p3 < negR ||
      sx * p4 + sy * p5 + sz * p6 + p7 < negR ||
      sx * p8 + sy * p9 + sz * p10 + p11 < negR ||
      sx * p12 + sy * p13 + sz * p14 + p15 < negR ||
      sx * p16 + sy * p17 + sz * p18 + p19 < negR ||
      sx * p20 + sy * p21 + sz * p22 + p23 < negR
    ) {
      outVisMaskU32[i] = (outVisMaskU32[i] & clearMask) >>> 0;
      continue;
    }
    outVisMaskU32[i] = (outVisMaskU32[i] | bit) >>> 0;
    visible++;
  }
  return visible;
}

/**
 * Parallel Spot/Point light cone-reach culling & priority scoring kernel.
 * Packed light stride = 10 floats:
 *   [px, py, pz, range, dx, dy, dz, halfAngle, intensity, boostFlags]
 */
export function scoreLightsKernel(lightsSoA, count, planes, camPos, maxActive, outScores, outSelected) {
  const cx = camPos?.[0] ?? 0;
  const cy = camPos?.[1] ?? 0;
  const cz = camPos?.[2] ?? 0;
  const hasPlanes = planes && planes.length >= 24;
  const indices = [];

  for (let i = 0; i < count; i++) {
    const b = i * 10;
    const lx = lightsSoA[b];
    const ly = lightsSoA[b + 1];
    const lz = lightsSoA[b + 2];
    const range = lightsSoA[b + 3] > 0 ? lightsSoA[b + 3] : 22;
    const dx = lightsSoA[b + 4];
    const dy = lightsSoA[b + 5];
    const dz = lightsSoA[b + 6];
    const halfAngle = Math.min(Math.PI * 0.48, Math.max(0.05, lightsSoA[b + 7] || (Math.PI / 3)));
    const intensity = lightsSoA[b + 8];
    const flags = lightsSoA[b + 9] | 0;
    outSelected[i] = 0;

    if (!(intensity > 0.001)) {
      outScores[i] = 0;
      continue;
    }

    let boundX = lx;
    let boundY = ly;
    let boundZ = lz;
    let boundR = range;
    if (halfAngle <= Math.PI * 0.25) {
      const cosA = Math.max(0.25, Math.cos(halfAngle));
      boundR = range / (2 * cosA);
      boundX = lx + dx * boundR;
      boundY = ly + dy * boundR;
      boundZ = lz + dz * boundR;
    } else {
      const mid = range * 0.5;
      boundR = Math.max(mid, range * Math.sin(halfAngle));
      boundX = lx + dx * mid;
      boundY = ly + dy * mid;
      boundZ = lz + dz * mid;
    }

    let inFrustum = true;
    if (hasPlanes) {
      for (let p = 0; p < 24; p += 4) {
        if (planes[p] * boundX + planes[p + 1] * boundY + planes[p + 2] * boundZ + planes[p + 3] < -boundR * 1.08) {
          inFrustum = false;
          break;
        }
      }
    }
    if (!inFrustum) {
      outScores[i] = 0;
      continue;
    }

    const cdx = lx - cx;
    const cdy = ly - cy;
    const cdz = lz - cz;
    const dist = Math.hypot(cdx, cdy, cdz);
    const maxReach = range * 3.4 + 28;
    if (dist > maxReach) {
      outScores[i] = 0;
      continue;
    }

    const primaryBoost = (flags & 1) ? 1.8 : 1.0;
    const zoneAffinity = (flags & 4) ? ((flags & 2) ? 1.6 : 0.65) : 1.0;
    const nearBoost = dist < range + 6.0 ? 3.2 : 1.0;
    const score = (intensity * (range * 0.5) * primaryBoost * nearBoost * zoneAffinity) / (dist * dist + 1.0);
    outScores[i] = score;
    indices.push(i);
  }

  if (indices.length > maxActive) {
    indices.sort((a, b) => outScores[b] - outScores[a]);
  }
  const limit = Math.min(indices.length, Math.max(0, maxActive | 0));
  for (let k = 0; k < limit; k++) {
    outSelected[indices[k]] = 1;
  }
  return limit;
}

/**
 * Parallel multi-agent spline fleet kinematics kernel (off-thread AI pace & slipstream).
 * Stride = 8 floats per agent: [s, d, speed, targetSpeed, accelMax, brakeMax, skill, totalLen]
 */
export function stepFleetKinematicsKernel(agentsSoA, count, dt, playerS, playerSpeed) {
  const safeDt = Math.max(0, Math.min(0.1, Number(dt) || 1 / 60));
  for (let i = 0; i < count; i++) {
    const b = i * 8;
    let s = agentsSoA[b];
    const d = agentsSoA[b + 1];
    let speed = agentsSoA[b + 2];
    const baseTarget = agentsSoA[b + 3];
    const accelMax = agentsSoA[b + 4] || 6.4;
    const brakeMax = agentsSoA[b + 5] || 9.2;
    const skill = agentsSoA[b + 6] || 1.0;
    const totalLen = Math.max(1, agentsSoA[b + 7] || 1000);

    let gap = playerS - s;
    if (gap > totalLen * 0.5) gap -= totalLen;
    else if (gap < -totalLen * 0.5) gap += totalLen;

    const slipBoost = (gap > 2.5 && gap < 24.0 && speed > 18.0)
      ? 1.0 + 0.045 * (1.0 - gap / 24.0)
      : 1.0;
    const target = baseTarget * skill * slipBoost;
    if (speed < target) {
      speed = Math.min(target, speed + accelMax * safeDt);
    } else {
      speed = Math.max(target, speed - brakeMax * safeDt);
    }
    s = (s + speed * safeDt) % totalLen;
    if (s < 0) s += totalLen;
    agentsSoA[b] = s;
    agentsSoA[b + 1] = d;
    agentsSoA[b + 2] = speed;
  }
  return count;
}

export function attachPotokSabViews(sab, layout) {
  return {
    headerI32: new Int32Array(sab, layout.headerOffset, layout.headerInts),
    cameraF32: new Float32Array(sab, layout.cameraOffset, layout.cameraFloats),
    multiCamerasF32: new Float32Array(sab, layout.multiCamerasOffset, layout.maxCameras * MULTI_CAM_STRIDE),
    spheresF32: new Float32Array(sab, layout.spheresOffset, layout.maxSpheres * 4),
    cameraVisMaskU32: new Uint32Array(sab, layout.cameraVisMaskOffset, layout.maxSpheres),
    mainViewZF32: new Float32Array(sab, layout.mainViewZOffset, layout.maxSpheres),
    sphereVisU8: new Uint8Array(sab, layout.sphereVisOffset, layout.maxSpheres),
    lightsF32: new Float32Array(sab, layout.lightsOffset, layout.maxLights * 10),
    lightScoresF32: new Float32Array(sab, layout.lightScoresOffset, layout.maxLights),
    lightSelU8: new Uint8Array(sab, layout.lightSelOffset, layout.maxLights),
  };
}

export function executePotokCommand(msg, sharedViews = null) {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const cmd = msg?.cmd;

  if (cmd === 'sync-multicam-shard' && sharedViews) {
    const {
      headerI32,
      multiCamerasF32,
      spheresF32,
      cameraVisMaskU32,
      mainViewZF32,
      sphereVisU8,
      lightsF32,
      lightScoresF32,
      lightSelU8,
    } = sharedViews;
    const startIdx = Math.max(0, msg.startIdx | 0);
    const endIdx = Math.max(startIdx, msg.endIdx | 0);
    const camCount = Math.max(1, msg.camCount | 0);
    const reqGen = msg.gen | 0;
    const shardId = Math.max(0, Math.min(30, msg.shardId | 0));
    const shardBit = (1 << shardId) | 0;

    const stateIdx=POTOK_HDR.SHARD_STATE_BASE+shardId;
    const hasState=shardId<POTOK_MAX_SHARD_STATES&&stateIdx<headerI32.length;
    const sameGeneration=()=>Atomics.load(headerI32,POTOK_HDR.ACTIVE_GEN)===reqGen;
    let alreadyCompleted=!sameGeneration()||
      (Atomics.load(headerI32,POTOK_HDR.SHARDS_DONE_MASK)&shardBit)!==0;
    let canceledByMain=hasState&&sameGeneration()&&Atomics.load(headerI32,stateIdx)===POTOK_SHARD_STATE.MAIN_COMPLETE;
    let processedSpheres=0,visibleCam0=0,visibleAny=0,selLights=0;

    if(!alreadyCompleted&&hasState){
      const previous=Atomics.compareExchange(headerI32,stateIdx,POTOK_SHARD_STATE.UNCLAIMED,POTOK_SHARD_STATE.WORKER);
      if(previous!==POTOK_SHARD_STATE.UNCLAIMED){
        alreadyCompleted=true;
        canceledByMain=previous===POTOK_SHARD_STATE.MAIN||previous===POTOK_SHARD_STATE.MAIN_COMPLETE;
      }
    }
    const stillOwned=()=>sameGeneration()&&(!hasState||Atomics.load(headerI32,stateIdx)===POTOK_SHARD_STATE.WORKER);
    if (!alreadyCompleted) {
      // Main may steal an unfinished shard without waiting. Stop within a
      // bounded chunk; completed prefixes cannot publish after ownership lost.
      const step=hasState?CANCEL_CHECK_SPHERES:Math.max(1,endIdx-startIdx);
      for(let from=startIdx;from<endIdx;from+=step){
        if(!stillOwned()){canceledByMain=hasState&&sameGeneration();break;}
        const to=Math.min(endIdx,from+step);
        const res=cullMultiCameraSpheresShardKernel(
          spheresF32,from,to,multiCamerasF32,camCount,
          cameraVisMaskU32,mainViewZF32,sphereVisU8
        );
        processedSpheres+=to-from;visibleCam0+=res.visibleCam0;visibleAny+=res.visibleAny;
      }

      if (msg.runLights && stillOwned()) {
        const lightCount = Atomics.load(headerI32, POTOK_HDR.LIGHT_COUNT);
        const maxLights = Atomics.load(headerI32, POTOK_HDR.MAX_ACTIVE_LIGHTS);
        if (lightCount > 0) {
          const planes = multiCamerasF32.subarray(0, 24);
          const camPos = multiCamerasF32.subarray(24, 27);
          selLights = scoreLightsKernel(lightsF32, lightCount, planes, camPos, maxLights, lightScoresF32, lightSelU8);
          Atomics.store(headerI32, POTOK_HDR.SEL_LIGHTS, selLights);
        }
      }

      if(sameGeneration()){
        if(hasState){
          // Atomic completion is the proof that the worker owns all outputs;
          // main cannot steal after this transition, even before DONE is set.
          const won=Atomics.compareExchange(headerI32,stateIdx,POTOK_SHARD_STATE.WORKER,POTOK_SHARD_STATE.COMPLETE)===POTOK_SHARD_STATE.WORKER;
          if(won){
            Atomics.add(headerI32,POTOK_HDR.WORKER_COMPLETED_SHARDS,1);
            Atomics.add(headerI32,POTOK_HDR.VIS_SPHERES,visibleCam0);
            Atomics.or(headerI32,POTOK_HDR.SHARDS_DONE_MASK,shardBit);
          }else canceledByMain=true;
        }else{
          const prevDone=Atomics.or(headerI32,POTOK_HDR.SHARDS_DONE_MASK,shardBit);
          if((prevDone&shardBit)===0){
            Atomics.add(headerI32,POTOK_HDR.WORKER_COMPLETED_SHARDS,1);
            Atomics.add(headerI32,POTOK_HDR.VIS_SPHERES,visibleCam0);
          }
        }
      }
    }

    const elapsedUs = Math.max(1, Math.round(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0) * 1000));
    atomicMaxI32(headerI32, POTOK_HDR.FRAME_MAX_SHARD_US, elapsedUs);
    Atomics.add(headerI32, POTOK_HDR.FRAME_SUM_SHARD_US, elapsedUs);

    let isLastShard = false;
    if (Atomics.sub(headerI32, POTOK_HDR.PENDING_SHARDS, 1) === 1) {
      isLastShard = true;
      const maxUs = Atomics.load(headerI32, POTOK_HDR.FRAME_MAX_SHARD_US);
      Atomics.store(headerI32, POTOK_HDR.ELAPSED_US, maxUs);
      Atomics.store(headerI32, POTOK_HDR.COMPLETED_GEN, reqGen);
      Atomics.add(headerI32, POTOK_HDR.COMPLETED_FRAMES, 1);
    }

    return { ok: true, visibleCam0, visibleAny, selLights, elapsedUs, isLastShard, processedSpheres, canceledByMain };
  }

  if (cmd === 'sync-frame' && sharedViews) {
    const { headerI32, cameraF32, spheresF32, sphereVisU8, lightsF32, lightScoresF32, lightSelU8 } = sharedViews;
    const sphereCount = Atomics.load(headerI32, POTOK_HDR.SPHERE_COUNT);
    const lightCount = Atomics.load(headerI32, POTOK_HDR.LIGHT_COUNT);
    const maxLights = Atomics.load(headerI32, POTOK_HDR.MAX_ACTIVE_LIGHTS);
    const planes = cameraF32.subarray(0, 24);
    const camPos = cameraF32.subarray(24, 27);
    const maxDist = cameraF32[27];

    const visSpheres = sphereCount > 0
      ? cullBoundingSpheresKernel(spheresF32, sphereCount, planes, camPos, maxDist, sphereVisU8)
      : 0;
    const selLights = lightCount > 0
      ? scoreLightsKernel(lightsF32, lightCount, planes, camPos, maxLights, lightScoresF32, lightSelU8)
      : 0;

    const elapsedUs = Math.round(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0) * 1000);
    Atomics.store(headerI32, POTOK_HDR.VIS_SPHERES, visSpheres);
    Atomics.store(headerI32, POTOK_HDR.SEL_LIGHTS, selLights);
    Atomics.store(headerI32, POTOK_HDR.ELAPSED_US, elapsedUs);
    Atomics.add(headerI32, POTOK_HDR.COMPLETED_FRAMES, 1);
    return { ok: true, visSpheres, selLights, elapsedUs };
  }

  if (cmd === 'cull-spheres') {
    const spheres = new Float32Array(msg.spheres);
    const outMask = new Uint8Array(msg.count);
    const visibleCount = cullBoundingSpheresKernel(spheres, msg.count, msg.planes, msg.camPos, msg.maxDist, outMask);
    const ms = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
    return { ok: true, visibleCount, maskBuffer: outMask.buffer, ms };
  }

  if (cmd === 'score-lights') {
    const lights = new Float32Array(msg.lights);
    const scores = new Float32Array(msg.count);
    const selected = new Uint8Array(msg.count);
    const activeCount = scoreLightsKernel(lights, msg.count, msg.planes, msg.camPos, msg.maxActive, scores, selected);
    const ms = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
    return { ok: true, activeCount, scoresBuffer: scores.buffer, selectedBuffer: selected.buffer, ms };
  }

  if (cmd === 'step-fleet') {
    const agents = new Float32Array(msg.agents);
    stepFleetKinematicsKernel(agents, msg.count, msg.dt, msg.playerS, msg.playerSpeed);
    const ms = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
    return { ok: true, agentsBuffer: agents.buffer, ms };
  }

  return { ok: false, error: `Unknown Potok command: ${String(cmd)}` };
}

const isWorkerGlobal =
  typeof self !== 'undefined' &&
  typeof self.postMessage === 'function' &&
  typeof globalThis.document === 'undefined';

if (isWorkerGlobal) {
  let sharedViews = null;

  self.addEventListener('message', (event) => {
    const msg = event?.data;
    if (!msg) return;

    if (msg.cmd === 'init-sab' && msg.sab) {
      sharedViews = attachPotokSabViews(msg.sab, msg.layout);
      self.postMessage({ id: msg.id, ok: true, sabReady: true });
      return;
    }

    try {
      const res = executePotokCommand(msg, sharedViews);
      const transfers = [];
      if (res.maskBuffer) transfers.push(res.maskBuffer);
      if (res.scoresBuffer) transfers.push(res.scoresBuffer);
      if (res.selectedBuffer) transfers.push(res.selectedBuffer);
      if (res.agentsBuffer) transfers.push(res.agentsBuffer);
      self.postMessage({ id: msg.id, ...res }, transfers);
    } catch (err) {
      self.postMessage({ id: msg.id, ok: false, error: String(err?.message ?? err) });
    }
  });
}
