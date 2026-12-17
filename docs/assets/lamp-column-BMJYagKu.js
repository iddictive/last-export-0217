var e=`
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
`;export{e as t};