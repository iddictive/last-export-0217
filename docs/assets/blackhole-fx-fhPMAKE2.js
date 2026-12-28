const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./three.webgpu-Dj5JXTUR.js","./three.core-D5Xlt4vV.js","./three.nodes-CbP4gUyJ.js"])))=>i.map(i=>d[i]);
import{r as e}from"./three.module-CQyRjulh.js";import{t}from"./index-DG2Xfds4.js";function n(e){return e<0?0:e>1?1:e}function r(e,t,r){let i=n((r-e)/(t-e));return i*i*(3-2*i)}function i(e,t,r){let i=n((r-e)/(t-e));return i*i*i*(i*(i*6-15)+10)}function a(){return typeof requestAnimationFrame==`function`?new Promise(e=>{let t=!1,n=()=>{t||(t=!0,e())},r=setTimeout(n,34);requestAnimationFrame(()=>{clearTimeout(r),n()})}):new Promise(e=>setTimeout(e,0))}var o=`
  uniform vec4 uCarBhSphere;
  uniform float uCarBhTime;
  uniform float uCarBhBayAo;
  uniform float uCarBhEnvBridge;
  uniform float uCarBhRimStrength;
  varying vec3 vCarBhWPos;
  vec3 evalBhIblBridge(vec3 nV, vec3 vV, vec3 specF0, float rough) {
    vec3 rV = reflect(-vV, nV);
    float rUp = clamp(rV.y, -1.0, 1.0);
    vec3 col = rUp >= 0.0
      ? mix(vec3(0.20, 0.14, 0.09), vec3(0.10, 0.11, 0.13), smoothstep(0.0, 0.7, rUp))
      : vec3(0.04, 0.04, 0.038);
    float ndv = max(0.0, dot(nV, vV));
    vec3 F = specF0 + (max(vec3(1.0 - rough), specF0) - specF0) * pow(1.0 - ndv, 4.0);
    return col * F * mix(1.0, 0.30, rough) * 0.55;
  }
`;function s(e,t,r,{bandWidth:i=.028,discardInside:a=!1}={}){if(!t)return{sync(){},activate(){},release(){},getWrappedMaterials(){return[]},getWarmEntries(){return[]},dispose(){}};if(r){let e=()=>{let e=new Set;return t.traverse(t=>{t.userData?.carWaveUniforms&&e.add(t.userData.carWaveUniforms),typeof t.userData?.setBlackHoleWave==`function`&&e.add(t.userData.setBlackHoleWave)}),e},r=()=>{for(let t of e())typeof t==`function`?t(null,0,0,0,a):(t.uCarWaveSphere?.value&&t.uCarWaveSphere.value.set(0,0,0,-1),t.uCarWaveBayAo&&(t.uCarWaveBayAo.value=0),t.uCarWaveRimStrength&&(t.uCarWaveRimStrength.value=0),t.uCarWavePhase?.value&&t.uCarWavePhase.value.set(0,0,0,0),t.uCarWaveBlend&&(t.uCarWaveBlend.value=0))};return{sync(){},activate(t,i,o=0,s=0,c=0,l=null,u=null,d=1){if(!t||t.w<=0)r();else for(let r of e())typeof r==`function`?r(t,i,o,d,a):(r.uCarWaveSphere?.value&&r.uCarWaveSphere.value.copy(t),r.uCarWaveTime&&(r.uCarWaveTime.value=i),r.uCarWaveBayAo&&(r.uCarWaveBayAo.value=n(o)),r.uCarWaveRimStrength&&(r.uCarWaveRimStrength.value=n(d)),r.uCarWavePhase?.value&&r.uCarWavePhase.value.set(n(d),i,n(c),a?-1:1))},release:r,getWrappedMaterials(){return[]},getWarmEntries(){return[]},dispose:r}}let s={value:new e.Vector4(0,0,0,-1)},c={value:0},l={value:0},u={value:0},d={value:1},f=new Map,p=new Set,m=[],h=!1,g=(i*.38).toFixed(4),_=i.toFixed(4),v=(i*1.55).toFixed(4),y=a?`slice`:`solid`;function b(e){if(!e)return!0;if(!a){if(!e.isMeshStandardMaterial&&!e.isMeshPhysicalMaterial)return!0}else if(!e.isMeshStandardMaterial&&!e.isMeshPhysicalMaterial&&!e.isMeshBasicMaterial)return!0;return!!(e.userData?.skipContourWrap||/mirrors_mat/i.test(e.name||``)||!a&&e.transparent)}function x(e,t,n=0,r=0,i=null,o=null){if(e&&t&&e!==t){if(!a&&i&&n>.001){let r=t.userData?._outdoorEnvIntensity??t.envMapIntensity??1,a=t.userData?._bayEnvIntensity??.51;if(n<.5){let a=1-n*2,s=o??(t.envMap===i?e.envMap:t.envMap);s&&e.envMap!==s&&(e.envMap=s),e.envMapIntensity=r*a}else{let t=(n-.5)*2;e.envMap!==i&&(e.envMap=i),e.envMapIntensity=a*t}}else e.envMap!==t.envMap&&(e.envMap=t.envMap),`envMapIntensity`in t&&e.envMapIntensity!==t.envMapIntensity&&(e.envMapIntensity=t.envMapIntensity);if(!a&&r>.001){if(Number.isFinite(t.roughness)){let n=t.userData?._outdoorRoughness??t.roughness;e.roughness=n+(Math.max(.235,t.userData?._bayRoughness??n)-n)*r}if(Number.isFinite(t.metalness)){let n=t.userData?._outdoorMetalness??t.metalness;e.metalness=n+((t.userData?._bayMetalness??n)-n)*r}}else`roughness`in t&&e.roughness!==t.roughness&&(e.roughness=t.roughness),`metalness`in t&&e.metalness!==t.metalness&&(e.metalness=t.metalness);t.color&&e.color&&e.color.copy(t.color),t.emissive&&e.emissive&&e.emissive.copy(t.emissive),`emissiveIntensity`in t&&e.emissiveIntensity!==t.emissiveIntensity&&(e.emissiveIntensity=t.emissiveIntensity)}}function S(t){if(b(t))return t;if(!f.has(t)){let n=t.clone();a&&!n.transparent&&(n.side=e.DoubleSide);let r=t.onBeforeCompile,i=typeof t.customProgramCacheKey==`function`&&t.customProgramCacheKey!==e.Material.prototype.customProgramCacheKey?t.customProgramCacheKey():``;n.onBeforeCompile=function(e,t){r?.call(this,e,t),e.uniforms.uCarBhSphere=s,e.uniforms.uCarBhTime=c,e.uniforms.uCarBhBayAo=l,e.uniforms.uCarBhEnvBridge=u,e.uniforms.uCarBhRimStrength=d,e.vertexShader=o+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
          vCarBhWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`);let n=a?`#include <clipping_planes_fragment>
            float carBhSd = 1e6;
            if (uCarBhSphere.w > 0.0) {
              vec3 cRel = vCarBhWPos - uCarBhSphere.xyz;
              float cRip = 0.014 * (0.5 + 0.5 * sin(cRel.y * 8.0 + cRel.x * 6.5 - uCarBhTime * 9.0)
                * cos(cRel.z * 7.0 + uCarBhTime * 6.0));
              carBhSd = length(cRel) - (uCarBhSphere.w + cRip);
              if (carBhSd < 0.0) discard;
            }`:`#include <clipping_planes_fragment>
            float carBhSd = 1e6;
            if (uCarBhSphere.w > 0.0) {
              vec3 cRel = vCarBhWPos - uCarBhSphere.xyz;
              float cRip = 0.010 * sin(cRel.y * 8.0 + cRel.x * 6.5 - uCarBhTime * 9.0)
                * cos(cRel.z * 7.0 + uCarBhTime * 6.0);
              carBhSd = length(cRel) - (uCarBhSphere.w + cRip);
            }`,i=a?`if (uCarBhSphere.w > 0.0 && carBhSd < ${v}) {
              float aa = clamp(0.75 * fwidth(carBhSd), 0.002, 0.012);
              float core = 1.0 - smoothstep(${g} - aa, ${g} + aa, carBhSd);
              float outer = 1.0 - smoothstep(${_} - aa, ${_} + aa, carBhSd);
              float tail = exp(-max(0.0, carBhSd) * 32.0) * (1.0 - smoothstep(${_}, ${v}, carBhSd));
              vec3 face = cross(dFdx(vCarBhWPos), dFdy(vCarBhWPos));
              face *= inversesqrt(max(dot(face, face), 1e-10));
              vec3 viewDirW = normalize(cameraPosition - vCarBhWPos);
              float fresnel = 0.58 + 0.42 * pow(1.0 - abs(dot(face, viewDirW)), 1.5);
              float sweep = 0.84 + 0.16 * sin(vCarBhWPos.y * 10.0 - vCarBhWPos.x * 7.5 - uCarBhTime * 14.0);
              vec3 goldEdge = mix(vec3(3.00, 1.70, 0.44), vec3(4.80, 3.50, 1.50), core);
              vec3 cyanEdge = vec3(0.40, 1.65, 3.80) * smoothstep(${g}, ${_}, carBhSd);
              outgoingLight += (goldEdge * (outer * 0.85 + core * 0.90) + cyanEdge * 0.45 + goldEdge * tail * 0.22) * sweep * fresnel;
            }
            #include <opaque_fragment>`:`if (uCarBhSphere.w > 0.0) {
              // Symmetric progressive Spa -> Bay 18 lighting transition across the 3D sphere (#163.3/#194.5.3):
              // Pixels outside (carBhSd > 0) stay full Spa sunset; pixels inside (carBhSd < 0) smoothly
              // zero out Spa direct sun/rim lights while keeping crossfaded bayEnv IBL + Bay 18 batten
              // fill + Denso gauge emissives so bh-72 matches real Bay 18 bh-76 1:1!
              float baySide = 1.0 - smoothstep(-0.18, 0.05, carBhSd);
              if (baySide > 0.001) {
                vec3 spaDirect = reflectedLight.directDiffuse + reflectedLight.directSpecular;
                vec3 upV = normalize(mat3(viewMatrix) * vec3(0.0, 1.0, 0.0));
                float upW = 0.35 + 0.65 * max(0.0, dot(normalize(geometryNormal), upV));
                vec3 bayBatten = diffuseColor.rgb * (1.0 - metalnessFactor) * vec3(0.044, 0.036, 0.024) * upW;
                outgoingLight = outgoingLight - spaDirect * baySide + bayBatten * baySide;
              }
              if (uCarBhEnvBridge > 0.001) {
                vec3 specF0 = mix(vec3(0.04), diffuseColor.rgb, metalnessFactor);
                outgoingLight += evalBhIblBridge(normalize(geometryNormal), normalize(geometryViewDir), specF0, roughnessFactor) * uCarBhEnvBridge;
              }
              // Razor-crisp 2.8 cm 3D energy contour fading cleanly to 0 before t=0.72 (#201.4)
              if (uCarBhRimStrength > 0.001) {
                float ad = abs(carBhSd);
                if (ad < ${v}) {
                  float aa = clamp(0.75 * fwidth(carBhSd), 0.002, 0.009);
                  float core = 1.0 - smoothstep(${g} - aa, ${g} + aa, ad);
                  float outer = 1.0 - smoothstep(${_} - aa, ${_} + aa, ad);
                  float tail = exp(-ad * 52.0) * (1.0 - smoothstep(${_}, ${v}, ad));
                  vec3 face = cross(dFdx(vCarBhWPos), dFdy(vCarBhWPos));
                  face *= inversesqrt(max(dot(face, face), 1e-10));
                  vec3 viewDirW = normalize(cameraPosition - vCarBhWPos);
                  float fresnel = 0.55 + 0.45 * pow(1.0 - abs(dot(face, viewDirW)), 1.5);
                  float sweep = 0.86 + 0.14 * sin(vCarBhWPos.y * 10.0 - vCarBhWPos.x * 7.5 - uCarBhTime * 14.0);
                  float sideBlend = smoothstep(-${_}, ${_}, carBhSd);
                  vec3 spaGold = vec3(2.15, 1.22, 0.34);
                  vec3 bayIce = vec3(0.26, 1.25, 2.05);
                  vec3 bandCol = mix(bayIce, spaGold, sideBlend);
                  vec3 hotCore = vec3(3.10, 2.35, 1.20);
                  outgoingLight += (mix(bandCol, hotCore, core * 0.78) * (outer * 0.65 + core * 0.72) + bandCol * tail * 0.18) * sweep * fresnel * uCarBhRimStrength;
                }
              }
            }
            #include <opaque_fragment>`,f=e.fragmentShader;a||(f=f.replace(`float bayAcc = mix(1.0, clamp(vBayAccess, 0.05, 1.0), uBayAccessWeight);`,`float bayAcc = mix(1.0, clamp(vBayAccess, 0.05, 1.0), max(uBayAccessWeight, uCarBhBayAo));`).replace(`float bayAcc = mix(1.0, clamp(vBayAccess, 0.05, 1.0), uBayZeroIrr);`,`float bayAcc = mix(1.0, clamp(vBayAccess, 0.05, 1.0), max(uBayZeroIrr, uCarBhBayAo));`)),e.fragmentShader=o+f.replace(`#include <clipping_planes_fragment>`,n).replace(`#include <opaque_fragment>`,i)},n.customProgramCacheKey=()=>`${i}:car-bh-${y}-v10:${_}`,f.set(t,n)}return f.get(t)}function C(){t.traverse(e=>{if(!e.isMesh||!e.material||p.has(e))return;let t=e.material,n=Array.isArray(t)?t.map(S):S(t),r=Array.isArray(t)?n.some((e,n)=>e!==t[n]):n!==t;p.add(e),r&&(m.push([e,t,n]),h&&(e.material=n))})}C();function w(e,t,r=0,i=0,o=0,p=null,g=null,_=1){if(!e||e.w<=0)T();else{C();for(let[e,t]of f)x(t,e,i,o,p,g);if(!h){for(let[e,,t]of m)e.material=t;h=!0}s.value.copy(e),c.value=t,l.value=n(r),u.value=!a&&p?Math.sin(n(i)*Math.PI):0,d.value=n(_)}}function T(){if(h){for(let[e,t]of m)e.material=t;h=!1,s.value.set(0,0,0,-1),l.value=0,u.value=0,d.value=0}}function E(){T();for(let e of f.values())e.dispose();f.clear(),p.clear(),m.length=0}function D(){return C(),Array.from(f.values())}function O(){C();let e=[];for(let[t,,n]of m)if(t){if(Array.isArray(n))for(let r of n)r&&f.size>0&&e.push({part:t,mat:r});else n&&e.push({part:t,mat:n})}return e}return{sync:C,activate:w,release:T,getWrappedMaterials:D,getWarmEntries:O,dispose:E}}var c=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec4 vProj;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    vWorldNorm = normalize(mat3(modelMatrix) * normal);
    gl_Position = vProj = projectionMatrix * viewMatrix * world;
  }
`,l=`
  uniform sampler2D uBayTex;
  uniform float uBayReady;
  uniform float uBayReveal;
  uniform float uTime;
  uniform float uEngulf;
  uniform float uHawkingFlare;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec4 vProj;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    vec3 n = normalize(vWorldNorm);
    float ndotv = abs(dot(n, viewDir));

    float rimFactor = clamp(1.0 - ndotv, 0.0, 1.0);
    float swirl = sin(n.y * 8.5 + n.x * 7.0 + n.z * 8.0 - uTime * 5.2) * 0.5 + 0.5;
    float fineWave = sin(n.y * 22.0 - n.x * 16.0 - uTime * 11.0) * 0.5 + 0.5;

    // Stage 1 (uBayReveal == 0): true light-trapping abyssal Schwarzschild pitch-black core!
    // Stage 2 (uBayReveal 0 -> 1): live Bay 18 dilates open organically from center of the black throat! (#388)
    float rimFade = 1.0 - uEngulf;
    vec2 ndcXY = vProj.xy / max(0.0001, vProj.w);
    vec2 screenUV = 0.5 + 0.5 * ndcXY;
    vec2 limbDir = normalize(ndcXY + vec2(1e-5));
    vec2 tangentDir = vec2(-limbDir.y, limbDir.x);
    float refractAmt = pow(rimFactor, 2.6) * 0.16 * rimFade;
    float shearAmt = pow(rimFactor, 4.0) * 0.030 * (swirl - 0.5) * rimFade;
    vec2 bayUV = clamp(screenUV - limbDir * refractAmt + tangentDir * shearAmt, vec2(0.001), vec2(0.999));

    vec3 liveBay = uBayReady > 0.5
      ? texture2D(uBayTex, bayUV).rgb
      : vec3(0.004, 0.006, 0.010);

    // Pitch-black void + faint quantum Hawking wisps hugging inner photon sphere
    vec3 abyssCol = vec3(0.001, 0.002, 0.004)
      + vec3(0.06, 0.28, 0.68) * pow(rimFactor, 6.0) * (0.45 + 0.55 * swirl) * rimFade;

    // Radial throat iris dilation from center outward strictly during Stage 2 crossing
    float irisOuter = mix(0.08, 0.96, uBayReveal);
    float irisInner = mix(0.01, 0.72, uBayReveal);
    float throatOpen = uBayReveal * (1.0 - smoothstep(irisInner, irisOuter, rimFactor));
    vec3 col = mix(abyssCol, liveBay, throatOpen);

    // Sharp dark gravitational throat rim around the emerging Bay 18 portal
    float throatDark = smoothstep(0.62, 0.88, rimFactor) * (1.0 - smoothstep(0.92, 0.995, rimFactor)) * rimFade;
    col *= (1.0 - 0.88 * throatDark);

    // Razor-sharp incandescent photon sphere ring + relativistic Hawking blueshift surge at crossing
    float photonCore = pow(rimFactor, 13.0) * (0.85 + 0.35 * fineWave);
    float einsteinRim = pow(rimFactor, 6.5) * (0.65 + 0.35 * swirl);
    vec3 goldPhoton = vec3(4.20, 2.25, 0.56);
    vec3 whiteCore = vec3(6.80, 5.40, 2.90);
    vec3 hawkingBlue = vec3(0.42, 2.15, 5.20);
    vec3 rimCol = mix(goldPhoton, whiteCore, pow(rimFactor, 16.0)) * photonCore * 1.45
      + mix(goldPhoton * 0.38, hawkingBlue * (0.75 + 1.35 * uHawkingFlare), clamp(swirl * 0.7 + uHawkingFlare * 0.65, 0.0, 1.0)) * einsteinRim * 0.58;
    col += rimCol * rimFade;

    gl_FragColor = vec4(col, 1.0);
`,u=`${l}\n  }\n`,d=`${l}\n    #include <tonemapping_fragment>\n    #include <colorspace_fragment>\n  }\n`,f=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec3 vViewNorm;
  varying vec4 vProj;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    vWorldNorm = normalize(mat3(modelMatrix) * normal);
    vViewNorm = normalize(mat3(viewMatrix) * vWorldNorm);
    gl_Position = vProj = projectionMatrix * viewMatrix * world;
  }
