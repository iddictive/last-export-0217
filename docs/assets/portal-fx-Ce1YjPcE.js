const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./three.webgpu-Dj5JXTUR.js","./three.core-D5Xlt4vV.js","./three.nodes-CbP4gUyJ.js"])))=>i.map(i=>d[i]);
import{r as e}from"./three.module-CQyRjulh.js";import{A as t,j as n}from"./main-IrIwyg2I.js";import{t as r}from"./index-Dtp1E60M.js";function i(e){return e<0?0:e>1?1:e}function a(e,t,n){let r=i((n-e)/(t-e));return r*r*(3-2*r)}function o(e,t,n){return e+(t-e)*n}function s(e=null,t=null){let n=t||{spillR:1,spillG:.612,spillB:.22,spillIntensity:20,godrayR:1,godrayG:.52,godrayB:.14,godrayOpacityMax:.052,rimR:1.15,rimG:.58,rimB:.18},r=e?.weatherState??null,s=e?.atmosphere??r?.atmosphere??null,c=String(e?.timeOfDay??r?.timeOfDay??``).toLowerCase(),l=!!(s||r||c),u=i(Number(s?.cloudCover??r?.cloudCover??(l?.2:.12))),d=i(Number(r?.snowCoverage??0)),f=Number.isFinite(s?.daylightMix)?i(s.daylightMix):c===`night`?0:c===`day`?1:.65,p=Number.isFinite(s?.solarElevation)?s.solarElevation:c===`night`?-.35:c===`day`?.56:.18,m=i(1-f/.18),h=(1-m)*(1-a(.22,.44,p)),g=(1-m)*(1-h),_=a(.42,.88,u),v=o(.498,.553,d),y=o(.635,.69,d),b=o(.8,.847,d),x=o(.863,.722,_),S=o(.91,.776,_),C=o(.973,.847,_),w=o(1,.784,_*.65),T=o(.612,.604,_*.65),E=o(.22,.447,_*.65);n.spillR=v*m+x*g+w*h,n.spillG=y*m+S*g+T*h,n.spillB=b*m+C*g+E*h;let D=7.5+d*2,O=18-_*4,k=21-_*4.5;n.spillIntensity=D*m+O*g+k*h;let A=o(.76,.62,_),j=o(.86,.7,_),M=o(1,.8,_),N=o(1,.72,_*.65),P=o(.52,.56,_*.65),ee=o(.14,.42,_*.65);n.godrayR=.45*m+A*g+N*h,n.godrayG=.62*m+j*g+P*h,n.godrayB=.88*m+M*g+ee*h;let F=o(.032,.012,_),I=o(.052,.016,_);n.godrayOpacityMax=.008*m+F*g+I*h;let L=o(.78,.62,_),te=o(.86,.7,_),ne=o(.96,.8,_),R=o(1.15,.76,_*.65),z=o(.58,.56,_*.65),re=o(.18,.42,_*.65);return n.rimR=.42*m+L*g+R*h,n.rimG=.58*m+te*g+z*h,n.rimB=.82*m+ne*g+re*h,n}var c=`
  varying vec3 vWorldPos;
  varying vec4 vProj;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = vProj = projectionMatrix * viewMatrix * worldPos;
  }
`,l=`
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
  uniform vec3 uPortalRimColor; // Destination-matched aperture hairline rim tint (linear HDR)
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

    vec3 contourAmber = uPortalRimColor;
    vec3 contourCore = uPortalRimColor * 1.45 + vec3(0.22);
    vec3 edgeGlow = mix(contourAmber, contourCore, crispEdge * 0.72);

    col += edgeGlow * (crispEdge * 0.95 + tail * 0.18 * sweep) * envelope;

    gl_FragColor = vec4(col, 1.0);
`,u=`${l}\n  }\n`,d=`${l}\n    #include <tonemapping_fragment>\n    #include <colorspace_fragment>\n  }\n`;function f(e,t,n,r=null){let{Fn:i,If:a,Discard:o,float:s,vec2:c,vec3:l,vec4:u,clamp:d,mix:f,smoothstep:p,max:m,abs:h,sin:g,cos:_,exp:v,pow:y,dot:b,length:x,normalize:S,fwidth:C,positionLocal:w,cameraPosition:T,cameraViewMatrix:E,cameraProjectionMatrix:D,varyingProperty:O,texture:k,uniform:A}=t,j=!!(r&&typeof r.applyEyeExposure==`function`&&r.uDisplayExposure),M=A(0),N=A(0),P=A(0),ee=A(1),F=A(0),I=A(new e.Vector3(0,1.15,2.02)),L=A(new e.Vector3(0,0,1)),te=A(new e.Vector3(-1,0,0)),ne=A(new e.Vector3(0,1,0)),R=A(new e.Vector2(2.35,1.85)),z=A(new e.Vector3(.7,.22,.68).normalize()),re=A(new e.Vector3(1.15,.58,.18)),ie={uPortalBlend:M,uFoldProgress:N,uFoldTime:P,uExposureComp:ee,uEngulf:F,uPortalCenter:I,uBayFwd:L,uBayRight:te,uBayUp:ne,uPortalSize:R,uPortalSunDir:z,uPortalRimColor:re};function B(t,A){let ie=new e.MeshBasicNodeMaterial(A),B=O(`vec3`,`vTrackPortalWPos`),ae=O(`vec4`,`vTrackPortalProj`);return ie.vertexNode=i(()=>{let e=T.add(w.mul(s(t))).toVar();B.assign(e);let n=D.mul(E).mul(u(e,1)).toVar();return ae.assign(n),n})(),ie.colorNode=i(()=>{let e=S(B.sub(T)).toVar(),t=b(e,L).toVar(),i=m(t,s(.002)).toVar(),w=b(I.sub(T),L).div(i).toVar(),E=t.greaterThan(.002).and(w.greaterThan(.005)).toVar(),D=T.add(e.mul(m(w,s(.005)))).toVar().sub(I).toVar(),O=c(b(D,te),b(D,ne)).toVar().div(m(c(.1,.1),R)).add(c(.5,.5)).toVar(),A=c(.5,.48),ie=c(.5,.52),V=m(N,s(1e-4)).toVar(),oe=ie.x.mul(s(.021).add(s(1.57).mul(y(V,s(1.31))))),se=ie.y.mul(s(.046).add(s(1.61).mul(y(V,s(.78))))),H=O.sub(A).toVar(),ce=H.div(c(oe,se)).toVar(),U=g(O.y.mul(33).add(O.x.mul(16)).sub(P.mul(9))).mul(.048).add(g(O.x.mul(48).sub(O.y.mul(21)).add(P.mul(11))).mul(.029)),W=s(1).sub(x(ce)).add(U.mul(p(.01,.16,N))).toVar(),G=N.lessThanEqual(0).select(s(-8),N.greaterThanEqual(.995).select(s(8),W)).toVar(),K=E.select(G,s(-1.2)).toVar(),q=f(K,s(4),p(0,1,F)).toVar(),le=d(C(q).mul(.8),.004,.025).toVar(),ue=q.lessThan(0);a(ue,()=>{o()});let de=s(1).sub(p(0,.175,h(q))).mul(p(0,.035,N)).mul(s(1).sub(p(.71,1,N))).toVar(),fe=m(s(.07),x(H)),pe=H.div(fe).toVar(),me=pe.mul(.018).add(c(pe.y.negate(),pe.x).mul(g(P.mul(8.7).add(O.y.mul(16))).mul(.007))).mul(de).toVar(),he=ae.xy.div(m(s(1e-4),ae.w)).mul(.5).add(.5).toVar(),ge=d(he.add(me.mul(.14).mul(s(1).sub(F))),c(.001,.001),c(.999,.999)).toVar(),_e=c(ge.x,s(1).sub(ge.y)),ve=d(e.y,-.35,1).toVar(),ye=m(s(0),b(e,S(z))).toVar(),be=v(h(ve).negate().mul(6.5)).toVar(),J=l(.055,.042,.036),xe=l(.76,.34,.14),Se=l(.22,.14,.18),Ce=l(.03,.04,.11),we=f(f(xe,Se,p(0,.28,ve)),Ce,p(.18,.8,ve)),Te=f(xe.mul(.45),J,p(0,.22,ve.negate())),Ee=m(ye,s(1e-4)),De=l(1.15,.56,.18).mul(y(Ee,s(10)).mul(s(.28).add(be.mul(.55))).add(y(Ee,s(90)).mul(.75))),Oe=j?d(r.uDisplayExposure.mul(s(1.14/1.25)).div(m(r.applyEyeExposure(u(1,1,1,1)).r,s(.05))),s(.12),s(3)).toVar():s(1).toVar(),ke=ee.mul(Oe).toVar(),Y=p(0,1,M).toVar(),X=s(1).sub(Y).toVar(),Ae=x(H).toVar(),Z=s(.5).add(g(Ae.mul(22).sub(P.mul(3.8)).add(g(H.x.mul(9).add(P.mul(1.9))).mul(_(H.y.mul(9).sub(P.mul(1.6)))).mul(2.4))).mul(.5)).toVar(),je=v(Ae.negate().mul(2.8)).mul(s(.42).add(Z.mul(.32))).add(v(h(Ae.sub(.34)).negate().mul(7.5)).mul(Z).mul(.28)).toVar(),Q=l(1.18,.58,.16).mul(je).mul(X).mul(ke),Me=ve.greaterThanEqual(0).select(we,Te).add(De).mul(ke).add(Q).toVar(),Ne=k(n,_e).level(0).rgb.mul(ke).toVar(),$=f(Me,Ne,Y).toVar(),Pe=s(1).sub(p(s(.024).sub(le),s(.024).add(le),q)).toVar(),Fe=v(m(s(0),q).negate().mul(12.5)).toVar(),Ie=s(.82).add(g(O.y.mul(26).sub(O.x.mul(18)).sub(P.mul(13))).mul(.18)).toVar(),Le=p(0,.05,N).mul(s(1).sub(p(.86,.99,N))).mul(s(1).sub(F)).toVar(),Re=re,ze=re.mul(1.45).add(l(.22,.22,.22)),Be=f(Re,ze,Pe.mul(.72)).mul(d(Oe,s(.25),s(1.15)));return $.add(Be.mul(Pe.mul(.95).add(Fe.mul(.18).mul(Ie))).mul(Le))})(),ie}return{portalMat:B(3.2,{name:`Track · live Spa portal aperture (TSL)`,side:e.BackSide,depthWrite:!0,depthTest:!0,depthFunc:e.AlwaysDepth,fog:!1,toneMapped:!1}),portalCoverMat:B(3.16,{name:`Track · live Spa portal transparent-bleed cover (TSL)`,side:e.BackSide,transparent:!0,blending:e.NoBlending,depthWrite:!1,depthTest:!0,depthFunc:e.LessEqualDepth,fog:!1,toneMapped:!1}),portalUniforms:ie}}var p=[-.77982,.19496,-.59487],m=`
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
`;function h(e,t,n){if(!t)return{sync(){},update(){},release(){},setCarRenderOrderBoost(){},getWrappedMaterials(){return[]},getWarmEntries(){return[]},dispose(){}};let r=new Map,a=!1;function o(e){if(e)a=!0,t.traverse(e=>{if(!e.isMesh||!e.material)return;let t=Array.isArray(e.material)?e.material:[e.material],n=t.every(e=>e&&!e.transparent),i=t.some(e=>e&&e.transparent);r.has(e)||r.set(e,e.renderOrder);let a=r.get(e)??0;if(n)e.renderOrder<20&&(e.renderOrder=20);else if(i){let t=90+Math.max(0,a);e.renderOrder<t&&(e.renderOrder=t)}});else if(a||r.size>0){a=!1;for(let[e,t]of r)e.renderOrder=t;r.clear()}}if(n){let n=new e.Vector3,r=()=>{let e=new Set;return t.traverse(t=>{t.userData?.carWaveUniforms&&e.add(t.userData.carWaveUniforms),typeof t.userData?.setPortalWave==`function`&&e.add(t.userData.setPortalWave)}),e},a=()=>{for(let e of r())typeof e==`function`?e(!1,null,null,0,0,0,0,0):(e.uCarWavePhase?.value&&e.uCarWavePhase.value.set(0,0,0,0),e.uCarWavePlane?.value&&e.uCarWavePlane.value.set(0,0,1,1e6),e.uCarWaveBlend&&(e.uCarWaveBlend.value=0))};return{sync(){},update(e,t,o,s=0,c=0,l=0,u=0,d=0){if(!e||s<=.001&&l<=.001&&u<=.001){a();return}n.copy(o).normalize();let f=-n.dot(t);for(let e of r())typeof e==`function`?e(!0,t,n,s,c,l,u,d):(e.uCarWavePlane?.value&&e.uCarWavePlane.value.set(n.x,n.y,n.z,f),e.uCarWaveOrigin?.value&&e.uCarWaveOrigin.value.copy(t),e.uCarWaveNormal?.value&&e.uCarWaveNormal.value.copy(n),e.uCarWavePhase?.value&&e.uCarWavePhase.value.set(s,c,l,u),e.uCarWaveBlend&&(e.uCarWaveBlend.value=i(d)))},release(){o(!1),a()},setCarRenderOrderBoost:o,getWrappedMaterials(){return[]},getWarmEntries(){return[]},dispose(){o(!1),a()}}}let s=new e.Vector3,c=new e.Vector3(0,0,-1),l=new e.Vector3(1,0,0),u=new e.Vector3(0,1,0),d=new e.Vector4(0,0,0,0),f={value:0},p={value:0},h={value:new e.Vector3(.7,.22,.68).normalize()},g={value:new e.Vector3(-.6,.52,-.6).normalize()},_={trackContourOrigin:{value:s},trackContourNormal:{value:c},trackContourAlong:{value:l},trackContourAcross:{value:u},trackContourPhase:{value:d},trackContourBlend:f,uPortalEnvBridge:p,uPortalSunDir:h,uPortalRimDir:g},v=new Map,y=new Set,b=[],x=!1;function S(e){return!!(!e||!e.isMeshStandardMaterial&&!e.isMeshPhysicalMaterial||e.userData?.skipContourWrap||/mirrors_mat/i.test(e.name||``)||e.transparent)}function C(e,t,n,r,i){if(!e||!t||e===t)return;let a=t.userData?._bayEnvIntensity??.51,o=t.userData?._outdoorEnvIntensity??Math.max(t.envMapIntensity??1,1);if(i&&n>.001){if(n<.5){let r=1-n*2;e.envMap!==t.envMap&&t.envMap!==i&&(e.envMap=t.envMap),e.envMapIntensity=a*r}else{let t=(n-.5)*2;e.envMap!==i&&(e.envMap=i),e.envMapIntensity=o*t}}else e.envMap!==t.envMap&&(e.envMap=t.envMap),e.envMapIntensity=t.envMapIntensity??a;if(Number.isFinite(t.roughness)){let n=t.userData?._outdoorRoughness??t.roughness,i=Math.max(.235,t.userData?._bayRoughness??n);e.roughness=i+(n-i)*r}if(Number.isFinite(t.metalness)){let n=t.userData?._outdoorMetalness??t.metalness,i=t.userData?._bayMetalness??n;e.metalness=i+(n-i)*r}t.color&&e.color&&e.color.copy(t.color),t.emissive&&e.emissive&&e.emissive.copy(t.emissive),`emissiveIntensity`in t&&e.emissiveIntensity!==t.emissiveIntensity&&(e.emissiveIntensity=t.emissiveIntensity)}function w(t){if(S(t))return t;if(!v.has(t)){let n=t.clone(),r=t.onBeforeCompile,i=typeof t.customProgramCacheKey==`function`&&t.customProgramCacheKey!==e.Material.prototype.customProgramCacheKey?t.customProgramCacheKey():``;n.onBeforeCompile=function(e,t){r?.call(this,e,t),Object.assign(e.uniforms,_),e.vertexShader=m+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
          vec4 tcWorld = modelMatrix * vec4(transformed, 1.0);
          vec3 tcOff = tcWorld.xyz - trackContourOrigin;
          trackContourAt = vec3(
            dot(tcOff, trackContourNormal),
            dot(tcOff, trackContourAlong),
            dot(tcOff, trackContourAcross)
          );`);let n=e.fragmentShader.replace(`float bayAcc = mix(1.0, clamp(vBayAccess, 0.05, 1.0), uBayAccessWeight);`,`float bayAcc = mix(1.0, clamp(vBayAccess, 0.05, 1.0), min(uBayAccessWeight, 1.0 - trackContourBlend));`).replace(`float bayAcc = mix(1.0, clamp(vBayAccess, 0.05, 1.0), uBayZeroIrr);`,`float bayAcc = mix(1.0, clamp(vBayAccess, 0.05, 1.0), uBayZeroIrr * (1.0 - trackContourBlend));`);n=m+n.replace(`#include <opaque_fragment>`,`if (trackContourPhase.z > 0.001 || trackContourPhase.w > 0.001) {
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
          #include <opaque_fragment>`),e.fragmentShader=n},n.customProgramCacheKey=()=>`${i}:track-car-contour-v6`,v.set(t,n)}return v.get(t)}function T(){t.traverse(e=>{if(!e.isMesh||!e.material||y.has(e))return;let t=e.material,n=Array.isArray(t)?t.map(w):w(t),r=Array.isArray(t)?n.some((e,n)=>e!==t[n]):n!==t;y.add(e),r&&(b.push([e,t,n]),x&&(e.material=n))})}T();function E(e,t,n,r,a,o=0,m=0,_=0,y=0,S=null,w=null,E=null){if(!e||r<=.001&&o<=.001&&m<=.001&&y<=.001)D();else{T();for(let[e,t]of v)C(t,e,y,_,S);if(!x){for(let[e,,t]of b)e.material=t;x=!0}s.copy(t),c.copy(n).normalize(),l.set(-c.z,0,c.x),l.lengthSq()<1e-4?l.set(1,0,0):l.normalize(),u.crossVectors(l,c).normalize(),d.set(r,a,o,m),f.value=i(_),p.value=S?Math.sin(i(y)*Math.PI):0,w&&h.value.copy(w).normalize(),E&&g.value.copy(E).normalize()}}function D(){if(x){for(let[e,t]of b)e.material=t;x=!1,d.set(0,0,0,0),f.value=0,p.value=0}}function O(){return T(),Array.from(v.values())}function k(){T();let e=[];for(let[t,,n]of b)if(t){if(Array.isArray(n))for(let r of n)r&&e.push({part:t,mat:r});else n&&e.push({part:t,mat:n})}return e}function A(){o(!1),D();for(let e of v.values())e.dispose();v.clear(),y.clear(),b.length=0}return{sync:T,update:E,release:D,setCarRenderOrderBoost:o,getWrappedMaterials:O,getWarmEntries:k,dispose:A}}function g(n=e,o=null,l={}){let m=n||e,g=!!o?.isWebGPURenderer,_=new m.Group;_.name=`Track · live volumetric portal`,_.visible=!1;let v=g||!!(o?.extensions?.has?.(`EXT_color_buffer_float`)||o?.extensions?.has?.(`EXT_color_buffer_half_float`)),y=1,b=1;if(g){let e=o?.backend?.device?.limits?.maxTextureDimension2D??4096,t=Math.min(1920,e),n=o?.domElement,r=n?.width>1?n.width:1280,i=n?.height>1?n.height:720,a=Math.min(1,t/Math.max(r,i));y=Math.max(2,Math.round(r*a)),b=Math.max(2,Math.round(i*a))}let x=new(g&&m.RenderTarget?m.RenderTarget:m.WebGLRenderTarget)(y,b,{type:v?m.HalfFloatType:m.UnsignedByteType,samples:0,depthBuffer:!0,stencilBuffer:!1,minFilter:m.LinearFilter,magFilter:m.LinearFilter});x.texture.name=`Track · live Spa pit lane portal`,x.texture.colorSpace=v?m.LinearSRGBColorSpace:m.SRGBColorSpace;let S=l.eyeThermal??o?.webgpuEye??null,C=!!(g&&S&&typeof S.applyEyeExposure==`function`&&S.uDisplayExposure),w=new m.Scene,T=new m.PerspectiveCamera(64,16/9,.045,4500);g&&m.WebGPUCoordinateSystem!==void 0&&(T.coordinateSystem=m.WebGPUCoordinateSystem,T.updateProjectionMatrix());let E=g&&!!(m.MeshBasicNodeMaterial&&(l.tsl||m.TSL)),D=new m.SphereGeometry(1,44,28),O,k=null,A=null,j=null,M=Promise.resolve();if(!g)j={uPortalTex:{value:x.texture},uPortalBlend:{value:0},uFoldProgress:{value:0},uFoldTime:{value:0},uExposureComp:{value:1},uEngulf:{value:0},uPortalCenter:{value:new m.Vector3(0,1.15,2.02)},uBayFwd:{value:new m.Vector3(0,0,1)},uBayRight:{value:new m.Vector3(-1,0,0)},uBayUp:{value:new m.Vector3(0,1,0)},uPortalSize:{value:new m.Vector2(2.35,1.85)},uPortalSunDir:{value:new m.Vector3(.7,.22,.68).normalize()},uPortalRimColor:{value:new m.Vector3(1.15,.58,.18)}},O=new m.ShaderMaterial({name:`Track · live Spa portal aperture`,uniforms:j,vertexShader:c,fragmentShader:v?u:d,side:m.BackSide,depthWrite:!0,depthTest:!0,depthFunc:m.AlwaysDepth,fog:!1,toneMapped:!v}),k=new m.ShaderMaterial({name:`Track · live Spa portal transparent-bleed cover`,uniforms:j,vertexShader:c,fragmentShader:v?u:d,side:m.BackSide,transparent:!0,blending:m.NoBlending,depthWrite:!1,depthTest:!0,depthFunc:m.LessEqualDepth,fog:!1,toneMapped:!v});else if(E){let e=f(m,l.tsl||m.TSL,x.texture,S);O=e.portalMat,k=e.portalCoverMat,j=e.portalUniforms}else O=new m.MeshBasicMaterial({name:`Track · live Spa portal aperture (WebGPU fallback)`,map:x.texture,side:m.BackSide,depthWrite:!0,depthTest:!0,depthFunc:m.AlwaysDepth,fog:!1,toneMapped:!1});let N=new m.Mesh(D,O);N.name=`Track · live portal window`,N.renderOrder=10,N.frustumCulled=!1;let P=new m.Vector3;g||(N.onBeforeRender=(e,t,n)=>{n&&(n.getWorldPosition(P),N.position.copy(P),N.quaternion.identity(),N.scale.setScalar(3.2),N.updateMatrixWorld(),N.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,N.matrixWorld))}),k&&(A=new m.Mesh(D,k),A.name=`Track · live portal transparent-bleed cover`,A.renderOrder=80,A.frustumCulled=!1,g||(A.onBeforeRender=(e,t,n)=>{n&&(n.getWorldPosition(P),A.position.copy(P),A.quaternion.identity(),A.scale.setScalar(3.16),A.updateMatrixWorld(),A.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,A.matrixWorld))}),_.add(A)),_.add(N);let ee=l.spillLight??null,F=!ee,I=ee??new m.SpotLight(0xff9c38,0,13,.78,.92,1.45);F?(I.name=`Track · portal sunset spill light`,I.castShadow=!1,I.visible=!1,_.add(I),_.add(I.target)):I.intensity=0;let L=new m.Group;L.name=`Track · portal volumetric godrays`,L.visible=!1;let te=[],ne=[],R=null,z=null,re=(e,t)=>{if(g&&e?.MeshBasicNodeMaterial&&t?.uv&&t?.normalView&&t?.positionViewDirection&&t?.positionView){let{Fn:n,float:r,vec3:i,abs:a,dot:o,pow:s,sin:c,smoothstep:l,mix:u,uv:d,normalView:f,positionView:p,positionViewDirection:m,uniform:h}=t,g=h(0),_=h(0),v=h(new e.Vector3(1,.52,.14)),y=new e.MeshBasicNodeMaterial({name:`Track · portal volumetric godrays (TSL)`,transparent:!0,blending:e.AdditiveBlending,depthWrite:!1,depthTest:!0,side:e.FrontSide,fog:!1,toneMapped:!0}),b=d(),x=r(1).sub(b.y).toVar(),S=l(0,.14,x),C=r(1).sub(l(.84,1,x)),w=s(t.max(r(1).sub(x).clamp(0,1),r(1e-4)),r(2.5)).mul(C),T=a(o(f,m)).clamp(0,1).toVar(),E=s(t.max(T,r(1e-4)),r(3.6)).mul(l(0,.04,T)),D=l(r(.9),r(2.8),p.length()),O=r(.72).add(c(b.x.mul(31.4159).add(_.mul(.55))).mul(.16)).add(c(b.x.mul(62.8318).sub(_.mul(.38))).mul(.12)),k=r(.88).add(c(x.mul(16).sub(_.mul(1.4)).add(b.x.mul(18))).mul(.12)),A=v.mul(u(r(.84),r(1.16),r(1).sub(x)));return y.colorNode=n(()=>A.mul(O).mul(k))(),y.opacityNode=n(()=>S.mul(w).mul(E).mul(D).mul(g))(),{mat:y,uniforms:{uGodrayOpacity:g,uGodrayTime:_,uGodrayColor:v}}}let n={value:0},r={value:0},i={value:new m.Vector3(1,.52,.14)};return{mat:new m.ShaderMaterial({name:`Track · portal volumetric godrays (GLSL)`,transparent:!0,blending:m.AdditiveBlending,depthWrite:!1,depthTest:!0,side:m.FrontSide,fog:!1,toneMapped:!0,uniforms:{uGodrayOpacity:n,uGodrayTime:r,uGodrayColor:i},vertexShader:`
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
        uniform vec3 uGodrayColor;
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
          vec3 col = uGodrayColor * mix(0.84, 1.16, 1.0 - along) * ribs * dust;
          float a = mouthFade * distFade * edgeFade * nearFade * uGodrayOpacity;
          gl_FragColor = vec4(col, a);
        }
      `}),uniforms:{uGodrayOpacity:n,uGodrayTime:r,uGodrayColor:i}}};{let e=re(m,E?l.tsl||m.TSL:null);R=e.mat,z=e.uniforms;let t=[{rTop:.68,rBot:1.38,len:3.4,ox:0,oy:.08},{rTop:.96,rBot:1.58,len:3,ox:0,oy:.04}];for(let e=0;e<t.length;e++){let n=t[e],r=new m.CylinderGeometry(n.rTop,n.rBot,n.len,28,1,!0);r.translate(0,-n.len*.5,0),r.rotateX(Math.PI*.5),ne.push(r);let i=new m.Mesh(r,R);i.name=`Track · portal godray cone ${e}`,i.position.set(n.ox,n.oy,0),i.renderOrder=25,i.frustumCulled=!1,L.add(i),te.push(i)}_.add(L)}let ie=!1;g&&!E&&(M=r(()=>import(`./three.webgpu-Dj5JXTUR.js`).then(e=>{if(ie||!e?.MeshBasicNodeMaterial||!e?.TSL)return;let t=O,n=f(e,e.TSL,x.texture,S);if(O=n.portalMat,k=n.portalCoverMat,j=n.portalUniforms,N.material=O,t?.dispose?.(),A=new m.Mesh(D,k),A.name=`Track · live portal transparent-bleed cover`,A.renderOrder=80,A.frustumCulled=!1,A.visible=N.visible,_.add(A),R&&!R.isNodeMaterial){let t=R,n=re(e,e.TSL);R=n.mat,z=n.uniforms;for(let e of te)e.material=R;t?.dispose?.()}}),__vite__mapDeps([0,1,2]),import.meta.url).catch(()=>{}));let B=null,ae=null,V=!1,oe=!1,se=!1,H=0,ce=!1,U=new m.Vector3,W=new m.Quaternion,G=new m.Vector3,K=new m.Vector3,q=new m.Vector3,le=new m.Matrix4,ue=new m.Matrix4,de=new m.Matrix4,fe=new m.Vector3,pe=new m.Vector3,me=new m.Vector3,he=new m.Vector3,ge=new m.Quaternion,_e=new m.Vector3,ve=new m.Vector4,ye=new m.Vector4,be=new m.Color,J=new m.Vector3(...p).normalize(),xe=new m.Vector3,Se=new m.Vector3,Ce=new m.Vector3,we=new m.Quaternion,Te=new m.Quaternion,Ee=new m.Quaternion,De=new m.Matrix4,Oe=!1,ke=null,Y=new m.Vector3,X=new m.Quaternion,Ae=new m.Vector3,Z=new m.Vector3,je=new m.Vector3,Q=new m.Vector3,Me=0;function Ne(e){e&&ae!==e&&(B?.dispose(),B=h(m,e,g),ae=e)}function $(){B?.setCarRenderOrderBoost?.(!1),B?.release()}async function Pe(){return await M,ce=!0,!0}function Fe(e,t={}){if(!o||!e||!t.trackRoot||!V&&!t.forceWarm)return!1;let n=()=>Ie(e,t),r=o.drawingPipeline;return g&&typeof r?.withForeignProjection==`function`?r.withForeignProjection(w,n):n()}function Ie(e,t={}){let{bayCarMatrix:n,spaSpawnMatrix:r,trackRoot:i,sunsetEnv:a=null,sunsetFog:s=null,opponentGroup:c=null,sunsetSky:l=null,spaCarPos:u=null,near:d=null,far:f=null,mirrorTarget:p=null,mirrorCamera:h=null,mirrorTiles:_=null,mirrorChassisMatrix:y=null,time:b=0}=t;a&&(ke=a),r&&(De.copy(r),Oe=!0),l?.sunDirection&&(Array.isArray(l.sunDirection)?J.fromArray(l.sunDirection):l.sunDirection.isVector3&&J.copy(l.sunDirection),J.lengthSq()>1e-6&&J.normalize());let S=o.domElement;if(!S||!S.width||!S.height)return!1;if(!g){let e=o.capabilities?.maxTextureSize??4096,t=Math.min(1,Math.min(2560,e)/Math.max(S.width,S.height)),n=Math.max(2,Math.round(S.width*t)),r=Math.max(2,Math.round(S.height*t));se||x.width===n&&x.height===r||x.setSize(n,r)}if(e.updateMatrixWorld(!0),n&&r?(le.copy(n).invert(),ue.multiplyMatrices(r,le),T.matrixWorld.multiplyMatrices(ue,e.matrixWorld),T.matrixWorld.decompose(T.position,T.quaternion,T.scale)):(T.position.copy(e.position),T.quaternion.copy(e.quaternion)),T.fov=e.fov,T.aspect=e.aspect,T.near=Number.isFinite(d)?d:e.near,T.far=Number.isFinite(f)?f:4500,g){T.coordinateSystem=e.coordinateSystem;let t=!!(e._reversedDepth??o.reversedDepthBuffer);T._reversedDepth!==t&&(T._reversedDepth=t)}T.updateProjectionMatrix(),T.updateMatrixWorld(!0);let C=i.parent,E=i.visible,D=c?.parent??null,O=c?.visible??!1,k=o.getRenderTarget?.()??null,A=o.getActiveCubeFace?.()??0,j=o.getActiveMipmapLevel?.()??0,M=g?o.getMRT?.()??null:null,N=o.toneMapping,P=o.outputColorSpace,ee=o.autoClear,F=o.shadowMap.autoUpdate,I=o.getClearAlpha?.()??1;o.getClearColor?.(be);try{if(w.environment=a,w.environmentIntensity=1,w.fog=s,w.add(i),i.visible=!0,c&&(w.add(c),c.visible=!0),l?.update(0,b,u??T.position),g&&o.setMRT?.(null),o.toneMapping=v?m.NoToneMapping:N,v&&g&&m.ColorManagement?.workingColorSpace&&(o.outputColorSpace=m.ColorManagement.workingColorSpace),o.autoClear=!se,o.shadowMap.autoUpdate=!0,o.setRenderTarget(x),o.setClearColor(1709346,1),se?o.clear(!1,!0,!1):o.clear(),o.render(w,T),p&&h){let t=p.width||1024,i=p.height||256,a=!1;g||(o.getViewport?.(ve),o.getScissor?.(ye),a=!!o.getScissorTest?.());try{if(o.shadowMap.autoUpdate=!1,o.autoClear=!1,w.background=null,w.backgroundNode=null,p.viewport.set(0,0,t,i),p.scissor.set(0,0,t,i),p.scissorTest=!1,o.setRenderTarget(p),g||(o.setViewport(0,0,t,i),o.setScissor(0,0,t,i),o.setScissorTest(!1)),o.setClearColor(1184534,1),o.clear(!0,!0,!1),Array.isArray(_)&&_.length>0&&y){n&&r?de.multiplyMatrices(ue,y):de.copy(y),me.set(0,1,0).transformDirection(de).normalize();for(let t=0;t<_.length;t++){let n=_[t];fe.set(n.eye[0],n.eye[1],n.eye[2]).applyMatrix4(de),pe.set(n.look[0],n.look[1],n.look[2]).applyMatrix4(de);let r=g?!!(e._reversedDepth??o.reversedDepthBuffer):!1;(Math.abs(h.fov-n.fov)>1e-4||Math.abs(h.aspect-n.aspect)>1e-4||Math.abs(h.near-n.near)>1e-4||g&&(h._reversedDepth!==r||h.coordinateSystem!==e.coordinateSystem))&&(h.fov=n.fov,h.aspect=n.aspect,h.near=n.near,g&&(h.coordinateSystem=e.coordinateSystem,h._reversedDepth=r),h.updateProjectionMatrix()),h.position.copy(fe),h.up.copy(me),h.lookAt(pe),h.updateMatrixWorld(!0),p.viewport.set(n.x,n.y,n.w,n.h),p.scissor.set(n.x,n.y,n.w,n.h),p.scissorTest=!0,g||(o.setViewport(n.x,n.y,n.w,n.h),o.setScissor(n.x,n.y,n.w,n.h),o.setScissorTest(!0)),o.render(w,h)}}else if(n&&r){h.updateMatrixWorld(!0),he.copy(h.position),ge.copy(h.quaternion),_e.copy(h.scale);let t=g?!!(e._reversedDepth??o.reversedDepthBuffer):!1;g&&(h._reversedDepth!==t||h.coordinateSystem!==e.coordinateSystem)&&(h.coordinateSystem=e.coordinateSystem,h._reversedDepth=t,h.updateProjectionMatrix()),h.matrixWorld.multiplyMatrices(ue,h.matrixWorld),h.matrixWorld.decompose(h.position,h.quaternion,h.scale),h.updateMatrixWorld(!0),o.render(w,h),h.position.copy(he),h.quaternion.copy(ge),h.scale.copy(_e),h.updateMatrixWorld(!0)}else{let t=g?!!(e._reversedDepth??o.reversedDepthBuffer):!1;g&&(h._reversedDepth!==t||h.coordinateSystem!==e.coordinateSystem)&&(h.coordinateSystem=e.coordinateSystem,h._reversedDepth=t,h.updateProjectionMatrix()),o.render(w,h)}}finally{p.viewport.set(0,0,t,i),p.scissor.set(0,0,t,i),p.scissorTest=!1,g||(o.setViewport(ve),o.setScissor(ye),o.setScissorTest(a))}}return se=!0,H+=1,!0}catch(e){return console.warn(`Portal live view render fallback:`,e),!1}finally{C?C.add(i):w.remove(i),i.visible=E,c&&(D?D.add(c):w.remove(c),c.visible=O),g&&o.setMRT?.(M),o.setRenderTarget(k,A,j),o.setClearColor(be,I),o.toneMapping=N,o.outputColorSpace=P,o.autoClear=ee,o.shadowMap.autoUpdate=F}}function Le(e){V=!!e,_.visible=V,V||(N.visible=!1,A&&(A.visible=!1),I.intensity=0,F&&(I.visible=!1),L.visible=!1,z?.uGodrayOpacity&&(z.uGodrayOpacity.value=0),$())}function Re(){return V}function ze(){oe=!1,se=!1,H=0,Me=0,V=!1,_.visible=!1,I.intensity=0,F&&(I.visible=!1),L.visible=!1,z?.uGodrayOpacity&&(z.uGodrayOpacity.value=0),z?.uGodrayTime&&(z.uGodrayTime.value=0),$(),N.visible=!1,A&&(A.visible=!1),j&&(j.uFoldProgress.value=0,j.uFoldTime.value=0,j.uPortalBlend.value=0,j.uEngulf.value=0,j.uExposureComp.value=1,j.uPortalSize.value.set(2.35,1.85))}let Be=s(null);function Ve(e=0,n=.016,r=0,o=null,c=null){let l=i(e);c&&(c.sunsetEnv&&(ke=c.sunsetEnv),c.spaSpawnMatrix&&(De.copy(c.spaSpawnMatrix),Oe=!0),c.spaSunDir&&(Array.isArray(c.spaSunDir)?J.fromArray(c.spaSunDir):c.spaSunDir.isVector3&&J.copy(c.spaSunDir),J.lengthSq()>1e-6&&J.normalize()));let u=c?.revealAllowed!==!1;if(Me=se&&u?Math.min(1,Me+Math.max(.016,n||.016)/.55):u?0:Math.max(0,Me-Math.max(.016,n||.016)/.35),o?.isObject3D&&!ae&&Ne(o),c?.driveMode){let e=i(c.openAmount??l),n=Number.isFinite(c.zPortal)?c.zPortal:2.02,u=Number.isFinite(c.eyeCrossDist)?c.eyeCrossDist:2.36,d=Math.max(0,Number(c.driveDist)||0),f=i(d/Math.max(.5,u));if(e<=5e-4&&f<=5e-4)return V=!1,_.visible=!1,N.visible=!1,A&&(A.visible=!1),I.intensity=0,F&&(I.visible=!1),L.visible=!1,z&&(z.uGodrayOpacity.value=0),$(),{swapReady:!1,veilStrength:0,lightIntensity:0,fovPulse:0,contourProgress:0};if(f>=.995)return oe=!0,V=!1,_.visible=!1,N.visible=!1,A&&(A.visible=!1),I.intensity=0,F&&(I.visible=!1),L.visible=!1,z&&(z.uGodrayOpacity.value=0),$(),{swapReady:!0,veilStrength:0,lightIntensity:0,fovPulse:0,contourProgress:1};V=!0,_.visible=!0,B?.setCarRenderOrderBoost?.(!0),c.bayCarMatrix?c.bayCarMatrix.decompose(Y,X,Ae):o?.isObject3D?(o.getWorldPosition(Y),o.getWorldQuaternion(X)):(Y.copy(U),X.copy(W)),Z.set(0,0,1).applyQuaternion(X).normalize(),Q.set(0,1,0).applyQuaternion(X).normalize(),je.crossVectors(Z,Q).normalize(),xe.set(-J.x*.85,.52,-J.z*.85).normalize(),Oe?(we.setFromRotationMatrix(De).invert(),Te.copy(X),Ee.copy(Te).multiply(we),Se.copy(J).applyQuaternion(Ee).normalize(),Ce.copy(xe).applyQuaternion(Ee).normalize()):(Se.copy(Z).multiplyScalar(.7).addScaledVector(Q,.24).normalize(),Ce.copy(Z).multiplyScalar(-.65).addScaledVector(Q,.52).normalize());let p=t(a(0,1,e))*.62,h=a(0,.85,f),g=p+(.992-p)*h,v=a(.8,.985,f),y=e>.003;N.visible=y,A&&(A.visible=y);let b=s(c,Be),x=e*(1-a(.58,.96,f)),S=y&&x>.004;if(F&&(I.visible=S),S?(I.position.copy(Y).addScaledVector(Z,n-.14).addScaledVector(Q,1.48),I.target.position.copy(Y).addScaledVector(Z,-1.65).addScaledVector(Q,.62),I.target.updateMatrixWorld(!0),I.color&&I.color.setRGB(b.spillR,b.spillG,b.spillB,m.SRGBColorSpace),I.intensity=x*b.spillIntensity):I.intensity=0,L.visible=S&&b.godrayOpacityMax>.002,L.visible){L.position.copy(Y).addScaledVector(Z,n-.06).addScaledVector(Q,1.16),L.quaternion.copy(X);let t=.55+.45*e;L.scale.set(t,t,.72+.28*e),z&&(z.uGodrayOpacity.value=x*b.godrayOpacityMax,z.uGodrayTime.value=r,z.uGodrayColor?.value&&z.uGodrayColor.value.set(b.godrayR,b.godrayG,b.godrayB))}else z&&(z.uGodrayOpacity.value=0);if(y){if(j){let t=n-a(.78,.99,f)*.22;j.uPortalCenter.value.copy(Y).addScaledVector(Z,t).addScaledVector(Q,1.12),j.uBayFwd.value.copy(Z),j.uBayRight.value.copy(je),j.uBayUp.value.copy(Q),j.uPortalSize.value.set(2.35+6.4*h,1.88+4.8*h),j.uPortalSunDir.value.copy(Se),j.uPortalRimColor?.value&&j.uPortalRimColor.value.set(b.rimR,b.rimG,b.rimB),j.uPortalBlend.value=Me,j.uFoldProgress.value=Math.min(.992,g),j.uFoldTime.value=r,j.uEngulf.value=v;let i=.54+.12*e;j.uExposureComp.value=C?1:i+(1-i)*a(.05,.8,f)}else{let e=.08+g*1.15,t=Math.max(n,1.92+d);O.depthTest=!0,O.depthFunc=d<.22?m.LessEqualDepth:m.AlwaysDepth,N.position.copy(Y).addScaledVector(Z,t).addScaledVector(Q,1.12),N.quaternion.copy(X),N.scale.set(4.4*e,2.9*e,1)}}let w=a(.04,1,e)*.42+a(0,.95,f)*.63,T=a(.04,.16,f),E=a(.1,1,e)*.16+a(0,.92,f)*.84,D=f<=.001?a(.1,1,e)*.18:f<.28?.18+a(0,.28,f)*.32:.5+a(.28,.92,f)*.5,k=a(.08,.18,f)*(1-a(.84,.96,f)),M=e>.02||f>.002;return q.copy(Y).addScaledVector(Z,n).addScaledVector(Q,.72),B?.update(M,q,Z,k,r,w,T,E,D,ke,Se,Ce),{swapReady:!1,veilStrength:0,lightIntensity:0,fovPulse:0,contourProgress:f}}if(l<=5e-4||l>=.9995)return V=!1,_.visible=!1,N.visible=!1,A&&(A.visible=!1),I.intensity=0,F&&(I.visible=!1),L.visible=!1,z&&(z.uGodrayOpacity.value=0),$(),{swapReady:l>=.88,veilStrength:0,lightIntensity:0,fovPulse:0,contourProgress:l};V=!0,_.visible=!0,B?.setCarRenderOrderBoost?.(!0),o&&(o.isObject3D?(o.getWorldPosition(U),o.getWorldQuaternion(W)):(o.position?.isVector3?U.copy(o.position):Array.isArray(o.position)&&U.fromArray(o.position),o.quaternion?.isQuaternion&&W.copy(o.quaternion))),G.set(0,0,1).applyQuaternion(W).normalize(),K.set(0,1,0).applyQuaternion(W).normalize();let d=.88;l>=d&&(oe=!0);let f=a(.04,d,l),p=t(f),h=l<.895&&f>.002;if(N.visible=h,A&&(A.visible=h),h){if(j)je.crossVectors(G,K).normalize(),j.uPortalCenter.value.copy(U).addScaledVector(G,2.02).addScaledVector(K,1.12),j.uBayFwd.value.copy(G),j.uBayRight.value.copy(je),j.uBayUp.value.copy(K),j.uPortalSize.value.set(2.35+4.4*p,1.88+3.4*p),j.uPortalBlend.value=Me,j.uFoldProgress.value=Math.min(.992,p),j.uFoldTime.value=r,j.uEngulf.value=a(.76,d,l),j.uExposureComp.value=C?1:.58+.42*a(.1,.8,l);else{let e=.08+p*1.05;N.position.copy(U).addScaledVector(G,1.92).addScaledVector(K,1.12),N.quaternion.copy(W),N.scale.set(4.2*e,2.8*e,1)}}let g=l>=.04&&l<d?a(.04,.72,l)*.55:0,v=l<.34?0:a(.34,.85,l),y=l>=.34&&l<d?a(.34,.42,l):0,b=l>=.08&&l<d?a(.08,.85,l):0,x=l>=.06&&l<d?l<.34?a(.06,.34,l)*.5:.5+a(.34,.86,l)*.5:0,S=l>=.04&&l<d&&(g>.002||y>.002||x>.002),w=l<.34?1.85:1.85-2.5*v,T=l>=.34&&l<d?a(.34,.42,l)*(1-a(.76,.87,l)):0;return xe.set(-J.x*.85,.52,-J.z*.85).normalize(),Oe?(we.setFromRotationMatrix(De).invert(),c?.bayCarMatrix?Te.setFromRotationMatrix(c.bayCarMatrix):Te.copy(W),Ee.copy(Te).multiply(we),Se.copy(J).applyQuaternion(Ee).normalize(),Ce.copy(xe).applyQuaternion(Ee).normalize()):(Se.copy(G).multiplyScalar(.7).addScaledVector(K,.24).normalize(),Ce.copy(G).multiplyScalar(-.65).addScaledVector(K,.52).normalize()),q.copy(U).addScaledVector(G,w).addScaledVector(K,.72),B?.update(S,q,G,T,r,g,y,b,x,ke,Se,Ce),{swapReady:oe||l>=d,veilStrength:0,lightIntensity:0,fovPulse:Math.sin(Math.PI*l)*2.4,contourProgress:v}}function He(){ie=!0,$(),B?.dispose(),B=null,ae=null,_.removeFromParent(),x.dispose(),D.dispose(),O.dispose(),k?.dispose(),R?.dispose?.();for(let e of ne)e.dispose();I.intensity=0,F&&I.dispose?.()}async function Ue(e,t=null){if(await M,g||!o||!e||typeof o.compileAsync!=`function`)return;let n=()=>typeof requestAnimationFrame==`function`?new Promise(e=>{let t=!1,n=()=>{t||(t=!0,e())},r=setTimeout(n,34);requestAnimationFrame(()=>{clearTimeout(r),n()})}):new Promise(e=>setTimeout(e,0)),r=_.visible,i=N.visible,a=A?.visible??!1,s=o.toneMapping,c=o.getRenderTarget?.()??null,l=o.getActiveCubeFace?.()??0,u=o.getActiveMipmapLevel?.()??0,d=!g,f=d&&v?new m.WebGLRenderTarget(1,1,{type:m.HalfFloatType,depthBuffer:!0,stencilBuffer:!1}):null,p=t??new m.Scene;try{_.visible=!0,N.visible=!0,A&&(A.visible=!0),d&&(f&&o.setRenderTarget(f),o.toneMapping=m.NoToneMapping);try{await o.compileAsync(_,e,t??void 0)}catch{}finally{d&&(o.toneMapping=s,f&&o.setRenderTarget(c,l,u))}await n();let r=new Set,i=B?.getWarmEntries?.()??[],a=[],h=[];try{for(let{part:g,mat:_}of i){if(!g||!_||!g.geometry)continue;let i=!!(g.isSkinnedMesh&&g.skeleton),v=i?g.skeleton.bones?.length??0:0,y=!!(_.vertexColors&&g.geometry.attributes?.color),b=!!g.receiveShadow,x=`${_.type}|${_.customProgramCacheKey?.()??``}|${!!_.map}|${!!_.normalMap}|${!!_.roughnessMap}|${y}|${i?v:0}|${b}`;if(r.has(x))continue;r.add(x);let S;i?(S=new m.SkinnedMesh(g.geometry,_),S.skeleton=g.skeleton,g.bindMatrix&&S.bindMatrix.copy(g.bindMatrix),g.bindMatrixInverse&&S.bindMatrixInverse.copy(g.bindMatrixInverse)):S=new m.Mesh(g.geometry,_),S.position.set(0,-100,0),S.receiveShadow=b,S.castShadow=!1,S.frustumCulled=!1,p.add(S),h.push(S),d&&(f&&o.setRenderTarget(f),o.toneMapping=m.NoToneMapping);try{let n=o.compileAsync(S,e,t??void 0);n&&typeof n.then==`function`&&a.push(n.catch(()=>{}))}catch{}finally{d&&(o.toneMapping=s,f&&o.setRenderTarget(c,l,u))}await n()}a.length>0&&await Promise.all(a)}finally{for(let e of h)p.remove(e)}}finally{d&&(o.toneMapping=s,f&&o.setRenderTarget(c,l,u)),f?.dispose?.(),_.visible=r,N.visible=i,A&&(A.visible=a)}}return{root:_,setActive:Le,isActive:Re,attachCar:Ne,releaseCarContour:$,prewarmPortalScene:Pe,renderPortalView:Fe,warm:Ue,update:Ve,reset:ze,dispose:He,get isPortalPrewarmed(){return ce},get portalRenderedFrames(){return H},get livePortalBlend(){return Me}}}export{g as createPortalFX,s as resolvePortalDestinationLighting};