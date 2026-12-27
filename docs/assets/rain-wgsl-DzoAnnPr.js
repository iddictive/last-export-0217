function e(e){let t=e?.wgslFn;if(typeof t!=`function`)return{wsRhash22Wgsl:null,wsRvnoiseWgsl:null,wsMicroBasinWgsl:null,wsOrganicPuddleWgsl:null,wsOrganicWetWgsl:null,wsRippleOctaveWgsl:null,wsEvalRainRipplesWgsl:null,wsWallRivuletsWgsl:null};let n=t(`
fn ws_rhash22(p: vec2f) -> vec2f {
  var p3 = fract(vec3f(p.x, p.y, p.x) * vec3f(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + vec3f(33.33));
  return fract((p3.xx + p3.yz) * p3.zy);
}
`),r=t(`
fn ws_rvnoise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (vec2f(3.0) - vec2f(2.0) * f);
  let a = ws_rhash22(i).x;
  let b = ws_rhash22(i + vec2f(1.0, 0.0)).x;
  let c = ws_rhash22(i + vec2f(0.0, 1.0)).x;
  let d = ws_rhash22(i + vec2f(1.0, 1.0)).x;
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
`,[n]),i=t(`
fn ws_microBasin(xz: vec2f) -> f32 {
  let warp = vec2f(
    ws_rvnoise(xz * 0.34 + vec2f(3.1, 7.7)),
    ws_rvnoise(xz * 0.34 + vec2f(11.9, 2.3))
  ) - vec2f(0.5);
  let p = xz + warp * 0.85;
  let o0 = ws_rvnoise(p * 0.42);
  let o1 = ws_rvnoise(p * 1.18 + vec2f(7.3, 13.1));
  let o2 = ws_rvnoise(p * 3.10 + vec2f(19.4, 5.7));
  return clamp(o0 * 0.50 + o1 * 0.30 + o2 * 0.20, 0.0, 1.0);
}
`,[r]),a=t(`
fn ws_organicPuddle(xz: vec2f, rawPuddle: f32) -> f32 {
  if (rawPuddle <= 0.004) {
    return 0.0;
  }
  // lo + (1-spread) <= 1 for every basin. A saturated field
  // is guaranteed to produce 1, independent of the five noise octaves.
  if (rawPuddle >= 1.0) {
    return 1.0;
  }
  let spread = 0.58;
  let lo = ws_microBasin(xz) * spread;
  let hi = lo + (1.0 - spread);
  return smoothstep(lo, hi, rawPuddle) * smoothstep(0.015, 0.14, rawPuddle);
}
`,[i]),o=t(`
fn ws_organicWet(xz: vec2f, rawWet: f32, preRough: f32) -> f32 {
  if (rawWet <= 0.002) {
    return 0.0;
  }
  if (rawWet >= 0.996) {
    return 1.0;
  }
  let fine = ws_rvnoise(xz * 6.8 + vec2f(4.2, 9.6)) * 0.14 - 0.07;
  let groutBias = clamp((preRough - 0.62) * 0.45, -0.10, 0.16);
  let h = clamp(ws_microBasin(xz) + fine - groutBias, 0.0, 1.0);
  let spread = 0.54;
  let lo = h * spread;
  let hi = lo + (1.0 - spread);
  let patchy = smoothstep(lo, hi, rawWet);
  let mist = smoothstep(0.0, 0.45, rawWet) * (0.28 + 0.32 * (1.0 - h));
  return clamp(max(patchy, mist * (1.0 - rawWet * 0.5)), 0.0, 1.0);
}
`,[i,r]),s=t(`
fn ws_rippleOctave(
  xz: vec2f,
  t: f32,
  scale: f32,
  rate: f32,
  maxR: f32,
  freq: f32,
  decay: f32,
  density: f32
) -> vec2f {
  let p = xz * scale;
  let baseCell = floor(p);
  let fracP = fract(p);
  let dAmt = clamp(density, 0.0, 1.0);
  // Calibrated 1:1 with tsl-rain (~18-20 impacts/m^2/s at 100%, sparse ~2-3/m^2/s at 15% drizzle)
  let spawnLo = mix(0.84, 0.08, dAmt);
  let spawnHi = mix(0.97, 0.28, dAmt);
  var acc = vec2f(0.0);
  for (var dy: i32 = -1; dy <= 1; dy = dy + 1) {
    for (var dx: i32 = -1; dx <= 1; dx = dx + 1) {
      let offs = vec2f(f32(dx), f32(dy));
      // Every drop center lies inside offs + [0.18,0.82]^2.
      // Skip cells whose entire possible drop domain is outside the
      // exact outer wave cutoff; expand bounds slightly for f32 rounding.
      let closest = clamp(fracP, offs + vec2f(0.179), offs + vec2f(0.821));
      let minDelta = fracP - closest;
      let outer = maxR + 0.09;
      if (dot(minDelta, minDelta) > outer * outer) {
        continue;
      }
      let cell = baseCell + offs;
      let baseHash = ws_rhash22(cell);
      let cellRate = rate * (0.78 + 0.44 * baseHash.x);
      let phase = t * cellRate + baseHash.y * 11.7;
      let cycle = floor(phase);
      let age = fract(phase);
      let dropHash = ws_rhash22(cell + vec2f(cycle * 17.31, cycle * 31.17));
      let energy = smoothstep(spawnLo, spawnHi, fract(dropHash.x * 13.7 + dropHash.y * 29.3));
      if (energy > 0.01) {
        let dropPos = offs + vec2f(0.18) + dropHash * 0.64;
        let diff = fracP - dropPos;
        let r = length(diff);
        // The old condition required this bound, regardless of drop age.
        // Reject before the radius power when its result cannot be used.
        if (r >= outer) {
          continue;
        }
        let radius = maxR * pow(max(age, 0.0001), 0.68);
        let d = r - radius;
        if (d < 0.09) {
          let front = 1.0 - smoothstep(-0.045, 0.085, d);
          let tail = exp(min(d, 0.0) * decay);
          let centerCalm = smoothstep(0.008, 0.055, r);
          let life = smoothstep(0.0, 0.065, age) * pow(1.0 - age, 2.1);
          let wave = sin(d * freq) * front * tail * centerCalm * life * energy;
          acc += (diff / max(r, 0.002)) * wave;
        }
      }
    }
  }
  return acc;
}
`,[n]);return{wsRhash22Wgsl:n,wsRvnoiseWgsl:r,wsMicroBasinWgsl:i,wsOrganicPuddleWgsl:a,wsOrganicWetWgsl:o,wsRippleOctaveWgsl:s,wsEvalRainRipplesWgsl:t(`
fn ws_evalRainRipples(xz: vec2f, t: f32, puddleFade: f32, splashFade: f32) -> vec2f {
  var total = vec2f(0.0);
  if (puddleFade > 0.004) {
    let rotXz = vec2f(xz.x * 0.8 - xz.y * 0.6, xz.x * 0.6 + xz.y * 0.8) + vec2f(3.71, 6.13);
    let oct0 = ws_rippleOctave(xz, t, 2.8, 1.15, 0.68, 28.0, 9.0, puddleFade);
    let oct1 = ws_rippleOctave(rotXz, t, 4.2, 1.55, 0.56, 32.0, 11.0, puddleFade);
    total += (oct0 + oct1 * 0.78) * (0.056 * puddleFade);
  }
  if (splashFade > 0.004) {
    let sXz = vec2f(xz.x * 0.6 + xz.y * 0.8, -xz.x * 0.8 + xz.y * 0.6) + vec2f(9.17, 2.41);
    let micro = ws_rippleOctave(sXz, t, 6.0, 2.05, 0.36, 36.0, 14.5, splashFade);
    total += micro * (0.024 * splashFade);
  }
  return total;
}
`,[s]),wsWallRivuletsWgsl:t(`
fn ws_wallRivulets(wPos: vec3f, nW: vec3f, t: f32, fade: f32, rainInt: f32) -> vec3f {
  if (fade <= 0.004) {
    return vec3f(0.0);
  }
  let horiz = select(wPos.x, wPos.z, abs(nW.x) > abs(nW.z));
  let y = wPos.y;
  var dH = 0.0;
  var dV = 0.0;

  let warpH = horiz + sin(y * 0.85 + horiz * 2.3) * 0.09;
  let mColA = floor(warpH * 1.9);
  let mColB = floor(warpH * 3.7 + 4.2);
  let mhA = ws_rhash22(vec2f(mColA, 1.7));
  let mhB = ws_rhash22(vec2f(mColB, 8.3));
  let mEdgeA = abs(fract(warpH * 1.9) - 0.5);
  let mEdgeB = abs(fract(warpH * 3.7 + 4.2) - 0.5);
  let veinA = (1.0 - smoothstep(0.08, 0.45, mEdgeA)) * smoothstep(0.28, 0.82, mhA.x);
  let veinB = (1.0 - smoothstep(0.12, 0.46, mEdgeB)) * smoothstep(0.35, 0.88, mhB.y);
  let macroVein = clamp(max(veinA, veinB * 0.65), 0.0, 1.0);
  var mask = macroVein * 0.26;

  let rAmt = clamp(rainInt, 0.0, 1.0);
  let activeRain = smoothstep(0.02, 0.22, rAmt);
  if (activeRain > 0.005) {
    for (var layer: i32 = 0; layer < 2; layer = layer + 1) {
      let isFine = layer == 1;
      let scale = select(13.0, 23.0, isFine);
      let amp = select(0.95, 0.55, isFine) * activeRain;
      let layerOff = select(vec2f(0.0), vec2f(17.3, 9.1), isFine);
      let colId = floor(horiz * scale) + layerOff.x;
      let h = ws_rhash22(vec2f(colId, layerOff.y));
      let gate = mix(0.92, 0.62, rAmt) - macroVein * 0.16;
      if (h.x > gate) {
        let speedSeed = fract(h.x * 7.31);
        let speed = (mix(0.07, 0.22, rAmt) + speedSeed * mix(0.10, 0.42, rAmt)) * select(1.0, 1.35, isFine);
        let rawClock = t * speed + h.y * 13.7;
        let slipClock = rawClock + sin(rawClock * 2.2 + h.x * 9.0) * 0.34;
        let phase = h.y * 6.2831853 + h.x * 11.3;
        let meander = sin(y * select(7.3, 11.7, isFine) + phase) * 0.048
          + sin(y * select(19.1, 27.3, isFine) + phase * 1.7) * 0.024;
        let colFrac = fract(horiz * scale) - 0.5 - (h.y - 0.5) * 0.38 - meander;
        let period = select(1.15, 0.72, isFine);
        let dropY = fract((y + slipClock) / period);
        let life = smoothstep(0.0, 0.14, dropY) * (1.0 - smoothstep(0.62, 1.0, dropY));
        let dyHead = dropY - 0.12;
        let head = exp(-(dyHead * dyHead) / 0.0012) * exp(-(colFrac * colFrac) / 0.0038) * life;
        let tailSpan = smoothstep(0.06, 0.16, dropY) * (1.0 - smoothstep(0.18, 0.78, dropY)) * life;
        let dxAbs = abs(colFrac);
        let trailW = mix(0.020, 0.048, exp(-max(0.0, dyHead) * 5.2));
        let trail = tailSpan * (1.0 - smoothstep(0.0, trailW, dxAbs));
        let occFade = smoothstep(gate, min(0.99, gate + 0.14), h.x);
        let streak = max(head, trail * 0.68) * amp * occFade;
        let edgeGrad = clamp(-colFrac / max(trailW, 0.012), -1.0, 1.0);
        let headGrad = clamp(-dyHead * 20.0, -1.0, 1.0) * head;
        dH += edgeGrad * (head * 0.058 + trail * 0.028) * amp * occFade;
        dV += headGrad * 0.062 * amp * occFade;
        mask = max(mask, streak);
      }
    }
  }
  return vec3f(dH * fade, dV * fade, clamp(mask * fade, 0.0, 1.0));
}
`,[n])}}export{e as t};