`,p=`
  uniform sampler2D uSpaTex;
  uniform float uSpaReady;
  uniform float uTime;
  uniform float uHaloFade;
  uniform float uHawkingFlare;
  uniform float uLensRatio;
  uniform vec2 uBhCenterNDC;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec3 vViewNorm;
  varying vec4 vProj;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    vec3 n = normalize(vWorldNorm);
    float ndotv = clamp(dot(n, viewDir), 0.0, 1.0);
    float lensRatio = max(1.06, uLensRatio);
    float b = lensRatio * sqrt(max(0.0, 1.0 - ndotv * ndotv));

    vec2 ndcXY = vProj.xy / max(0.0001, vProj.w);
    vec2 screenUV = 0.5 + 0.5 * ndcXY;
    vec2 relNDC = ndcXY - uBhCenterNDC;
    vec2 radDir = normalize(relNDC + vec2(1e-5));
    vec2 tanDir = vec2(-radDir.y, radDir.x);

    // Schwarzschild deflection alpha(b) ~ (R_s / b)^2.4 + Kerr frame-dragging twist
    float invB = clamp(1.0 / max(b, 0.98), 0.0, 1.0);
    float deflect = pow(invB, 2.4) * 0.24 * uHaloFade;
    float twist = pow(invB, 3.0) * 0.055 * uHaloFade;
    vec2 warpedUV = clamp(screenUV - radDir * deflect + tanDir * twist, vec2(0.002), vec2(0.998));
    vec3 spaBent = uSpaReady > 0.5 ? texture2D(uSpaTex, warpedUV).rgb : vec3(0.0);
    // Gravitational limb darkening approaching photon sphere
    spaBent *= mix(0.22, 1.0, smoothstep(1.00, 1.38, b));

    // Gargantua inclined relativistic accretion disk + double-imaged lensed upper/lower arches + Doppler beaming
    // Strictly zero alpha/glow inside inner Schwarzschild shadow (b < 0.96) except a razor-thin equatorial
    // front accretion stream; peak HDR ~2.9 so Bloom halos cleanly without washing out the jet-black core! (#427)
    vec3 nv = normalize(vViewNorm);
    float dx = nv.x * 0.97 + nv.y * 0.24;
    float dy = -nv.x * 0.24 + nv.y * 0.97;
    float turb = 0.64 + 0.36 * sin(b * 18.0 - uTime * 7.8 + dx * 6.5) * cos(dy * 15.0 + uTime * 5.2);
    float doppler = clamp(-dx * 1.45, -1.0, 1.0);
    float beamBoost = 1.0 + 0.58 * doppler;
    vec3 plasmaCol = mix(vec3(1.75, 0.54, 0.10), vec3(1.50, 1.95, 2.95), smoothstep(-0.55, 0.85, doppler));
    vec3 hotCore = vec3(2.90, 2.25, 1.15);
    vec3 hawkingCol = vec3(0.26, 1.25, 2.85);

    float outerFade = 1.0 - smoothstep(lensRatio * 0.78, lensRatio * 0.985, b);
    float shadowMask = smoothstep(0.96, 1.005, b);
    float outerLensMask = smoothstep(0.99, 1.04, b) * outerFade;
    // Razor-thin equatorial accretion filament (delicate front cross-stream + stronger wings outside shadow)
    float eqFrontWeight = mix(0.42, 1.0, shadowMask);
    float eqStream = exp(-abs(dy) * 26.0) * outerFade * eqFrontWeight * smoothstep(0.14, 0.68, abs(dx) + 0.45 * outerLensMask);
    // Gravitationally bent upper & lower photon arches strictly outside Schwarzschild shadow (b > 0.96)
    float archBand = exp(-abs(b - 1.11) * 8.4) * (0.42 + 0.58 * abs(dy)) * shadowMask * outerFade;
    // Razor-sharp white-gold photon sphere ring right at b = 1.005 (0 inside b < 0.96)
    float photonRing = exp(-abs(b - 1.005) * 44.0) * shadowMask * outerFade;
    // Quantum Hawking wisps hugging outer photon sphere (0 inside b < 0.96)
    float hawkingWisp = exp(-abs(b - 1.04) * 18.0) * (0.40 + 0.60 * turb) * (0.45 + 1.25 * uHawkingFlare) * shadowMask * outerFade;

    vec3 diskLight = plasmaCol * (eqStream * 0.72 + archBand * 0.58) * beamBoost * turb
      + hotCore * photonRing * 1.05
      + hawkingCol * hawkingWisp * 0.62;

    float lensAlpha = (uSpaReady > 0.5 ? outerLensMask * (1.0 - smoothstep(1.03, max(1.04, lensRatio * 0.97), b)) * 0.88 : 0.0);
    float glowAlpha = clamp((eqStream * 0.82 + archBand * 0.65 + photonRing * 0.95 + hawkingWisp * 0.50), 0.0, 1.0);
    float finalAlpha = clamp(max(lensAlpha, glowAlpha), 0.0, 1.0) * uHaloFade;
    vec3 outCol = spaBent * lensAlpha + diskLight;
    gl_FragColor = vec4(outCol, finalAlpha);
