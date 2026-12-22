const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./three.webgpu-Coh9UCUv.js","./main-CNcF4EuL.js","./index-yt99He0E.js","./index-BY7oOfK9.css","./main-BQbreLVM.css","./three.tsl-DnkrtGjl.js"])))=>i.map(i=>d[i]);
import{Eo as e,Sa as t,St as n,Tt as r,Wi as i,Xi as a,Zi as o,dn as s,nn as c,oc as l,sl as u,v as d,yt as f}from"./main-CNcF4EuL.js";import{t as p}from"./index-yt99He0E.js";var m={Mesh:t.prototype.raycast,Line:i.prototype.raycast,LineSegments:o.prototype.raycast,LineLoop:a.prototype.raycast,Points:e.prototype.raycast,BatchedMesh:c.prototype.raycast},h=new t,g=[];function _(n,r){if(this.isBatchedMesh)v.call(this,n,r);else{let{geometry:s}=this;if(s.boundsTree)s.boundsTree.raycastObject3D(this,n,r);else{let s;if(this instanceof t)s=m.Mesh;else if(this instanceof o)s=m.LineSegments;else if(this instanceof a)s=m.LineLoop;else if(this instanceof i)s=m.Line;else if(this instanceof e)s=m.Points;else throw Error(`BVH: Fallback raycast function not found.`);s.call(this,n,r)}}}function v(e,t){if(this.boundsTrees){let n=this.boundsTrees,r=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,a=this.matrixWorld;h.material=this.material,h.geometry=this.geometry;let o=h.geometry.boundsTree,s=h.geometry.drawRange;h.geometry.boundingSphere===null&&(h.geometry.boundingSphere=new l);for(let o=0,s=r.length;o<s;o++){if(!this.getVisibleAt(o))continue;let s=r[o].geometryIndex;if(h.geometry.boundsTree=n[s],this.getMatrixAt(o,h.matrixWorld).premultiply(a),!h.geometry.boundsTree){this.getBoundingBoxAt(s,h.geometry.boundingBox),this.getBoundingSphereAt(s,h.geometry.boundingSphere);let e=i[s];h.geometry.setDrawRange(e.start,e.count)}h.raycast(e,g);for(let e=0,n=g.length;e<n;e++){let n=g[e];n.object=this,n.batchId=o,t.push(n)}g.length=0}h.geometry.boundsTree=o,h.geometry.drawRange=s,h.material=null,h.geometry=null}else m.BatchedMesh.call(this,e,t)}var y=[-.77982,.19496,-.59487];function b(e){return e<0?0:e>1?1:e}function x(e,t,n){let r=b((n-e)/(t-e));return r*r*(3-2*r)}function S(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x7fffffff);return r=(r^r>>>13)>>>0,r=Math.imul(r,0x4bf19f61)>>>0,((r^r>>>16)>>>0)/4294967296}function C(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=S(r,i,a),p=S(r+1,i,a),m=S(r,i+1,a),h=S(r+1,i+1,a),g=S(r,i,a+1),_=S(r+1,i,a+1),v=S(r,i+1,a+1),y=S(r+1,i+1,a+1),b=f+(p-f)*l,x=m+(h-m)*l,C=g+(_-g)*l,w=v+(y-v)*l,T=b+(x-b)*u;return T+(C+(w-C)*u-T)*d}function w(e,t,n){let r=0,i=.52,a=1;for(let o=0;o<4;o++)r+=i*C(e*a,t*a,n*a),a*=2.07,i*=.48;return r}function T(e,t,n,r,i,a,o,s,c=!0){let l=e*r+t*i+n*a,u=Math.max(0,l),d=Math.exp(-Math.abs(t)*6.8),f=b(t),p=b(-l*.5+.5),m=.42-.16*p,h=.25-.06*p,g=.26+.08*p,_=1.05-.38*p,v=.48-.16*p,y=.16+.08*p,S=x(0,.26,f),C=x(.18,.8,f),T=_+(m-_)*S,E=v+(h-v)*S,D=y+(g-y)*S;T+=(.055-T)*C,E+=(.115-E)*C,D+=(.245-D)*C;let O=u**8*(.24+.5*d);if(c){let e=u**90*.52,t=u**660*1.15,n=x(.99982,.99993,l)*4.2;T+=O*.92+e*.98+t*1.08+n*1,E+=O*.44+e*.58+t*.74+n*.84,D+=O*.12+e*.18+t*.36+n*.52}else T+=O*.18*.92,E+=O*.18*.44,D+=O*.18*.12;if(o&&t>.012){let r=1/(t+.11),i=e*r*.52,a=n*r*.52,o=w(i*1.15+3.1,1.4,a*.78-2.2),s=w(i*2.6-o*.85,3.7,a*1.95+o*.65),c=x(.47,.79,o*.58+s*.48)*x(.015,.12,t)*(1-x(.48,.86,t));if(c>.001){let e=u**1.75*(.42+.58*(1-x(.46,.72,s))),t=.22+1.02*e+.18*d,n=.14+.52*e+.09*d,r=.15+.18*e+.04*d,i=c*.64;T=T*(1-i)+t*i,E=E*(1-i)+n*i,D=D*(1-i)+r*i}}if(t<0){let e=1-x(-.22,0,t),n=.135+.045*u**4,r=.095+.025*u**4;T=T*(1-e)+n*e,E=E*(1-e)+r*e,D=D*(1-e)+.068*e}s[0]=T,s[1]=E,s[2]=D}function E(e,t,n=1024,r=512){let i=new Uint16Array(n*r*4),a=e.DataUtils.toHalfFloat,o=[0,0,0],s=t.x,c=t.y,l=t.z;for(let e=0;e<r;e++){let t=((e+.5)/r-.5)*Math.PI,u=Math.sin(t),d=Math.cos(t);for(let t=0;t<n;t++){let r=((t+.5)/n-.5)*Math.PI*2;T(d*Math.sin(r),u,d*Math.cos(r),s,c,l,!0,o,!1);let f=4*(t+e*n);i[f]=a(Math.min(o[0],24)),i[f+1]=a(Math.min(o[1],24)),i[f+2]=a(Math.min(o[2],24)),i[f+3]=a(1)}}let u=new e.DataTexture(i,n,r,e.RGBAFormat,e.HalfFloatType);return u.mapping=e.EquirectangularReflectionMapping,u.colorSpace=e.LinearSRGBColorSpace,u.magFilter=e.LinearFilter,u.minFilter=e.LinearFilter,u.generateMipmaps=!1,u.needsUpdate=!0,u}function D(e){let t=b(e*(2.51*e+.03)/(e*(2.43*e+.59)+.14)),n=t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055;return Math.round(b(n)*255)}function O(e,t,n=1024,r=512){let i=new Uint8Array(n*r*4),a=[0,0,0],o=t.x,s=t.y,c=t.z;for(let e=0;e<r;e++){let t=(1-(e+.5)/r)*Math.PI,l=Math.sin(t),u=Math.cos(t);for(let t=0;t<n;t++){let r=(t+.5)/n*Math.PI*2;T(-Math.cos(r)*l,u,Math.sin(r)*l,o,s,c,!0,a,!1);let d=4*(t+e*n);i[d]=D(a[0]*1.08),i[d+1]=D(a[1]*1.08),i[d+2]=D(a[2]*1.08),i[d+3]=255}}let l=new e.DataTexture(i,n,r,e.RGBAFormat,e.UnsignedByteType);return l.colorSpace=e.SRGBColorSpace,l.wrapS=e.RepeatWrapping,l.wrapT=e.ClampToEdgeWrapping,l.magFilter=e.LinearFilter,l.minFilter=e.LinearMipmapLinearFilter,l.generateMipmaps=!0,l.needsUpdate=!0,l}var k=`
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
  }
`,A=`
  uniform vec3 uSunDir;
  uniform float uTime;
  uniform float uWarp;
  uniform vec3 uWarpDir;
  uniform float uCloudCover;
  uniform float uSunVisibility;
  uniform float uStormMood;
  uniform float uFogHaze;
  varying vec3 vWorldDir;

  float hash21(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float vnoise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  // 5-octave rotated hash value-noise fBM (zero axis-aligned seams or sine stripes!) (#490)
  float fbm5(vec2 p) {
    float v = 0.0;
    float a = 0.50;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += a * vnoise2(p);
      p = rot * p * 2.03 + vec2(17.3, 9.7);
      a *= 0.50;
    }
    return v;
  }

  // True spherical cloud-shell projection (Earth R=6371 km, cloud deck altitude H km)
  vec2 cloudShellXZ(vec3 d, float H) {
    float R = 6371.0;
    float dy = max(d.y, 0.004);
    float t = sqrt(R * R * dy * dy + 2.0 * R * H + H * H) - R * dy;
    return d.xz * (t / max(H, 0.1));
  }

  float sampleLowStormDeck(vec2 p, float overcast) {
    vec2 warp = vec2(fbm5(p * 0.44 + vec2(4.1, 7.3)), fbm5(p * 0.44 + vec2(-6.7, 2.9))) - 0.5;
    vec2 q = p * 0.92 + warp * 1.18;
    float nBase = fbm5(q);
    float nBillow = fbm5(q * 2.15 + vec2(11.3, -5.8));
    float field = nBase * 0.65 + nBillow * 0.35;
    float lo = mix(0.56, 0.34, overcast);
    float hi = mix(0.75, 0.56, overcast);
    return smoothstep(lo, hi, field);
  }

  void main() {
    vec3 d = normalize(vWorldDir);

    // Gravitational sky-bending toward the anomaly during black-hole finale
    if (uWarp > 0.001) {
      vec3 toHole = normalize(uWarpDir);
      float align = dot(d, toHole);
      vec3 side = d - toHole * align;
      float sLen = max(0.0001, length(side));
      float pull = uWarp * 0.36 * exp(-2.2 * sLen) * smoothstep(-0.2, 0.72, align);
      d = normalize(d - (side / sLen) * pull);
    }

    vec3 sun = normalize(uSunDir);
    float sunDot = dot(d, sun);
    float sunCos = max(0.0, sunDot);
    float up = clamp(d.y, 0.0, 1.0);
    float horizon = exp(-abs(d.y) * 6.8);
    float anti = clamp(-sunDot * 0.5 + 0.5, 0.0, 1.0);

    float overcast = smoothstep(0.12, 0.82, uCloudCover);
    float sunVis = clamp(uSunVisibility, 0.0, 1.0);
    float storm = clamp(uStormMood, 0.0, 1.0);
    float haze = clamp(uFogHaze, 0.0, 1.0);
    float sunDiscVis = sunVis * (1.0 - overcast * 0.42);

    // Base Lap 1 golden-hour sunset sky (100% unchanged when overcast=0, storm=0, haze=0, sunVis=1)
    vec3 zenithClear = vec3(0.055, 0.115, 0.245);
    vec3 midClear = vec3(0.42 - 0.16 * anti, 0.25 - 0.06 * anti, 0.26 + 0.08 * anti);
    vec3 horClear = vec3(1.05 - 0.38 * anti, 0.48 - 0.16 * anti, 0.16 + 0.08 * anti);

    // Rich moody golden-hour Ardennes storm palette: deep storm-indigo clouds + warm golden western break (zero bleached grey!) (#441)
    vec3 zenithStorm = vec3(0.055, 0.092, 0.165);
    vec3 midStorm = vec3(0.115, 0.165, 0.255);
    vec3 horMist = mix(vec3(0.28, 0.36, 0.46), vec3(0.58, 0.38, 0.24), smoothstep(0.40, 0.88, sunVis));
    vec3 horStorm = mix(vec3(0.14, 0.20, 0.30), vec3(0.44, 0.25, 0.13), clamp(pow(sunCos, 1.8) * 0.72 + 0.18, 0.0, 1.0));

    vec3 zenith = mix(zenithClear, zenithStorm, clamp(overcast * 0.65 + storm * 0.55, 0.0, 1.0));
    vec3 midSky = mix(midClear, mix(vec3(0.20, 0.27, 0.38), midStorm, storm), clamp(overcast * 0.68 + storm * 0.52, 0.0, 1.0));
    vec3 horCol = mix(horClear, horMist, haze * 0.62);
    horCol = mix(horCol, horStorm, storm * 0.82);

    vec3 col = mix(horCol, midSky, smoothstep(0.0, 0.26, up));
    col = mix(col, zenith, smoothstep(0.18, 0.80, up));

    // Physical Mie forward scattering + crisp ~0.75 deg HDR setting sun modulated by cloud occlusion
    float mieBroad = pow(sunCos, 8.0) * (0.24 + 0.50 * horizon) * (0.14 + 0.86 * sunDiscVis);
    float mieAureole = pow(sunCos, 90.0) * 0.52 * pow(sunDiscVis, 1.15);
    float sunLimb = pow(sunCos, 660.0) * 1.15 * pow(sunDiscVis, 1.45);
    float sunDisc = smoothstep(0.99982, 0.99993, sunDot) * 4.2 * pow(sunDiscVis, 1.85);

    col += vec3(0.92, 0.44, 0.12) * mieBroad;
    col += vec3(0.98, 0.58, 0.18) * mieAureole;
    col += vec3(1.08, 0.74, 0.36) * sunLimb;
    col += vec3(1.00, 0.84, 0.52) * sunDisc;

    // 2-deck true spherical 5-octave volumetric clouds + directional Beer-Lambert self-shadowing (#490)
    if (d.y > 0.005) {
      float horFade = smoothstep(0.005, mix(0.09, 0.028, overcast), d.y);
      float driftScale = 1.0 + storm * 1.8;

      // Deck 1: High cirrus / altocumulus (H = 5.4 km)
      vec2 pHigh = cloudShellXZ(d, 5.4) * 0.46 + vec2(uTime * 0.0055, -uTime * 0.0022) * driftScale;
      vec2 hWarp = vec2(vnoise2(pHigh * 0.65 + vec2(2.3, 8.1)), vnoise2(pHigh * 0.65 + vec2(9.4, -3.7))) - 0.5;
      float highField = fbm5(pHigh * vec2(1.15, 0.85) + hWarp * 0.65);
      float highCov = smoothstep(mix(0.56, 0.36, overcast), mix(0.78, 0.62, overcast), highField) * horFade * 0.55;
      vec3 highClearCol = vec3(0.48, 0.34, 0.28) + vec3(0.85, 0.46, 0.16) * pow(sunCos, 2.2) * (0.35 + 0.65 * sunVis);
      vec3 highStormCol = vec3(0.20, 0.25, 0.34) + vec3(0.26, 0.18, 0.12) * pow(sunCos, 2.0) * sunVis;
      col = mix(col, mix(highClearCol, highStormCol, clamp(overcast * 0.65 + storm * 0.55, 0.0, 1.0)), highCov);

      // Deck 2: Billowing lower stratocumulus / storm deck (H = 1.8 km) with Beer-Lambert sun self-shadowing
      vec2 pLow = cloudShellXZ(d, 1.8) * 1.05 + vec2(uTime * 0.0085, uTime * 0.0036) * driftScale;
      float dens = sampleLowStormDeck(pLow, overcast);
      vec2 sunStep = normalize(sun.xz + vec2(1e-4, 0.0));
      float dSun1 = sampleLowStormDeck(pLow + sunStep * 0.35, overcast);
      float dSun2 = sampleLowStormDeck(pLow + sunStep * 0.90, overcast);
      float tauSun = clamp(dSun1 * 0.95 + dSun2 * 0.72 + dens * 0.25, 0.0, 2.4);
      float beer = exp(-tauSun * 1.45);
      float powder = 1.0 - exp(-dens * 2.8);
      float hg = pow(sunCos, 6.0) * 0.68 + pow(sunCos, 2.0) * 0.26;
      float lightTerm = clamp(beer * (0.42 + 0.58 * powder) + hg * beer * 0.85, 0.0, 1.35);

      vec3 clearBelly = vec3(0.18, 0.14, 0.17);
      vec3 clearLit = vec3(1.06, 0.58, 0.26) * (0.45 + 0.55 * sunVis);
      vec3 clearLowCol = mix(clearBelly, clearLit, clamp(lightTerm * 0.85 + horizon * 0.15, 0.0, 1.0));

      vec3 stormBelly = vec3(0.055, 0.082, 0.135);
      vec3 stormSilver = vec3(0.32, 0.38, 0.48) + vec3(0.46, 0.26, 0.12) * pow(sunCos, 2.4) * (0.28 + 0.72 * sunVis);
      vec3 stormLowCol = mix(stormBelly, stormSilver, clamp(lightTerm, 0.0, 1.0));

      vec3 lowCol = mix(clearLowCol, stormLowCol, clamp(overcast * 0.75 + storm * 0.70, 0.0, 1.0));
      float lowAlpha = dens * horFade * mix(0.48, 0.95, overcast);
      col = mix(col, lowCol, lowAlpha);

      // Non-periodic distant Ardennes rain-shaft curtain hanging beneath storm deck near horizon (#490, #585)
      float azNoise = vnoise2(vec2(atan(d.z, d.x) * 6.5 + uTime * 0.04, d.y * 2.2));
      float shaftMask = (1.0 - smoothstep(0.015, 0.20, d.y)) * smoothstep(0.0, 0.025, d.y)
        * clamp(overcast * 0.55 + storm * 0.85, 0.0, 1.0) * (0.55 + 0.45 * azNoise);
      col = mix(col, vec3(0.075, 0.110, 0.175), shaftMask * 0.44);
    }

    // Warm golden-apricot atmospheric horizon band + moody deep blue-slate valley mist with amber sun break (#441)
    col += vec3(0.40, 0.20, 0.07) * exp(-abs(d.y) * 24.0) * (0.42 + 0.58 * pow(sunCos, 2.5)) * (1.0 - 0.52 * storm);
    vec3 mistBandCol = mix(vec3(0.24, 0.32, 0.42), vec3(0.56, 0.37, 0.23), smoothstep(0.45, 0.90, sunVis));
    vec3 stormMistWarm = mix(vec3(0.16, 0.23, 0.33), vec3(0.42, 0.24, 0.12), pow(sunCos, 2.2) * 0.65);
    mistBandCol = mix(mistBandCol, stormMistWarm, storm * 0.80);
    float mistBand = exp(-abs(d.y) * mix(12.0, 8.2, storm)) * haze * 0.56;
    col = mix(col, mistBandCol, clamp(mistBand, 0.0, 0.72));

    // Below-horizon warm amber-earth / cool wet-valley ground silhouette (#585)
    if (d.y < 0.0) {
      float down = 1.0 - smoothstep(-0.18, 0.0, d.y);
      vec3 groundClear = vec3(0.085 + 0.035 * pow(sunCos, 4.0), 0.062 + 0.018 * pow(sunCos, 4.0), 0.046);
      vec3 groundStorm = vec3(0.055, 0.066, 0.082);
      vec3 ground = mix(groundClear, groundStorm, clamp(haze * 0.45 + storm * 0.75, 0.0, 1.0));
      col = mix(col, ground, down);
    }

    // Twilight darkening toward black hole during finale
    if (uWarp > 0.001) {
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      vec3 voidTint = mix(vec3(luma * 0.28, luma * 0.36, luma * 0.68), col * vec3(0.9, 0.52, 0.32), 0.32);
      col = mix(col, voidTint, uWarp * 0.78);
      col *= (1.0 - 0.58 * uWarp);
    }

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function j(e=r,t=null,n={}){let i=e||r,a=!!t?.isWebGPURenderer,o=new i.Vector3,s=n.sunDir??y;Array.isArray(s)?o.set(s[0],s[1],s[2]):s?.isVector3?o.copy(s):o.set(...y),o.lengthSq()<1e-6&&o.set(...y),o.normalize();let c=new i.Group;c.name=`Track · sunset sky rig`;let l=[],u=[],d=[],f=!1,m=new WeakMap;function h(e){if(!e||typeof e.wgslFn!=`function`)return null;let t=m.get(e);if(t)return t;let n=e.wgslFn(`
fn sky_hash21(p: vec2f) -> f32 {
  var p3 = fract(vec3f(p.x, p.y, p.x) * vec3f(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + vec3f(33.33));
  return fract((p3.x + p3.y) * p3.z);
}
`),r=e.wgslFn(`
fn sky_vnoise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (vec2f(3.0) - vec2f(2.0) * f);
  let a = sky_hash21(i);
  let b = sky_hash21(i + vec2f(1.0, 0.0));
  let c = sky_hash21(i + vec2f(0.0, 1.0));
  let d = sky_hash21(i + vec2f(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
`,[n]),i=e.wgslFn(`
fn sky_fbm5(pIn: vec2f) -> f32 {
  var p = pIn;
  var v = 0.0;
  var a = 0.50;
  for (var i: i32 = 0; i < 5; i = i + 1) {
    v += a * sky_vnoise(p);
    let rx = p.x * 0.80 - p.y * 0.60;
    let ry = p.x * 0.60 + p.y * 0.80;
    p = vec2f(rx, ry) * 2.03 + vec2f(17.3, 9.7);
    a *= 0.50;
  }
  return v;
}
`,[r]),a=e.wgslFn(`
fn sky_sampleLowDeck(p: vec2f, overcast: f32) -> f32 {
  let warp = vec2f(
    sky_fbm5(p * 0.44 + vec2f(4.1, 7.3)),
    sky_fbm5(p * 0.44 + vec2f(-6.7, 2.9))
  ) - vec2f(0.5);
  let q = p * 0.92 + warp * 1.18;
  let nBase = sky_fbm5(q);
  let nBillow = sky_fbm5(q * 2.15 + vec2f(11.3, -5.8));
  let field = nBase * 0.65 + nBillow * 0.35;
  let lo = mix(0.56, 0.34, overcast);
  let hi = mix(0.75, 0.56, overcast);
  return smoothstep(lo, hi, field);
}
`,[i]);return t=e.wgslFn(`
fn sky_evalVolumetricClouds(
  baseCol: vec3f,
  d: vec3f,
  sunDir: vec3f,
  time: f32,
  overcast: f32,
  storm: f32,
  sunVis: f32,
  horizon: f32
) -> vec3f {
  if (d.y <= 0.005) {
    return baseCol;
  }
  var col = baseCol;
  let sunCos = max(0.0, dot(d, sunDir));
  let sunSafe = max(sunCos, 0.0001);
  let horFade = smoothstep(0.005, mix(0.09, 0.028, overcast), d.y);
  let driftScale = 1.0 + storm * 1.8;
  let R = 6371.0;
  let dy = max(d.y, 0.004);

  // Deck 1: High cirrus / altocumulus (spherical shell H = 5.4 km)
  let hHigh = 5.4;
  let tHigh = sqrt(R * R * dy * dy + 2.0 * R * hHigh + hHigh * hHigh) - R * dy;
  let pHigh = d.xz * (tHigh / hHigh) * 0.46 + vec2f(time * 0.0055, -time * 0.0022) * driftScale;
  let hWarp = vec2f(
    sky_vnoise(pHigh * 0.65 + vec2f(2.3, 8.1)),
    sky_vnoise(pHigh * 0.65 + vec2f(9.4, -3.7))
  ) - vec2f(0.5);
  let highField = sky_fbm5(pHigh * vec2f(1.15, 0.85) + hWarp * 0.65);
  let highCov = smoothstep(mix(0.56, 0.36, overcast), mix(0.78, 0.62, overcast), highField) * horFade * 0.55;
  let highClearCol = vec3f(0.48, 0.34, 0.28) + vec3f(0.85, 0.46, 0.16) * pow(sunSafe, 2.2) * (0.35 + 0.65 * sunVis);
  let highStormCol = vec3f(0.20, 0.25, 0.34) + vec3f(0.26, 0.18, 0.12) * pow(sunSafe, 2.0) * sunVis;
  col = mix(col, mix(highClearCol, highStormCol, clamp(overcast * 0.65 + storm * 0.55, 0.0, 1.0)), highCov);

  // Deck 2: Billowing lower stratocumulus / storm deck (spherical shell H = 1.8 km) + Beer-Lambert self-shadowing
  let hLow = 1.8;
  let tLow = sqrt(R * R * dy * dy + 2.0 * R * hLow + hLow * hLow) - R * dy;
  let pLow = d.xz * (tLow / hLow) * 1.05 + vec2f(time * 0.0085, time * 0.0036) * driftScale;
  let dens = sky_sampleLowDeck(pLow, overcast);
  let sunXZLen = max(length(sunDir.xz), 0.0001);
  let sunStep = sunDir.xz / sunXZLen;
  let dSun1 = sky_sampleLowDeck(pLow + sunStep * 0.35, overcast);
  let dSun2 = sky_sampleLowDeck(pLow + sunStep * 0.90, overcast);
  let tauSun = clamp(dSun1 * 0.95 + dSun2 * 0.72 + dens * 0.25, 0.0, 2.4);
  let beer = exp(-tauSun * 1.45);
  let powder = 1.0 - exp(-dens * 2.8);
  let hg = pow(sunSafe, 6.0) * 0.68 + pow(sunSafe, 2.0) * 0.26;
  let lightTerm = clamp(beer * (0.42 + 0.58 * powder) + hg * beer * 0.85, 0.0, 1.35);

  let clearBelly = vec3f(0.18, 0.14, 0.17);
  let clearLit = vec3f(1.06, 0.58, 0.26) * (0.45 + 0.55 * sunVis);
  let clearLowCol = mix(clearBelly, clearLit, clamp(lightTerm * 0.85 + horizon * 0.15, 0.0, 1.0));

  let stormBelly = vec3f(0.055, 0.082, 0.135);
  let stormSilver = vec3f(0.32, 0.38, 0.48) + vec3f(0.46, 0.26, 0.12) * pow(sunSafe, 2.4) * (0.28 + 0.72 * sunVis);
  let stormLowCol = mix(stormBelly, stormSilver, clamp(lightTerm, 0.0, 1.0));

  let lowCol = mix(clearLowCol, stormLowCol, clamp(overcast * 0.75 + storm * 0.70, 0.0, 1.0));
  let lowAlpha = dens * horFade * mix(0.48, 0.95, overcast);
  col = mix(col, lowCol, lowAlpha);

  // Non-periodic distant Ardennes rain-shaft curtain hanging beneath storm base near horizon (#490, #585)
  let azNoise = sky_vnoise(vec2f(d.x * 7.5 - d.z * 5.8 + time * 0.04, d.y * 4.5 + 3.1));
  let shaftMask = (1.0 - smoothstep(0.015, 0.20, d.y)) * smoothstep(0.0, 0.025, d.y)
    * clamp(overcast * 0.55 + storm * 0.85, 0.0, 1.0) * (0.55 + 0.45 * azNoise);
  col = mix(col, vec3f(0.075, 0.110, 0.175), shaftMask * 0.44);

  return col;
}
`,[r,i,a]),m.set(e,t),t}function g(e,t,n){let{Fn:r,float:i,vec3:a,vec4:o,clamp:s,mix:c,smoothstep:l,max:u,abs:d,exp:f,pow:p,dot:m,length:g,normalize:_,positionLocal:v,cameraPosition:y,cameraViewMatrix:b,cameraProjectionMatrix:x,varyingProperty:S,uniform:C}=t,w=h(t),T=C(n.clone()),E=C(0),D=C(0),O=C(new e.Vector3(0,0,1)),k=C(.12),A=C(1),j=C(0),M=C(0),N=new e.MeshBasicNodeMaterial({name:`Track · sunset sky dome (WebGPU TSL HDR)`,side:e.BackSide,depthWrite:!1,depthTest:!0,depthFunc:e.LessEqualDepth,fog:!1,toneMapped:!1}),P=S(`vec3`,`vSunsetSkyDir`);return N.vertexNode=r(()=>{P.assign(v);let e=y.add(v),t=x.mul(b).mul(o(e,1)).toVar();return o(t.x,t.y,t.w.mul(.999999),t.w)})(),N.colorNode=r(()=>{let e=_(P).toVar(),t=_(O).toVar(),n=m(e,t).toVar(),r=e.sub(t.mul(n)).toVar(),o=u(i(1e-4),g(r)).toVar(),h=D.mul(.36).mul(f(o.mul(-2.2))).mul(l(-.2,.72,n)).toVar(),v=_(e.sub(r.div(o).mul(h))).toVar(),y=_(T).toVar(),b=m(v,y).toVar(),x=u(i(0),b).toVar(),S=u(x,i(1e-4)).toVar(),C=s(v.y,0,1).toVar(),N=f(d(v.y).negate().mul(6.8)).toVar(),F=s(b.negate().mul(.5).add(.5),0,1).toVar(),I=l(.12,.82,k).toVar(),L=s(A,0,1).toVar(),R=s(j,0,1).toVar(),z=s(M,0,1).toVar(),B=L.mul(i(1).sub(I.mul(.42))).toVar(),V=u(B,i(1e-4)).toVar(),H=a(.055,.115,.245),U=a(i(.42).sub(F.mul(.16)),i(.25).sub(F.mul(.06)),i(.26).add(F.mul(.08))),W=a(i(1.05).sub(F.mul(.38)),i(.48).sub(F.mul(.16)),i(.16).add(F.mul(.08))),G=s(I.mul(.65).add(R.mul(.55)),0,1).toVar(),K=c(H,a(.055,.092,.165),G),ee=c(a(.2,.27,.38),a(.115,.165,.255),R),te=c(U,ee,s(I.mul(.68).add(R.mul(.52)),0,1)),q=c(a(.28,.36,.46),a(.58,.38,.24),l(.4,.88,L)),J=c(a(.14,.2,.3),a(.44,.25,.13),s(p(S,i(1.8)).mul(.72).add(.18),0,1)),ne=c(c(W,q,z.mul(.62)),J,R.mul(.82)),Y=c(ne,te,l(0,.26,C)).toVar();Y.assign(c(Y,K,l(.18,.8,C))),Y.addAssign(a(.62,.3,.1).mul(N.mul(i(1).sub(F.mul(.4))).mul(.5)).mul(i(1).sub(R.mul(.82))).mul(i(.22).add(L.mul(.78))));let re=p(S,i(8)).mul(i(.24).add(N.mul(.5))).mul(i(.14).add(B.mul(.86))).toVar(),ie=p(S,i(90)).mul(.52).mul(p(V,i(1.15))).toVar(),ae=p(S,i(660)).mul(1.15).mul(p(V,i(1.45))).toVar(),oe=l(.99982,.99993,b).mul(4.2).mul(p(V,i(1.85))).toVar();Y.addAssign(a(.92,.44,.12).mul(re)),Y.addAssign(a(.98,.58,.18).mul(ie)),Y.addAssign(a(1.08,.74,.36).mul(ae)),Y.addAssign(a(1,.84,.52).mul(oe)),w&&Y.assign(w({baseCol:Y,d:v,sunDir:y,time:E,overcast:I,storm:R,sunVis:L,horizon:N}));let se=c(a(.24,.32,.42),a(.56,.37,.23),l(.45,.9,L)),ce=c(a(.16,.23,.33),a(.42,.24,.12),p(S,i(2.2)).mul(.65)),le=c(se,ce,R.mul(.8)),X=s(f(d(v.y).negate().mul(c(i(12),i(8.2),R))).mul(z).mul(.56),0,.72);Y.assign(c(Y,le,X));let Z=l(-.18,0,v.y).oneMinus().toVar(),Q=a(i(.105).add(p(S,i(4)).mul(.038)),i(.075).add(p(S,i(4)).mul(.02)),i(.055)),ue=c(Q,a(.055,.066,.082),s(z.mul(.45).add(R.mul(.75)),0,1));return Y.assign(c(Y,ue,Z)),Y})(),{domeMat:N,skyUniforms:{uSunDir:T,uTime:E,uWarp:D,uWarpDir:O,uCloudCover:k,uSunVisibility:A,uStormMood:j,uFogHaze:M}}}let _=n.domeRadius??80,v=new i.SphereGeometry(_,48,32);l.push(v);let S,C=null,w=null;if(!a)C={uSunDir:{value:o.clone()},uTime:{value:0},uWarp:{value:0},uWarpDir:{value:new i.Vector3(0,0,1)},uCloudCover:{value:.12},uSunVisibility:{value:1},uStormMood:{value:0},uFogHaze:{value:0}},S=new i.ShaderMaterial({name:`Track · sunset sky dome (GLSL)`,side:i.BackSide,depthWrite:!1,depthTest:!1,fog:!1,uniforms:C,vertexShader:k,fragmentShader:A});else{let e=n.tsl||i.TSL;if(i.MeshBasicNodeMaterial&&e?.Fn&&e?.cameraPosition&&e?.positionLocal){let t=g(i,e,o);S=t.domeMat,C=t.skyUniforms}else w=O(i,o,1024,512),d.push(w),S=new i.MeshBasicMaterial({name:`Track · sunset sky dome (WebGPU)`,map:w,color:new i.Color(0xffffff),side:i.BackSide,depthWrite:!1,depthTest:!0,depthFunc:i.LessEqualDepth,fog:!1,toneMapped:!1})}u.push(S);let T=new i.Mesh(v,S);T.name=`Track · sunset sky dome`,T.frustumCulled=!1,T.renderOrder=-1e3;let D=new i.Vector3;T.onBeforeRender=(e,t,n)=>{n&&(n.getWorldPosition(D),T.position.copy(D),T.updateMatrixWorld(),T.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,T.matrixWorld))},c.add(T);let j=n.shadowRange??14,M=n.shadowSize??2048,N=n.sunDistance??110,P=new i.DirectionalLight(n.sunColor??0xffb460,n.sunIntensity??2.95);P.name=`Track · sunset sun`,P.castShadow=n.castShadow!==!1,P.shadow.mapSize.set(M,M),P.shadow.camera.left=-j,P.shadow.camera.right=j,P.shadow.camera.top=j,P.shadow.camera.bottom=-j,P.shadow.camera.near=Math.max(2,N-55),P.shadow.camera.far=N+55,P.shadow.camera.updateProjectionMatrix(),P.shadow.bias=-18e-5,P.shadow.normalBias=.01,P.shadow.radius=3,P.target.name=`Track · sunset sun target`,c.add(P,P.target);let F=new i.HemisphereLight(n.hemiSkyColor??0xd2e0f5,n.hemiGroundColor??7231042,n.hemiIntensity??1.68);F.name=`Track · sunset hemisphere bounce`,c.add(F);let I=new i.DirectionalLight(n.rimColor??0xffca96,n.rimIntensity??0);I.name=`Track · twilight rim bounce`,I.castShadow=!1,I.position.copy(o).multiplyScalar(-50),I.position.y=Math.max(26,Math.abs(I.position.y)+20),c.add(I);let L=new i.Color(n.fogColor??0xc48256),R=n.fogDensity??34e-5,z=new i.FogExp2(L.getHex(),R),B=null,V=E(i,o,1024,512),H=!0,U=(async()=>{if(t&&!f){if(a){if(!C)try{let e=await p(()=>import(`./three.webgpu-Coh9UCUv.js`),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url);if(!f&&e?.MeshBasicNodeMaterial&&e?.TSL?.Fn){let t=g(e,e.TSL,o),n=S;S=t.domeMat,C=t.skyUniforms,T.material=S,u.push(S),n?.dispose?.(),w&&=(w.dispose(),null),ye()}}catch{}if(t.hasInitialized&&!t.hasInitialized())return;let e=t.getMRT?.()??null,n=t.getRenderTarget?.()??null,r=t.getActiveCubeFace?.()??0,a=t.getActiveMipmapLevel?.()??0,s=t.toneMapping,c=null;try{let{PMREMGenerator:e}=await p(async()=>{let{PMREMGenerator:e}=await import(`./three.webgpu-Coh9UCUv.js`);return{PMREMGenerator:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url);if(f)return;if(t.setMRT?.(null),t.setRenderTarget?.(null),t.toneMapping=i.NoToneMapping,c=new e(t),await c.compileEquirectangularShader(),f){c.dispose();return}let n=c.fromEquirectangular(V);if(f){n.dispose();return}H&&=(V.dispose(),!1),B=n,V=n.texture}catch(e){console.warn(`Track sunset-sky: WebGPU PMREM prefilter fallback`,e)}finally{c?.dispose(),t.toneMapping=s,t.setMRT?.(e),t.setRenderTarget?.(n,r,a)}}else if(typeof i.PMREMGenerator==`function`&&t.isWebGLRenderer){let e=null;try{e=new i.PMREMGenerator(t);let n=e.fromEquirectangular(V);H&&=(V.dispose(),!1),B=n,V=n.texture}catch(e){console.warn(`Track sunset-sky: WebGL PMREM prefilter fallback`,e)}finally{e?.dispose()}}}})(),W=new i.Vector3,G=new i.Vector3,K=new i.Vector3,ee=new i.Vector3(0,1,0),te=new i.Vector3,q=new i.Color(2038316),J=new i.Color(0xffffff),ne=new i.Color(4142676),Y=new i.Color(5398642),re=P.color.clone(),ie=F.color.clone(),ae=F.groundColor.clone(),oe=I.color.clone(),se=P.intensity,ce=F.intensity,le=I.intensity,X=new i.Color(0xffbf7a),Z=new i.Color(0x98b4d2),Q=new i.Color(8299727),ue=new i.Color(3813928),de=new i.Color(6851252),fe=new i.Color(5400448),pe=new i.Color(0xb88662),me=new i.Color(4018536),he=new i.Color,ge=new i.Color,_e=new i.Color,$={cloudCover:.12,sunVisibility:1,fogFactor:0,rainIntensity:0,wetness:0,stormMood:0},ve=0;function ye(){let e=$.cloudCover,t=$.sunVisibility,n=$.fogFactor,r=$.stormMood,i=$.wetness,a=ve;C?(C.uCloudCover.value=e,C.uSunVisibility.value=t,C.uStormMood.value=r,C.uFogHaze.value=n,C.uWarp.value=a):S?.color&&(_e.copy(J).lerp(Y,r*.5),S.color.copy(_e).lerp(ne,a*.88));let o=x(.68,.92,t)*x(.15,.55,i)*(1-r)*.075,s=1-r*.55,c=Math.min(1,(.04+.96*t**1.25)*s+o);P.intensity=se*c*(1-.72*a),P.color.copy(re).lerp(X,r*.85),F.color.copy(ie).lerp(Z,n*.55).lerp(Q,r*.85),F.groundColor.copy(ae).lerp(ue,b(i*.72+r*.28)),F.intensity=ce*(1-.19*r+.04*n*(1-r))*(1-.55*a),I.color.copy(oe).lerp(de,r*.82),I.intensity=le*(1+.1*r)*(1+.7*a);let l=R+n*86e-5+r*24e-5;z.density=l*(1+2.6*a);let u=x(.55,.9,t);he.copy(fe).lerp(pe,u),ge.copy(L).lerp(he,n*.82).lerp(me,r*.82),z.color.copy(ge).lerp(q,a*.85)}function be(e=null){if(!e)$.cloudCover=.12,$.sunVisibility=1,$.fogFactor=0,$.rainIntensity=0,$.wetness=0,$.stormMood=0;else{let t=b(Number.isFinite(e.cloudCover)?e.cloudCover:.12),n=b(Number.isFinite(e.sunVisibility)?e.sunVisibility:1),r=b(Number.isFinite(e.fogFactor)?e.fogFactor:0),i=b(Number.isFinite(e.rainIntensity)?e.rainIntensity:0),a=b(Number.isFinite(e.wetness)?e.wetness:0),o=b(i*.74+Math.max(0,t-.5)*.65);$.cloudCover=t,$.sunVisibility=n,$.fogFactor=r,$.rainIntensity=i,$.wetness=a,$.stormMood=o}ye()}function xe(e){W.copy(e),G.crossVectors(ee,o),G.lengthSq()<1e-4?G.set(1,0,0):G.normalize(),K.crossVectors(o,G).normalize();let t=j*2/Math.max(1,M),n=Math.round(W.dot(G)/t)*t,r=Math.round(W.dot(K)/t)*t,i=Math.round(W.dot(o)/t)*t;te.set(0,0,0).addScaledVector(G,n).addScaledVector(K,r).addScaledVector(o,i),P.target.position.copy(te),P.position.copy(te).addScaledVector(o,N),P.target.updateMatrixWorld(),P.updateMatrixWorld()}xe(W);function Se(e){Array.isArray(e)?o.set(e[0],e[1],e[2]):e?.isVector3&&o.copy(e),o.lengthSq()>1e-6&&o.normalize(),C&&C.uSunDir.value.copy(o),I.position.copy(o).multiplyScalar(-50),I.position.y=Math.max(26,Math.abs(I.position.y)+20),xe(P.target.position)}function Ce(e=0,t=null){ve=b(e),C&&(t?.isVector3?C.uWarpDir.value.copy(t).normalize():Array.isArray(t)&&C.uWarpDir.value.set(t[0],t[1],t[2]).normalize()),ye()}function we(e,t=0,n=null){f||(C&&(C.uTime.value=t),n&&(Array.isArray(n)?W.set(n[0],n[1],n[2]):W.copy(n),T.position.copy(W),xe(W)))}function Te(){return V}function Ee(){if(!f){f=!0,c.removeFromParent();for(let e of l)e.dispose();for(let e of u)e.dispose();for(let e of d)e.dispose();B?.dispose(),H&&V?.dispose(),B=null,V=null}}return{root:c,sunLight:P,hemiLight:F,rimLight:I,sunDirection:o,fog:z,ready:U,getEnvMap:Te,setSunDirection:Se,updateShadowCenter:xe,setWeather:be,setWarp:Ce,update:we,dispose:Ee}}var M=`./`,N=`${M}assets/track/circuit.glb`,P=`${M}assets/track/circuit-collider.glb`,F={asphaltNormal:`${M}assets/yard/asphalt-normal.webp`,asphaltOrm:`${M}assets/yard/asphalt-orm.webp`,spallNormal:`${M}assets/architecture/spall-normal.webp`,spallOrm:`${M}assets/architecture/spall-orm.webp`,clayNormal:`${M}assets/architecture/clay-normal.webp`,clayOrm:`${M}assets/architecture/clay-orm.webp`};function I(e=``,t=``){let n=`${t} ${e}`.toLowerCase();return/(kerb|curb|rumble|vibrador|zebra|redwhite)/.test(n)?`kerb`:/(gravel|sand|trap|bunker|pebble)/.test(n)?`gravel`:/(grass|turf|lawn|meadow|terrain|hill|ground|dirt|soil|mud|field)/.test(n)?`grass`:/(wall|barrier|guard|rail|armco|tire|tyre|fence|concrete_wall|pitwall|pit_wall|building|stand|garage|bridge|tower|gantry)/.test(n)?`wall`:/(pit_lane|pitlane|pit_road|pitroad|pit_asphalt|pitasphalt|pit_exit|pit_entry|pit__)/.test(n)?`pit`:(/(asphalt|tarmac|road|track|groove|circuit|pavement|street|line|start|finish|grid|runoff)/.test(n),`asphalt`)}function L(e=``,t=``){let n=`${e} ${t}`.toLowerCase();return/(ferris|wheel|groove|tree|foliage|leaf|leaves|bush|shrub|crowd|spectator|flag|banner|sky|cloud|lamp_glow|light_cone|balloon|wire|cable|antenna|sign_board|billboard|overhead|gantry_top)/.test(n)}function R(e,t=``,n=``){if(e===`asphalt`||e===`pit`||e===`kerb`||e===`gravel`||e===`grass`)return!0;let r=`${t} ${n}`.toLowerCase();return/(road|asphalt|track|groove|kerb|curb|grass|gravel|terrain|ground)/.test(r)}function z(e){return e?e.isWebGPURenderer?Math.min(16,e.getMaxAnisotropy?.()||e.capabilities?.getMaxAnisotropy?.()||16):Math.min(16,e.capabilities?.getMaxAnisotropy?.()||8):16}function B(e,t,n){let r=[t.map,t.normalMap,t.roughnessMap,t.metalnessMap,t.aoMap,t.bumpMap,t.alphaMap,t.emissiveMap];for(let t of r)t&&(t.generateMipmaps=!0,t.minFilter=e.LinearMipmapLinearFilter,t.magFilter=e.LinearFilter,t.anisotropy=Math.max(t.anisotropy||1,n),t.needsUpdate=!0)}function V(e,t){if(typeof document>`u`&&typeof ImageBitmap>`u`)return{maps:{},dispose(){}};let n=new e.TextureLoader,r={},i=[];for(let[a,o]of Object.entries(F)){let s=n.load(o,void 0,void 0,()=>{});s.wrapS=e.RepeatWrapping,s.wrapT=e.RepeatWrapping,s.colorSpace=e.NoColorSpace,s.anisotropy=t,s.generateMipmaps=!0,s.minFilter=e.LinearMipmapLinearFilter,s.magFilter=e.LinearFilter,r[a]=s,i.push(s)}return{maps:r,dispose(){for(let e of i)e.dispose()}}}function H(e=r,t=!1){let n=e||r;return t&&n.TSL?.uniform?{uTrackWetness:n.TSL.uniform(0),uTrackPuddles:n.TSL.uniform(0),uTrackRain:n.TSL.uniform(0),uTrackWeatherTime:n.TSL.uniform(0),uTrackSkyReflectCol:n.TSL.uniform(new n.Vector3(.24,.32,.45)),uTrackSunVis:n.TSL.uniform(1)}:{uTrackWetness:{value:0},uTrackPuddles:{value:0},uTrackRain:{value:0},uTrackWeatherTime:{value:0},uTrackSkyReflectCol:{value:new n.Vector3(.24,.32,.45)},uTrackSunVis:{value:1}}}function U(e,t,n,r,i,a=null){if(!r||!i||t.userData?.__trackDetailPbr)return;t.userData={...t.userData||{},__trackDetailPbr:n};let o=`track-detail-v4:${n}`,s=t.onBeforeCompile,c=typeof t.customProgramCacheKey==`function`&&t.customProgramCacheKey!==e.Material.prototype.customProgramCacheKey?t.customProgramCacheKey():``;t.customProgramCacheKey=()=>`${c}:${o}`;let l=n===`asphalt`?[2.35,.21,.042,.88,.84,.96,.2,0]:n===`gravel`?[2.63,.417,.065,.92,.84,.98,.24,0]:n===`grass`?[1.65,.286,.0526,.68,.86,.98,.2,0]:n===`kerb`?[.68,.13,.045,.48,.72,.92,.14,0]:[.58,.11,.036,.78,.72,.96,.22,1],u=l[7]>.5,d=n===`asphalt`||n===`kerb`,f=u?`(abs(vTrackWNorm.x) > abs(vTrackWNorm.z) ? vTrackWPos.zy : vTrackWPos.xy)`:`vTrackWPos.xz`,p=n===`asphalt`?`
        diffuseColor.rgb *= mix(1.0, 0.56, twDamp) * mix(1.0, 0.86, twPuddle);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.95, 0.98, 1.04), twDamp * 0.25);`:n===`kerb`?`
        diffuseColor.rgb *= mix(1.0, 0.68, twDamp);`:`
        diffuseColor.rgb *= mix(1.0, 0.78, clamp(uTrackWetness, 0.0, 1.0) * 0.85);`,m=n===`asphalt`?`
        float dryRough = clamp(mix(${l[4].toFixed(3)}, ${l[5].toFixed(3)}, detailRough), 0.84, 0.96);
        float dampRough = mix(dryRough, 0.26 + detailRough * 0.12, twDamp);
        float farWetAA = smoothstep(45.0, 160.0, twCamDist) * 0.10;
        float puddleRough = 0.055 + farWetAA * 0.45 + twRippleEnv * 0.025;
        roughnessFactor = mix(dampRough, puddleRough, twPuddle);`:n===`kerb`?`
        float dryRough = clamp(mix(${l[4].toFixed(3)}, ${l[5].toFixed(3)}, detailRough), 0.45, 0.99);
        float dampRough = mix(dryRough, 0.28 + detailRough * 0.08, twDamp);
        roughnessFactor = mix(dampRough, 0.12, twPuddle * 0.70);`:`
        float dryRough = clamp(mix(${l[4].toFixed(3)}, ${l[5].toFixed(3)}, detailRough), 0.45, 0.99);
        roughnessFactor = mix(dryRough, ${n===`wall`?`0.44`:n===`gravel`?`0.56`:`0.60`}, clamp(uTrackWetness, 0.0, 1.0) * 0.85);`,h=n===`grass`?`
        // Multi-scale organic Ardennes meadow breakup (3.5m + 19m rotated olive / dry-gold / deep-green)
        float meadowA = trackMacroNoise(twBase * ${l[1].toFixed(4)});
        float meadowB = trackMacroNoise(trackRotUV(twBase) * ${l[2].toFixed(4)} + vec2(7.3, 13.1));
        vec3 dryGold = diffuseColor.rgb * vec3(1.16, 1.04, 0.76);
        vec3 deepPine = diffuseColor.rgb * vec3(0.76, 0.88, 0.74);
        vec3 oliveMid = diffuseColor.rgb * vec3(0.96, 1.02, 0.84);
        vec3 meadowCol = mix(deepPine, oliveMid, smoothstep(0.22, 0.78, meadowA));
        meadowCol = mix(meadowCol, dryGold, smoothstep(0.45, 0.88, meadowB) * 0.62);
        diffuseColor.rgb = meadowCol * detailAO;${p}`:n===`gravel`?`
        // Loose mineral stone/pebble tonal & crevice variation (never flat beige mud!)
        float pebbleTone = mix(ormFine.r, ormMid.g, 0.45);
        float driftPatch = trackMacroNoise(trackRotUV(twBase) * ${l[2].toFixed(4)});
        vec3 warmStone = vec3(1.10, 1.04, 0.94);
        vec3 coolSlate = vec3(0.78, 0.80, 0.84);
        diffuseColor.rgb *= mix(coolSlate, warmStone, smoothstep(0.25, 0.78, pebbleTone))
          * mix(0.86, 1.08, driftPatch) * detailAO;${p}`:n===`asphalt`?`
        // Non-repeating bitumen weathering + subtle rubber-line darkening + tar micro-cracks
        float macroWear = trackMacroNoise(trackRotUV(twBase) * ${l[2].toFixed(4)});
        float crack = smoothstep(0.18, 0.04, abs(ormMid.r - 0.5) + 0.14 * (ormFine.r - 0.5));
        diffuseColor.rgb *= detailAO * mix(0.84, 1.08, macroWear) * (1.0 - 0.14 * crack);${p}`:`
        // Weathered concrete / painted kerb mortar & stain variation
        float stain = trackMacroNoise(trackRotUV(twBase) * ${l[2].toFixed(4)} + vec2(3.1, 9.7));
        diffuseColor.rgb *= detailAO * mix(0.82, 1.08, stain);${p}`,g=a||{uTrackWetness:{value:0},uTrackPuddles:{value:0},uTrackRain:{value:0},uTrackWeatherTime:{value:0},uTrackSkyReflectCol:{value:new e.Vector3(.72,.82,.94)},uTrackSunVis:{value:1}};t.onBeforeCompile=function(e,t){s?.call(this,e,t),e.uniforms.uTrackDetailNorm={value:r},e.uniforms.uTrackDetailOrm={value:i},e.uniforms.uTrackWetness=g.uTrackWetness,e.uniforms.uTrackPuddles=g.uTrackPuddles,e.uniforms.uTrackRain=g.uTrackRain,e.uniforms.uTrackWeatherTime=g.uTrackWeatherTime,e.uniforms.uTrackSkyReflectCol=g.uTrackSkyReflectCol,e.uniforms.uTrackSunVis=g.uTrackSunVis,e.vertexShader=`varying vec3 vTrackWPos; varying vec3 vTrackWNorm;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
      vec4 twPos = modelMatrix * vec4(transformed, 1.0);
      vTrackWPos = twPos.xyz;
      vTrackWNorm = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=`
      uniform sampler2D uTrackDetailNorm;
      uniform sampler2D uTrackDetailOrm;
      uniform float uTrackWetness;
      uniform float uTrackPuddles;
      uniform float uTrackRain;
      uniform float uTrackWeatherTime;
      uniform vec3 uTrackSkyReflectCol;
      uniform float uTrackSunVis;
      varying vec3 vTrackWPos;
      varying vec3 vTrackWNorm;
      vec2 trackRotUV(vec2 p) {
        return mat2(0.80, -0.60, 0.60, 0.80) * p;
      }
      float trackHash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.53);
        return fract(p.x * p.y);
      }
      float trackMacroNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(trackHash21(i), trackHash21(i + vec2(1.0, 0.0)), u.x),
          mix(trackHash21(i + vec2(0.0, 1.0)), trackHash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      float trackPuddleBasin(vec2 wp) {
        vec2 warp = vec2(
          trackMacroNoise(wp * 0.14 + vec2(3.1, 7.7)),
          trackMacroNoise(wp * 0.14 + vec2(11.9, 2.3))
        ) - vec2(0.5);
        vec2 p = wp + warp * 2.2;
        float o0 = trackMacroNoise(p * 0.16);
        float o1 = trackMacroNoise(p * 0.44 + vec2(7.3, 13.1));
        float o2 = trackMacroNoise(p * 1.25 + vec2(19.4, 5.7));
        return clamp(o0 * 0.50 + o1 * 0.30 + o2 * 0.20, 0.0, 1.0);
      }
      vec2 trackRhash22(vec2 p) {
        vec3 p3 = fract(vec3(p.x, p.y, p.x) * vec3(0.1031, 0.1030, 0.0973));
        p3 += dot(p3, p3.yzx + vec3(33.33));
        return fract((p3.xx + p3.yz) * p3.zy);
      }
      vec2 trackRippleOctave(vec2 xz, float t, float scale, float rate, float maxR, float freq, float decay) {
        vec2 p = xz * scale;
        vec2 baseCell = floor(p);
        vec2 fracP = fract(p);
        vec2 acc = vec2(0.0);
        for (int dy = -1; dy <= 1; dy++) {
          for (int dx = -1; dx <= 1; dx++) {
            vec2 offs = vec2(float(dx), float(dy));
            vec2 cell = baseCell + offs;
            vec2 baseHash = trackRhash22(cell);
            float cellRate = rate * (0.78 + 0.44 * baseHash.x);
            float phase = t * cellRate + baseHash.y * 11.7;
            float cycle = floor(phase);
            float age = fract(phase);
            vec2 dropHash = trackRhash22(cell + vec2(cycle * 17.31, cycle * 31.17));
            float energy = smoothstep(0.22, 0.52, fract(dropHash.x * 13.7 + dropHash.y * 29.3));
            if (energy > 0.01) {
              vec2 dropPos = offs + vec2(0.18) + dropHash * 0.64;
              vec2 diff = fracP - dropPos;
              float r = length(diff);
              float radius = maxR * pow(max(age, 0.0001), 0.68);
              float d = r - radius;
              if (d < 0.09 && r < maxR + 0.09) {
                float front = 1.0 - smoothstep(-0.045, 0.085, d);
                float tail = exp(min(d, 0.0) * decay);
                float centerCalm = smoothstep(0.008, 0.055, r);
                float life = smoothstep(0.0, 0.065, age) * pow(1.0 - age, 2.1);
                float wave = sin(d * freq) * front * tail * centerCalm * life * energy;
                acc += (diff / max(r, 0.002)) * wave;
              }
            }
          }
        }
        return acc;
      }
      vec2 trackEvalRainRipples(vec2 xz, float t, float puddleFade, float splashFade) {
        vec2 total = vec2(0.0);
        if (puddleFade > 0.004) {
          vec2 rotXz = vec2(xz.x * 0.8 - xz.y * 0.6, xz.x * 0.6 + xz.y * 0.8) + vec2(3.71, 6.13);
          vec2 oct0 = trackRippleOctave(xz, t, 2.0, 0.82, 0.72, 26.0, 9.5);
          vec2 oct1 = trackRippleOctave(rotXz, t, 3.1, 1.18, 0.62, 30.0, 11.5);
          total += (oct0 + oct1 * 0.62) * (0.048 * puddleFade);
        }
        if (splashFade > 0.004) {
          vec2 sXz = vec2(xz.x * 0.6 + xz.y * 0.8, -xz.x * 0.8 + xz.y * 0.6) + vec2(9.17, 2.41);
          vec2 micro = trackRippleOctave(sXz, t, 4.8, 1.65, 0.36, 34.0, 15.0);
          total += micro * (0.018 * splashFade);
        }
        return total;
      }
    `+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        vec2 twBase = ${f};
        float twCamDist = length(vTrackWPos - cameraPosition);
        float twWet = clamp(uTrackWetness, 0.0, 1.0);
        float twPudIn = clamp(uTrackPuddles, 0.0, 1.0);
        float twRain = clamp(uTrackRain, 0.0, 1.0);
        float twBasin = ${d?`trackPuddleBasin(vTrackWPos.xz)`:`0.5`};
        float twDamp = ${d?`smoothstep(0.0, 1.0, twWet * 1.25 - (1.0 - twBasin) * 0.32) * smoothstep(0.0, 0.05, twWet)`:`twWet`};
        float twPudLevel = ${d?`clamp(twPudIn * 0.94 + smoothstep(0.60, 1.0, twWet) * 0.16, 0.0, 1.0)`:`0.0`};
        float twPuddle = ${d?`smoothstep(mix(0.88, 0.42, twPudLevel), mix(0.98, 0.54, twPudLevel), twBasin) * smoothstep(0.01, 0.08, twPudLevel)`:`0.0`};
        float twRippleEnv = ${d?`smoothstep(0.10, 0.36, twPuddle) * smoothstep(0.02, 0.14, twRain) * (1.0 - smoothstep(14.0, 30.0, twCamDist))`:`0.0`};
        float twSplashEnv = ${d?`smoothstep(0.20, 0.65, twDamp) * smoothstep(0.10, 0.45, twRain) * (1.0 - smoothstep(10.0, 22.0, twCamDist))`:`0.0`};
        vec2 twRipGrad = ${d?`trackEvalRainRipples(vTrackWPos.xz, uTrackWeatherTime, twRippleEnv, twSplashEnv)`:`vec2(0.0)`};
        float twBlend = trackMacroNoise(twBase * ${(l[1]*.42).toFixed(4)} + vec2(11.4, 5.2));
        vec2 twFineA = twBase * ${l[0].toFixed(3)};
        vec2 twFineB = trackRotUV(twBase) * ${(l[0]*.77).toFixed(3)} + vec2(0.37, 0.61);
        vec2 twMid = trackRotUV(twBase) * ${l[1].toFixed(4)} + vec2(0.19, 0.43);
        vec3 ormFine = mix(texture2D(uTrackDetailOrm, twFineA).rgb, texture2D(uTrackDetailOrm, twFineB).rgb, twBlend);
        vec3 ormMid = texture2D(uTrackDetailOrm, twMid).rgb;
        float detailAO = mix(1.0 - ${l[6].toFixed(3)}, 1.05, ormFine.r * 0.58 + ormMid.r * 0.42);
        ${h}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        float detailRough = mix(ormFine.g, ormMid.g, 0.48);
        ${m}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        vec3 dnFineA = texture2D(uTrackDetailNorm, twFineA).xyz * 2.0 - 1.0;
        vec3 dnFineB = texture2D(uTrackDetailNorm, twFineB).xyz * 2.0 - 1.0;
        vec3 dnMid = texture2D(uTrackDetailNorm, twMid).xyz * 2.0 - 1.0;
        vec2 dnXY = mix(dnFineA.xy, dnFineB.xy, twBlend) * 0.68 + dnMid.xy * 0.42;
        float dryBumpScale = ${n===`asphalt`?`(1.0 - twPuddle * 0.92)`:n===`kerb`?`(1.0 - twPuddle * 0.65)`:`1.0`};
        vec3 dn = normalize(vec3(dnXY * ${l[3].toFixed(3)} * dryBumpScale, 1.0));
        vec3 viewRef = normalize(mat3(viewMatrix) * ${u?`vec3(0.0, 1.0, 0.0)`:`vec3(0.0, 0.0, 1.0)`});
        vec3 viewRight = cross(viewRef, normal);
        float vrLen = length(viewRight);
        viewRight = vrLen > 1e-4 ? viewRight / vrLen : normalize(cross(vec3(1.0, 0.0, 0.0), normal));
        vec3 viewFwd = normalize(cross(normal, viewRight));
        normal = normalize(normal + (viewRight * dn.x + viewFwd * dn.y) * ${l[3].toFixed(3)} * dryBumpScale);
        ${d?`if (twRippleEnv > 0.002 || twSplashEnv > 0.002) {
          vec3 ripView = mat3(viewMatrix) * vec3(twRipGrad.x, 0.0, twRipGrad.y);
          normal = normalize(normal + ripView * 2.4);
        }`:``}`).replace(`#include <opaque_fragment>`,`${d?`if (twWet > 0.005) {
          vec3 wetV = normalize(cameraPosition - vTrackWPos);
          vec3 wetN = normalize(vec3(twRipGrad.x * 3.8, 1.0, twRipGrad.y * 3.8));
          float wetNdotV = clamp(dot(wetN, wetV), 0.0, 1.0);
          float wetF = 0.04 + 0.96 * pow(1.0 - wetNdotV, 4.0);
          vec3 wetR = reflect(-wetV, wetN);
          float rUp = clamp(wetR.y, 0.0, 1.0);
          float cloudRef = 0.65 + 0.35 * sin(wetR.x * 7.5 + wetR.z * 6.0 + uTrackWeatherTime * 0.15) * cos(wetR.z * 9.0 - wetR.x * 5.0);
          vec3 skyRef = mix(uTrackSkyReflectCol * 1.12, uTrackSkyReflectCol * 0.48, smoothstep(0.0, 0.45, rUp)) * cloudRef;
          float sunRef = pow(max(0.0, dot(wetR, normalize(vec3(-0.78, 0.195, -0.595)))), 16.0) * (0.34 + 0.85 * uTrackSunVis);
          skyRef += mix(vec3(0.55, 0.42, 0.28), vec3(1.15, 0.72, 0.34), uTrackSunVis) * sunRef;
          float puddleMirror = (0.08 + 0.52 * wetF) * twPuddle * (1.0 - smoothstep(55.0, 160.0, twCamDist) * 0.45);
          float dampSheen = wetF * 0.14 * twDamp * (1.0 - twPuddle);
          outgoingLight += skyRef * (puddleMirror + dampSheen);
        }`:``}
        #include <opaque_fragment>`)}}var W=`
  uniform vec4 uBhSphere;
  uniform float uBhTime;
  varying vec3 vBhWPos;
`;function G(e,t,n,r){if(!t||t.userData?.__trackBhSlice||!t.isMeshStandardMaterial&&!t.isMeshPhysicalMaterial&&!t.isMeshBasicMaterial)return;t.userData={...t.userData||{},__trackBhSlice:!0};let i=t.onBeforeCompile,a=typeof t.customProgramCacheKey==`function`&&t.customProgramCacheKey!==e.Material.prototype.customProgramCacheKey?t.customProgramCacheKey():``;t.onBeforeCompile=function(e,t){i?.call(this,e,t),e.uniforms.uBhSphere=n,e.uniforms.uBhTime=r,e.vertexShader=W+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
      vec4 bhWorldV = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        bhWorldV = instanceMatrix * bhWorldV;
      #endif
      vBhWPos = (modelMatrix * bhWorldV).xyz;`),e.fragmentShader=W+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
        float bhSd = 1e6;
        float bhFrontMask = 0.0;
        if (uBhSphere.w > 0.0) {
          vec3 bhRel = vBhWPos - uBhSphere.xyz;
          vec3 bhCamToCtr = normalize(uBhSphere.xyz - cameraPosition);
          float bhDepthAlong = dot(bhRel, bhCamToCtr) / max(1.0, uBhSphere.w);
          // Strictly non-negative ripple + positive far-hemisphere chord-sag margin (#159/#160):
          // guarantees ZERO far-wall Spa geometry or dotted contours can ever poke inside BackSide!
          float bhRipple = 0.045 * (0.5 + 0.5 * sin(bhRel.y * 3.4 + bhRel.x * 1.9 - uBhTime * 7.0)
            * cos(bhRel.z * 2.3 + uBhTime * 4.5));
          float bhFarPad = smoothstep(-0.08, 0.22, bhDepthAlong) * (0.32 + 0.018 * uBhSphere.w);
          bhFrontMask = 1.0 - smoothstep(0.05, 0.30, bhDepthAlong);
          bhSd = length(bhRel) - (uBhSphere.w + bhRipple + bhFarPad);
          if (bhSd < 0.0) discard;
        }`).replace(`#include <opaque_fragment>`,`if (uBhSphere.w > 0.0 && bhSd < 3.20) {
          // Real gravitational light-trapping darkening + amber redshift as Spa approaches event horizon (#388)
          float gravDark = 1.0 - smoothstep(0.0, 3.20, max(0.0, bhSd));
          vec3 gravRedshift = outgoingLight * vec3(1.18, 0.58, 0.24);
          outgoingLight = mix(outgoingLight, gravRedshift * 0.05, gravDark * 0.92);
          // Razor-vivid blazing Hawking plasma seam across asphalt, kerbs, walls & trees (no frontMask road kill!)
          if (bhSd < 0.85) {
            float aa = clamp(0.8 * fwidth(bhSd), 0.008, 0.04);
            float core = 1.0 - smoothstep(0.11 - aa, 0.11 + aa, bhSd);
            float band = 1.0 - smoothstep(0.38 - aa, 0.38 + aa, bhSd);
            float tail = exp(-max(0.0, bhSd) * 4.2) * (1.0 - smoothstep(0.34, 0.85, bhSd));
            float shimmer = 0.84 + 0.16 * sin(vBhWPos.y * 5.5 - vBhWPos.x * 3.1 - uBhTime * 12.0);
            vec3 goldRim = mix(vec3(4.20, 2.15, 0.45), vec3(6.80, 4.90, 2.20), core);
            vec3 hawkingCyan = vec3(0.38, 1.95, 4.60) * smoothstep(0.08, 0.38, bhSd) * (1.0 - smoothstep(0.38, 0.78, bhSd));
            outgoingLight += (goldRim * (band * 0.95 + core * 1.25) + hawkingCyan * 0.78 + goldRim * tail * 0.36) * shimmer;
          }
        }
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>`${a}:track-bh-sphere-v2`}function K(e,t=.86,n=.72){e?.color&&e.color.r*.299+e.color.g*.587+e.color.b*.114>n&&e.color.multiplyScalar(t)}function ee(e,t,n){if(!e||e.visible===!1)return;let r=0,i=0;/(fence|net|mesh_wire|prop_texts|transp-alpha_test|flag__flag)/.test(t)?(r=-5,i=-10):/treesline/.test(t)?(r=1,i=2):n===`kerb`||/(kerb|curb|armco|guardrail)/.test(t)?(r=-4,i=-8):/(asphalt__line|asphalt__doted_line|concrete-barrie-red|wall__barriers\b)/.test(t)?(r=-3,i=-6):/(groove|skid|rubber|racing_line|patch_joint)/.test(t)?(r=-2,i=-4):/(carpet|apron|runoff|pitlane_red|concrete-barrie-raw|wall__jersey|wall__ivy-wall|wall__hedge)/.test(t)&&(r=-1,i=-2),r===0?(e.polygonOffset=!1,e.polygonOffsetFactor=0,e.polygonOffsetUnits=0):(e.polygonOffset=!0,e.polygonOffsetFactor=r,e.polygonOffsetUnits=i)}function te(e,t,n,r,i,a,o,s,c=null){if(!t)return;let l=`${(t.name||``).toLowerCase()} ${n.toLowerCase()}`,u=o?.maps||{};if(B(e,t,i),t.isMeshStandardMaterial||t.isMeshPhysicalMaterial){if(t.userData.sheltered=!0,t.userData.zeroIrradiance=!0,a&&!t.envMap&&(t.envMap=a),/(^|__)prop_null\b|null\.png/.test(l))t.visible=!1,t.transparent=!0,t.opacity=0,t.depthWrite=!1,t.emissive?.setHex(0),t.emissiveIntensity=0;else if(/water/.test(l))t.roughness=.14,t.metalness=.14,t.envMapIntensity=1.4;else if(/(tree|foliage|leaf|leaves|bush)/.test(l))t.roughness=.98,t.metalness=0,t.envMapIntensity=.06,`specularIntensity`in t&&(t.specularIntensity=0),t.side=e.DoubleSide,t.alphaTest=.38,t.transparent=!1,t.depthWrite=!0,t.forceSinglePass=!0,t.emissive?.setHex(0),t.emissiveIntensity=0,t.userData.__webgpuFoliage=!0;else if(/(glass|window)/.test(l))t.transparent=!0,t.depthWrite=!1,t.forceSinglePass=!0,t.side=e.DoubleSide,t.transmission=0,t.opacity=Math.min(Number.isFinite(t.opacity)?t.opacity:.28,.3),t.roughness=.14,t.metalness=.14,t.envMapIntensity=.55,t.color&&t.color.setHex(2041132),t.emissive&&(t.emissive.multiplyScalar(.14),t.emissiveIntensity=Math.min(t.emissiveIntensity??1,.28));else if(/(fence|net|mesh_wire)/.test(l))t.roughness=.92,t.metalness=0,t.envMapIntensity=.18,t.side=e.DoubleSide,(t.alphaTest>0||/(fence_fences|fence2_at)/.test(l))&&(t.alphaTest=.5),t.transparent=!1,t.depthWrite=!0,t.forceSinglePass=!0;else if(/(armco|guardrail|steel|metal|chrome|rail|ferris)/.test(l)){let n=/overhead__prop_steel|overhead__metal_beam/.test(l);t.roughness=n?.58:s?Math.min(Math.max(t.roughness??.52,.46),.6):Math.min(Math.max(t.roughness??.44,.34),.54),t.metalness=n?.42:Math.max(t.metalness??.5,.48),t.envMapIntensity=n?.62:s?.88:1.18,n&&t.color&&t.color.multiplyScalar(.66),t.alphaTest>0?(t.alphaTest=Math.max(t.alphaTest,.48),t.side=e.DoubleSide,t.transparent=!1,t.depthWrite=!0,t.forceSinglePass=!0):/(armco|guardrail)/.test(l)&&(t.side=e.FrontSide)}else/(groove|skid|rubber|racing_line|patch_joint)/.test(l)?(t.roughness=.96,t.metalness=0,t.envMapIntensity=.06,`specularIntensity`in t&&(t.specularIntensity=0),t.userData.__webgpuMatteRubber=!0,t.transparent&&(t.depthWrite=!1)):(r===`asphalt`||r===`pit`)&&!/(overhead|flag__|prop_)/.test(l)?(t.roughness=.9,t.metalness=0,t.envMapIntensity=.2,t.side=e.FrontSide,/(line|doted|carpet|apron|red|runoff)/.test(l)||K(t,.86,.62),s?t.userData.__webgpuTrackKind=`asphalt`:U(e,t,`asphalt`,u.asphaltNormal,u.asphaltOrm,c)):r===`kerb`?(t.roughness=.84,t.metalness=0,t.envMapIntensity=.24,t.side=e.FrontSide,s?t.userData.__webgpuTrackKind=`kerb`:U(e,t,`kerb`,u.spallNormal,u.spallOrm,c)):r===`gravel`?(t.roughness=.94,t.metalness=0,t.envMapIntensity=.12,t.side=e.DoubleSide,K(t,.94,.84),s?t.userData.__webgpuTrackKind=`gravel`:U(e,t,`gravel`,u.clayNormal,u.clayOrm,c)):r===`grass`?(t.roughness=.95,t.metalness=0,t.envMapIntensity=.1,t.side=e.DoubleSide,s?t.userData.__webgpuTrackKind=`grass`:U(e,t,`grass`,u.clayNormal,u.clayOrm,c)):/(hedge|ivy-wall)/.test(l)?(t.roughness=1,t.metalness=0,t.envMapIntensity=.05,`specularIntensity`in t&&(t.specularIntensity=0),t.color&&t.color.setHex(4350262),t.userData.__webgpuMatteRubber=!0):(t.roughness=.88,t.metalness=Math.min(t.metalness??.05,.12),t.envMapIntensity=.24,K(t,/prop_misc/.test(l)?.82:.92,/prop_misc/.test(l)?.7:.84),/box-door/.test(l)&&t.emissive&&t.emissive.multiplyScalar(.45),t.alphaTest>0?(t.alphaTest=Math.max(t.alphaTest,.48),t.side=e.DoubleSide,t.transparent=!1,t.depthWrite=!0,t.forceSinglePass=!0):t.side=e.DoubleSide,!s&&/(wall|concrete|barrier|jersey|building|box|gstand|pit)/.test(l)?U(e,t,`wall`,u.spallNormal,u.spallOrm,c):s&&/(wall|concrete|barrier|jersey|building|box|gstand|pit)/.test(l)&&(t.userData.__webgpuTrackKind=`wall`));ee(t,l,r),t.needsUpdate=!0}}var q=new WeakMap;function J(e){if(!e||typeof e.wgslFn!=`function`)return null;let t=q.get(e);return t||(t=d(e),q.set(e,t),t)}function ne(e,t,n=null,r=null,i=null){if(!t||t.isNodeMaterial||!e.MeshStandardNodeMaterial||!t.isMeshStandardMaterial&&!t.isMeshPhysicalMaterial)return t;let a=!!t.userData?.__webgpuFoliage,o=a||!!t.userData?.__webgpuMatteRubber,s=new(o&&e.MeshPhysicalNodeMaterial?e.MeshPhysicalNodeMaterial:e.MeshStandardNodeMaterial)({name:t.name?`${t.name} (Spa Node)`:`Spa · track node mat`,color:t.color?t.color.clone():new e.Color(0xffffff),map:t.map??null,normalMap:t.normalMap??null,roughnessMap:t.roughnessMap??null,metalnessMap:t.metalnessMap??null,aoMap:t.aoMap??null,aoMapIntensity:t.aoMapIntensity??1,emissive:t.emissive?t.emissive.clone():new e.Color(0),emissiveMap:t.emissiveMap??null,emissiveIntensity:t.emissiveIntensity??1,alphaMap:t.alphaMap??null,roughness:t.roughness??.85,metalness:t.metalness??0,envMap:t.envMap??null,envMapIntensity:t.envMapIntensity??1,side:t.side??e.FrontSide,alphaTest:t.alphaTest??0,transparent:!!t.transparent,opacity:t.opacity??1,visible:t.visible!==!1,depthWrite:t.depthWrite!==!1,depthTest:t.depthTest!==!1,polygonOffset:!!t.polygonOffset,polygonOffsetFactor:t.polygonOffsetFactor??0,polygonOffsetUnits:t.polygonOffsetUnits??0,vertexColors:!!t.vertexColors,forceSinglePass:!!t.forceSinglePass,fog:t.fog!==!1,...o&&e.MeshPhysicalNodeMaterial?{specularIntensity:0}:{}});t.normalScale&&s.normalScale&&s.normalScale.copy(t.normalScale),s.userData={...t.userData||{},sheltered:!0,zeroIrradiance:!0};let c=e.TSL,l=i?.uTrackWetness??null,u=i?.uTrackPuddles??null,d=i?.uTrackRain??null,f=i?.uTrackWeatherTime??null,p=i?.uTrackSkyReflectCol??null;i?.uTrackSunVis;let m=!!(l&&u&&d&&f),h=J(c),g=(e,t=null)=>{let{float:n,vec2:r,clamp:i,smoothstep:a}=c,o=i(l,0,1).toVar(),s=i(u,0,1).toVar(),d=e.mul(.45),f=h?.wsRvnoiseWgsl?a(.28,.72,h.wsRvnoiseWgsl({p:e.mul(.055).add(r(4.1,-2.7))})):n(.5),p=i(s.mul(.5).add(a(.65,1,o).mul(.03)),0,.515).mul(n(.64).add(f.mul(.36)));return{dampFactor:h?.wsOrganicWetWgsl?h.wsOrganicWetWgsl({xz:d,rawWet:o,preRough:t||n(.88)}).toVar():o,puddleMask:a(.32,.72,h?.wsOrganicPuddleWgsl?h.wsOrganicPuddleWgsl({xz:d,rawPuddle:p}):p).toVar(),wet:o,_v:r(0,0)}},_=(e,t,n,r)=>h?.wsEvalRainRipplesWgsl?h.wsEvalRainRipplesWgsl({xz:e.mul(1.82),t,puddleFade:n,splashFade:r}):c.vec2(0,0);a&&c?.normalViewGeometry&&(s.normalNode=c.normalViewGeometry);let v=t.userData?.__webgpuTrackKind,y=!!(v===`asphalt`&&/(carpet|apron|runoff)/i.test(t.name||``)),b=!!(a&&/treesline/i.test(t.name||``));if(v&&!(t.alphaTest>0)&&!t.transparent&&c?.Fn&&c?.positionWorld){let{Fn:e,float:n,vec2:r,vec3:i,vec4:a,mix:o,clamp:u,smoothstep:p,length:b,normalize:x,positionWorld:S,cameraPosition:C,normalView:w,normalWorld:T,cameraViewMatrix:E,vertexColor:D}=c,O=Number.isFinite(t.roughness)?t.roughness:.85,k=v===`asphalt`?.052:v===`wall`?.08:.06,A=v===`asphalt`?.84:.65,j=v===`asphalt`?.95:.98,M=v===`asphalt`||v===`kerb`;M&&t.vertexColors&&D&&(s.aoNode=e(()=>{let e=c.dot(D().rgb,i(.299,.587,.114));return u(p(.08,.72,e),.18,1)})());let N=v===`asphalt`?.075:v===`grass`?.06:.09,P=v===`asphalt`?.38:v===`gravel`?.45:.31,F=v===`asphalt`?2.9:2.3;s.roughnessNode=e(()=>{let e=S.xz,t=r(e.x.mul(.8).sub(e.y.mul(.6)),e.x.mul(.6).add(e.y.mul(.8))),i=r(e.x.mul(.5299).add(e.y.mul(.848)),e.x.mul(-.848).add(e.y.mul(.5299))),a=h?.wsRvnoiseWgsl?h.wsRvnoiseWgsl({p:e.mul(N).add(r(3.7,8.1))}):n(.5),s=h?.wsRvnoiseWgsl?h.wsRvnoiseWgsl({p:t.mul(P).add(r(-5.2,11.4))}):n(.5),c=(h?.wsRvnoiseWgsl?h.wsRvnoiseWgsl({p:i.mul(F).add(r(17.3,-6.9))}):n(.5)).toVar(),_=b(S.sub(C)).toVar(),x=n(1).sub(p(14,68,_)),w=n(1).sub(p(4,14,_)),E=o(a,s,x.mul(.45)).sub(.5).add(c.sub(.5).mul(w.mul(.42))).mul(2*k),D=p(28,110,_).mul(v===`asphalt`?.05:.04).toVar(),M=u(n(O).add(E).add(D),A,j).toVar();if(!m)return M;if(v===`asphalt`){let{dampFactor:t,puddleMask:r}=g(e,M);if(y){let e=o(M,n(.5).add(c.mul(.12)),t);return o(e,n(.18),r.mul(.38))}let i=o(M,n(.36).add(c.mul(.14)),t),a=u(d,0,1),s=p(.42,.72,r).mul(p(.03,.16,a)).mul(n(1).sub(p(12,26,_))).mul(.022),l=n(.075).add(p(40,150,_).mul(.08)).add(s);return o(i,l,r)}if(v===`kerb`){let{dampFactor:t,puddleMask:r}=g(e,M),i=o(M,n(.34).add(c.mul(.1)),t);return o(i,n(.13),r.mul(.65))}let I=u(l,0,1);if(v===`wall`&&h?.wsWallRivuletsWgsl&&T){let e=p(.05,.45,I).mul(n(1).sub(p(22,68,_))).mul(n(1).sub(p(.55,.85,T.y.abs()))),t=h.wsWallRivuletsWgsl({wPos:S,nW:T,t:f,fade:e,rainInt:u(d,0,1)}),r=o(M,n(.56),I.mul(.85));return o(r,n(.18),t.z.mul(.85))}return o(M,n(v===`wall`?.56:v===`gravel`?.78:.84),I.mul(.85))})();let{dFdx:I,dFdy:L,cross:R,sign:z,dot:B,abs:V,max:H,positionView:U,texture:W,uv:G}=c,K=!!(v!==`asphalt`&&t.map&&G&&I&&L&&R&&U&&w);if((K||M||v===`wall`)&&w&&E){let o=v===`gravel`?.068:v===`wall`?.038:v===`grass`?.032:.028,c=v===`gravel`?.0024:.0022;s.normalNode=e(()=>{let e=S.xz,s=b(S.sub(C)).toVar(),D=w.toVar(),O=n(1).toVar(),k=n(1).toVar();if(M&&m){let{dampFactor:t,puddleMask:r}=g(e),i=y?.35:.94;O.assign(n(1).sub(r.mul(v===`asphalt`?i:.65))),k.assign(n(1).add(t.mul(.28)))}if(K){let e=G(),a=i(.299,.587,.114),l=B(W(t.map,e).rgb,a).toVar(),d=B(W(t.map,e.add(r(c,0))).rgb,a),f=B(W(t.map,e.add(r(0,c))).rgb,a),m=d.sub(l).div(c),h=f.sub(l).div(c),g=I(e),_=L(e),v=u(m.mul(g.x).add(h.mul(g.y)),-.35,.35),y=u(m.mul(_.x).add(h.mul(_.y)),-.35,.35),b=I(U),S=L(U),C=R(S,D),w=R(D,b),T=B(b,C).toVar(),E=H(V(T),n(1e-7)),k=n(1).sub(p(4,18,s)).mul(o).mul(O),A=C.mul(v).add(w.mul(y)).mul(z(T)).mul(k),j=p(1e-7,1e-5,V(T));D.assign(x(D.mul(E).sub(A.mul(j))))}if(M){let t=r(e.x.mul(.8).sub(e.y.mul(.6)),e.x.mul(.6).add(e.y.mul(.8))),o=r(e.x.mul(.5299).add(e.y.mul(.848)),e.x.mul(-.848).add(e.y.mul(.5299))),c=v===`asphalt`?y?.015:.022:.01,l=v===`asphalt`?y?.01:.014:.006,b=n(1).sub(p(5,22,s)).mul(c).mul(O).mul(k).toVar(),S=n(1).sub(p(2.5,11,s)).mul(l).mul(O).mul(k).toVar(),C=n(0),w=n(0);if(h?.wsRvnoiseWgsl){let e=t.mul(22).add(r(13.7,-9.2)),n=h.wsRvnoiseWgsl({p:e}).toVar(),i=h.wsRvnoiseWgsl({p:e.add(r(.25,0))}),a=h.wsRvnoiseWgsl({p:e.add(r(0,.25))}),s=i.sub(n).mul(b),c=a.sub(n).mul(b);C=s.mul(.8).add(c.mul(.6)),w=s.mul(-.6).add(c.mul(.8));let l=o.mul(58).add(r(-21.3,16.4)),u=h.wsRvnoiseWgsl({p:l}).toVar(),d=h.wsRvnoiseWgsl({p:l.add(r(.25,0))}),f=h.wsRvnoiseWgsl({p:l.add(r(0,.25))}),p=d.sub(u).mul(S),m=f.sub(u).mul(S);C=C.add(p.mul(.5299).sub(m.mul(.848))),w=w.add(p.mul(.848).add(m.mul(.5299)))}if(m){let{puddleMask:t}=g(e),r=u(d,0,1).toVar(),i=p(.42,.72,t).mul(p(.03,.16,r)).mul(n(1).sub(p(12,26,s))).mul(y?.35:1).toVar(),a=_(e,f,i,n(0)).mul(1.55);C=C.add(a.x),w=w.add(a.y)}let T=i(C,n(0),w),A=E.mul(a(T,0)).xyz;D.assign(x(D.add(A)))}if(v===`wall`&&h?.wsRvnoiseWgsl&&T){let e=n(1).sub(p(6,28,s)).mul(.022).toVar(),t=r(S.x.add(S.z).mul(14),S.y.mul(14)),o=h.wsRvnoiseWgsl({p:t}).toVar(),c=h.wsRvnoiseWgsl({p:t.add(r(.28,0))}),g=h.wsRvnoiseWgsl({p:t.add(r(0,.28))}),_=c.sub(o).mul(e),v=g.sub(o).mul(e);if(m&&h?.wsWallRivuletsWgsl){let e=u(l,0,1),t=p(.05,.45,e).mul(n(1).sub(p(16,52,s))).mul(n(1).sub(p(.55,.85,T.y.abs()))),r=h.wsWallRivuletsWgsl({wPos:S,nW:T,t:f,fade:t,rainInt:u(d,0,1)});_=_.add(r.x.mul(1.8)),v=v.add(r.y.mul(1.8))}let y=E.mul(a(i(_,v,_.mul(.5)),0)).xyz;D.assign(x(D.add(y)))}return D})()}}let x=!(!m||!v||t.alphaTest>0||t.transparent),S=(v===`grass`||v===`gravel`||v===`asphalt`||v===`wall`)&&!(t.alphaTest>0)&&!t.transparent,C=!!(n&&r&&c?.Fn&&c?.Discard&&!t.emissiveMap),w=!!(a&&t.vertexColors&&c?.vertexColor);if((x||S||C||w||b)&&!t.transparent&&c?.Fn){let{Fn:e,float:r,vec2:i,vec3:a,vec4:o,max:u,length:d,mix:f,clamp:m,smoothstep:_,positionWorld:T,cameraPosition:E,texture:D,uv:O,vertexColor:k}=c;w&&(s.vertexColors=!1);let A=t.color?a(t.color.r,t.color.g,t.color.b):a(1,1,1),j=!!(S&&v!==`asphalt`&&t.map&&O&&!/(line|doted|pitlane_red|box-door|facade|house|gstand)/i.test(t.name||``));s.colorNode=e(()=>{let e=t.map?D(t.map):null,s=(e?e.rgb.mul(A):A).toVar();if(j){let e=O(),n=e.x.mul(.8).add(e.y.mul(.6)),a=e.x.mul(-.6).add(e.y.mul(.8)),o=i(n,a).mul(.29).add(i(.37,.71)),c=i(n,a).mul(2.37).add(i(.19,.53)),l=D(t.map,o).rgb.mul(A),u=D(t.map,c).rgb.mul(A),d=h?.wsRvnoiseWgsl?h.wsRvnoiseWgsl({p:T.xz.mul(.11).add(i(2.7,5.1))}):r(.5),p=v===`grass`?.52:v===`gravel`?.48:v===`wall`?.42:.32,m=f(s,l,_(.22,.78,d).mul(p));s.assign(f(m,u,r(.16)))}if(S&&h?.wsRvnoiseWgsl){let e=h.wsRvnoiseWgsl({p:T.xz.mul(.065).add(i(4.3,9.1))}),t=h.wsRvnoiseWgsl({p:T.xz.mul(.23).add(i(-7.1,3.8))});if(v===`grass`){let n=s.mul(a(.76,.9,.74)),r=s.mul(a(.96,1.02,.84)),i=s.mul(a(1.06,.98,.78)),o=f(n,r,_(.2,.8,e));s.assign(f(o,i,_(.45,.88,t).mul(.36)))}else if(v===`gravel`){let n=s.mul(a(.84,.86,.9)),r=s.mul(a(1.08,1.02,.94));s.assign(f(n,r,_(.22,.78,e.mul(.55).add(t.mul(.45)))))}else if(v===`wall`){let t=h.wsRvnoiseWgsl({p:i(T.x.add(T.z).mul(.22),T.y.mul(.55))}),n=h.wsRvnoiseWgsl({p:i(T.x.add(T.z).mul(4.8),T.y.mul(6.4))}),a=_(0,1.8,T.y.fract().mul(2.5)),o=f(r(.84),r(1),a.mul(.55).add(.45));s.mulAssign(f(r(.76),r(1.05),e.mul(.45).add(t.mul(.35)).add(n.mul(.2))).mul(o))}else v===`asphalt`&&s.mulAssign(f(r(.88),r(1.06),e.mul(.6).add(t.mul(.4))))}if(w&&k){let e=u(k().rgb,a(.42,.44,.38)),t=f(a(.68,.74,.64),e,b?.42:.28);s.mulAssign(t)}if(b){if(h?.wsRvnoiseWgsl){let e=h.wsRvnoiseWgsl({p:T.xz.mul(.042).add(i(5.1,-3.7))}),t=s.mul(a(.74,.84,.72)),n=s.mul(a(1.02,1,.86));s.assign(f(t,n,_(.22,.78,e)))}if(O){let e=_(.05,.55,O().y);s.mulAssign(f(r(.68),r(1),e))}if(E){let e=d(T.sub(E)),t=l?m(l,0,1):r(0),n=p||a(.24,.32,.45),i=_(55,260,e).mul(f(r(.22),r(.56),t));s.assign(f(s,n.mul(.88),i))}}let c=e?e.a:r(t.opacity??1);if(x){if(v===`asphalt`){let{dampFactor:e,puddleMask:t}=g(T.xz),n=y?f(r(1),r(.68),e):f(r(1),r(.56),e).mul(f(r(1),r(.86),t)),i=f(a(1,1,1),a(.95,.98,1.04),e.mul(.25));s.mulAssign(i.mul(n))}else if(v===`kerb`){let{dampFactor:e}=g(T.xz);s.mulAssign(f(r(1),r(.68),e))}else if(v===`grass`){let e=m(l,0,1);s.mulAssign(f(a(1,1,1),a(.66,.76,.64),e.mul(.85)))}else{let e=m(l,0,1);s.mulAssign(f(r(1),r(.76),e.mul(.85)))}}if(C){let e=n.w.greaterThan(0),t=d(T.sub(n.xyz)).sub(n.w),i=e.select(r(1).sub(_(0,3.2,u(r(0),t))),r(0)),o=s.mul(a(1.18,.58,.24));s.assign(f(s,o.mul(.05),i.mul(.92)))}return o(s,c)})()}let T=!(!m||v!==`asphalt`&&v!==`kerb`||t.alphaTest>0||t.transparent||t.emissiveMap);if((C||T)&&c?.Fn){let{Fn:e,If:i,Discard:a,float:o,vec3:l,sin:m,cos:h,exp:v,pow:y,max:b,dot:x,length:S,normalize:w,reflect:E,clamp:D,mix:O,smoothstep:k,positionWorld:A,cameraPosition:j}=c,M=Number.isFinite(t.emissiveIntensity)?t.emissiveIntensity:1,N=t.emissive?l(t.emissive.r*M,t.emissive.g*M,t.emissive.b*M):l(0,0,0);s.emissiveNode=e(()=>{let e=A,s=N.toVar();if(C){let t=e.sub(n.xyz).toVar(),c=w(n.xyz.sub(j)).toVar(),u=x(t,c).div(b(o(1),n.w)).toVar(),d=k(.1,.45,u).mul(o(.28).add(n.w.mul(.015))).toVar(),f=m(t.y.mul(5.2).add(t.x.mul(4.1)).sub(r.mul(7))).mul(h(t.z.mul(4.5).add(r.mul(5.5)))).mul(.5).add(.5).mul(.045).toVar(),p=S(t).sub(n.w.add(f).add(d)).toVar(),g=n.w.greaterThan(0).toVar(),_=g.select(p,o(10)).toVar();i(g.and(_.lessThan(0)),()=>{a()}),i(g.and(_.lessThan(.85)),()=>{let t=o(1).sub(k(.05,.13,_)).toVar(),n=o(1).sub(k(.24,.4,_)).toVar(),i=v(b(o(0),_).negate().mul(4.2)).mul(o(1).sub(k(.34,.85,_))).toVar(),a=o(.84).add(m(e.y.mul(5.5).sub(e.x.mul(3.1)).sub(r.mul(12))).mul(.16)).toVar(),c=O(l(4.2,2.15,.45),l(6.8,4.9,2.2),t),u=l(.38,1.95,4.6).mul(k(.08,.38,_)).mul(o(1).sub(k(.38,.78,_))),d=c.mul(n.mul(.95).add(t.mul(1.25))).add(u.mul(.78)).add(c.mul(i).mul(.36));s.addAssign(d.mul(a))})}if(T){let n=u.greaterThan(.02);i(n,()=>{let n=e.xz,r=S(e.sub(j)).toVar(),{puddleMask:i}=g(n),a=k(.38,.82,i).toVar(),u=D(d,0,1).toVar(),m=k(.42,.72,i).mul(k(.03,.16,u)).mul(o(1).sub(k(12,26,r))).toVar(),h=_(n,f,m,o(0)).toVar(),v=w(j.sub(e)).toVar(),C=w(l(h.x.mul(2.4),o(1),h.y.mul(2.4))).toVar(),T=D(x(C,v),0,1).toVar(),A=o(.02).add(y(b(o(1).sub(T),o(1e-4)),o(5)).mul(.98)).toVar(),M=E(v.negate(),C).toVar(),N=D(M.y,0,1),P=p||l(.24,.32,.45),F=O(P.mul(.62),P.mul(.3),k(0,.5,N)).toVar(),I=o(1).sub(k(45,140,r).mul(.55)),L=t.vertexColors&&c.vertexColor?O(o(.32),o(1),k(.18,.78,x(c.vertexColor().rgb,l(.299,.587,.114)))):o(1),R=A.mul(.18).mul(a).mul(I).mul(L);s.addAssign(F.mul(R))})}return s})()}return s}function Y(e){return typeof e?.classifySurface==`function`?(t,n,r)=>e.classifySurface(t,n,r)||I(t,n):typeof e?.SURFACE_RULES==`function`?(t,n,r)=>e.SURFACE_RULES(t,n,r)||I(t,n):e?.SURFACE_RULES&&typeof e.SURFACE_RULES.classify==`function`?(t,n,r)=>e.SURFACE_RULES.classify(t,n,r)||I(t,n):(e,t)=>I(e,t)}function re(e=r,t=[],n=I){let i=e||r,a=new i.Raycaster;a.firstHitOnly=!0;let o=new i.Vector3,s=new i.Vector3,c=new i.Matrix3,l=new i.Vector3,u=[],d=[],p=[];for(let e of t){if(!e||!e.isMesh||!e.geometry)continue;let t=e.geometry.attributes?.position;if(!t||t.count<3)continue;e.geometry.boundsTree||(e.geometry.boundsTree=new f(e.geometry,{maxLeafTris:10})),e.raycast=_,u.push(e);let r=e.name||``,i=(Array.isArray(e.material)?e.material[0]:e.material)?.name||``;/track_barriers|collider_barriers/i.test(r)||n(r,i)===`wall`?p.push(e):d.push(e)}function m(e,t,r=5){if(!u.length)return{hit:!1,distance:r,normal:[0,1,0],surfaceType:`asphalt`,point:[0,0,0]};let i=e[0]??e.x??0,f=e[1]??e.y??0,m=e[2]??e.z??0,h=t[0]??t.x??0,g=t[1]??t.y??-1,_=t[2]??t.z??0;o.set(i,f,m),s.set(h,g,_);let v=s.lengthSq();if(v<1e-10)return{hit:!1,distance:r,normal:[0,1,0],surfaceType:`asphalt`,point:[i,f,m]};Math.abs(v-1)>1e-4&&s.multiplyScalar(1/Math.sqrt(v));let y=u;s.y<-.45&&d.length>0?y=d:Math.abs(s.y)<=.45&&p.length>0&&(y=p),a.near=0,a.far=r,a.set(o,s);let b=a.intersectObjects(y,!1);if(!b.length)return{hit:!1,distance:r,normal:[0,1,0],surfaceType:`asphalt`,point:[i+s.x*r,f+s.y*r,m+s.z*r]};let x=b[0];x.face?(c.getNormalMatrix(x.object.matrixWorld),l.copy(x.face.normal).applyMatrix3(c).normalize(),l.dot(s)>0&&l.negate()):l.set(0,1,0);let S=(Array.isArray(x.object.material)?x.object.material[x.face?.materialIndex??0]:x.object.material)?.name||``,C=x.object.name||``,w=n(C,S,x);Math.abs(s.y)<=.45&&Math.abs(l.y)<.45&&w!==`kerb`&&(w=`wall`);let T=Number(x.object.userData?.__physicsYOffset)||0,E=x.point.y+T;return{hit:!0,distance:T===0?x.distance:Math.max(0,x.distance-T*s.y),normal:[l.x,l.y,l.z],surfaceType:w,point:[x.point.x,E,x.point.z],meshName:C,materialName:S}}return m.groundMeshes=d,m.wallMeshes=p,m}function ie(){return typeof requestAnimationFrame==`function`?new Promise(e=>{let t=!1,n=()=>{t||(t=!0,e())},r=setTimeout(n,34);requestAnimationFrame(()=>{clearTimeout(r),n()})}):new Promise(e=>setTimeout(e,0))}function ae(e){let t=e?.attributes?.position;if(!t||t.count<3)return 0;let n=e.index;if(!n||n.count<6)return 0;let r=n.array,i=Math.floor(r.length/3),a=e.groups&&e.groups.length>0?e.groups:[{start:0,count:i*3,materialIndex:0}],o=[],c=[],l=0,u=e=>`${Math.round(t.getX(e)*100)},${Math.round(t.getY(e)*100)},${Math.round(t.getZ(e)*100)}`;for(let e of a){let t=Math.floor(e.start/3),n=Math.floor(e.count/3),i=new Set,a=o.length;for(let e=t;e<t+n;e++){let t=r[e*3],n=r[e*3+1],a=r[e*3+2],s=u(t),c=u(n),d=u(a);if(s>c){let e=s;s=c,c=e}if(c>d){let e=c;c=d,d=e}if(s>c){let e=s;s=c,c=e}let f=`${s}|${c}|${d}`;i.has(f)?l++:(i.add(f),o.push(t,n,a))}c.push({start:a,count:o.length-a,materialIndex:e.materialIndex})}if(l>0){let t=r instanceof Uint32Array?Uint32Array:Uint16Array;if(e.setIndex(new s(new t(o),1)),e.groups&&e.groups.length>0){e.clearGroups();for(let t of c)e.addGroup(t.start,t.count,t.materialIndex)}}return l}async function oe(e,t=4){let n=typeof performance<`u`?performance.now():Date.now();for(let r=0;r<e.length;r++){let i=e[r];if(!i||!i.isMesh||!i.geometry)continue;let a=i.geometry.attributes?.position;!a||a.count<3||(i.geometry.boundsTree||(i.geometry.boundsTree=new f(i.geometry,{maxLeafTris:10})),i.raycast=_,(typeof performance<`u`?performance.now():Date.now())-n>=t&&(await ie(),n=typeof performance<`u`?performance.now():Date.now()))}}async function se(e,t,n,r=4){if(!t||!n?.length)return;let i=n.filter(e=>e?.isMesh&&e.geometry?.boundsTree&&/(asphalt|pit)/i.test(e.name||``));if(!i.length)return;let a=[];if(t.traverse(e=>{if(!e.isMesh||!e.geometry?.attributes?.position)return;let t=Array.isArray(e.material)?e.material[0]?.name||``:e.material?.name||``;/(track_groove|groove__)/i.test(`${e.name||``} ${t}`)&&(e.renderOrder=-1,a.push(e))}),!a.length)return;let o=new e.Raycaster;o.firstHitOnly=!0;let s=new e.Vector3(0,-1,0),c=new e.Vector3,l=new e.Matrix4,u=typeof performance<`u`?performance.now():Date.now();for(let e of a){e.updateMatrixWorld(!0),l.copy(e.matrixWorld).invert();let t=e.geometry.attributes.position,n=!1;for(let a=0;a<t.count;a++){c.set(t.getX(a),t.getY(a),t.getZ(a)).applyMatrix4(e.matrixWorld);let d=c.y;c.y=d+.15,o.near=0,o.far=.65,o.set(c,s);let f=o.intersectObjects(i,!1);if(f.length){let e=f[0].point.y,r=d-e;r>-.25&&r<.35&&(r>.004||r<.004)&&(c.y=e+.008,c.applyMatrix4(l),t.setXYZ(a,c.x,c.y,c.z),n=!0)}(a&511)==511&&(typeof performance<`u`?performance.now():Date.now())-u>=r&&(await ie(),u=typeof performance<`u`?performance.now():Date.now())}n&&(t.needsUpdate=!0,e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere())}}function ce(e,t){let n=new e.Group;if(n.name=`Track · pit lane HDR practicals`,!t?.PIT_SPAWN)return n;let r=new e.Vector3(...t.PIT_SPAWN.position),i=new e.Vector3(...t.PIT_SPAWN.forward??[0,0,-1]).normalize(),a=new e.Vector3(-i.z,0,i.x).normalize(),o=Math.atan2(i.x,i.z),s=new e.Object3D,c=new e.BoxGeometry(.14,.08,2.8),l=new e.MeshStandardMaterial({name:`Track · pit box practical strip`,color:new e.Color(0xffe4bc),emissive:new e.Color(0xffa84c),emissiveIntensity:3.8,roughness:.25,metalness:0}),u=[];for(let e=-66;e<=56;e+=8.6)u.push(e);let d=new e.InstancedMesh(c,l,u.length);d.name=`Track · pit box eaves strips`;for(let e=0;e<u.length;e++){let t=u[e];s.position.copy(r).addScaledVector(i,t).addScaledVector(a,9.25),s.position.y=r.y+3.16+Math.max(0,t)*.012,s.rotation.set(0,o,0),s.scale.set(1,1,1),s.updateMatrix(),d.setMatrixAt(e,s.matrix)}d.instanceMatrix.needsUpdate=!0,n.add(d);let f=new e.BoxGeometry(.08,.1,.55),p=new e.MeshStandardMaterial({name:`Track · pit wall amber beacon`,color:new e.Color(0xffcfa0),emissive:new e.Color(0xff7e2e),emissiveIntensity:3.4,roughness:.3,metalness:0}),m=[];for(let e=-42;e<=56;e+=14)m.push(e);let h=new e.InstancedMesh(f,p,m.length);h.name=`Track · pit wall amber beacons`;for(let e=0;e<m.length;e++){let t=m[e];s.position.copy(r).addScaledVector(i,t).addScaledVector(a,-4.45),s.position.y=r.y+1.06+Math.max(0,t)*.014,s.rotation.set(0,o,0),s.scale.set(1,1,1),s.updateMatrix(),h.setMatrixAt(e,s.matrix)}if(h.instanceMatrix.needsUpdate=!0,n.add(h),t.START_FINISH?.position){let r=new e.Vector3(...t.START_FINISH.position),a=new e.Vector3(...t.START_FINISH.forward??i.toArray()).normalize(),o=new e.Vector3(-a.z,0,a.x).normalize(),c=Math.atan2(a.x,a.z),l=new e.BoxGeometry(.42,.24,.14),u=new e.MeshStandardMaterial({name:`Track · start gantry signal lamps`,color:new e.Color(0xff8468),emissive:new e.Color(0xff3818),emissiveIntensity:4.2,roughness:.2,metalness:.1}),d=new e.InstancedMesh(l,u,5);d.name=`Track · start gantry lamps`;for(let e=0;e<5;e++){let t=(e-2)*1.45;s.position.copy(r).addScaledVector(o,t),s.position.y=r.y+5.18,s.rotation.set(0,c,0),s.scale.set(1,1,1),s.updateMatrix(),d.setMatrixAt(e,s.matrix)}d.instanceMatrix.needsUpdate=!0,n.add(d)}return n}function le(e,t,n,r=null,i=null,a=null){let o=n===!0?1:n?Math.max(0,Math.min(2,Math.round(Number(n)||0))):0,s=o===2,c=o===0?0:s?47.3:22,l=s?152:74,d=s?.41:.5,f=s?.5:.58,p=s?1.18:1.35;if(e.intensity=c,t.intensity=c,e.distance=l,t.distance=l,e.angle=d,t.angle=d,e.penumbra=f,t.penumbra=f,e.decay=p,t.decay=p,o===0||!r)return o;let m=a?.pos??new u,h=a?.fwd??new u(0,0,1),g=a?.up??new u(0,1,0),_=a?.right??new u(1,0,0);Array.isArray(r)?m.fromArray(r):r.isVector3&&m.copy(r),i?(Array.isArray(i)?h.fromArray(i):i.isVector3&&h.copy(i),h.lengthSq()>1e-6&&h.normalize()):h.set(0,0,1),_.crossVectors(g,h),_.lengthSq()<1e-4?_.set(1,0,0):_.normalize();let v=s?42:24.4,y=s?-.01:-.055,b=Math.tan(s?.018:.035)*v;return e.position.copy(m).addScaledVector(h,1.62).addScaledVector(_,.56),e.position.y+=.64,e.target.position.copy(e.position).addScaledVector(h,v).addScaledVector(_,b),e.target.position.y+=v*y,e.target.updateMatrixWorld(),t.position.copy(m).addScaledVector(h,1.62).addScaledVector(_,-.56),t.position.y+=.64,t.target.position.copy(t.position).addScaledVector(h,v).addScaledVector(_,-b),t.target.position.y+=v*y,t.target.updateMatrixWorld(),o}async function X(e=r,t=null,i={}){let a=e||r,o=!!t?.isWebGPURenderer;if(o&&(!a.TSL||!a.MeshStandardNodeMaterial))try{let e=await p(()=>import(`./three.webgpu-Coh9UCUv.js`),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url);e?.TSL&&e?.MeshStandardNodeMaterial&&(a=e)}catch{}let s=i.url??N,c=i.trackData??null;if(!c&&i.loadTrackData!==!1)try{c=await p(()=>import(`./track-data-B8zSJ0J1.js`),[],import.meta.url)}catch{c=null}let l=c?.CIRCUIT_META?.colliderFile??c?.CIRCUIT_META?.colliderAsset,u=i.colliderUrl??(l?l.startsWith(`http`)||l.startsWith(`/`)?l:l.startsWith(`assets/`)?`${M}${l}`:`${M}assets/track/${l}`:P),d=i.sunDir??c?.CIRCUIT_META?.sunsetSunDir??void 0,f=!i.sunsetSky,m=i.sunsetSky??j(a,t,{sunDir:d,sunColor:i.sunColor??0xffb460,sunIntensity:i.sunIntensity??2.95,hemiSkyColor:i.hemiSkyColor??0xd2e0f5,hemiGroundColor:i.hemiGroundColor??7231042,hemiIntensity:i.hemiIntensity??1.68,rimColor:i.rimColor??0xffca96,rimIntensity:i.rimIntensity??0,shadowSize:i.shadowSize,shadowRange:i.shadowRange,fogDensity:i.fogDensity}),h=z(t),g=V(a,h),_=new n,v=new Promise((e,t)=>{_.load(s,e,e=>{typeof i.onProgress==`function`&&e.total>0&&i.onProgress(e.loaded/e.total)},t)}),y=i.useLeanCollider===!0?new n().loadAsync(u).catch(()=>null):Promise.resolve(null),[b,x]=await Promise.all([v,y,m.ready]),S=b.scene;S.name=`Track · circuit GLB`;let C=new a.Group;C.name=`Track · scene root`,C.add(m.root),C.add(S);let w=ce(a,c);C.add(w);let T=new a.SpotLight(16771e3,0,74,.5,.58,1.35);T.name=`Track · S800 headlight beam L`,T.castShadow=!1,T.target.name=`Track · S800 headlight target L`;let E=new a.SpotLight(16771e3,0,74,.5,.58,1.35);E.name=`Track · S800 headlight beam R`,E.castShadow=!1,E.target.name=`Track · S800 headlight target R`;let D=[T,E];C.add(T,T.target,E,E.target);let O={pos:new a.Vector3,fwd:new a.Vector3(0,0,1),up:new a.Vector3(0,1,0),right:new a.Vector3(1,0,0)};function k(e,t=null,n=null){return le(T,E,e,t,n,O)}S.updateMatrixWorld(!0);let A=Y(c),F=m.getEnvMap(),I=[],B=[],U=new Set,W=new Map,K=[],ee={value:new a.Vector4(0,0,0,-1)},q={value:0},J=o&&a.TSL?.uniform?a.TSL.uniform(new a.Vector4(0,0,0,-1)):null,X=o&&a.TSL?.uniform?a.TSL.uniform(0):null,Z=H(a,!1),Q=o&&a.TSL?.uniform?H(a,!0):null;S.traverse(e=>{if(!e.isMesh)return;let t=e.name||``,n=Array.isArray(e.material)?e.material:[e.material],r=n[0]?.name||``,i=A(t,r),s=L(t,r),c=/(tree|foliage|leaf|leaves|bush)/i.test(`${t} ${r}`);if(n.every(e=>e&&/(^|__)prop_null\b|null\.png/i.test(e.name||``))){e.visible=!1;return}(/(^track_kerbs$|^kerb__)/i.test(t)||i===`kerb`)&&(e.position.y+=.01,e.userData.__physicsYOffset=-.01),c?(ae(e.geometry),e.receiveShadow=!1,e.castShadow=!1):R(i,r,t)?(e.receiveShadow=!0,e.castShadow=!1):(e.receiveShadow=!0,e.castShadow=!0);let l=!!e.geometry?.attributes?.color,u=o?[]:null;for(let e of n)if(!e)u&&u.push(e);else{if(l&&!e.vertexColors&&(e.vertexColors=!0,e.needsUpdate=!0),!U.has(e)){U.add(e);let n=A(t,e.name||``);if(te(a,e,t,n,h,F,g,o,Z),!o){G(a,e,ee,q);let t=e.userData?.__trackDetailPbr;t&&!e.transparent&&K.push({mat:e,kind:t,baseEnv:e.envMapIntensity??.2})}}if(u){let t=W.get(e);if(!t){t=ne(a,e,J,X,Q),W.set(e,t);let n=t.userData?.__webgpuTrackKind;n&&!t.transparent&&K.push({mat:t,kind:n,baseEnv:t.envMapIntensity??.2})}u.push(t)}}u&&(e.material=Array.isArray(e.material)?u:u[0]),s||B.push(e)});for(let[e,t]of W)t!==e&&e.dispose?.();W.clear(),w.traverse(e=>{e.isMesh&&e.material&&(o?e.material=ne(a,e.material,J,X):G(a,e.material,ee,q))});let ue=B,de=null;if(x?.scene){de=x.scene,de.updateMatrixWorld(!0);let e=[];de.traverse(t=>{t.isMesh&&t.geometry?.attributes?.position?.count>=3&&e.push(t)}),e.length>0&&(ue=e)}I.push(...ue),await ie(),await oe(I,4),await se(a,S,I,4);let fe=re(a,I,A);function pe(e=0,t=0,n=0,r=-1,i=0){ee.value.set(e,t,n,r),q.value=i,J&&J.value.set(e,t,n,r),X&&(X.value=i)}let me=-1;function he(e=null,t=void 0){let n=Math.max(0,Math.min(1,Number.isFinite(e?.wetness)?e.wetness:0)),r=Math.max(0,Math.min(1,Number.isFinite(e?.puddleDepth)?e.puddleDepth:0)),i=Math.max(0,Math.min(1,Number.isFinite(e?.rainIntensity)?e.rainIntensity:0)),a=Math.max(0,Math.min(1,Number.isFinite(e?.sunVisibility)?e.sunVisibility:1)),o=Math.max(0,Math.min(1,Number.isFinite(e?.cloudCover)?e.cloudCover:.12)),s=Math.max(0,Math.min(1,i*.74+Math.max(0,o-.5)*.65)),c=Math.max(0,Math.min(1,(a-.32)/.58))*(1-s*.72),l=.24+.54*c,u=.31+.19*c,d=.44+(.28-.44)*c;Z.uTrackWetness.value=n,Z.uTrackPuddles.value=r,Z.uTrackRain.value=i,Z.uTrackSkyReflectCol.value.set(l,u,d),Z.uTrackSunVis.value=a,Q&&(Q.uTrackWetness.value=n,Q.uTrackPuddles.value=r,Q.uTrackRain.value=i,Q.uTrackSkyReflectCol.value.set(l,u,d),Q.uTrackSunVis.value=a),Number.isFinite(t)&&(Z.uTrackWeatherTime.value=t,Q&&(Q.uTrackWeatherTime.value=t));let f=1-s*.55,p=Math.round(n*100)*1e4+Math.round(r*100)*100+Math.round(s*100);if(p!==me){me=p;for(let e=0;e<K.length;e++){let t=K[e];t.kind===`asphalt`?t.mat.envMapIntensity=(t.baseEnv+n*.45+r*.35)*f:t.kind===`kerb`?t.mat.envMapIntensity=(t.baseEnv+n*.42+r*.22)*f:t.kind===`grass`||t.kind===`gravel`?t.mat.envMapIntensity=t.baseEnv:t.mat.envMapIntensity=(t.baseEnv+n*.1)*(1-s*.3)}}m.setWeather?.(e)}function ge(){return m.getEnvMap()}async function _e(e){if(!t||!e)return;if(typeof t.initTexture==`function`){let e=new Set,n=[],r=t=>{t&&!e.has(t)&&(e.add(t),n.push(t))};for(let e of Object.values(g.maps||{}))r(e);r(F),C.traverse(e=>{if(!e.isMesh||!e.material)return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e&&(r(e.map),r(e.normalMap),r(e.roughnessMap),r(e.metalnessMap),r(e.aoMap),r(e.emissiveMap),r(e.bumpMap))});let i=typeof performance<`u`?performance.now():Date.now();for(let e=0;e<n.length;e++){try{t.initTexture(n[e])}catch{}(typeof performance<`u`?performance.now():Date.now())-i>=2&&(await ie(),i=typeof performance<`u`?performance.now():Date.now())}}if(o||typeof t.compileAsync!=`function`)return;let n=new a.Scene;n.environment=F,n.fog=m.fog;let r=new a.DirectionalLight(0xffb460,2.95);r.castShadow=!!m.sunLight?.castShadow,r.shadow.mapSize.set(2048,2048);let i=new a.HemisphereLight(0xd2e0f5,7231042,1.68),s=new a.DirectionalLight(0xffca96,0),c=new a.SpotLight(16771e3,0,74,.5,.58,1.35),l=new a.SpotLight(16771e3,0,74,.5,.58,1.35);n.add(r,i,s,c,c.target,l,l.target);let u=new a.BoxGeometry(.1,.1,.1),d=new a.BoxGeometry(.1,.1,.1),f=d.attributes.position.count,p=new Float32Array(f*3);p.fill(1),d.setAttribute(`color`,new a.BufferAttribute(p,3));let h=new Set,_=[],v=(e,t,n,r)=>{if(!e)return;let i=typeof e.customProgramCacheKey==`function`?e.customProgramCacheKey():``,a=[e.type,i,!!e.map,!!e.normalMap,!!e.roughnessMap,!!e.metalnessMap,!!e.emissiveMap,!!e.aoMap,!!(e.vertexColors&&n),!!e.transparent,+(e.alphaTest>0),e.side,+!!t,+!!r].join(`|`);h.has(a)||(h.add(a),_.push({mat:e,isInstanced:t,hasVC:!!(e.vertexColors&&n),receiveShadow:r}))};C.traverse(e=>{if(!e.isMesh||!e.material)return;let t=Array.isArray(e.material)?e.material:[e.material],n=!!e.geometry?.attributes?.color,r=!!e.isInstancedMesh;for(let i of t)v(i,r,n,!!e.receiveShadow)});let y=!o,b=y&&!!(t?.extensions?.has?.(`EXT_color_buffer_float`)||t?.extensions?.has?.(`EXT_color_buffer_half_float`)),x=t.toneMapping,S=t.getRenderTarget?.()??null,w=t.getActiveCubeFace?.()??0,T=t.getActiveMipmapLevel?.()??0,E=b?new a.WebGLRenderTarget(1,1,{type:a.HalfFloatType,depthBuffer:!0,stencilBuffer:!1}):null;try{for(let r=0;r<_.length;r++){let{mat:i,isInstanced:o,hasVC:s,receiveShadow:c}=_[r],l=s?d:u,f=o?new a.InstancedMesh(l,i,1):new a.Mesh(l,i);f.position.set(0,0,-5),f.receiveShadow=c,f.castShadow=!1,n.add(f),y&&(E&&t.setRenderTarget(E),t.toneMapping=a.NoToneMapping);try{await t.compileAsync(n,e)}catch{}finally{y&&(t.toneMapping=x,E&&t.setRenderTarget(S,w,T)),n.remove(f)}await ie()}}finally{y&&(t.toneMapping=x,E&&t.setRenderTarget(S,w,T)),E?.dispose?.(),u.dispose(),d.dispose()}}function $(e=.016,t=0,n=null,r=null){q.value=t,X&&(X.value=t),Z.uTrackWeatherTime.value=t,Q&&(Q.uTrackWeatherTime.value=t),r&&he(r,t),m.update(e,t,n)}function ve(){C.removeFromParent(),g.dispose(),w.traverse(e=>{e.isMesh&&(e.geometry?.dispose?.(),e.material?.dispose?.())}),de&&de.traverse(e=>{if(!e.isMesh)return;e.geometry&&(e.geometry.boundsTree=null,e.geometry.dispose());let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e?.dispose?.()}),S.traverse(e=>{if(!e.isMesh)return;e.geometry&&(e.geometry.boundsTree=null,e.geometry.dispose());let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)if(e){for(let t of[`map`,`normalMap`,`roughnessMap`,`metalnessMap`,`aoMap`,`emissiveMap`,`bumpMap`])e[t]?.dispose?.();e.dispose?.()}}),f&&m.dispose()}return{root:C,circuitRoot:S,sunsetSky:m,fog:m.fog,colliders:I,usesLeanCollider:!!(de&&ue!==B),sampler:fe,trackData:c,sphereUniform:ee,bhTimeUniform:q,weatherUniforms:Z,weatherNodes:Q,setBlackHoleSphere:pe,setWeather:he,headlightSpot:T,headlightSpotL:T,headlightSpotR:E,headlightSpots:D,setHeadlightBeam:k,warm:_e,update:$,getEnvMap:ge,dispose:ve}}export{le as applyHeadlightBeamMode,re as buildTrackBvhSampler,I as classifyTrackSurface,ne as convertTrackMaterialToWebGPUNode,H as createTrackWeatherUniforms,ae as deduplicateCoplanarFoliageTriangles,X as loadTrackScene,te as tuneTrackMaterial};