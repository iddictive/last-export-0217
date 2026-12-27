import{B as e,Bt as t,Co as n,Dr as r,Ds as i,Gi as a,Gs as o,Is as s,Nr as c,Rs as l,Ur as u,V as d,Vt as f,Yi as p,Zr as m,et as h,jr as g,k as _,ks as ee,os as v,pi as y,pn as b,sn as x,wo as S,ws as C,xo as w}from"./three.core-D5Xlt4vV.js";import{t as T}from"./layout-CAaLbaKk.js";import{B as E,N as te,V as D}from"./fixtures-BHtkCwaf.js";import{n as O}from"./sources-C-oty6RO.js";import{S as k,x as A}from"./fixtures-3SrfYylH.js";var j={xCentre:.49,half:16.8,east:46,north:-42.4,south:7.8,roof:8.6,water:-8.8,offset:4.3,z:1,pitch:5.8,count:7,baseY:-5.96,padLength:4.36},{xCentre:M,z:ne,pitch:N}=j,re={crosshead:1,inspection:2,relay:4},P=(e,t,n,r=0xf6bc77,i=1)=>({bit:re[e]??0,name:e,position:t,target:n,color:r,current:i,radius:.055,angle:1.08}),ie=[P(`desk`,[3.35,-.45,6.11],[3.49,-2.65,6.73]),P(`inspection`,[-1.63,-.12,2.46],[-2.03,-2.69,1.45],0x98d6ca,.74),P(`crosshead`,[3.64,.66,-7.42],[3.43,-2.77,-7.3],8960212,.69),P(`relay`,[-3.85,-.08,-12.64],[-3.94,-3.26,-11.66],0xadcaaa,.49),P(`return`,[M,-.873,7.469],[M,-2.61,6.98],0xdf3422),P(`mooring`,[19.08,.485,-22.2],[20.85,-2.88,-22.2],0xffc181),P(`gantry`,[2.56,.132,-26.92],[.16,-1.285,-25.704],9881295,.61)],ae={foot:[-1.914,-3.36,1.65],yaw:-Math.PI/2},oe=[{foot:[2.64,-3.36,-2.277],yaw:Math.PI/2},...[1,3].flatMap(e=>[-1,1].map(t=>({foot:[M+t*2.22,-3.36,ne-N*e],yaw:t*Math.PI/2}))),...[-1,1].map((e,t)=>({foot:[M+e*8.6,.36,ne-(t*2+2)*N],yaw:-e*Math.PI/2}))];function se(e){let{foot:[t,,n]}=e<0?ae:oe[e];if(e===5)return{minX:t-.96,maxX:t+.96,minZ:n-1.065,maxZ:n+1.065};if(e===6)return{minX:t-.96,maxX:t+.96,minZ:j.north,maxZ:j.south};let r=t<M?-1:1,i=M+r*2.782,a=M+r*1.216;return{minX:Math.min(i,a),maxX:Math.max(i,a),minZ:n-.62,maxZ:n+1.48}}var ce={position:[M,-.82,j.north+3.05],period:44,spokes:22,drop:8.6},le={speed:.79,phase:(e,t)=>Math.sin(19*e+t)*3,xOffset:1.321,height:3.08,spokes:7},ue=[21.37,-3.36,-22.2],de=[35.52,0,-17.82],fe=({press:e=0,crowns:t=0,breakup:n=0,time:r=0})=>({preload:Math.max(e,t,n),release:n,time:r}),pe=`
${k}
${A}
  vec3 cellarDiffuseAir(vec3 clearColor,vec3 worldRay,float transfer){
    float rayLength=length(worldRay);
    if(rayLength<.0001)return clearColor;
    vec2 path=cellarMediumSegment(cameraPosition,worldRay/rayLength,rayLength);
    return clearColor*commonAirT(path.y-path.x,mix(.010,.018,transfer));
  }
`;function me(e,t,n){let r=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},i=r((Math.max(e,t)-.06)/.84),a=r((n-.08)/.85);return[1-Math.max(i,a),Math.max(0,i-a),a]}var he={minX:M+1.21,maxX:M+2.63,minZ:-.49,maxZ:3.8},ge=.86;function _e(e){let t=e+12.38,n=e+14.47,r=18.9,[,,i]=ue,a=1-5.5*N;return[{minX:e-5,maxX:e+5,minZ:3.8,maxZ:7.8},{minX:e-1.21,maxX:e+1.21,minZ:-7.13,maxZ:3.8},{minX:e-6,maxX:t,minZ:-8.465,maxZ:-7.13},{minX:e-1.21,maxX:e+1.21,minZ:a+.66,maxZ:-8.465},{minX:e-1.21,maxX:t,minZ:a-.66,maxZ:a+.66},{minX:t,maxX:n,minZ:a-.66,maxZ:-7.13},{minX:n,maxX:r,minZ:i-.88,maxZ:i+.88},{minX:r,maxX:22.31,minZ:i-1.72,maxZ:i+1.72},he,{minX:e+1.21,maxX:t,minZ:-19.96,maxZ:-18.64}]}var ve=[[-.16,-30.9],[.3,-24.94],[-.16,-18.28]];function ye(e,t=0){let[[n,r],[i,a],[,o]]=ve,s=r+(o-r)*Math.max(0,Math.min(1,e)),c=s<a?(s-r)/(a-r):(o-s)/(o-a),l=c*c*(3-2*c)*(1-Math.max(0,Math.min(1,t)));return[n+(i-n)*l,s]}var be=`assets/`,xe=`mobile/`,Se=()=>`last-export:graphics-retry:`+location.pathname;function Ce(e){try{let t=Se();return e===!0?sessionStorage.setItem(t,`1`):e===!1&&sessionStorage.removeItem(t),sessionStorage.getItem(t)===`1`}catch{return!1}}function we(e){if(e)try{let e=JSON.parse(document.getElementById(`mobileBytes`)?.textContent||`null`);if(e&&!Array.isArray(e)&&typeof e==`object`&&Object.keys(e).length&&Object.entries(e).every(([e,t])=>/^(?:art|props|architecture|yard)\/[a-z0-9_][a-z0-9._-]*\.(?:glb|webp)$/i.test(e)&&Number.isSafeInteger(t)&&t>0))return e}catch{}}function Te(){try{return JSON.parse(document.getElementById(`assetRevisions`)?.textContent)??{}}catch{return{}}}function Ee(e,t,n,r={}){if(!t&&!Object.keys(r).length||n.aborted)return;let i=new URL(be,document.baseURI).href,a=e.resolveURL,o=e.resolveURL=function(e){let n=a.call(this,e);if(typeof n!=`string`||/^(?:blob|data):/.test(n))return n;let o;try{o=new URL(n,document.baseURI).href}catch{return n}if(!o.startsWith(i))return n;let s=o.slice(i.length),c=s.split(/[?#]/)[0];if(t&&Object.hasOwn(t,c))return i+xe+s;if(!Object.hasOwn(r,c))return n;let l=new URL(o);return l.searchParams.set(`v`,r[c]),l.href};n.addEventListener(`abort`,()=>{e.resolveURL===o&&(e.resolveURL=a)},{once:!0})}function De(e,t){return t&&e?.startsWith(xe)&&Object.hasOwn(t,e.slice(7))?e.slice(7):e}var Oe=new Set([`proof`,`press`,`archive`,`entrance`,`landing`,`freight`,`legend0`,`legend1`,`legend2`,`exchange`,`tubes`,`wash`,`print`,`broadcast`,`tally`]),ke=new Set([`Pendant reflector`,`Meter illumination`,`Print / inspection lamp`]);function Ae(e,t,n){return e===`Frosted tungsten`?!t.endsWith(` stop lamp`):ke.has(e)||!e&&n.includes(`Second sitting • the last train`)}var je=`workshop-survey-v3`,Me=je+`-rgbd16.bin`,Ne=je+`-out.bin`,Pe=`hall-lantern-out.bin`,Fe=`lighting/lower-night-rgb16.bin`,Ie=`lighting/annex-sh-l2.bin`,Le=`lighting/carriage-apertures-r8.bin`,F,Re,ze=({quality:e,houseLight:t}={})=>e===`low`&&t!==!1;function Be(e,{serviceKey:t,reducedMotion:n,quality:r,houseLight:i,deferOutage:a=ze({quality:r,houseLight:i}),deferLowerArt:o},s){let c=new Map(Object.entries(e??{})),l=new Map(c),u=new Map,d=new Set;(!t||o)&&l.delete(Fe),o&&l.delete(`art/ebb.glb`),n&&l.delete(Le),a&&(l.delete(`lighting/`+Ne),l.delete(`lighting/`+Pe)),l.delete(Ie);let f=0,p=0,m=!!l.size;for(let e of l.values())!Number.isSafeInteger(e)||e<=0?m=!1:p+=e;function h(){s(f,m&&!d.size?p:null)}function g(e,t,n=!1){if(!e||!l.has(e)&&c.has(e)&&e!==Ie||(l.has(e)||(m=!1),!Number.isSafeInteger(t)||t<=0))return;let r=u.get(e)??0,i=l.get(e);(t>i||n&&t!==i)&&(m=!1),n&&d.delete(e),t>r&&(u.set(e,t),f+=t-r),(t>r||n)&&h()}return h(),{add:g,done(e,t){g(e,t||l.get(e),!0)},fail(e){e&&(d.add(e),h())},finish(){f!==p&&(m=!1),h()}}}function Ve(e){let t=e.body,n=F?.(e.url);if(!t||!n||!globalThis.TransformStream)return t;let r=0;return t.pipeThrough(new TransformStream({transform(e,t){r+=e.byteLength,n(r),t.enqueue(e)},flush(){n(r,!0)}}))}async function He(e){let t=F?.(e.url),n=await e.arrayBuffer();return t?.(n.byteLength,!0),n}async function Ue(e){try{let e=JSON.parse(document.getElementById(`startupBytes`)?.textContent||`null`);return e&&Object.keys(e).length?e:null}catch{return null}}function We(e,t,n,r){Re?.();let i=new URL(`assets/`,document.baseURI).href,a,o,s=0,c,l=!1;function u(){s=0;let e=document.documentElement.lang||`en`;e!==a&&(o=new Intl.NumberFormat(e,{minimumFractionDigits:1,maximumFractionDigits:1}),a=e);let[t,r]=c,i=o.format(t/10)+(r?` / `+o.format(r/10):``)+(e===`ru`?` МБ`:` MB`);n.textContent!==i&&(n.textContent=i)}if(r&&t.mobile)for(let e of Object.keys(r))r[e]=t.mobile[e]??r[e];let d=Be(r,t,(e,t)=>{let n=t?Math.max(1,Math.round(t/1e5)):0,r=t?e===t?n:Math.min(n-1,Math.floor(e/1e5)):Math.floor(e/1e5);(c?.[0]!==r||c[1]!==n)&&(c=[r,n],!l&&!s&&(s=requestAnimationFrame(u)))});function f(e){if(typeof e!=`string`||!e||e.startsWith(`blob:`)||e.startsWith(`data:`))return;let n;try{n=new URL(e,document.baseURI).href}catch{return}if(!n.startsWith(i))return;let r=De(n.slice(i.length).split(/[?#]/)[0],t.mobile);if(/\.(?:bin|webp|glb)$/.test(r)&&!r.startsWith(`art/annex-0217`)&&!(r.startsWith(`lighting/lower-night-`)&&r!==Fe))return r}let p=e=>{let t=f(e);if(t)return(e,n)=>{l||d.add(t,e,n)}};F=p;let m=new Set,h=e.onProgress,g=e.onError,_=e.onError=function(e){l||(m.add(e),d.fail(f(e))),g?.call(this,e)},ee=e.onProgress=function(e,...t){!l&&!m.delete(e)&&d.done(f(e)),h?.call(this,e,...t)};function v(e){if(!l)for(let t of e){let e=f(t.name);e&&(t.responseStatus>=400?d.fail(e):t.decodedBodySize>0?d.done(e,t.decodedBodySize):(t.responseStatus===200||t.responseStatus===304)&&d.done(e))}}let y;try{y=new PerformanceObserver(e=>v(e.getEntries())),y.observe({type:`resource`})}catch{}function b(t=!0){l||(y&&(t&&v(y.takeRecords()),y.disconnect()),l=!0,F===p&&(F=null,Re=null),e.onProgress===ee&&(e.onProgress=h),e.onError===_&&(e.onError=g),cancelAnimationFrame(s),t&&(d.finish(),u()))}return Re=()=>b(!1),{paint(){l||u()},stop:b}}var[Ge,Ke,qe]=O.position.map((e,t)=>e-O.target[t]),I=Ge/Ke,Je=qe/Ke,L=e=>e.toFixed(7),Ye=D.map(({span:[,e],profile:{ridge:t,ridgeY:n,curbY:r},bays:i,patina:a})=>{let o=(n-r)/(e-t),s=(n+o*t)/(1+o*I),c=o/(1+o*I),l=i.map(([e,t],n)=>{let r=(t-e)/6,i=[];for(let t=0;t<6;t++)te(a+n,t)&&i.push(`abs(z-(`+L(e+r*(t+.5))+`))-`+L(r*.5-.009));let o=i.reduce((e,t)=>`min(`+e+`,`+t+`)`);return`if(z>${L(e)} && z<${L(t)}){
      float spread=clamp((h-p.y)*.004,.003,.026);
      return mix(.14,.938,smoothstep(-spread,spread,${o}));
    }`});return`
    if(q.x>${L(t-I*n)} && q.x<${L(e-I*r)}) {
      float h=${L(s)}-${L(c)}*q.x;
      if(p.y>=h-.001)return 1.;
      float z=q.y+h*${L(Je)};
      ${l.join(`
`)}
    }`}),[Xe,Ze,Qe]=E.position,[$e,et]=E.size,tt=`
  float roofTransmission(vec3 p) {
    if(p.y>${L(Math.max(...D.map(e=>e.profile.ridgeY)))})return 1.;
    vec2 q=p.xz-p.y*vec2(${L(I)},${L(Je)});
    if(p.y<${L(Ze-.001)} && all(lessThan(abs(q-vec2(${L(Xe-I*Ze)},${L(Qe-Je*Ze)})),
        vec2(${L($e/2)},${L(et/2)}))))return .44;
    ${Ye.join(`
`)}
    return 1.;
  }
`,{archive:R,annex:{rinse:z,archiveDoor:nt,yardDoor:rt,yard:it},broadcastBooth:at}=T,{chamber:ot,opening:st}=at,B=e=>Number.isInteger(e)?e+`.0`:String(e),V=(e,t,n,r,i,a)=>`vec3(${[e,t,n].map(B)}), vec3(${[r,i,a].map(B)})`,ct=V(-8,0,R.maxZ,8,5.7,8),lt=V(R.minX,0,R.minZ,R.maxX,3.65,R.maxZ),ut=V(nt.minX,0,z.maxZ,nt.maxX,2.88,R.minZ),dt=V(nt.maxX,st.minY,ot.minZ,ot.maxX,st.maxY,ot.maxZ),ft=V(z.minX,0,z.minZ,z.maxX,3.36,z.maxZ),pt=V(z.maxX,0,rt.minZ,it.minX,3.12,rt.maxZ),mt=`
  vec3 airInv(vec3 d) {
    return sign(d) / max(abs(d),vec3(1.e-9));
  }
  vec2 airClip(vec3 o, vec3 inv, vec3 lo, vec3 hi) {
    vec3 a=(lo-o)*inv, b=(hi-o)*inv;
    vec3 low=min(a,b), high=max(a,b);
    // Closed slab even for a ray running exactly along the face.
    high=mix(high,step(lo,o)*step(o,hi),equal(inv,vec3(0.)));
    float u=max(0.,max(low.x,max(low.y,low.z)));
    float v=min(1.,min(high.x,min(high.y,high.z)));
    return v>u ? vec2(u,v) : vec2(0.);
  }
  vec2 workshopSpan(vec3 origin, vec3 offset) {
    return airClip(origin,airInv(offset),${ct});
  }
`,ht=mt+`
  // Clear lower envelope of our night Sky. Its green optical depth is
  // betaRayleigh*8400 + betaMie*1250 at turbidity 4.7 (Three r187).
  // Keep the cloud texture on the sky; do not project it onto buildings.
  vec3 streetRadiance(vec3 ray, vec3 horizon, float tau) {
    float up=max(0.,ray.y)*inversesqrt(max(1.e-6,dot(ray,ray)));
    vec3 clear=exp(-vec3(.05345,.121016,.264634)*inversesqrt(up*up+.00075));
    vec3 openSky=horizon*mix(.02,1.,smoothstep(.02,.48,1.-clear.g))+.004*clear;
    // Reduce only diffuse air radiance in the working foreground.
    // Preserve extinction, cast light and the distant sky transition.
    openSky*=1.-.12*(1.-smoothstep(18.,44.,length(ray)));
    if (min(cameraPosition.y,cameraPosition.y+ray.y)>=3.915) return openSky;

    // Projected solid angle of the 4.55 m continuous deck at y=3.915.
    // Integrate along the sightline, weighted by d(1-exp(-tau*t*t)).
    vec3 t=vec3(.112701665,.5,.887298335);
    vec3 h=3.915-cameraPosition.y-ray.y*t;
    vec3 x=cameraPosition.x-13.+ray.x*t;
    vec3 a=2.275-x, b=2.275+x, h2=max(h*h,vec3(1.e-6));
    vec3 shade=.5*(a*inversesqrt(a*a+h2)+b*inversesqrt(b*b+h2))*step(0.,h);
    // A subpixel MSAA silhouette can extrapolate a perspective varying
    // far beyond the clip volume. Cancel the common e^(-tau*t0²) in
    // numerator and denominator: the first weight can no longer underflow.
    // The other two are already below float range for tau > 512.
    vec3 weight=vec3(5.,8.,5.)*t*exp(-min(tau,512.)*(t*t-t.x*t.x));
    return openSky*(1.-dot(shade,weight)/dot(vec3(1.),weight));
  }
  float airLength(vec3 o, vec3 inv, vec3 lo, vec3 hi) {
    vec2 span=airClip(o,inv,lo,hi);
    return span.y-span.x;
  }
  bool airContains(vec3 a, vec3 b, vec3 lo, vec3 hi) {
    return all(greaterThanEqual(a,lo)) && all(lessThanEqual(b,hi));
  }
  float dryFraction(vec3 origin, vec3 offset) {
    vec3 end=origin+offset;
    vec3 a=min(origin,end), b=max(origin,end);
    if(a.x>8. || a.z>8. || b.x< -8. || b.z<${B(z.minZ)} || a.y>5.7 || b.y<0.) return 0.;
    if(a.z>=${B(R.maxZ)}) {
      if(airContains(a,b,${ct})) return 1.;
      vec2 t=workshopSpan(origin,offset);
      return t.y-t.x;
    }
    if(airContains(a,b,${ft}) || airContains(a,b,${lt})) return 1.;
    vec3 inv=airInv(offset);
    float total=0.;
    if(b.z>=${B(R.maxZ)}) total+=airLength(origin,inv,${ct});
    if(b.z>=${B(R.minZ)}) total+=airLength(origin,inv,${lt});
    if(a.z<${B(R.minZ)} && b.z>${B(z.maxZ)}) {
      total+=airLength(origin,inv,${ut});
      if(b.x>${B(nt.maxX)}) total+=airLength(origin,inv,${dt});
    }
    if(a.z<=${B(z.maxZ)}) {
      if(a.x<=${B(z.maxX)}) total+=airLength(origin,inv,${ft});
      if(b.x>${B(z.maxX)}) total+=airLength(origin,inv,${pt});
    }
    return min(total,1.);
  }
`,gt=`#include <fog_vertex>`,_t=`#include <fog_fragment>`,vt=`fogDensity * fogDensity * vFogDepth * vFogDepth`,yt=`fogColor, fogFactor`,bt=new WeakMap;function xt(e){return bt.has(e)||bt.set(e,{value:0}),bt.get(e)}var St=new WeakMap,Ct=()=>({value:!1,earlyVeil:{value:0},finalVeil:{value:0},transferVeil:{value:0},slitOrigins:{value:[new l,new l]},slitAxes:{value:[new l,new l]},slitColors:{value:[new l,new l]}});function wt(e){return St.has(e)||St.set(e,Ct()),St.get(e)}var Tt=`
float cellarDepth(vec3 delta) {
  float len=length(delta);
  if(len<.0001)return 0.;
  float climb=max(delta.y,0.);
  float height=cameraPosition.y;
  float path=climb>0.0001?clamp((9.-height)/climb,0.,1.):1.;
  float thinning=smoothstep(7.5,15.,max(height,height+delta.y));
  return len*mix(1.,.19+.81*path,thinning);
}
`;function Et(e,t,n){let r=e.ShaderChunk?.fog_fragment;if(e.REVISION!==`188`||!r?.includes(vt)||!r.includes(yt)||!t.vertexShader.includes(gt)||!t.fragmentShader.includes(_t))return;t.uniforms.virtualPlateX=xt(n),t.uniforms.cellarFog=wt(n);let i=t.uniforms.cellarFog;t.uniforms.earlyVeil=i.earlyVeil,t.uniforms.cellarVeil=i.finalVeil,t.uniforms.transferVeil=i.transferVeil;let a=t.fragmentShader.includes(`varying highp vec3 vQuayOffset;`),o=t.fragmentShader.includes(`varying vec3 vViewPosition;`),s=a?`vQuayOffset`:o?`(-vViewPosition * mat3(viewMatrix))`:`vStreetOffset`,c=a||o?``:`varying highp vec3 vStreetOffset;
`;c&&(t.vertexShader=c+t.vertexShader.replace(gt,gt+`
  vStreetOffset=mvPosition.xyz * mat3(viewMatrix);`));let l=`
    #if defined(USE_FOG) && defined(FOG_EXP2)
      vec3 airStart=cameraPosition, airPath=${s};
      if(virtualPlateX!=0. && airPath.x<-.00001) {
        float back=clamp((virtualPlateX-cameraPosition.x)/airPath.x,0.,1.);
        airStart+=back*airPath;
        airPath*=1.-back;
      }
      float rayLength=length(airPath);
      float rainTau;
      if(cellarFog){
        float column=fogDensity*cellarDepth(airPath);
        rainTau=column*column;
      }else{
        // Preserve the old 1e-6 transmittance floor without exp/log per fragment.
        float metres=rayLength*(1.-dryFraction(airStart,airPath));
        rainTau=min(13.815511,outdoorAirTau(metres,fogDensity*1.48));
      }
      vec3 clearHall=gl_FragColor.rgb;
      // A light veil on the resolved geometry, not a colour wash on the
      // sky. It builds by object depth and tops out below 12% extinction.
      if(cellarFog && cellarVeil>0.)
        rainTau+=cellarVeil*smoothstep(2.5,31.,length(airPath));
      vec3 rainTint = !cellarFog && rainTau>0. ? streetRadiance(${s},fogColor,rainTau)*.94 : fogColor;
    #else
      #define rainTint fogColor
    #endif
  `;t.fragmentShader=`uniform float virtualPlateX;
uniform bool cellarFog;
uniform float earlyVeil,cellarVeil,transferVeil;
`+c+Tt+pe+ht+t.fragmentShader.replace(_t,`{
`+l+r.replace(vt,`rainTau`).replace(yt,`rainTint, fogFactor`)+`
    #if defined(USE_FOG) && defined(FOG_EXP2)
      if(cellarFog && earlyVeil>0.){
        float transfer=clamp(transferVeil/max(.0001,earlyVeil),0.,1.);
        vec3 developed=cellarDiffuseAir(clearHall,airPath,transfer);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,developed,earlyVeil);
      }
    #endif
  
}`)}var Dt=(()=>{let t=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),n=new Float32Array([0,0,2,0,0,2]),r=new d;return r.setAttribute(`position`,new e(t,3)),r.setAttribute(`uv`,new e(n,2)),r})(),H=class e{static get fullscreenGeometry(){return Dt}constructor(e=`Pass`,t=new n,r=new a){this.name=e,this.renderer=null,this.scene=t,this.camera=r,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){let t=this.fullscreenMaterial;t!==null&&(t.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen===null?null:this.screen.material}set fullscreenMaterial(t){let r=this.screen;r===null?(r=new m(e.fullscreenGeometry,t),r.frustumCulled=!1,this.scene===null&&(this.scene=new n),this.scene.add(r),this.screen=r):r.material=t}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,t=_){}render(e,t,n,r,i){throw Error(`Render method not implemented!`)}setSize(e,t){}initialize(e,t,n){}dispose(){for(let t of Object.keys(this)){let n=this[t];(n instanceof o||n instanceof u||n instanceof v||n instanceof e)&&this[t].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},Ot=class extends H{constructor(){super(`ClearMaskPass`,null,null),this.needsSwap=!1}render(e,t,n,r,i){let a=e.state.buffers.stencil;a.setLocked(!1),a.setTest(!1)}},kt=`#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`,At=`varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}`,jt=class extends S{constructor(){super({name:`CopyMaterial`,defines:{COLOR_SPACE_CONVERSION:`1`,DEPTH_PACKING:`0`,COLOR_WRITE:`1`},uniforms:{inputBuffer:new C(null),depthBuffer:new C(null),channelWeights:new C(null),opacity:new C(1)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:kt,vertexShader:At}),this.depthFunc=1}get inputBuffer(){return this.uniforms.inputBuffer.value}set inputBuffer(e){let t=e!==null;this.colorWrite!==t&&(t?this.defines.COLOR_WRITE=!0:delete this.defines.COLOR_WRITE,this.colorWrite=t,this.needsUpdate=!0),this.uniforms.inputBuffer.value=e}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(e){let t=e!==null;this.depthWrite!==t&&(t?this.defines.DEPTH_WRITE=!0:delete this.defines.DEPTH_WRITE,this.depthTest=t,this.depthWrite=t,this.needsUpdate=!0),this.uniforms.depthBuffer.value=e}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}get colorSpaceConversion(){return this.defines.COLOR_SPACE_CONVERSION!==void 0}set colorSpaceConversion(e){this.colorSpaceConversion!==e&&(e?this.defines.COLOR_SPACE_CONVERSION=!0:delete this.defines.COLOR_SPACE_CONVERSION,this.needsUpdate=!0)}get channelWeights(){return this.uniforms.channelWeights.value}set channelWeights(e){e===null?delete this.defines.USE_WEIGHTS:(this.defines.USE_WEIGHTS=`1`,this.uniforms.channelWeights.value=e),this.needsUpdate=!0}setInputBuffer(e){this.uniforms.inputBuffer.value=e}getOpacity(e){return this.uniforms.opacity.value}setOpacity(e){this.uniforms.opacity.value=e}},Mt=class extends H{constructor(e,t=!0){super(`CopyPass`),this.fullscreenMaterial=new jt,this.needsSwap=!1,this.renderTarget=e,e===void 0&&(this.renderTarget=new o(1,1,{minFilter:r,magFilter:r,stencilBuffer:!1,depthBuffer:!1}),this.renderTarget.texture.name=`CopyPass.Target`),this.autoResize=t}get resize(){return this.autoResize}set resize(e){this.autoResize=e}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}setAutoResizeEnabled(e){this.autoResize=e}render(e,t,n,r,i){this.fullscreenMaterial.inputBuffer=t.texture,e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){this.autoResize&&this.renderTarget.setSize(e,t)}initialize(e,t,n){n!==void 0&&(this.renderTarget.texture.type=n,n===1009?e!==null&&e.outputColorSpace===`srgb`&&(this.renderTarget.texture.colorSpace=w):this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`)}},Nt=new h,Pt=class extends H{constructor(e=!0,t=!0,n=!1){super(`ClearPass`,null,null),this.needsSwap=!1,this.color=e,this.depth=t,this.stencil=n,this.overrideClearColor=null,this.overrideClearAlpha=-1}setClearFlags(e,t,n){this.color=e,this.depth=t,this.stencil=n}getOverrideClearColor(){return this.overrideClearColor}setOverrideClearColor(e){this.overrideClearColor=e}getOverrideClearAlpha(){return this.overrideClearAlpha}setOverrideClearAlpha(e){this.overrideClearAlpha=e}render(e,t,n,r,i){let a=this.overrideClearColor,o=this.overrideClearAlpha,s=e.getClearAlpha(),c=a!==null,l=o>=0;c?(e.getClearColor(Nt),e.setClearColor(a,l?o:s)):l&&e.setClearAlpha(o),e.setRenderTarget(this.renderToScreen?null:t),e.clear(this.color,this.depth,this.stencil),c?e.setClearColor(Nt,s):l&&e.setClearAlpha(s)}},Ft=class extends H{constructor(e,t){super(`MaskPass`,e,t),this.needsSwap=!1,this.clearPass=new Pt(!1,!1,!0),this.inverse=!1}set mainScene(e){this.scene=e}set mainCamera(e){this.camera=e}get inverted(){return this.inverse}set inverted(e){this.inverse=e}get clear(){return this.clearPass.enabled}set clear(e){this.clearPass.enabled=e}getClearPass(){return this.clearPass}isInverted(){return this.inverted}setInverted(e){this.inverted=e}render(e,t,n,r,i){let a=e.getContext(),o=e.state.buffers,s=this.scene,c=this.camera,l=this.clearPass,u=+!this.inverted,d=1-u;o.color.setMask(!1),o.depth.setMask(!1),o.color.setLocked(!0),o.depth.setLocked(!0),o.stencil.setTest(!0),o.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),o.stencil.setFunc(a.ALWAYS,u,0xffffffff),o.stencil.setClear(d),o.stencil.setLocked(!0),this.clearPass.enabled&&(this.renderToScreen?l.render(e,null):(l.render(e,t),l.render(e,n))),this.renderToScreen?(e.setRenderTarget(null),e.render(s,c)):(e.setRenderTarget(t),e.render(s,c),e.setRenderTarget(n),e.render(s,c)),o.color.setLocked(!1),o.depth.setLocked(!1),o.stencil.setLocked(!1),o.stencil.setFunc(a.EQUAL,1,0xffffffff),o.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),o.stencil.setLocked(!0)}};function It(e,t){let n=e.getContext();if(t<=0||typeof n.renderbufferStorageMultisample!=`function`)return 0;let r=n.getParameter(n.MAX_SAMPLES),i=Math.min(t,r);if(i<=0)return 0;let a=n.getParameter(n.RENDERBUFFER_BINDING),o=n.createRenderbuffer();try{return n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorageMultisample(n.RENDERBUFFER,i,n.RGBA8,1,1),i}catch{return 0}finally{n.bindRenderbuffer(n.RENDERBUFFER,a),n.deleteRenderbuffer(o)}}var Lt=.001,Rt=1e3,zt=class{constructor(){this.startTime=performance.now(),this.previousTime=0,this.currentTime=0,this._delta=0,this._elapsed=0,this._fixedDelta=1e3/60,this.timescale=1,this.useFixedDelta=!1,this._autoReset=!1}get autoReset(){return this._autoReset}set autoReset(e){typeof document<`u`&&document.hidden!==void 0&&(e?document.addEventListener(`visibilitychange`,this):document.removeEventListener(`visibilitychange`,this),this._autoReset=e)}get delta(){return this._delta*Lt}get fixedDelta(){return this._fixedDelta*Lt}set fixedDelta(e){this._fixedDelta=e*Rt}get elapsed(){return this._elapsed*Lt}update(e){this.useFixedDelta?this._delta=this.fixedDelta:(this.previousTime=this.currentTime,this.currentTime=(e===void 0?performance.now():e)-this.startTime,this._delta=this.currentTime-this.previousTime),this._delta*=this.timescale,this._elapsed+=this._delta}reset(){this._delta=0,this._elapsed=0,this.currentTime=performance.now()-this.startTime}getDelta(){return this.delta}getElapsed(){return this.elapsed}handleEvent(e){document.hidden||(this.currentTime=performance.now()-this.startTime)}dispose(){this.autoReset=!1}},Bt=class{constructor(e=null,{depthBuffer:t=!0,stencilBuffer:n=!1,multisampling:r=0,frameBufferType:a=i}={}){this.renderer=null,this.inputBuffer=this.createBuffer(t,n,a,r),this.outputBuffer=this.inputBuffer.clone(),this.copyPass=new Mt,this.depthRenderTarget=null,this.passes=[],this.timer=new zt,this.autoRenderToScreen=!0,this.setRenderer(e)}get stableDepthTexture(){return this.depthRenderTarget===null?null:this.depthRenderTarget.depthTexture}get multisampling(){return this.inputBuffer.samples}set multisampling(e){let t=this.renderer===null?e:It(this.renderer,e);this.multisampling!==t&&(this.inputBuffer.samples=t,this.outputBuffer.samples=t,this.inputBuffer.dispose(),this.outputBuffer.dispose())}getTimer(){return this.timer}getRenderer(){return this.renderer}setRenderer(e){if(this.renderer=e,e!==null){let t=e.getSize(new s),n=e.getContext().getContextAttributes().alpha,r=this.inputBuffer.texture.type;r===1009&&e.outputColorSpace===`srgb`&&(this.inputBuffer.texture.colorSpace=w,this.outputBuffer.texture.colorSpace=w,this.inputBuffer.dispose(),this.outputBuffer.dispose());let i=this.multisampling;this.multisampling=i,e.autoClear=!1,this.setSize(t.width,t.height);for(let t of this.passes)t.initialize(e,n,r)}}replaceRenderer(e,t=!0){let n=this.renderer,r=n.domElement.parentNode;return this.setRenderer(e),t&&r!==null&&(r.removeChild(n.domElement),r.appendChild(e.domElement)),n}createDepthTexture(){let e=new f;e.name=`EffectComposer.InputDepth`,this.inputBuffer.stencilBuffer?(e.format=t,e.type=ee):e.type=b;let n=new f;n.format=e.format,n.type=e.type,n.name=`EffectComposer.OutputDepth`;let r=new f;r.format=e.format,r.type=e.type,r.name=`EffectComposer.StableDepth`,this.inputBuffer.depthTexture=e,this.outputBuffer.depthTexture=n,this.inputBuffer.dispose(),this.outputBuffer.dispose();let{width:i,height:a}=this.inputBuffer;this.depthRenderTarget=new o(i,a,{depthBuffer:!0,stencilBuffer:this.inputBuffer.stencilBuffer,depthTexture:r})}blitDepthBuffer(e){let t=this.renderer,n=this.depthRenderTarget,r=t.properties,i=t.getContext();t.setRenderTarget(n);let a=r.get(e).__webglFramebuffer,o=r.get(n).__webglFramebuffer,s=e.stencilBuffer?i.DEPTH_BUFFER_BIT|i.STENCIL_BUFFER_BIT:i.DEPTH_BUFFER_BIT;i.bindFramebuffer(i.READ_FRAMEBUFFER,a),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,o),i.blitFramebuffer(0,0,e.width,e.height,0,0,n.width,n.height,s,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),t.setRenderTarget(null)}deleteDepthTexture(){let e=this.stableDepthTexture;for(let t of this.passes)t.getDepthTexture()===e&&t.setDepthTexture(null);this.depthRenderTarget!==null&&(this.depthRenderTarget.dispose(),this.depthRenderTarget=null),this.inputBuffer.depthTexture!==null&&(this.inputBuffer.depthTexture.dispose(),this.inputBuffer.depthTexture=null),this.outputBuffer.depthTexture!==null&&(this.outputBuffer.depthTexture.dispose(),this.outputBuffer.depthTexture=null)}createBuffer(e,t,n,i){let a=this.renderer,c=a===null?new s:a.getDrawingBufferSize(new s),l=new o(c.width,c.height,{minFilter:r,magFilter:r,samples:i,stencilBuffer:t,depthBuffer:e,type:n});return n===1009&&a!==null&&a.outputColorSpace===`srgb`&&(l.texture.colorSpace=w),l.texture.name=`EffectComposer.Buffer`,l.texture.generateMipmaps=!1,l}setMainScene(e){for(let t of this.passes)t.mainScene=e}setMainCamera(e){for(let t of this.passes)t.mainCamera=e}addPass(e,t){let n=this.passes,r=this.renderer,i=r.getDrawingBufferSize(new s),a=r.getContext().getContextAttributes().alpha,o=this.inputBuffer.texture.type;if(e.renderer=r,e.setSize(i.width,i.height),e.initialize(r,a,o),this.autoRenderToScreen&&(n.length>0&&(n[n.length-1].renderToScreen=!1),e.renderToScreen&&(this.autoRenderToScreen=!1)),t===void 0?n.push(e):n.splice(t,0,e),this.autoRenderToScreen&&(n[n.length-1].renderToScreen=!0),e.needsDepthTexture||this.depthRenderTarget!==null){if(this.depthRenderTarget===null){this.createDepthTexture();for(let e of n)e.setDepthTexture(this.stableDepthTexture)}else e.setDepthTexture(this.stableDepthTexture)}}removePass(e){let t=this.passes,n=t.indexOf(e);if(n!==-1&&t.splice(n,1).length>0){let r=this.stableDepthTexture;r!==null&&(t.reduce((e,t)=>e||t.needsDepthTexture,!1)||(e.getDepthTexture()===r&&e.setDepthTexture(null),this.deleteDepthTexture())),this.autoRenderToScreen&&n===t.length&&(e.renderToScreen=!1,t.length>0&&(t[t.length-1].renderToScreen=!0))}}removeAllPasses(){let e=this.passes;this.deleteDepthTexture(),e.length>0&&(this.autoRenderToScreen&&(e[e.length-1].renderToScreen=!1),this.passes=[])}render(e){let t=this.renderer,n=this.copyPass,r=this.inputBuffer,i=this.outputBuffer,a,o=!1;e===void 0&&(this.timer.update(),e=this.timer.getDelta());for(let s of this.passes)if(s.enabled){if(s.render(t,r,i,e,o),s.needsDepthBlit&&this.depthRenderTarget!==null&&this.blitDepthBuffer(r),s.needsSwap){if(o){n.renderToScreen=s.renderToScreen;let a=t.getContext(),c=t.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,0xffffffff),n.render(t,r,i,e,o),c.setFunc(a.EQUAL,1,0xffffffff)}a=r,r=i,i=a}s instanceof Ft?o=!0:s instanceof Ot&&(o=!1)}}setSize(e,t,n){let r=this.renderer,i=r.getSize(new s);(e===void 0||t===void 0)&&(e=i.width,t=i.height),(i.width!==e||i.height!==t)&&r.setSize(e,t,n);let a=r.getDrawingBufferSize(new s);this.inputBuffer.setSize(a.width,a.height),this.outputBuffer.setSize(a.width,a.height),this.depthRenderTarget!==null&&this.depthRenderTarget.setSize(a.width,a.height);for(let e of this.passes)e.setSize(a.width,a.height)}reset(){this.dispose(),this.autoRenderToScreen=!0}dispose(){for(let e of this.passes)e.dispose();this.deleteDepthTexture(),this.inputBuffer.dispose(),this.outputBuffer.dispose(),this.copyPass.dispose(),this.timer.dispose(),this.passes=[],H.fullscreenGeometry.dispose()}},U={NONE:0,DEPTH:1,CONVOLUTION:2},W={FRAGMENT_HEAD:`FRAGMENT_HEAD`,FRAGMENT_MAIN_UV:`FRAGMENT_MAIN_UV`,FRAGMENT_MAIN_IMAGE:`FRAGMENT_MAIN_IMAGE`,VERTEX_HEAD:`VERTEX_HEAD`,VERTEX_MAIN_SUPPORT:`VERTEX_MAIN_SUPPORT`},Vt=class{constructor(){this.shaderParts=new Map([[W.FRAGMENT_HEAD,null],[W.FRAGMENT_MAIN_UV,null],[W.FRAGMENT_MAIN_IMAGE,null],[W.VERTEX_HEAD,null],[W.VERTEX_MAIN_SUPPORT,null]]),this.defines=new Map,this.uniforms=new Map,this.blendModes=new Map,this.extensions=new Set,this.attributes=U.NONE,this.varyings=new Set,this.uvTransformation=!1,this.readDepth=!1,this.colorSpace=c}},Ht=!1,Ut=class{constructor(e=null){this.originalMaterials=new Map,this.material=null,this.materials=null,this.materialsBackSide=null,this.materialsDoubleSide=null,this.materialsFlatShaded=null,this.materialsFlatShadedBackSide=null,this.materialsFlatShadedDoubleSide=null,this.setMaterial(e),this.meshCount=0,this.replaceMaterial=e=>{if(e.isMesh){let t;if(e.material.flatShading)switch(e.material.side){case 2:t=this.materialsFlatShadedDoubleSide;break;case 1:t=this.materialsFlatShadedBackSide;break;default:t=this.materialsFlatShaded}else switch(e.material.side){case 2:t=this.materialsDoubleSide;break;case 1:t=this.materialsBackSide;break;default:t=this.materials}this.originalMaterials.set(e,e.material),e.material=e.isSkinnedMesh?t[2]:e.isInstancedMesh?t[1]:t[0],++this.meshCount}}}cloneMaterial(e){if(!(e instanceof S))return e.clone();let t=e.uniforms,n=new Map;for(let e in t){let r=t[e].value;r.isRenderTargetTexture&&(t[e].value=null,n.set(e,r))}let r=e.clone();for(let e of n)t[e[0]].value=e[1],r.uniforms[e[0]].value=e[1];return r}setMaterial(e){if(this.disposeMaterials(),this.material=e,e!==null){let t=this.materials=[this.cloneMaterial(e),this.cloneMaterial(e),this.cloneMaterial(e)];for(let n of t)n.uniforms=Object.assign({},e.uniforms),n.side=0;t[2].skinning=!0,this.materialsBackSide=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.side=1,n}),this.materialsDoubleSide=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.side=2,n}),this.materialsFlatShaded=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.flatShading=!0,n}),this.materialsFlatShadedBackSide=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.flatShading=!0,n.side=1,n}),this.materialsFlatShadedDoubleSide=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.flatShading=!0,n.side=2,n})}}render(e,t,n){let r=e.shadowMap.enabled;if(e.shadowMap.enabled=!1,Ht){let r=this.originalMaterials;this.meshCount=0,t.traverse(this.replaceMaterial),e.render(t,n);for(let e of r)e[0].material=e[1];this.meshCount!==r.size&&r.clear()}else{let r=t.overrideMaterial;t.overrideMaterial=this.material,e.render(t,n),t.overrideMaterial=r}e.shadowMap.enabled=r}disposeMaterials(){if(this.material!==null){let e=this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);for(let t of e)t.dispose()}}dispose(){this.originalMaterials.clear(),this.disposeMaterials()}static get workaroundEnabled(){return Ht}static set workaroundEnabled(e){Ht=e}},G=-1,K=class extends x{constructor(e=null,t=G,n=G,r=1){super(),e!==null&&this.addEventListener(`change`,()=>e.setSize(this.baseSize.width,this.baseSize.height)),this.baseSize=new s(1,1),this.preferredSize=new s(t,n),this.target=this.preferredSize,this.s=r,this.effectiveSize=new s,this.addEventListener(`change`,()=>this.updateEffectiveSize()),this.updateEffectiveSize()}updateEffectiveSize(){let e=this.baseSize,t=this.preferredSize,n=this.effectiveSize,r=this.scale;n.width=t.width===G?t.height===G?Math.round(e.width*r):Math.round(t.height*(e.width/Math.max(e.height,1))):t.width,n.height=t.height===G?t.width===G?Math.round(e.height*r):Math.round(t.width/Math.max(e.width/Math.max(e.height,1),1)):t.height}get width(){return this.effectiveSize.width}set width(e){this.preferredWidth=e}get height(){return this.effectiveSize.height}set height(e){this.preferredHeight=e}getWidth(){return this.width}getHeight(){return this.height}get scale(){return this.s}set scale(e){this.s!==e&&(this.s=e,this.preferredSize.setScalar(G),this.dispatchEvent({type:`change`}))}getScale(){return this.scale}setScale(e){this.scale=e}get baseWidth(){return this.baseSize.width}set baseWidth(e){this.baseSize.width!==e&&(this.baseSize.width=e,this.dispatchEvent({type:`change`}))}getBaseWidth(){return this.baseWidth}setBaseWidth(e){this.baseWidth=e}get baseHeight(){return this.baseSize.height}set baseHeight(e){this.baseSize.height!==e&&(this.baseSize.height=e,this.dispatchEvent({type:`change`}))}getBaseHeight(){return this.baseHeight}setBaseHeight(e){this.baseHeight=e}setBaseSize(e,t){(this.baseSize.width!==e||this.baseSize.height!==t)&&(this.baseSize.set(e,t),this.dispatchEvent({type:`change`}))}get preferredWidth(){return this.preferredSize.width}set preferredWidth(e){this.preferredSize.width!==e&&(this.preferredSize.width=e,this.dispatchEvent({type:`change`}))}getPreferredWidth(){return this.preferredWidth}setPreferredWidth(e){this.preferredWidth=e}get preferredHeight(){return this.preferredSize.height}set preferredHeight(e){this.preferredSize.height!==e&&(this.preferredSize.height=e,this.dispatchEvent({type:`change`}))}getPreferredHeight(){return this.preferredHeight}setPreferredHeight(e){this.preferredHeight=e}setPreferredSize(e,t){(this.preferredSize.width!==e||this.preferredSize.height!==t)&&(this.preferredSize.set(e,t),this.dispatchEvent({type:`change`}))}copy(e){this.s=e.scale,this.baseSize.set(e.baseWidth,e.baseHeight),this.preferredSize.set(e.preferredWidth,e.preferredHeight),this.dispatchEvent({type:`change`})}static get AUTO_SIZE(){return G}},q={SKIP:9,SET:30,ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},Wt=new Map([[q.ADD,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.ALPHA,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}`],[q.AVERAGE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.COLOR,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.COLOR_BURN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.COLOR_DODGE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.DARKEN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.DIFFERENCE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.DIVIDE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.DST,null],[q.EXCLUSION,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.HARD_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.HARD_MIX,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.HUE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.INVERT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.INVERT_RGB,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.LIGHTEN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.LINEAR_BURN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.LINEAR_DODGE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.LINEAR_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.LUMINOSITY,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.MULTIPLY,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.NEGATION,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.NORMAL,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}`],[q.OVERLAY,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.PIN_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.REFLECT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.SATURATION,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.SCREEN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.SOFT_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.SRC,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}`],[q.SUBTRACT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[q.VIVID_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`]]),Gt=class extends x{constructor(e,t=1){super(),this._blendFunction=e,this.opacity=new C(t)}getOpacity(){return this.opacity.value}setOpacity(e){this.opacity.value=e}get blendFunction(){return this._blendFunction}set blendFunction(e){this._blendFunction=e,this.dispatchEvent({type:`change`})}getBlendFunction(){return this.blendFunction}setBlendFunction(e){this.blendFunction=e}getShaderCode(){return Wt.get(this.blendFunction)}},J=class extends x{constructor(e,t,{attributes:n=U.NONE,blendFunction:r=q.NORMAL,defines:i=new Map,uniforms:a=new Map,extensions:o=null,vertexShader:s=null}={}){super(),this.name=e,this.renderer=null,this.attributes=n,this.fragmentShader=t,this.vertexShader=s,this.defines=i,this.uniforms=a,this.extensions=o,this.blendMode=new Gt(r),this.blendMode.addEventListener(`change`,e=>this.setChanged()),this._inputColorSpace=c,this._outputColorSpace=``}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(e){this._inputColorSpace=e,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e,this.setChanged()}set mainScene(e){}set mainCamera(e){}getName(){return this.name}setRenderer(e){this.renderer=e}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(e){this.attributes=e,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(e){this.fragmentShader=e,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(e){this.vertexShader=e,this.setChanged()}setChanged(){this.dispatchEvent({type:`change`})}setDepthTexture(e,t=_){}update(e,t,n){}setSize(e,t){}initialize(e,t,n){}dispose(){for(let e of Object.keys(this)){let t=this[e];(t instanceof o||t instanceof u||t instanceof v||t instanceof H)&&this[e].dispose()}}},Kt={VERY_SMALL:0,SMALL:1,MEDIUM:2,LARGE:3,VERY_LARGE:4,HUGE:5},qt=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`,Jt=`uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}`,Yt=[new Float32Array([0,0]),new Float32Array([0,1,1]),new Float32Array([0,1,1,2]),new Float32Array([0,1,2,2,3]),new Float32Array([0,1,2,3,4,4,5]),new Float32Array([0,1,2,3,4,5,7,8,9,10])],Xt=class extends S{constructor(e=new l){super({name:`KawaseBlurMaterial`,uniforms:{inputBuffer:new C(null),texelSize:new C(new l),scale:new C(1),kernel:new C(0)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:qt,vertexShader:Jt}),this.setTexelSize(e.x,e.y),this.kernelSize=Kt.MEDIUM}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.inputBuffer=e}get kernelSequence(){return Yt[this.kernelSize]}get scale(){return this.uniforms.scale.value}set scale(e){this.uniforms.scale.value=e}getScale(){return this.uniforms.scale.value}setScale(e){this.uniforms.scale.value=e}getKernel(){return null}get kernel(){return this.uniforms.kernel.value}set kernel(e){this.uniforms.kernel.value=e}setKernel(e){this.kernel=e}setTexelSize(e,t){this.uniforms.texelSize.value.set(e,t,e*.5,t*.5)}setSize(e,t){let n=1/e,r=1/t;this.uniforms.texelSize.value.set(n,r,n*.5,r*.5)}},Zt=class extends H{constructor({kernelSize:e=Kt.MEDIUM,resolutionScale:t=.5,width:n=K.AUTO_SIZE,height:r=K.AUTO_SIZE,resolutionX:i=n,resolutionY:a=r}={}){super(`KawaseBlurPass`),this.renderTargetA=new o(1,1,{depthBuffer:!1}),this.renderTargetA.texture.name=`Blur.Target.A`,this.renderTargetB=this.renderTargetA.clone(),this.renderTargetB.texture.name=`Blur.Target.B`;let s=this.resolution=new K(this,i,a,t);s.addEventListener(`change`,e=>this.setSize(s.baseWidth,s.baseHeight)),this._blurMaterial=new Xt,this._blurMaterial.kernelSize=e,this.copyMaterial=new jt}getResolution(){return this.resolution}get blurMaterial(){return this._blurMaterial}set blurMaterial(e){this._blurMaterial=e}get dithering(){return this.copyMaterial.dithering}set dithering(e){this.copyMaterial.dithering=e}get kernelSize(){return this.blurMaterial.kernelSize}set kernelSize(e){this.blurMaterial.kernelSize=e}get width(){return this.resolution.width}set width(e){this.resolution.preferredWidth=e}get height(){return this.resolution.height}set height(e){this.resolution.preferredHeight=e}get scale(){return this.blurMaterial.scale}set scale(e){this.blurMaterial.scale=e}getScale(){return this.blurMaterial.scale}setScale(e){this.blurMaterial.scale=e}getKernelSize(){return this.kernelSize}setKernelSize(e){this.kernelSize=e}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}render(e,t,n,r,i){let a=this.scene,o=this.camera,s=this.renderTargetA,c=this.renderTargetB,l=this.blurMaterial,u=l.kernelSequence,d=t;this.fullscreenMaterial=l;for(let t=0,n=u.length;t<n;++t){let n=t&1?c:s;l.kernel=u[t],l.inputBuffer=d.texture,e.setRenderTarget(n),e.render(a,o),d=n}this.fullscreenMaterial=this.copyMaterial,this.copyMaterial.inputBuffer=d.texture,e.setRenderTarget(this.renderToScreen?null:n),e.render(a,o)}setSize(e,t){let n=this.resolution;n.setBaseSize(e,t);let r=n.width,i=n.height;this.renderTargetA.setSize(r,i),this.renderTargetB.setSize(r,i),this.blurMaterial.setSize(e,t)}initialize(e,t,n){n!==void 0&&(this.renderTargetA.texture.type=n,this.renderTargetB.texture.type=n,n===1009?e!==null&&e.outputColorSpace===`srgb`&&(this.renderTargetA.texture.colorSpace=w,this.renderTargetB.texture.colorSpace=w):(this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`,this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`))}static get AUTO_SIZE(){return K.AUTO_SIZE}},Qt=`#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`,$t=class extends S{constructor(e=!1,t=null){super({name:`LuminanceMaterial`,defines:{THREE_REVISION:`188`.replace(/\D+/g,``)},uniforms:{inputBuffer:new C(null),threshold:new C(0),smoothing:new C(1),range:new C(null)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Qt,vertexShader:At}),this.colorOutput=e,this.luminanceRange=t}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.uniforms.inputBuffer.value=e}get threshold(){return this.uniforms.threshold.value}set threshold(e){this.smoothing>0||e>0?this.defines.THRESHOLD=`1`:delete this.defines.THRESHOLD,this.uniforms.threshold.value=e}getThreshold(){return this.threshold}setThreshold(e){this.threshold=e}get smoothing(){return this.uniforms.smoothing.value}set smoothing(e){this.threshold>0||e>0?this.defines.THRESHOLD=`1`:delete this.defines.THRESHOLD,this.uniforms.smoothing.value=e}getSmoothingFactor(){return this.smoothing}setSmoothingFactor(e){this.smoothing=e}get useThreshold(){return this.threshold>0||this.smoothing>0}set useThreshold(e){}get colorOutput(){return this.defines.COLOR!==void 0}set colorOutput(e){e?this.defines.COLOR=`1`:delete this.defines.COLOR,this.needsUpdate=!0}isColorOutputEnabled(e){return this.colorOutput}setColorOutputEnabled(e){this.colorOutput=e}get useRange(){return this.luminanceRange!==null}set useRange(e){this.luminanceRange=null}get luminanceRange(){return this.uniforms.range.value}set luminanceRange(e){e===null?delete this.defines.RANGE:this.defines.RANGE=`1`,this.uniforms.range.value=e,this.needsUpdate=!0}getLuminanceRange(){return this.luminanceRange}setLuminanceRange(e){this.luminanceRange=e}},en=class extends H{constructor({renderTarget:e,luminanceRange:t,colorOutput:n,resolutionScale:r=1,width:i=K.AUTO_SIZE,height:a=K.AUTO_SIZE,resolutionX:s=i,resolutionY:c=a}={}){super(`LuminancePass`),this.fullscreenMaterial=new $t(n,t),this.needsSwap=!1,this.renderTarget=e,this.renderTarget===void 0&&(this.renderTarget=new o(1,1,{depthBuffer:!1}),this.renderTarget.texture.name=`LuminancePass.Target`);let l=this.resolution=new K(this,s,c,r);l.addEventListener(`change`,e=>this.setSize(l.baseWidth,l.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}render(e,t,n,r,i){let a=this.fullscreenMaterial;a.inputBuffer=t.texture,e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){let n=this.resolution;n.setBaseSize(e,t),this.renderTarget.setSize(n.width,n.height)}initialize(e,t,n){n!==void 0&&n!==1009&&(this.renderTarget.texture.type=n,this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`)}},tn=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.05556
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`,nn=`uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}`,rn=class extends S{constructor(){super({name:`DownsamplingMaterial`,uniforms:{inputBuffer:new C(null),texelSize:new C(new s)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:tn,vertexShader:nn})}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},an=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`,on=`uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}`,sn=class extends S{constructor(){super({name:`UpsamplingMaterial`,uniforms:{inputBuffer:new C(null),supportBuffer:new C(null),texelSize:new C(new s),radius:new C(.85)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:an,vertexShader:on})}set inputBuffer(e){this.uniforms.inputBuffer.value=e}set supportBuffer(e){this.uniforms.supportBuffer.value=e}get radius(){return this.uniforms.radius.value}set radius(e){this.uniforms.radius.value=e}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},cn=class extends H{constructor(){super(`MipmapBlurPass`),this.needsSwap=!1,this.renderTarget=new o(1,1,{depthBuffer:!1}),this.renderTarget.texture.name=`Upsampling.Mipmap0`,this.downsamplingMipmaps=[],this.upsamplingMipmaps=[],this.downsamplingMaterial=new rn,this.upsamplingMaterial=new sn,this.resolution=new s}get texture(){return this.renderTarget.texture}get levels(){return this.downsamplingMipmaps.length}set levels(e){if(this.levels!==e){let t=this.renderTarget;this.dispose(),this.downsamplingMipmaps=[],this.upsamplingMipmaps=[];for(let n=0;n<e;++n){let e=t.clone();e.texture.name=`Downsampling.Mipmap`+n,this.downsamplingMipmaps.push(e)}this.upsamplingMipmaps.push(t);for(let n=1,r=e-1;n<r;++n){let e=t.clone();e.texture.name=`Upsampling.Mipmap`+n,this.upsamplingMipmaps.push(e)}this.setSize(this.resolution.x,this.resolution.y)}}get radius(){return this.upsamplingMaterial.radius}set radius(e){this.upsamplingMaterial.radius=e}render(e,t,n,r,i){let{scene:a,camera:o}=this,{downsamplingMaterial:s,upsamplingMaterial:c}=this,{downsamplingMipmaps:l,upsamplingMipmaps:u}=this,d=t;this.fullscreenMaterial=s;for(let t=0,n=l.length;t<n;++t){let n=l[t];s.setSize(d.width,d.height),s.inputBuffer=d.texture,e.setRenderTarget(n),e.render(a,o),d=n}this.fullscreenMaterial=c;for(let t=u.length-1;t>=0;--t){let n=u[t];c.setSize(d.width,d.height),c.inputBuffer=d.texture,c.supportBuffer=l[t].texture,e.setRenderTarget(n),e.render(a,o),d=n}}setSize(e,t){let n=this.resolution;n.set(e,t);let r=n.width,i=n.height;for(let e=0,t=this.downsamplingMipmaps.length;e<t;++e)r=Math.round(r*.5),i=Math.round(i*.5),this.downsamplingMipmaps[e].setSize(r,i),e<this.upsamplingMipmaps.length&&this.upsamplingMipmaps[e].setSize(r,i)}initialize(e,t,n){if(n!==void 0){let t=this.downsamplingMipmaps.concat(this.upsamplingMipmaps);for(let e of t)e.texture.type=n;if(n!==1009)this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`,this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`;else if(e!==null&&e.outputColorSpace===`srgb`)for(let e of t)e.texture.colorSpace=w}}dispose(){super.dispose();for(let e of this.downsamplingMipmaps.concat(this.upsamplingMipmaps))e.dispose()}},ln=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}`,un=class extends J{constructor({blendFunction:e=q.SCREEN,luminanceThreshold:t=1,luminanceSmoothing:n=.03,mipmapBlur:r=!0,intensity:i=1,radius:a=.85,levels:s=8,kernelSize:c=Kt.LARGE,resolutionScale:l=.5,width:u=K.AUTO_SIZE,height:d=K.AUTO_SIZE,resolutionX:f=u,resolutionY:p=d}={}){super(`BloomEffect`,ln,{blendFunction:e,uniforms:new Map([[`map`,new C(null)],[`intensity`,new C(i)]])}),this.renderTarget=new o(1,1,{depthBuffer:!1}),this.renderTarget.texture.name=`Bloom.Target`,this.blurPass=new Zt({kernelSize:c}),this.luminancePass=new en({colorOutput:!0}),this.luminanceMaterial.threshold=t,this.luminanceMaterial.smoothing=n,this.mipmapBlurPass=new cn,this.mipmapBlurPass.enabled=r,this.mipmapBlurPass.radius=a,this.mipmapBlurPass.levels=s,this.uniforms.get(`map`).value=r?this.mipmapBlurPass.texture:this.renderTarget.texture;let m=this.resolution=new K(this,f,p,l);m.addEventListener(`change`,e=>this.setSize(m.baseWidth,m.baseHeight))}get texture(){return this.mipmapBlurPass.enabled?this.mipmapBlurPass.texture:this.renderTarget.texture}getTexture(){return this.texture}getResolution(){return this.resolution}getBlurPass(){return this.blurPass}getLuminancePass(){return this.luminancePass}get luminanceMaterial(){return this.luminancePass.fullscreenMaterial}getLuminanceMaterial(){return this.luminancePass.fullscreenMaterial}get width(){return this.resolution.width}set width(e){this.resolution.preferredWidth=e}get height(){return this.resolution.height}set height(e){this.resolution.preferredHeight=e}get dithering(){return this.blurPass.dithering}set dithering(e){this.blurPass.dithering=e}get kernelSize(){return this.blurPass.kernelSize}set kernelSize(e){this.blurPass.kernelSize=e}get distinction(){return console.warn(this.name,`distinction was removed`),1}set distinction(e){console.warn(this.name,`distinction was removed`)}get intensity(){return this.uniforms.get(`intensity`).value}set intensity(e){this.uniforms.get(`intensity`).value=e}getIntensity(){return this.intensity}setIntensity(e){this.intensity=e}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}update(e,t,n){let r=this.renderTarget,i=this.luminancePass;i.enabled?(i.render(e,t),this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(e,i.renderTarget):this.blurPass.render(e,i.renderTarget,r)):this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(e,t):this.blurPass.render(e,t,r)}setSize(e,t){let n=this.resolution;n.setBaseSize(e,t),this.renderTarget.setSize(n.width,n.height),this.blurPass.resolution.copy(n),this.luminancePass.setSize(e,t),this.mipmapBlurPass.setSize(e,t)}initialize(e,t,n){this.blurPass.initialize(e,t,n),this.luminancePass.initialize(e,t,n),this.mipmapBlurPass.initialize(e,t,n),n!==void 0&&(this.renderTarget.texture.type=n,e!==null&&e.outputColorSpace===`srgb`&&(this.renderTarget.texture.colorSpace=w))}},dn=class extends H{constructor(e,t=`inputBuffer`){super(`ShaderPass`),this.fullscreenMaterial=e,this.input=t}setInput(e){this.input=e}render(e,t,n,r,i){let a=this.fullscreenMaterial.uniforms;t!==null&&a!==void 0&&a[this.input]!==void 0&&(a[this.input].value=t.texture),e.setRenderTarget(this.renderToScreen?null:n),e.render(this.scene,this.camera)}initialize(e,t,n){n!==void 0&&n!==1009&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`)}},fn=class extends H{constructor(e,t,n=null){super(`RenderPass`,e,t),this.needsSwap=!1,this.needsDepthBlit=!0,this.clearPass=new Pt,this.overrideMaterialManager=n===null?null:new Ut(n),this.ignoreBackground=!1,this.skipShadowMapUpdate=!1,this.selection=null}set mainScene(e){this.scene=e}set mainCamera(e){this.camera=e}get renderToScreen(){return super.renderToScreen}set renderToScreen(e){super.renderToScreen=e,this.clearPass.renderToScreen=e}get overrideMaterial(){let e=this.overrideMaterialManager;return e===null?null:e.material}set overrideMaterial(e){let t=this.overrideMaterialManager;e===null?t!==null&&(t.dispose(),this.overrideMaterialManager=null):t===null?this.overrideMaterialManager=new Ut(e):t.setMaterial(e)}getOverrideMaterial(){return this.overrideMaterial}setOverrideMaterial(e){this.overrideMaterial=e}get clear(){return this.clearPass.enabled}set clear(e){this.clearPass.enabled=e}getSelection(){return this.selection}setSelection(e){this.selection=e}isBackgroundDisabled(){return this.ignoreBackground}setBackgroundDisabled(e){this.ignoreBackground=e}isShadowMapDisabled(){return this.skipShadowMapUpdate}setShadowMapDisabled(e){this.skipShadowMapUpdate=e}getClearPass(){return this.clearPass}render(e,t,n,r,i){let a=this.scene,o=this.camera,s=this.selection,c=o.layers.mask,l=a.background,u=e.shadowMap.autoUpdate,d=this.renderToScreen?null:t;s!==null&&o.layers.set(s.getLayer()),this.skipShadowMapUpdate&&(e.shadowMap.autoUpdate=!1),(this.ignoreBackground||this.clearPass.overrideClearColor!==null)&&(a.background=null),this.clearPass.enabled&&this.clearPass.render(e,t),e.setRenderTarget(d),this.overrideMaterialManager===null?e.render(a,o):this.overrideMaterialManager.render(e,a,o),o.layers.mask=c,a.background=l,e.shadowMap.autoUpdate=u}},pn=`uniform vec2 distortion;uniform vec2 principalPoint;uniform vec2 focalLength;uniform float skew;float mask(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void mainUv(inout vec2 uv){vec2 xn=2.0*(uv.st-0.5);vec3 xDistorted=vec3((1.0+distortion*dot(xn,xn))*xn,1.0);mat3 kk=mat3(vec3(focalLength.x,0.0,0.0),vec3(skew*focalLength.x,focalLength.y,0.0),vec3(principalPoint.x,principalPoint.y,1.0));uv=(kk*xDistorted).xy*0.5+0.5;}void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=mask(uv)*inputColor;}`,mn=class extends J{constructor({distortion:e=new s(0,0),principalPoint:t=new s(0,0),focalLength:n=new s(1,1),skew:r=0}={}){super(`LensDistortionEffect`,pn,{uniforms:new Map([[`distortion`,new C(e)],[`principalPoint`,new C(t)],[`focalLength`,new C(n)],[`skew`,new C(r)]])})}get distortion(){return this.uniforms.get(`distortion`).value}set distortion(e){this.uniforms.get(`distortion`).value=e}get principalPoint(){return this.uniforms.get(`principalPoint`).value}set principalPoint(e){this.uniforms.get(`principalPoint`).value=e}get focalLength(){return this.uniforms.get(`focalLength`).value}set focalLength(e){this.uniforms.get(`focalLength`).value=e}get skew(){return this.uniforms.get(`skew`).value}set skew(e){this.uniforms.get(`skew`).value=e}},Y={LINEAR:0,REINHARD:1,REINHARD2:2,REINHARD2_ADAPTIVE:3,UNCHARTED2:4,OPTIMIZED_CINEON:5,CINEON:5,ACES_FILMIC:6,AGX:7,NEUTRAL:8},hn=`#include <packing>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
uniform lowp sampler2D luminanceBuffer0;uniform lowp sampler2D luminanceBuffer1;uniform float minLuminance;uniform float deltaTime;uniform float tau;varying vec2 vUv;void main(){float l0=unpackRGBAToFloat(texture2D(luminanceBuffer0,vUv));
#if __VERSION__ < 300
float l1=texture2DLodEXT(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#else
float l1=textureLod(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#endif
l0=max(minLuminance,l0);l1=max(minLuminance,l1);float adaptedLum=l0+(l1-l0)*(1.0-exp(-deltaTime*tau));gl_FragColor=(adaptedLum==1.0)?vec4(1.0):packFloatToRGBA(adaptedLum);}`,gn=class extends S{constructor(){super({name:`AdaptiveLuminanceMaterial`,defines:{MIP_LEVEL_1X1:`0.0`},uniforms:{luminanceBuffer0:new C(null),luminanceBuffer1:new C(null),minLuminance:new C(.01),deltaTime:new C(0),tau:new C(1)},extensions:{shaderTextureLOD:!0},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:hn,vertexShader:At})}set luminanceBuffer0(e){this.uniforms.luminanceBuffer0.value=e}setLuminanceBuffer0(e){this.uniforms.luminanceBuffer0.value=e}set luminanceBuffer1(e){this.uniforms.luminanceBuffer1.value=e}setLuminanceBuffer1(e){this.uniforms.luminanceBuffer1.value=e}set mipLevel1x1(e){this.defines.MIP_LEVEL_1X1=e.toFixed(1),this.needsUpdate=!0}setMipLevel1x1(e){this.mipLevel1x1=e}set deltaTime(e){this.uniforms.deltaTime.value=e}setDeltaTime(e){this.uniforms.deltaTime.value=e}get minLuminance(){return this.uniforms.minLuminance.value}set minLuminance(e){this.uniforms.minLuminance.value=e}getMinLuminance(){return this.uniforms.minLuminance.value}setMinLuminance(e){this.uniforms.minLuminance.value=e}get adaptationRate(){return this.uniforms.tau.value}set adaptationRate(e){this.uniforms.tau.value=e}getAdaptationRate(){return this.uniforms.tau.value}setAdaptationRate(e){this.uniforms.tau.value=e}},_n=class extends H{constructor(e,{minLuminance:t=.01,adaptationRate:n=1}={}){super(`AdaptiveLuminancePass`),this.fullscreenMaterial=new gn,this.needsSwap=!1,this.renderTargetPrevious=new o(1,1,{minFilter:y,magFilter:y,depthBuffer:!1}),this.renderTargetPrevious.texture.name=`Luminance.Previous`;let r=this.fullscreenMaterial;r.luminanceBuffer0=this.renderTargetPrevious.texture,r.luminanceBuffer1=e,r.minLuminance=t,r.adaptationRate=n,this.renderTargetAdapted=this.renderTargetPrevious.clone(),this.renderTargetAdapted.texture.name=`Luminance.Adapted`,this.copyPass=new Mt(this.renderTargetPrevious,!1)}get texture(){return this.renderTargetAdapted.texture}getTexture(){return this.renderTargetAdapted.texture}set mipLevel1x1(e){this.fullscreenMaterial.mipLevel1x1=e}get adaptationRate(){return this.fullscreenMaterial.adaptationRate}set adaptationRate(e){this.fullscreenMaterial.adaptationRate=e}render(e,t,n,r,i){this.fullscreenMaterial.deltaTime=r,e.setRenderTarget(this.renderToScreen?null:this.renderTargetAdapted),e.render(this.scene,this.camera),this.copyPass.render(e,this.renderTargetAdapted)}},vn=`#include <tonemapping_pars_fragment>
uniform float whitePoint;
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
uniform float middleGrey;
#if TONE_MAPPING_MODE == 3
uniform lowp sampler2D luminanceBuffer;
#else
uniform float averageLuminance;
#endif
vec3 Reinhard2ToneMapping(vec3 color){color*=toneMappingExposure;float l=luminance(color);
#if TONE_MAPPING_MODE == 3
float lumAvg=unpackRGBAToFloat(texture2D(luminanceBuffer,vec2(0.5)));
#else
float lumAvg=averageLuminance;
#endif
float lumScaled=(l*middleGrey)/max(lumAvg,1e-6);float lumCompressed=lumScaled*(1.0+lumScaled/(whitePoint*whitePoint));lumCompressed/=(1.0+lumScaled);return clamp(lumCompressed*color,0.0,1.0);}
#elif TONE_MAPPING_MODE == 4
#define A 0.15
#define B 0.50
#define C 0.10
#define D 0.20
#define E 0.02
#define F 0.30
vec3 Uncharted2Helper(const in vec3 x){return((x*(A*x+C*B)+D*E)/(x*(A*x+B)+D*F))-E/F;}vec3 Uncharted2ToneMapping(vec3 color){color*=toneMappingExposure;return clamp(Uncharted2Helper(color)/Uncharted2Helper(vec3(whitePoint)),0.0,1.0);}
#endif
void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
outputColor=vec4(Reinhard2ToneMapping(inputColor.rgb),inputColor.a);
#elif TONE_MAPPING_MODE == 4
outputColor=vec4(Uncharted2ToneMapping(inputColor.rgb),inputColor.a);
#else
outputColor=vec4(toneMapping(inputColor.rgb),inputColor.a);
#endif
}`,yn=class extends J{constructor({blendFunction:e=q.SRC,adaptive:t=!1,mode:n=t?Y.REINHARD2_ADAPTIVE:Y.AGX,resolution:r=256,maxLuminance:i=4,whitePoint:a=i,middleGrey:s=.6,minLuminance:c=.01,averageLuminance:l=1,adaptationRate:u=1}={}){super(`ToneMappingEffect`,vn,{blendFunction:e,uniforms:new Map([[`luminanceBuffer`,new C(null)],[`maxLuminance`,new C(i)],[`whitePoint`,new C(a)],[`middleGrey`,new C(s)],[`averageLuminance`,new C(l)]])}),this.renderTargetLuminance=new o(1,1,{minFilter:g,depthBuffer:!1}),this.renderTargetLuminance.texture.generateMipmaps=!0,this.renderTargetLuminance.texture.name=`Luminance`,this.luminancePass=new en({renderTarget:this.renderTargetLuminance}),this.adaptiveLuminancePass=new _n(this.luminancePass.texture,{minLuminance:c,adaptationRate:u}),this.uniforms.get(`luminanceBuffer`).value=this.adaptiveLuminancePass.texture,this.resolution=r,this.mode=n}get mode(){return Number(this.defines.get(`TONE_MAPPING_MODE`))}set mode(e){if(this.mode===e)return;let t=`188`.replace(/\D+/g,``)>=168?`CineonToneMapping(texel)`:`OptimizedCineonToneMapping(texel)`;switch(this.defines.clear(),this.defines.set(`TONE_MAPPING_MODE`,e.toFixed(0)),e){case Y.LINEAR:this.defines.set(`toneMapping(texel)`,`LinearToneMapping(texel)`);break;case Y.REINHARD:this.defines.set(`toneMapping(texel)`,`ReinhardToneMapping(texel)`);break;case Y.CINEON:case Y.OPTIMIZED_CINEON:this.defines.set(`toneMapping(texel)`,t);break;case Y.ACES_FILMIC:this.defines.set(`toneMapping(texel)`,`ACESFilmicToneMapping(texel)`);break;case Y.AGX:this.defines.set(`toneMapping(texel)`,`AgXToneMapping(texel)`);break;case Y.NEUTRAL:this.defines.set(`toneMapping(texel)`,`NeutralToneMapping(texel)`);break;default:this.defines.set(`toneMapping(texel)`,`texel`)}this.adaptiveLuminancePass.enabled=e===Y.REINHARD2_ADAPTIVE,this.setChanged()}getMode(){return this.mode}setMode(e){this.mode=e}get whitePoint(){return this.uniforms.get(`whitePoint`).value}set whitePoint(e){this.uniforms.get(`whitePoint`).value=e}get middleGrey(){return this.uniforms.get(`middleGrey`).value}set middleGrey(e){this.uniforms.get(`middleGrey`).value=e}get averageLuminance(){return this.uniforms.get(`averageLuminance`).value}set averageLuminance(e){this.uniforms.get(`averageLuminance`).value=e}get adaptiveLuminanceMaterial(){return this.adaptiveLuminancePass.fullscreenMaterial}getAdaptiveLuminanceMaterial(){return this.adaptiveLuminanceMaterial}get resolution(){return this.luminancePass.resolution.width}set resolution(e){let t=Math.max(0,Math.ceil(Math.log2(e))),n=2**t;this.luminancePass.resolution.setPreferredSize(n,n),this.adaptiveLuminanceMaterial.mipLevel1x1=t}getResolution(){return this.resolution}setResolution(e){this.resolution=e}get adaptive(){return this.mode===Y.REINHARD2_ADAPTIVE}set adaptive(e){this.mode=e?Y.REINHARD2_ADAPTIVE:Y.REINHARD2}get adaptationRate(){return this.adaptiveLuminanceMaterial.adaptationRate}set adaptationRate(e){this.adaptiveLuminanceMaterial.adaptationRate=e}get distinction(){return console.warn(this.name,`distinction was removed.`),1}set distinction(e){console.warn(this.name,`distinction was removed.`)}update(e,t,n){this.adaptiveLuminancePass.enabled&&(this.luminancePass.render(e,t),this.adaptiveLuminancePass.render(e,null,null,n))}initialize(e,t,n){this.adaptiveLuminancePass.initialize(e,t,n)}},bn=`#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`,xn=`uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}`,Sn=class extends S{constructor(e,t,n,r,i=!1){super({name:`EffectMaterial`,defines:{THREE_REVISION:`188`.replace(/\D+/g,``),DEPTH_PACKING:`0`,ENCODE_OUTPUT:`1`},uniforms:{inputBuffer:new C(null),depthBuffer:new C(null),resolution:new C(new s),texelSize:new C(new s),cameraNear:new C(.3),cameraFar:new C(1e3),aspect:new C(1),time:new C(0)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,dithering:i}),e&&this.setShaderParts(e),t&&this.setDefines(t),n&&this.setUniforms(n),this.copyCameraSettings(r)}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.uniforms.inputBuffer.value=e}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(e){this.uniforms.depthBuffer.value=e}get depthPacking(){return Number(this.defines.DEPTH_PACKING)}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}setDepthBuffer(e,t=_){this.depthBuffer=e,this.depthPacking=t}setShaderData(e){this.setShaderParts(e.shaderParts),this.setDefines(e.defines),this.setUniforms(e.uniforms),this.setExtensions(e.extensions)}setShaderParts(e){return this.fragmentShader=bn.replace(W.FRAGMENT_HEAD,e.get(W.FRAGMENT_HEAD)||``).replace(W.FRAGMENT_MAIN_UV,e.get(W.FRAGMENT_MAIN_UV)||``).replace(W.FRAGMENT_MAIN_IMAGE,e.get(W.FRAGMENT_MAIN_IMAGE)||``),this.vertexShader=xn.replace(W.VERTEX_HEAD,e.get(W.VERTEX_HEAD)||``).replace(W.VERTEX_MAIN_SUPPORT,e.get(W.VERTEX_MAIN_SUPPORT)||``),this.needsUpdate=!0,this}setDefines(e){for(let t of e.entries())this.defines[t[0]]=t[1];return this.needsUpdate=!0,this}setUniforms(e){for(let t of e.entries())this.uniforms[t[0]]=t[1];return this}setExtensions(e){this.extensions={};for(let t of e)this.extensions[t]=!0;return this}get encodeOutput(){return this.defines.ENCODE_OUTPUT!==void 0}set encodeOutput(e){this.encodeOutput!==e&&(e?this.defines.ENCODE_OUTPUT=`1`:delete this.defines.ENCODE_OUTPUT,this.needsUpdate=!0)}isOutputEncodingEnabled(e){return this.encodeOutput}setOutputEncodingEnabled(e){this.encodeOutput=e}get time(){return this.uniforms.time.value}set time(e){this.uniforms.time.value=e}setDeltaTime(e){this.uniforms.time.value+=e}adoptCameraSettings(e){this.copyCameraSettings(e)}copyCameraSettings(e){e&&(this.uniforms.cameraNear.value=e.near,this.uniforms.cameraFar.value=e.far,e instanceof p?this.defines.PERSPECTIVE_CAMERA=`1`:delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}setSize(e,t){let n=this.uniforms;n.resolution.value.set(e,t),n.texelSize.value.set(1/e,1/t),n.aspect.value=e/t}static get Section(){return W}};Number(`188`.replace(/\D+/g,``));var X=255/256;new Float32Array([X/256**3,X/256**2,X/256,X]),new Float32Array([X,X/256,X/256**2,1/256**3]);function Cn(e,t,n){for(let r of t){let t=`$1`+e+r.charAt(0).toUpperCase()+r.slice(1),i=RegExp(`([^\\.])(\\b`+r+`\\b)`,`g`);for(let e of n.entries())e[1]!==null&&n.set(e[0],e[1].replace(i,t))}}function wn(e,t,n){let r=t.getFragmentShader(),i=t.getVertexShader(),a=r!==void 0&&/mainImage/.test(r),o=r!==void 0&&/mainUv/.test(r);if(n.attributes|=t.getAttributes(),r===void 0)throw Error(`Missing fragment shader (${t.name})`);if(o&&(n.attributes&U.CONVOLUTION)!==0)throw Error(`Effects that transform UVs are incompatible with convolution effects (${t.name})`);if(!a&&!o)throw Error(`Could not find mainImage or mainUv function (${t.name})`);{let s=/\w+\s+(\w+)\([\w\s,]*\)\s*{/g,c=n.shaderParts,l=c.get(W.FRAGMENT_HEAD)||``,u=c.get(W.FRAGMENT_MAIN_UV)||``,d=c.get(W.FRAGMENT_MAIN_IMAGE)||``,f=c.get(W.VERTEX_HEAD)||``,p=c.get(W.VERTEX_MAIN_SUPPORT)||``,m=new Set,h=new Set;if(o&&(u+=`	${e}MainUv(UV);
`,n.uvTransformation=!0),i!==null&&/mainSupport/.test(i)){let t=/mainSupport *\([\w\s]*?uv\s*?\)/.test(i);p+=`	${e}MainSupport(`,p+=t?`vUv);
`:`);
`;for(let e of i.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))for(let t of e[1].split(/\s*,\s*/))n.varyings.add(t),m.add(t),h.add(t);for(let e of i.matchAll(s))h.add(e[1])}for(let e of r.matchAll(s))h.add(e[1]);for(let e of t.defines.keys())h.add(e.replace(/\([\w\s,]*\)/g,``));for(let e of t.uniforms.keys())h.add(e);h.delete(`while`),h.delete(`for`),h.delete(`if`),t.uniforms.forEach((t,r)=>n.uniforms.set(e+r.charAt(0).toUpperCase()+r.slice(1),t)),t.defines.forEach((t,r)=>n.defines.set(e+r.charAt(0).toUpperCase()+r.slice(1),t));let g=new Map([[`fragment`,r],[`vertex`,i]]);Cn(e,h,n.defines),Cn(e,h,g),r=g.get(`fragment`),i=g.get(`vertex`);let _=t.blendMode;if(n.blendModes.set(_.blendFunction,_),a){t.inputColorSpace!==null&&t.inputColorSpace!==n.colorSpace&&(d+=t.inputColorSpace===`srgb`?`color0 = sRGBTransferOETF(color0);
	`:`color0 = sRGBToLinear(color0);
	`),t.outputColorSpace===``?t.inputColorSpace!==null&&(n.colorSpace=t.inputColorSpace):n.colorSpace=t.outputColorSpace,d+=`${e}MainImage(color0, UV, `,(n.attributes&U.DEPTH)!==0&&/MainImage *\([\w\s,]*?depth[\w\s,]*?\)/.test(r)&&(d+=`depth, `,n.readDepth=!0),d+=`color1);
	`;let i=e+`BlendOpacity`;n.uniforms.set(i,_.opacity),d+=`color0 = blend${_.blendFunction}(color0, color1, ${i});

	`,l+=`uniform float ${i};

`}if(l+=r+`
`,i!==null&&(f+=i+`
`),c.set(W.FRAGMENT_HEAD,l),c.set(W.FRAGMENT_MAIN_UV,u),c.set(W.FRAGMENT_MAIN_IMAGE,d),c.set(W.VERTEX_HEAD,f),c.set(W.VERTEX_MAIN_SUPPORT,p),t.extensions!==null)for(let e of t.extensions)n.extensions.add(e)}}var Tn=class extends H{constructor(e,...t){super(`EffectPass`),this.fullscreenMaterial=new Sn(null,null,null,e),this.listener=e=>this.handleEvent(e),this.effects=[],this.setEffects(t),this.skipRendering=!1,this.minTime=1,this.maxTime=1/0,this.timeScale=1}set mainScene(e){for(let t of this.effects)t.mainScene=e}set mainCamera(e){this.fullscreenMaterial.copyCameraSettings(e);for(let t of this.effects)t.mainCamera=e}get encodeOutput(){return this.fullscreenMaterial.encodeOutput}set encodeOutput(e){this.fullscreenMaterial.encodeOutput=e}get dithering(){return this.fullscreenMaterial.dithering}set dithering(e){let t=this.fullscreenMaterial;t.dithering=e,t.needsUpdate=!0}setEffects(e){for(let e of this.effects)e.removeEventListener(`change`,this.listener);this.effects=e.sort((e,t)=>t.attributes-e.attributes);for(let e of this.effects)e.addEventListener(`change`,this.listener)}updateMaterial(){let e=new Vt,t=0;for(let n of this.effects)if(n.blendMode.blendFunction===q.DST)e.attributes|=n.getAttributes()&U.DEPTH;else if((e.attributes&n.getAttributes()&U.CONVOLUTION)!==0)throw Error(`Convolution effects cannot be merged (${n.name})`);else wn(`e`+t++,n,e);let n=e.shaderParts.get(W.FRAGMENT_HEAD),r=e.shaderParts.get(W.FRAGMENT_MAIN_IMAGE),i=e.shaderParts.get(W.FRAGMENT_MAIN_UV),a=/\bblend\b/g;for(let t of e.blendModes.values())n+=t.getShaderCode().replace(a,`blend${t.blendFunction}`)+`
`;(e.attributes&U.DEPTH)===0?this.needsDepthTexture=!1:(e.readDepth&&(r=`float depth = readDepth(UV);

	`+r),this.needsDepthTexture=this.getDepthTexture()===null),e.colorSpace===`srgb`&&(r+=`color0 = sRGBToLinear(color0);
	`),e.uvTransformation?(i=`vec2 transformedUv = vUv;
`+i,e.defines.set(`UV`,`transformedUv`)):e.defines.set(`UV`,`vUv`),e.shaderParts.set(W.FRAGMENT_HEAD,n),e.shaderParts.set(W.FRAGMENT_MAIN_IMAGE,r),e.shaderParts.set(W.FRAGMENT_MAIN_UV,i);for(let[t,n]of e.shaderParts)n!==null&&e.shaderParts.set(t,n.trim().replace(/^#/,`
#`));this.skipRendering=t===0,this.needsSwap=!this.skipRendering,this.fullscreenMaterial.setShaderData(e)}recompile(){this.updateMaterial()}getDepthTexture(){return this.fullscreenMaterial.depthBuffer}setDepthTexture(e,t=_){this.fullscreenMaterial.depthBuffer=e,this.fullscreenMaterial.depthPacking=t;for(let n of this.effects)n.setDepthTexture(e,t)}render(e,t,n,r,i){for(let n of this.effects)n.update(e,t,r);if(!this.skipRendering||this.renderToScreen){let i=this.fullscreenMaterial;i.inputBuffer=t.texture,i.time+=r*this.timeScale,e.setRenderTarget(this.renderToScreen?null:n),e.render(this.scene,this.camera)}}setSize(e,t){this.fullscreenMaterial.setSize(e,t);for(let n of this.effects)n.setSize(e,t)}initialize(e,t,n){this.renderer=e;for(let r of this.effects)r.initialize(e,t,n);this.updateMaterial(),n!==void 0&&n!==1009&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`)}dispose(){super.dispose();for(let e of this.effects)e.removeEventListener(`change`,this.listener),e.dispose()}handleEvent(e){e.type===`change`&&this.recompile()}};new Float32Array([0,0,0]),new Float32Array([1,0,0]),new Float32Array([1,1,0]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([1,0,0]),new Float32Array([1,0,1]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,0,1]),new Float32Array([1,0,1]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,1,0]),new Float32Array([1,1,0]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,1,0]),new Float32Array([0,1,1]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,0,1]),new Float32Array([0,1,1]),new Float32Array([1,1,1]),new Float32Array([0,-.25,.25,-.125,.125,-.375,.375]),new Float32Array([0,0]),new Float32Array([.25,-.25]),new Float32Array([-.25,.25]),new Float32Array([.125,-.125]),new Float32Array([-.125,.125]),new Uint8Array([0,0]),new Uint8Array([3,0]),new Uint8Array([0,3]),new Uint8Array([3,3]),new Uint8Array([1,0]),new Uint8Array([4,0]),new Uint8Array([1,3]),new Uint8Array([4,3]),new Uint8Array([0,1]),new Uint8Array([3,1]),new Uint8Array([0,4]),new Uint8Array([3,4]),new Uint8Array([1,1]),new Uint8Array([4,1]),new Uint8Array([1,4]),new Uint8Array([4,4]),new Uint8Array([0,0]),new Uint8Array([1,0]),new Uint8Array([0,2]),new Uint8Array([1,2]),new Uint8Array([2,0]),new Uint8Array([3,0]),new Uint8Array([2,2]),new Uint8Array([3,2]),new Uint8Array([0,1]),new Uint8Array([1,1]),new Uint8Array([0,3]),new Uint8Array([1,3]),new Uint8Array([2,1]),new Uint8Array([3,1]),new Uint8Array([2,3]),new Uint8Array([3,3]),Z(0,0,0,0),new Float32Array([0,0,0,0]),Z(0,0,0,1),new Float32Array([0,0,0,1]),Z(0,0,1,0),new Float32Array([0,0,1,0]),Z(0,0,1,1),new Float32Array([0,0,1,1]),Z(0,1,0,0),new Float32Array([0,1,0,0]),Z(0,1,0,1),new Float32Array([0,1,0,1]),Z(0,1,1,0),new Float32Array([0,1,1,0]),Z(0,1,1,1),new Float32Array([0,1,1,1]),Z(1,0,0,0),new Float32Array([1,0,0,0]),Z(1,0,0,1),new Float32Array([1,0,0,1]),Z(1,0,1,0),new Float32Array([1,0,1,0]),Z(1,0,1,1),new Float32Array([1,0,1,1]),Z(1,1,0,0),new Float32Array([1,1,0,0]),Z(1,1,0,1),new Float32Array([1,1,0,1]),Z(1,1,1,0),new Float32Array([1,1,1,0]),Z(1,1,1,1),new Float32Array([1,1,1,1]);function En(e,t,n){return e+(t-e)*n}function Z(e,t,n,r){return En(En(e,t,.75),En(n,r,.75),.875)}var Q=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)};function $(e,t,n=2){let r=e?.[t];return Number.isFinite(r)?Math.min(n,Math.max(0,r)):1}function Dn(e,t){let{elapsed:n,duration:r,inCabin:i,holdFrom:a,holdUntil:o}=e;if(i||!Number.isFinite(n)||!Number.isFinite(r)||r<.34)return!1;let s=Number.isFinite(o)&&o>.26&&o<r?o:Math.max(.26,r-Math.min(.5,r*.3)),c=Number.isFinite(a)&&a>0&&a<s?a:s*.46,l=Math.min(.15,s*.17),u=s-Math.min(.105,s*.085),d=Math.max(l+.025,u-Math.min(.79,Math.max(.25,(s-c)*.34))),f=1-Q(n,d,u),p=Q(n,l,Math.min(d,l+.48)),m=Math.min(Math.max(l,c-Math.min(.64,c*.6)),d-.015),h=Q(n,m,Math.min(d,Math.max(m+.11,c+.16)))*f,g=Number.isFinite(e.length)?.72+.28*Q(e.length,5,17):1;return t.distortion=p*f*.82*$(e.tuning,`distortion`),t.worldStretch=h*g*Math.min(1,.72*$(e.tuning,`worldStretch`)),t.projectionPhase=Q(n,l,u),!0}function On(e,t=!1,n={}){if(n.shimmer=n.halation=n.distortion=n.bloom=n.phase=n.exposure=n.contrast=n.vibrance=0,n.saturation=1,n.tuned=!1,n.motionBlur=n.focusSoftness=n.refractiveWake=n.motionClock=n.worldStretch=n.projectionPhase=n.carriageTrail=0,n.rapidaTransition=t||e?.steady||!Number.isFinite(e?.rapidaTransition)?0:Math.max(0,Math.min(1,e.rapidaTransition)),t||!e?.active||e.steady||!Number.isFinite(e.progress)||!Number.isFinite(e.power))return n;let r=e.progress,i=Math.min(1,Math.max(0,e.power)),a=e.cabinStrength>0,o=Dn(e,n);if(r<=0||!o&&!a&&r>=.78||!i)return n;let s=o?Q(e.elapsed,0,Math.min(.14,e.duration*.12)):Q(r,0,.042),c=a?1:o?1-Q(e.elapsed,e.duration-Math.min(.44,e.duration*.26),e.duration-.028):1-Q(r,.62,.78),l=1-Q(r,.1,.31),u=i*s*c,d=e.tuning;n.tuned=!!d;let f=u*(.74+.26*l);n.shimmer=f*$(d,`prism`),n.halation=f*$(d,`halation`),!o&&!e.inCabin&&(n.distortion=f*$(d,`distortion`)),n.bloom=u*(.77+.23*l)*$(d,`bloom`),n.exposure=Number.isFinite(d?.exposureEV)?u*Math.min(4,Math.max(-2,d.exposureEV)):u*(.34+.33*l)*$(d,`exposure`),n.contrast=u*.68*$(d,`contrast`),n.vibrance=u*(d?.86+.4*l:.27+.22*l)*$(d,`vibrance`),n.saturation=1+u*($(d,`saturation`)-1);let p=e=>Number.isFinite(d?.[e])?$(d,e):0,m=Q(r,.095,.24)*(1-Q(r,.54,.72)),h=1-Q(Number.isFinite(e.rate)?e.rate:.55,.12,.93);return n.motionBlur=u*(.24+.76*m)*(.4+.6*h)*p(`motionBlur`),n.focusSoftness=u*(.28+.72*m)*p(`focusSoftness`),n.carriageTrail=u*$(d,`carriageTrail`,1)*+!!Number.isFinite(d?.carriageTrail),n.refractiveWake=u*(.35+.65*m)*p(`refractiveWake`),!o&&!e.inCabin&&(!a||r<.74)&&(n.worldStretch=Q(r,.17,.365)*(1-Q(r,.55,.74))*(Number.isFinite(e.length)?.72+.28*Q(e.length,5,17):1)*(.68+.32*i)*Math.min(1,.72*$(d,`worldStretch`))),n.motionClock=Number.isFinite(e.elapsed)?e.elapsed:0,!o&&!e.inCabin&&(n.projectionPhase=r),n.phase=r,n}var kn=(e,t,{x:n,y:r,z:i,w:a})=>{let o=e*n+t*r,s=-e*r+t*n,c=Math.max(0,1-Math.max(e*e,t*t)),l=c*c*i,u=(-o*.64+s*.19+.066*Math.sin(3.1*s+a*6.2))*l,d=(s*.15+.071*Math.sin(2.8*o-a*5.5))*l;return[e+n*u-r*d,t+r*u+n*d]},An=`
uniform vec4 worldDraw;
vec2 drawWorld(vec2 p){
  vec2 axis=worldDraw.xy,transverse=vec2(-axis.y,axis.x);
  float a=dot(p,axis),b=dot(p,transverse);
  float rim=max(0.,1.-max(p.x*p.x,p.y*p.y));
  float k=rim*rim*worldDraw.z;
  float along=(-a*.64+b*.19+.066*sin(3.1*b+worldDraw.w*6.2))*k;
  float cross=(b*.15+.071*sin(2.8*a-worldDraw.w*5.5))*k;
  return p+axis*along+transverse*cross;
}
`;function jn(e,t,n){let r=new e.Vector4(0,0,0,0),i=new e.Vector3,a=new e.Vector3,o=new e.Vector4(0,0,0,1),s=new e.Uniform(0),c=new e.Uniform(!1),l=.033,u=new e.Vector4(1,0,0,0),d=0,f=0,p=new e.Vector4,m=new e.Vector3,h=new e.Vector3,g=new e.Vector2(t.near,t.far),_=0,ee=new e.Uniform(0),v=new e.Vector4,y=new e.Uniform(0),b=0,x=new J(`Ground glass`,`
    uniform vec4 glassField;
    uniform vec3 shutter;
    uniform float trackClean;
    uniform vec3 ejectGlass;
    uniform vec4 ejectGrade;
    uniform float ejectGlow;
    uniform bool ejectTuned;
    uniform vec4 worldDraw;
    uniform float rapidaInhale;
    uniform vec4 railShutter;
    uniform vec4 ejectDynamics;
    vec3 rapidaBright(vec3 c){
      float peak=max(c.r,max(c.g,c.b));
      if(!(peak>.29&&peak<65504.))return vec3(0.);
      return min(c,vec3(3.4))*smoothstep(.29,1.14,peak);
    }
    vec3 railAfterimage(vec2 uv,vec3 color,vec3 source){
      // HDR motion gather in the existing lens draw, equivalent to a
      // short trailing exposure. Project the real carriage travel axis
      // on the ray (not a radial zoom, screen-fixed line or history copy).
      vec2 extent=glassField.w*vec2(aspect,1.);
      vec2 ray=(uv*2.-1.)*extent;
      vec2 flow=(railShutter.xy+railShutter.z*ray)/extent*resolution;
      float len=length(flow);
      float shortSide=min(resolution.x,resolution.y);
      vec2 gap=min(uv,1.-uv)*resolution/shortSide;
      float border=smoothstep(.004,.058,min(gap.x,gap.y));
      if(len<.001||border<=0.)return color;
      float amount=railShutter.w;
      float shutterLength=shortSide*(.020+.021*amount)*smoothstep(0.,.27,amount);
      vec2 d=flow/len*texelSize*shutterLength*border;
      vec3 nearLight=rapidaBright(texture2D(inputBuffer,uv+d*.18).rgb);
      vec3 farLight=rapidaBright(texture2D(inputBuffer,uv+d*.78).rgb);
      ${n?`vec3 shoulderLight=rapidaBright(texture2D(inputBuffer,uv+d*.36).rgb);
      vec3 tailLight=rapidaBright(texture2D(inputBuffer,uv+d*.55).rgb);
      vec3 spread=nearLight*.43+shoulderLight*.29+tailLight*.19+farLight*.09;`:`vec3 spread=nearLight*.68+farLight*.32;`}
      vec3 delta=max(vec3(0.),spread-rapidaBright(source));
      // Preserve window cores and black background. The visible lift is
      // supplied by moving lamp edges, with no independent flash or color.
      float dest=max(source.r,max(source.g,source.b));
      float opaqueCore=1.-.86*smoothstep(.09,.96,dest);
      return color+min(delta,vec3(.86))*(1.48*amount*border*opaqueCore);
    }
    vec3 rapidaEntrance(vec2 uv,vec3 color,vec3 source){
      // Opt-in rail trail replaces (does not stack with) the old inhale
      // gather. Both are bounded to four existing-input reads on High.
      if(railShutter.w>0.)return railAfterimage(uv,color,source);
      if(rapidaInhale<=0.)return color;
      vec2 p=gl_FragCoord.xy*texelSize*2.-1.;
      // A soft ocular aperture, not an animated mask/zoom. Keep the
      // central action and pick rays intact while the periphery dips.
      float rim=smoothstep(.39,1.13,length(p*vec2(.88,1.04)));
      vec3 result=color*(1.-.31*rapidaInhale*rim);
      vec2 gap=min(uv,1.-uv)*resolution;
      float pupil=smoothstep(1.,10.,min(gap.x,gap.y));
      if(pupil<=0.)return result;
      float width=clamp(min(resolution.x,resolution.y)*(.006+.018*rapidaInhale),2.,17.);
      // Horizontal anamorphic stretch with a shallow radial lift around
      // the lamps; paired taps are zero on an even bright or dark field.
      vec2 d=normalize(vec2(1.,.13*p.x*p.y))*texelSize*width;
      vec3 core=rapidaBright(source);
      vec3 reach=rapidaBright(texture2D(inputBuffer,uv-d).rgb)
        +rapidaBright(texture2D(inputBuffer,uv+d).rgb);
      ${n?`vec3 shoulders=rapidaBright(texture2D(inputBuffer,uv-d*.43).rgb)
        +rapidaBright(texture2D(inputBuffer,uv+d*.43).rgb);
      reach=reach*.16+shoulders*.34;`:`reach*=.5;`}
      return result+max(vec3(0.),reach-core)*(.81*rapidaInhale*pupil);
    }
    uniform vec3 ejectTravel;
    uniform vec3 ejectTurn;
    ${n?`uniform vec2 ejectClip;`:``}
    vec3 cameraFilm(vec2 uv,vec3 c,vec3 source,float depth) {
      if(max(ejectDynamics.x,max(ejectDynamics.y,ejectDynamics.z))<=0.)return c;
      vec2 uvSafe=min(uv,1.-uv)*resolution;
      float border=smoothstep(1.,14.,min(uvSafe.x,uvSafe.y));
      if(border<=0.)return c;
      vec2 p=uv*2.-1.,extent=glassField.w*vec2(aspect,1.);
      vec3 ray=vec3(extent*p,-1.);
      // GPU Gems camera reprojection, linearized for a short shutter.
      // High reuses the existing scene depth. Low uses a fixed focus
      // distance rather than allocating a depth buffer for this effect.
      float z=${n?`ejectClip.x*ejectClip.y/max(.00001,ejectClip.y-(ejectClip.y-ejectClip.x)*depth)`:`5.2`};
      vec3 result=c;
      if(ejectDynamics.x>0.) {
        vec3 swing=cross(ejectTurn,ray)+ejectTravel/max(1.15,z);
        vec2 path=.5*(swing.xy+swing.z*ray.xy)/extent;
        float span=length(path*resolution),limit=${n?`8.0`:`4.0`};
        if(span>.025) {
          vec2 d=path*min(1.,limit/span)*border;
          vec3 ends=texture2D(inputBuffer,uv-d).rgb+texture2D(inputBuffer,uv+d).rgb;
          ${n?`vec3 middle=texture2D(inputBuffer,uv-d*.43).rgb+texture2D(inputBuffer,uv+d*.43).rgb;
          vec3 smear=ends*.16+middle*.34;`:`vec3 smear=ends*.50;`}
          result=mix(result,smear,smoothstep(.09,1.95,span)*.68*border);
        }
      }
      if(ejectDynamics.y>0.) {
        float coc=${n?`clamp(abs(1.-5.2/max(.45,z))*.63,0.,1.)`:`smoothstep(.24,1.13,length(p*vec2(aspect*.60,1.)))`};
        float aperture=ejectDynamics.y*coc*border;
        if(aperture>.01) {
          vec2 d=texelSize*aperture*${n?`2.35`:`1.55`};
          vec3 pair=texture2D(inputBuffer,uv-d).rgb+texture2D(inputBuffer,uv+d).rgb;
          ${n?`vec2 o=d*vec2(1.,-1.);
          pair+=texture2D(inputBuffer,uv-o).rgb+texture2D(inputBuffer,uv+o).rgb;
          pair*=.25;`:`pair*=.50;`}
          result=mix(result,pair,min(.75,aperture*.42));
        }
      }
      if(ejectDynamics.z>0.) {
        // Only near scene boundaries/existing bright detail. An even
        // panel remains even; this is achromatic refraction, not prism.
        float y=dot(max(source,vec3(0.)),vec3(.2126,.7152,.0722));
        float edge=smoothstep(.008,.18,fwidth(y))*smoothstep(.015,.18,y);
        if(edge>.005) {
          vec2 q=vec2(dot(p,vec2(2.4,1.7)),dot(p,vec2(-1.3,2.7)));
          vec2 drift=sin(q*4.2+sin(q.yx*2.73+ejectDynamics.w*3.4)+ejectDynamics.w*2.);
          vec2 d=drift*texelSize*min(2.75,1.55*ejectDynamics.z)*edge*border;
          result=mix(result,texture2D(inputBuffer,uv+d).rgb,min(.60,ejectDynamics.z*.34)*edge);
        }
      }
      return result;
    }
    vec3 chemistry(vec3 c) {
      if(max(max(abs(ejectGrade.x),ejectGrade.y),max(ejectGrade.z,abs(ejectGrade.w-1.)))<=0.)return c;
      c=max(c,0.);
      float l=dot(c,vec3(.2126,.7152,.0722));
      float top=max(c.r,max(c.g,c.b));
      float sat=(top-min(c.r,min(c.g,c.b)))/max(.001,top);
      if(!ejectTuned){
        float ordinaryGain=1.+ejectGrade.y*(1.-.74*sat)*smoothstep(.009,.10,l);
        c=max(vec3(0.),vec3(l)+(c-l)*ordinaryGain);
        return c*mix(1.-ejectGrade.z*.24,exp2(ejectGrade.x),smoothstep(.014,.155,l));
      }
      // Vibrance boosts understated hues; saturation is independent and
      // at zero removes hue entirely, including at maximum vibrance.
      float gain=ejectGrade.w*(1.+ejectGrade.y*(1.-.78*sat));
      c=max(vec3(0.),vec3(l)+(c-l)*gain);
      // Stops apply to lit midtones even in the cellar. Preserve true black
      // and the dark sensor floor, not the entire first tenth of linear HDR.
      float lift=exp2(ejectGrade.x*smoothstep(.001,.013,l));
      float contrast=mix(1.,pow(max(.001,l)/.18,.30*ejectGrade.z),smoothstep(.0005,.005,l));
      return c*lift*contrast;
    }
    ${n?``:`
    vec3 practical(vec3 c){
      float peak=max(c.r,max(c.g,c.b));
      if(!(peak>.22&&peak<65504.))return vec3(0.);
      return min(c,vec3(4.))*smoothstep(.22,.78,peak);
    }
    vec3 budgetGlow(vec2 uv,vec3 c){
      if(ejectGlow<=0.)return vec3(0.);
      vec2 p=texelSize*(1.7+2.1*min(1.,ejectGlow));
      vec3 horizontal=practical(texture2D(inputBuffer,uv-vec2(p.x,0.)).rgb)
          +practical(texture2D(inputBuffer,uv+vec2(p.x,0.)).rgb);
      vec3 vertical=practical(texture2D(inputBuffer,uv-vec2(0.,p.y)).rgb)
          +practical(texture2D(inputBuffer,uv+vec2(0.,p.y)).rgb);
      return max(vec3(0.),(horizontal+vertical)*.25-practical(c))*ejectGlow*.90;
    }
    `}
    vec3 prism(vec3 c) {
      float peak=max(c.r,max(c.g,c.b));
      if (!(peak>.105 && peak<65504.)) return vec3(0.);
      return clamp(c,vec3(0.),vec3(2.8))*smoothstep(.105,.39,peak);
    }
    // Workshop controls compare a round warm light spread against a
    // narrow signed spectral edge. Their footprints do not share a knob.
    float warmSource(vec3 c) {
      vec3 tap=prism(c);
      return dot(tap,vec3(.2126,.7152,.0722));
    }
    vec3 tunedScatter(vec2 uv,vec3 source,vec2 axis,float shortSide) {
      vec3 scatter=vec3(0.);
      if(ejectGlass.z>0.) {
        vec2 r=texelSize*clamp(shortSide*.010,3.,14.);
        vec2 dx=vec2(r.x,0.),dy=vec2(0.,r.y);
        vec2 d1=r*vec2(.55,.55),d2=r*vec2(.55,-.55);
        float halo=warmSource(texture2D(inputBuffer,uv-dx).rgb)+warmSource(texture2D(inputBuffer,uv+dx).rgb)
          +warmSource(texture2D(inputBuffer,uv-dy).rgb)+warmSource(texture2D(inputBuffer,uv+dy).rgb);
        halo*=.10;
        halo+=.15*(warmSource(texture2D(inputBuffer,uv-d1).rgb)+warmSource(texture2D(inputBuffer,uv+d1).rgb)
          +warmSource(texture2D(inputBuffer,uv-d2).rgb)+warmSource(texture2D(inputBuffer,uv+d2).rgb));
        scatter+=vec3(1.36,.79,.47)*max(0.,halo-warmSource(source))*ejectGlass.z;
      }
      if(ejectGlass.x>0.) {
        vec2 d=axis*texelSize*clamp(shortSide*.0038,.85,4.7);
        vec3 a=prism(texture2D(inputBuffer,uv-d).rgb), b=prism(texture2D(inputBuffer,uv+d).rgb);
        vec3 mid=prism(source);
        // Only the opposing edge channels contribute; no white widening.
        vec2 edge=max(vec2(a.r-mid.r,b.b-mid.b),vec2(0.));
        scatter+=vec3(edge.x,.075*max(edge.x,edge.y),edge.y)*ejectGlass.x;
      }
      return scatter;
    }
    vec3 burstScatter(vec2 uv,vec3 source) {
      float aperture=max(ejectGlass.x,ejectGlass.z);
      if(aperture<=0.)return vec3(0.);
      vec2 p=uv*2.-1.;
      float shortSide=min(resolution.x,resolution.y);
      vec2 screen=gl_FragCoord.xy*texelSize;
      vec2 gap=min(screen,1.-screen)*resolution;
      float pupil=smoothstep(.001,.047,min(gap.x,gap.y)/shortSide);
      if(pupil<=0.)return vec3(0.);
      float ripple=sin(2.3*p.x+3.7*p.y-13.*ejectGlass.y);
      vec2 axis=normalize(vec2(.91+p.x*.21,.36+p.y*.24+ripple*.12));
      // Existing colored edges follow the same crossed draw rather than
      // adding a second screen-wide offset or luminous pulse.
      axis=normalize(axis+worldDraw.xy*dot(axis,worldDraw.xy)*worldDraw.z*.91);
      if(ejectTuned)return tunedScatter(uv,source,axis,shortSide)*pupil;
      float width=shortSide*(.006+.014*aperture);
      vec2 d=axis*texelSize*width;
      vec2 o=vec2(-axis.y,axis.x)*texelSize*width*.62;
      vec3 a=prism(texture2D(inputBuffer,uv-d*.33).rgb);
      vec3 b=prism(texture2D(inputBuffer,uv+d*.33).rgb);
      vec3 c=prism(texture2D(inputBuffer,uv-d*.72).rgb);
      vec3 e=prism(texture2D(inputBuffer,uv+d*.72).rgb);
      vec3 f=prism(texture2D(inputBuffer,uv-d).rgb);
      vec3 g=prism(texture2D(inputBuffer,uv+d).rgb);
      vec3 h=prism(texture2D(inputBuffer,uv-o).rgb);
      vec3 j=prism(texture2D(inputBuffer,uv+o).rgb);
      vec3 centre=prism(source);
      // Balanced taps give exactly zero on a spatially uniform field.
      // Only the off-source halo is added: the source's core stays put.
      vec3 halo=max((a+b)*.23+(c+e)*.105+(f+g)*.055+(h+j)*.11-centre,vec3(0.));
      vec3 red=a*.44+c*.36+f*.20-centre;
      vec3 blue=b*.44+e*.36+g*.20-centre;
      vec3 fringe=max(vec3(red.r,(red.g+blue.g)*.25,blue.b),vec3(0.));
      return (halo*.92*ejectGlass.z+fringe*vec3(.78,.14,.90)*ejectGlass.x)*pupil;
    }
    vec3 sceneGrade(vec2 uv,vec3 c,vec3 source){
      return chemistry(c)+burstScatter(uv,source)${n?``:`+budgetGlow(uv,source)`};
    }
    float radius2(vec2 p) {
      return dot(p*p,glassField.xy);
    }
    // Astigmatic scattering happens in the glass, not at the subject.
    // Peak channel matters: a small amber LED can saturate red even while
    // its photopic luminance falls below that of a white print.
    vec3 stray(vec3 c) {
      float peak=max(c.r,max(c.g,c.b));
      if (!(peak>.24 && peak<65504.)) return vec3(0.);
      float pupil=smoothstep(.24,.88,peak);
      float scatter=.79+.52*smoothstep(.69,1.08,peak);
      return c*(pupil*scatter*min(peak,3.)/peak);
    }
    vec3 diametric(vec2 uv,vec2 d) {
      return stray(texture2D(inputBuffer,uv-d).rgb)
            +stray(texture2D(inputBuffer,uv+d).rgb);
    }
    ${n?`
    float macroDepthZ(float d){
      return ejectClip.x*ejectClip.y/max(.00001,ejectClip.y-(ejectClip.y-ejectClip.x)*d);
    }
    vec3 macroOptics(vec2 uv,vec3 c,float depth){
      if(depth>=.99995)return c;
      vec2 uvSafe=min(uv,1.-uv)*resolution;
      float border=smoothstep(2.,16.,min(uvSafe.x,uvSafe.y));
      if(border<=0.)return c;
      float z=macroDepthZ(depth);
      vec3 outColor=c;
      float shortSide=min(resolution.x,resolution.y);
      // Symmetric 3-axis Screen-Space Macro Contact Occlusion (Micro-AO).
      // Opposite depth taps cancel identically on tilted flat planes, darkening
      // only true 2-28 mm concave contact seams, bolt seats, and bench joints.
      if(z<3.8){
        float nearWeight=(1.-smoothstep(1.15,3.8,z))*border;
        float radPx=clamp(.024/(max(.14,z)*max(.25,glassField.w))*shortSide*.5,1.4,10.5);
        vec2 a0=texelSize*radPx*vec2(1.,0.);
        vec2 a1=texelSize*radPx*vec2(.5,.8660254);
        vec2 a2=texelSize*radPx*vec2(-.5,.8660254)*.52;
        float occ=0.;
        float z0p=macroDepthZ(readDepth(uv+a0)), z0n=macroDepthZ(readDepth(uv-a0));
        float g0=(1.-smoothstep(.022,.078,abs(z0p-z)/max(.18,z)))*(1.-smoothstep(.022,.078,abs(z0n-z)/max(.18,z)));
        occ+=smoothstep(.00035,.0085,z-.5*(z0p+z0n))*g0;
        float z1p=macroDepthZ(readDepth(uv+a1)), z1n=macroDepthZ(readDepth(uv-a1));
        float g1=(1.-smoothstep(.022,.078,abs(z1p-z)/max(.18,z)))*(1.-smoothstep(.022,.078,abs(z1n-z)/max(.18,z)));
        occ+=smoothstep(.00035,.0085,z-.5*(z1p+z1n))*g1;
        float z2p=macroDepthZ(readDepth(uv+a2)), z2n=macroDepthZ(readDepth(uv-a2));
        float g2=(1.-smoothstep(.018,.065,abs(z2p-z)/max(.18,z)))*(1.-smoothstep(.018,.065,abs(z2n-z)/max(.18,z)));
        occ+=smoothstep(.00025,.0055,z-.5*(z2p+z2n))*g2;
        float crevice=clamp(occ*.42,0.,1.)*nearWeight;
        outColor*=1.-.34*crevice;
      }
      // Subtle true-macro shallow focus (< 0.42 m point-blank inspection only).
      // Nyquist-dense 12-tap concentric two-ring bilinear kernel (<= 3.0 px radius,
      // zero tap gaps / star ghosting / fringe split, <= 42% gentle background falloff).
      if(ejectDynamics.y<=.01&&trackClean<.5){
        float fC=macroDepthZ(readDepth(vec2(.5,.5)));
        if(fC<.55){
        float fL=macroDepthZ(readDepth(vec2(.49,.5)));
        float fR=macroDepthZ(readDepth(vec2(.51,.5)));
        float fU=macroDepthZ(readDepth(vec2(.5,.51)));
        float fD=macroDepthZ(readDepth(vec2(.5,.49)));
        float focusZ=.44*fC+.14*(fL+fR+fU+fD);
        float macroRaw=1.-smoothstep(.18,.42,focusZ);
        float macroMode=macroRaw*macroRaw;
        if(macroMode>.004&&z>focusZ*1.28){
          float bgDefocus=(z-focusZ)/max(.14,z);
          float coc=smoothstep(.26,.92,bgDefocus)*macroMode*border;
          if(coc>.008){
            float discPx=coc*clamp(shortSide*.0025,1.35,3.0);
            vec2 r1=texelSize*(discPx*.48);
            vec2 r2=texelSize*discPx;
            vec3 acc=outColor*1.6;
            float wSum=1.6;
            for(int i=0;i<4;i++){
              float a=float(i)*1.5707963+.3926991;
              vec2 off=vec2(cos(a),sin(a))*r1;
              float sz=macroDepthZ(readDepth(uv+off));
              float w=sz<focusZ*1.18?.12:.95;
              acc+=texture2D(inputBuffer,uv+off).rgb*w;
              wSum+=w;
            }
            for(int i=0;i<8;i++){
              float a=float(i)*.7853982;
              vec2 off=vec2(cos(a),sin(a))*r2;
              float sz=macroDepthZ(readDepth(uv+off));
              vec3 tap=texture2D(inputBuffer,uv+off).rgb;
              float peak=max(tap.r,max(tap.g,tap.b));
              float w=(sz<focusZ*1.18?.08:.62)*(1.+.28*smoothstep(.35,1.4,peak));
              acc+=tap*w;
              wSum+=w;
            }
            vec3 softBg=acc/max(.001,wSum);
            outColor=mix(outColor,softBg,coc*.42);
          }
        }
        }
      }
      return outColor;
    }`:``}
    void mainImage(const in vec4 sceneColor,const in vec2 uv,${n?`const in float depth,`:``}out vec4 result) {
      result=sceneColor;
      vec2 p=2.*uv-1.;
      float r=radius2(p);
      if (glassField.z==0.) return;
      if (r<=.008 || trackClean>.5) {
        vec3 centerRgb=${n?`macroOptics(uv,result.rgb,depth)`:`result.rgb`};
        float cleanPupil=trackClean>.5?(1.-.28*smoothstep(${l},.46,r)*r):1.;
        result.rgb=rapidaEntrance(uv,sceneGrade(uv,cameraFilm(uv,centerRgb,sceneColor.rgb,${n?`depth`:`0.`})*cleanPupil*cleanPupil,sceneColor.rgb),sceneColor.rgb);
        return;
      }
      // A camera pan sweeps a line across the image, not a radial zoom.
      // Project the short local angular displacement on the same green ray.
      float rim=smoothstep(${l},.46,r);
      vec2 extent=glassField.w*vec2(aspect,1.);
      vec3 ray=vec3(extent*p,-1.);
      vec3 offset=cross(shutter,ray);
      vec2 trail=.5*(offset.xy+offset.z*ray.xy)/extent;
      float span=length(trail*resolution);
      float limit=${n?`5.5`:`2.6`};
      trail*=rim*limit/max(limit,span);
      // Lateral colour follows the optical axis, independently of motion.
      vec2 split=p*1.64*rim/length(resolution);
      vec3 outer=texture2D(inputBuffer,uv+split).rgb;
      vec3 inner=texture2D(inputBuffer,uv-split).rgb;
      vec3 rgb=mix(sceneColor.rgb,.5*(inner+outer),.26*rim);
      rgb.rb=mix(rgb.rb,vec2(inner.r,outer.b),.80);
      // Two short, soft lobes share one oblique axis. Their weights are
      // symmetric and balanced at the centre, preserving an even field.
      // Use the displayed sensor border, not the distorted sampling UV.
      vec2 screen=gl_FragCoord.xy*texelSize;
      vec2 gap=min(screen,1.-screen)*resolution;
      float shortSide=min(resolution.x,resolution.y);
      float pupil=smoothstep(.002,.068,min(gap.x,gap.y)/shortSide);
      vec2 dx=vec2(.9659,.2588)*clamp(shortSide/900.,.70,1.4)*texelSize;
      ${n?`
      vec3 line=.008*diametric(uv,dx*1.35)+.015*diametric(uv,dx*2.7)
               +.018*diametric(uv,dx*4.1)+.014*diametric(uv,dx*5.55)
               +.008*diametric(uv,dx*7.08)+.003*diametric(uv,dx*8.74)
               -.132*stray(sceneColor.rgb);
      `:`
      vec3 line=.015*diametric(uv,dx*1.5)+.024*diametric(uv,dx*3.15)
               +.012*diametric(uv,dx*4.9)-.102*stray(sceneColor.rgb);
      `}
      rgb+=smoothstep(.008,.080,r)*pupil*line;
      if (span*rim>.12 && ejectDynamics.x<=0.) {
        // Bounded centred integration, as in Three's MotionBlur. No velocity
        // buffer or history tap: this is camera rotation, not object blur.
        vec3 tips=texture2D(inputBuffer,uv-trail).rgb+texture2D(inputBuffer,uv+trail).rgb;
        ${n?`vec3 mid=texture2D(inputBuffer,uv-.5*trail).rgb+texture2D(inputBuffer,uv+.5*trail).rgb;
        rgb=rgb*.28+mid*.22+tips*.14;`:`rgb=rgb*.46+tips*.27;`}
      }
      ${n?`rgb=macroOptics(uv,rgb,depth);`:``}
      float exitPupil=1.-.28*rim*r;
      result.rgb=rapidaEntrance(uv,sceneGrade(uv,cameraFilm(uv,rgb,sceneColor.rgb,${n?`depth`:`0.`})*exitPupil*exitPupil,sceneColor.rgb),sceneColor.rgb);
    }`,{blendFunction:q.SRC,attributes:n?U.DEPTH:U.NONE,uniforms:new Map([[`glassField`,new e.Uniform(r)],[`shutter`,new e.Uniform(i)],[`trackClean`,y],[`ejectGlass`,new e.Uniform(a)],[`ejectGrade`,new e.Uniform(o)],[`ejectGlow`,s],[`ejectTuned`,c],[`ejectDynamics`,new e.Uniform(p)],[`worldDraw`,new e.Uniform(u)],[`rapidaInhale`,ee],[`railShutter`,new e.Uniform(v)],[`ejectTravel`,new e.Uniform(m)],[`ejectTurn`,new e.Uniform(h)],...n?[[`ejectClip`,new e.Uniform(g)]]:[]])});x.setTrackMode=e=>{y.value=+!!e},x.setEjection=({shimmer:e,halation:t=e,distortion:r=e,phase:i,exposure:l,vibrance:u,contrast:m,saturation:h=1,bloom:g=0,tuned:y=!1,motionBlur:x=0,focusSoftness:S=0,refractiveWake:C=0,motionClock:w=0,worldStretch:T=0,projectionPhase:E=i,rapidaTransition:te=0,carriageTrail:D=0})=>{a.set(e,i,t),o.set(l,u,m,h),b=r,s.value=n||!y?0:g,c.value=y,p.set(x,S,C,i),_=w,d=T,f=E,ee.value=te,v.w=D};let S=t.quaternion.clone(),C=new e.Quaternion,w=new e.Vector3,T=new e.Vector3,E=new e.Vector3,te=new e.Quaternion,D=new e.Quaternion,O=new e.Quaternion,k=new e.Quaternion,A=new e.Vector3,j=-1;x.update=(a,o,s)=>{let c=t.aspect**2;if(r.x=c/(1+c),r.y=1/(1+c),r.z=+!x.steady,r.w=1/t.projectionMatrix.elements[5],r.z&&s>0&&s<.2){C.copy(S).invert().multiply(t.quaternion),i.set(C.x,C.y,C.z);let n=2*i.length()/s;i.multiplyScalar(Math.sign(C.w)*e.MathUtils.smoothstep(n,.7,2.65)/(120*s))}else i.set(0,0,0);if(S.copy(t.quaternion),n&&g.set(t.near,t.far),r.z&&v.w>0&&(t.getWorldQuaternion(D),A.set(0,0,1).applyQuaternion(O.copy(D).invert()),v.set(A.x,A.y,A.z,v.w)),m.setScalar(0),h.setScalar(0),r.z&&p.x>0){t.matrixWorld.decompose(T,D,E);let e=_-j;if(j>=0&&e>.001&&e<.135&&T.distanceToSquared(w)<2.25){let t=p.x*(n?.082:.056)/e;O.copy(D).invert(),m.subVectors(T,w).applyQuaternion(O).multiplyScalar(t).clampLength(0,.18),k.copy(O).multiply(te),h.set(k.x,k.y,k.z).multiplyScalar(-2*Math.sign(k.w)*t).clampLength(0,.12)}w.copy(T),te.copy(D),j=_}else j=-1};let M=x.projection=new mn,ne=M.getFragmentShader(),N=`vec2 xn=2.0*(uv.st-0.5);`;if(!ne.includes(N))throw Error(`Unrecognized world-projection shader`);return M.uniforms.set(`worldDraw`,new e.Uniform(u)),M.setFragmentShader(An+ne.replace(N,`vec2 xn=drawWorld(2.0*(uv.st-0.5));`)),M.update=()=>{if(x.steady){M.distortion.setScalar(0),u.z=0;return}let e=(t.rotation?.z??0)+.34+.22*Math.sin(f*6.5-.8);u.set(Math.cos(e),Math.sin(e),d,f);let n=Math.sin(f*10.6-.6)*.012*b;M.distortion.set(-.0275-.081*b+n,-.0275-.058*b-n)},x.pickUV=(e,t)=>{[e,t]=kn(e,t,u);let n=e*e+t*t;return[e*(1+M.distortion.x*n),t*(1+M.distortion.y*n)]},x}var Mn=`eye-ev:rgba16f:v1`;function Nn(e){return{format:Mn,take(){let t=e;return e=null,t},dispose(){e?.dispose(),e=null}}}function Pn(e,t,n=new e.Uniform(null),r,i=new e.Uniform(0)){let a=(t,n=!1)=>{let r=new e.WebGLRenderTarget(t,t,{depthBuffer:!1,type:e.HalfFloatType,generateMipmaps:n,minFilter:n?e.LinearMipmapLinearFilter:e.NearestFilter,magFilter:e.NearestFilter});return r.texture.name=n?`Light · meter`:`Light · adaptation`,r},o=(t,n={})=>new dn(new e.ShaderMaterial({uniforms:{inputBuffer:new e.Uniform(null),...n},depthTest:!1,depthWrite:!1,blending:e.NoBlending,vertexShader:`void main() { gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`uniform highp sampler2D inputBuffer;
`+t})),s=a(64,!0),c=o(`
    vec4 measure(vec2 uv) {
      vec3 rgb = texture2D(inputBuffer,uv).rgb;
      if(any(isnan(rgb)) || any(isinf(rgb)))return vec4(0.);
      float y = max(dot(rgb,vec3(.2126,.7152,.0722)),0.);
      vec2 gaze=2.*uv-1.;
      float weight=.35+2.65*exp(-2.8*dot(gaze,gaze));
      // A small bright spot near the point of regard can bleach the
      // shadow lift even when it barely moves the average exposure.
      // A thin bright tube beside the point of regard still contributes.
      // Broaden the horizontal footprint and separate an emissive lamp
      // from ordinary spill. Ignore the ceiling-limited eye fill itself.
      float proximity=.05+.95*exp(-dot(gaze*gaze,vec2(3.4,2.6)));
      float luminous=smoothstep(.026,.10,y)*mix(.45,1.,smoothstep(.12,.75,y));
      float glare=luminous*proximity;
      return vec4(y,1.,1.-smoothstep(.0013,.006,y),glare)*weight;
    }
    void main() {
      vec2 uv = gl_FragCoord.xy / 64.;
      vec2 d = vec2(1.,-1.) / 256.;
      vec4 taps = measure(uv+d.xx) + measure(uv+d.xy)
                + measure(uv+d.yx) + measure(uv+d.yy);
      gl_FragColor = taps*.25;
    }
  `),l=new e.Uniform(0),u=o(`
    uniform highp sampler2D previous;
    uniform float elapsed;
    uniform float eyeBeamGlare;
    void main() {
      vec4 sums = textureLod(inputBuffer,vec2(.5),6.);
      vec4 history = texture2D(previous,vec2(.5));
      float oldEV = history.r;
      if(isnan(oldEV) || isinf(oldEV))oldEV=0.;
      // This is one exposure for the frame, not per-pixel metering.
      float mean=sums.x/max(sums.y,1.e-5);
      float logMean=log2(max(mean,1./4096.));
      float goal = sums.y>0. ? clamp(.75*(-5.30-logMean),-1.45,2.5) : oldEV;
      float tau=goal<oldEV?.56:1.45;
      float deltaEV=(goal-oldEV)*(1.-exp(-elapsed/tau));
      float gain=oldEV+clamp(deltaEV,-1.85*elapsed,1.15*elapsed);
      // A second value in the same history accrues only when darkness
      // fills the view. Little areas of shade do not enable the toe.
      // Encode the remaining gap so FP16 can still advance near 100%.
      float oldLow = history.a>=2. ? 1.-clamp(history.b,0.,1.) :
        history.a==1. ? clamp(history.b,0.,1.) : 0.;
      float coverage=sums.z/max(sums.y,1.e-5);
      float targetLow=smoothstep(.33,.67,coverage)*(1.-smoothstep(.020,.095,mean));
      float glare=max(eyeBeamGlare,smoothstep(.00016,.00118,sums.a/max(sums.y,1.e-5)));
      if(sums.y<=0.)targetLow=oldLow;
      // Glare lowers the accumulated readiness as well as the visible
      // fill. Turning a lamp off should not instantly restore full lift.
      targetLow*=1.-.72*smoothstep(.52,.96,glare);
      // Keep a brief memory of having already adapted. A glance at a
      // lamp hides the effect but need not restart the cold-start wait.
      // A long bright exposure drains the memory and restores normal timing.
      bool recovering=history.a>3.;
      float remembered=clamp(history.a-(recovering?3.:2.),0.,1.);
      if(targetLow<.70){
        remembered=max(0.,remembered-elapsed*.34);
        recovering=remembered>.10;
      } else if(oldLow>=.78&&(!recovering||oldLow>=.88)){
        remembered=1.;
        recovering=false;
      }
      float darkTau=mix(1.55,.46,recovering?smoothstep(.10,.36,remembered):0.);
      float low=oldLow+(targetLow-oldLow)*(1.-exp(-elapsed/(targetLow>oldLow?darkTau:.38)));
      // No preset-dependent gate: lift begins progressively in
      // darkness. Mild glare only dims the lift; strong glare ends it.
      float goalFill=smoothstep(.05,.90,low)*(1.-glare);
      // Independent envelope, shared across the entire frame. Focused
      // glare cuts it quickly; darkness recovers gradually, never a pop.
      // A=1 is the old HMR layout, with exposure goal in G, not fill.
      float oldFill=history.a>=2. ? clamp(history.g,0.,1.) : 0.;
      float fill=oldFill+(goalFill-oldFill)*(1.-exp(-elapsed/(goalFill<oldFill?.23:.52)));
      gl_FragColor = vec4(gain,fill,1.-low,(recovering?3.:2.)+remembered);
    }
  `,{previous:n,elapsed:l,eyeBeamGlare:i}),d,f=a(1);if(t?.format===Mn){let r=t.take();r?.width===1&&r.height===1&&r.texture?.type===e.HalfFloatType&&r.texture.format===e.RGBAFormat?(d=r,n.value=r.texture):r?.dispose()}d??=a(1);let p=!0,m=null;return{takeAdaptation(){if(!(n.value||m))return;let e=d;return d=n.value=m=null,Nn(e)},get enabled(){return p},set enabled(e){e!==p&&(p=e,p?(n.value=m,m=null):(m=n.value,n.value=null))},effect(){let e=new J(`EyeAdaptation`,`
        uniform highp sampler2D exposureHistory;
        void mainImage(const in vec4 color,const in vec2 uv,out vec4 result) {
          vec4 history=texture2D(exposureHistory,vec2(.5));
          if(any(isnan(history))||any(isinf(history)))history=vec4(0.);
          result=vec4(color.rgb*exp2(history.r),color.a);
        }
      `,{blendFunction:q.SRC,uniforms:new Map([[`exposureHistory`,n]])});return e.update=(e,t,r)=>{r>0&&(p?(l.value=Math.min(r,1/12),c.render(e,t,s),u.render(e,s,f),n.value=f.texture,[d,f]=[f,d]):m=null)},e},dispose(){c.dispose(),u.dispose(),s.dispose(),d?.dispose(),f.dispose()}}}var Fn=[[`strength`,`Сила света`,0,30,.1,5.7,``,`Как сильно проявляются детали в тенях.`],[`range`,`Дальность`,.5,60,.5,9,` м`,`За этой дистанцией подсветка полностью исчезает.`],[`falloff`,`Затухание с расстоянием`,0,.3,.001,.285,``,`0 — свет не слабеет до мягкой границы дальности. Чем больше число, тем быстрее гаснет.`],[`spread`,`Ширина взгляда`,.1,1,.01,1,`%`,`Распределение подсветки от центра к периферии, без границы луча.`],[`grain`,`Зерно в тенях`,0,.03,.001,.016,`%`,`Мелкое зерно только в добавленном свете, без мерцания и пятен.`],[`ceiling`,`Максимум света`,5e-5,.025,5e-5,.00455,` HDR`,`Потолок подсветки. Повышение также захватывает менее тёмные участки.`],[`color`,`Цвет материала`,0,1,.01,.41,`%`,`Сколько исходного цвета возвращается в тени.`],[`threshold`,`Порог адаптации`,0,.995,.005,.995,`%`,`Поле для совместимости со старыми JSON. Адаптация теперь автоматическая.`]];function In(e){return Object.fromEntries(Fn.map(([t,,n,r,,i])=>{let a=e?.[t];return[t,Number.isFinite(a)?Math.min(r,Math.max(n,a)):i]}))}function Ln(e,t){return Math.min(1,Math.max(0,(e-.18)/.4))*(t===`white`?1:t===`red`?.55:.2)}function Rn(e){let t={eyeAdaptationLight:new e.Uniform(null),eyeOrigin:new e.Uniform(new e.Vector3(1e4,1e4,1e4)),eyeCone:new e.Uniform(1),eyeFillFalloff:new e.Uniform(0),eyeFillGrain:new e.Uniform(0),eyeFillShape:new e.Uniform(new e.Vector4),eyeFillGate:new e.Uniform(new e.Vector3)};function n(e,n=`auto`){let r=In(e);t.eyeFillFalloff.value=r.falloff,t.eyeFillGrain.value=r.grain,t.eyeFillShape.value.set(r.strength,r.range,r.spread,r.ceiling),t.eyeFillGate.value.set(r.color,r.threshold,n===`off`?0:n===`on`?2:1)}return n(),{receiver:t,set:n}}function zn(e,t){let n=`#include <opaque_fragment>`,r=`void main() {`;return!e.vertexShader?.includes(r)||!e.fragmentShader.includes(n)||!e.fragmentShader.includes(r)?!1:(Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(r,`
    uniform highp sampler2D eyeAdaptationLight;
    uniform vec3 eyeFillGate;
    flat varying highp float eyeFillAmount;
    void main() {
      eyeFillAmount=0.;
      if(eyeFillGate.z>.5 && eyeFillGate.z<1.5){
        vec4 history=texelFetch(eyeAdaptationLight,ivec2(0),0);
        if(history.a>=2.)eyeFillAmount=history.g;
      }
  `),e.fragmentShader=e.fragmentShader.replace(r,`
    flat varying highp float eyeFillAmount;
    uniform vec3 eyeOrigin;
    uniform float eyeCone;
    uniform float eyeFillFalloff;
    uniform float eyeFillGrain;
    uniform vec4 eyeFillShape;
    uniform vec3 eyeFillGate;
    void main() {
  `).replace(n,`
    const vec3 eyeLuma=vec3(.2126,.7152,.0722);
    float received=max(0.,dot(outgoingLight,eyeLuma));
    if(eyeFillGate.z>.5 && received<eyeFillShape.w && distance(cameraPosition,eyeOrigin)<.001 && vViewPosition.z>.02) {
      if(eyeFillGate.z>1.5 || eyeFillAmount>0.) {
        // Continuous gaze weighting. There is no angular aperture or
        // mask edge; the long tail keeps near peripheral surfaces readable.
        float aim=eyeCone*length(vViewPosition.xy)/vViewPosition.z;
        float width=.62+1.33*eyeFillShape.z;
        float knee=aim/width;
        float roll=1.+1.85*knee*knee;
        float spread=1./(roll*roll);
        float range=length(vViewPosition);
        float incidence=max(0.,dot(normal,vViewPosition/max(range,.02)));
        float reach=(1.-smoothstep(.30*eyeFillShape.y,eyeFillShape.y,range))/(1.+eyeFillFalloff*range*range);
        float materialY=clamp(dot(diffuseColor.rgb,eyeLuma),0.,1.);
        vec3 reflectance=mix(vec3(materialY),clamp(diffuseColor.rgb,0.,1.),eyeFillGate.x);
        float budget=(eyeFillShape.w-received)*(1.-smoothstep(.35*eyeFillShape.w,eyeFillShape.w,received));
        float strength=eyeFillGate.z>1.5?1.:eyeFillAmount;
        float response=1.-exp(-eyeFillShape.x*materialY);
        float textureGrain=1.;
        if(eyeFillGrain>0. && spread>0.) {
          // Pixel-sized and stationary: no world-space bands or time seed.
          // It modulates the added light only, never the underlying frame.
          vec2 pixel=floor(gl_FragCoord.xy);
          float fine=2.*fract(sin(dot(pixel,vec2(12.9898,78.233)))*43758.5453)-1.;
          textureGrain+=eyeFillGrain*fine;
        }
        outgoingLight+=(reflectance/max(.0001,materialY))*
          (response*budget*strength*spread*incidence*reach*textureGrain);
      }
    }
    #include <opaque_fragment>
  `),!0)}export{fe as $,Oe as A,se as B,xt as C,We as D,He as E,Te as F,ie as G,ae as H,we as I,ve as J,_e as K,Ce as L,Ne as M,Me as N,ze as O,Ae as P,ue as Q,Ee as R,tt as S,Ve as T,ce as U,pe as V,j as W,de as X,le as Y,me as Z,yn as _,On as a,Et as b,q as c,U as d,ge as et,Bt as f,fn as g,H as h,Ln as i,Pe as j,Ue as k,un as l,Kt as m,Rn as n,$ as o,Tn as p,ye as q,Pn as r,jn as s,zn as t,he as tt,J as u,Y as v,mt as w,wt as x,Ct as y,oe as z};