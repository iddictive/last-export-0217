import{o as e,u as t,v as n}from"./sources-m_ryhuTn.js";import{n as r}from"./meter-OJGws20e.js";var i=`
    ${e}
    ${t}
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
`;function a(e,t,n,{normal:r,width:i,height:a,depth:o=.74,color:s=8899053,strength:c=1,seed:l=0}){let u=new e.Vector3,d=new e.Vector3(i/2,a/2,o/2),f=new e.ShaderMaterial({name:`Threshold · source-side moving vapour`,side:e.FrontSide,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,uniforms:{observer:{value:u},halfBox:{value:d},hue:{value:new e.Color(s)},feed:{value:0},power:{value:0},pattern:{value:l}},userData:{_kadrSpecialOptic:`lift-vapour`},vertexShader:`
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
      }`}),p=new e.Mesh(new e.BoxGeometry(i,a,o),f);return p.visible=!1,p.name=`Threshold · 3D air at frame`,p.quaternion.setFromUnitVectors(new e.Vector3(0,0,1),r),p.renderOrder=74,n.add(p),p.onBeforeRender=(e,t,n)=>{u.setFromMatrixPosition(n.matrixWorld),p.worldToLocal(u)},{present(t,n,a=i,s=0,l=1,m){d.x=Math.min(i,a)*.5;let h=m?r.dot(u.copy(m).sub(n)):1/0,g=e.MathUtils.smoothstep(h,o+.02,o+.54);p.visible=t&&d.x>=.055&&l>0&&g>0,p.visible&&(p.position.copy(n).addScaledVector(r,.5*o+.008),f.uniforms.feed.value=s,f.uniforms.power.value=c*l*g*e.MathUtils.smoothstep(d.x,.055,i*.23))},async warm(a,s=null,l=null){let u=p.visible;p.visible=!0;try{if(await t.compileAsync(p,a,n),!s||!l||t.isWebGPURenderer)return;let u={position:p.position.clone(),power:f.uniforms.power.value,viewport:s.viewport.clone(),scissor:s.scissor.clone(),test:s.scissorTest,target:t.getRenderTarget(),face:t.getActiveCubeFace?.()??0,mip:t.getActiveMipmapLevel?.()??0,clear:t.autoClear,shadows:t.shadowMap.autoUpdate,info:t.info.autoReset},d=a.clone(),m=.5*i-.081,h=new e.Vector3(m,.09,0).applyQuaternion(p.quaternion),g=l.clone().add(h);p.position.copy(l).addScaledVector(r,.5*o+.008),f.uniforms.power.value=c,d.position.copy(g).addScaledVector(r,o+.65),d.fov=8,d.aspect=1,d.lookAt(g),d.updateProjectionMatrix(),d.updateMatrixWorld(!0);try{s.viewport.set(0,0,2,2),s.scissor.set(0,0,2,2),s.scissorTest=!0,t.autoClear=!1,t.shadowMap.autoUpdate=!1,t.info.autoReset=!1,t.setRenderTarget(s),t.render(p,d)}finally{s.viewport.copy(u.viewport),s.scissor.copy(u.scissor),s.scissorTest=u.test,t.setRenderTarget(u.target,u.face,u.mip),t.autoClear=u.clear,t.shadowMap.autoUpdate=u.shadows,t.info.autoReset=u.info,p.position.copy(u.position),f.uniforms.power.value=u.power}}finally{p.visible=u}},admitComposer(t){let n={position:p.position.clone(),rotation:p.quaternion.clone(),visible:p.visible,power:f.uniforms.power.value};return t.getWorldPosition(p.position),t.getWorldQuaternion(p.quaternion),p.position.add(new e.Vector3(.24,-.12,-1.74).applyQuaternion(p.quaternion)),p.visible=!0,f.uniforms.power.value=c,()=>{p.position.copy(n.position),p.quaternion.copy(n.rotation),p.visible=n.visible,f.uniforms.power.value=n.power}},dispose(){p.removeFromParent(),p.geometry.dispose(),f.dispose()}}}function o(e,t,n){if(n?.length!==54432)return!1;let r=t.image.data,i=0;for(let t=0;t<28;t++)for(let a=0;a<9;a++)for(let o=0;o<24;o++)for(let s=0;s<9;s++){let c=4*(((168+t+28*Math.floor(s/3))*117+108+a)*120+72+o)+s%3;r[c]=e.DataUtils.toHalfFloat(n[i++]/255)}return!0}async function s(e){let t=await fetch(`./assets/lighting/carriage-apertures-r8.bin`,{signal:e});if(!t.ok)throw Error(`West pane: HTTP `+t.status);return new Uint8Array(await r(t))}function c(e){let t=Array.from({length:9},()=>new e.Vector4(0,0,0,0)),r=n.map(t=>{let n=new e.Color(t.color).multiplyScalar(t.radiance*t.height*.88*5);return{delta:t.z,half:.5*t.width,light:n}}),i;return{uniform:new e.Uniform(t),update(e){if(e!==i){i=e;for(let n=0;n<9;n++){let i=-6.75+n*2,a=t[n].set(0,0,0,0);for(let{delta:t,half:n,light:o}of r){let r=t+e,s=Math.max(i-1,r-n),c=Math.min(i+1,r+n);if(s>=c)continue;let l=c-s;a.x+=o.r*l,a.y+=o.g*l,a.z+=o.b*l,a.w+=o.r*l*(s+c)*.5}a.w=a.x>0?a.w/a.x:i}}}}}var l=`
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
`,u=48,d=12,f=199e4,p=[20,10,5],m=[.6,5,12];function h(e,t,n,r){let i=p[0],a=i*u,o=i*d,s=new Float32Array(a*o),c=new e.Vector3,l=new e.Matrix4;for(let e of t){let t=e.geometry,u=t.attributes.position,d=t.index?.array,f=new Float32Array(u.count),p=new Float32Array(u.count);for(let t=0;t<e.count;t++){e.getMatrixAt(t,l);for(let e=0;e<u.count;e++)c.fromBufferAttribute(u,e).applyMatrix4(l),f[e]=(c.z-r*c.x+45)*i-.5,p[e]=(c.y-n*c.x+4)*i-.5;let m=d?.length??u.count;for(let e=0;e<m;e+=3){let t=d?.[e]??e,n=d?.[e+1]??e+1,r=d?.[e+2]??e+2,i=Math.max(0,Math.ceil(Math.min(f[t],f[n],f[r]))),c=Math.min(a-1,Math.floor(Math.max(f[t],f[n],f[r]))),l=Math.max(0,Math.ceil(Math.min(p[t],p[n],p[r]))),u=Math.min(o-1,Math.floor(Math.max(p[t],p[n],p[r]))),m=f[n]-f[t],h=p[n]-p[t],g=f[r]-f[t],_=p[r]-p[t],v=m*_-h*g;if(!(Math.abs(v)<1e-7))for(let e=l;e<=u;e++)for(let n=i;n<=c;n++){let r=((n-f[t])*_-(e-p[t])*g)/v,i=((e-p[t])*m-(n-f[t])*h)/v;r>=0&&i>=0&&r+i<=1&&(s[e*a+n]=1)}}}}return s}function g(e,t,n,r,i,a,o){for(let s=0;s<r;s++){let r=i*s,c=0;for(let t=0;t<o;t++)c+=e[r+t*a];for(let i=0;i<n;i++,r+=a)i+o<n&&(c+=e[r+o*a]),i>o&&(c-=e[r-(o+1)*a]),t[r]=c/(2*o+1)}}function _(e,t,n,r,i){if(!t?.userData.workshopField||!n?.casters?.length)return null;let a=t.texture.image.data,s=o(e,t.texture,i)?c(e):void 0,l=new e.Vector3().subVectors(r.position,r.target.position).normalize(),_=l.y/l.x,v=l.z/l.x,y=h(e,n.casters,_,v),b=f;for(let t=0;t<p.length;t++){let n=p[t],r=n*u,i=n*d,o=p[0]/n,s=new Float32Array(r*i),c=new Float32Array(r*i);for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=0;for(let r=0;r<o;r++)for(let i=0;i<o;i++)n+=y[(e*o+r)*u*p[0]+t*o+i];s[e*r+t]=n/(o*o)}let f=m[t]*.067*n/l.x,h=Math.max(1,Math.round(f*Math.hypot(1,v)-.5)),x=Math.max(1,Math.round(f*Math.hypot(1,_)-.5));for(let e=0;e<3;e++)g(s,c,r,i,r,1,h),g(c,s,i,r,1,r,x);for(let t of s)a[4*(1179360+b++)+3]=e.DataUtils.toHalfFloat(t)}t.texture.needsUpdate=!0;let x=new e.Vector4,S=new e.Uniform(t.texture),C=new e.Uniform(x),w=new e.Uniform(new e.Vector2(v,_)),{body:T}=n;return{origin:C,slopes:w,fieldMap:S,west:s?.uniform,update(){x.copy(T.position),x.w=+!!T.visible,T.visible&&x.z>=-8&&x.z<=53&&s?.update(x.z)}}}var v=`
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
  if(dx<5.)return 1.-mix(carriageMask(uv,${f},20.),middle,(dx-.6)/4.4);
  return 1.-mix(middle,carriageMask(uv,2278000,5.),min((dx-5.)/7.,1.));
}
`;export{i as a,s as i,_ as n,a as o,l as r,v as t};