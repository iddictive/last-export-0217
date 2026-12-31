import{Gi as e,V as t,Zr as n,fn as r}from"./three.core-D5Xlt4vV.js";import{n as i}from"./surface-trace-e5N04etO.js";import{t as a}from"./layout-CAaLbaKk.js";import{t as o}from"./fixtures-BHtkCwaf.js";import{C as s,t as c,w as l}from"./sources-m_ryhuTn.js";import{E as u,a as d,g as f,o as p,p as m,r as h}from"./fixtures-DUb-vVMT.js";import{r as g}from"./preview-AZGlTbOA.js";var _={name:`hall-lantern-rgb16.bin`,nx:49,nz:43,edge:.06,azimuths:24,levels:9},{nx:v,nz:y,edge:b,azimuths:x,levels:S}=_,C=(x+1)*S,w=`varying highp vec3 vReturnCoord;
`,T=`
  vec2 projected = (modelMatrix * vec4(position,1.)).xz;
  vec2 cells = (projected+vec2(${8-b},${6-b})) / vec2(${16-2*b},${14-2*b});
  vReturnCoord.xy = (.5 + clamp(cells,0.,1.) * vec2(${v-1}.,${y-1}.)) / vec2(${v}.,${y}.);
  vReturnCoord.z = smoothstep(.18,.90,normal.y);
`,E=`
  vec3 returned = transformDirectionByInverseViewMatrix(reflect(-geometryViewDir,geometryNormal),viewMatrix);
  float heading = fract(atan(returned.z,returned.x+1.e-8)*.159154943091895);
  float lift = clamp(returned.y,0.,1.)*${S-1}.;
  float row = min(floor(lift),${S-2}.);
  float address = .5+${x}.*heading+${x+1}.*row;
  vec3 lo = textureLod(hallResponse,vec3(vReturnCoord.xy,address/${C}.),0.).rgb;
  vec3 hi = textureLod(hallResponse,vec3(vReturnCoord.xy,(address+${x+1}.)/${C}.),0.).rgb;
  radiance = mix(radiance, mix(lo,hi,lift-row), vReturnCoord.z);
`;function D(e,t,n){if(!t?.isTexture||!n?.isTexture||typeof document>`u`)return null;let r=new e.DataTexture(new Uint8Array([128,128,200,220]),1,1,e.RGBAFormat);r.name=`Poured concrete · packed normal+ORM`,r.wrapS=t.wrapS,r.wrapT=t.wrapT,r.repeat.copy(t.repeat),r.offset.copy(t.offset),r.magFilter=e.LinearFilter,r.minFilter=e.LinearMipmapLinearFilter,r.generateMipmaps=!0,r.anisotropy=Math.max(t.anisotropy||1,n.anisotropy||1),r.needsUpdate=!0;let i=e=>e&&e.complete!==!1&&(e.naturalWidth||e.width)>0;function a(){let e=t.image,a=n.image;if(!i(e)||!i(a))return;let o=e.naturalWidth||e.width,s=e.naturalHeight||e.height,c=document.createElement(`canvas`);c.width=o,c.height=s;let l=c.getContext(`2d`);l.drawImage(e,0,0,o,s);let u=l.getImageData(0,0,o,s).data,d=document.createElement(`canvas`);d.width=o,d.height=s;let f=d.getContext(`2d`);f.drawImage(a,0,0,o,s);let p=f.getImageData(0,0,o,s).data,m=new Uint8Array(o*s*4);for(let e=0;e<s;e++){let t=(s-1-e)*o*4,n=e*o*4;for(let e=0;e<o*4;e+=4)m[n+e]=u[t+e],m[n+e+1]=u[t+e+1],m[n+e+2]=p[t+e+1],m[n+e+3]=p[t+e]}r.image={data:m,width:o,height:s},r.needsUpdate=!0}return a(),r.image.width===1&&(t.image?.addEventListener?.(`load`,a,{once:!0}),n.image?.addEventListener?.(`load`,a,{once:!0})),{tex:r,build:a}}function O(e,t,n){let r=e.ShaderChunk,i=`#include <uv_vertex>`,a=`#include <lights_fragment_maps>`,o=`#include <aomap_fragment>`,s=`texture2D( aoMap, vAoMapUv ).r`,c=`texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0`;if(e.REVISION!==`188`||!t.isMeshStandardMaterial||t.isMeshPhysicalMaterial||!t.aoMap||t.aoMap!==t.roughnessMap||t.aoMap.channel!==0||!r.roughnessmap_fragment?.includes(`vec4 texelRoughness =`)||!r.aomap_fragment?.includes(s)||!r.lights_fragment_maps?.includes(`radiance += iblRadiance;`))return;let l=t.normalMap&&t.normalMap.channel===0&&r.normal_fragment_maps?.includes(c)&&r.normalmap_pars_fragment?.includes(`uniform sampler2D normalMap;`)?D(e,t.normalMap,t.roughnessMap):null,u=t.roughnessMap;l&&(t.roughnessMap=l.tex);let d=t.customProgramCacheKey,f=t.onBeforeCompile,p=d.call(t)+`:concrete-return-r187`+(l?`:packed-nro`:``);return t.customProgramCacheKey=()=>p,t.onBeforeCompile=function(e,t){if(l&&l.tex.image.width===1&&l.build(),f.call(this,e,t),!e.vertexShader.includes(i)||!e.fragmentShader.includes(a)||!e.fragmentShader.includes(o))return;e.uniforms.hallResponse={value:n},e.vertexShader=w+e.vertexShader.replace(i,i+`
`+T);let u=w+`uniform highp sampler3D hallResponse;
`+e.fragmentShader.replace(a,a+`
#if defined(HAS_BUILDING_FIELD) && defined(RE_IndirectSpecular)
`+E+`
#endif`).replace(`#include <aomap_pars_fragment>`,r.aomap_pars_fragment.replace(`uniform sampler2D aoMap;`,``)).replace(o,r.aomap_fragment.replace(s,l?`texelRoughness.a`:`texelRoughness.r`));l&&u.includes(`#include <normalmap_pars_fragment>`)&&u.includes(`#include <normal_fragment_maps>`)&&u.includes(`#include <roughnessmap_fragment>`)&&(u=u.replace(`#include <roughnessmap_fragment>`,r.roughnessmap_fragment.replace(`texelRoughness.g`,`texelRoughness.b`)).replace(`#include <normalmap_pars_fragment>`,r.normalmap_pars_fragment.replace(`uniform sampler2D normalMap;`,``)).replace(`#include <normal_fragment_maps>`,r.normal_fragment_maps.replaceAll(c,`vec3( texelRoughness.rg * 2.0 - 1.0, sqrt( max( 0.0, 1.0 - dot( texelRoughness.rg * 2.0 - 1.0, texelRoughness.rg * 2.0 - 1.0 ) ) ) )`))),e.fragmentShader=u},t.needsUpdate=!0,()=>{l&&(t.roughnessMap=u,l.tex.dispose()),t.onBeforeCompile=f,t.customProgramCacheKey=d,t.needsUpdate=!0}}function k(e,t,n,r){if(n.length!==8*v*y*C)throw Error(`Incorrect floor response atlas size`);let i=new Uint16Array(n.buffer,n.byteOffset,n.length/2),a=new e.Data3DTexture(i,v,y,C);a.name=`Poured concrete · reflected radiance`,a.type=e.HalfFloatType,a.format=e.RGBAFormat,a.minFilter=a.magFilter=e.LinearFilter,a.needsUpdate=!0,r?.(a);let o=new Set;t.traverse(({material:e})=>{e?.userData?.printContact===`floor`&&o.add(e)});let s=[...o].map(t=>O(e,t,a));return()=>{s.forEach(e=>e?.()),a.dispose()}}var A=a.annex.rinse,j={rinse:{name:`rinse-visibility-r8.bin`,key:`rinseContact`,radius:.59,receivers:[{tag:`floor`,axis:`x`,fixed:`y`,plane:0,start:A.minX,end:A.maxX,height:1200},{tag:`side`,axis:`y`,fixed:`x`,plane:A.minX,start:0,end:2.024,height:270}].map(e=>({...e,width:1280,near:A.minZ,far:A.maxZ}))},hall:{name:`hall-static-r8.bin`,key:`printContact`,radius:1,receivers:[{tag:`floor`,axis:`x`,fixed:`y`,plane:0,start:-8,end:8,height:1600,near:-6,far:8,width:1400}]}},M={name:`rinse-portal-r8.bin`,width:96,rows:{floor:64,side:24}};function N(e,{width:t,height:n,tag:r},i){if(!i)return{data:e,width:t};let a=t+32,o=a+M.width,s=new Uint8Array(o*n);for(let c=0;c<n;c++){let n=t*c,l=o*c,u=Math.min(M.rows[r]-1,c)*M.width;s.set(e.subarray(n,n+t),l),s.fill(e[n+t-1],l+t,l+t+16),s.fill(i[u],l+t+16,l+a),s.set(i.subarray(u,u+M.width),l+a)}return{data:s,width:o,scale:[t/o,M.width/o,M.rows[r]/n,a/o]}}function P(e){if(e.REVISION!==`188`)return null;let t=e.ShaderChunk?.lights_fragment_maps,n=`irradiance += getIBLIrradiance( geometryNormal );`;return!t||t.indexOf(n)<0||t.indexOf(n)!==t.lastIndexOf(n)?null:t.replace(n,`
    #if NUM_LIGHT_PROBE_GRIDS > 0 && defined( STANDARD ) && defined( USE_ENVMAP ) && defined( RE_IndirectDiffuse )
      vec2 uvSupport = clamp(vVisibility,0.,1.)*localScale.yz + vec2(localScale.w,0.);
      float support = texture2D(localVisibility,uvSupport).r;
      irradiance += getIBLIrradiance( geometryNormal ) * support;
    #else
      ${n}
    #endif`)}function F(e,t,n,r,i,a){let o=t.onBeforeCompile,s=t.customProgramCacheKey,c=s.call(t)+`:local-visibility-`+r.axis+(i?`:portal-r187`:``),l=new e.Vector4(r.near,r.start,1/(r.far-r.near),1/(r.end-r.start));return t.customProgramCacheKey=()=>c,t.onBeforeCompile=function(t,s){o.call(this,t,s),t.uniforms.localVisibility=new e.Uniform(n),t.uniforms.localChart=new e.Uniform(l),t.vertexShader=`varying vec2 vVisibility; uniform vec4 localChart;
`+t.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
      vVisibility = ((modelMatrix * vec4(position, 1.)).z${r.axis} - localChart.xy) * localChart.zw;`),i&&(t.uniforms.localScale=new e.Uniform(i),t.fragmentShader=`uniform vec4 localScale;
`+t.fragmentShader.replace(`#include <lights_fragment_maps>`,a));let c=i?`vec2(clamp(vVisibility.x,0.,1.)*localScale.x, vVisibility.y)`:`vVisibility`;t.fragmentShader=`varying vec2 vVisibility; uniform sampler2D localVisibility;
`+t.fragmentShader.replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
      reflectedLight.indirectDiffuse *= texture2D(localVisibility, ${c}).r;`)},t.needsUpdate=!0,()=>{t.onBeforeCompile=o,t.customProgramCacheKey=s,t.needsUpdate=!0}}function I(e,t,{key:n,name:r,receivers:i},a,o,s){if(a.length!==i.reduce((e,t)=>e+t.width*t.height,0))throw Error(r+` does not match its receivers.`);let c=[],l=0,u=0;for(let d of i){let{width:i,height:f,tag:p}=d,m=l+i*f,h=N(a.subarray(l,m),d,o?.subarray(u));o&&(u+=M.rows[p]*M.width);let g=new e.DataTexture(h.data,h.width,f,e.RedFormat);l=m,g.name=r+` · `+p,g.generateMipmaps=!0,g.minFilter=e.LinearMipmapLinearFilter,g.magFilter=e.LinearFilter,g.anisotropy=4,g.needsUpdate=!0;for(let r of t)r.userData[n]===p&&c.push(F(e,r,g,d,h.scale,s));c.push(()=>g.dispose())}return()=>c.forEach(e=>e())}async function L(e,t){let n=`./assets/lighting/`+e,r=await fetch(n,{signal:t});if(!r.ok)throw Error(e+`: HTTP `+r.status);let i=g(r).pipeThrough(new DecompressionStream(`deflate`));return new Uint8Array(await new Response(i).arrayBuffer())}async function R(e,t,n,r){let i=new Set;if(t.traverse(({material:e})=>{e?.userData?.[r.key]&&i.add(e)}),!i.size)return;let a=r===j.rinse&&P(e),o=a?L(M.name,n).then(e=>{let t=r.receivers.reduce((e,t)=>e+M.rows[t.tag]*M.width,0);if(e.length!==t)throw Error(`Portal mask does not match its receivers.`);return e}).catch(e=>{n.aborted||console.warn(`Using unmasked environment diffuse for the wash room.`,e)}):null,[s,c]=await Promise.all([L(r.name,n),o]);if(!n.aborted)return I(e,i,r,s,c,a)}async function z(e,t,n,r){if(!globalThis.DecompressionStream)return;let i=e.REVISION===`188`&&L(_.name,n).catch(e=>{n.aborted||console.warn(`Using general probes on concrete:`,e)}),a=await Promise.all(Object.values(j).map(r=>R(e,t,n,r).catch(e=>{n.aborted||console.warn(`Using scan occlusion only for `+r.name,e)}))),o=await i;if(o&&!n.aborted)try{a.unshift(k(e,t,o,r))}catch(e){console.warn(`Using the room reflection on concrete:`,e)}return()=>a.forEach(e=>e?.())}var B=new e(-1,1,1,-1,0,1),V=new class extends t{constructor(){super(),this.setAttribute(`position`,new r([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new r([0,2,0,0,2,0],2))}},H=class{constructor(e){this._mesh=new n(V,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,B)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},U=.076;function W(e,t,n=!1){let r=new e.WebGLRenderTarget(1,1),i=t?.isWebGPURenderer||t?.extensions?.has?.(`EXT_color_buffer_float`)?e.HalfFloatType:e.UnsignedByteType,a=[0,1].map(()=>new e.WebGLRenderTarget(1,1,{depthBuffer:!1,type:i})),o=new e.Vector2,s=new e.Vector2,c=new e.Vector2,l=new e.Uniform(0),u=new e.Uniform(1),d=new e.Uniform(1),f=`varying vec2 ndc;
    void main(){ndc=position.xy;gl_Position=vec4(ndc,0.,1.);}`,p=new e.ShaderMaterial({depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:f,uniforms:{incoming:{value:r.texture},history:{value:null},memory:{value:new e.Vector2}},fragmentShader:`
      uniform sampler2D incoming,history;
      uniform vec2 memory;
      varying vec2 ndc;
      void main(){
        vec2 uv=ndc*.5+.5;
        vec2 sampleIR=texture2D(incoming,uv).rg;
        float old=texture2D(history,uv).r;
        float retain=mix(memory.x,memory.y,smoothstep(.0,.32,old-sampleIR.r));
        float level=mix(sampleIR.r,old,retain);
        if(abs(level-sampleIR.r)<.009)level=sampleIR.r;
        gl_FragColor=vec4(level,sampleIR.g,0.,1.);
      }`}),m=new H(p),h=new e.ShaderMaterial({depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:n,uniforms:{frame:{value:null},pixel:{value:s},axis:{value:c},tick:l,visibleMix:d},vertexShader:f,fragmentShader:`
      uniform sampler2D frame;
      uniform vec2 pixel,axis;
      uniform float tick,visibleMix;
      varying vec2 ndc;
      float hash(vec2 p){
        vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z)-.5;
      }
      vec3 palette(float t){
        vec3 c=mix(vec3(.0007,.001,.003),vec3(.004,.009,.042),smoothstep(6.,14.,t));
        c=mix(c,vec3(.056,.012,.117),smoothstep(13.,20.,t));
        c=mix(c,vec3(.51,.019,.091),smoothstep(18.5,26.,t));
        c=mix(c,vec3(.99,.32,.018),smoothstep(24.,33.,t));
        return mix(c,vec3(1.,.96,.71),smoothstep(31.,45.,t));
      }
      void main(){
        vec2 a=ndc*axis;
        float r2=dot(a,a);
        vec2 uv=.5+.5*ndc*(1.-${U}*(1.-r2));
        vec2 sample0=texture2D(frame,uv).rg;
        float t=64.*sample0.x;
        vec2 d=pixel*(1.05+1.5*r2*r2);
        vec2 across=vec2(d.x,0.),up=vec2(0.,d.y);
        float blur=16.*(texture2D(frame,uv+across).r+texture2D(frame,uv-across).r+
                        texture2D(frame,uv+up).r+texture2D(frame,uv-up).r);
        t=mix(t,blur,.52+.28*r2);
        // A broader point-spread tail on hot edges, not a bloom of the palette.
        vec2 b=pixel*3.5;
        float halo=16.*(texture2D(frame,uv+b).r+texture2D(frame,uv-b).r+
                        texture2D(frame,uv+vec2(b.x,-b.y)).r+texture2D(frame,uv+vec2(-b.x,b.y)).r);
        t=mix(t,halo,.085+.13*r2+.22*smoothstep(36.,55.,t));
        t+=.22*max(0.,halo-max(t,21.));
        vec2 cell=floor(uv/pixel);
        float fixedPattern=.46*hash(cell)+.15*hash(vec2(cell.x,17.));
        float read=hash(cell+vec2(tick,13.*tick))+.33*hash(gl_FragCoord.xy+tick);
        t+=fixedPattern+read*(.43+.34*sample0.y);
        vec3 color=palette(t);
        float rim=smoothstep(.18,1.,r2);
        color*=1.-.64*rim;
        gl_FragColor=vec4(color,visibleMix);
        #include <colorspace_fragment>
      }`}),g=new H(h),_=-1;return{pitch:u,prepare(e,n){let i=t.getRenderTarget(),a=t.getActiveCubeFace(),o=t.getActiveMipmapLevel(),s=[],c={render(e,n){s.push(t.compileAsync(e,n))}};try{t.setRenderTarget(r),s.push(t.compileAsync(e,n)),m.render(c)}finally{t.setRenderTarget(i,a,o)}return g.render(c),Promise.all(s)},reset(){_=-1},pickUV(e,t){let n=1-U*(1-(e*c.x)**2-(t*c.y)**2);return[e*n,t*n]},render(e,n,i,f,v=1){t.getDrawingBufferSize(o),c.copy(o).normalize();let{x:y,y:b}=o;(r.width!==y||r.height!==b)&&(_=-1),r.setSize(y,b),u.value=Math.max(1,y/1080,b/640),s.set(1/y,1/b).multiplyScalar(u.value),i>0&&!f&&(l.value=(l.value+1)%4096);let x=+(_===0),S=a[x];S.setSize(y,b);let C=t.getRenderTarget();try{t.setRenderTarget(r),t.render(e,n);let o=p.uniforms,s=_>=0&&!f&&i>0;o.history.value=s?a[_].texture:r.texture,o.memory.value.set(s?Math.exp(-i/.033):0,s?Math.exp(-i/.058):0),t.setRenderTarget(S),m.render(t),h.uniforms.frame.value=S.texture,_=x}finally{t.setRenderTarget(C)}d.value=v;let w=v<1,T=t.autoClear;w&&(t.autoClear=!1);try{g.render(t)}finally{t.autoClear=T}},dispose(){g.dispose(),h.dispose(),m.dispose(),p.dispose(),r.dispose();for(let e of a)e.dispose()}}}var G=12;function K(e){let t=[],n=[],r=[];for(let t=0;t<G;t++)n.push(new e.Vector4),r.push(new e.Vector4);let a=new e.Uniform(0),o=new e.Raycaster,s=new e.Matrix4,c=new e.Matrix4,l=new e.Vector3,u=new e.Matrix3,d=1.35,f=0,p,m=0;function h({object:e,instanceId:t}){return t==null?s.copy(e.matrixWorld):(e.getMatrixAt(t,s),s.premultiply(e.matrixWorld))}function g(e,n){let{object:r,instanceId:i,point:a}=e;h(e);let o=e.face.normal.clone();e.normal&&o.dot(e.normal)<0&&o.negate();for(let e of t)if(e.object===r&&e.instanceId===i&&e.normal.dot(o)>.92&&e.point.distanceToSquared(a)<(.65*n)**2)return e;if(t.length===G){let e=t.reduce((e,t)=>e.rise<t.rise?e:t);t.splice(t.indexOf(e),1)}let l={object:r,instanceId:i,normal:o,point:a.clone(),radius:n,rise:0,local:a.clone().applyMatrix4(c.copy(s).invert()),water:e.kind===`water`};return t.push(l),l}function _(t,n){let r=t.inspection.light;r.getWorldPosition(o.ray.origin),o.ray.lookAt(r.target.getWorldPosition(l)),o.near=r.shadow.camera.near,o.far=d;let a=i(t.scene,o);a&&(p=g(a,.042+.066*a.distance),l.copy(p.normal).applyNormalMatrix(u.getNormalMatrix(s)),m=n*Math.abs(l.dot(o.ray.direction))*(1-e.MathUtils.smoothstep(a.distance,.16,d)))}return{uniforms:{heatCount:a,heatPrint:new e.Uniform(n),heatFace:new e.Uniform(r)},impulse(e,t){if(!e)return;let n=g(e,.052),r=n.water?7:t===`metal`?42:34;n.rise+=r*(1-n.rise/55)},update(i,o,c,d){!c||!o.inspection?.light?(f=0,p=null):i>0&&(f-=i)<=0&&(f=.125+f%.125,p=null,_(o,c));let g=0;for(let a=t.length-1;a>=0;a--){let c=t[a],f=c.point.copy(c.local).applyMatrix4(h(c)),_=d?d.open(f.x,f.y,f.z)*d.water.x:0,v=c===p?m:0,y=c.water?2.4:.16+.52*_,b=y+.66*v;if(c.rise=Math.max(c.rise*Math.exp(-y*i),e.MathUtils.damp(c.rise,v*9.5/b,b,i)),c!==p&&c.rise<.04){t.splice(a,1);continue}let x=c.object;for(;x?.visible&&x!==o.scene;)x=x.parent;x===o.scene&&(l.copy(c.normal).applyNormalMatrix(u.getNormalMatrix(s)),n[g].set(f.x,f.y,f.z,c.rise),r[g++].set(l.x,l.y,l.z,c.radius))}a.value=g}}}var q=`
  uniform int heatCount;
  uniform vec4 heatPrint[${G}],heatFace[${G}];
  float heatTransfer(vec3 p,vec3 n){
    float rise=0.;
    for(int i=0;i<heatCount;i++){
      vec4 site=heatPrint[i],axis=heatFace[i];
      vec3 d=p-site.xyz;
      float r2=dot(d,d)/(axis.w*axis.w);
      // Broaden the return along the face, not through a thin partition.
      float depth=dot(d,axis.xyz);
      if(r2>14.||abs(depth)>.026||dot(n,axis.xyz)<.15)continue;
      float relief=1.-smoothstep(.004,.026,abs(depth));
      rise+=site.w*relief*(.76*exp2(-1.8*r2)+.24*exp2(-.39*r2));
    }
    return min(55.,rise);
  }
`;function J(e){let t=K(e),n=new e.Vector4(0,0,0,0),r=new e.Vector4(0,0,0,0),i=new e.Vector3,a,o,s=0,c=0;function l(e,t){if(!t)return!1;for(let e=t===o?t.parent:t;e;e=e.parent)if(!e.visible)return!1;return t.getWorldPosition(i),e.set(i.x,i.y,i.z,0),!0}return{lamp:n,tool:r,uniforms:t.uniforms,impulse(e,n){c+=23*(1-c/53),t.impulse(e,n)},update(i,u,d,f,p){let m=Math.min(1,d/.95);if(t.update(i,u,m,f),!d&&!s&&!c)return;(d||s)&&(a??=u.scene.getObjectByName(`Visitor · inspection lamp`)),c&&(o??=(u.carried?.model??u.scene).getObjectByName(`Raised edge · glint`));let h=l(n,a),g=l(r,o),_=e=>!p&&f?f.open(e.x,e.y,e.z)*f.water.x:0,v=h?_(n):0;s=e.MathUtils.damp(s,m*29/(1+.6*v),m?.32:.12+.38*v,i),c*=Math.exp(-i*(.14+(g?.4*_(r):0))),!d&&s<.005&&(s=0),c<.005&&(c=0),n.w=h?s:0,r.w=g?c:0}}}function Y(e){let t=e.name.toLowerCase(),n=e.userData;return Number.isFinite(n.thermalBase)?n.thermalBase:n.imprint===`water`||e.ior===1.333||/^water ·|water film|flood water/.test(t)?8:n.rainPaving||/wet |wetted|rain-|rain glass|asphalt/.test(t)?11:e.transmission>0||/glass|silver backing|glazing|mirror/.test(t)?13:/^(skin|cheek|lips|eye)$/.test(t)?33:/^(cloth|hide|hair)$/.test(t)?26:/inked platen|rubber blanket/.test(t)?18:/brick|plaster|lime render|stone|cement|mortar|concrete|weathered lime beds/.test(t)?15.8:n.printPigment||/paper|print \/ stock|linen|cotton|canvas/.test(t)?17.1:/timber|wood|oiled ash|rubber|leather/.test(t)?17.4:16.6-2.1*(e.metalness??0)+1.4*((e.roughness??.5)-.5)}var X=[...c,{name:`Studio · test card`,power:.066},{name:`Broadcast · pink spill`,power:o.radiance*o.projectedArea}],[Z,ee]=a.annex.rinseBasin,Q=Math.fround(.001);function te(e,t,n,r){let i=0;for(let a=0;a<e.length;a++)Math.fround(e[a].w)<Q&&Math.fround(t[a].x)<Q||(n[i]=e[a],r[i++]=t[a]);return i}function ne(e,t,n,r,i){let a=new Map,o=[],c=[],l;t.traverse(e=>{e.isSpotLight&&a.set(e.name,e);for(let t of e.userData.thermalSites??[])o.push({node:e,...t});for(let t of e.userData.thermalLines??[])c.push({node:e,...t});e.material?.userData?.radiatorRadiance&&(l={node:e,...e.material.userData.radiatorRadiance})});let p=Array.from({length:X.length+o.length},()=>new e.Vector4(0,0,0,0)),m=p.map(()=>new e.Vector2),h=p.slice(),g=m.slice(),_=new e.Uniform(0),v=Array.from({length:24},()=>new e.Vector4(0,0,0,0)),y=Array.from({length:24},()=>new e.Vector4(0,0,0,0)),b=Array.from({length:24},()=>new e.Vector4(0,0,0,1)),x=new e.Uniform(0),S=new e.Vector3,C=new e.Vector3,w=new e.Vector3,T=new e.Vector3,E=new e.Quaternion,D=new Uint8Array(32**3),O=u(751);for(let e=0;e<D.length;e++)D[e]=O()*256;let k=new e.Data3DTexture(D,32,32,32);k.format=e.RedFormat,k.minFilter=k.magFilter=e.LinearFilter,k.wrapS=k.wrapT=k.wrapR=e.RepeatWrapping,k.needsUpdate=!0;let A=new e.Uniform(0),{u:j,v:M}=s,N=i?.userData.rainHeight,P=new e.DataTexture(N??new Float32Array(1),N?j.count:1,N?M.count:1,e.RedFormat,e.FloatType);P.needsUpdate=!0;let F=new e.Vector2,I=new e.Vector4,L=new e.Vector4,R=new e.Vector4,z=new e.Vector4;return{rain:r,siteCount:p.length,lineCount:24,uniforms:{...n.uniforms,heatSites:new e.Uniform(h),heatCores:new e.Uniform(g),heatSiteCount:_,heatLineA:new e.Uniform(v),heatLineB:new e.Uniform(y),heatLineWall:new e.Uniform(b),heatLineCount:x,hotLamp:new e.Uniform(n.lamp),hotTool:new e.Uniform(n.tool),thermalRoof:new e.Uniform(P),weatherIR:new e.Uniform(F),materialGrain:new e.Uniform(k),motor:A,radiatorSpan:new e.Uniform(I),radiatorReach:new e.Uniform(L),radiatorContactX:new e.Uniform(R),radiatorContactY:new e.Uniform(z)},update(n){r&&N&&F.set(r.water.x,r.clock.value);for(let[t,r]of X.entries()){let i=a.get(r.name);if(!i)continue;let o=p[t],s=m[t];i.getWorldPosition(S);let c=!r.position||S.distanceToSquared(T.fromArray(r.position))<1e-4;c&&r.name===`wash`&&S.fromArray(f),c&&r.name===`monitor`&&S.fromArray(d);let l=Math.abs(o.x-S.x)+Math.abs(o.y-S.y)+Math.abs(o.z-S.z)>.1,u=(t,r,i)=>n===void 0||l?r:e.MathUtils.damp(t,r,i,n),h=i.visible?i.intensity:0,g=(c?Math.min(1,h/(r.activePower??r.power)):Number(h>0))*(c?Math.min(18,5+5*Math.sqrt(r.power)):12);o.set(S.x,S.y,S.z,u(o.w,g,.23)),s.set(u(s.x,g,.89),c&&(r.name===`tubes`||r.name===`strip`)?.66:0),r.name===`strip`&&(A.value=u(A.value,c?e.MathUtils.smoothstep(h,r.power,r.activePower):0,.45))}let i=X.length;for(let{node:e,offset:n,heat:r,span:a=0}of o){let o=e;for(;o?.visible&&o!==t;)o=o.parent;o===t?(e.getWorldQuaternion(E),S.fromArray(n).applyQuaternion(E).add(e.getWorldPosition(T)),p[i].set(S.x,S.y,S.z,r.y),m[i].set(r.x,a),i++):(p[i].w=m[i].x=0,i++)}_.value=te(p,m,h,g);let s=0;for(let e of c){if(s>=24)break;let n=e.node;for(;n?.visible&&n!==t;)n=n.parent;if(n!==t)continue;let r=typeof e.rise==`function`?e.rise():e.rise,i=Array.isArray(r)?r[0]:r?.x??0,a=Array.isArray(r)?r[1]:r?.y??i;if(Math.abs(i)<.02&&Math.abs(a)<.02)continue;S.fromArray(e.a).applyMatrix4(e.node.matrixWorld),C.fromArray(e.b).applyMatrix4(e.node.matrixWorld),v[s].set(S.x,S.y,S.z,i),y[s].set(C.x,C.y,C.z,a);let o=Math.max(.08,e.reach??.48);e.wall?(w.fromArray(e.wall).transformDirection(e.node.matrixWorld),w.multiplyScalar(1/Math.max(.04,e.wallGap??.16)),b[s].set(w.x,w.y,w.z,o)):b[s].set(0,0,0,o),s++}x.value=s;let u=l?.node;for(;u?.visible&&u!==t;)u=u.parent;u===t?(S.fromArray(l.centre).applyMatrix4(l.node.matrixWorld),I.set(S.x,S.y,S.z,l.half),L.set(l.wallGap,l.below,...l.rise),R.fromArray(l.contactX),z.fromArray(l.contactY)):I.w=0},dispose(){k.dispose(),P.dispose()}}}var $=`
  varying vec3 probeNormal, probePosition, restIR;
  #ifdef CONTACT_HEAT
    varying float bodyContactIR;
  #endif
`,re=`
  uniform int heatSiteCount;
  uniform vec4 heatSites[THERMAL_SITES];
  uniform vec2 heatCores[THERMAL_SITES];
  uniform int heatLineCount;
  uniform vec4 heatLineA[THERMAL_LINES];
  uniform vec4 heatLineB[THERMAL_LINES];
  uniform vec4 heatLineWall[THERMAL_LINES];
  uniform float emitterIR;
  uniform highp sampler3D materialGrain;
  uniform float motor;
  uniform vec3 finishIR;
  uniform vec4 hotLamp,hotTool;
  uniform int wornIR;
  uniform float thermalPitch,wearClock;
  uniform vec3 wetCloth,soakedCloth;
  uniform vec2 weatherIR;
  uniform vec4 outletIR;
  uniform vec4 radiatorSpan, radiatorReach;
  uniform vec4 radiatorContactX, radiatorContactY;
  uniform highp sampler2D thermalRoof;
  ${l}
  ${q}
  float inlet(ivec2 cell,float y){
    return 1.-smoothstep(y+.012,y+.093,texelFetch(thermalRoof,cell,0).r);
  }
  float cooling(vec3 p,vec3 n){
    if(weatherIR.x<=0.||n.y<-.22)return 0.;
    vec2 q=rainPixel(p+n*.055)-.5;
    if(any(lessThan(q,vec2(0.)))||any(greaterThanEqual(q,vec2(255.,383.))))return 0.;
    ivec2 c=ivec2(q);
    vec2 f=fract(q);
    float a=mix(inlet(c,p.y),inlet(c+ivec2(1,0),p.y),f.x);
    float b=mix(inlet(c+ivec2(0,1),p.y),inlet(c+ivec2(1,1),p.y),f.x);
    float direct=mix(a,b,f.y)*smoothstep(-.22,.015,n.y)*(.29+.71*max(0.,n.y));
    float wet=weatherIR.x*max(direct,outletWet(p,outletIR));
    if(wet<=0.)return 0.;
    // Each chilled footprint fades in place. The film clock wraps at
    // 64; eight cycles span that period, without dragging the terrain.
    vec3 drops=p*1.25;
    float seed=texture(materialGrain,(floor(drops*32.)+.5)/32.+.5).r;
    float pulse=fract(seed+weatherIR.y*.125);
    float chill=smoothstep(0.,.065,pulse)*(1.-smoothstep(.065,.72,pulse));
    return wet*(.46+(.09+.21*chill)*smoothstep(.54,.88,texture(materialGrain,drops).r));
  }
  // Smooth the lattice in bind space. Cold pools stay on the same fold
  // as the arm turns, with narrower runoff along its length.
  float dampPattern(vec3 cell){
    vec3 f=fract(cell);
    vec3 uv=(floor(cell)+f*f*(3.-2.*f)+.5)/32.;
    return textureLod(materialGrain,uv,0.).r;
  }
  float wornCooling(vec3 share){
    float footprint=thermalPitch*max(length(dFdx(restIR)),length(dFdy(restIR)));
    float film=dot(wetCloth,share),soak=dot(soakedCloth,share);
    if(wornIR==2)film*=1.-smoothstep(1.435,1.49,restIR.y);
    if(film+soak<=0.)return 0.;
    float pool=dampPattern(restIR*vec3(36.,27.,36.));
    float run=dampPattern(restIR*vec3(88.,16.,88.)+vec3(.6*pool,0.,.4*pool));
    // Lose the thin runs before the broad patches, retaining mean cooling.
    float broad=(smoothstep(.24,.76,pool)-.5)*(1.-smoothstep(.007,.028,footprint));
    float thin=(smoothstep(.29,.71,run)-.5)*(1.-smoothstep(.003,.012,footprint));
    float feed=.8+.2*sin(6.2831853*(wearClock*.125+pool));
    return film*(4.2+3.8*broad+3.4*thin*feed)+soak*(1.93+1.8*broad);
  }
  float contactHeat(vec3 p,vec3 radius) {
    vec3 d=p/radius;
    return exp2(-dot(d,d));
  }
  float fixtureHeat(vec3 world,vec3 normal) {
    float total=0.;
    for(int i=0;i<THERMAL_SITES;i++){
      if(i>=heatSiteCount)break;
      vec4 site=heatSites[i];
      vec3 p=world-site.xyz;
      if(dot(p,p)>12.25)continue;
      vec2 core=heatCores[i];
      p.x-=clamp(p.x,-core.y,core.y);
      float r2=dot(p,p);
      float exposure=clamp(dot(normal,-p)*inversesqrt(r2+.005),0.,1.);
      // A tight conducting socket, a broader radiative shoulder and a
      // plume catching the ceiling above rather than the floor below.
      float radiant=exp2(-1.2*r2)*(.19+.37*exposure);
      p.y*=p.y>0. ? .47 : 1.6;
      total+=core.x*.78*exp2(-21.*r2)+site.w*(radiant+.31*exp2(-3.7*dot(p,p)));
    }
    return total;
  }
  float radiatorHeat(vec3 world,vec3 normal) {
    if(radiatorSpan.w<=0.)return 0.;
    vec3 p=world-radiatorSpan.xyz;
    // This radiator faces the landing: stop at the room side of the real
    // masonry and floor. No heat projected onto the other side of the slab.
    if(p.z>radiatorReach.x+.005||p.z<-.67||p.y< -radiatorReach.y-.008||p.y>.94)return 0.;
    float u=clamp(p.x/radiatorSpan.w,-1.,1.);
    float end=p.x-u*radiatorSpan.w;
    if(abs(end)>.57)return 0.;
    vec3 toSource=vec3(-end,clamp(p.y,-.19,.19)-p.y,-p.z);
    vec3 d=toSource*vec3(1.17,1.08,1.16);
    float exposure=clamp(dot(normal,toSource)*inversesqrt(dot(toSource,toSource)+.0025),0.,1.);
    float radiation=(1.-smoothstep(.075,.64,length(d)))*exposure;
    // Slower warmer strip above the casting, carried by convection along
    // the backing, not painted onto unrelated faces at the same altitude.
    float wall=smoothstep(.045,.10,p.z)*smoothstep(.24,.87,-normal.z);
    float plume=wall*(1.-smoothstep(.04,.38,abs(end)))*
      smoothstep(-.07,.13,p.y)*(1.-smoothstep(.27,.91,p.y));
    return mix(radiatorReach.z,radiatorReach.w,(u+1.)*.5)*(.78*radiation+.49*plume);
  }
  float lineHeat(vec3 world,vec3 normal) {
    float total=0.;
    for(int i=0;i<THERMAL_LINES;i++){
      if(i>=heatLineCount)break;
      vec4 la=heatLineA[i],lb=heatLineB[i],lw=heatLineWall[i];
      float reach=lw.w;
      vec3 lo=min(la.xyz,lb.xyz)-vec3(reach*1.45);
      vec3 hi=max(la.xyz,lb.xyz)+vec3(reach*1.45);
      if(any(lessThan(world,lo))||any(greaterThan(world,hi)))continue;
      vec3 ba=lb.xyz-la.xyz;
      float h=clamp(dot(world-la.xyz,ba)/max(1e-5,dot(ba,ba)),0.,1.);
      vec3 d=world-(la.xyz+ba*h);
      float rise=mix(la.w,lb.w,h);
      float wallLen=length(lw.xyz);
      if(wallLen>.001){
        vec3 wallN=lw.xyz/wallLen;
        float wallGap=1./wallLen;
        float behind=-dot(d,wallN);
        if(behind>wallGap+.015||behind<-reach*1.25)continue;
        float r2=dot(d,d);
        float dist=sqrt(r2);
        float exposure=clamp(dot(normal,-d)*inversesqrt(r2+.0025),0.,1.);
        float radiation=(1.-smoothstep(.035,reach,dist))*(.18+.82*exposure);
        vec3 tang=vec3(d.x,0.,d.z)+wallN*behind;
        float lateral=length(tang);
        float wallFace=smoothstep(wallGap*.22,wallGap,behind)*smoothstep(.22,.85,dot(normal,wallN));
        float flow=rise>=0.?d.y:-d.y;
        float plume=wallFace*(1.-smoothstep(.03,min(.38,reach*.75),lateral))*
          smoothstep(-.09,.06,flow)*(1.-smoothstep(.18,reach*1.42,flow));
        total+=rise*(.76*radiation+.52*plume);
      }else{
        float r2=dot(d,d);
        float dist=sqrt(r2);
        if(dist>reach*1.2)continue;
        float exposure=clamp(dot(normal,-d)*inversesqrt(r2+.0025),0.,1.);
        total+=rise*(1.-smoothstep(.03,reach,dist))*(.26+.74*exposure);
      }
    }
    return total;
  }
  float radiatorContact(vec3 world,float metal) {
    if(radiatorSpan.w<=0.||metal<.37)return 0.;
    vec3 p=world-radiatorSpan.xyz;
    if(p.z<-.047||p.z>.096||p.x<radiatorContactX.x-.04||p.x>radiatorContactX.w+.06)return 0.;
    // Opposed clamps touch the two header shoulders. The bracket heel is
    // cooler as it approaches the masonry; the wall itself never receives
    // this conductive term, only the diffuse radiator field.
    float heel=1.-smoothstep(.015,.096,p.z);
    float nearCradle=min(abs(p.x-radiatorContactX.x),abs(p.x-radiatorContactX.y));
    float cradleHeight=min(abs(p.y-radiatorContactY.x),abs(p.y-radiatorContactY.y));
    float bracket=(1.-smoothstep(.021,.052,nearCradle))*(1.-smoothstep(.039,.071,cradleHeight));
    float feed=mix(14.,21.,smoothstep(radiatorContactX.x,radiatorContactX.y,p.x));
    float tieHeight=min(abs(p.y-radiatorContactY.z),abs(p.y-radiatorContactY.w));
    float returnCollar=1.-smoothstep(.035,.061,abs(p.x-radiatorContactX.z));
    float supplyCollar=1.-smoothstep(.035,.061,abs(p.x-radiatorContactX.w));
    float pipeTie=(1.-smoothstep(.020,.051,tieHeight))*max(13.*returnCollar,23.*supplyCollar);
    return heel*max(feed*bracket,pipeTie);
  }
  vec3 thermalReadout(vec3 finish,float cavity) {
    float range=max(.001,length(probePosition));
    vec3 world=cameraPosition+probePosition*mat3(viewMatrix);
    vec3 face=cross(dFdx(probePosition),dFdy(probePosition));
    vec3 n=dot(probeNormal,probeNormal)>.0001?probeNormal:face;
    n*=inversesqrt(max(dot(n,n),1e-24));
    if(dot(n,probePosition)>0.)n=-n;
    float facing=clamp(dot(n,-probePosition/range),0.,1.);
    n=n*mat3(viewMatrix);
    float metal=finishIR.y;
    // Thermal mottling is anchored in metres. Use relief and albedo only
    // for small variations in the finish, not as a light source.
    vec3 surfacePos=wornIR!=0?restIR:world;
    float mottling=texture(materialGrain,surfacePos*.031).r-.5;
    float fleck=texture(materialGrain,surfacePos*.29).r-.5;
    float tooth=dot(finish,vec3(.333333))-.5;
    float grain=2.9*mottling+1.24*fleck+1.35*tooth-2.1*cavity;
    float air=mix(-1.6,1.9,smoothstep(-.4,3.65,world.y));
    air-=3.7*contactHeat(world-vec3(${Z},${m.y},${ee}),vec3(1.25,1.,2.35));
    air-=2.9*contactHeat(world-vec3(${h.base.join(`,`)}),vec3(.78,.68,.78));
    air-=3.1*contactHeat(world-vec3(8.,1.8,1.),vec3(1.85,3.6,8.));
    vec3 bed=world-vec3(${p.origin.join(`,`)});
    float drive=contactHeat(bed-vec3(1.278,1.14,-.095),vec3(.39,.36,.36));
    float rollers=contactHeat(bed-vec3(0.,1.26,-.09),vec3(1.18,.58,.64));
    float warm=fixtureHeat(world,n)+(3.+10.*motor)*rollers+(5.+14.*motor)*drive;
    if(finishIR.z<0.){
      float pulse=17.+(-finishIR.z)*(4.+46.*smoothstep(0.,1.4,finish.r));
      return vec3(min(1.,pulse/64.),range/(range+5.),0.);
    }
    float t=finishIR.x+grain+finishIR.z*(air+warm*(1.-.24*metal));
    #ifdef CONTACT_HEAT
      t+=bodyContactIR;
    #endif
    if(wornIR!=0){
      float side=smoothstep(-.185,.185,restIR.x);
      float crown=smoothstep(1.43,1.59,restIR.y);
      vec3 share=vec3(vec2(1.-side,side)*(1.-crown),crown);
      t-=wornCooling(share);
    }else if(finishIR.z>.2){
      t-=max(0.,t-7.)*cooling(world,n);
      t+=heatTransfer(world,n);
      // Castings already have their own calibrated temperatures. The
      // settled field warms dry passive receivers; water remains cold.
      if(finishIR.z>.5){
        t+=radiatorHeat(world,n)+lineHeat(world,n);
        #ifndef CONDUCTIVE_NETWORK
          t+=radiatorContact(world,metal);
        #endif
      }
    }
    vec3 a=world-hotLamp.xyz,b=world-hotTool.xyz;
    t+=finishIR.z*(hotLamp.w*exp2(-190.*dot(a,a))+hotTool.w*exp2(-99.*dot(b,b)));
    t-=(1.-facing)*(1.6+4.1*metal);
    // A batch can include both extinguished signals and active optics.
    // Only actual diffuser materials encode their power in vertex colour.
    float outputIR=max(finish.r,max(finish.g,finish.b));
    t+=emitterIR*outputIR/(.85+outputIR);
    t=mix(8.,t,exp(-(emitterIR>0.?.006:.013)*range));
    return vec3(clamp(t/64.,0.,1.),range/(range+5.),0.);
  }
`;function ie(e,t,n,r,i){let a=Y(t),o=t.userData.rainLeak,s=t.userData.thermalPulse,c=t.isMeshBasicMaterial&&(t.userData.thermalEmitter||/Signal lenses|occupied bays|diffuser|slit lamps|direction opals|pressure capillaries|exposure lamps|furnace slits|typefoundry lamps|rotating oil glasses|car opal|night staff|relief markers|Mill window light|Windows after hours|gallery edge|sluice level|sluice porcelain|figured glass|exposure glass|Rotary · pilot/i.test(t.name)),l=new e.Vector3(a,t.metalness??0,a>24?.17:a<=11?.34:1),u=a===8||s||t.transmission>0||/glass|glazing|mirror/i.test(t.name),d=t.defines?.WORN_FILM,f=n.rain?.worn,p=new e.Vector3,m=(d===2?f?.skin:d===1?f?.film:null)??p,h=new e.MeshBasicMaterial({side:t.side,vertexColors:t.vertexColors,map:t.map??null,alphaMap:t.alphaMap??null,aoMap:t.aoMap??null,alphaTest:Math.max(t.alphaTest,t.userData.thermalCutout??0),polygonOffset:t.polygonOffset,polygonOffsetFactor:t.polygonOffsetFactor,polygonOffsetUnits:t.polygonOffsetUnits,fog:!1,toneMapped:!1});h.defines={THERMAL_SITES:n.siteCount,THERMAL_LINES:n.lineCount},r&&(h.defines.CONTACT_HEAT=1),i&&(h.defines.CONDUCTIVE_NETWORK=1);let g=r===`gradient`||r===`mixed`,_=g?`attribute vec4 contactGradientIR; attribute vec2 contactExtremaIR;
`:r===`packed`?`attribute float contactPackedIR;
`:``,v=g?`clamp(dot(contactGradientIR.xyz,position)+contactGradientIR.w,contactExtremaIR.x,contactExtremaIR.y)`:r===`packed`?`64.*contactPackedIR`:`0.`;(r===`scalar`||r===`mixed`)&&(_+=`attribute float contactRiseIR;
`,v+=`+contactRiseIR`),h.customProgramCacheKey=()=>`thermal-sensor:`+(r||`none`)+`:`+ +!!i,h.onBeforeCompile=e=>{Object.assign(e.uniforms,n.uniforms),e.uniforms.finishIR={value:l},e.uniforms.outletIR={value:o?[...o.leak,o.breach]:[0,0,0,0]},e.uniforms.emitterIR={value:c?/furnace/.test(t.name)?65:34:0},e.uniforms.wornIR={value:d??0},e.uniforms.wearClock=f?.clock??{value:0},e.uniforms.wetCloth={value:m},e.uniforms.soakedCloth={value:d===1&&f?f.soak:p},e.vertexShader=$+_+e.vertexShader.replace(`#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )`,`#if 1`).replace(`#include <project_vertex>`,`#include <project_vertex>
        #ifdef CONTACT_HEAT
          bodyContactIR=${v};
        #endif
        restIR=position;
        probeNormal=transformedNormal;
        probePosition=mvPosition.xyz;`),e.fragmentShader=$+re+e.fragmentShader.replace(`#include <aomap_fragment>`,`
        float cavity=0.;
        #ifdef USE_AOMAP
          cavity=1.-texture2D(aoMap,vAoMapUv).r;
        #endif`).replace(`#include <opaque_fragment>`,`outgoingLight=thermalReadout(diffuseColor.rgb,cavity);
#include <opaque_fragment>`)};let y=t.userData.uvInk||!t.depthWrite&&!u&&!t.alphaTest;return{mat:h,update(n){if(h.visible=t.visible&&!y&&t.opacity>0,c&&h.color.copy(t.color),h.map=t.map??null,s){l.z=-t.opacity;return}let r=Number.isFinite(t.userData.thermalBase)?t.userData.thermalBase:a;l.z=r>24?.17:r<=11?.34:1;let i=r!==8&&t.emissive?Math.max(t.emissive.r,t.emissive.g,t.emissive.b)*t.emissiveIntensity:0,o=r+19*i/(1+i);l.x=n===void 0?o:e.MathUtils.damp(l.x,o,o>l.x?1.4:.49,n)}}}function ae(e,t,n,r,i=J(e),a,o,s=!1,c=null){let l=W(e,r,s),u=ne(e,t,i,a,o);u.uniforms.thermalPitch=l.pitch;let d=new e.Color(7/64,1,0),f=new Map,p=[],m=[],h=0,g=0,_=0;function v(){for(let e of f.values())for(let{mat:t}of e.values())t.dispose();f.clear()}function y(t,n=!1){if(t.thermalVariant)return t.thermalVariant;let r=f.get(n);r||(r=new Map,f.set(n,r));let i=r.get(t);return i||(i=ie(e,t,u,n,c?.replacesConductiveMask),r.set(t,i)),h&&i.frame!==h&&(i.update(i.frame===h-1?g:void 0),i.frame=h),i.mat}function b(e,t=!1){if(!e.material)return;let r=e.layers.test(n.layers);if(!r&&!t)return;if(p.push(e,e.material,e.layers.mask),!r||!e.isMesh||e.isReflector||e.name.startsWith(`Planar reflection ·`)){t?e.material=null:e.layers.mask=0;return}let i=c?.geometry.get(e);i&&(m.push(e,e.geometry),e.geometry=i);let a=i?.attributes,o=a?.contactGradientIR?a.contactRiseIR?`mixed`:`gradient`:a?.contactPackedIR?`packed`:a?.contactRiseIR?`scalar`:!1;e.material=Array.isArray(e.material)?e.material.map(e=>y(e)):y(e.material,o)}function x(e,i,a,o){let s=t.background,c=r.autoClear,u=r.shadowMap.enabled;try{if(e?t.traverse(e=>b(e,!0)):t.traverseVisible(b),t.background=d,r.autoClear=!0,r.shadowMap.enabled=!1,e)return l.prepare(t,n);l.render(t,n,i,a,o)}finally{for(let e=0;e<p.length;e+=3)p[e].material=p[e+1],p[e].layers.mask=p[e+2];p.length=0;for(let e=0;e<m.length;e+=2)m[e].geometry=m[e+1];m.length=0,t.background=s,r.autoClear=c,r.shadowMap.enabled=u}}return{pickUV:l.pickUV,attachContacts(e){c!==e&&(!!c?.replacesConductiveMask!=!!e?.replacesConductiveMask&&v(),c?.dispose(),c=e,c?.update())},prepare(){return r.initTexture?.(u.uniforms.materialGrain.value),r.initTexture?.(u.uniforms.thermalRoof.value),x(!0)},idle(e){h&&(_+=e,l.reset())},render(e=0,t=!1,n=1){g=e+_,_=0,u.update(h?g:void 0),c?.update(h?g:void 0),h++,x(!1,e,t,n)},dispose(){l.dispose(),u.dispose(),v(),c?.dispose()}}}export{M as a,z as i,Y as n,j as o,ae as r,_ as s,J as t};