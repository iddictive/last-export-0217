import{Co as e,Fo as t,G as n,Gs as r,Ls as i,Qr as a,Ws as o,Yi as s,Yr as c,Zr as l,vn as u}from"./three.core-D5Xlt4vV.js";import{t as d}from"./device-budget-Cz0P9SIp.js";import"./layout-CAaLbaKk.js";import{o as f,u as p,v as m}from"./sources-Duveii9q.js";import{n as h}from"./meter-D-MB6jG7.js";var g=`
    ${f}
    ${p}
    float through(highp sampler2DShadow depthMap,mat4 vp,vec3 origin,vec4 shape,vec3 dir,float stop,float extent){
      vec3 d=origin-observer;
      float mid=dot(d,dir);
      float r2=shape.z*shape.z-dot(d,d)+mid*mid;
      if(r2<=0.)return 0.;
      float r=sqrt(r2);
      float first=max(0.,mid-r),last=min(stop,mid+r);
      vec2 hall=cellarMediumSegment(observer,dir,stop);
      if(last<=first)return 0.;
      // Integrate the inverse-square falloff in angle space. Uniform
      // distance bins pulse as they pass an emitter close to the ray;
      // equiangular bins have equal energy. Soften by projected source
      // variance (L^2 / 12 + offset^2 for the two fluorescent tubes).
      float radius=sqrt(max(0.,dot(d,d)-mid*mid)+extent);
      float start=atan(first-mid,radius);
      float stride=(atan(last-mid,radius)-start)/12.;
      float centre=start+.5*stride;
      vec2 rot=vec2(cos(stride),sin(stride));
      vec2 angle=vec2(cos(centre),sin(centre));
      vec4 base=vp*vec4(observer,1.),ray=vp*vec4(dir,0.);
      float mass=0.;
      for(int i=0;i<12;i++){
        float t=mid+radius*angle.y/max(.00001,angle.x);
        vec4 q=base+ray*t;
        if(q.w>0.){
          vec3 proj=q.xyz/q.w;
          vec3 path=dir*t-d;
          float d2=dot(path,path),f=clamp(q.w*inversesqrt(max(d2,.001)),0.,1.);
          if(f>shape.x && proj.z<1. && proj.z>0.){
            float axial=smoothstep(shape.x,shape.y,f);
            float fade=1.-smoothstep(.3,1.,d2/(shape.z*shape.z));
            float reach=d2*shape.w*shape.w;
            float cutoff=max(0.,1.-reach*reach);
            float inside=step(hall.x,t)*step(t,hall.y);
            float legs=max(0.,t-hall.x)+sqrt(d2);
            float air=mix(1.,inside*1.62*commonAirT(legs,.011),earlyVeil);
            mass+=texture(depthMap,proj)*axial*fade*cutoff*cutoff*air;
          }
        }
        angle=mat2(rot,vec2(-rot.y,rot.x))*angle;
      }
      return mass*stride/radius;
    }

    // Depth-stopped equiangular Mie rain-mist scattering for open exterior cones
    // (passing train headlamps, Bay 18 S800 dipped beams, canal launch searchlight).
    // Clip a finite view segment against the forward half of the real cone.
    // Marching the entire source sphere misses thin chords at the two lenses.
    bool railConeSpan(vec3 originToEye,vec3 axis,vec3 ray,float cosine,inout float first,inout float last){
      float oo=dot(originToEye,axis),dd=dot(ray,axis);
      float lo=oo+dd*first,hi=oo+dd*last;
      if(max(lo,hi)<=0.)return false;
      if(lo<0.)first=-oo/dd;
      if(hi<0.)last=-oo/dd;
      float c2=cosine*cosine;
      float a=dd*dd-c2,b=oo*dd-c2*dot(originToEye,ray),c=oo*oo-c2*dot(originToEye,originToEye);
      if(abs(a)<1.e-6){
        if(abs(b)<1.e-6)return c>=0. && last>first;
        float t=-.5*c/b;
        if(b>0.)first=max(first,t);else last=min(last,t);
      }else{
        float det=b*b-a*c;
        if(det<=0.)return a>0. && last>first;
        float r=sqrt(det),q=-b-(b<0.?-r:r);
        float x=q/a,y=c/q;
        float enter=min(x,y),exit=max(x,y);
        if(a<0.){first=max(first,enter);last=min(last,exit);}
        // Intersection with a *forward* cone is convex: after clipping the
        // axis half-space only the left or the right interval can survive.
        else if(enter>first)last=min(last,enter);else first=max(first,exit);
      }
      return last>first;
    }

    // Uses 0 texture samplers. Rail keeps the viaduct and solid windowsills
    // between the source and each mist sample, not just between sample and eye.
    float throughExteriorCone(vec3 origin,vec3 axis,vec4 shape,vec3 dir,float stop,float extent,float railMask){
      vec3 d=origin-observer;
      float mid=dot(d,dir);
      float maxR=shape.z;
      float r2=maxR*maxR-dot(d,d)+mid*mid;
      if(r2<=0.)return 0.;
      float r=sqrt(r2);
      float first=max(0.,mid-r),last=min(stop,mid+r);
      if(last<=first)return 0.;
      bool rail=railMask>.5;
      if(rail&&!railConeSpan(-d,axis,dir,shape.x,first,last))return 0.;
      float radius=sqrt(max(0.,dot(d,d)-mid*mid)+extent);
      float start=atan(first-mid,radius);
      float stride=(atan(last-mid,radius)-start)/(rail?8.:14.);
      float centre=start+.5*stride;
      vec2 rot=vec2(cos(stride),sin(stride));
      vec2 angle=vec2(cos(centre),sin(centre));
      float mass=0.;
      for(int i=0;i<14;i++){
        if(rail&&i==8)break;
        float t=mid+radius*angle.y/max(.00001,angle.x);
        vec3 samplePos=observer+dir*t;
        vec3 path=samplePos-origin;
        float d2=dot(path,path);
        float invD=inversesqrt(max(d2,.0004));
        float f=dot(path,axis)*invD;
        if(f>shape.x){
          float outer=smoothstep(shape.x,shape.y,f);
          float hotCore=smoothstep(mix(shape.y,1.,.35),1.,f);
          float axial=outer*(.68+.64*hotCore);
          float reach=d2*shape.w*shape.w;
          float cutoff=max(0.,1.-reach);
          // Mild forward-scattering Mie lobe in wet night air without vanishing from side views.
          float mu=clamp(dot(dir,path*invD),-1.,1.);
          float phase=.72+.58*pow(max(0.,.5+.5*mu),2.4);
          float visible=rail?railDeckClear(origin,samplePos)*railWindowClear(origin,samplePos):1.;
          mass+=visible*axial*cutoff*cutoff*phase;
        }
        angle=mat2(rot,vec2(-rot.y,rot.x))*angle;
      }
      return mass*stride/radius;
    }
`;function _(e,t,n,{normal:r,width:i,height:a,depth:o=.74,color:s=8899053,strength:c=1,seed:l=0}){let u=new e.Vector3,d=new e.Vector3(i/2,a/2,o/2),f=new e.ShaderMaterial({name:`Threshold · source-side moving vapour`,side:e.FrontSide,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,uniforms:{observer:{value:u},halfBox:{value:d},hue:{value:new e.Color(s)},feed:{value:0},power:{value:0},pattern:{value:l}},userData:{_kadrSpecialOptic:`lift-vapour`},vertexShader:`
      varying vec3 localBound;
      void main(){
        localBound=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform vec3 observer,halfBox,hue;
      uniform float feed,power,pattern;
      varying vec3 localBound;
      void main(){
        vec3 d=normalize(localBound-observer);
        vec3 inv=sign(d+vec3(1e-8))/max(abs(d),vec3(.00001));
        vec3 a=(-halfBox-observer)*inv,b=(halfBox-observer)*inv;
        vec3 i=min(a,b),o=max(a,b);
        float first=max(0.,max(i.x,max(i.y,i.z))),last=min(o.x,min(o.y,o.z));
        if(last<=first) discard;
        if(power<.001)discard;
        vec3 p0=observer+d*first,p1=observer+d*last;
        // The central opening does not contain vapour. Convex chord
        // bounds reject it before any integration, particularly at 8K.
        if(max(abs(p0.x),abs(p1.x))<halfBox.x-.225&&min(p0.y,p1.y)>-halfBox.y+.225)discard;
        float fog=0.;
        float stepM=(last-first)*.25;
        for(int j=0;j<4;j++){
          vec3 p=observer+d*(first+(float(j)+.5)*stepM);
          vec3 q=p/halfBox;
          float entry=.5+.5*q.z;
          // Three thin feeds peel out from real iron edges. Axial phase
          // progresses from the aperture into the room, not across the
          // screen. Separate pockets leave dark air between each strand.
          float edgeX=halfBox.x-abs(p.x),edgeY=halfBox.y+p.y;
          float side=sign(p.x),stroke=pattern+3.7*side;
          float outward=entry*6.-feed*2.2;
          float weave=sin(p.y*8.2+.66*outward+stroke);
          float firstLip=.038+.054*entry+.014*weave;
          float secondLip=.102+.051*entry+.013*sin(p.y*10.3-.58*outward+1.7*stroke);
          float a=abs(edgeX-firstLip)/(.013+.009*entry);
          float b=abs(edgeX-secondLip)/(.012+.008*entry);
          float beatA=.5+.5*sin(p.y*9.4+.84*outward+stroke+.38*sin(p.y*19.1));
          float beatB=.5+.5*sin(p.y*13.9+.61*outward+3.6*stroke+.31*weave);
          float strands=exp(-a*a)*smoothstep(.45,.83,beatA)
            +.52*exp(-b*b)*smoothstep(.59,.91,beatB);
          float sill=abs(edgeY-.045-.035*entry)/.021;
          float pools=.5+.5*sin(p.x*21.7+.72*outward+pattern);
          strands+=.39*exp(-sill*sill)*smoothstep(.67,.93,pools);
          float tail=1.-smoothstep(.12,.96,entry);
          fog+=strands*tail*tail*stepM;
        }
        float opacity=min(.15,1.-exp(-3.05*fog*power));
        if(opacity<.003)discard;
        gl_FragColor=vec4(hue,opacity);
        #include <colorspace_fragment>
      }`}),p=new e.Mesh(new e.BoxGeometry(i,a,o),f);return p.visible=!1,p.name=`Threshold · 3D air at frame`,p.quaternion.setFromUnitVectors(new e.Vector3(0,0,1),r),p.renderOrder=74,n.add(p),p.onBeforeRender=(e,t,n)=>{u.setFromMatrixPosition(n.matrixWorld),p.worldToLocal(u)},{present(t,n,a=i,s=0,l=1,m){d.x=Math.min(i,a)*.5;let h=m?r.dot(u.copy(m).sub(n)):1/0,g=e.MathUtils.smoothstep(h,o+.02,o+.54);p.visible=t&&d.x>=.055&&l>0&&g>0,p.visible&&(p.position.copy(n).addScaledVector(r,.5*o+.008),f.uniforms.feed.value=s,f.uniforms.power.value=c*l*g*e.MathUtils.smoothstep(d.x,.055,i*.23))},async warm(a,s=null,l=null){let u=p.visible;p.visible=!0;try{if(await t.compileAsync(p,a,n),!s||!l||t.isWebGPURenderer)return;let u={position:p.position.clone(),power:f.uniforms.power.value,viewport:s.viewport.clone(),scissor:s.scissor.clone(),test:s.scissorTest,target:t.getRenderTarget(),face:t.getActiveCubeFace?.()??0,mip:t.getActiveMipmapLevel?.()??0,clear:t.autoClear,shadows:t.shadowMap.autoUpdate,info:t.info.autoReset},d=a.clone(),m=.5*i-.081,h=new e.Vector3(m,.09,0).applyQuaternion(p.quaternion),g=l.clone().add(h);p.position.copy(l).addScaledVector(r,.5*o+.008),f.uniforms.power.value=c,d.position.copy(g).addScaledVector(r,o+.65),d.fov=8,d.aspect=1,d.lookAt(g),d.updateProjectionMatrix(),d.updateMatrixWorld(!0);try{s.viewport.set(0,0,2,2),s.scissor.set(0,0,2,2),s.scissorTest=!0,t.autoClear=!1,t.shadowMap.autoUpdate=!1,t.info.autoReset=!1,t.setRenderTarget(s),t.render(p,d)}finally{s.viewport.copy(u.viewport),s.scissor.copy(u.scissor),s.scissorTest=u.test,t.setRenderTarget(u.target,u.face,u.mip),t.autoClear=u.clear,t.shadowMap.autoUpdate=u.shadows,t.info.autoReset=u.info,p.position.copy(u.position),f.uniforms.power.value=u.power}}finally{p.visible=u}},admitComposer(t){let n={position:p.position.clone(),rotation:p.quaternion.clone(),visible:p.visible,power:f.uniforms.power.value};return t.getWorldPosition(p.position),t.getWorldQuaternion(p.quaternion),p.position.add(new e.Vector3(.24,-.12,-1.74).applyQuaternion(p.quaternion)),p.visible=!0,f.uniforms.power.value=c,()=>{p.position.copy(n.position),p.quaternion.copy(n.rotation),p.visible=n.visible,f.uniforms.power.value=n.power}},dispose(){p.removeFromParent(),p.geometry.dispose(),f.dispose()}}}function v(e,t,n){if(n?.length!==54432)return!1;let r=t.image.data,i=0;for(let t=0;t<28;t++)for(let a=0;a<9;a++)for(let o=0;o<24;o++)for(let s=0;s<9;s++){let c=4*(((168+t+28*Math.floor(s/3))*117+108+a)*120+72+o)+s%3;r[c]=e.DataUtils.toHalfFloat(n[i++]/255)}return!0}async function y(e){let t=await fetch(`./assets/lighting/carriage-apertures-r8.bin`,{signal:e});if(!t.ok)throw Error(`West pane: HTTP `+t.status);return new Uint8Array(await h(t))}function b(e){let t=Array.from({length:9},()=>new e.Vector4(0,0,0,0)),n=m.map(t=>{let n=new e.Color(t.color).multiplyScalar(t.radiance*t.height*.88*5);return{delta:t.z,half:.5*t.width,light:n}}),r;return{uniform:new e.Uniform(t),update(e){if(e!==r){r=e;for(let r=0;r<9;r++){let i=-6.75+r*2,a=t[r].set(0,0,0,0);for(let{delta:t,half:r,light:o}of n){let n=t+e,s=Math.max(i-1,n-r),c=Math.min(i+1,n+r);if(s>=c)continue;let l=c-s;a.x+=o.r*l,a.y+=o.g*l,a.z+=o.b*l,a.w+=o.r*l*(s+c)*.5}a.w=a.x>0?a.w/a.x:i}}}}}var x=`
uniform vec4 westPanes[9];
vec3 fromCoaches(vec3 p,vec3 n) {
  if(stockOrigin.w<.5 || stockOrigin.z< -8. || stockOrigin.z>53. || abs(p.x)>=8.01 ||
      p.z<=-6.01 || p.z>=8.01 || p.y<-.01 || p.y>=5.72)return vec3(0.);
  vec3 q=p+n*.12;
  vec3 cell=clamp((q+vec3(8.,0.,6.))*vec3(1.5,9./5.7,2.),vec3(.5),vec3(23.5,8.5,27.5));
  vec3 reach=vec3(0.);
  for(int page=0;page<3;page++){
    vec3 at=cell+vec3(72.,108.,168.+28.*float(page));
    vec3 visible=textureLod(stockGrid,at/vec3(120.,117.,252.),0.).rgb;
    for(int i=0;i<3;i++){
      vec4 pane=westPanes[3*page+i];
      vec3 r=vec3(stockOrigin.xy+vec2(-1.447,2.075),pane.w)-p;
      float inv=1./dot(r,r);
      reach+=pane.rgb*(visible[i]*max(0.,dot(n,r))*r.x*inv*inv);
    }
  }
  return reach;
}
`,S=48,C=12,w=199e4,T=[20,10,5],E=[.6,5,12];function D(e,t,n,r){let i=T[0],a=i*S,o=i*C,s=new Float32Array(a*o),c=new e.Vector3,l=new e.Matrix4;for(let e of t){let t=e.geometry,u=t.attributes.position,d=t.index?.array,f=new Float32Array(u.count),p=new Float32Array(u.count);for(let t=0;t<e.count;t++){e.getMatrixAt(t,l);for(let e=0;e<u.count;e++)c.fromBufferAttribute(u,e).applyMatrix4(l),f[e]=(c.z-r*c.x+45)*i-.5,p[e]=(c.y-n*c.x+4)*i-.5;let m=d?.length??u.count;for(let e=0;e<m;e+=3){let t=d?.[e]??e,n=d?.[e+1]??e+1,r=d?.[e+2]??e+2,i=Math.max(0,Math.ceil(Math.min(f[t],f[n],f[r]))),c=Math.min(a-1,Math.floor(Math.max(f[t],f[n],f[r]))),l=Math.max(0,Math.ceil(Math.min(p[t],p[n],p[r]))),u=Math.min(o-1,Math.floor(Math.max(p[t],p[n],p[r]))),m=f[n]-f[t],h=p[n]-p[t],g=f[r]-f[t],_=p[r]-p[t],v=m*_-h*g;if(!(Math.abs(v)<1e-7))for(let e=l;e<=u;e++)for(let n=i;n<=c;n++){let r=((n-f[t])*_-(e-p[t])*g)/v,i=((e-p[t])*m-(n-f[t])*h)/v;r>=0&&i>=0&&r+i<=1&&(s[e*a+n]=1)}}}}return s}function O(e,t,n,r,i,a,o){for(let s=0;s<r;s++){let r=i*s,c=0;for(let t=0;t<o;t++)c+=e[r+t*a];for(let i=0;i<n;i++,r+=a)i+o<n&&(c+=e[r+o*a]),i>o&&(c-=e[r-(o+1)*a]),t[r]=c/(2*o+1)}}function k(e,t,n,r,i){if(!t?.userData.workshopField||!n?.casters?.length)return null;let a=t.texture.image.data,o=v(e,t.texture,i)?b(e):void 0,s=new e.Vector3().subVectors(r.position,r.target.position).normalize(),c=s.y/s.x,l=s.z/s.x,u=D(e,n.casters,c,l),d=w;for(let t=0;t<T.length;t++){let n=T[t],r=n*S,i=n*C,o=T[0]/n,f=new Float32Array(r*i),p=new Float32Array(r*i);for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=0;for(let r=0;r<o;r++)for(let i=0;i<o;i++)n+=u[(e*o+r)*S*T[0]+t*o+i];f[e*r+t]=n/(o*o)}let m=E[t]*.067*n/s.x,h=Math.max(1,Math.round(m*Math.hypot(1,l)-.5)),g=Math.max(1,Math.round(m*Math.hypot(1,c)-.5));for(let e=0;e<3;e++)O(f,p,r,i,r,1,h),O(p,f,i,r,1,r,g);for(let t of f)a[4*(1179360+d++)+3]=e.DataUtils.toHalfFloat(t)}t.texture.needsUpdate=!0;let f=new e.Vector4,p=new e.Uniform(t.texture),m=new e.Uniform(f),h=new e.Uniform(new e.Vector2(l,c)),{body:g}=n;return{origin:m,slopes:h,fieldMap:p,west:o?.uniform,update(){f.copy(g.position),f.w=+!!g.visible,g.visible&&f.z>=-8&&f.z<=53&&o?.update(f.z)}}}var A=`
uniform vec4 stockOrigin;
uniform vec2 stockSlopes;
float carriageTap(int i){
  return texelFetch(stockGrid,ivec3(i%120,(i/120)%117,84+i/14040),0).a;
}
float carriageMask(vec2 uv,int off,float dpi){
  vec2 p=uv*dpi-.5;
  ivec2 a=ivec2(p);
  vec2 w=fract(p);
  int span=int(48.*dpi);
  int i=off+a.x+a.y*span;
  return mix(mix(carriageTap(i),carriageTap(i+1),w.x),
             mix(carriageTap(i+span),carriageTap(i+span+1),w.x),w.y);
}
float carriageSun(vec3 p){
  float dx=stockOrigin.x-p.x;
  if(stockOrigin.w<.5 || dx<1.45)return 1.;
  vec2 uv=p.zy-stockOrigin.zy+stockSlopes*dx+vec2(45.,4.);
  if(any(lessThan(uv,vec2(.11)))||any(greaterThan(uv,vec2(47.89,11.89))))return 1.;
  float middle=carriageMask(uv,2220400,10.);
  if(dx<5.)return 1.-mix(carriageMask(uv,${w},20.),middle,(dx-.6)/4.4);
  return 1.-mix(middle,carriageMask(uv,2278000,5.),min((dx-5.)/7.,1.));
}
`,j=new WeakMap;function M(e){if(!e||typeof e!=`object`)return!1;if(j.has(e))return j.get(e);let t=e.domElement?.ownerDocument?.defaultView??globalThis,n=d(t),r=e.getContext?.(),i=``;try{let e=r?.getExtension?.(`WEBGL_debug_renderer_info`);e&&(i=String(r.getParameter(e.UNMASKED_RENDERER_WEBGL)||``)),!i&&r?.RENDERER&&(i=String(r.getParameter(r.RENDERER)||``))}catch{}let a=t?.navigator??globalThis.navigator,o=String(a?.userAgentData?.platform||a?.platform||a?.userAgent||``),s=!n&&(/Apple M\d/i.test(i)||/Mac/i.test(o)&&/Apple GPU/i.test(i)&&(a?.maxTouchPoints??0)<=1),c=n||!s;return j.set(e,c),c}function N(e){let t=e.getEffectiveFOV()*Math.PI/360;return Math.min(Math.PI*.57,1.6*Math.atan(Math.tan(t)*e.aspect))}function P(e,n,r=1/0){n.updateWorldMatrix(!0,!1),e.updateMatrixWorld(!0);let a=new u().setFromProjectionMatrix(new c().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),o,n.reversedDepth),s=[],l=new t,d=new i().setFromMatrixPosition(n.matrixWorld);e.traverseVisible(e=>{if(n.layers.test(e.layers)&&(e.isMesh||e.isPoints||e.isLine||e.isSprite)&&e.material&&!(e.material.visible===!1||Array.isArray(e.material)&&!e.material.some(e=>e.visible))){if(e.frustumCulled){if(!(e.isSprite?a.intersectsSprite(e):a.intersectsObject(e)))return;let t=e.boundingSphere??e.geometry?.boundingSphere;if(r<1/0&&t&&(l.copy(t).applyMatrix4(e.matrixWorld),l.distanceToPoint(d)>r))return}else if(r<1/0)return;s.push(e)}});let f=e=>s.forEach(e);return{traverse:f,traverseVisible:f}}function F(e){let t=e.geometry,n=t.attributes,r=t.morphAttributes,i=r.position||r.normal||r.color;return[Array.isArray(e.material)?e.material.map(e=>e.id).join(`,`):e.material.id,+!!e.isInstancedMesh,+!!e.instanceColor,+!!e.morphTexture,+!!e.isBatchedMesh,+!!e._colorsTexture,+!!e.isSkinnedMesh,+!!e.isPoints,+!!e.receiveShadow,!!n.position,!!n.normal,!!n.tangent,n.color?.itemSize??0,!!n.uv,!!r.position,!!r.normal,!!r.color,i?.length??0].join(`:`)}function I(e,n,r=!1){n.updateWorldMatrix(!0,!1);let i=n.clone(!1),a=N(n);n.getWorldPosition(i.position),n.getWorldQuaternion(i.quaternion),i.rotation.reorder(`YXZ`);let s=r?12:24,l=Math.max(4,Math.ceil(2*Math.PI/a)),d=i.rotation.x,f=i.rotation.y,p=[],m=new c,h=new u().setFromProjectionMatrix(m.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),o,n.reversedDepth);for(let e=0;e<l;e++)i.rotation.set(d,f+e*2*Math.PI/l,0,`YXZ`),i.updateMatrixWorld(!0),p.push(new u().setFromProjectionMatrix(m.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o,i.reversedDepth));e.updateMatrixWorld(!0);let g=i.position,_=new t,v=[],y=[],b=new Set,x=new Set,S=[];if(e.traverseVisible(e=>{if(!n.layers.test(e.layers)||!e.material||!(e.isMesh||e.isLine||e.isPoints||e.isSprite)||e.material.visible===!1||Array.isArray(e.material)&&!e.material.some(e=>e.visible))return;if(!e.frustumCulled){b.add(e.geometry);return}if(e.isSprite){let t=h.intersectsSprite(e);t&&b.add(e.geometry),p.some(t=>t.intersectsSprite(e))&&(v.push(e),r&&t||y.push(e));return}let t=e.boundingSphere===void 0?e.geometry:e;t.boundingSphere===null&&t.computeBoundingSphere(),_.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);let i=h.intersectsSphere(_);i&&b.add(e.geometry);let a=_.distanceToPoint(g),o=a<=s,c=_.radius/Math.max(.001,_.center.distanceTo(g));if(!(!o&&r&&(a>24||c<.09))){for(let t of p)if(t.intersectsSphere(_)){if(r){let t=F(e);o||i?(x.add(t),i||y.push(e)):S.push({o:e,prominence:c,signature:t})}else y.push(e);o&&v.push(e);break}}}),r){let e=0;for(let{o:t,signature:n}of S.sort((e,t)=>t.prominence-e.prominence))if(!x.has(n)&&(x.add(n),y.push(t),++e===12))break}let C=e=>{let t=t=>e.forEach(t);return{traverse:t,traverseVisible:t}};return{side:C(v),programs:C(y),frontal:b}}function L(e,t,n=!1){return I(e,t,n).programs}function R(t,i,o,s=!1,c=I(i,o,s)){let{frontal:u,side:d}=c,f=new Set,p=new Set,m=new e,h=new n,g=new a({colorWrite:!1,depthWrite:!1,depthTest:!1,toneMapped:!1}),_=new r(1,1,{depthBuffer:!1}),v=s?4194304:25165824,y=[];d.traverse(e=>{let t=e.geometry;if(!e.isMesh||e.isReflector||e.isSkinnedMesh||!t?.attributes.position||u.has(t)||f.has(t)||!t.drawRange.count)return;f.add(t);let n=new Set([...Object.values(t.attributes),t.index].filter(Boolean).map(e=>e.isInterleavedBufferAttribute?e.data:e)),r=0;for(let e of n){if(e.usage!==35044||!e.array?.byteLength)return;p.has(e)||(r+=e.array.byteLength)}if(r>v)return;for(let e of n)p.add(e);v-=r;let i=new l(t,g);i.frustumCulled=!1,m.add(i),y.push([t,t.drawRange.start,t.drawRange.count])});let b=t.getRenderTarget(),x=t.getActiveCubeFace(),S=t.getActiveMipmapLevel();try{if(y.length){for(let[e,t,n]of y)e.setDrawRange(t,Math.min(n,3));t.setRenderTarget(_),t.render(m,h)}}finally{for(let[e,t,n]of y)e.setDrawRange(t,n);t.setRenderTarget(b,x,S),m.clear(),g.dispose(),_.dispose()}return y.length}function z(e,n,r,a,l=!1,d){let f,p;if(a){let{hoist:e,eyeHeight:t}=a.layout,n=new s(r.fov+10,r.aspect,r.near,r.far);n.position.set(e.x,t-.26,(e.sill+e.back)*.5);function i(e){return n.rotation.set(.04,e,0,`YXZ`),n.updateMatrixWorld(),new u().setFromProjectionMatrix(new c().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse))}f=i(-.65),p=i(0)}r.updateWorldMatrix(!0,!1);let m=new i().setFromMatrixPosition(r.matrixWorld),h=new u().setFromProjectionMatrix(new c().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),o,r.reversedDepth),g=Math.sin(r.getEffectiveFOV()*Math.PI/360),_=new t,v=new Set,y=[`map`,`normalMap`,`roughnessMap`,`metalnessMap`,`aoMap`,`emissiveMap`,`alphaMap`],b=new Set,x=new Set,S=new Set,C=Array.from({length:8},()=>new Map),w=new Map;function T(t,n,r){if(t?.visible){if(!w.has(t)){let n=new Set;for(let r of y){let i=t[r],a=i?.image;if(!i?.isTexture||i.isRenderTargetTexture||i.isVideoTexture||e.properties?.has(i)&&e.properties.get(i).__webglTexture)continue;let o=a?.width*a?.height;o>=98304&&o<=1048576&&n.add(i)}w.set(t,n)}for(let e of w.get(t))r<(n.get(e)??1/0)&&n.set(e,r)}}function E(t,n=v,r=98304){let i=n===v?x:S;if(t?.visible&&!i.has(t)){i.add(t);for(let i of y){let a=t[i];if(!a?.isTexture||a.isRenderTargetTexture||a.isVideoTexture||e.properties?.has(a)&&e.properties.get(a).__webglTexture)continue;let o=a.image;o?.width*o?.height>=r&&n.add(a)}}}if(n.traverseVisible(e=>{if(!e.isMesh||!e.frustumCulled||!r.layers.test(e.layers))return;let t=e.boundingSphere===void 0?e.geometry:e;t.boundingSphere===null&&t.computeBoundingSphere();let n=t.boundingSphere;if(!n||n.isEmpty())return;_.copy(n).applyMatrix4(e.matrixWorld);let i=_.center.distanceTo(m),a=Math.max(0,i-_.radius);if(!(a>24||h.intersectsSphere(_)||Math.abs(_.center.y-m.y)-_.radius>i*g)){if(l){let t=Math.atan2(_.center.x-m.x,_.center.z-m.z),n=C[Math.round(t*4/Math.PI)&7];if(a>12&&_.radius/i<.075)return;Array.isArray(e.material)?e.material.forEach(e=>T(e,n,a)):T(e.material,n,a)}else Array.isArray(e.material)?e.material.forEach(e=>E(e)):E(e.material)}}),a){function e(e){e.isMesh&&r.layers.test(e.layers)&&(!e.frustumCulled||p.intersectsObject(e)||f.intersectsObject(e))&&(Array.isArray(e.material)?e.material.forEach(e=>E(e,b,1)):E(e.material,b,1))}for(let[t,n]of a.rooms)if(n){e(t);for(let n of t.children)n.traverseVisible(e)}}if(l){let e=C.filter(e=>e.size).map(e=>[...e].sort((e,t)=>e[1]-t[1]));e.sort((e,t)=>e[0][1]-t[0][1]);let t=Math.max(0,...e.map(e=>e.length));for(let n=0;n<t;n++)for(let t of e)t[n]&&v.add(t[n][0])}let D=l?2097152:1/0,O=[];for(let t of new Set([...b,...v])){let n=t.image.width*t.image.height;n>D||(D-=n,d?O.push({tex:t,area:n}):e.initTexture(t))}if(d)return B(e,O,l,d)}async function B(e,t,n,r){let i=(n?.375:2)*1024*1024,a=0,o=0;for(let{tex:n,area:s}of t){if(o&&(o>=3||a+s>i)){if(!await r())return!1;o=a=0}e.initTexture(n),a+=s,o++}return!0}function V(e,n,r){let i=e.properties;if(!r||!i?.has||!e.initTexture)return()=>{};let a=new u().setFromProjectionMatrix(new c().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),o=new t,s=new Set,l=[];function d(e){if(e?.visible)for(let t of[`map`,`normalMap`,`roughnessMap`,`metalnessMap`,`emissiveMap`]){let n=e[t];if(!n?.isTexture||n.isRenderTargetTexture||n.isVideoTexture||s.has(n)||i.has(n)&&i.get(n).__webglTexture)continue;let r=n.image?.width*n.image?.height;r>0&&r<=1048576&&(s.add(n),l.push(n))}}n.traverseVisible(e=>{if(l.length>=14||!e.isMesh||e.isReflector||!r.layers.test(e.layers))return;let t=e.boundingSphere??e.geometry?.boundingSphere;(!t||a.intersectsSphere(o.copy(t).applyMatrix4(e.matrixWorld)))&&(Array.isArray(e.material)?e.material.forEach(d):d(e.material))});let f=0;return()=>{if(e.getContext?.()?.isContextLost?.()||f>=l.length)return;let t=l[f++];i.has(t)&&i.get(t).__webglTexture||e.initTexture(t)}}function H(e,t,n,{visibilityOnly:r=!1}={}){let i=new AbortController,a={signal:i.signal},o=new Set,s=!1,c=t.hidden,l=()=>!t.hidden&&!s;function u(){for(let e of o)e()}r||(e.addEventListener(`blur`,()=>{s=!0,u()},a),e.addEventListener(`focus`,()=>{s=!1,u()},a));let d=()=>{let e=t.hidden;!e&&(c||t.hasFocus?.())&&(s=!1),c=e,u()};t.addEventListener(`visibilitychange`,d,a),e.addEventListener(`pageshow`,d,a);function f(){i.abort(),u(),n?.removeEventListener(`abort`,f)}n?.addEventListener(`abort`,f,{once:!0}),n?.aborted&&f();function p(t=!1){return i.signal.aborted?Promise.resolve(!1):l()&&!t?Promise.resolve(!0):new Promise(n=>{let r=null,a=null,s=0;function c(){s++,r!==null&&e.cancelAnimationFrame(r),a!==null&&e.clearTimeout(a),r=a=null}function u(e){c(),o.delete(f),n(e)}function d(){c(),l()&&u(!0)}function f(){if(c(),i.signal.aborted)return u(!1);if(!l())return;if(!t)return u(!0);let n=s,o=()=>{n===s&&d()};r=e.requestAnimationFrame(()=>{n===s&&(e.cancelAnimationFrame(r),r=null,a!==null&&e.clearTimeout(a),a=e.setTimeout(o,0))}),a=e.setTimeout(o,160)}o.add(f),f()})}return{wait:p,dispose:f}}function U(o,s,c,{lower:u=null,transit:d=null,prepare:f=null,warmCasters:p=null,warmShadows:m=[],handheld:h=!1}={}){let g=o?.properties;if(!s||!c||!o?.isWebGLRenderer||!g?.has||!o.initTexture)return{step:()=>!0,dispose(){}};let _=[`map`,`normalMap`,`roughnessMap`,`metalnessMap`,`aoMap`,`emissiveMap`,`alphaMap`],v=[],y=[],b=[],x=[],S=!1,C=0,w=0,T=0,E=!1,D=!1,O=!1,k=null,A=0,j=null,M=0,N=!1,P=null,I=null,L=null,R=null,z=!1,B=-1/0,V=new Float32Array(16);function H(){let e=c?.matrixWorld?.elements;if(!e||e.length<16)return!1;let t=!1;if(z){for(let n=0;n<16;n++)if(Math.abs(e[n]-V[n])>1e-5){t=!0;break}}for(let t=0;t<16;t++)V[t]=e[t];return z=!0,t}function U(){P?.clear(),L?.dispose(),R?.dispose(),P=I=L=R=null}function W(){S=!0;let e=new Set,n=new Set,r=new Set,a=new Set,o=new Set,l=h?0xe00000:1/0,f=h?0xa00000:0x6000000,p=new i().setFromMatrixPosition(c.matrixWorld),m=new t,C=[],w=[],T=[];function E(t){if(t&&t!==u&&t!==d&&t.name!==`Lower works`&&t.name!==`Signal · crossing`){if((t.isMesh||t.isPoints||t.isLine||t.isSprite)&&t.geometry&&t.material){let i=0,s=t.boundingSphere===void 0?t.geometry:t;s.boundingSphere===null&&s.computeBoundingSphere(),s.boundingSphere&&!s.boundingSphere.isEmpty()&&(m.copy(s.boundingSphere).applyMatrix4(t.matrixWorld),i=Math.max(0,m.center.distanceTo(p)-m.radius));let l=Array.isArray(t.material)?t.material:[t.material];for(let t of l)if(t&&!e.has(t)){e.add(t);for(let e of _){let r=t[e];if(!r?.isTexture||r.isRenderTargetTexture||r.isVideoTexture||n.has(r)||g.has(r)&&g.get(r).__webglTexture)continue;let a=(r.image?.naturalWidth||r.image?.width||0)*(r.image?.naturalHeight||r.image?.height||0);!(a>0)||h&&a>4194304||(n.add(r),C.push({tex:r,area:a,dist:i}))}}if(t.isReflector)x.push(t);else{if(t.isMesh&&!t.isSkinnedMesh&&!r.has(t.geometry)){let e=t.geometry;r.add(e);let n=e.attributes?.position,a=n?.isInterleavedBufferAttribute?n.data:n;if(n&&e.drawRange.count>0&&!(g.has(a)&&g.get(a).__webglBuffer)){let t=new Set([...Object.values(e.attributes),e.index].filter(Boolean).map(e=>e.isInterleavedBufferAttribute?e.data:e)),n=0,r=!0;for(let e of t){if(e.usage!==35044||!e.array?.byteLength){r=!1;break}o.has(e)||(n+=e.array.byteLength)}r&&n>0&&w.push({g:e,attrs:t,bytes:n,dist:i})}}if(c.layers.test(t.layers)||t.layers.isEnabled(28)){let e=F(t)+`:`+t.layers.mask;a.has(e)||(a.add(e),T.push({node:t,dist:i}))}}}for(let e of t.children)E(e)}}s.updateMatrixWorld(!0),E(s),T.sort((e,t)=>e.dist-t.dist);for(let e of T)b.push(e.node);C.sort((e,t)=>e.dist-t.dist);for(let e of C)e.area>l||(l-=e.area,v.push(e));w.sort((e,t)=>e.dist-t.dist);for(let e of w)if(!(e.bytes>f)){f-=e.bytes;for(let t of e.attrs)o.add(t);y.push(e.g)}}function G(t){if(!o.render||!o.setRenderTarget)return w=y.length,!1;let i=t?1:2,s=t?1048576:2621440,c=[],u=0;for(;w<y.length&&c.length<i&&u<s;){let e=y[w++],t=e.attributes?.position,n=t?.isInterleavedBufferAttribute?t.data:t;!t||!e.drawRange.count||g.has(n)&&g.get(n).__webglBuffer||(c.push([e,e.drawRange.start,e.drawRange.count]),u+=n.array?.byteLength??0)}if(!c.length)return!1;P??=new e,I??=new n,L??=new a({colorWrite:!1,depthWrite:!1,depthTest:!1,toneMapped:!1}),R??=new r(1,1,{depthBuffer:!1}),P.clear();for(let[e]of c){let t=new l(e,L);t.frustumCulled=!1,P.add(t)}let d=o.getRenderTarget(),f=o.getActiveCubeFace?.()??0,p=o.getActiveMipmapLevel?.()??0;try{for(let[e,t,n]of c)e.setDrawRange(t,Math.min(n,3));o.setRenderTarget(R),o.render(P,I)}finally{for(let[e,t,n]of c)e.setDrawRange(t,n);P.clear(),o.setRenderTarget(d,f,p)}return w>=y.length&&U(),!0}function K(){if(N)return!0;if(o.getContext?.()?.isContextLost?.())return!1;let e=H();if(e){let e=globalThis.performance?.now?.()??Date.now();if(e-B<55)return!1;B=e}if(!S&&(W(),e))return!1;if(j&&M<j.length){let e=j[M++];return e?.getUniforms?.(),e?.getAttributes?.(),!1}if(!O&&(O=!0,p)){try{Promise.resolve(p()).catch(()=>{})}catch{}return!1}if(!D&&!E){if(k||(k=[...b,...x],A=0,j=[]),!f||A>=k.length)D=!0;else{E=!0;let t=e?1:3,n=k.slice(A,A+t);A+=n.length;let r=new Set(o.info?.programs??[]),i=c.clone(!1);i.layers.enable(28);let a=n.filter(e=>e.isReflector).map(e=>[e,e.visible,e.material?.visible]),s=e=>n.forEach(e),l;try{for(let[e]of a)e.visible=!0,e.material&&(e.material.visible=!0);l=Promise.resolve(f({traverse:s,traverseVisible:s},i))}catch{l=Promise.resolve()}finally{for(let[e,t,n]of a)e.visible=t,e.material&&n!==void 0&&(e.material.visible=n)}return l.then(()=>{for(let e of o.info?.programs??[])r.has(e)||j.push(e);E=!1,A>=k.length&&(D=!0)}).catch(()=>{E=!1,A>=k.length&&(D=!0)}),!1}}let t=0,n=0,r=e?1:2,i=e?532480:1126400;for(;C<v.length&&t<r&&n<i;){let{tex:e,area:r}=v[C++];if(!(g.has(e)&&g.get(e).__webglTexture)&&(o.initTexture(e),t++,n+=r,r>=262144))break}if(t>0||w<y.length&&G(e)||E||j&&M<j.length)return!1;for(;T<m.length;){let t=m[T];if(t?.castShadow&&t.shadow&&!t.shadow.map)return e||(T++,t.shadow.needsUpdate=!0),!1;T++}return U(),N=!0,!0}return{step:K,get done(){return N},dispose(){N=!0,U()}}}function W(e,t,n,r,i){if(!r)return()=>{};let a=[`map`,`normalMap`,`roughnessMap`,`metalnessMap`,`aoMap`,`emissiveMap`,`alphaMap`,`bumpMap`];if(e?.isWebGPURenderer){let i=new Set,o=[],s=e=>{e?.traverse?.(e=>{if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite)||!e.material||!e.geometry)return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)if(e)for(let t of a){let n=e[t];!n?.isTexture||n.isRenderTargetTexture||n.isVideoTexture||i.has(n)||(i.add(n),o.push(n))}})};s(r),t?.traverse?.(e=>{e.userData?.lowerSurface&&s(e)});let c=0,l=!1,u=()=>{if(e.webgpuContextShim?.isContextLost?.()||typeof e.initTexture!=`function`)return!1;let t=e.backend;for(;c<o.length;){let n=o[c++];if(t?.has?.(n)&&t.get(n)?.texture)continue;let r=n.image,i=r?.naturalWidth||r?.width||0,a=r?.naturalHeight||r?.height||0;if(i>0&&a>0){try{e.initTexture(n)}catch{}return!0}}return!1},d=e.webgpuEngineLoader,f=!1,p=()=>{!d||c>=o.length?f=!1:(f=!0,d.enqueueStreamTask(`lower-crossing-tex`,10,()=>{f=!1,u(),c<o.length&&p()}))};return()=>{if(!e.webgpuContextShim?.isContextLost?.()){if(!l&&typeof e.prewarmSubtreeAsync==`function`){l=!0;try{Promise.resolve(e.prewarmSubtreeAsync(r,t,n)).catch(()=>{})}catch{}}d?.enqueueStreamTask?!f&&c<o.length&&p():u()}}}let o=e?.properties;if(!e?.isWebGLRenderer||!o?.has||!e.initTexture)return()=>{};let s=new Set,c=[],l=new Set,u=[];function d(e){e.traverse(e=>{if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite)||!e.material||!e.geometry)return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)if(e)for(let t of a){let n=e[t];!n?.isTexture||n.isRenderTargetTexture||n.isVideoTexture||s.has(n)||(s.add(n),c.push(n))}if(!n.layers.test(e.layers))return;let r=F(e);l.has(r)||(l.add(r),u.push(e))})}d(r),t?.traverse(e=>{e.userData?.lowerSurface&&d(e)});let f=0,p=!1,m=!1,h=null,g=0;return()=>{if(e.getContext?.()?.isContextLost?.())return;let t=0,n=0;for(;f<c.length&&t<2&&n<1572864;){let r=c[f++];if(o.has(r)&&o.get(r).__webglTexture)continue;let i=r.image?.naturalWidth||r.image?.width||0,a=r.image?.naturalHeight||r.image?.height||0;i>0&&a>0&&(e.initTexture(r),t++,n+=i*a)}if(!(f<c.length)){if(!p&&i&&u.length){p=!0;let t=new Set(e.info?.programs??[]),n=e=>u.forEach(e);Promise.resolve(i({traverse:n,traverseVisible:n})).then(()=>{h=(e.info?.programs??[]).filter(e=>!t.has(e)),m=!0}).catch(()=>{h=[],m=!0})}else if(m&&h&&g<h.length){let e=h[g++];e?.getUniforms?.(),e?.getAttributes?.()}}}}export{_,L as a,z as c,U as d,A as f,g,y as h,P as i,R as l,x as m,W as n,I as o,k as p,F as r,M as s,H as t,V as u};