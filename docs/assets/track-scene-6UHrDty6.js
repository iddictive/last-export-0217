const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./three.webgpu-N7FzdSND.js","./main-DTXF1VnW.js","./index-CMEs6tsR.js","./index-_O0HiYkc.css","./main-BQbreLVM.css","./three.tsl-DaW_Xqj3.js"])))=>i.map(i=>d[i]);
import{Cn as e,Co as t,Ds as n,En as r,Ga as i,Qa as a,Za as o,cu as s,lt as c,on as l,rr as u,sl as d}from"./main-DTXF1VnW.js";import{n as f,t as p}from"./race-mode-CWNm208e.js";import{t as m}from"./index-CMEs6tsR.js";var h={Mesh:t.prototype.raycast,Line:i.prototype.raycast,LineSegments:a.prototype.raycast,LineLoop:o.prototype.raycast,Points:n.prototype.raycast,BatchedMesh:u.prototype.raycast},g=new t,_=[];function v(e,r){if(this.isBatchedMesh)y.call(this,e,r);else{let{geometry:s}=this;if(s.boundsTree)s.boundsTree.raycastObject3D(this,e,r);else{let s;if(this instanceof t)s=h.Mesh;else if(this instanceof a)s=h.LineSegments;else if(this instanceof o)s=h.LineLoop;else if(this instanceof i)s=h.Line;else if(this instanceof n)s=h.Points;else throw Error(`BVH: Fallback raycast function not found.`);s.call(this,e,r)}}}function y(e,t){if(this.boundsTrees){let n=this.boundsTrees,r=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,a=this.matrixWorld;g.material=this.material,g.geometry=this.geometry;let o=g.geometry.boundsTree,s=g.geometry.drawRange;g.geometry.boundingSphere===null&&(g.geometry.boundingSphere=new d);for(let o=0,s=r.length;o<s;o++){if(!this.getVisibleAt(o))continue;let s=r[o].geometryIndex;if(g.geometry.boundsTree=n[s],this.getMatrixAt(o,g.matrixWorld).premultiply(a),!g.geometry.boundsTree){this.getBoundingBoxAt(s,g.geometry.boundingBox),this.getBoundingSphereAt(s,g.geometry.boundingSphere);let e=i[s];g.geometry.setDrawRange(e.start,e.count)}g.raycast(e,_);for(let e=0,n=_.length;e<n;e++){let n=_[e];n.object=this,n.batchId=o,t.push(n)}_.length=0}g.geometry.boundsTree=o,g.geometry.drawRange=s,g.material=null,g.geometry=null}else h.BatchedMesh.call(this,e,t)}var b=Object.freeze([-.77982,.19496,-.59487]),x=e=>Math.max(0,Math.min(1,Number(e)||0)),S=(e,t,n)=>e+(t-e)*n,C=(e,t,n)=>{let r=x((n-e)/(t-e));return r*r*(3-2*r)},w=Math.fround,T=e=>e-Math.floor(e);function E(e,t){let n=T(w(e*w(.1031))),r=T(w(t*w(.103))),i=T(w(e*w(.0973))),a=w(w(w(n*w(r+w(33.33)))+w(r*w(i+w(33.33))))+w(i*w(n+w(33.33))));return n=w(n+a),r=w(r+a),i=w(i+a),T(w(w(n+r)*i))}function D(e,t){let n=Math.floor(e),r=Math.floor(t),i=T(e),a=T(t),o=i*i*(3-2*i),s=a*a*(3-2*a);return S(S(E(n,r),E(n+1,r),o),S(E(n,r+1),E(n+1,r+1),o),s)}function O(e,t,n){let r=0,i=.5;for(let a=0;a<5;a++){r+=i*D(e,t);let a=n?-1:1,o=e*.8-a*t*.6,s=a*e*.6+t*.8;e=o*2.03+17.3,t=s*2.03+9.7,i*=.5}return r}function k(e,t){let n=6371,r=Math.max(e,.004);return(Math.sqrt(n*n*r*r+2*n*t+t*t)-n*r)/t}function A({sunDirection:e,cloudCover:t=.12,stormMood:n=0,time:r=0,inverseRotation:i=!1}={}){let a=e?.x??e?.[0]??0,o=e?.y??e?.[1]??1,s=e?.z??e?.[2]??0;if(o<=.005)return 0;let c=C(.12,.82,t),l=1+x(n)*1.8,u=C(.005,S(.09,.028,c),o),d=(e,t)=>O(e,t,i),f=k(o,5.4),p=a*f*.46+r*.0055*l,m=s*f*.46-r*.0022*l,h=d(p*.65+2.3,m*.65+8.1)-.5,g=d(p*.65+9.4,m*.65-3.7)-.5,_=d(p*1.15+h*.65,m*.85+g*.65),v=C(S(.56,.36,c),S(.78,.62,c),_)*u*.55,y=k(o,1.8),b=a*y*1.05+r*.0085*l,w=s*y*1.05+r*.0036*l,T=d(b*.44+4.1,w*.44+7.3)-.5,E=d(b*.44-6.7,w*.44+2.9)-.5,D=b*.92+T*1.18,A=w*.92+E*1.18,j=d(D,A)*.65+d(D*2.15+11.3,A*2.15-5.8)*.35,M=C(S(.56,.34,c),S(.75,.56,c),j)*u*S(.48,.95,c);return x((1-v)*(1-M)*(1-c*.42))}function j({atmosphere:e=1,cloud:t=1,geometry:n=1,elevation:r=1}={}){return r>0?x(e)*x(t)*x(n):0}function M(e){return e<0?0:e>1?1:e}function N(e,t,n){let r=M((n-e)/(t-e));return r*r*(3-2*r)}function P(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x7fffffff);return r=(r^r>>>13)>>>0,r=Math.imul(r,0x4bf19f61)>>>0,((r^r>>>16)>>>0)/4294967296}function F(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=P(r,i,a),p=P(r+1,i,a),m=P(r,i+1,a),h=P(r+1,i+1,a),g=P(r,i,a+1),_=P(r+1,i,a+1),v=P(r,i+1,a+1),y=P(r+1,i+1,a+1),b=f+(p-f)*l,x=m+(h-m)*l,S=g+(_-g)*l,C=v+(y-v)*l;return b+(x-b)*u+(S+(C-S)*u-(b+(x-b)*u))*d}function I(e,t,n){let r=0,i=.52,a=1;for(let o=0;o<4;o++)r+=i*F(e*a,t*a,n*a),a*=2.07,i*=.48;return r}function L(e,t,n,r){let i=M(t),a=Math.exp(-Math.abs(t)*5.2),o=.165+-.05*N(0,.28,i),s=.22+(.165-.22)*N(0,.28,i),c=.305+(.255-.305)*N(0,.28,i),l=N(.18,.82,i);if(o+=(.055-o)*l,s+=(.092-s)*l,c+=(.165-c)*l,t>.01){let r=1/(t+.14),i=e*r*.55,l=n*r*.55,u=I(i*1.1+2.4,1.8,l*.9-1.7),d=I(i*2.3-u*.7,3.1,l*2+u*.6),f=N(.26,.76,u*.6+d*.4)*N(.01,.1,t),p=.55+.45*N(.32,.74,d),m=(.075+.155*p)*(1-.18*a),h=(.105+.19*p)*(1-.14*a),g=(.155+.235*p)*(1-.1*a),_=f*.78;o+=(m-o)*_,s+=(h-s)*_,c+=(g-c)*_}if(t<0){let e=1-N(-.24,0,t);o+=(.042-o)*e,s+=(.048-s)*e,c+=(.056-c)*e}r[0]=o,r[1]=s,r[2]=c}function R(e,t=256,n=128){let r=new Uint16Array(t*n*4),i=e.DataUtils.toHalfFloat,a=[0,0,0];for(let e=0;e<n;e++){let o=((e+.5)/n-.5)*Math.PI,s=Math.sin(o),c=Math.cos(o);for(let n=0;n<t;n++){let o=((n+.5)/t-.5)*Math.PI*2;L(c*Math.sin(o),s,c*Math.cos(o),a);let l=4*(n+e*t);r[l]=i(a[0]),r[l+1]=i(a[1]),r[l+2]=i(a[2]),r[l+3]=i(1)}}let o=new e.DataTexture(r,t,n,e.RGBAFormat,e.HalfFloatType);return o.mapping=e.EquirectangularReflectionMapping,o.colorSpace=e.LinearSRGBColorSpace,o.magFilter=e.LinearFilter,o.minFilter=e.LinearFilter,o.generateMipmaps=!1,o.needsUpdate=!0,o}function z(e,{isWebGPU:t=!1,clearEnvMap:n}={}){let r=n,i=R(e,256,128),a=!0,o=null,s=0,c=e.TSL??null,l=t&&c?.uniform?c.uniform(0):null,u=null,d=null,f=null;function p(e){!c&&e&&(c=e),t&&!l&&c?.uniform&&(l=c.uniform(s))}function m(){return!t||!c?.pmremTexture||!c?.mix||!c?.uniform?null:(!f&&r&&i&&(l||=c.uniform(s),u=c.pmremTexture(r),d=c.pmremTexture(i),f=c.mix(u,d,l)),f)}function h(e,t){e&&(r=e,u&&(u.value=r)),t&&(a&&=(i?.dispose?.(),!1),o=t,i=t.texture,d&&(d.value=i)),m()}function g({stormMood:e=0,cloudCover:t=.12,directSolarFactor:n=1}){let r=N(.25,.82,t);return s=M(Math.max(e,r*.88,(1-n)*(.45+.55*r))),l&&(l.value=s),s}function _(){o?.dispose?.(),a&&i?.dispose?.(),o=null,i=null,r=null,u=d=f=null}return{setTsl:p,setFiltered:h,updateMix:g,getEnvironmentNode:m,getActiveEnvMap:()=>s>=.5&&i?i:r,getClearEnvMap:()=>r,getOvercastEnvMap:()=>i,getOvercastMix:()=>s,dispose:_}}var B=b;function V(e){return e<0?0:e>1?1:e}function H(e,t,n){let r=V((n-e)/(t-e));return r*r*(3-2*r)}function U(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x7fffffff);return r=(r^r>>>13)>>>0,r=Math.imul(r,0x4bf19f61)>>>0,((r^r>>>16)>>>0)/4294967296}function W(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=U(r,i,a),p=U(r+1,i,a),m=U(r,i+1,a),h=U(r+1,i+1,a),g=U(r,i,a+1),_=U(r+1,i,a+1),v=U(r,i+1,a+1),y=U(r+1,i+1,a+1),b=f+(p-f)*l,x=m+(h-m)*l,S=g+(_-g)*l,C=v+(y-v)*l,w=b+(x-b)*u;return w+(S+(C-S)*u-w)*d}function G(e,t,n){let r=0,i=.52,a=1;for(let o=0;o<4;o++)r+=i*W(e*a,t*a,n*a),a*=2.07,i*=.48;return r}function K(e,t,n,r,i,a,o,s,c=!0){let l=e*r+t*i+n*a,u=Math.max(0,l),d=Math.exp(-Math.abs(t)*6.8),f=V(t),p=V(-l*.5+.5),m=.42-.16*p,h=.25-.06*p,g=.26+.08*p,_=1.05-.38*p,v=.48-.16*p,y=.16+.08*p,b=H(0,.26,f),x=H(.18,.8,f),S=_+(m-_)*b,C=v+(h-v)*b,w=y+(g-y)*b;S+=(.055-S)*x,C+=(.115-C)*x,w+=(.245-w)*x;let T=u**8*(.24+.5*d);if(c){let e=u**90*.52,t=u**660*1.15,n=H(.99982,.99993,l)*4.2;S+=T*.92+e*.98+t*1.08+n*1,C+=T*.44+e*.58+t*.74+n*.84,w+=T*.12+e*.18+t*.36+n*.52}else S+=T*.18*.92,C+=T*.18*.44,w+=T*.18*.12;if(o&&t>.012){let r=1/(t+.11),i=e*r*.52,a=n*r*.52,o=G(i*1.15+3.1,1.4,a*.78-2.2),s=G(i*2.6-o*.85,3.7,a*1.95+o*.65),c=H(.47,.79,o*.58+s*.48)*H(.015,.12,t)*(1-H(.48,.86,t));if(c>.001){let e=u**1.75*(.42+.58*(1-H(.46,.72,s))),t=.22+1.02*e+.18*d,n=.14+.52*e+.09*d,r=.15+.18*e+.04*d,i=c*.64;S=S*(1-i)+t*i,C=C*(1-i)+n*i,w=w*(1-i)+r*i}}if(t<0){let e=1-H(-.22,0,t),n=.135+.045*u**4,r=.095+.025*u**4;S=S*(1-e)+n*e,C=C*(1-e)+r*e,w=w*(1-e)+.068*e}s[0]=S,s[1]=C,s[2]=w}function ee(e,t,n=1024,r=512){let i=new Uint16Array(n*r*4),a=e.DataUtils.toHalfFloat,o=[0,0,0],s=t.x,c=t.y,l=t.z;for(let e=0;e<r;e++){let t=((e+.5)/r-.5)*Math.PI,u=Math.sin(t),d=Math.cos(t);for(let t=0;t<n;t++){let r=((t+.5)/n-.5)*Math.PI*2;K(d*Math.sin(r),u,d*Math.cos(r),s,c,l,!0,o,!1);let f=4*(t+e*n);i[f]=a(Math.min(o[0],24)),i[f+1]=a(Math.min(o[1],24)),i[f+2]=a(Math.min(o[2],24)),i[f+3]=a(1)}}let u=new e.DataTexture(i,n,r,e.RGBAFormat,e.HalfFloatType);return u.mapping=e.EquirectangularReflectionMapping,u.colorSpace=e.LinearSRGBColorSpace,u.magFilter=e.LinearFilter,u.minFilter=e.LinearFilter,u.generateMipmaps=!1,u.needsUpdate=!0,u}function q(e){let t=V(e*(2.51*e+.03)/(e*(2.43*e+.59)+.14)),n=t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055;return Math.round(V(n)*255)}function te(e,t,n=1024,r=512){let i=new Uint8Array(n*r*4),a=[0,0,0],o=t.x,s=t.y,c=t.z;for(let e=0;e<r;e++){let t=(1-(e+.5)/r)*Math.PI,l=Math.sin(t),u=Math.cos(t);for(let t=0;t<n;t++){let r=(t+.5)/n*Math.PI*2;K(-Math.cos(r)*l,u,Math.sin(r)*l,o,s,c,!0,a,!1);let d=4*(t+e*n);i[d]=q(a[0]*1.08),i[d+1]=q(a[1]*1.08),i[d+2]=q(a[2]*1.08),i[d+3]=255}}let l=new e.DataTexture(i,n,r,e.RGBAFormat,e.UnsignedByteType);return l.colorSpace=e.SRGBColorSpace,l.wrapS=e.RepeatWrapping,l.wrapT=e.ClampToEdgeWrapping,l.magFilter=e.LinearFilter,l.minFilter=e.LinearMipmapLinearFilter,l.generateMipmaps=!0,l.needsUpdate=!0,l}var ne=`
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
  }
`,re=`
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
    vec3 horStorm = mix(vec3(0.14, 0.20, 0.30), vec3(0.44, 0.25, 0.13), clamp(pow(sunCos, 1.8) * 0.72 + 0.18, 0.0, 1.0) * smoothstep(0.12, 0.55, sunVis));

    vec3 zenith = mix(zenithClear, zenithStorm, clamp(overcast * 0.65 + storm * 0.55, 0.0, 1.0));
    vec3 midSky = mix(midClear, mix(vec3(0.20, 0.27, 0.38), midStorm, storm), clamp(overcast * 0.68 + storm * 0.52, 0.0, 1.0));
    vec3 horCol = mix(horClear, horMist, haze * 0.62);
    horCol = mix(horCol, horStorm, storm * 0.82);

    vec3 col = mix(horCol, midSky, smoothstep(0.0, 0.26, up));
    col = mix(col, zenith, smoothstep(0.18, 0.80, up));

    // Physical Mie forward scattering + crisp ~0.75 deg HDR setting sun modulated by cloud occlusion
    float mieBroad = pow(sunCos, 8.0) * (0.24 + 0.50 * horizon) * (0.14 * (1.0 - storm) + 0.86 * sunDiscVis);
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
`;function J(e=r,t=null,n={}){let i=e||r,a=!!t?.isWebGPURenderer,o=new i.Vector3,s=n.sunDir??B;Array.isArray(s)?o.set(s[0],s[1],s[2]):s?.isVector3?o.copy(s):o.set(...B),o.lengthSq()<1e-6&&o.set(...B),o.normalize();let c=new i.Group;c.name=`Track · sunset sky rig`;let l=[],u=[],d=[],f=!1,p=new WeakMap;function h(e){if(!e||typeof e.wgslFn!=`function`)return null;let t=p.get(e);if(t)return t;let n=e.wgslFn(`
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
`,[r,i,a]),p.set(e,t),t}function g(e,t,n){let{Fn:r,float:i,vec3:a,vec4:o,clamp:s,mix:c,smoothstep:l,max:u,abs:d,exp:f,pow:p,dot:m,length:g,normalize:_,positionLocal:v,cameraPosition:y,cameraViewMatrix:b,cameraProjectionMatrix:x,varyingProperty:S,uniform:C}=t,w=h(t),T=C(n.clone()),E=C(0),D=C(0),O=C(new e.Vector3(0,0,1)),k=C(.12),A=C(1),j=C(0),M=C(0),N=new e.MeshBasicNodeMaterial({name:`Track · sunset sky dome (WebGPU TSL HDR)`,side:e.BackSide,depthWrite:!1,depthTest:!0,depthFunc:e.LessEqualDepth,fog:!1,toneMapped:!1}),P=S(`vec3`,`vSunsetSkyDir`);return N.vertexNode=r(()=>{P.assign(v);let e=y.add(v),t=x.mul(b).mul(o(e,1)).toVar();return o(t.x,t.y,t.w.mul(.999999),t.w)})(),N.colorNode=r(()=>{let e=_(P).toVar(),t=_(O).toVar(),n=m(e,t).toVar(),r=e.sub(t.mul(n)).toVar(),o=u(i(1e-4),g(r)).toVar(),h=D.mul(.36).mul(f(o.mul(-2.2))).mul(l(-.2,.72,n)).toVar(),v=_(e.sub(r.div(o).mul(h))).toVar(),y=_(T).toVar(),b=m(v,y).toVar(),x=u(i(0),b).toVar(),S=u(x,i(1e-4)).toVar(),C=s(v.y,0,1).toVar(),N=f(d(v.y).negate().mul(6.8)).toVar(),F=s(b.negate().mul(.5).add(.5),0,1).toVar(),I=l(.12,.82,k).toVar(),L=s(A,0,1).toVar(),R=s(j,0,1).toVar(),z=s(M,0,1).toVar(),B=L.mul(i(1).sub(I.mul(.42))).toVar(),V=u(B,i(1e-4)).toVar(),H=a(.055,.115,.245),U=a(i(.42).sub(F.mul(.16)),i(.25).sub(F.mul(.06)),i(.26).add(F.mul(.08))),W=a(i(1.05).sub(F.mul(.38)),i(.48).sub(F.mul(.16)),i(.16).add(F.mul(.08))),G=s(I.mul(.65).add(R.mul(.55)),0,1).toVar(),K=c(H,a(.055,.092,.165),G),ee=c(a(.2,.27,.38),a(.115,.165,.255),R),q=c(U,ee,s(I.mul(.68).add(R.mul(.52)),0,1)),te=c(a(.28,.36,.46),a(.58,.38,.24),l(.4,.88,L)),ne=c(a(.14,.2,.3),a(.44,.25,.13),s(p(S,i(1.8)).mul(.72).add(.18),0,1).mul(l(.12,.55,L))),re=c(c(W,te,z.mul(.62)),ne,R.mul(.82)),J=c(re,q,l(0,.26,C)).toVar();J.assign(c(J,K,l(.18,.8,C))),J.addAssign(a(.62,.3,.1).mul(N.mul(i(1).sub(F.mul(.4))).mul(.5)).mul(i(1).sub(R.mul(.82))).mul(i(.22).add(L.mul(.78))));let Y=p(S,i(8)).mul(i(.24).add(N.mul(.5))).mul(i(.14).mul(i(1).sub(R)).add(B.mul(.86))).toVar(),ie=p(S,i(90)).mul(.52).mul(p(V,i(1.15))).toVar(),ae=p(S,i(660)).mul(1.15).mul(p(V,i(1.45))).toVar(),X=l(.99982,.99993,b).mul(4.2).mul(p(V,i(1.85))).toVar();J.addAssign(a(.92,.44,.12).mul(Y)),J.addAssign(a(.98,.58,.18).mul(ie)),J.addAssign(a(1.08,.74,.36).mul(ae)),J.addAssign(a(1,.84,.52).mul(X)),w&&J.assign(w({baseCol:J,d:v,sunDir:y,time:E,overcast:I,storm:R,sunVis:L,horizon:N}));let oe=c(a(.24,.32,.42),a(.56,.37,.23),l(.45,.9,L)),se=c(a(.16,.23,.33),a(.42,.24,.12),p(S,i(2.2)).mul(.65)),ce=c(oe,se,R.mul(.8)),Z=s(f(d(v.y).negate().mul(c(i(12),i(8.2),R))).mul(z).mul(.56),0,.72);J.assign(c(J,ce,Z));let le=l(-.18,0,v.y).oneMinus().toVar(),ue=a(i(.105).add(p(S,i(4)).mul(.038)),i(.075).add(p(S,i(4)).mul(.02)),i(.055)),de=c(ue,a(.055,.066,.082),s(z.mul(.45).add(R.mul(.75)),0,1));return J.assign(c(J,de,le)),J})(),{domeMat:N,skyUniforms:{uSunDir:T,uTime:E,uWarp:D,uWarpDir:O,uCloudCover:k,uSunVisibility:A,uStormMood:j,uFogHaze:M}}}let _=n.domeRadius??80,v=new i.SphereGeometry(_,48,32);l.push(v);let y,b=null,x=null;if(!a)b={uSunDir:{value:o.clone()},uTime:{value:0},uWarp:{value:0},uWarpDir:{value:new i.Vector3(0,0,1)},uCloudCover:{value:.12},uSunVisibility:{value:1},uStormMood:{value:0},uFogHaze:{value:0}},y=new i.ShaderMaterial({name:`Track · sunset sky dome (GLSL)`,side:i.BackSide,depthWrite:!1,depthTest:!1,fog:!1,uniforms:b,vertexShader:ne,fragmentShader:re});else{let e=n.tsl||i.TSL;if(i.MeshBasicNodeMaterial&&e?.Fn&&e?.cameraPosition&&e?.positionLocal){let t=g(i,e,o);y=t.domeMat,b=t.skyUniforms}else x=te(i,o,1024,512),d.push(x),y=new i.MeshBasicMaterial({name:`Track · sunset sky dome (WebGPU)`,map:x,color:new i.Color(0xffffff),side:i.BackSide,depthWrite:!1,depthTest:!0,depthFunc:i.LessEqualDepth,fog:!1,toneMapped:!1})}u.push(y);let S=new i.Mesh(v,y);S.name=`Track · sunset sky dome`,S.frustumCulled=!1,S.renderOrder=-1e3;let C=new i.Vector3;S.onBeforeRender=(e,t,n)=>{n&&(n.getWorldPosition(C),S.position.copy(C),S.updateMatrixWorld(),S.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,S.matrixWorld))},c.add(S);let w=n.shadowRange??14,T=n.shadowSize??2048,E=n.sunDistance??110,D=new i.DirectionalLight(n.sunColor??0xffb460,n.sunIntensity??2.95);D.name=`Track · sunset sun`,D.userData.solarEmitter=!0,D.castShadow=n.castShadow!==!1,D.shadow.mapSize.set(T,T),D.shadow.camera.left=-w,D.shadow.camera.right=w,D.shadow.camera.top=w,D.shadow.camera.bottom=-w,D.shadow.camera.near=Math.max(2,E-55),D.shadow.camera.far=E+55,D.shadow.camera.updateProjectionMatrix(),D.shadow.bias=-18e-5,D.shadow.normalBias=.01,D.shadow.radius=3,D.target.name=`Track · sunset sun target`,c.add(D,D.target);let O=new i.HemisphereLight(n.hemiSkyColor??0xd2e0f5,n.hemiGroundColor??7231042,n.hemiIntensity??1.68);O.name=`Track · sunset hemisphere bounce`,c.add(O);let k=new i.DirectionalLight(n.rimColor??0xffca96,n.rimIntensity??0);k.name=`Track · twilight rim bounce`,k.castShadow=!1,k.position.copy(o).multiplyScalar(-50),k.position.y=Math.max(26,Math.abs(k.position.y)+20),c.add(k);let M=new i.Color(n.fogColor??0xc48256),N=n.fogDensity??34e-5,P=new i.FogExp2(M.getHex(),N),F=null,I=ee(i,o,1024,512),L=!0,R=z(i,{isWebGPU:a,clearEnvMap:I});n.tsl&&R.setTsl(n.tsl);let U=(async()=>{if(t&&!f){if(a){let e=null;if(!b||!R.getEnvironmentNode())try{if(e=await m(()=>import(`./three.webgpu-N7FzdSND.js`),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url),R.setTsl(e?.TSL),!b&&!f&&e?.MeshBasicNodeMaterial&&e?.TSL?.Fn){let t=g(e,e.TSL,o),n=y;y=t.domeMat,b=t.skyUniforms,S.material=y,u.push(y),n?.dispose?.(),x&&=(x.dispose(),null),Ee()}}catch{}if(t.hasInitialized&&!t.hasInitialized())return;let n=t.getMRT?.()??null,r=t.getRenderTarget?.()??null,a=t.getActiveCubeFace?.()??0,s=t.getActiveMipmapLevel?.()??0,c=t.toneMapping,l=null;try{let{PMREMGenerator:n}=e??await m(()=>import(`./three.webgpu-N7FzdSND.js`),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url);if(f)return;if(t.setMRT?.(null),t.setRenderTarget?.(null),t.toneMapping=i.NoToneMapping,l=new n(t),await l.compileEquirectangularShader(),f){l.dispose();return}let r=l.fromEquirectangular(I),a=l.fromEquirectangular(R.getOvercastEnvMap());if(f){r.dispose(),a.dispose();return}L&&=(I.dispose(),!1),F=r,I=r.texture,R.setFiltered(r.texture,a)}catch(e){console.warn(`Track sunset-sky: WebGPU PMREM prefilter fallback`,e)}finally{l?.dispose(),t.toneMapping=c,t.setMRT?.(n),t.setRenderTarget?.(r,a,s)}}else if(typeof i.PMREMGenerator==`function`&&t.isWebGLRenderer){let e=null;try{e=new i.PMREMGenerator(t);let n=e.fromEquirectangular(I),r=e.fromEquirectangular(R.getOvercastEnvMap());L&&=(I.dispose(),!1),F=n,I=n.texture,R.setFiltered(n.texture,r)}catch(e){console.warn(`Track sunset-sky: WebGL PMREM prefilter fallback`,e)}finally{e?.dispose()}}}})(),W=new i.Vector3,G=new i.Vector3,K=new i.Vector3,q=new i.Vector3(0,1,0),J=new i.Vector3,Y=new i.Color(2038316),ie=new i.Color(0xffffff),ae=new i.Color(4142676),X=new i.Color(5398642),oe=D.color.clone(),se=O.color.clone(),ce=O.groundColor.clone(),Z=k.color.clone(),le=D.intensity,ue=O.intensity,de=k.intensity,fe=new i.Color(0xffbf7a),pe=new i.Color(0x98b4d2),me=new i.Color(8299727),he=new i.Color(3813928),ge=new i.Color(6851252),_e=new i.Color(5400448),ve=new i.Color(0xb88662),ye=new i.Color(4018536),be=new i.Color,xe=new i.Color,Se=new i.Color,Q={cloudCover:.12,sunVisibility:1,fogFactor:0,rainIntensity:0,wetness:0,stormMood:0},Ce=0,we=0,$=1;function Te(){$=A({sunDirection:o,cloudCover:Q.cloudCover,stormMood:Q.stormMood,time:we,inverseRotation:!a});let e=j({atmosphere:Q.sunVisibility,cloud:$,elevation:o.y});D.intensity=le*e*(1-.72*Ce),R.updateMix({stormMood:Q.stormMood,cloudCover:Q.cloudCover,directSolarFactor:e})}function Ee(){let e=Q.cloudCover,t=Q.sunVisibility,n=Q.fogFactor,r=Q.stormMood,i=Q.wetness,a=Ce;b?(b.uCloudCover.value=e,b.uSunVisibility.value=t,b.uStormMood.value=r,b.uFogHaze.value=n,b.uWarp.value=a):y?.color&&(Se.copy(ie).lerp(X,r*.5),y.color.copy(Se).lerp(ae,a*.88)),Te(),D.color.copy(oe).lerp(fe,r*.85),O.color.copy(se).lerp(pe,n*.55).lerp(me,r*.85),O.groundColor.copy(ce).lerp(he,V(i*.72+r*.28)),O.intensity=ue*(1-.19*r+.04*n*(1-r))*(1-.55*a),k.color.copy(Z).lerp(ge,r*.82),k.intensity=de*(1+.1*r)*(1+.7*a);let o=N+n*86e-5+r*24e-5;P.density=o*(1+2.6*a);let s=H(.55,.9,t);be.copy(_e).lerp(ve,s),xe.copy(M).lerp(be,n*.82).lerp(ye,r*.82),P.color.copy(xe).lerp(Y,a*.85)}function De(e=null){if(!e)Q.cloudCover=.12,Q.sunVisibility=1,Q.fogFactor=0,Q.rainIntensity=0,Q.wetness=0,Q.stormMood=0;else{let t=V(Number.isFinite(e.cloudCover)?e.cloudCover:.12),n=V(Number.isFinite(e.sunVisibility)?e.sunVisibility:1),r=V(Number.isFinite(e.fogFactor)?e.fogFactor:0),i=V(Number.isFinite(e.rainIntensity)?e.rainIntensity:0),a=V(Number.isFinite(e.wetness)?e.wetness:0),o=V(i*.74+Math.max(0,t-.5)*.65);Q.cloudCover=t,Q.sunVisibility=n,Q.fogFactor=r,Q.rainIntensity=i,Q.wetness=a,Q.stormMood=o}Ee()}function Oe(e){W.copy(e),G.crossVectors(q,o),G.lengthSq()<1e-4?G.set(1,0,0):G.normalize(),K.crossVectors(o,G).normalize();let t=w*2/Math.max(1,T),n=Math.round(W.dot(G)/t)*t,r=Math.round(W.dot(K)/t)*t,i=Math.round(W.dot(o)/t)*t;J.set(0,0,0).addScaledVector(G,n).addScaledVector(K,r).addScaledVector(o,i),D.target.position.copy(J),D.position.copy(J).addScaledVector(o,E),D.target.updateMatrixWorld(),D.updateMatrixWorld()}Oe(W);function ke(e){Array.isArray(e)?o.set(e[0],e[1],e[2]):e?.isVector3&&o.copy(e),o.lengthSq()>1e-6&&o.normalize(),b&&b.uSunDir.value.copy(o),Te(),k.position.copy(o).multiplyScalar(-50),k.position.y=Math.max(26,Math.abs(k.position.y)+20),Oe(D.target.position)}function Ae(e=0,t=null){Ce=V(e),b&&(t?.isVector3?b.uWarpDir.value.copy(t).normalize():Array.isArray(t)&&b.uWarpDir.value.set(t[0],t[1],t[2]).normalize()),Ee()}function je(e,t=0,n=null){f||(b&&(b.uTime.value=t),we!==t&&(we=t,Te()),n&&(Array.isArray(n)?W.set(n[0],n[1],n[2]):W.copy(n),S.position.copy(W),Oe(W)))}Ee();function Me(){if(!f){f=!0,c.removeFromParent();for(let e of l)e.dispose();for(let e of u)e.dispose();for(let e of d)e.dispose();F?.dispose(),L&&I?.dispose(),R.dispose(),F=null,I=null}}return{root:c,sunLight:D,get solarCloudTransmission(){return $},hemiLight:O,rimLight:k,sunDirection:o,fog:P,ready:U,getEnvMap:R.getActiveEnvMap,getClearEnvMap:R.getClearEnvMap,getOvercastEnvMap:R.getOvercastEnvMap,getEnvironmentNode:R.getEnvironmentNode,getEnvOvercastMix:R.getOvercastMix,setSunDirection:ke,updateShadowCenter:Oe,setWeather:De,setWarp:Ae,update:je,dispose:Me}}function Y(e){let t=e?.attributes?.position,n=e?.index;if(!t||t.count<3||!n||n.count<6)return 0;let r=n.array,i=e.attributes.uv,a=e.groups?.length?e.groups:[{start:0,count:r.length,materialIndex:0}],o=new Map,s=[],c=new Int32Array(t.count);for(let e=0;e<t.count;e++){let n=[t.getX(e),t.getY(e),t.getZ(e)],r=n.join(`,`),i=o.get(r);i===void 0&&(i=s.length,o.set(r,i),s.push(n)),c[e]=i}let l=[],u=[],d=0,f=(e,t)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],p=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],m=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];for(let e of a){let t=l.length,n=[],a=new Set,o=new Map,h=Math.min(r.length,e.start+e.count);for(let t=e.start;t+2<h;t+=3){let e=[r[t],r[t+1],r[t+2]],i=e.map(e=>c[e]),s=[...i].sort((e,t)=>e-t).join(`,`);if(a.has(s)){d++;continue}a.add(s);let l=n.length;n.push({vs:e,p:i});for(let e=0;e<3;e++){let t=i[e],n=i[(e+1)%3];if(t===n)continue;let r=t<n?t+`,`+n:n+`,`+t,a=o.get(r);a||(a={x:t,y:n,ts:[]},o.set(r,a)),a.ts.push(l)}}let g=new Map,_=new Set;function v(e,t,r,a){let o=n[e],c=n[t],l=o.p.find(e=>e!==r&&e!==a),u=c.p.find(e=>e!==r&&e!==a);if(l===void 0||u===void 0||l===u)return null;let d=f(s[r],s[a]),h=f(s[r],s[l]),g=f(s[r],s[u]),_=p(d,h),v=p(d,g),y=Math.hypot(..._),b=Math.hypot(...v);if(y<1e-8||b<1e-8||m(_,v)>=0||Math.abs(m(_,g))/y>1e-4)return null;let x=!0;if(i)for(let e of[r,a]){let t=o.vs[o.p.indexOf(e)],n=c.vs[c.p.indexOf(e)];(Math.abs(i.getX(t)-i.getX(n))>1e-5||Math.abs(i.getY(t)-i.getY(n))>1e-5)&&(x=!1)}return{key:[r,a,l,u].sort((e,t)=>e-t).join(`,`),pair:{ti:e,tj:t,x:r,y:a,continuous:x}}}for(let{x:e,y:t,ts:n}of o.values())if(!(n.length<2))for(let r=0;r<n.length;r++)for(let i=r+1;i<n.length;i++){let a=v(n[r],n[i],e,t);if(!a)continue;let{key:o,pair:s}=a,c=g.get(o);if(!c){g.set(o,[s]);continue}let l=c.find(n=>n.x!==e&&n.x!==t&&n.y!==e&&n.y!==t&&n.ti!==s.ti&&n.tj!==s.ti&&n.ti!==s.tj&&n.tj!==s.tj);if(!l){c.push(s);continue}if([l.ti,l.tj,s.ti,s.tj].some(e=>_.has(e)))continue;let u=s.continuous===l.continuous?Math.min(s.ti,s.tj)<Math.min(l.ti,l.tj)?l:s:s.continuous?l:s;_.add(u.ti),_.add(u.tj),d+=2}for(let e=0;e<n.length;e++)_.has(e)||l.push(...n[e].vs);u.push({start:t,count:l.length-t,materialIndex:e.materialIndex})}if(d){let t=r.constructor;if(e.setIndex(new n.constructor(new t(l),1)),e.groups?.length){e.clearGroups();for(let t of u)e.addGroup(t.start,t.count,t.materialIndex)}}return d}function ie(e,t){if(!e)return null;if(!e.isInterleavedBufferAttribute&&!e.normalized&&e.itemSize===t&&e.array instanceof Float32Array)return e.array.slice();let n=new Float32Array(e.count*t);for(let r=0;r<e.count;r++)n[r*t]=e.getX(r),n[r*t+1]=e.getY(r),t===3&&(n[r*t+2]=e.getZ(r));return n}async function ae(e){let t=[...new Set(e)].filter(e=>e?.attributes?.position&&e.index);if(!t.length)return 0;let n=null;try{typeof Worker<`u`&&(n=new Worker(new URL(new URL(`foliage-card-worker-C_13uUpY.js`,import.meta.url).href,``+import.meta.url),{type:`module`}))}catch{}let r=0;try{for(let e of t){if(!n){r+=Y(e);continue}let t=ie(e.attributes.position,3),i=ie(e.attributes.uv,2),a=e.index.array.slice();try{let o=await new Promise((r,o)=>{let s=setTimeout(()=>o(Error(`Foliage preparation worker timed out`)),15e3),c=e=>t=>{clearTimeout(s),e(t)},l=c(r),u=c(o);n.onmessage=({data:e})=>e.error?u(Error(e.error)):l(e),n.onerror=e=>u(e.error??Error(e.message)),n.onmessageerror=()=>u(Error(`Foliage worker response could not be decoded`));try{n.postMessage({positions:t,uvs:i,indices:a,groups:e.groups},[t.buffer,a.buffer,...i?[i.buffer]:[]])}catch(e){u(e)}});if(o.removed&&(e.setIndex(new e.index.constructor(o.indices,1)),e.groups?.length)){e.clearGroups();for(let t of o.groups)e.addGroup(t.start,t.count,t.materialIndex)}r+=o.removed}catch{n.terminate(),n=null,r+=Y(e)}}}finally{n?.terminate()}return r}var X=`./`,oe=`${X}assets/track/circuit.glb`,se=`${X}assets/track/circuit-collider.glb`,ce={asphaltNormal:`${X}assets/yard/asphalt-normal.webp`,asphaltOrm:`${X}assets/yard/asphalt-orm.webp`,spallNormal:`${X}assets/architecture/spall-normal.webp`,spallOrm:`${X}assets/architecture/spall-orm.webp`,clayNormal:`${X}assets/architecture/clay-normal.webp`,clayOrm:`${X}assets/architecture/clay-orm.webp`};function Z(e=``,t=``){let n=`${t} ${e}`.toLowerCase();return/(kerb|curb|rumble|vibrador|zebra|redwhite)/.test(n)?`kerb`:/(gravel|sand|trap|bunker|pebble)/.test(n)?`gravel`:/(grass|turf|lawn|meadow|terrain|hill|ground|dirt|soil|mud|field)/.test(n)?`grass`:/(wall|barrier|guard|rail|armco|tire|tyre|fence|concrete_wall|pitwall|pit_wall|building|stand|garage|bridge|tower|gantry)/.test(n)?`wall`:/(pit_lane|pitlane|pit_road|pitroad|pit_asphalt|pitasphalt|pit_exit|pit_entry|pit__)/.test(n)?`pit`:(/(asphalt|tarmac|road|track|groove|circuit|pavement|street|line|start|finish|grid|runoff)/.test(n),`asphalt`)}function le(e=``,t=``){let n=`${e} ${t}`.toLowerCase();return/(ferris|wheel|groove|tree|foliage|leaf|leaves|bush|shrub|crowd|spectator|flag|banner|sky|cloud|lamp_glow|light_cone|balloon|wire|cable|antenna|sign_board|billboard|overhead|gantry_top)/.test(n)}function ue(e,t=``,n=``){if(e===`asphalt`||e===`pit`||e===`kerb`||e===`gravel`||e===`grass`)return!0;let r=`${t} ${n}`.toLowerCase();return/(road|asphalt|track|groove|kerb|curb|grass|gravel|terrain|ground)/.test(r)}function de(e){return e?e.isWebGPURenderer?Math.min(16,e.getMaxAnisotropy?.()||e.capabilities?.getMaxAnisotropy?.()||16):Math.min(16,e.capabilities?.getMaxAnisotropy?.()||8):16}function fe(e,t,n){let r=[t.map,t.normalMap,t.roughnessMap,t.metalnessMap,t.aoMap,t.bumpMap,t.alphaMap,t.emissiveMap];for(let t of r)t&&(t.generateMipmaps=!0,t.minFilter=e.LinearMipmapLinearFilter,t.magFilter=e.LinearFilter,t.anisotropy=Math.max(t.anisotropy||1,n),t.needsUpdate=!0)}function pe(e,t){if(typeof document>`u`&&typeof ImageBitmap>`u`)return{maps:{},dispose(){}};let n=new e.TextureLoader,r={},i=[];for(let[a,o]of Object.entries(ce)){let s=n.load(o,void 0,void 0,()=>{});s.wrapS=e.RepeatWrapping,s.wrapT=e.RepeatWrapping,s.colorSpace=e.NoColorSpace,s.anisotropy=t,s.generateMipmaps=!0,s.minFilter=e.LinearMipmapLinearFilter,s.magFilter=e.LinearFilter,r[a]=s,i.push(s)}return{maps:r,dispose(){for(let e of i)e.dispose()}}}function me(e=r,t=!1){let n=e||r;return t&&n.TSL?.uniform?{uTrackWetness:n.TSL.uniform(0),uTrackPuddles:n.TSL.uniform(0),uTrackRain:n.TSL.uniform(0),uTrackWeatherTime:n.TSL.uniform(0),uTrackSkyReflectCol:n.TSL.uniform(new n.Vector3(.24,.32,.45)),uTrackSunVis:n.TSL.uniform(1)}:{uTrackWetness:{value:0},uTrackPuddles:{value:0},uTrackRain:{value:0},uTrackWeatherTime:{value:0},uTrackSkyReflectCol:{value:new n.Vector3(.24,.32,.45)},uTrackSunVis:{value:1}}}function he(e,t,n,r,i,a=null){if(!r||!i||t.userData?.__trackDetailPbr)return;t.userData={...t.userData||{},__trackDetailPbr:n};let o=`track-detail-v4:${n}`,s=t.onBeforeCompile,c=typeof t.customProgramCacheKey==`function`&&t.customProgramCacheKey!==e.Material.prototype.customProgramCacheKey?t.customProgramCacheKey():``;t.customProgramCacheKey=()=>`${c}:${o}`;let l=n===`asphalt`?[2.35,.21,.042,.88,.84,.96,.2,0]:n===`gravel`?[2.63,.417,.065,.92,.84,.98,.24,0]:n===`grass`?[1.65,.286,.0526,.68,.86,.98,.2,0]:n===`kerb`?[.68,.13,.045,.48,.72,.92,.14,0]:[.58,.11,.036,.78,.72,.96,.22,1],u=l[7]>.5,d=n===`asphalt`||n===`kerb`,f=u?`(abs(vTrackWNorm.x) > abs(vTrackWNorm.z) ? vTrackWPos.zy : vTrackWPos.xy)`:`vTrackWPos.xz`,m=n===`asphalt`?`
        diffuseColor.rgb *= mix(1.0, 0.56, twDamp) * mix(1.0, 0.74, twPuddle);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.97, 0.98, 1.00), twDamp * 0.20);`:n===`kerb`?`
        diffuseColor.rgb *= mix(1.0, 0.68, twDamp);`:`
        diffuseColor.rgb *= mix(1.0, 0.78, clamp(uTrackWetness, 0.0, 1.0) * 0.85);`,h=n===`asphalt`?`
        float dryRough = clamp(mix(${l[4].toFixed(3)}, ${l[5].toFixed(3)}, detailRough), 0.84, 0.96);
        float dampRough = mix(dryRough, 0.58 + detailRough * 0.12, twDamp);
        float farWetAA = smoothstep(45.0, 160.0, twCamDist) * 0.08;
        float puddleRough = 0.075 + farWetAA * 0.45 + twRippleEnv * 0.025;
        roughnessFactor = mix(dampRough, puddleRough, twPuddle);`:n===`kerb`?`
        float dryRough = clamp(mix(${l[4].toFixed(3)}, ${l[5].toFixed(3)}, detailRough), 0.45, 0.99);
        float dampRough = mix(dryRough, 0.28 + detailRough * 0.08, twDamp);
        roughnessFactor = mix(dampRough, 0.12, twPuddle * 0.70);`:`
        float dryRough = clamp(mix(${l[4].toFixed(3)}, ${l[5].toFixed(3)}, detailRough), 0.45, 0.99);
        roughnessFactor = mix(dryRough, ${n===`wall`?`0.44`:n===`gravel`?`0.56`:`0.60`}, clamp(uTrackWetness, 0.0, 1.0) * 0.85);`,g=n===`grass`?`
        // Multi-scale organic Ardennes meadow breakup (3.5m + 19m rotated olive / dry-gold / deep-green)
        float meadowA = trackMacroNoise(twBase * ${l[1].toFixed(4)});
        float meadowB = trackMacroNoise(trackRotUV(twBase) * ${l[2].toFixed(4)} + vec2(7.3, 13.1));
        vec3 dryGold = diffuseColor.rgb * vec3(1.16, 1.04, 0.76);
        vec3 deepPine = diffuseColor.rgb * vec3(0.76, 0.88, 0.74);
        vec3 oliveMid = diffuseColor.rgb * vec3(0.96, 1.02, 0.84);
        vec3 meadowCol = mix(deepPine, oliveMid, smoothstep(0.22, 0.78, meadowA));
        meadowCol = mix(meadowCol, dryGold, smoothstep(0.45, 0.88, meadowB) * 0.62);
        diffuseColor.rgb = meadowCol * detailAO;${m}`:n===`gravel`?`
        // Loose mineral stone/pebble tonal & crevice variation (never flat beige mud!)
        float pebbleTone = mix(ormFine.r, ormMid.g, 0.45);
        float driftPatch = trackMacroNoise(trackRotUV(twBase) * ${l[2].toFixed(4)});
        vec3 warmStone = vec3(1.10, 1.04, 0.94);
        vec3 coolSlate = vec3(0.78, 0.80, 0.84);
        diffuseColor.rgb *= mix(coolSlate, warmStone, smoothstep(0.25, 0.78, pebbleTone))
          * mix(0.86, 1.08, driftPatch) * detailAO;${m}`:n===`asphalt`?`
        // Non-repeating bitumen weathering + subtle rubber-line darkening + tar micro-cracks
        float macroWear = trackMacroNoise(trackRotUV(twBase) * ${l[2].toFixed(4)});
        float crack = smoothstep(0.18, 0.04, abs(ormMid.r - 0.5) + 0.14 * (ormFine.r - 0.5));
        diffuseColor.rgb *= detailAO * mix(0.84, 1.08, macroWear) * (1.0 - 0.14 * crack);${m}`:`
        // Weathered concrete / painted kerb mortar & stain variation
        float stain = trackMacroNoise(trackRotUV(twBase) * ${l[2].toFixed(4)} + vec2(3.1, 9.7));
        diffuseColor.rgb *= detailAO * mix(0.82, 1.08, stain);${m}`,_=a||{uTrackWetness:{value:0},uTrackPuddles:{value:0},uTrackRain:{value:0},uTrackWeatherTime:{value:0},uTrackSkyReflectCol:{value:new e.Vector3(.72,.82,.94)},uTrackSunVis:{value:1}};t.onBeforeCompile=function(e,t){s?.call(this,e,t),e.uniforms.uTrackDetailNorm={value:r},e.uniforms.uTrackDetailOrm={value:i},e.uniforms.uTrackWetness=_.uTrackWetness,e.uniforms.uTrackPuddles=_.uTrackPuddles,e.uniforms.uTrackRain=_.uTrackRain,e.uniforms.uTrackWeatherTime=_.uTrackWeatherTime,e.uniforms.uTrackSkyReflectCol=_.uTrackSkyReflectCol,e.uniforms.uTrackSunVis=_.uTrackSunVis,e.vertexShader=`varying vec3 vTrackWPos; varying vec3 vTrackWNorm;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
      vec4 twPos = modelMatrix * vec4(transformed, 1.0);
      vTrackWPos = twPos.xyz;
      vTrackWNorm = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=`
      ${p}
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
        float twPuddle = ${d?`sw_depth(vTrackWPos.xz, twPudIn)`:`0.0`};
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
        ${g}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        float detailRough = mix(ormFine.g, ormMid.g, 0.48);
        ${h}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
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
        }`:``}`)}}var ge=`
  uniform vec4 uBhSphere;
  uniform float uBhTime;
  varying vec3 vBhWPos;
`;function _e(e,t,n,r){if(!t||t.userData?.__trackBhSlice||!t.isMeshStandardMaterial&&!t.isMeshPhysicalMaterial&&!t.isMeshBasicMaterial)return;t.userData={...t.userData||{},__trackBhSlice:!0};let i=t.onBeforeCompile,a=typeof t.customProgramCacheKey==`function`&&t.customProgramCacheKey!==e.Material.prototype.customProgramCacheKey?t.customProgramCacheKey():``;t.onBeforeCompile=function(e,t){i?.call(this,e,t),e.uniforms.uBhSphere=n,e.uniforms.uBhTime=r,e.vertexShader=ge+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
      vec4 bhWorldV = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        bhWorldV = instanceMatrix * bhWorldV;
      #endif
      vBhWPos = (modelMatrix * bhWorldV).xyz;`),e.fragmentShader=ge+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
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
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>`${a}:track-bh-sphere-v2`}function ve(e,t=.86,n=.72){e?.color&&e.color.r*.299+e.color.g*.587+e.color.b*.114>n&&e.color.multiplyScalar(t)}function ye(e,t,n){if(!e||e.visible===!1)return;let r=0,i=0;/(fence|net|mesh_wire|prop_texts|transp-alpha_test|flag__flag)/.test(t)?(r=-5,i=-10):/treesline/.test(t)?(r=1,i=2):n===`kerb`||/(kerb|curb|armco|guardrail)/.test(t)?(r=-4,i=-8):/(asphalt__line|asphalt__doted_line|concrete-barrie-red|wall__barriers\b)/.test(t)?(r=-3,i=-6):/(groove|skid|rubber|racing_line|patch_joint)/.test(t)?(r=-2,i=-4):/(carpet|apron|runoff|pitlane_red|concrete-barrie-raw|wall__jersey|wall__ivy-wall|wall__hedge)/.test(t)&&(r=-1,i=-2),r===0?(e.polygonOffset=!1,e.polygonOffsetFactor=0,e.polygonOffsetUnits=0):(e.polygonOffset=!0,e.polygonOffsetFactor=r,e.polygonOffsetUnits=i)}function be(e,t,n,r,i,a,o,s,c=null){if(!t)return;let l=`${(t.name||``).toLowerCase()} ${n.toLowerCase()}`,u=o?.maps||{};if(fe(e,t,i),t.isMeshStandardMaterial||t.isMeshPhysicalMaterial){if(t.userData.sheltered=!0,t.userData.zeroIrradiance=!0,a&&!t.envMap&&(t.envMap=a),/(^|__)prop_null\b|null\.png/.test(l))t.visible=!1,t.transparent=!0,t.opacity=0,t.depthWrite=!1,t.emissive?.setHex(0),t.emissiveIntensity=0;else if(/water/.test(l))t.roughness=.14,t.metalness=.14,t.envMapIntensity=1.4;else if(/(tree|foliage|leaf|leaves|bush)/.test(l))t.roughness=.98,t.metalness=0,t.envMapIntensity=.06,`specularIntensity`in t&&(t.specularIntensity=0),t.side=e.DoubleSide,t.alphaTest=.38,t.transparent=!1,t.depthWrite=!0,t.forceSinglePass=!0,t.emissive?.setHex(0),t.emissiveIntensity=0,t.userData.__webgpuFoliage=!0,t.userData.noReceiveShadow=!0;else if(/(glass|window)/.test(l))t.transparent=!0,t.depthWrite=!1,t.forceSinglePass=!0,t.side=e.DoubleSide,t.transmission=0,t.opacity=Math.min(Number.isFinite(t.opacity)?t.opacity:.28,.3),t.roughness=.14,t.metalness=.14,t.envMapIntensity=.55,t.color&&t.color.setHex(2041132),t.emissive&&(t.emissive.multiplyScalar(.14),t.emissiveIntensity=Math.min(t.emissiveIntensity??1,.28));else if(/(fence|net|mesh_wire)/.test(l))t.roughness=.92,t.metalness=0,t.envMapIntensity=.18,t.side=e.DoubleSide,(t.alphaTest>0||/(fence_fences|fence2_at)/.test(l))&&(t.alphaTest=.5),t.transparent=!1,t.depthWrite=!0,t.forceSinglePass=!0;else if(/(armco|guardrail|steel|metal|chrome|rail|ferris)/.test(l)){let n=/overhead__prop_steel|overhead__metal_beam/.test(l);t.roughness=n?.58:s?Math.min(Math.max(t.roughness??.52,.46),.6):Math.min(Math.max(t.roughness??.44,.34),.54),t.metalness=n?.42:Math.max(t.metalness??.5,.48),t.envMapIntensity=n?.62:s?.88:1.18,n&&t.color&&t.color.multiplyScalar(.66),t.alphaTest>0?(t.alphaTest=Math.max(t.alphaTest,.48),t.side=e.DoubleSide,t.transparent=!1,t.depthWrite=!0,t.forceSinglePass=!0):/(armco|guardrail)/.test(l)&&(t.side=e.FrontSide)}else if(/(groove|skid|rubber|racing_line|patch_joint)/.test(l)){if(t.roughness=.96,t.metalness=0,t.envMapIntensity=.06,`specularIntensity`in t&&(t.specularIntensity=0),t.userData.__webgpuMatteRubber=!0,t.userData.__webgpuTrackKind=`groove`,t.transparent&&(t.depthWrite=!1,!s&&c?.uTrackPuddles)){let e=t.onBeforeCompile,n=t.customProgramCacheKey();t.customProgramCacheKey=()=>n+`:submerged-rubber-v1`,t.onBeforeCompile=(n,r)=>{e.call(t,n,r),n.uniforms.uRubberPuddleLevel=c.uTrackPuddles,n.vertexShader=`varying vec2 vRubberWorldXZ;
`+n.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vRubberWorldXZ=(modelMatrix*vec4(transformed,1.0)).xz;`),n.fragmentShader=`varying vec2 vRubberWorldXZ;
uniform float uRubberPuddleLevel;
`+p+n.fragmentShader.replace(`#include <opacitymap_fragment>`,`#include <opacitymap_fragment>
diffuseColor.a*=1.0-0.85*smoothstep(0.02,0.45,sw_depth(vRubberWorldXZ,uRubberPuddleLevel));`)}}}else(r===`asphalt`||r===`pit`)&&!/(overhead|flag__|prop_)/.test(l)?(t.roughness=.9,t.metalness=0,t.envMapIntensity=.2,t.side=e.FrontSide,/(line|doted|carpet|apron|red|runoff)/.test(l)||ve(t,.86,.62),s?t.userData.__webgpuTrackKind=`asphalt`:he(e,t,`asphalt`,u.asphaltNormal,u.asphaltOrm,c)):r===`kerb`?(t.roughness=.84,t.metalness=0,t.envMapIntensity=.24,t.side=e.FrontSide,s?t.userData.__webgpuTrackKind=`kerb`:he(e,t,`kerb`,u.spallNormal,u.spallOrm,c)):r===`gravel`?(t.roughness=.94,t.metalness=0,t.envMapIntensity=.12,t.side=e.DoubleSide,ve(t,.94,.84),s?t.userData.__webgpuTrackKind=`gravel`:he(e,t,`gravel`,u.clayNormal,u.clayOrm,c)):r===`grass`?(t.roughness=.95,t.metalness=0,t.envMapIntensity=.1,t.side=e.DoubleSide,s?t.userData.__webgpuTrackKind=`grass`:he(e,t,`grass`,u.clayNormal,u.clayOrm,c)):/(hedge|ivy-wall)/.test(l)?(t.roughness=1,t.metalness=0,t.envMapIntensity=.05,`specularIntensity`in t&&(t.specularIntensity=0),t.color&&t.color.setHex(4350262),t.userData.__webgpuMatteRubber=!0):(t.roughness=.88,t.metalness=Math.min(t.metalness??.05,.12),t.envMapIntensity=.24,ve(t,/prop_misc/.test(l)?.82:.92,/prop_misc/.test(l)?.7:.84),/box-door/.test(l)&&t.emissive&&t.emissive.multiplyScalar(.45),t.alphaTest>0?(t.alphaTest=Math.max(t.alphaTest,.48),t.side=e.DoubleSide,t.transparent=!1,t.depthWrite=!0,t.forceSinglePass=!0):t.side=e.DoubleSide,!s&&/(wall|concrete|barrier|jersey|building|box|gstand|pit)/.test(l)?he(e,t,`wall`,u.spallNormal,u.spallOrm,c):s&&/(wall|concrete|barrier|jersey|building|box|gstand|pit)/.test(l)&&(t.userData.__webgpuTrackKind=`wall`));ye(t,l,r),t.needsUpdate=!0}}var xe=new WeakMap;function Se(e){if(!e||typeof e.wgslFn!=`function`)return null;let t=xe.get(e);return t||(t=c(e),xe.set(e,t),t)}function Q(e,t,n=null,r=null,i=null,a=null){if(!t||t.isNodeMaterial||!e.MeshStandardNodeMaterial||!t.isMeshStandardMaterial&&!t.isMeshPhysicalMaterial)return t;let o=!!t.userData?.__webgpuFoliage,s=!!t.userData?.__webgpuMatteRubber,c=o||s,l=new(c&&e.MeshPhysicalNodeMaterial?e.MeshPhysicalNodeMaterial:e.MeshStandardNodeMaterial)({name:t.name?`${t.name} (Spa Node)`:`Spa · track node mat`,color:t.color?t.color.clone():new e.Color(0xffffff),map:t.map??null,normalMap:t.normalMap??null,roughnessMap:t.roughnessMap??null,metalnessMap:t.metalnessMap??null,aoMap:t.aoMap??null,aoMapIntensity:t.aoMapIntensity??1,emissive:t.emissive?t.emissive.clone():new e.Color(0),emissiveMap:t.emissiveMap??null,emissiveIntensity:t.emissiveIntensity??1,alphaMap:t.alphaMap??null,roughness:t.roughness??.85,metalness:t.metalness??0,envMap:t.envMap??null,envMapIntensity:t.envMapIntensity??1,side:t.side??e.FrontSide,alphaTest:t.alphaTest??0,transparent:!!t.transparent,opacity:t.opacity??1,visible:t.visible!==!1,depthWrite:t.depthWrite!==!1,depthTest:t.depthTest!==!1,polygonOffset:!!t.polygonOffset,polygonOffsetFactor:t.polygonOffsetFactor??0,polygonOffsetUnits:t.polygonOffsetUnits??0,vertexColors:!!t.vertexColors,forceSinglePass:!!t.forceSinglePass,fog:t.fog!==!1,...c&&e.MeshPhysicalNodeMaterial?{specularIntensity:0}:{}});t.normalScale&&l.normalScale&&l.normalScale.copy(t.normalScale),l.userData={...t.userData||{},sheltered:!0,zeroIrradiance:!0};let u=e.TSL,d=i?.uTrackWetness??null,p=i?.uTrackPuddles??null,m=i?.uTrackRain??null,h=i?.uTrackWeatherTime??null,g=i?.uTrackSkyReflectCol??null;i?.uTrackSunVis;let _=!!(d&&p&&m&&h),v=Se(u),y=(e,t=null)=>{let{float:n,vec2:r,clamp:i,smoothstep:a}=u,o=i(d,0,1).toVar(),s=i(p,0,1).toVar(),c=e.mul(.45),l=v?.wsOrganicWetWgsl?v.wsOrganicWetWgsl({xz:c,rawWet:o,preRough:t||n(.88)}).toVar():o,m=f(u);return{dampFactor:l,puddleMask:(m?m({wp:e,level:s}):n(0)).toVar(),wet:o,_v:r(0,0)}},b=(e,t,n,r)=>v?.wsEvalRainRipplesWgsl?v.wsEvalRainRipplesWgsl({xz:e.mul(1.82),t,puddleFade:n,splashFade:r}):u.vec2(0,0);o&&u?.normalViewGeometry&&(l.normalNode=u.normalViewGeometry);let x=t.userData?.__webgpuTrackKind,S=!!(x===`asphalt`&&/(carpet|apron|runoff)/i.test(t.name||``)),C=!!(o&&/treesline/i.test(t.name||``));if(x&&!(t.alphaTest>0)&&!t.transparent&&u?.Fn&&u?.positionWorld){let{Fn:e,float:n,vec2:r,vec3:i,vec4:o,mix:s,clamp:c,smoothstep:f,length:p,normalize:g,positionWorld:C,cameraPosition:w,normalView:T,normalWorld:E,cameraViewMatrix:D,vertexColor:O}=u,k=Number.isFinite(t.roughness)?t.roughness:.85,A=x===`asphalt`?.052:x===`wall`?.08:.06,j=x===`asphalt`?.84:.65,M=x===`asphalt`?.95:.98,N=x===`asphalt`||x===`kerb`,P=x===`asphalt`?a?.asphaltOrm:x===`gravel`?a?.spallOrm??a?.clayOrm:null;(N&&t.vertexColors&&O||P&&u.texture||x===`gravel`||_&&x===`asphalt`)&&(l.aoNode=e(()=>{let e=n(1).toVar();if(N&&t.vertexColors&&O){let t=u.dot(O().rgb,i(.299,.587,.114));e.assign(c(f(.08,.72,t),.18,1))}let a=C.xz;if(_&&x===`asphalt`){let{dampFactor:r,puddleMask:o}=y(a);if(e.mulAssign(s(n(1),n(.44),r.mul(n(1).sub(o)))),t.vertexColors&&O){let t=f(.08,.72,u.dot(O().rgb,i(.299,.587,.114)));e.mulAssign(s(n(1),t,o))}}let o=p(C.sub(w)),l=n(1).sub(f(8,34,o));if(P&&u.texture){let t=x===`gravel`?1.85:1.35,r=u.texture(P,a.mul(t)).r,i=s(n(1),c(r,.32,1),l.mul(x===`gravel`?.88:.62));e.mulAssign(i)}if(x===`gravel`&&v?.wsRvnoiseWgsl){let t=v.wsRvnoiseWgsl({p:a.mul(36).add(r(5.3,-8.7))}),i=v.wsRvnoiseWgsl({p:a.mul(74).add(r(-13.1,19.4))}),o=f(.18,.64,t.mul(.62).add(i.mul(.38)));e.mulAssign(s(n(1),s(n(.36),n(1),o),l))}return e})());let F=x===`asphalt`?.075:x===`grass`?.06:.09,I=x===`asphalt`?.38:x===`gravel`?.45:.31,L=x===`asphalt`?2.9:2.3;l.roughnessNode=e(()=>{let e=C.xz,t=r(e.x.mul(.8).sub(e.y.mul(.6)),e.x.mul(.6).add(e.y.mul(.8))),i=r(e.x.mul(.5299).add(e.y.mul(.848)),e.x.mul(-.848).add(e.y.mul(.5299))),o=v?.wsRvnoiseWgsl?v.wsRvnoiseWgsl({p:e.mul(F).add(r(3.7,8.1))}):n(.5),l=v?.wsRvnoiseWgsl?v.wsRvnoiseWgsl({p:t.mul(I).add(r(-5.2,11.4))}):n(.5),g=(v?.wsRvnoiseWgsl?v.wsRvnoiseWgsl({p:i.mul(L).add(r(17.3,-6.9))}):n(.5)).toVar(),b=p(C.sub(w)).toVar(),T=n(1).sub(f(14,68,b)),D=n(1).sub(f(4,14,b)),O=s(o,l,T.mul(.45)).sub(.5).add(g.sub(.5).mul(D.mul(.42))).mul(2*A),N=f(28,110,b).mul(x===`asphalt`?.05:.04).toVar(),P=c(n(k).add(O).add(N),j,M).toVar();if(!_)return P;if(x===`groove`){let{dampFactor:t,puddleMask:r}=y(e,P);return s(P,n(.54).add(g.mul(.1)),t)}if(x===`asphalt`){let{dampFactor:t,puddleMask:r}=y(e,P);if(S){let e=s(P,n(.58).add(g.mul(.1)),t);return s(e,n(.08),r.mul(.55))}let i=a?.asphaltOrm&&u.texture?u.texture(a.asphaltOrm,e.mul(1.35)).g:g,o=s(P,n(.58).add(i.mul(.12)),t),l=c(m,0,1),d=f(.2,.65,r).mul(f(.03,.16,l)).mul(n(1).sub(f(12,26,b))).mul(.018),p=n(.075).add(f(40,150,b).mul(.08)).add(d);return s(o,p,r)}if(x===`kerb`){let{dampFactor:t,puddleMask:r}=y(e,P),i=s(P,n(.34).add(g.mul(.1)),t);return s(i,n(.13),r.mul(.65))}let R=c(d,0,1);if(x===`wall`&&v?.wsWallRivuletsWgsl&&E){let e=f(.05,.45,R).mul(n(1).sub(f(22,68,b))).mul(n(1).sub(f(.55,.85,E.y.abs()))),t=v.wsWallRivuletsWgsl({wPos:C,nW:E,t:h,fade:e,rainInt:c(m,0,1)}),r=s(P,n(.56),R.mul(.85));return s(r,n(.18),t.z.mul(.85))}return s(P,n(x===`wall`?.56:x===`gravel`?.78:.84),R.mul(.85))})();let{dFdx:R,dFdy:z,cross:B,sign:V,dot:H,abs:U,max:W,positionView:G,texture:K,uv:ee}=u,q=!!(x!==`asphalt`&&t.map&&ee&&R&&z&&B&&G&&T);if((q||N||x===`wall`)&&T&&D){let s=x===`gravel`?.068:x===`wall`?.038:x===`grass`?.032:.028,u=x===`gravel`?.0024:.0022;l.normalNode=e(()=>{let e=C.xz,l=p(C.sub(w)).toVar(),O=T.toVar(),k=n(1).toVar(),A=n(1).toVar();if(N&&_){let{dampFactor:t,puddleMask:r}=y(e),i=S?.45:.97;k.assign(n(1).sub(r.mul(x===`asphalt`?i:.68))),A.assign(n(1).add(t.mul(.32)))}if(q){let e=ee(),a=i(.299,.587,.114),o=H(K(t.map,e).rgb,a).toVar(),d=H(K(t.map,e.add(r(u,0))).rgb,a),p=H(K(t.map,e.add(r(0,u))).rgb,a),m=d.sub(o).div(u),h=p.sub(o).div(u),_=R(e),v=z(e),y=c(m.mul(_.x).add(h.mul(_.y)),-.35,.35),b=c(m.mul(v.x).add(h.mul(v.y)),-.35,.35),x=R(G),S=z(G),C=B(S,O),w=B(O,x),T=H(x,C).toVar(),E=W(U(T),n(1e-7)),D=n(1).sub(f(4,18,l)).mul(s).mul(k),A=C.mul(y).add(w.mul(b)).mul(V(T)).mul(D),j=f(1e-7,1e-5,U(T));O.assign(g(O.mul(E).sub(A.mul(j))))}if(x===`gravel`){let t=n(1).sub(f(5,26,l)).toVar(),s=n(0),c=n(0),u=a?.spallNormal??a?.clayNormal;if(u&&K){let n=K(u,e.mul(1.85)).xyz.mul(2).sub(1),i=r(e.x.mul(.8).sub(e.y.mul(.6)),e.x.mul(.6).add(e.y.mul(.8))),a=K(u,i.mul(4.7)).xyz.mul(2).sub(1);s=n.x.mul(.24).add(a.x.mul(.18)).mul(t),c=n.y.mul(.24).add(a.y.mul(.18)).mul(t)}else if(v?.wsRvnoiseWgsl){let n=e.mul(36),i=v.wsRvnoiseWgsl({p:n}).toVar(),a=v.wsRvnoiseWgsl({p:n.add(r(.22,0))}),o=v.wsRvnoiseWgsl({p:n.add(r(0,.22))});s=a.sub(i).mul(t.mul(.32)),c=o.sub(i).mul(t.mul(.32))}let d=D.mul(o(i(s,n(0),c),0)).xyz;O.assign(g(O.add(d)))}if(N){let t=r(e.x.mul(.8).sub(e.y.mul(.6)),e.x.mul(.6).add(e.y.mul(.8))),s=r(e.x.mul(.5299).add(e.y.mul(.848)),e.x.mul(-.848).add(e.y.mul(.5299))),u=n(0),d=n(0);if(x===`asphalt`&&a?.asphaltNormal&&K&&!S){let r=n(1).sub(f(7,32,l)).mul(.22).mul(k).mul(A),i=n(1).sub(f(3,14,l)).mul(.15).mul(k).mul(A),o=K(a.asphaltNormal,e.mul(1.35)).xyz.mul(2).sub(1),s=K(a.asphaltNormal,t.mul(3.9)).xyz.mul(2).sub(1);u=o.x.mul(r).add(s.x.mul(i)),d=o.y.mul(r).add(s.y.mul(i))}else if(v?.wsRvnoiseWgsl){let e=x===`asphalt`?S?.015:.022:.01,i=x===`asphalt`?S?.01:.014:.006,a=n(1).sub(f(5,22,l)).mul(e).mul(k).mul(A).toVar(),o=n(1).sub(f(2.5,11,l)).mul(i).mul(k).mul(A).toVar(),c=t.mul(22).add(r(13.7,-9.2)),p=v.wsRvnoiseWgsl({p:c}).toVar(),m=v.wsRvnoiseWgsl({p:c.add(r(.25,0))}),h=v.wsRvnoiseWgsl({p:c.add(r(0,.25))}),g=m.sub(p).mul(a),_=h.sub(p).mul(a);u=g.mul(.8).add(_.mul(.6)),d=g.mul(-.6).add(_.mul(.8));let y=s.mul(58).add(r(-21.3,16.4)),b=v.wsRvnoiseWgsl({p:y}).toVar(),C=v.wsRvnoiseWgsl({p:y.add(r(.25,0))}),w=v.wsRvnoiseWgsl({p:y.add(r(0,.25))}),T=C.sub(b).mul(o),E=w.sub(b).mul(o);u=u.add(T.mul(.5299).sub(E.mul(.848))),d=d.add(T.mul(.848).add(E.mul(.5299)))}if(_){let{puddleMask:t}=y(e),r=c(m,0,1).toVar(),i=f(.2,.65,t).mul(f(.03,.16,r)).mul(n(1).sub(f(12,26,l))).mul(S?.4:1).toVar(),a=b(e,h,i,n(0)).mul(1.55);u=u.add(a.x),d=d.add(a.y)}let p=i(u,n(0),d),C=D.mul(o(p,0)).xyz;O.assign(g(O.add(C)))}if(x===`wall`&&v?.wsRvnoiseWgsl&&E){let e=n(1).sub(f(6,28,l)).mul(.022).toVar(),t=r(C.x.add(C.z).mul(14),C.y.mul(14)),a=v.wsRvnoiseWgsl({p:t}).toVar(),s=v.wsRvnoiseWgsl({p:t.add(r(.28,0))}),u=v.wsRvnoiseWgsl({p:t.add(r(0,.28))}),p=s.sub(a).mul(e),y=u.sub(a).mul(e);if(_&&v?.wsWallRivuletsWgsl){let e=c(d,0,1),t=f(.05,.45,e).mul(n(1).sub(f(16,52,l))).mul(n(1).sub(f(.55,.85,E.y.abs()))),r=v.wsWallRivuletsWgsl({wPos:C,nW:E,t:h,fade:t,rainInt:c(m,0,1)});p=p.add(r.x.mul(1.8)),y=y.add(r.y.mul(1.8))}let b=D.mul(o(i(p,y,p.mul(.5)),0)).xyz;O.assign(g(O.add(b)))}return O})()}}let w=!!(_&&x===`groove`),T=!!(_&&x&&(!(t.alphaTest>0)&&!t.transparent||w)),E=(x===`grass`||x===`gravel`||x===`asphalt`||x===`wall`)&&!(t.alphaTest>0)&&!t.transparent,D=!!(n&&r&&u?.Fn&&u?.Discard&&!t.emissiveMap),O=!!(o&&t.vertexColors&&u?.vertexColor);if((T||E||D||O||o)&&(!t.transparent||w)&&u?.Fn){let{Fn:e,float:r,vec2:i,vec3:a,vec4:s,max:c,length:f,mix:p,clamp:m,smoothstep:h,positionWorld:_,cameraPosition:b,texture:k,uv:A,vertexColor:j}=u;O&&(l.vertexColors=!1);let M=t.color?a(t.color.r,t.color.g,t.color.b):a(1,1,1),N=!!(E&&x!==`asphalt`&&t.map&&A&&!/(line|doted|pitlane_red|box-door|facade|house|gstand)/i.test(t.name||``));l.colorNode=e(()=>{let e=t.map?k(t.map):null,l=(e?e.rgb.mul(M):M).toVar();if(N){let e=A(),n=e.x.mul(.8).add(e.y.mul(.6)),a=e.x.mul(-.6).add(e.y.mul(.8)),o=i(n,a).mul(.29).add(i(.37,.71)),s=i(n,a).mul(2.37).add(i(.19,.53)),c=k(t.map,o).rgb.mul(M),u=k(t.map,s).rgb.mul(M),d=v?.wsRvnoiseWgsl?v.wsRvnoiseWgsl({p:_.xz.mul(.11).add(i(2.7,5.1))}):r(.5),f=x===`grass`?.52:x===`gravel`?.48:x===`wall`?.42:.32,m=p(l,c,h(.22,.78,d).mul(f));l.assign(p(m,u,r(.16)))}if(E&&v?.wsRvnoiseWgsl){let e=v.wsRvnoiseWgsl({p:_.xz.mul(.065).add(i(4.3,9.1))}),t=v.wsRvnoiseWgsl({p:_.xz.mul(.23).add(i(-7.1,3.8))});if(x===`grass`){let n=l.mul(a(.76,.9,.74)),r=l.mul(a(.96,1.02,.84)),i=l.mul(a(1.06,.98,.78)),o=p(n,r,h(.2,.8,e));l.assign(p(o,i,h(.45,.88,t).mul(.36)))}else if(x===`gravel`){let n=l.mul(a(.84,.86,.9)),r=l.mul(a(1.08,1.02,.94));l.assign(p(n,r,h(.22,.78,e.mul(.55).add(t.mul(.45)))))}else if(x===`wall`){let t=v.wsRvnoiseWgsl({p:i(_.x.add(_.z).mul(.22),_.y.mul(.55))}),n=v.wsRvnoiseWgsl({p:i(_.x.add(_.z).mul(4.8),_.y.mul(6.4))}),a=h(0,1.8,_.y.fract().mul(2.5)),o=p(r(.84),r(1),a.mul(.55).add(.45));l.mulAssign(p(r(.76),r(1.05),e.mul(.45).add(t.mul(.35)).add(n.mul(.2))).mul(o))}else x===`asphalt`&&l.mulAssign(p(r(.93),r(1.03),e.mul(.6).add(t.mul(.4))))}if(O&&j){let e=c(j().rgb,a(.42,.44,.38)),t=p(a(.68,.74,.64),e,C?.42:.28);l.mulAssign(t)}if(o){let e=l.x.mul(.299).add(l.y.mul(.587)).add(l.z.mul(.114)),t=a(e.mul(.95),e.mul(1.01),e.mul(.88));if(l.assign(p(l,t,r(.34))),d){let e=m(d,0,1);l.mulAssign(p(a(1,1,1),a(.76,.8,.82),e.mul(.75)))}}if(C){if(v?.wsRvnoiseWgsl){let e=v.wsRvnoiseWgsl({p:_.xz.mul(.042).add(i(5.1,-3.7))}),t=l.mul(a(.74,.84,.72)),n=l.mul(a(1.02,1,.86));l.assign(p(t,n,h(.22,.78,e)))}if(A){let e=h(.05,.55,A().y);l.mulAssign(p(r(.68),r(1),e))}if(b){let e=f(_.sub(b)),t=d?m(d,0,1):r(0),n=g||a(.24,.32,.45),i=h(55,260,e).mul(p(r(.22),r(.56),t));l.assign(p(l,n.mul(.88),i))}}let u=e?e.a:r(t.opacity??1);if(w){let{puddleMask:e}=y(_.xz);u=u.mul(r(1).sub(h(.02,.45,e).mul(.85)))}if(T){if(x===`asphalt`||x===`groove`){let{dampFactor:e,puddleMask:t}=y(_.xz),n=S?p(r(1),r(.6),e):p(r(1),r(.56),e).mul(p(r(1),r(.74),t)),i=p(a(1,1,1),a(.97,.98,1),e.mul(.3));l.mulAssign(i.mul(n))}else if(x===`kerb`){let{dampFactor:e}=y(_.xz);l.mulAssign(p(r(1),r(.64),e))}else if(x===`gravel`){let e=m(d,0,1);l.mulAssign(p(a(1,1,1),a(.56,.58,.62),e.mul(.88)))}else if(x===`grass`){let e=m(d,0,1);l.mulAssign(p(a(1,1,1),a(.62,.7,.62),e.mul(.85)))}else{let e=m(d,0,1);l.mulAssign(p(r(1),r(.72),e.mul(.85)))}}if(D){let e=n.w.greaterThan(0),t=f(_.sub(n.xyz)).sub(n.w),i=e.select(r(1).sub(h(0,3.2,c(r(0),t))),r(0)),o=l.mul(a(1.18,.58,.24));l.assign(p(l,o.mul(.05),i.mul(.92)))}return s(l,u)})()}if(D&&u?.Fn){let{Fn:e,If:i,Discard:a,float:o,vec3:s,sin:c,cos:d,exp:f,pow:p,max:m,dot:h,length:g,normalize:_,reflect:v,clamp:y,mix:b,smoothstep:x,positionWorld:S,cameraPosition:C}=u,w=Number.isFinite(t.emissiveIntensity)?t.emissiveIntensity:1,T=t.emissive?s(t.emissive.r*w,t.emissive.g*w,t.emissive.b*w):s(0,0,0);l.emissiveNode=e(()=>{let e=S,t=T.toVar();if(D){let l=e.sub(n.xyz).toVar(),u=_(n.xyz.sub(C)).toVar(),p=h(l,u).div(m(o(1),n.w)).toVar(),v=x(.1,.45,p).mul(o(.28).add(n.w.mul(.015))).toVar(),y=c(l.y.mul(5.2).add(l.x.mul(4.1)).sub(r.mul(7))).mul(d(l.z.mul(4.5).add(r.mul(5.5)))).mul(.5).add(.5).mul(.045).toVar(),S=g(l).sub(n.w.add(y).add(v)).toVar(),w=n.w.greaterThan(0).toVar(),T=w.select(S,o(10)).toVar();i(w.and(T.lessThan(0)),()=>{a()}),i(w.and(T.lessThan(.85)),()=>{let n=o(1).sub(x(.05,.13,T)).toVar(),i=o(1).sub(x(.24,.4,T)).toVar(),a=f(m(o(0),T).negate().mul(4.2)).mul(o(1).sub(x(.34,.85,T))).toVar(),l=o(.84).add(c(e.y.mul(5.5).sub(e.x.mul(3.1)).sub(r.mul(12))).mul(.16)).toVar(),u=b(s(4.2,2.15,.45),s(6.8,4.9,2.2),n),d=s(.38,1.95,4.6).mul(x(.08,.38,T)).mul(o(1).sub(x(.38,.78,T))),p=u.mul(i.mul(.95).add(n.mul(1.25))).add(d.mul(.78)).add(u.mul(a).mul(.36));t.addAssign(p.mul(l))})}return t})()}return l}function Ce(e){return typeof e?.classifySurface==`function`?(t,n,r)=>e.classifySurface(t,n,r)||Z(t,n):typeof e?.SURFACE_RULES==`function`?(t,n,r)=>e.SURFACE_RULES(t,n,r)||Z(t,n):e?.SURFACE_RULES&&typeof e.SURFACE_RULES.classify==`function`?(t,n,r)=>e.SURFACE_RULES.classify(t,n,r)||Z(t,n):(e,t)=>Z(e,t)}function we(e=r,t=[],n=Z){let i=e||r,a=new i.Raycaster;a.firstHitOnly=!0;let o=new i.Vector3,s=new i.Vector3,c=new i.Matrix3,u=new i.Vector3,d=[],f=[],p=[];for(let e of t){if(!e||!e.isMesh||!e.geometry)continue;let t=e.geometry.attributes?.position;if(!t||t.count<3)continue;e.geometry.boundsTree||(e.geometry.boundsTree=new l(e.geometry,{maxLeafTris:10})),e.raycast=v,d.push(e);let r=e.name||``,i=(Array.isArray(e.material)?e.material[0]:e.material)?.name||``;/track_barriers|collider_barriers/i.test(r)||n(r,i)===`wall`?p.push(e):f.push(e)}function m(e,t,r=5){if(!d.length)return{hit:!1,distance:r,normal:[0,1,0],surfaceType:`asphalt`,point:[0,0,0]};let i=e[0]??e.x??0,l=e[1]??e.y??0,m=e[2]??e.z??0,h=t[0]??t.x??0,g=t[1]??t.y??-1,_=t[2]??t.z??0;o.set(i,l,m),s.set(h,g,_);let v=s.lengthSq();if(v<1e-10)return{hit:!1,distance:r,normal:[0,1,0],surfaceType:`asphalt`,point:[i,l,m]};Math.abs(v-1)>1e-4&&s.multiplyScalar(1/Math.sqrt(v));let y=d;s.y<-.45&&f.length>0?y=f:Math.abs(s.y)<=.45&&p.length>0&&(y=p),a.near=0,a.far=r,a.set(o,s);let b=a.intersectObjects(y,!1);if(!b.length)return{hit:!1,distance:r,normal:[0,1,0],surfaceType:`asphalt`,point:[i+s.x*r,l+s.y*r,m+s.z*r]};let x=b[0];x.face?(c.getNormalMatrix(x.object.matrixWorld),u.copy(x.face.normal).applyMatrix3(c).normalize(),u.dot(s)>0&&u.negate()):u.set(0,1,0);let S=(Array.isArray(x.object.material)?x.object.material[x.face?.materialIndex??0]:x.object.material)?.name||``,C=x.object.name||``,w=n(C,S,x);Math.abs(s.y)<=.45&&Math.abs(u.y)<.45&&w!==`kerb`&&(w=`wall`);let T=Number(x.object.userData?.__physicsYOffset)||0,E=x.point.y+T;return{hit:!0,distance:T===0?x.distance:Math.max(0,x.distance-T*s.y),normal:[u.x,u.y,u.z],surfaceType:w,point:[x.point.x,E,x.point.z],meshName:C,materialName:S}}return m.groundMeshes=f,m.wallMeshes=p,m}function $(){return typeof requestAnimationFrame==`function`?new Promise(e=>{let t=!1,n=()=>{t||(t=!0,e())},r=setTimeout(n,34);requestAnimationFrame(()=>{clearTimeout(r),n()})}):new Promise(e=>setTimeout(e,0))}async function Te(e,t=4){let n=typeof performance<`u`?performance.now():Date.now();for(let r=0;r<e.length;r++){let i=e[r];if(!i||!i.isMesh||!i.geometry)continue;let a=i.geometry.attributes?.position;!a||a.count<3||(i.geometry.boundsTree||(i.geometry.boundsTree=new l(i.geometry,{maxLeafTris:10})),i.raycast=v,(typeof performance<`u`?performance.now():Date.now())-n>=t&&(await $(),n=typeof performance<`u`?performance.now():Date.now()))}}async function Ee(e,t,n,r=4){if(!t||!n?.length)return;let i=n.filter(e=>e?.isMesh&&e.geometry?.boundsTree&&/(asphalt|pit)/i.test(e.name||``));if(!i.length)return;let a=[];if(t.traverse(e=>{if(!e.isMesh||!e.geometry?.attributes?.position)return;let t=Array.isArray(e.material)?e.material[0]?.name||``:e.material?.name||``;/(track_groove|groove__)/i.test(`${e.name||``} ${t}`)&&(e.renderOrder=-1,a.push(e))}),!a.length)return;let o=new e.Raycaster;o.firstHitOnly=!0;let s=new e.Vector3(0,-1,0),c=new e.Vector3,l=new e.Matrix4,u=typeof performance<`u`?performance.now():Date.now();for(let e of a){e.updateMatrixWorld(!0),l.copy(e.matrixWorld).invert();let t=e.geometry.attributes.position,n=!1;for(let a=0;a<t.count;a++){c.set(t.getX(a),t.getY(a),t.getZ(a)).applyMatrix4(e.matrixWorld);let d=c.y;c.y=d+.15,o.near=0,o.far=.65,o.set(c,s);let f=o.intersectObjects(i,!1);if(f.length){let e=f[0].point.y,r=d-e;r>-.25&&r<.35&&(r>.004||r<.004)&&(c.y=e+.008,c.applyMatrix4(l),t.setXYZ(a,c.x,c.y,c.z),n=!0)}(a&511)==511&&(typeof performance<`u`?performance.now():Date.now())-u>=r&&(await $(),u=typeof performance<`u`?performance.now():Date.now())}n&&(t.needsUpdate=!0,e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere())}}function De(e,t){let n=new e.Group;if(n.name=`Track · pit lane HDR practicals`,!t?.PIT_SPAWN)return n;let r=new e.Vector3(...t.PIT_SPAWN.position),i=new e.Vector3(...t.PIT_SPAWN.forward??[0,0,-1]).normalize(),a=new e.Vector3(-i.z,0,i.x).normalize(),o=Math.atan2(i.x,i.z),s=new e.Object3D,c=new e.BoxGeometry(.14,.08,2.8),l=new e.MeshStandardMaterial({name:`Track · pit box practical strip`,color:new e.Color(0xffe4bc),emissive:new e.Color(0xffa84c),emissiveIntensity:3.8,roughness:.25,metalness:0}),u=[];for(let e=-66;e<=56;e+=8.6)u.push(e);let d=new e.InstancedMesh(c,l,u.length);d.name=`Track · pit box eaves strips`;for(let e=0;e<u.length;e++){let t=u[e];s.position.copy(r).addScaledVector(i,t).addScaledVector(a,9.25),s.position.y=r.y+3.16+Math.max(0,t)*.012,s.rotation.set(0,o,0),s.scale.set(1,1,1),s.updateMatrix(),d.setMatrixAt(e,s.matrix)}d.instanceMatrix.needsUpdate=!0,n.add(d);let f=new e.BoxGeometry(.08,.1,.55),p=new e.MeshStandardMaterial({name:`Track · pit wall amber beacon`,color:new e.Color(0xffcfa0),emissive:new e.Color(0xff7e2e),emissiveIntensity:3.4,roughness:.3,metalness:0}),m=[];for(let e=-42;e<=56;e+=14)m.push(e);let h=new e.InstancedMesh(f,p,m.length);h.name=`Track · pit wall amber beacons`;for(let e=0;e<m.length;e++){let t=m[e];s.position.copy(r).addScaledVector(i,t).addScaledVector(a,-4.45),s.position.y=r.y+1.06+Math.max(0,t)*.014,s.rotation.set(0,o,0),s.scale.set(1,1,1),s.updateMatrix(),h.setMatrixAt(e,s.matrix)}if(h.instanceMatrix.needsUpdate=!0,n.add(h),t.START_FINISH?.position){let r=new e.Vector3(...t.START_FINISH.position),a=new e.Vector3(...t.START_FINISH.forward??i.toArray()).normalize(),o=new e.Vector3(-a.z,0,a.x).normalize(),c=Math.atan2(a.x,a.z),l=new e.BoxGeometry(.42,.24,.14),u=new e.MeshStandardMaterial({name:`Track · start gantry signal lamps`,color:new e.Color(0xff8468),emissive:new e.Color(0xff3818),emissiveIntensity:4.2,roughness:.2,metalness:.1}),d=new e.InstancedMesh(l,u,5);d.name=`Track · start gantry lamps`;for(let e=0;e<5;e++){let t=(e-2)*1.45;s.position.copy(r).addScaledVector(o,t),s.position.y=r.y+5.18,s.rotation.set(0,c,0),s.scale.set(1,1,1),s.updateMatrix(),d.setMatrixAt(e,s.matrix)}d.instanceMatrix.needsUpdate=!0,n.add(d)}return n}function Oe(e,t,n,r=null,i=null,a=null){let o=n===!0?1:n?Math.max(0,Math.min(2,Math.round(Number(n)||0))):0,c=o===2,l=o===0?0:c?47.3:22,u=c?152:74,d=c?.41:.5,f=c?.5:.58,p=c?1.18:1.35;if(e.intensity=l,t.intensity=l,e.distance=u,t.distance=u,e.angle=d,t.angle=d,e.penumbra=f,t.penumbra=f,e.decay=p,t.decay=p,o===0||!r)return o;let m=a?.pos??new s,h=a?.fwd??new s(0,0,1),g=a?.up??new s(0,1,0),_=a?.right??new s(1,0,0);Array.isArray(r)?m.fromArray(r):r.isVector3&&m.copy(r),i?(Array.isArray(i)?h.fromArray(i):i.isVector3&&h.copy(i),h.lengthSq()>1e-6&&h.normalize()):h.set(0,0,1),_.crossVectors(g,h),_.lengthSq()<1e-4?_.set(1,0,0):_.normalize();let v=c?42:24.4,y=c?-.01:-.055,b=Math.tan(c?.018:.035)*v;return e.position.copy(m).addScaledVector(h,1.62).addScaledVector(_,.56),e.position.y+=.64,e.target.position.copy(e.position).addScaledVector(h,v).addScaledVector(_,b),e.target.position.y+=v*y,e.target.updateMatrixWorld(),t.position.copy(m).addScaledVector(h,1.62).addScaledVector(_,-.56),t.position.y+=.64,t.target.position.copy(t.position).addScaledVector(h,v).addScaledVector(_,-b),t.target.position.y+=v*y,t.target.updateMatrixWorld(),o}async function ke(t=r,n=null,i={}){let a=t||r,o=!!n?.isWebGPURenderer;if(o&&(!a.TSL||!a.MeshStandardNodeMaterial))try{let e=await m(()=>import(`./three.webgpu-N7FzdSND.js`),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url);e?.TSL&&e?.MeshStandardNodeMaterial&&(a=e)}catch{}let s=i.url??oe,c=i.trackData??null;if(!c&&i.loadTrackData!==!1)try{c=await m(()=>import(`./track-data-B8zSJ0J1.js`),[],import.meta.url)}catch{c=null}let l=c?.CIRCUIT_META?.colliderFile??c?.CIRCUIT_META?.colliderAsset,u=i.colliderUrl??(l?l.startsWith(`http`)||l.startsWith(`/`)?l:l.startsWith(`assets/`)?`${X}${l}`:`${X}assets/track/${l}`:se),d=i.sunDir??c?.CIRCUIT_META?.sunsetSunDir??void 0,f=!i.sunsetSky,p=i.sunsetSky??J(a,n,{sunDir:d,sunColor:i.sunColor??0xffb460,sunIntensity:i.sunIntensity??2.95,hemiSkyColor:i.hemiSkyColor??0xd2e0f5,hemiGroundColor:i.hemiGroundColor??7231042,hemiIntensity:i.hemiIntensity??1.68,rimColor:i.rimColor??0xffca96,rimIntensity:i.rimIntensity??0,shadowSize:i.shadowSize,shadowRange:i.shadowRange,fogDensity:i.fogDensity}),h=de(n),g=pe(a,h),_=new e,v=new Promise((e,t)=>{_.load(s,e,e=>{typeof i.onProgress==`function`&&e.total>0&&i.onProgress(e.loaded/e.total)},t)}),y=i.useLeanCollider===!0?new e().loadAsync(u).catch(()=>null):Promise.resolve(null),[b,x]=await Promise.all([v,y,p.ready]),S=b.scene;S.name=`Track · circuit GLB`;let C=new a.Group;C.name=`Track · scene root`,C.add(p.root),C.add(S);let w=De(a,c);C.add(w);let T=new a.SpotLight(16771e3,0,74,.5,.58,1.35);T.name=`Track · S800 headlight beam L`,T.castShadow=!1,T.target.name=`Track · S800 headlight target L`;let E=new a.SpotLight(16771e3,0,74,.5,.58,1.35);E.name=`Track · S800 headlight beam R`,E.castShadow=!1,E.target.name=`Track · S800 headlight target R`;let D=[T,E];C.add(T,T.target,E,E.target);let O={pos:new a.Vector3,fwd:new a.Vector3(0,0,1),up:new a.Vector3(0,1,0),right:new a.Vector3(1,0,0)};function k(e,t=null,n=null){return Oe(T,E,e,t,n,O)}S.updateMatrixWorld(!0);let A=Ce(c),j=p.getEnvMap(),M=[],N=[],P=new Set,F=new Map,I=[],L={value:new a.Vector4(0,0,0,-1)},R={value:0},z=o&&a.TSL?.uniform?a.TSL.uniform(new a.Vector4(0,0,0,-1)):null,B=o&&a.TSL?.uniform?a.TSL.uniform(0):null,V=me(a,!1),H=o&&a.TSL?.uniform?me(a,!0):null,U=[];S.traverse(e=>{let t=Array.isArray(e.material)?e.material[0]:e.material;e.isMesh&&/(tree|foliage|leaf|leaves|bush)/i.test(`${e.name??``} ${t?.name??``}`)&&U.push(e.geometry)}),await ae(U),S.traverse(e=>{if(!e.isMesh)return;let t=e.name||``,n=Array.isArray(e.material)?e.material:[e.material],r=n[0]?.name||``,i=A(t,r),s=le(t,r),c=/(tree|foliage|leaf|leaves|bush)/i.test(`${t} ${r}`);if(n.every(e=>e&&/(^|__)prop_null\b|null\.png/i.test(e.name||``))){e.visible=!1;return}(/(^track_kerbs$|^kerb__)/i.test(t)||i===`kerb`)&&(e.position.y+=.01,e.userData.__physicsYOffset=-.01),c?(e.userData.noReceiveShadow=!0,e.receiveShadow=!1,e.castShadow=!1):ue(i,r,t)?(e.receiveShadow=!0,e.castShadow=!1):(e.receiveShadow=!0,e.castShadow=!0);let l=!!e.geometry?.attributes?.color,u=o?[]:null;for(let e of n)if(!e)u&&u.push(e);else{if(l&&!e.vertexColors&&(e.vertexColors=!0,e.needsUpdate=!0),!P.has(e)){P.add(e);let n=A(t,e.name||``);if(be(a,e,t,n,h,j,g,o,V),!o){_e(a,e,L,R);let t=e.userData?.__trackDetailPbr;t&&!e.transparent&&I.push({mat:e,kind:t,baseEnv:e.envMapIntensity??.2})}}if(u){let t=F.get(e);if(!t){t=Q(a,e,z,B,H,g?.maps??null),F.set(e,t);let n=t.userData?.__webgpuTrackKind;n&&!t.transparent&&I.push({mat:t,kind:n,baseEnv:t.envMapIntensity??.2})}u.push(t)}}u&&(e.material=Array.isArray(e.material)?u:u[0]),s||N.push(e)});for(let[e,t]of F)t!==e&&e.dispose?.();F.clear(),w.traverse(e=>{e.isMesh&&e.material&&(o?e.material=Q(a,e.material,z,B):_e(a,e.material,L,R))});let W=N,G=null;if(x?.scene){G=x.scene,G.updateMatrixWorld(!0);let e=[];G.traverse(t=>{t.isMesh&&t.geometry?.attributes?.position?.count>=3&&e.push(t)}),e.length>0&&(W=e)}M.push(...W),await $(),await Te(M,4),await Ee(a,S,M,4);let K=we(a,M,A);function ee(e=0,t=0,n=0,r=-1,i=0){L.value.set(e,t,n,r),R.value=i,z&&z.value.set(e,t,n,r),B&&(B.value=i)}let q=-1;function te(e=null,t=void 0){let n=Math.max(0,Math.min(1,Number.isFinite(e?.wetness)?e.wetness:0)),r=Math.max(0,Math.min(1,Number.isFinite(e?.puddleDepth)?e.puddleDepth:0)),i=Math.max(0,Math.min(1,Number.isFinite(e?.rainIntensity)?e.rainIntensity:0)),a=Math.max(0,Math.min(1,Number.isFinite(e?.sunVisibility)?e.sunVisibility:1)),o=Math.max(0,Math.min(1,Number.isFinite(e?.cloudCover)?e.cloudCover:.12)),s=Math.max(0,Math.min(1,i*.74+Math.max(0,o-.5)*.65)),c=Math.max(0,Math.min(1,(a-.32)/.58))*(1-s*.72),l=.24+.54*c,u=.31+.19*c,d=.44+(.28-.44)*c;V.uTrackWetness.value=n,V.uTrackPuddles.value=r,V.uTrackRain.value=i,V.uTrackSkyReflectCol.value.set(l,u,d),V.uTrackSunVis.value=a,H&&(H.uTrackWetness.value=n,H.uTrackPuddles.value=r,H.uTrackRain.value=i,H.uTrackSkyReflectCol.value.set(l,u,d),H.uTrackSunVis.value=a),Number.isFinite(t)&&(V.uTrackWeatherTime.value=t,H&&(H.uTrackWeatherTime.value=t));let f=1-s*.22,m=Math.round(n*100)*1e4+Math.round(r*100)*100+Math.round(s*100);if(m!==q){q=m;for(let e=0;e<I.length;e++){let t=I[e];t.kind===`asphalt`?t.mat.envMapIntensity=(t.baseEnv+n*.45+r*.35)*f:t.kind===`kerb`?t.mat.envMapIntensity=(t.baseEnv+n*.42+r*.22)*f:t.kind===`grass`||t.kind===`gravel`?t.mat.envMapIntensity=t.baseEnv:t.mat.envMapIntensity=(t.baseEnv+n*.1)*(1-s*.3)}}p.setWeather?.(e)}function ne(){return p.getEnvMap()}function re(){return p.getEnvironmentNode?.()??null}function Y(){return p.getEnvOvercastMix?.()??0}async function ie(e){if(!n||!e)return;if(typeof n.initTexture==`function`){let e=new Set,t=[],r=n=>{n&&!e.has(n)&&(e.add(n),t.push(n))};for(let e of Object.values(g.maps||{}))r(e);r(j),C.traverse(e=>{if(!e.isMesh||!e.material)return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e&&(r(e.map),r(e.normalMap),r(e.roughnessMap),r(e.metalnessMap),r(e.aoMap),r(e.emissiveMap),r(e.bumpMap))});let i=typeof performance<`u`?performance.now():Date.now();for(let e=0;e<t.length;e++){try{n.initTexture(t[e])}catch{}(typeof performance<`u`?performance.now():Date.now())-i>=2&&(await $(),i=typeof performance<`u`?performance.now():Date.now())}}if(o||typeof n.compileAsync!=`function`)return;let t=new a.Scene;t.environment=j,t.fog=p.fog;let r=new a.DirectionalLight(0xffb460,2.95);r.castShadow=!!p.sunLight?.castShadow,r.shadow.mapSize.set(2048,2048);let i=new a.HemisphereLight(0xd2e0f5,7231042,1.68),s=new a.DirectionalLight(0xffca96,0),c=new a.SpotLight(16771e3,0,74,.5,.58,1.35),l=new a.SpotLight(16771e3,0,74,.5,.58,1.35);t.add(r,i,s,c,c.target,l,l.target);let u=new a.BoxGeometry(.1,.1,.1),d=new a.BoxGeometry(.1,.1,.1),f=d.attributes.position.count,m=new Float32Array(f*3);m.fill(1),d.setAttribute(`color`,new a.BufferAttribute(m,3));let h=new Set,_=[],v=(e,t,n,r)=>{if(!e)return;let i=typeof e.customProgramCacheKey==`function`?e.customProgramCacheKey():``,a=[e.type,i,!!e.map,!!e.normalMap,!!e.roughnessMap,!!e.metalnessMap,!!e.emissiveMap,!!e.aoMap,!!(e.vertexColors&&n),!!e.transparent,+(e.alphaTest>0),e.side,+!!t,+!!r].join(`|`);h.has(a)||(h.add(a),_.push({mat:e,isInstanced:t,hasVC:!!(e.vertexColors&&n),receiveShadow:r}))};C.traverse(e=>{if(!e.isMesh||!e.material)return;let t=Array.isArray(e.material)?e.material:[e.material],n=!!e.geometry?.attributes?.color,r=!!e.isInstancedMesh;for(let i of t)v(i,r,n,!!e.receiveShadow)});let y=!o,b=y&&!!(n?.extensions?.has?.(`EXT_color_buffer_float`)||n?.extensions?.has?.(`EXT_color_buffer_half_float`)),x=n.toneMapping,S=n.getRenderTarget?.()??null,w=n.getActiveCubeFace?.()??0,T=n.getActiveMipmapLevel?.()??0,E=b?new a.WebGLRenderTarget(1,1,{type:a.HalfFloatType,depthBuffer:!0,stencilBuffer:!1}):null;try{for(let r=0;r<_.length;r++){let{mat:i,isInstanced:o,hasVC:s,receiveShadow:c}=_[r],l=s?d:u,f=o?new a.InstancedMesh(l,i,1):new a.Mesh(l,i);f.position.set(0,0,-5),f.receiveShadow=c,f.castShadow=!1,t.add(f),y&&(E&&n.setRenderTarget(E),n.toneMapping=a.NoToneMapping);try{await n.compileAsync(t,e)}catch{}finally{y&&(n.toneMapping=x,E&&n.setRenderTarget(S,w,T)),t.remove(f)}await $()}}finally{y&&(n.toneMapping=x,E&&n.setRenderTarget(S,w,T)),E?.dispose?.(),u.dispose(),d.dispose()}}function ce(e=.016,t=0,n=null,r=null){R.value=t,B&&(B.value=t),V.uTrackWeatherTime.value=t,H&&(H.uTrackWeatherTime.value=t),r&&te(r,t),p.update(e,t,n)}function Z(){C.removeFromParent(),g.dispose(),w.traverse(e=>{e.isMesh&&(e.geometry?.dispose?.(),e.material?.dispose?.())}),G&&G.traverse(e=>{if(!e.isMesh)return;e.geometry&&(e.geometry.boundsTree=null,e.geometry.dispose());let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e?.dispose?.()}),S.traverse(e=>{if(!e.isMesh)return;e.geometry&&(e.geometry.boundsTree=null,e.geometry.dispose());let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)if(e){for(let t of[`map`,`normalMap`,`roughnessMap`,`metalnessMap`,`aoMap`,`emissiveMap`,`bumpMap`])e[t]?.dispose?.();e.dispose?.()}}),f&&p.dispose()}return{root:C,circuitRoot:S,sunsetSky:p,fog:p.fog,colliders:M,usesLeanCollider:!!(G&&W!==N),sampler:K,trackData:c,sphereUniform:L,bhTimeUniform:R,weatherUniforms:V,weatherNodes:H,setBlackHoleSphere:ee,setWeather:te,headlightSpot:T,headlightSpotL:T,headlightSpotR:E,headlightSpots:D,setHeadlightBeam:k,warm:ie,update:ce,getEnvMap:ne,getEnvironmentNode:re,getEnvOvercastMix:Y,dispose:Z}}export{Oe as applyHeadlightBeamMode,we as buildTrackBvhSampler,Z as classifyTrackSurface,Q as convertTrackMaterialToWebGPUNode,me as createTrackWeatherUniforms,Y as deduplicateCoplanarFoliageTriangles,ke as loadTrackScene,be as tuneTrackMaterial};