`,m=`${p}\n  }\n`,h=`${p}\n    #include <tonemapping_fragment>\n    #include <colorspace_fragment>\n  }\n`;function g(e,t,n){let{Fn:r,float:i,vec2:a,vec3:o,vec4:s,clamp:c,mix:l,max:u,abs:d,sin:f,pow:p,dot:m,length:h,normalize:g,smoothstep:_,positionLocal:v,normalLocal:y,cameraPosition:b,cameraViewMatrix:x,cameraProjectionMatrix:S,modelWorldMatrix:C,varyingProperty:w,texture:T,uniform:E}=t,D=E(0),O=E(0),k=E(0),A=E(0),j=E(0),M=E(2.4);function N(t,g){let E=new e.MeshBasicNodeMaterial({name:g,side:t,depthWrite:!0,depthTest:!0,fog:!1,toneMapped:!1}),N=w(`vec3`,`vBhSphereWPos`),P=w(`vec3`,`vBhSphereWNorm`),F=w(`vec4`,`vBhSphereProj`);return E.vertexNode=r(()=>{let e=C.mul(s(v,1)).toVar();N.assign(e.xyz);let t=C.mul(s(y,0)).xyz.toVar();P.assign(t.div(u(h(t),i(1e-6))));let n=S.mul(x).mul(e).toVar();return F.assign(n),n})(),E.colorNode=r(()=>{let e=b.sub(N).toVar(),t=e.div(u(h(e),i(1e-5))).toVar(),r=P.div(u(h(P),i(1e-5))).toVar(),s=d(m(r,t)).toVar(),g=c(i(1).sub(s),0,1).toVar(),v=u(g,i(1e-4)).toVar(),y=c(i(1).sub(A),0,1).toVar(),x=f(r.y.mul(8.5).add(r.x.mul(7)).add(r.z.mul(8)).sub(k.mul(5.2))).mul(.5).add(.5).toVar(),S=f(r.y.mul(22).sub(r.x.mul(16)).sub(k.mul(11))).mul(.5).add(.5).toVar(),C=F.xy.div(u(i(1e-4),F.w)).toVar(),w=C.mul(.5).add(.5).toVar(),E=C.div(u(h(C),i(1e-4))).toVar(),I=a(E.y.negate(),E.x).toVar(),L=p(v,i(2.6)).mul(.16).mul(y).toVar(),ee=p(v,i(4)).mul(.03).mul(x.sub(.5)).mul(y).toVar(),te=c(w.sub(E.mul(L)).add(I.mul(ee)),a(.001,.001),a(.999,.999)).toVar(),R=a(te.x,i(1).sub(te.y)),z=T(n,R).level(0).rgb.mul(M),B=D.greaterThan(.5).select(z,o(.004,.006,.01)).toVar(),V=o(.06,.28,.68).mul(p(v,i(6))).mul(i(.45).add(x.mul(.55))).mul(y),H=o(.001,.002,.004).add(V).toVar(),U=l(i(.08),i(.96),O).toVar(),ne=l(i(.01),i(.72),O).toVar(),W=O.mul(i(1).sub(_(ne,U,g))).toVar(),G=l(H,B,W).toVar(),re=_(.62,.88,g).mul(i(1).sub(_(.92,.995,g))).mul(y).toVar(),K=G.mul(i(1).sub(re.mul(.88))).toVar(),q=p(v,i(14)).mul(i(.85).add(S.mul(.35))).toVar(),J=p(v,i(7.5)).mul(i(.65).add(x.mul(.35))).toVar(),ie=o(2.1,1.15,.28),Y=o(3.1,2.45,1.3),X=o(.28,1.35,3.1),Z=c(x.mul(.7).add(j.mul(.65)),0,1),ae=l(ie,Y,p(v,i(16))).mul(q).mul(1.15).add(l(ie.mul(.38),X.mul(i(.75).add(j.mul(1.35))),Z).mul(J).mul(.45));return K.add(ae.mul(y))})(),E}return{sphereFrontMat:N(e.FrontSide,`Track · 3D event horizon sphere front (TSL)`),sphereBackMat:N(e.BackSide,`Track · 3D event horizon sphere back (TSL)`),sphereUniforms:{uBayReady:D,uBayReveal:O,uTime:k,uEngulf:A,uHawkingFlare:j,uBayExposureComp:M}}}function _(e,t){let{Fn:n,float:r,vec3:i,vec4:a,clamp:o,mix:s,max:c,abs:l,sin:u,cos:d,exp:f,pow:p,sqrt:m,dot:h,length:g,normalize:_,smoothstep:v,positionLocal:y,normalLocal:b,cameraPosition:x,cameraViewMatrix:S,cameraProjectionMatrix:C,modelWorldMatrix:w,varyingProperty:T,uniform:E}=t,D=E(1),O=E(0),k=E(1),A=E(0),j=E(1.85),M=E(new e.Vector2(0,0)),N=new e.MeshBasicNodeMaterial({name:`Track · 3D relativistic lensing & accretion halo (TSL)`,side:e.FrontSide,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,toneMapped:!1}),P=T(`vec3`,`vBhLensWPos`),F=T(`vec3`,`vBhLensWNorm`),I=T(`vec3`,`vBhLensVNorm`);return N.vertexNode=n(()=>{let e=w.mul(a(y,1)).toVar(),t=w.mul(a(b,0)).xyz.toVar(),n=t.div(c(g(t),r(1e-6))).toVar();P.assign(e.xyz),F.assign(n);let i=S.mul(a(n,0)).xyz.toVar();return I.assign(i.div(c(g(i),r(1e-6)))),C.mul(S).mul(e)})(),N.colorNode=n(()=>{let e=x.sub(P).toVar(),t=e.div(c(g(e),r(1e-5))).toVar(),n=t.negate().toVar(),y=F.div(c(g(F),r(1e-5))).toVar(),b=o(h(y,t),0,1).toVar(),S=c(r(1.06),j).toVar(),C=m(c(r(0),r(1).sub(b.mul(b)))).mul(S).toVar(),w=o(r(1).div(c(C,r(.98))),0,1).toVar(),T=c(w,r(1e-4)).toVar(),E=o(k,0,1).toVar(),D=p(T,r(2.4)).mul(.58).mul(E).toVar(),M=n.add(y.mul(D)).toVar(),N=M.div(c(g(M),r(1e-4))).toVar(),L=o(N.y,0,1).toVar(),ee=f(l(N.y).negate().mul(6.2)).toVar(),te=c(h(N,_(i(-.78,.195,-.595))),r(1e-4)).toVar(),R=s(i(.92,.44,.16),i(.07,.14,.3),v(0,.65,L)).add(i(.85,.42,.14).mul(p(te,r(6))).mul(r(.35).add(ee.mul(.65)))).mul(s(r(.24),r(1),v(1,1.38,C))).toVar(),z=I.div(c(g(I),r(1e-5))).toVar(),B=z.x.mul(.97).add(z.y.mul(.24)).toVar(),V=z.x.mul(-.24).add(z.y.mul(.97)).toVar(),H=r(.64).add(u(C.mul(18).sub(O.mul(7.8)).add(B.mul(6.5))).mul(d(V.mul(15).add(O.mul(5.2)))).mul(.36)).toVar(),U=o(B.mul(-1.45),-1,1).toVar(),ne=r(1).add(U.mul(.58)).toVar(),W=s(i(1.75,.54,.1),i(1.5,1.95,2.95),v(-.55,.85,U)).toVar(),G=i(2.9,2.25,1.15),re=i(.26,1.25,2.85),K=r(1).sub(v(S.mul(.78),S.mul(.985),C)).toVar(),q=v(.96,1.005,C).toVar(),J=v(.99,1.04,C).mul(K).toVar(),ie=s(r(.42),r(1),q),Y=f(l(V).negate().mul(26)).mul(K).mul(ie).mul(v(.14,.68,l(B).add(J.mul(.45)))).toVar(),X=f(l(C.sub(1.11)).negate().mul(8.4)).mul(r(.42).add(l(V).mul(.58))).mul(q).mul(K).toVar(),Z=f(l(C.sub(1.005)).negate().mul(44)).mul(q).mul(K).toVar(),ae=f(l(C.sub(1.04)).negate().mul(18)).mul(r(.4).add(H.mul(.6))).mul(r(.45).add(A.mul(1.25))).mul(q).mul(K).toVar(),oe=W.mul(Y.mul(.72).add(X.mul(.58))).mul(ne).mul(H).add(G.mul(Z).mul(1.05)).add(re.mul(ae).mul(.62)).toVar(),se=c(r(1.04),S.mul(.97)).toVar(),ce=J.mul(r(1).sub(v(r(1.03),se,C))).mul(.62).toVar(),Q=o(Y.mul(.82).add(X.mul(.65)).add(Z.mul(.95)).add(ae.mul(.5)),0,1).toVar(),$=o(c(ce,Q),0,1).mul(k).toVar(),le=R.mul(ce).add(oe);return a(le,$)})(),{lensingMat:N,lensingUniforms:{uSpaReady:D,uTime:O,uHaloFade:k,uHawkingFlare:A,uLensRatio:j,uBhCenterNDC:M}}}function v(o=e,l=null,p={}){let v=o||e,y=!!l?.isWebGPURenderer,b=new v.Group;b.name=`Track · 3D event horizon sphere`,b.visible=!1;let x={value:new v.Vector4(0,0,0,-1)},S=y||!!(l?.extensions?.has?.(`EXT_color_buffer_float`)||l?.extensions?.has?.(`EXT_color_buffer_half_float`)),C=y?1024:2,w=y?576:2,T=y&&v.RenderTarget?v.RenderTarget:v.WebGLRenderTarget,E=new T(C,w,{type:S?v.HalfFloatType:v.UnsignedByteType,samples:0,depthBuffer:!0,stencilBuffer:!1,minFilter:v.LinearFilter,magFilter:v.LinearFilter});E.texture.name=`Track · live Bay 18 sphere destination`,S||(E.texture.colorSpace=v.SRGBColorSpace);let D=y?null:new T(2,2,{type:S?v.HalfFloatType:v.UnsignedByteType,samples:0,depthBuffer:!0,stencilBuffer:!1,minFilter:v.LinearFilter,magFilter:v.LinearFilter});D&&(D.texture.name=`Track · live Spa gravitational lensing capture`,S||(D.texture.colorSpace=v.SRGBColorSpace));let O=new v.PerspectiveCamera(64,16/9,.045,130);y&&v.WebGPUCoordinateSystem!==void 0&&(O.coordinateSystem=v.WebGPUCoordinateSystem,O.updateProjectionMatrix());let k=new v.Vector3(0,2.5,0),A=new v.Vector3(0,0,1),j=new v.SphereGeometry(1,56,36),M=y&&!!(v.MeshBasicNodeMaterial&&(p.tsl||v.TSL)),N,P,F,I=null,L=null,ee=Promise.resolve(),te=!1;if(!y){I={uBayTex:{value:E.texture},uBayReady:{value:0},uBayReveal:{value:0},uTime:{value:0},uEngulf:{value:0},uHawkingFlare:{value:0}};let e=(e,t)=>new v.ShaderMaterial({name:t,uniforms:I,vertexShader:c,fragmentShader:S?u:d,side:e,depthWrite:!0,depthTest:!0,fog:!1,toneMapped:!S});N=e(v.FrontSide,`Track · 3D event horizon sphere front`),P=e(v.BackSide,`Track · 3D event horizon sphere back`),L={uSpaTex:{value:D.texture},uSpaReady:{value:0},uTime:{value:0},uHaloFade:{value:1},uHawkingFlare:{value:0},uLensRatio:{value:1.85},uBhCenterNDC:{value:new v.Vector2(0,0)}},F=new v.ShaderMaterial({name:`Track · 3D relativistic lensing & accretion halo`,uniforms:L,vertexShader:f,fragmentShader:S?m:h,side:v.FrontSide,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,toneMapped:!S})}else if(M){let e=p.tsl||v.TSL,t=g(v,e,E.texture);N=t.sphereFrontMat,P=t.sphereBackMat,I=t.sphereUniforms;let n=_(v,e);F=n.lensingMat,L=n.lensingUniforms}else{let e=(e,t)=>new v.MeshBasicMaterial({name:t,map:E.texture,color:new v.Color(0xffffff),side:e,depthWrite:!0,depthTest:!0,fog:!1,toneMapped:!1});N=e(v.FrontSide,`Track · 3D event horizon sphere front (WebGPU fallback)`),P=e(v.BackSide,`Track · 3D event horizon sphere back (WebGPU fallback)`),F=new v.MeshBasicMaterial({name:`Track · 3D relativistic lensing halo (WebGPU fallback)`,color:new v.Color(0xffb852),transparent:!0,opacity:.25,side:v.FrontSide,depthWrite:!1,depthTest:!0,fog:!1,toneMapped:!1})}let R=new v.Mesh(j,N);R.name=`Track · 3D event horizon sphere front mesh`,R.renderOrder=32,R.frustumCulled=!1,R.visible=!1;let z=new v.Mesh(j,P);z.name=`Track · 3D event horizon sphere back mesh`,z.renderOrder=32,z.frustumCulled=!1,z.visible=!1;let B=new v.Mesh(j,F);B.name=`Track · 3D relativistic lensing & accretion halo mesh`,B.renderOrder=33,B.frustumCulled=!1,B.visible=!1;let V=!y,H=!y,U=!y;function ne(){if(!y||$)return;if(V&&H&&U){R.visible=!1,z.visible=!1,B.visible=!1,b.visible=!1;return}b.visible=!0;let e=(e,t)=>{t?e.visible=!1:(e.position.set(0,-12,0),e.scale.setScalar(1e-4),e.visible=!0)};e(R,V),e(z,H),e(B,U)}R.onAfterRender=()=>{V||(V=!0,$||(R.visible=!1,H&&U&&(b.visible=!1)))},z.onAfterRender=()=>{H||(H=!0,$||(z.visible=!1,V&&U&&(b.visible=!1)))},B.onAfterRender=()=>{U||(U=!0,$||(B.visible=!1,V&&H&&(b.visible=!1)))},b.add(R,z,B),y&&!M&&(ee=t(()=>import(`./three.webgpu-Dj5JXTUR.js`).then(e=>{if(te||!e?.MeshBasicNodeMaterial||!e?.TSL)return;let t=N,n=P,r=F,i=g(e,e.TSL,E.texture),a=_(e,e.TSL);N=i.sphereFrontMat,P=i.sphereBackMat,I=i.sphereUniforms,F=a.lensingMat,L=a.lensingUniforms,R.material=N,z.material=P,B.material=F,V=!1,H=!1,U=!1,ne(),t?.dispose?.(),n?.dispose?.(),r?.dispose?.()}),__vite__mapDeps([0,1,2]),import.meta.url).catch(()=>{}));let W=null,G=null,re=null,K=null,q=null,J=p.bayEnv??null,ie=p.sunsetEnv??null,Y=new v.Vector3(0,0,1),X=new v.Vector3,Z=new v.Vector3,ae=new v.Vector3,oe=new v.Matrix4,se=new v.Matrix4,ce=new v.Color,Q=new v.Vector4,$=!1,le=!1,ue=28,de=0,fe=0,pe=0,me=1;function he(e){J=e??null}function ge(e,t,n,r,i,a=0,o=0,s=0,c=1){x.value.set(e,t,n,r),W?.setBlackHoleSphere?.(e,t,n,r,i),de=a,fe=o,pe=s,me=c,r>0?(G?.activate(x.value,i,a,o,s,J,ie,c),K?.activate(x.value,i)):(G?.release(),K?.release())}function _e(e,t=null){e?.setBlackHoleSphere?W=e:e?.isObject3D&&!t&&(t=e),t?.isObject3D&&q!==t&&(K?.dispose(),K=s(v,t,y,{bandWidth:.028,discardInside:!0}),q=t)}function ve(e){e&&re!==e&&(G?.dispose(),G=s(v,e,y,{bandWidth:.028,discardInside:!1}),re=e)}function ye(){ge(0,0,0,-1,0)}function be(){}function xe(e,t={}){if(y||!D||!l||!e||!t.scene||!$)return!1;let{scene:n}=t,r=l.domElement;if(!r||!r.width||!r.height)return!1;if(!y){let e=l.capabilities?.maxTextureSize??4096,t=Math.min(1,Math.min(1280,e)/Math.max(r.width,r.height)),n=Math.max(2,Math.round(r.width*t)),i=Math.max(2,Math.round(r.height*t));(D.width!==n||D.height!==i)&&D.setSize(n,i)}let i=l.getRenderTarget?.()??null,a=l.getActiveCubeFace?.()??0,o=l.getActiveMipmapLevel?.()??0,s=y?l.getMRT?.()??null:null,c=l.toneMapping,u=l.outputColorSpace,d=l.autoClear,f=l.shadowMap.autoUpdate,p=l.getClearAlpha?.()??1;l.getClearColor?.(ce);let m=b.visible;Q.copy(x.value);try{return b.visible=!1,W?.setBlackHoleSphere?.(0,0,0,-1,0),G?.release(),K?.release(),y&&(l.setMRT?.(null),v.ColorManagement?.workingColorSpace&&(l.outputColorSpace=v.ColorManagement.workingColorSpace),l._nodes?.nodeFrame?.update?.()),l.toneMapping=S?v.NoToneMapping:c,l.autoClear=!0,l.shadowMap.autoUpdate=!1,l.setRenderTarget(D),l.setClearColor(724497,1),l.clear(),l.render(n,e),L&&(L.uSpaReady.value=1),!0}catch(e){return console.warn(`BlackHole Spa lensing capture fallback:`,e),!1}finally{Q.w>0&&ge(Q.x,Q.y,Q.z,Q.w,I?.uTime.value??0,de,fe,pe,me),b.visible=m,y&&(l.setMRT?.(s),u!==void 0&&(l.outputColorSpace=u)),l.setRenderTarget(i,a,o),l.setClearColor(ce,p),l.toneMapping=c,l.autoClear=d,l.shadowMap.autoUpdate=f}}function Se(e,t={}){if(!l||!e||!t.scene||!$||y&&l.hasInitialized&&!l.hasInitialized())return!1;t.bayEnv&&(J=t.bayEnv),t.sunsetEnv&&(ie=t.sunsetEnv);let{spaCarMatrix:n,bayCarMatrix:r,scene:i,prepareBay18:a,restoreSpa:o}=t,s=l.domElement;if(!s||!s.width||!s.height)return!1;if(!y){let e=l.capabilities?.maxTextureSize??4096,t=Math.min(1,Math.min(1280,e)/Math.max(s.width,s.height)),n=Math.max(2,Math.round(s.width*t)),r=Math.max(2,Math.round(s.height*t));(E.width!==n||E.height!==r)&&E.setSize(n,r)}if(e.updateMatrixWorld(!0),n&&r?(oe.copy(n).invert(),se.multiplyMatrices(r,oe),O.matrixWorld.multiplyMatrices(se,e.matrixWorld),O.matrixWorld.decompose(O.position,O.quaternion,O.scale)):(O.position.copy(e.position),O.quaternion.copy(e.quaternion)),O.fov=e.fov,O.aspect=e.aspect,O.near=e.near,O.far=130,y){e.coordinateSystem===void 0?v.WebGPUCoordinateSystem!==void 0&&(O.coordinateSystem=v.WebGPUCoordinateSystem):O.coordinateSystem=e.coordinateSystem;let t=!!(e._reversedDepth??l.reversedDepthBuffer);O._reversedDepth!==t&&(O._reversedDepth=t)}O.updateProjectionMatrix(),O.updateMatrixWorld(!0);let c=l.getRenderTarget?.()??null,u=l.getActiveCubeFace?.()??0,d=l.getActiveMipmapLevel?.()??0,f=y?l.getMRT?.()??null:null,p=l.toneMapping,m=l.outputColorSpace,h=l.autoClear,g=l.shadowMap.autoUpdate,_=l.getClearAlpha?.()??1;l.getClearColor?.(ce);let C=b.visible;Q.copy(x.value);try{return b.visible=!1,W?.setBlackHoleSphere?.(0,0,0,-1,0),G?.release(),K?.release(),a?.(),y&&(l.setMRT?.(null),v.ColorManagement?.workingColorSpace&&(l.outputColorSpace=v.ColorManagement.workingColorSpace),l._nodes?.nodeFrame?.update?.()),l.toneMapping=S?v.NoToneMapping:p,l.autoClear=!le,l.shadowMap.autoUpdate=!1,l.setRenderTarget(E),l.setClearColor(724497,1),le?l.clear(!1,!0,!1):l.clear(),l.render(i,O),le=!0,I&&(I.uBayReady.value=1),!0}catch(e){return console.warn(`BlackHole live Bay 18 preview fallback:`,e),!1}finally{o?.(),Q.w>0&&ge(Q.x,Q.y,Q.z,Q.w,I?.uTime.value??0,de,fe,pe,me),b.visible=C,y&&(l.setMRT?.(f),m!==void 0&&(l.outputColorSpace=m)),l.setRenderTarget(c,u,d),l.setClearColor(ce,_),l.toneMapping=p,l.autoClear=h,l.shadowMap.autoUpdate=g}}function Ce(e,t=null){Array.isArray(e)?k.fromArray(e):e?.isVector3&&k.copy(e),t&&(Array.isArray(t)?A.fromArray(t):t?.isVector3&&A.copy(t),A.lengthSq()>1e-6&&A.normalize()),ue=24}function we(e,t,n=24){Array.isArray(e)?Z.fromArray(e):e?.isVector3&&Z.copy(e),Array.isArray(t)?A.fromArray(t):t?.isVector3&&A.copy(t),A.lengthSq()<1e-6?A.set(0,0,1):A.normalize(),ue=Math.max(14,Math.min(36,n)),k.copy(Z).addScaledVector(A,ue),k.y+=1.65}function Te(e){$=!!e,$?b.visible=!0:(ge(0,0,0,-1,0),y&&(!V||!H||!U)?ne():(R.visible=!1,z.visible=!1,B.visible=!1,b.visible=!1))}function Ee(){return $}function De(){Te(!1),le=!1,de=0,fe=0,pe=0,me=1,I&&(I.uBayReady.value=0,I.uBayReveal.value=0,I.uTime.value=0,I.uEngulf.value=0,I.uHawkingFlare&&(I.uHawkingFlare.value=0)),L&&(L.uSpaReady.value=0,L.uTime.value=0,L.uHaloFade.value=1,L.uHawkingFlare.value=0,L.uLensRatio&&(L.uLensRatio.value=1.85))}let Oe=new Set;async function ke(e,t={}){if(await ee,y||!l||!e||typeof l.compileAsync!=`function`)return;let n=b.parent,r=b.visible,i=R.visible,o=z.visible,s=B.visible,c=l.toneMapping,u=l.getRenderTarget?.()??null,d=l.getActiveCubeFace?.()??0,f=l.getActiveMipmapLevel?.()??0,p=!y,m=p&&S?new v.WebGLRenderTarget(1,1,{type:v.HalfFloatType,depthBuffer:!0,stencilBuffer:!1}):null,h=t.fog===void 0?W?.fog??null:t.fog,g=t.envMap===void 0?W?.getEnvMap?.()??ie??J??null:t.envMap,_=t.castShadow===void 0?W?.sunsetSky?.sunLight?.castShadow!==!1:!!t.castShadow,x=new v.Scene;x.fog=h,x.environment=g,x.environmentIntensity=1;let C=new v.DirectionalLight(0xffba6e,3.1);C.castShadow=_,C.shadow.mapSize.set(2048,2048);let w=new v.HemisphereLight(0x9cb0dc,2106934,.62),T=new v.DirectionalLight(6191285,.32),E=new v.SpotLight(0xffcf8b,0,68,.56,.62,1.4);x.add(C,w,T,E,E.target);let D=[],O=[];try{let t=`bh-sphere|${!!h}|${!!g}|${p}`;if(!Oe.has(t)){Oe.add(t),x.add(b),b.visible=!0,R.visible=!0,z.visible=!0,B.visible=!0,p&&(m&&l.setRenderTarget(m),l.toneMapping=v.NoToneMapping);try{await l.compileAsync(b,e,x)}catch{}finally{p&&(l.toneMapping=c,m&&l.setRenderTarget(u,d,f)),n?n.add(b):x.remove(b)}await a()}let r=[...G?.getWarmEntries?.()??[],...K?.getWarmEntries?.()??[]];for(let{part:t,mat:n}of r){if(!t||!n||!t.geometry)continue;let r=!!(n.vertexColors&&t.geometry.attributes?.color),i=!!t.geometry.attributes?.tangent,o=!!(t.isSkinnedMesh&&t.skeleton),s=o?t.skeleton.bones?.length??0:0,y=!!t.isInstancedMesh,b=!!t.receiveShadow,S=[n.type,n.customProgramCacheKey?.()??``,!!n.map,!!n.normalMap,!!n.roughnessMap,!!n.metalnessMap,!!n.emissiveMap,!!n.aoMap,r,i,!!n.transparent,+(n.alphaTest>0),n.side,o?`skin:${s}`:`rigid`,+!!y,+!!b,!!h,!!g,+!!_].join(`|`);if(Oe.has(S))continue;Oe.add(S);let C;o?(C=new v.SkinnedMesh(t.geometry,n),C.skeleton=t.skeleton,t.bindMatrix&&C.bindMatrix.copy(t.bindMatrix),t.bindMatrixInverse&&C.bindMatrixInverse.copy(t.bindMatrixInverse)):C=y?new v.InstancedMesh(t.geometry,n,1):new v.Mesh(t.geometry,n),C.position.set(0,0,-5),C.receiveShadow=b,C.castShadow=!1,C.frustumCulled=!1,x.add(C),O.push(C),p&&(m&&l.setRenderTarget(m),l.toneMapping=v.NoToneMapping);try{let t=l.compileAsync(C,e,x);t&&typeof t.then==`function`&&D.push(t.catch(()=>{}))}catch{}finally{p&&(l.toneMapping=c,m&&l.setRenderTarget(u,d,f))}await a()}D.length>0&&await Promise.all(D)}finally{p&&(l.toneMapping=c,m&&l.setRenderTarget(u,d,f)),m?.dispose?.();for(let e of O)x.remove(e);n&&b.parent!==n&&n.add(b),b.visible=r,R.visible=i,z.visible=o,B.visible=s}}function Ae(e=0,t=.016,a=0,o=null,s=null,c=null){let l=n(e);if(c?.bayEnv&&(J=c.bayEnv),c?.sunsetEnv&&(ie=c.sunsetEnv),l<=5e-4)return $=!1,y&&(!V||!H||!U)?ne():(R.visible=!1,z.visible=!1,B.visible=!1,b.visible=!1),ge(0,0,0,-1,a),{pullStrength:0,pullDirection:Y.copy(A),pitchNoseRad:0,rollTwistRad:0,fovDelta:0,cameraShake:0,skyDarken:0,lensingFlash:0,snapToGarage:!1,swapToBay18:!1,hideTrackWorld:!1,sphereRadius:0};$=!0,b.visible=!0,o&&(Array.isArray(o)?Z.fromArray(o):Z.copy(o)),s?.isCamera?s.getWorldPosition(X):s?Array.isArray(s)?X.fromArray(s):X.copy(s):(X.copy(Z),X.y+=1.05),Y.subVectors(k,Z),Y.lengthSq()>1e-4?Y.normalize():Y.copy(A);let u=Math.max(3.5,X.distanceTo(k)),d=o?Z.distanceTo(k):u,f=Math.max(2,d-1.75),p=.55,m=Math.max(1.2,Math.min(f-.25,u-1.55)),h=Math.max(m+2.2,u+.85),g;if(l<=.44){let e=n(l/.44),t=.25*i(0,1,e)+.75*e;g=p+(m-p)*t}else{let e=n((l-.44)/.3);g=m+(h-m)*e}let _=r(.44,.72,l),v=l<.44?0:l<.58?r(.44,.58,l)*.5:.5+r(.58,.72,l)*.5,x=r(.44,.72,l),S=1-r(.64,.72,l);ge(k.x,k.y,k.z,g,a,_,v,x,S);let C=s?.isCamera&&s.near||.28,w=u<=g+C+.08;R.position.copy(k),R.scale.setScalar(g),R.visible=!w,z.position.copy(k),z.scale.setScalar(g),z.visible=w;let T=r(.45,-.05,u-g),E=Math.max(g*1.06,u-C-.65),D=Math.min(g*1.85,E),O=D/Math.max(.01,g),j=r(0,.85,u-g-C-.15)*(1-T);B.position.copy(k),B.scale.setScalar(D),B.visible=j>.01&&!w&&u>D+C+.05;let M=i(.46,.7,l),N=r(.42,.54,l)*(1-r(.62,.73,l));I&&(I.uTime.value=a,I.uBayReveal.value=M,I.uEngulf.value=T,I.uHawkingFlare&&(I.uHawkingFlare.value=N)),L&&(L.uTime.value=a,L.uHaloFade.value=j,L.uHawkingFlare.value=N,L.uLensRatio&&(L.uLensRatio.value=O),s?.isCamera&&L.uBhCenterNDC?.value&&(ae.copy(k).project(s),L.uBhCenterNDC.value.set(ae.x,ae.y)));let P=i(.06,.74,l),F=i(.22,.74,l)*.07,ee=i(.14,.74,l)*3.5,te=i(.1,.62,l)*(1-r(.62,.73,l))*.24,W=l>=.74;return{pullStrength:P,pullDirection:Y,pitchNoseRad:F,rollTwistRad:0,fovDelta:ee,cameraShake:te,skyDarken:0,lensingFlash:0,snapToGarage:W,swapToBay18:W,hideTrackWorld:W,sphereRadius:g,engulf:T,bayReveal:M,hawkingFlare:N}}function je(){te=!0,ye(),G?.dispose(),K?.dispose(),G=null,re=null,K=null,q=null,W=null,b.removeFromParent(),E.dispose(),D?.dispose(),j.dispose(),N.dispose(),P.dispose(),F.dispose()}return{root:b,sphereUniform:x,anchorPosition:k,anchorForward:A,placeAt:Ce,placeAheadOf:we,setActive:Te,isActive:Ee,attachWorld:_e,attachCar:ve,setBayEnvMap:he,applyCarContour:be,releaseCarContour:ye,renderSpaLensingCapture:xe,renderBay18Preview:Se,warm:ke,update:Ae,reset:De,dispose:je}}export{v as createBlackHoleFX};