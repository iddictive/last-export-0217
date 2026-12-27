import{G as e}from"./fixtures-BHtkCwaf.js";var t=(e.loss+e.recover)*.5,n=[[0,165,-4.2],[e.clock,116,-6],[e.breakaway,96,-7],[e.drop,77,-10],[e.loss,8,-20],[e.recover,-8,-20],[e.return,-92,-8],[e.latch,-104,-2],[e.duration,-108,0]];function r(e){let t=1;for(;t<n.length-1&&n[t][0]<e;)t++;let[r,i,a]=n[t-1],[o,s,c]=n[t],l=o-r,u=(e-r)/l;return i+(s-i)*u*u*(3-2*u)+u*(u-1)*l*((u-1)*a+u*c)}function i(n){let i=new n.Vector3(0,1,0),a=new n.Vector3,o=new n.Vector3,s=new n.Vector3,c=new n.Vector3,l={focus:a,axis:o,tangent:s,offset:c},u=n.MathUtils.smoothstep;return(d,f=!1)=>{let p=n.MathUtils.clamp(d,0,1)*e.duration,m=u(p,e.release,e.loss),h=u(p,e.drop,e.loss),g=u(p,e.recover,e.return),_=(f?-.35:.52)*(1-m)-.032*h+.115*g,v=.104+.15*Math.sin(6.3*d-.9)-.026*h+.076*g;a.set(-Math.sin(_)*Math.cos(v),Math.sin(v),-Math.cos(_)*Math.cos(v));let y=r(p);c.copy(a).multiplyScalar(y);let b=.287-.73*u(p,e.clock,e.loss)+.78*u(p,t,e.return),x=.136+.104*Math.sin(d*14.7)-.091*h;return s.crossVectors(a,i).normalize().applyAxisAngle(a,b),o.crossVectors(s,a).applyAxisAngle(s,x),l.distance=y,l.radius=8/Math.max(.01,Math.abs(y)),l.pass=m,l.dive=h,l.escape=g,l.crossed=p>=e.loss,l.exposure=(.17+.69*u(p,3.4,8.25))*(1-u(p,e.return-.75,e.latch)),l}}function a(e,t,n=!1){let r=Math.abs(e),i=t.MathUtils.smoothstep;return n&&e<0?1-i(r,2.6,7.85):1-i(r,8.4,14.7)}function o(t,n,r,i,a,o=!1){if(n.copy(r.focus).applyAxisAngle(r.axis,Math.PI*a),o){let r=t.MathUtils.smoothstep,a=.83*r(i,e.loss+.1,e.recover-.07)*(1-r(i,e.return+.22,e.latch-.84));n.multiplyScalar(1-a),n.x-=.68*a,n.y+=.42*a,n.z-=.6*a,n.normalize()}return n}function s(t,n,r=e.recover+1.34,i=!1,a=e.recover+.092,o=.198){let{loss:s,recover:c}=e,l=n.MathUtils.smootherstep,u=l(t,s-1.3,s+.29)*(1-l(t,c-.18,r)),d=l(t,s+.29,c-.18);if(i&&t>c-.18){let e=l(t,a,a+o);return{weight:u,hidden:e<=0,axial:1,across:1,offset:-3.65*u,cut:e<1?1.24-2.74*e:null,contact:e,time:t,exit:!0,settle:l(e,.08,.65)*(1-l(t,a+o*.8,a+o+.125))}}if(i){let e=l(t,s-.32,s+.01);return{weight:u,hidden:e>=1,axial:1+1.8*u,across:1-.75*u,offset:.42*u,cut:e>0?-4.05+8.1*e:null,contact:e,time:t,exit:!1}}return{weight:u,hidden:t>=s+.29&&t<=c-.18,axial:1+n.MathUtils.lerp(2.55,.32,d)*u,across:1-n.MathUtils.lerp(.975,.17,d)*u,offset:u*n.MathUtils.lerp(.42,-.13,d)}}function c(e,t,n,r,{axial:i,across:a,offset:o}){let{x:s,y:c,z:l}=r,u=i-a;e.set(a+u*s*s,u*s*c,u*s*l,0,u*c*s,a+u*c*c,u*c*l,0,u*l*s,u*l*c,a+u*l*l,0,0,0,0,1),t.copy(n).applyMatrix4(e).negate().add(n).addScaledVector(r,o),e.setPosition(t)}var l=`
  uniform vec3 freightHorizon, freightNormal, freightAlong, freightAcross;
  uniform vec4 freightPhase; // strength, native seconds, exit sign, departing material light
  uniform vec2 freightMedium; // egress contact, optical egress active
  varying vec3 freightAt;
  float freightSlice(vec3 p) {
    float r=dot(p.yz,p.yz);
    float bow=.21*r/(.46+r);
    float curl=.115*sin(4.6*p.y-3.8*p.z+9.*freightPhase.y)
                    *sin(2.1*p.z+1.2);
    return p.x-freightPhase.x*(bow+curl-.09);
  }
`;function u(e,t){Object.assign(e.uniforms,t),e.vertexShader=l+e.vertexShader.replace(`#include <project_vertex>`,`
    #include <project_vertex>
    vec4 freightPoint=vec4(transformed,1.);
    #ifdef USE_BATCHING
      freightPoint=batchingMatrix*freightPoint;
    #endif
    #ifdef USE_INSTANCING
      freightPoint=instanceMatrix*freightPoint;
    #endif
    vec3 freightOffset=(modelMatrix*freightPoint).xyz-freightHorizon;
    freightAt=vec3(dot(freightOffset,freightNormal),dot(freightOffset,freightAlong),
      dot(freightOffset,freightAcross));
    if(freightPhase.x>0.) {
      float wake=freightPhase.z<0.?1.32:1.12;
      float skin=1.-smoothstep(.0,wake,abs(freightSlice(freightAt)));
      float grain=sin(freightAt.y*3.4+freightAt.z*2.6+freightPhase.y*11.);
      vec3 stretch=freightNormal*(-.33+.077*grain)
        +freightAlong*(.22*grain)+freightAcross*(.082*sin(freightAt.y*4.7));
      if(freightPhase.z>0. && freightMedium.y==0.){
        // Fold the skin around the moving section, not just along the view.
        // The undisturbed far side fades to its original manufactured shape.
        float curl=sin(freightAt.y*2.6-freightAt.z*2.+freightPhase.y*14.);
        stretch+=freightNormal*(-.18+.10*curl)
          +freightAlong*(-.27*freightAt.z)+freightAcross*(.27*freightAt.y);
      }
      if(freightMedium.y>0.){
        float swept=freightSlice(freightAt);
        float fall=1.-smoothstep(.0,.72,abs(swept));
        float u=freightAt.y*4.2+freightAt.z*3.1-freightPhase.y*18.;
        stretch=fall*(freightNormal*(-.22+.13*sin(u))
          +freightAlong*(.16*sin(u+1.6)) + freightAcross*(.12*cos(u*.82)));
      }
      mvPosition.xyz+=mat3(viewMatrix)*stretch*(skin*freightPhase.x);
      gl_Position=projectionMatrix*mvPosition;
    }
  `),e.fragmentShader=l+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`
      #include <clipping_planes_fragment>
      float freightDistance=freightSlice(freightAt);
      if(freightMedium.y>0.) {
        // The first genuine steel fragments may cross this moving section
        // before the cabin wall. A contact-time veto makes them all pop in
        // together, even though the horizon has already reached them.
        if(freightDistance<0.)discard;
      }else if(freightPhase.x>0. && freightDistance<0.)discard;
    `).replace(`#include <opaque_fragment>`,`
      if(freightPhase.x>0.) {
        bool inward=freightPhase.z<0.;
        float tide=1.-smoothstep(.025,inward?1.22:.94,freightDistance);
        float edge=1.-smoothstep(.012,inward?.126:.094,freightDistance);
        if(freightMedium.y>0.){
          // Antialias a narrow contact band in world units. The tail is
          // short and deforms light, not the opacity of the whole cabin.
          float aa=clamp(.72*fwidth(freightDistance),.003,.013);
          edge=1.-smoothstep(.032-aa,.032+aa,freightDistance);
          tide=exp(-max(0.,freightDistance)*10.5);
        }
        // Interrupted blue-green reflections stretch with the rails.
        // Do not draw a white contour or light the whole cabin.
        float rake=pow(.5+.5*sin(freightAt.y*6.6+freightAt.z*2.7+
          freightPhase.z*freightDistance*19.-freightPhase.y*13.),3.);
        float roll=.5+.5*sin(9.*freightDistance-3.7*freightAt.z+freightPhase.y*23.);
        float fold=tide*smoothstep(.52,.91,roll);
        outgoingLight*=1.-.59*tide*freightPhase.x;
        vec3 contactTint=inward?vec3(.19,.072,.037):vec3(.018,.16,.27);
        vec3 sheen=inward?vec3(.42,.135,.055):vec3(.035,.32,.43);
        if(freightMedium.y>0.){
          // The blue energy is reflected by the exposed facets, not
          // placed on a plane or a sprite. Returns at different angles
          // pick up the thin rim differently as they unfold into this light.
          vec3 face=cross(dFdx(freightAt),dFdy(freightAt));
          face*=inversesqrt(max(dot(face,face),1e-10));
          float incidence=abs(dot(face,vec3(.63,-.56,.53)));
          float sweep=.84+.16*sin(freightAt.y*8.4-freightAt.z*5.7-freightPhase.y*16.);
          float line=edge*sweep*mix(.63,1.,incidence);
          outgoingLight+=freightPhase.x*(vec3(.045,.54,1.38)*line
            +vec3(.008,.075,.18)*tide*mix(.35,1.,incidence)*(.48+.52*roll));
        }else{
          outgoingLight+=freightPhase.x*(contactTint*(edge*.76+tide*rake*(inward?.65:.28))
            +sheen*(edge*rake*.77+fold*.28));
        }
      }
      if(freightPhase.w>0.) {
        // The photon shoulder throws a short, raking world-space reflection
        // across the actual steel planes. The body still occludes itself.
        // The reflection dies on the way to the next portal, not in a hard cut.
        vec3 surface=cross(dFdx(freightAt),dFdy(freightAt));
        surface*=inversesqrt(max(dot(surface,surface),1e-10));
        float rake=abs(dot(surface,vec3(.70,-.57,.43)));
        float streak=.48+.52*pow(.5+.5*sin(3.8*freightAt.y+2.5*freightAt.z+
          1.6*freightAt.x-16.*freightPhase.y),2.);
        outgoingLight+=vec3(.08,.20,.32)*rake*streak*freightPhase.w*mix(1.,.25,freightMedium.y);
      }
      #include <opaque_fragment>
    `)}function d(e,t,n,r,i,a,o=!1,s=!1){let c=e=>{let t=e.y*e.y+e.z*e.z;return e.x-r*(.21*t/(.46+t)+.115*Math.sin(4.6*e.y-3.8*e.z+9*i)*Math.sin(2.1*e.z+1.2)-.09)},l=0,u=1,d=c(t),f=c(n);if(d<0==f<0)return 0;for(let e=0;e<11;e++){let e=(l+u)*.5;c(a.lerpVectors(t,n,e))<0==d<0?l=e:u=e}let p=(l+u)*.5;a.lerpVectors(t,n,p);let{y:m,z:h}=a;if(s){let e=m*4.2+h*3.1-i*18;a.x+=r*(-.22+.13*Math.sin(e)),a.y+=r*.16*Math.sin(e+1.6),a.z+=r*.12*Math.cos(e*.82)}else{let e=Math.sin(m*3.4+h*2.6+i*11);a.x+=r*(-.33+.077*e+(o?-.18+.1*Math.sin(m*2.6-h*2+i*14):0)),a.y+=r*(.22*e-(o?.27*h:0)),a.z+=r*(.082*Math.sin(m*4.7)+(o?.27*m:0))}return r*e.MathUtils.smoothstep(Math.min(p,1-p),0,.085)}function f(e,t,n){let r=t.userData.horizonRails,i=t;for(;i.parent&&!i.isScene;)i=i.parent;if(!i.isScene||r.length<6)return null;let a=[],o=[];for(let e=0;e<r.length;e++){let t=a.length/3;for(let n=0;n<=23;n++)for(let r=0;r<=7;r++)if(a.push(n/23,r/7,e),n&&r){let e=t+n*8+r;o.push(e-7-2,e-1,e,e-7-2,e,e-7-1)}}let s=new e.BufferGeometry;s.setAttribute(`position`,new e.Float32BufferAttribute(a,3)),s.setIndex(o);let c=Array.from({length:r.length},()=>new e.Vector4),l=new e.ShaderMaterial({name:`Freight · horizon shear in rail wakes`,uniforms:{...n,freightWakes:{value:c}},transparent:!0,depthWrite:!1,depthTest:!0,side:e.DoubleSide,forceSinglePass:!0,toneMapped:!0,userData:{_kadrSpecialOptic:`rail-wake`},vertexShader:`
      uniform vec3 freightHorizon,freightNormal,freightAlong,freightAcross;
      uniform vec4 freightPhase;
      uniform vec4 freightWakes[${r.length}];
      varying vec3 wake; varying float screenRim;
      void main(){
        float u=position.x, side=position.y*6.2831853;
        vec4 anchor=freightWakes[int(position.z+.5)];
        float wave=anchor.y*2.1+anchor.z*3.4-freightPhase.y*12.;
        float tail=pow(u,.86);
        float stream=.98+.49*fract(position.z*.618);
        // Turn around the hole's shoulder rather than projecting down a
        // nearly axial line. Length grows only away from the attached head.
        vec3 trail=vec3(-.58*tail,stream*tail*(.36+.64*tail),
          tail*(.26+.37*sin(wave+u*2.15))-.22*tail*tail);
        if(freightPhase.z>0.){
          // Outward flow peels circumferentially off the actual rail in
          // 3D; opposed rail heads bend differently at the same instant.
          float curl=(.61+.22*sin(wave))*tail;
          vec2 centre=anchor.yz+tail*vec2(.34,-.16);
          vec2 arc=mat2(cos(curl),sin(curl),-sin(curl),cos(curl))*centre;
          trail=vec3(-1.03*tail,arc-anchor.yz);
        }
        float r=mix(.056,freightPhase.z>0.?.292:.192,smoothstep(0.,.56,u))*
          (1.-.87*smoothstep(.60,1.,u));
        vec3 core=anchor.xyz+trail;
        vec3 radial=freightAlong*cos(side)+freightAcross*sin(side);
        vec3 world=freightHorizon+freightNormal*core.x+freightAlong*core.y+
          freightAcross*core.z+radial*r;
        screenRim=abs(dot(normalize(cameraPosition-world),radial));
        wake=vec3(u,wave,anchor.w);
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      uniform vec4 freightPhase;
      varying vec3 wake; varying float screenRim;
      void main(){
        float u=wake.x;
        float tail=(1.-smoothstep(.27,1.,u))*smoothstep(0.,.07,u);
        float flow=.57+.43*pow(.5+.5*sin(14.*u+wake.y),2.);
        float shell=smoothstep(.08,.93,screenRim);
        float gain=tail*flow*shell*wake.z;
        vec3 dye=freightPhase.z<0.?vec3(1.36,.215,.021):vec3(.019,.48,.98);
        gl_FragColor=vec4(dye*(.72+1.12*gain), min(.85,gain*1.24));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new e.Mesh(s,l);u.name=l.name,u.visible=!1,u.frustumCulled=!1,i.add(u);let f=r.map(t=>t.map(t=>new e.Vector3(...t))),p=new e.Vector3,m=new e.Vector3,h=new e.Vector3,g=n.freightAlong.value,_=n.freightAcross.value,v=n.freightNormal.value,y=n.freightHorizon.value,b=n.freightPhase.value,x=n.freightMedium.value;function S(e,n){e.copy(n).applyMatrix4(t.matrixWorld).sub(y),e.set(e.dot(v),e.dot(g),e.dot(_))}return{show(){t.updateWorldMatrix(!0,!1);let n=!1;for(let t=0;t<f.length;t++){S(p,f[t][0]),S(m,f[t][1]);let r=t>=6&&b.z<0?0:d(e,p,m,b.x,b.y,h,b.z>0,x.y>0);c[t].set(h.x,h.y,h.z,r),n||=r>.006}u.visible=n},hide(){u.visible=!1},dispose(){u.removeFromParent(),s.dispose(),l.dispose()}}}function p(e,t,n,{softExit:r=!1}={}){let i=new e.Plane,a=new e.Plane,o=new e.Vector3,s=new e.Vector4,c=new e.Vector2,l=new e.Vector3,d=new e.Vector3,p=new e.Vector3,m=new e.Vector4(0,0,0,1e6),h=new e.Vector4(0,0,0,1e6),g={freightHorizon:{value:o},freightNormal:{value:l},freightAlong:{value:d},freightAcross:{value:p},freightPhase:{value:s},freightMedium:{value:c},freightGuardPlane:{value:m},freightPlainPlane:{value:h}},_=new Map,v=[],y;for(let e of n)e.traverse(e=>{if(e.userData.horizonRails&&(y=e),!e.isMesh)return;let t=e.material;function n(e){if(!_.has(e)){let t=e.clone(),n=e.isMeshBasicMaterial||e.isMeshStandardMaterial;t.onBeforeCompile=function(t,r){e.onBeforeCompile.call(this,t,r),n&&u(t,g)},t.customProgramCacheKey=()=>e.customProgramCacheKey()+(n?`:freight-horizon-shear-v6`+(r?`:egress-contour`:``):``),t.clippingPlanes=[...e.clippingPlanes??[],n?a:i],t.userData={...t.userData||{},...n?{freightHorizonUniforms:g,freightSoftExit:!!r}:{},freightClipPlane:n?g.freightGuardPlane:g.freightPlainPlane},_.set(e,t)}return _.get(e)}v.push([e,t,Array.isArray(t)?t.map(n):n(t)])});let b=y&&f(e,y,g);return{show(n,u,f,g,_){l.copy(u),l.x-=.42,l.normalize(),d.set(-l.z,0,l.x).normalize(),p.crossVectors(l,d).normalize(),o.copy(n).addScaledVector(u,f);let y=_&&g!=null?e.MathUtils.smoothstep(_.contact,0,.12)*(1-e.MathUtils.smoothstep(_.contact,.87,1)):0,x=r&&_?.exit&&g!=null;c.set(_?.contact??0,+!!x),s.set(y,_?.time??0,_?.exit?1:-1,_?.settle??0),i.normal.copy(l),i.constant=g==null?1e6:-l.dot(o.addScaledVector(l,g)),a.copy(i),a.constant+=y*(_?.exit?.86:.64),h.set(i.normal.x,i.normal.y,i.normal.z,i.constant),m.set(a.normal.x,a.normal.y,a.normal.z,a.constant),b?.show();let S=t.localClippingEnabled;t.localClippingEnabled=!0;for(let[e,,t]of v)e.material=t;return()=>{b?.hide();for(let[e,t]of v)e.material=t;t.localClippingEnabled=S}},dispose(){b?.dispose();for(let e of _.values())e.dispose()}}}function m({journeyTime:t,transitRate:n=.15,cabinCrossing:r},i){let a=Math.max(0,i);if(r?.outboundPreview){let i=Math.min(r.outboundPreviewSpan??1/0,(t-e.recover)*.64);if(i>0)return t-i*Math.tanh(a*n/i)}return t-a*n-(r?.lead??0)*a*a}function h(e,t,n){if(!e)return!1;let r=e.y-n;return Math.abs(e.x-t.x)<=t.inner+.035&&e.z>=t.sill-.035&&e.z<=t.back+.035&&r>=-.02&&r<=2.28}function g(t,n){let r=n.tidalCabin;if(!n.liveLiftOptics&&!n.cabinCrossing||!r?.length)return()=>null;let{journey:a,layout:o}=n,l=i(t),u=new t.Matrix4,d=new t.Matrix4,f=new t.Vector3,m=new t.Vector3,g=r.map(e=>({part:e,matrix:new t.Matrix4,auto:!0,visible:!0})),_,v,y=new t.Vector3;function b(){v?.(),v=void 0;for(let e of g){let{part:t}=e;t.matrix.copy(e.matrix),t.matrixAutoUpdate=e.auto,t.visible=e.visible,t.updateWorldMatrix(!1,!0,!0)}}let x=(i=n.camera)=>{if(!a.crossing||a.steady||n.reducedMotion||n.liveLiftOptics&&!n.cabinCrossing&&h(i?.position,o.hoist,a.y))return null;let x=s(a.progress*e.duration,t,n.cabinCrossing?.reformAt,n.cabinCrossing?.solidExit,n.cabinCrossing?.emergeAt,n.cabinCrossing?.emergeSpan);if(x.weight<=0)return null;x.hidden||(y.copy(l(a.progress,a.up).focus),f.set(o.hoist.x,a.y+o.eyeHeight,9.0345),c(u,m,f,y,x));for(let e of g){let{part:t}=e;t.updateWorldMatrix(!0,!1),e.matrix.copy(t.matrix),e.auto=t.matrixAutoUpdate,e.visible=t.visible,x.hidden?t.visible=!1:(d.copy(t.parent.matrixWorld).invert(),t.matrix.multiplyMatrices(d,u).multiply(t.matrixWorld),t.matrixAutoUpdate=!1,t.updateWorldMatrix(!1,!0,!0))}return!x.hidden&&(x.cut!=null||x.settle>0)&&n.renderer&&(_??=p(t,n.renderer,r,{softExit:n.cabinCrossing?.softExit}),v=_.show(f,y,x.offset,x.cut,x)),b};return x.dispose=()=>{v?.(),_?.dispose()},x}export{a,i as c,m as i,c as n,o,s as r,g as s,p as t};