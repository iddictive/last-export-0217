const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./three.webgpu-Dj5JXTUR.js","./three.core-D5Xlt4vV.js","./three.nodes-CbP4gUyJ.js"])))=>i.map(i=>d[i]);
import{r as e}from"./three.module-CQyRjulh.js";import{O as t,k as n}from"./main-Ca7PiIpk.js";import{t as r}from"./index-CRisbc6Z.js";function i(e){return e<0?0:e>1?1:e}function a(e,t,n){let r=i((n-e)/(t-e));return r*r*(3-2*r)}var o=`
  varying vec3 vWorldPos;
  varying vec4 vProj;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = vProj = projectionMatrix * viewMatrix * worldPos;
  }
`,s=`
  uniform sampler2D uPortalTex;
  uniform float uPortalBlend;   // 0 = procedural sunset horizon (while warming), 1 = live Spa render
  uniform float uFoldProgress;
  uniform float uFoldTime;
  uniform float uExposureComp;
  uniform float uEngulf;        // 0..1 smooth full-view engulf as driver eye reaches zPortal
  uniform vec3 uPortalCenter;   // Fixed Bay 18 world-space center of the portal archway
  uniform vec3 uBayFwd;
  uniform vec3 uBayRight;
  uniform vec3 uBayUp;
  uniform vec2 uPortalSize;     // World-space archway width x height on the zPortal plane
  uniform vec3 uPortalSunDir;   // Transformed Spa sun direction in Bay 18 world space
  varying vec3 vWorldPos;
  varying vec4 vProj;
  ${n}

  vec3 evalProceduralSunset(vec3 rayDir) {
    float up = clamp(rayDir.y, -0.35, 1.0);
    float sunDot = max(0.0, dot(rayDir, normalize(uPortalSunDir)));
    float hor = exp(-abs(up) * 6.5);
    vec3 ground = vec3(0.055, 0.042, 0.036);
    vec3 horizon = vec3(0.76, 0.34, 0.14);
    vec3 midSky = vec3(0.22, 0.14, 0.18);
    vec3 zenith = vec3(0.03, 0.04, 0.11);
    vec3 sky = up >= 0.0
      ? mix(mix(horizon, midSky, smoothstep(0.0, 0.28, up)), zenith, smoothstep(0.18, 0.80, up))
      : mix(horizon * 0.45, ground, smoothstep(0.0, 0.22, -up));
    sky += vec3(1.15, 0.56, 0.18) * (pow(sunDot, 10.0) * (0.28 + 0.55 * hor) + pow(sunDot, 90.0) * 0.75);
    return sky;
  }

  void main() {
    vec3 rayDir = normalize(vWorldPos - cameraPosition);

    float edge = 8.0;
    float rim = 0.0;
    vec2 bend = vec2(0.0);
    vec2 seamUV = vec2(0.5, 0.5);

    if (uEngulf < 0.995) {
      float denom = dot(rayDir, uBayFwd);
      if (denom <= 0.002) {
        edge = -1.2;
      } else {
        float tHit = dot(uPortalCenter - cameraPosition, uBayFwd) / denom;
        if (tHit <= 0.005) {
          edge = -1.2;
        } else {
          vec3 hitLocal = (cameraPosition + rayDir * tHit) - uPortalCenter;
          vec2 planeXY = vec2(dot(hitLocal, uBayRight), dot(hitLocal, uBayUp));
          seamUV = planeXY / max(vec2(0.1), uPortalSize) + vec2(0.5, 0.5);
          if (uFoldProgress < 0.995) {
            edge = apertureEdge(seamUV, uFoldProgress, vec2(0.5, 0.48), uFoldTime);
            rim = apertureRim(edge, uFoldProgress);
            bend = apertureBend(seamUV, vec2(0.5, 0.48), rim, uFoldTime);
          }
        }
      }
      edge = mix(edge, 4.0, smoothstep(0.0, 1.0, uEngulf));
      if (edge < 0.0) discard;
    }

    // Screen-space projection of the live Spa pit lane target with subtle rim refraction
    vec2 screenUV = 0.5 + 0.5 * vProj.xy / max(0.0001, vProj.w);
    vec2 sampleUV = clamp(screenUV + 0.14 * bend * (1.0 - uEngulf), vec2(0.001), vec2(0.999));

    vec3 fallbackCol = evalProceduralSunset(rayDir) * uExposureComp;
    float revealT = smoothstep(0.0, 1.0, uPortalBlend);
    // Luminous swirling golden sunset-vortex shimmer while Spa MRT + portalTarget warm offscreen (#458)
    float vortexAmt = 1.0 - revealT;
    if (vortexAmt > 0.001) {
      vec2 vOff = seamUV - vec2(0.5, 0.48);
      float vr = length(vOff);
      float swirl = 0.5 + 0.5 * sin(vr * 22.0 - uFoldTime * 3.8 + sin(vOff.x * 9.0 + uFoldTime * 1.9) * cos(vOff.y * 9.0 - uFoldTime * 1.6) * 2.4);
      float coreGlow = exp(-vr * 2.8) * (0.42 + 0.32 * swirl) + exp(-abs(vr - 0.34) * 7.5) * 0.28 * swirl;
      fallbackCol += vec3(1.18, 0.58, 0.16) * coreGlow * vortexAmt * uExposureComp;
    }
    vec3 liveCol = uPortalBlend > 0.001 ? texture2D(uPortalTex, sampleUV).rgb * uExposureComp : fallbackCol;
    vec3 col = mix(fallbackCol, liveCol, revealT);

    // Crisp narrow sunset-gold contour rim (zero cyan+gold lavender mud!)
    float aa = clamp(0.8 * fwidth(edge), 0.004, 0.025);
    float crispEdge = 1.0 - smoothstep(0.024 - aa, 0.024 + aa, edge);
    float tail = exp(-max(0.0, edge) * 12.5);
    float sweep = 0.82 + 0.18 * sin(seamUV.y * 26.0 - seamUV.x * 18.0 - uFoldTime * 13.0);
    float envelope = smoothstep(0.0, 0.05, uFoldProgress) * (1.0 - smoothstep(0.86, 0.99, uFoldProgress)) * (1.0 - uEngulf);

    vec3 contourAmber = vec3(1.35, 0.66, 0.18);
    vec3 contourCore = vec3(2.45, 1.62, 0.68);
    vec3 edgeGlow = mix(contourAmber, contourCore, crispEdge * 0.72);

    col += edgeGlow * (crispEdge * 0.95 + tail * 0.18 * sweep) * envelope;

    gl_FragColor = vec4(col, 1.0);
`,c=`${s}\n  }\n`,l=`${s}\n    #include <tonemapping_fragment>\n    #include <colorspace_fragment>\n  }\n`;function u(e,t,n,r=null){let{Fn:i,If:a,Discard:o,float:s,vec2:c,vec3:l,vec4:u,clamp:d,mix:f,smoothstep:p,max:m,abs:h,sin:g,cos:_,exp:v,pow:y,dot:b,length:x,normalize:S,fwidth:C,positionLocal:w,cameraPosition:T,cameraViewMatrix:E,cameraProjectionMatrix:D,varyingProperty:O,texture:k,uniform:A}=t,ee=!!(r&&typeof r.applyEyeExposure==`function`&&r.uDisplayExposure),j=A(0),M=A(0),N=A(0),P=A(1),F=A(0),I=A(new e.Vector3(0,1.15,2.02)),te=A(new e.Vector3(0,0,1)),ne=A(new e.Vector3(-1,0,0)),L=A(new e.Vector3(0,1,0)),R=A(new e.Vector2(2.35,1.85)),re=A(new e.Vector3(.7,.22,.68).normalize()),z={uPortalBlend:j,uFoldProgress:M,uFoldTime:N,uExposureComp:P,uEngulf:F,uPortalCenter:I,uBayFwd:te,uBayRight:ne,uBayUp:L,uPortalSize:R,uPortalSunDir:re};function B(t,A){let z=new e.MeshBasicNodeMaterial(A),B=O(`vec3`,`vTrackPortalWPos`),ie=O(`vec4`,`vTrackPortalProj`);return z.vertexNode=i(()=>{let e=T.add(w.mul(s(t))).toVar();B.assign(e);let n=D.mul(E).mul(u(e,1)).toVar();return ie.assign(n),n})(),z.colorNode=i(()=>{let e=S(B.sub(T)).toVar(),t=b(e,te).toVar(),i=m(t,s(.002)).toVar(),w=b(I.sub(T),te).div(i).toVar(),E=t.greaterThan(.002).and(w.greaterThan(.005)).toVar(),D=T.add(e.mul(m(w,s(.005)))).toVar().sub(I).toVar(),O=c(b(D,ne),b(D,L)).toVar().div(m(c(.1,.1),R)).add(c(.5,.5)).toVar(),A=c(.5,.48),z=c(.5,.52),V=m(M,s(1e-4)).toVar(),ae=z.x.mul(s(.021).add(s(1.57).mul(y(V,s(1.31))))),oe=z.y.mul(s(.046).add(s(1.61).mul(y(V,s(.78))))),H=O.sub(A).toVar(),se=H.div(c(ae,oe)).toVar(),ce=g(O.y.mul(33).add(O.x.mul(16)).sub(N.mul(9))).mul(.048).add(g(O.x.mul(48).sub(O.y.mul(21)).add(N.mul(11))).mul(.029)),U=s(1).sub(x(se)).add(ce.mul(p(.01,.16,M))).toVar(),W=M.lessThanEqual(0).select(s(-8),M.greaterThanEqual(.995).select(s(8),U)).toVar(),G=E.select(W,s(-1.2)).toVar(),K=f(G,s(4),p(0,1,F)).toVar(),le=d(C(K).mul(.8),.004,.025).toVar(),ue=K.lessThan(0);a(ue,()=>{o()});let de=s(1).sub(p(0,.175,h(K))).mul(p(0,.035,M)).mul(s(1).sub(p(.71,1,M))).toVar(),fe=m(s(.07),x(H)),pe=H.div(fe).toVar(),me=pe.mul(.018).add(c(pe.y.negate(),pe.x).mul(g(N.mul(8.7).add(O.y.mul(16))).mul(.007))).mul(de).toVar(),he=ie.xy.div(m(s(1e-4),ie.w)).mul(.5).add(.5).toVar(),ge=d(he.add(me.mul(.14).mul(s(1).sub(F))),c(.001,.001),c(.999,.999)).toVar(),_e=c(ge.x,s(1).sub(ge.y)),ve=d(e.y,-.35,1).toVar(),ye=m(s(0),b(e,S(re))).toVar(),be=v(h(ve).negate().mul(6.5)).toVar(),q=l(.055,.042,.036),xe=l(.76,.34,.14),J=l(.22,.14,.18),Se=l(.03,.04,.11),Ce=f(f(xe,J,p(0,.28,ve)),Se,p(.18,.8,ve)),we=f(xe.mul(.45),q,p(0,.22,ve.negate())),Te=m(ye,s(1e-4)),Ee=l(1.15,.56,.18).mul(y(Te,s(10)).mul(s(.28).add(be.mul(.55))).add(y(Te,s(90)).mul(.75))),De=ee?d(r.uDisplayExposure.mul(s(1.14/1.25)).div(m(r.applyEyeExposure(u(1,1,1,1)).r,s(.05))),s(.12),s(3)).toVar():s(1).toVar(),Oe=P.mul(De).toVar(),Y=p(0,1,j).toVar(),X=s(1).sub(Y).toVar(),ke=x(H).toVar(),Z=s(.5).add(g(ke.mul(22).sub(N.mul(3.8)).add(g(H.x.mul(9).add(N.mul(1.9))).mul(_(H.y.mul(9).sub(N.mul(1.6)))).mul(2.4))).mul(.5)).toVar(),Ae=v(ke.negate().mul(2.8)).mul(s(.42).add(Z.mul(.32))).add(v(h(ke.sub(.34)).negate().mul(7.5)).mul(Z).mul(.28)).toVar(),Q=l(1.18,.58,.16).mul(Ae).mul(X).mul(Oe),je=ve.greaterThanEqual(0).select(Ce,we).add(Ee).mul(Oe).add(Q).toVar(),Me=k(n,_e).level(0).rgb.mul(Oe).toVar(),$=f(je,Me,Y).toVar(),Ne=s(1).sub(p(s(.024).sub(le),s(.024).add(le),K)).toVar(),Pe=v(m(s(0),K).negate().mul(12.5)).toVar(),Fe=s(.82).add(g(O.y.mul(26).sub(O.x.mul(18)).sub(N.mul(13))).mul(.18)).toVar(),Ie=p(0,.05,M).mul(s(1).sub(p(.86,.99,M))).mul(s(1).sub(F)).toVar(),Le=l(1.35,.66,.18),Re=l(2.45,1.62,.68),ze=f(Le,Re,Ne.mul(.72)).mul(d(De,s(.25),s(1.15)));return $.add(ze.mul(Ne.mul(.95).add(Pe.mul(.18).mul(Fe))).mul(Ie))})(),z}return{portalMat:B(3.2,{name:`Track · live Spa portal aperture (TSL)`,side:e.BackSide,depthWrite:!0,depthTest:!0,depthFunc:e.AlwaysDepth,fog:!1,toneMapped:!1}),portalCoverMat:B(3.16,{name:`Track · live Spa portal transparent-bleed cover (TSL)`,side:e.BackSide,transparent:!0,blending:e.NoBlending,depthWrite:!1,depthTest:!0,depthFunc:e.LessEqualDepth,fog:!1,toneMapped:!1}),portalUniforms:z}}var d=[-.77982,.19496,-.59487],f=`
  uniform vec3 trackContourOrigin, trackContourNormal, trackContourAlong, trackContourAcross;
  uniform vec4 trackContourPhase; // x: rimStrength, y: time, z: portalSpill (0..0.55 from raw=0.04), w: waveActive (0..1 from raw=0.34)
  uniform float trackContourBlend; // 0..1 smooth AO/PBR transition across portal opening
  uniform float uPortalEnvBridge;  // sin(envCrossfade*PI): bridges raw=0.34 bayEnv->sunsetEnv crossover with zero dark dip!
  uniform vec3 uPortalSunDir;      // Exact Spa sunLight direction transformed into Bay 18 world space
  uniform vec3 uPortalRimDir;      // Exact Spa rimLight direction transformed into Bay 18 world space
  varying vec3 trackContourAt;
  float trackContourSlice(vec3 p) {
    float r = dot(p.yz, p.yz);
    float bow = 0.19 * r / (0.46 + r);
    float curl = 0.095 * sin(4.6 * p.y - 3.8 * p.z + 9.0 * trackContourPhase.y) * sin(2.1 * p.z + 1.2);
    return p.x - trackContourPhase.w * (bow + curl - 0.08);
  }
  vec3 evalPortalGGXDirect(vec3 nV, vec3 vV, vec3 lV, vec3 lightRad, vec3 diffCol, vec3 specF0, float rough) {
    float ndl = max(0.0, dot(nV, lV));
    if (ndl <= 1e-4) return vec3(0.0);
    float ndv = max(1e-4, dot(nV, vV));
    vec3 hV = normalize(lV + vV);
    float ndh = max(0.0, dot(nV, hV));
    float vdh = max(0.0, dot(vV, hV));
    float a = max(0.045, rough * rough);
    float a2 = a * a;
    float denom = ndh * ndh * (a2 - 1.0) + 1.0;
    float D = a2 / max(1e-5, 3.14159265 * denom * denom);
    float visV = ndl * sqrt(ndv * ndv * (1.0 - a2) + a2) + ndv * sqrt(ndl * ndl * (1.0 - a2) + a2);
    float V = 0.5 / max(1e-4, visV);
    vec3 F = specF0 + (1.0 - specF0) * pow(1.0 - vdh, 5.0);
    vec3 diff = diffCol * 0.31830989;
    return (diff + F * (D * V)) * lightRad * ndl;
  }
  // Smooth analytic warm sunset sky/horizon IBL bridge peaking at the envMap=0 crossover (raw=0.34)
  // so chrome latches, hood clearcoat & walnut wheel NEVER dip dark mid-portal (#194.5.1)!
  vec3 evalPortalIblBridge(vec3 nV, vec3 vV, vec3 sunV, vec3 upV, vec3 specF0, float rough) {
    vec3 rV = reflect(-vV, nV);
    float rUp = clamp(dot(rV, upV), -1.0, 1.0);
    float hor = exp(-abs(rUp) * 4.5);
    float sunAlign = pow(max(0.0, dot(rV, sunV)), mix(18.0, 3.0, rough));
    vec3 groundCol = vec3(0.055, 0.050, 0.044);
    vec3 horizonCol = vec3(0.56, 0.30, 0.14);
    vec3 zenithCol = vec3(0.11, 0.14, 0.22);
    vec3 envCol = rUp >= 0.0
      ? mix(horizonCol, zenithCol, smoothstep(0.0, 0.72, rUp))
      : mix(horizonCol * 0.55, groundCol, smoothstep(0.0, 0.45, -rUp));
    envCol += vec3(1.15, 0.58, 0.20) * (hor * 0.28 + sunAlign * 0.85);
    float ndv = max(0.0, dot(nV, vV));
    vec3 F = specF0 + (max(vec3(1.0 - rough), specF0) - specF0) * pow(1.0 - ndv, 4.0);
    float mipAtten = mix(1.0, 0.28, rough);
    return envCol * F * mipAtten * 0.62;
  }
`;function p(e,t,n){if(!t)return{sync(){},update(){},release(){},setCarRenderOrderBoost(){},getWrappedMaterials(){return[]},getWarmEntries(){return[]},dispose(){}};let r=new Map,a=!1;function o(e){if(e)a=!0,t.traverse(e=>{if(!e.isMesh||!e.material)return;let t=Array.isArray(e.material)?e.material:[e.material],n=t.every(e=>e&&!e.transparent),i=t.some(e=>e&&e.transparent);r.has(e)||r.set(e,e.renderOrder);let a=r.get(e)??0;if(n)e.renderOrder<20&&(e.renderOrder=20);else if(i){let t=90+Math.max(0,a);e.renderOrder<t&&(e.renderOrder=t)}});else if(a||r.size>0){a=!1;for(let[e,t]of r)e.renderOrder=t;r.clear()}}if(n){let n=new e.Vector3,r=()=>{let e=new Set;return t.traverse(t=>{t.userData?.carWaveUniforms&&e.add(t.userData.carWaveUniforms),typeof t.userData?.setPortalWave==`function`&&e.add(t.userData.setPortalWave)}),e},a=()=>{for(let e of r())typeof e==`function`?e(!1,null,null,0,0,0,0,0):(e.uCarWavePhase?.value&&e.uCarWavePhase.value.set(0,0,0,0),e.uCarWavePlane?.value&&e.uCarWavePlane.value.set(0,0,1,1e6),e.uCarWaveBlend&&(e.uCarWaveBlend.value=0))};return{sync(){},update(e,t,o,s=0,c=0,l=0,u=0,d=0){if(!e||s<=.001&&l<=.001&&u<=.001){a();return}n.copy(o).normalize();let f=-n.dot(t);for(let e of r())typeof e==`function`?e(!0,t,n,s,c,l,u,d):(e.uCarWavePlane?.value&&e.uCarWavePlane.value.set(n.x,n.y,n.z,f),e.uCarWaveOrigin?.value&&e.uCarWaveOrigin.value.copy(t),e.uCarWaveNormal?.value&&e.uCarWaveNormal.value.copy(n),e.uCarWavePhase?.value&&e.uCarWavePhase.value.set(s,c,l,u),e.uCarWaveBlend&&(e.uCarWaveBlend.value=i(d)))},release(){o(!1),a()},setCarRenderOrderBoost:o,getWrappedMaterials(){return[]},getWarmEntries(){return[]},dispose(){o(!1),a()}}}let s=new e.Vector3,c=new e.Vector3(0,0,-1),l=new e.Vector3(1,0,0),u=new e.Vector3(0,1,0),d=new e.Vector4(0,0,0,0),p={value:0},m={value:0},h={value:new e.Vector3(.7,.22,.68).normalize()},g={value:new e.Vector3(-.6,.52,-.6).normalize()},_={trackContourOrigin:{value:s},trackContourNormal:{value:c},trackContourAlong:{value:l},trackContourAcross:{value:u},trackContourPhase:{value:d},trackContourBlend:p,uPortalEnvBridge:m,uPortalSunDir:h,uPortalRimDir:g},v=new Map,y=new Set,b=[],x=!1;function S(e){return!!(!e||!e.isMeshStandardMaterial&&!e.isMeshPhysicalMaterial||e.userData?.skipContourWrap||/mirrors_mat/i.test(e.name||``)||e.transparent)}function C(e,t,n,r,i){if(!e||!t||e===t)return;let a=t.userData?._bayEnvIntensity??.51,o=t.userData?._outdoorEnvIntensity??Math.max(t.envMapIntensity??1,1);if(i&&n>.001){if(n<.5){let r=1-n*2;e.envMap!==t.envMap&&t.envMap!==i&&(e.envMap=t.envMap),e.envMapIntensity=a*r}else{let t=(n-.5)*2;e.envMap!==i&&(e.envMap=i),e.envMapIntensity=o*t}}else e.envMap!==t.envMap&&(e.envMap=t.envMap),e.envMapIntensity=t.envMapIntensity??a;if(Number.isFinite(t.roughness)){let n=t.userData?._outdoorRoughness??t.roughness,i=Math.max(.235,t.userData?._bayRoughness??n);e.roughness=i+(n-i)*r}if(Number.isFinite(t.metalness)){let n=t.userData?._outdoorMetalness??t.metalness,i=t.userData?._bayMetalness??n;e.metalness=i+(n-i)*r}t.color&&e.color&&e.color.copy(t.color),t.emissive&&e.emissive&&e.emissive.copy(t.emissive),`emissiveIntensity`in t&&e.emissiveIntensity!==t.emissiveIntensity&&(e.emissiveIntensity=t.emissiveIntensity)}function w(t){if(S(t))return t;if(!v.has(t)){let n=t.clone(),r=t.onBeforeCompile,i=typeof t.customProgramCacheKey==`function`&&t.customProgramCacheKey!==e.Material.prototype.customProgramCacheKey?t.customProgramCacheKey():``;n.onBeforeCompile=function(e,t){r?.call(this,e,t),Object.assign(e.uniforms,_),e.vertexShader=f+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
          vec4 tcWorld = modelMatrix * vec4(transformed, 1.0);
          vec3 tcOff = tcWorld.xyz - trackContourOrigin;
          trackContourAt = vec3(
            dot(tcOff, trackContourNormal),
            dot(tcOff, trackContourAlong),
            dot(tcOff, trackContourAcross)
          );`);let n=e.fragmentShader.replace(`float bayAcc = mix(1.0, clamp(vBayAccess, 0.05, 1.0), uBayAccessWeight);`,`float bayAcc = mix(1.0, clamp(vBayAccess, 0.05, 1.0), min(uBayAccessWeight, 1.0 - trackContourBlend));`).replace(`float bayAcc = mix(1.0, clamp(vBayAccess, 0.05, 1.0), uBayZeroIrr);`,`float bayAcc = mix(1.0, clamp(vBayAccess, 0.05, 1.0), uBayZeroIrr * (1.0 - trackContourBlend));`);n=f+n.replace(`#include <opaque_fragment>`,`if (trackContourPhase.z > 0.001 || trackContourPhase.w > 0.001) {
            float dist = trackContourSlice(trackContourAt);
            // 1. Progressive Bay 18 -> exact physical Spa sunset lighting (#174/#184.3):
            //    - From raw=0.04 (portal crack), warm golden Spa sunlight spills progressively out of
            //      the opening portal (front-biased).
            //    - Across raw=0.34..0.86, pixels crossed by the 3D wave ramp smoothly to 100% exact
            //      Spa sunLight (3.1) + hemiLight (0.62) + rimLight (0.32) while Bay 18 direct lights
            //      fade out, matching real Spa 1:1 with ZERO 1-frame specular/brightness snap!
            float frontBias = smoothstep(-2.4, 0.8, trackContourAt.x);
            float baseSpill = trackContourPhase.z * mix(0.42, 1.0, frontBias);
            float waveMask = trackContourPhase.w * smoothstep(-0.06, 0.22, dist);
            float spaSide = clamp(max(baseSpill, mix(baseSpill, 1.0, waveMask)), 0.0, 1.0);
            if (spaSide > 0.001) {
              vec3 nV = normalize(geometryNormal);
              vec3 vV = normalize(geometryViewDir);
              vec3 sunV = normalize(mat3(viewMatrix) * uPortalSunDir);
              vec3 rimV = normalize(mat3(viewMatrix) * uPortalRimDir);
              vec3 upV = normalize(mat3(viewMatrix) * vec3(0.0, 1.0, 0.0));
              vec3 diffCol = diffuseColor.rgb * (1.0 - metalnessFactor);
              vec3 specF0 = mix(vec3(0.04), diffuseColor.rgb, metalnessFactor);
              // Exact sunset-sky.js linear radiances: sunLight 0xffba6e*3.1, rimLight 0x5e78b5*0.32, hemiLight 0.62
              vec3 spaDir = evalPortalGGXDirect(nV, vV, sunV, vec3(3.1000, 1.5222, 0.4834), diffCol, specF0, roughnessFactor);
              spaDir += evalPortalGGXDirect(nV, vV, rimV, vec3(0.0358, 0.0601, 0.1479), diffCol, specF0, roughnessFactor);
              float hemiW = 0.5 * dot(nV, upV) + 0.5;
              vec3 hemiIrr = mix(vec3(0.0090, 0.0120, 0.0229), vec3(0.2061, 0.2692, 0.4437), hemiW);
              spaDir += diffCol * hemiIrr * 0.31830989;
              vec3 bayDirect = reflectedLight.directDiffuse + reflectedLight.directSpecular;
              outgoingLight = outgoingLight - bayDirect * spaSide + spaDir * spaSide;
              if (uPortalEnvBridge > 0.001) {
                outgoingLight += evalPortalIblBridge(nV, vV, sunV, upV, specF0, roughnessFactor) * uPortalEnvBridge;
              }
            }
            // 2. Razor-thin 3.0 cm warm sunset-gold 3D contour band (ZERO cyan+gold lavender!)
            if (trackContourPhase.x > 0.001) {
              float ad = abs(dist);
              if (ad < 0.046) {
                float aa = clamp(0.75 * fwidth(dist), 0.002, 0.010);
                float band = 1.0 - smoothstep(0.030 - aa, 0.030 + aa, ad);
                float core = 1.0 - smoothstep(0.012 - aa, 0.012 + aa, ad);
                vec3 face = cross(dFdx(trackContourAt), dFdy(trackContourAt));
                face *= inversesqrt(max(dot(face, face), 1e-10));
                float incidence = abs(dot(face, vec3(0.63, -0.56, 0.53)));
                float ripple = 0.86 + 0.14 * sin(trackContourAt.y * 8.4 - trackContourAt.z * 5.7 - trackContourPhase.y * 14.0);
                vec3 cAmber = vec3(1.55, 0.78, 0.22);
                vec3 cHot = vec3(2.65, 1.85, 0.82);
                vec3 tint = mix(cAmber, cHot, core * 0.75);
                outgoingLight += trackContourPhase.x * tint * band * ripple * mix(0.65, 1.0, incidence);
              }
            }
          }
          #include <opaque_fragment>`),e.fragmentShader=n},n.customProgramCacheKey=()=>`${i}:track-car-contour-v6`,v.set(t,n)}return v.get(t)}function T(){t.traverse(e=>{if(!e.isMesh||!e.material||y.has(e))return;let t=e.material,n=Array.isArray(t)?t.map(w):w(t),r=Array.isArray(t)?n.some((e,n)=>e!==t[n]):n!==t;y.add(e),r&&(b.push([e,t,n]),x&&(e.material=n))})}T();function E(e,t,n,r,a,o=0,f=0,_=0,y=0,S=null,w=null,E=null){if(!e||r<=.001&&o<=.001&&f<=.001&&y<=.001)D();else{T();for(let[e,t]of v)C(t,e,y,_,S);if(!x){for(let[e,,t]of b)e.material=t;x=!0}s.copy(t),c.copy(n).normalize(),l.set(-c.z,0,c.x),l.lengthSq()<1e-4?l.set(1,0,0):l.normalize(),u.crossVectors(l,c).normalize(),d.set(r,a,o,f),p.value=i(_),m.value=S?Math.sin(i(y)*Math.PI):0,w&&h.value.copy(w).normalize(),E&&g.value.copy(E).normalize()}}function D(){if(x){for(let[e,t]of b)e.material=t;x=!1,d.set(0,0,0,0),p.value=0,m.value=0}}function O(){return T(),Array.from(v.values())}function k(){T();let e=[];for(let[t,,n]of b)if(t){if(Array.isArray(n))for(let r of n)r&&e.push({part:t,mat:r});else n&&e.push({part:t,mat:n})}return e}function A(){o(!1),D();for(let e of v.values())e.dispose();v.clear(),y.clear(),b.length=0}return{sync:T,update:E,release:D,setCarRenderOrderBoost:o,getWrappedMaterials:O,getWarmEntries:k,dispose:A}}function m(n=e,s=null,f={}){let m=n||e,h=!!s?.isWebGPURenderer,g=new m.Group;g.name=`Track · live volumetric portal`,g.visible=!1;let _=h||!!(s?.extensions?.has?.(`EXT_color_buffer_float`)||s?.extensions?.has?.(`EXT_color_buffer_half_float`)),v=1,y=1;if(h){let e=s?.backend?.device?.limits?.maxTextureDimension2D??4096,t=Math.min(1920,e),n=s?.domElement,r=n?.width>1?n.width:1280,i=n?.height>1?n.height:720,a=Math.min(1,t/Math.max(r,i));v=Math.max(2,Math.round(r*a)),y=Math.max(2,Math.round(i*a))}let b=new(h&&m.RenderTarget?m.RenderTarget:m.WebGLRenderTarget)(v,y,{type:_?m.HalfFloatType:m.UnsignedByteType,samples:0,depthBuffer:!0,stencilBuffer:!1,minFilter:m.LinearFilter,magFilter:m.LinearFilter});b.texture.name=`Track · live Spa pit lane portal`,b.texture.colorSpace=_?m.LinearSRGBColorSpace:m.SRGBColorSpace;let x=f.eyeThermal??s?.webgpuEye??null,S=!!(h&&x&&typeof x.applyEyeExposure==`function`&&x.uDisplayExposure),C=new m.Scene,w=new m.PerspectiveCamera(64,16/9,.045,4500);h&&m.WebGPUCoordinateSystem!==void 0&&(w.coordinateSystem=m.WebGPUCoordinateSystem,w.updateProjectionMatrix());let T=h&&!!(m.MeshBasicNodeMaterial&&(f.tsl||m.TSL)),E=new m.SphereGeometry(1,44,28),D,O=null,k=null,A=null,ee=Promise.resolve();if(!h)A={uPortalTex:{value:b.texture},uPortalBlend:{value:0},uFoldProgress:{value:0},uFoldTime:{value:0},uExposureComp:{value:1},uEngulf:{value:0},uPortalCenter:{value:new m.Vector3(0,1.15,2.02)},uBayFwd:{value:new m.Vector3(0,0,1)},uBayRight:{value:new m.Vector3(-1,0,0)},uBayUp:{value:new m.Vector3(0,1,0)},uPortalSize:{value:new m.Vector2(2.35,1.85)},uPortalSunDir:{value:new m.Vector3(.7,.22,.68).normalize()}},D=new m.ShaderMaterial({name:`Track · live Spa portal aperture`,uniforms:A,vertexShader:o,fragmentShader:_?c:l,side:m.BackSide,depthWrite:!0,depthTest:!0,depthFunc:m.AlwaysDepth,fog:!1,toneMapped:!_}),O=new m.ShaderMaterial({name:`Track · live Spa portal transparent-bleed cover`,uniforms:A,vertexShader:o,fragmentShader:_?c:l,side:m.BackSide,transparent:!0,blending:m.NoBlending,depthWrite:!1,depthTest:!0,depthFunc:m.LessEqualDepth,fog:!1,toneMapped:!_});else if(T){let e=u(m,f.tsl||m.TSL,b.texture,x);D=e.portalMat,O=e.portalCoverMat,A=e.portalUniforms}else D=new m.MeshBasicMaterial({name:`Track · live Spa portal aperture (WebGPU fallback)`,map:b.texture,side:m.BackSide,depthWrite:!0,depthTest:!0,depthFunc:m.AlwaysDepth,fog:!1,toneMapped:!1});let j=new m.Mesh(E,D);j.name=`Track · live portal window`,j.renderOrder=10,j.frustumCulled=!1;let M=new m.Vector3;h||(j.onBeforeRender=(e,t,n)=>{n&&(n.getWorldPosition(M),j.position.copy(M),j.quaternion.identity(),j.scale.setScalar(3.2),j.updateMatrixWorld(),j.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,j.matrixWorld))}),O&&(k=new m.Mesh(E,O),k.name=`Track · live portal transparent-bleed cover`,k.renderOrder=80,k.frustumCulled=!1,h||(k.onBeforeRender=(e,t,n)=>{n&&(n.getWorldPosition(M),k.position.copy(M),k.quaternion.identity(),k.scale.setScalar(3.16),k.updateMatrixWorld(),k.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,k.matrixWorld))}),g.add(k)),g.add(j);let N=f.spillLight??null,P=!N,F=N??new m.SpotLight(0xff9c38,0,13,.78,.92,1.45);P?(F.name=`Track · portal sunset spill light`,F.castShadow=!1,F.visible=!1,g.add(F),g.add(F.target)):F.intensity=0;let I=new m.Group;I.name=`Track · portal volumetric godrays`,I.visible=!1;let te=[],ne=[],L=null,R=null,re=(e,t)=>{if(h&&e?.MeshBasicNodeMaterial&&t?.uv&&t?.normalView&&t?.positionViewDirection&&t?.positionView){let{Fn:n,float:r,vec3:i,abs:a,dot:o,pow:s,sin:c,smoothstep:l,mix:u,uv:d,normalView:f,positionView:p,positionViewDirection:m,uniform:h}=t,g=h(0),_=h(0),v=new e.MeshBasicNodeMaterial({name:`Track · portal volumetric godrays (TSL)`,transparent:!0,blending:e.AdditiveBlending,depthWrite:!1,depthTest:!0,side:e.FrontSide,fog:!1,toneMapped:!0}),y=d(),b=r(1).sub(y.y).toVar(),x=l(0,.14,b),S=r(1).sub(l(.84,1,b)),C=s(t.max(r(1).sub(b).clamp(0,1),r(1e-4)),r(2.5)).mul(S),w=a(o(f,m)).clamp(0,1).toVar(),T=s(t.max(w,r(1e-4)),r(3.6)).mul(l(0,.04,w)),E=l(r(.9),r(2.8),p.length()),D=r(.72).add(c(y.x.mul(31.4159).add(_.mul(.55))).mul(.16)).add(c(y.x.mul(62.8318).sub(_.mul(.38))).mul(.12)),O=r(.88).add(c(b.mul(16).sub(_.mul(1.4)).add(y.x.mul(18))).mul(.12)),k=u(i(1,.42,.08),i(1,.64,.22),r(1).sub(b));return v.colorNode=n(()=>k.mul(D).mul(O))(),v.opacityNode=n(()=>x.mul(C).mul(T).mul(E).mul(g))(),{mat:v,uniforms:{uGodrayOpacity:g,uGodrayTime:_}}}let n={value:0},r={value:0};return{mat:new m.ShaderMaterial({name:`Track · portal volumetric godrays (GLSL)`,transparent:!0,blending:m.AdditiveBlending,depthWrite:!1,depthTest:!0,side:m.FrontSide,fog:!1,toneMapped:!0,uniforms:{uGodrayOpacity:n,uGodrayTime:r},vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        varying float vCamDist;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNormalV = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          vCamDist = length(mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float uGodrayOpacity;
        uniform float uGodrayTime;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        varying float vCamDist;
        void main() {
          float along = 1.0 - vUv.y;
          float mouthFade = smoothstep(0.0, 0.14, along);
          float tailZero = 1.0 - smoothstep(0.84, 1.0, along);
          float distFade = pow(clamp(1.0 - along, 0.0, 1.0), 2.5) * tailZero;
          float ndv = clamp(abs(dot(normalize(vNormalV), normalize(vViewDir))), 0.0, 1.0);
          float edgeFade = pow(ndv, 3.6);
          float nearFade = smoothstep(0.9, 2.8, vCamDist);
          float ribs = 0.72 + 0.16 * sin(vUv.x * 31.4159 + uGodrayTime * 0.55) + 0.12 * sin(vUv.x * 62.8318 - uGodrayTime * 0.38);
          float dust = 0.88 + 0.12 * sin(along * 16.0 - uGodrayTime * 1.4 + vUv.x * 18.0);
          vec3 col = mix(vec3(1.0, 0.42, 0.08), vec3(1.0, 0.64, 0.22), 1.0 - along) * ribs * dust;
          float a = mouthFade * distFade * edgeFade * nearFade * uGodrayOpacity;
          gl_FragColor = vec4(col, a);
        }
      `}),uniforms:{uGodrayOpacity:n,uGodrayTime:r}}};{let e=re(m,T?f.tsl||m.TSL:null);L=e.mat,R=e.uniforms;let t=[{rTop:.68,rBot:1.38,len:3.4,ox:0,oy:.08},{rTop:.96,rBot:1.58,len:3,ox:0,oy:.04}];for(let e=0;e<t.length;e++){let n=t[e],r=new m.CylinderGeometry(n.rTop,n.rBot,n.len,28,1,!0);r.translate(0,-n.len*.5,0),r.rotateX(Math.PI*.5),ne.push(r);let i=new m.Mesh(r,L);i.name=`Track · portal godray cone ${e}`,i.position.set(n.ox,n.oy,0),i.renderOrder=25,i.frustumCulled=!1,I.add(i),te.push(i)}g.add(I)}let z=!1;h&&!T&&(ee=r(()=>import(`./three.webgpu-Dj5JXTUR.js`).then(e=>{if(z||!e?.MeshBasicNodeMaterial||!e?.TSL)return;let t=D,n=u(e,e.TSL,b.texture,x);if(D=n.portalMat,O=n.portalCoverMat,A=n.portalUniforms,j.material=D,t?.dispose?.(),k=new m.Mesh(E,O),k.name=`Track · live portal transparent-bleed cover`,k.renderOrder=80,k.frustumCulled=!1,k.visible=j.visible,g.add(k),L&&!L.isNodeMaterial){let t=L,n=re(e,e.TSL);L=n.mat,R=n.uniforms;for(let e of te)e.material=L;t?.dispose?.()}}),__vite__mapDeps([0,1,2]),import.meta.url).catch(()=>{}));let B=null,ie=null,V=!1,ae=!1,oe=!1,H=0,se=!1,ce=new m.Vector3,U=new m.Quaternion,W=new m.Vector3,G=new m.Vector3,K=new m.Vector3,le=new m.Matrix4,ue=new m.Matrix4,de=new m.Matrix4,fe=new m.Vector3,pe=new m.Vector3,me=new m.Vector3,he=new m.Vector3,ge=new m.Quaternion,_e=new m.Vector3,ve=new m.Vector4,ye=new m.Vector4,be=new m.Color,q=new m.Vector3(...d).normalize(),xe=new m.Vector3,J=new m.Vector3,Se=new m.Vector3,Ce=new m.Quaternion,we=new m.Quaternion,Te=new m.Quaternion,Ee=new m.Matrix4,De=!1,Oe=null,Y=new m.Vector3,X=new m.Quaternion,ke=new m.Vector3,Z=new m.Vector3,Ae=new m.Vector3,Q=new m.Vector3,je=0;function Me(e){e&&ie!==e&&(B?.dispose(),B=p(m,e,h),ie=e)}function $(){B?.setCarRenderOrderBoost?.(!1),B?.release()}async function Ne(){return await ee,se=!0,!0}function Pe(e,t={}){if(!s||!e||!t.trackRoot||!V&&!t.forceWarm)return!1;let n=()=>Fe(e,t),r=s.drawingPipeline;return h&&typeof r?.withForeignProjection==`function`?r.withForeignProjection(C,n):n()}function Fe(e,t={}){let{bayCarMatrix:n,spaSpawnMatrix:r,trackRoot:i,sunsetEnv:a=null,sunsetFog:o=null,opponentGroup:c=null,sunsetSky:l=null,spaCarPos:u=null,near:d=null,far:f=null,mirrorTarget:p=null,mirrorCamera:g=null,mirrorTiles:v=null,mirrorChassisMatrix:y=null,time:x=0}=t;a&&(Oe=a),r&&(Ee.copy(r),De=!0),l?.sunDirection&&(Array.isArray(l.sunDirection)?q.fromArray(l.sunDirection):l.sunDirection.isVector3&&q.copy(l.sunDirection),q.lengthSq()>1e-6&&q.normalize());let S=s.domElement;if(!S||!S.width||!S.height)return!1;if(!h){let e=s.capabilities?.maxTextureSize??4096,t=Math.min(1,Math.min(2560,e)/Math.max(S.width,S.height)),n=Math.max(2,Math.round(S.width*t)),r=Math.max(2,Math.round(S.height*t));oe||b.width===n&&b.height===r||b.setSize(n,r)}if(e.updateMatrixWorld(!0),n&&r?(le.copy(n).invert(),ue.multiplyMatrices(r,le),w.matrixWorld.multiplyMatrices(ue,e.matrixWorld),w.matrixWorld.decompose(w.position,w.quaternion,w.scale)):(w.position.copy(e.position),w.quaternion.copy(e.quaternion)),w.fov=e.fov,w.aspect=e.aspect,w.near=Number.isFinite(d)?d:e.near,w.far=Number.isFinite(f)?f:4500,h){w.coordinateSystem=e.coordinateSystem;let t=!!(e._reversedDepth??s.reversedDepthBuffer);w._reversedDepth!==t&&(w._reversedDepth=t)}w.updateProjectionMatrix(),w.updateMatrixWorld(!0);let T=i.parent,E=i.visible,D=c?.parent??null,O=c?.visible??!1,k=s.getRenderTarget?.()??null,A=s.getActiveCubeFace?.()??0,ee=s.getActiveMipmapLevel?.()??0,j=h?s.getMRT?.()??null:null,M=s.toneMapping,N=s.outputColorSpace,P=s.autoClear,F=s.shadowMap.autoUpdate,I=s.getClearAlpha?.()??1;s.getClearColor?.(be);try{if(C.environment=a,C.environmentIntensity=1,C.fog=o,C.add(i),i.visible=!0,c&&(C.add(c),c.visible=!0),l?.update(0,x,u??w.position),h&&s.setMRT?.(null),s.toneMapping=_?m.NoToneMapping:M,_&&h&&m.ColorManagement?.workingColorSpace&&(s.outputColorSpace=m.ColorManagement.workingColorSpace),s.autoClear=!oe,s.shadowMap.autoUpdate=!0,s.setRenderTarget(b),s.setClearColor(1709346,1),oe?s.clear(!1,!0,!1):s.clear(),s.render(C,w),p&&g){let t=p.width||1024,i=p.height||256,a=!1;h||(s.getViewport?.(ve),s.getScissor?.(ye),a=!!s.getScissorTest?.());try{if(s.shadowMap.autoUpdate=!1,s.autoClear=!1,C.background=null,C.backgroundNode=null,p.viewport.set(0,0,t,i),p.scissor.set(0,0,t,i),p.scissorTest=!1,s.setRenderTarget(p),h||(s.setViewport(0,0,t,i),s.setScissor(0,0,t,i),s.setScissorTest(!1)),s.setClearColor(1184534,1),s.clear(!0,!0,!1),Array.isArray(v)&&v.length>0&&y){n&&r?de.multiplyMatrices(ue,y):de.copy(y),me.set(0,1,0).transformDirection(de).normalize();for(let t=0;t<v.length;t++){let n=v[t];fe.set(n.eye[0],n.eye[1],n.eye[2]).applyMatrix4(de),pe.set(n.look[0],n.look[1],n.look[2]).applyMatrix4(de);let r=h?!!(e._reversedDepth??s.reversedDepthBuffer):!1;(Math.abs(g.fov-n.fov)>1e-4||Math.abs(g.aspect-n.aspect)>1e-4||Math.abs(g.near-n.near)>1e-4||h&&(g._reversedDepth!==r||g.coordinateSystem!==e.coordinateSystem))&&(g.fov=n.fov,g.aspect=n.aspect,g.near=n.near,h&&(g.coordinateSystem=e.coordinateSystem,g._reversedDepth=r),g.updateProjectionMatrix()),g.position.copy(fe),g.up.copy(me),g.lookAt(pe),g.updateMatrixWorld(!0),p.viewport.set(n.x,n.y,n.w,n.h),p.scissor.set(n.x,n.y,n.w,n.h),p.scissorTest=!0,h||(s.setViewport(n.x,n.y,n.w,n.h),s.setScissor(n.x,n.y,n.w,n.h),s.setScissorTest(!0)),s.render(C,g)}}else if(n&&r){g.updateMatrixWorld(!0),he.copy(g.position),ge.copy(g.quaternion),_e.copy(g.scale);let t=h?!!(e._reversedDepth??s.reversedDepthBuffer):!1;h&&(g._reversedDepth!==t||g.coordinateSystem!==e.coordinateSystem)&&(g.coordinateSystem=e.coordinateSystem,g._reversedDepth=t,g.updateProjectionMatrix()),g.matrixWorld.multiplyMatrices(ue,g.matrixWorld),g.matrixWorld.decompose(g.position,g.quaternion,g.scale),g.updateMatrixWorld(!0),s.render(C,g),g.position.copy(he),g.quaternion.copy(ge),g.scale.copy(_e),g.updateMatrixWorld(!0)}else{let t=h?!!(e._reversedDepth??s.reversedDepthBuffer):!1;h&&(g._reversedDepth!==t||g.coordinateSystem!==e.coordinateSystem)&&(g.coordinateSystem=e.coordinateSystem,g._reversedDepth=t,g.updateProjectionMatrix()),s.render(C,g)}}finally{p.viewport.set(0,0,t,i),p.scissor.set(0,0,t,i),p.scissorTest=!1,h||(s.setViewport(ve),s.setScissor(ye),s.setScissorTest(a))}}return oe=!0,H+=1,!0}catch(e){return console.warn(`Portal live view render fallback:`,e),!1}finally{T?T.add(i):C.remove(i),i.visible=E,c&&(D?D.add(c):C.remove(c),c.visible=O),h&&s.setMRT?.(j),s.setRenderTarget(k,A,ee),s.setClearColor(be,I),s.toneMapping=M,s.outputColorSpace=N,s.autoClear=P,s.shadowMap.autoUpdate=F}}function Ie(e){V=!!e,g.visible=V,V||(j.visible=!1,k&&(k.visible=!1),F.intensity=0,P&&(F.visible=!1),I.visible=!1,R?.uGodrayOpacity&&(R.uGodrayOpacity.value=0),$())}function Le(){return V}function Re(){ae=!1,oe=!1,H=0,je=0,V=!1,g.visible=!1,F.intensity=0,P&&(F.visible=!1),I.visible=!1,R?.uGodrayOpacity&&(R.uGodrayOpacity.value=0),R?.uGodrayTime&&(R.uGodrayTime.value=0),$(),j.visible=!1,k&&(k.visible=!1),A&&(A.uFoldProgress.value=0,A.uFoldTime.value=0,A.uPortalBlend.value=0,A.uEngulf.value=0,A.uExposureComp.value=1,A.uPortalSize.value.set(2.35,1.85))}function ze(e=0,n=.016,r=0,o=null,s=null){let c=i(e);s&&(s.sunsetEnv&&(Oe=s.sunsetEnv),s.spaSpawnMatrix&&(Ee.copy(s.spaSpawnMatrix),De=!0),s.spaSunDir&&(Array.isArray(s.spaSunDir)?q.fromArray(s.spaSunDir):s.spaSunDir.isVector3&&q.copy(s.spaSunDir),q.lengthSq()>1e-6&&q.normalize()));let l=s?.revealAllowed!==!1;if(je=oe&&l?Math.min(1,je+Math.max(.016,n||.016)/.55):l?0:Math.max(0,je-Math.max(.016,n||.016)/.35),o?.isObject3D&&!ie&&Me(o),s?.driveMode){let e=i(s.openAmount??c),n=Number.isFinite(s.zPortal)?s.zPortal:2.02,l=Number.isFinite(s.eyeCrossDist)?s.eyeCrossDist:2.36,u=Math.max(0,Number(s.driveDist)||0),d=i(u/Math.max(.5,l));if(e<=5e-4&&d<=5e-4)return V=!1,g.visible=!1,j.visible=!1,k&&(k.visible=!1),F.intensity=0,P&&(F.visible=!1),I.visible=!1,R&&(R.uGodrayOpacity.value=0),$(),{swapReady:!1,veilStrength:0,lightIntensity:0,fovPulse:0,contourProgress:0};if(d>=.995)return ae=!0,V=!1,g.visible=!1,j.visible=!1,k&&(k.visible=!1),F.intensity=0,P&&(F.visible=!1),I.visible=!1,R&&(R.uGodrayOpacity.value=0),$(),{swapReady:!0,veilStrength:0,lightIntensity:0,fovPulse:0,contourProgress:1};V=!0,g.visible=!0,B?.setCarRenderOrderBoost?.(!0),s.bayCarMatrix?s.bayCarMatrix.decompose(Y,X,ke):o?.isObject3D?(o.getWorldPosition(Y),o.getWorldQuaternion(X)):(Y.copy(ce),X.copy(U)),Z.set(0,0,1).applyQuaternion(X).normalize(),Q.set(0,1,0).applyQuaternion(X).normalize(),Ae.crossVectors(Z,Q).normalize(),xe.set(-q.x*.85,.52,-q.z*.85).normalize(),De?(Ce.setFromRotationMatrix(Ee).invert(),we.copy(X),Te.copy(we).multiply(Ce),J.copy(q).applyQuaternion(Te).normalize(),Se.copy(xe).applyQuaternion(Te).normalize()):(J.copy(Z).multiplyScalar(.7).addScaledVector(Q,.24).normalize(),Se.copy(Z).multiplyScalar(-.65).addScaledVector(Q,.52).normalize());let f=t(a(0,1,e))*.62,p=a(0,.85,d),h=f+(.992-f)*p,_=a(.8,.985,d),v=e>.003;j.visible=v,k&&(k.visible=v);let y=e*(1-a(.58,.96,d)),b=v&&y>.004;if(P&&(F.visible=b),b?(F.position.copy(Y).addScaledVector(Z,n-.14).addScaledVector(Q,1.48),F.target.position.copy(Y).addScaledVector(Z,-1.65).addScaledVector(Q,.62),F.target.updateMatrixWorld(!0),F.intensity=y*26):F.intensity=0,I.visible=b,b){I.position.copy(Y).addScaledVector(Z,n-.06).addScaledVector(Q,1.16),I.quaternion.copy(X);let t=.55+.45*e;I.scale.set(t,t,.72+.28*e),R&&(R.uGodrayOpacity.value=y*.058,R.uGodrayTime.value=r)}else R&&(R.uGodrayOpacity.value=0);if(v){if(A){let t=n-a(.78,.99,d)*.22;A.uPortalCenter.value.copy(Y).addScaledVector(Z,t).addScaledVector(Q,1.12),A.uBayFwd.value.copy(Z),A.uBayRight.value.copy(Ae),A.uBayUp.value.copy(Q),A.uPortalSize.value.set(2.35+6.4*p,1.88+4.8*p),A.uPortalSunDir.value.copy(J),A.uPortalBlend.value=je,A.uFoldProgress.value=Math.min(.992,h),A.uFoldTime.value=r,A.uEngulf.value=_;let i=.54+.12*e;A.uExposureComp.value=S?1:i+(1-i)*a(.05,.8,d)}else{let e=.08+h*1.15,t=Math.max(n,1.92+u);D.depthTest=!0,D.depthFunc=u<.22?m.LessEqualDepth:m.AlwaysDepth,j.position.copy(Y).addScaledVector(Z,t).addScaledVector(Q,1.12),j.quaternion.copy(X),j.scale.set(4.4*e,2.9*e,1)}}let x=a(.04,1,e)*.42+a(0,.95,d)*.63,C=a(.04,.16,d),w=a(.1,1,e)*.16+a(0,.92,d)*.84,T=d<=.001?a(.1,1,e)*.18:d<.28?.18+a(0,.28,d)*.32:.5+a(.28,.92,d)*.5,E=a(.08,.18,d)*(1-a(.84,.96,d)),O=e>.02||d>.002;return K.copy(Y).addScaledVector(Z,n).addScaledVector(Q,.72),B?.update(O,K,Z,E,r,x,C,w,T,Oe,J,Se),{swapReady:!1,veilStrength:0,lightIntensity:0,fovPulse:0,contourProgress:d}}if(c<=5e-4||c>=.9995)return V=!1,g.visible=!1,j.visible=!1,k&&(k.visible=!1),F.intensity=0,P&&(F.visible=!1),I.visible=!1,R&&(R.uGodrayOpacity.value=0),$(),{swapReady:c>=.88,veilStrength:0,lightIntensity:0,fovPulse:0,contourProgress:c};V=!0,g.visible=!0,B?.setCarRenderOrderBoost?.(!0),o&&(o.isObject3D?(o.getWorldPosition(ce),o.getWorldQuaternion(U)):(o.position?.isVector3?ce.copy(o.position):Array.isArray(o.position)&&ce.fromArray(o.position),o.quaternion?.isQuaternion&&U.copy(o.quaternion))),W.set(0,0,1).applyQuaternion(U).normalize(),G.set(0,1,0).applyQuaternion(U).normalize();let u=.88;c>=u&&(ae=!0);let d=a(.04,u,c),f=t(d),p=c<.895&&d>.002;if(j.visible=p,k&&(k.visible=p),p){if(A)Ae.crossVectors(W,G).normalize(),A.uPortalCenter.value.copy(ce).addScaledVector(W,2.02).addScaledVector(G,1.12),A.uBayFwd.value.copy(W),A.uBayRight.value.copy(Ae),A.uBayUp.value.copy(G),A.uPortalSize.value.set(2.35+4.4*f,1.88+3.4*f),A.uPortalBlend.value=je,A.uFoldProgress.value=Math.min(.992,f),A.uFoldTime.value=r,A.uEngulf.value=a(.76,u,c),A.uExposureComp.value=S?1:.58+.42*a(.1,.8,c);else{let e=.08+f*1.05;j.position.copy(ce).addScaledVector(W,1.92).addScaledVector(G,1.12),j.quaternion.copy(U),j.scale.set(4.2*e,2.8*e,1)}}let h=c>=.04&&c<u?a(.04,.72,c)*.55:0,_=c<.34?0:a(.34,.85,c),v=c>=.34&&c<u?a(.34,.42,c):0,y=c>=.08&&c<u?a(.08,.85,c):0,b=c>=.06&&c<u?c<.34?a(.06,.34,c)*.5:.5+a(.34,.86,c)*.5:0,x=c>=.04&&c<u&&(h>.002||v>.002||b>.002),C=c<.34?1.85:1.85-2.5*_,w=c>=.34&&c<u?a(.34,.42,c)*(1-a(.76,.87,c)):0;return xe.set(-q.x*.85,.52,-q.z*.85).normalize(),De?(Ce.setFromRotationMatrix(Ee).invert(),s?.bayCarMatrix?we.setFromRotationMatrix(s.bayCarMatrix):we.copy(U),Te.copy(we).multiply(Ce),J.copy(q).applyQuaternion(Te).normalize(),Se.copy(xe).applyQuaternion(Te).normalize()):(J.copy(W).multiplyScalar(.7).addScaledVector(G,.24).normalize(),Se.copy(W).multiplyScalar(-.65).addScaledVector(G,.52).normalize()),K.copy(ce).addScaledVector(W,C).addScaledVector(G,.72),B?.update(x,K,W,w,r,h,v,y,b,Oe,J,Se),{swapReady:ae||c>=u,veilStrength:0,lightIntensity:0,fovPulse:Math.sin(Math.PI*c)*2.4,contourProgress:_}}function Be(){z=!0,$(),B?.dispose(),B=null,ie=null,g.removeFromParent(),b.dispose(),E.dispose(),D.dispose(),O?.dispose(),L?.dispose?.();for(let e of ne)e.dispose();F.intensity=0,P&&F.dispose?.()}async function Ve(e,t=null){if(await ee,h||!s||!e||typeof s.compileAsync!=`function`)return;let n=()=>typeof requestAnimationFrame==`function`?new Promise(e=>{let t=!1,n=()=>{t||(t=!0,e())},r=setTimeout(n,34);requestAnimationFrame(()=>{clearTimeout(r),n()})}):new Promise(e=>setTimeout(e,0)),r=g.visible,i=j.visible,a=k?.visible??!1,o=s.toneMapping,c=s.getRenderTarget?.()??null,l=s.getActiveCubeFace?.()??0,u=s.getActiveMipmapLevel?.()??0,d=!h,f=d&&_?new m.WebGLRenderTarget(1,1,{type:m.HalfFloatType,depthBuffer:!0,stencilBuffer:!1}):null,p=t??new m.Scene;try{g.visible=!0,j.visible=!0,k&&(k.visible=!0),d&&(f&&s.setRenderTarget(f),s.toneMapping=m.NoToneMapping);try{await s.compileAsync(g,e,t??void 0)}catch{}finally{d&&(s.toneMapping=o,f&&s.setRenderTarget(c,l,u))}await n();let r=new Set,i=B?.getWarmEntries?.()??[],a=[],h=[];try{for(let{part:g,mat:_}of i){if(!g||!_||!g.geometry)continue;let i=!!(g.isSkinnedMesh&&g.skeleton),v=i?g.skeleton.bones?.length??0:0,y=!!(_.vertexColors&&g.geometry.attributes?.color),b=!!g.receiveShadow,x=`${_.type}|${_.customProgramCacheKey?.()??``}|${!!_.map}|${!!_.normalMap}|${!!_.roughnessMap}|${y}|${i?v:0}|${b}`;if(r.has(x))continue;r.add(x);let S;i?(S=new m.SkinnedMesh(g.geometry,_),S.skeleton=g.skeleton,g.bindMatrix&&S.bindMatrix.copy(g.bindMatrix),g.bindMatrixInverse&&S.bindMatrixInverse.copy(g.bindMatrixInverse)):S=new m.Mesh(g.geometry,_),S.position.set(0,-100,0),S.receiveShadow=b,S.castShadow=!1,S.frustumCulled=!1,p.add(S),h.push(S),d&&(f&&s.setRenderTarget(f),s.toneMapping=m.NoToneMapping);try{let n=s.compileAsync(S,e,t??void 0);n&&typeof n.then==`function`&&a.push(n.catch(()=>{}))}catch{}finally{d&&(s.toneMapping=o,f&&s.setRenderTarget(c,l,u))}await n()}a.length>0&&await Promise.all(a)}finally{for(let e of h)p.remove(e)}}finally{d&&(s.toneMapping=o,f&&s.setRenderTarget(c,l,u)),f?.dispose?.(),g.visible=r,j.visible=i,k&&(k.visible=a)}}return{root:g,setActive:Ie,isActive:Le,attachCar:Me,releaseCarContour:$,prewarmPortalScene:Ne,renderPortalView:Pe,warm:Ve,update:ze,reset:Re,dispose:Be,get isPortalPrewarmed(){return se},get portalRenderedFrames(){return H},get livePortalBlend(){return je}}}export{m as createPortalFX};