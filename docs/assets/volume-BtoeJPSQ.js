import{$ as e,At as t,Bt as n,Dt as r,Et as i,F as a,G as o,H as s,I as c,J as l,K as u,Kt as d,L as f,Lt as p,Mt as m,N as h,Pt as g,Q as _,Qt as v,R as y,Rt as b,U as x,Ut as S,V as C,Vt as w,W as T,X as E,Xt as D,Y as O,Yt as k,Z as ee,Zt as A,_t as j,at as M,dt as N,et as P,ft as F,gt as I,ht as L,it as te,jt as R,kt as z,lt as B,nt as ne,q as V,qt as H,rt as U,tt as W,z as re}from"./main-hbByJs85.js";var G=class extends i{updateProjectionMatrix(){}},ie=`uniform sampler2D tInput;uniform vec2 resolution;uniform float bSigma;varying vec2 vUv;
#if (KSIZE_ENUM == 0)
#define KSIZE 2
#define MSIZE 5
const float kernel[MSIZE]=float[MSIZE](0.,0.24196934138575799,0.39894,0.24196934138575799,0.);
#elif (KSIZE_ENUM == 1)
#define KSIZE 3
#define MSIZE 7
const float kernel[MSIZE]=float[MSIZE](0.,0.39104045872899694,0.3969502784491287,0.39894,0.3969502784491287,0.39104045872899694,0.);
#elif (KSIZE_ENUM == 2)
#define KSIZE 4
#define MSIZE 9
const float kernel[MSIZE]=float[MSIZE](0.,0.3813856354024969,0.39104045872899694,0.3969502784491287,0.39894,0.3969502784491287,0.39104045872899694,0.3813856354024969,0.);
#elif (KSIZE_ENUM == 3)
#define KSIZE 5
#define MSIZE 11
const float kernel[MSIZE]=float[MSIZE](0.,0.03682680352274845,0.03813856354024969,0.039104045872899694,0.03969502784491287,0.039894,0.03969502784491287,0.039104045872899694,0.03813856354024969,0.03682680352274845,0.);
#elif (KSIZE_ENUM == 4)
#define KSIZE 6
#define MSIZE 13
const float kernel[MSIZE]=float[MSIZE](0.,0.035206331431709856,0.03682680352274845,0.03813856354024969,0.039104045872899694,0.03969502784491287,0.039894,0.03969502784491287,0.039104045872899694,0.03813856354024969,0.03682680352274845,0.035206331431709856,0.);
#elif (KSIZE_ENUM == 5)
#define KSIZE 7
#define MSIZE 15
const float kernel[MSIZE]=float[MSIZE](0.031225216,0.033322271,0.035206333,0.036826804,0.038138565,0.039104044,0.039695028,0.039894000,0.039695028,0.039104044,0.038138565,0.036826804,0.035206333,0.033322271,0.031225216);
#endif
float normpdf(in float x,in float sigma){return 0.39894*exp(-0.5*x*x/(sigma*sigma))/sigma;}void main(){ivec2 fragCoord=ivec2(vUv*resolution);vec4 centerSample=texelFetch(tInput,fragCoord,0);
#if defined(DEBUG_STEPS)
gl_FragColor=centerSample;
#else
float c=centerSample.r;float finalValue=0.;float bZ=1.0/normpdf(0.0,bSigma);float totalFactor=0.;for(int i=-KSIZE;i<=KSIZE;++i){for(int j=-KSIZE;j<=KSIZE;++j){float cc=texelFetch(tInput,fragCoord+ivec2(i,j),0).r;float factor=normpdf(cc-c,bSigma)*bZ*kernel[KSIZE+j]*kernel[KSIZE+i];totalFactor+=factor;finalValue+=factor*cc;}}gl_FragColor=vec4(vec3(finalValue/totalFactor),centerSample.a);
#endif
}`,ae=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,K=1,oe=class extends d{constructor(e){super({uniforms:{tInput:{value:e},resolution:{value:new D(e.image.width*K,e.image.height*K)},bSigma:{value:0}},defines:{KSIZE_ENUM:P.SMALL},depthWrite:!1,depthTest:!1,vertexShader:ae,fragmentShader:ie})}},se=class extends W{constructor(e){super(`BilateralFilterPass`,void 0,new G),this.needsSwap=!1,this.material=new oe(e),this.fullscreenMaterial=this.material}setSize(e,t){this.material.uniforms.resolution.value.set(e,t)}render(e,t,n,r,i){e.setRenderTarget(n),e.render(this.scene,this.camera)}updateUniforms(e){this.material.uniforms.bSigma.value=e.variance,this.material.defines.KSIZE_ENUM=e.kernelSize}updateDebugSteps(e){let t=this.material.defines.DEBUG_STEPS!==void 0;e&&!t?(this.material.defines.DEBUG_STEPS=``,this.material.needsUpdate=!0):!e&&t&&(delete this.material.defines.DEBUG_STEPS,this.material.needsUpdate=!0)}dispose(){this.material.dispose(),super.dispose()}},ce=`#include <common>
uniform sampler2D godrays;uniform sampler2D sceneDiffuse;uniform sampler2D sceneDepth;uniform vec2 resolution;uniform vec2 godraysResolution;uniform float near;uniform float far;uniform vec3 color;uniform bool gammaCorrection;varying vec2 vUv;
#define DITHERING
#include <dithering_pars_fragment>
float linearize_depth(float depth,float zNear,float zFar){
#if defined( USE_LOGDEPTHBUF ) || defined( USE_LOGARITHMIC_DEPTH_BUFFER )
float d=pow(2.0,depth*log2(far+1.0))-1.0;float a=far/(far-near);float b=far*near/(near-far);depth=a+b/d;
#elif defined( USE_REVERSED_DEPTH_BUFFER )
depth=1.0-depth;
#endif
return zNear*zFar/(zFar+depth*(zNear-zFar));}vec4 LinearTosRGB_(in vec4 value){return vec4(mix(pow(value.rgb,vec3(0.41666))*1.055-vec3(0.055),value.rgb*12.92,vec3(lessThanEqual(value.rgb,vec3(0.0031308)))),value.a);}void main(){float rawDepth=texture2D(sceneDepth,vUv).x;float correctDepth=linearize_depth(rawDepth,near,far);vec2 texelSize=1.0/godraysResolution;vec2 texelPos=vUv*godraysResolution-0.5;vec2 base=floor(texelPos);vec2 f=texelPos-base;float totalWeight=0.0;float totalIllum=0.0;for(int y=-JBU_EXTENT;y<=1+JBU_EXTENT;y++){for(int x=-JBU_EXTENT;x<=1+JBU_EXTENT;x++){vec2 sampleUv=(base+vec2(float(x),float(y))+0.5)*texelSize;vec4 data=texture2D(godrays,sampleUv);float sampleDepth=data.a;vec2 d=vec2(float(x),float(y))-f;float spatialW=exp(-dot(d,d)/(2.0*JBU_SPATIAL_SIGMA*JBU_SPATIAL_SIGMA));float depthDiff=(sampleDepth-correctDepth)/max(correctDepth,0.001);float depthW=exp(-0.5*depthDiff*depthDiff/(JBU_DEPTH_SIGMA*JBU_DEPTH_SIGMA));float w=spatialW*depthW;totalWeight+=w;totalIllum+=data.r*w;}}float bestChoice=totalWeight>0.0?totalIllum/totalWeight:0.0;vec4 diffuse=texture2D(sceneDiffuse,vUv);
#if defined(DEBUG_STEPS)
vec3 totalColor=vec3(0.0);float totalColorWeight=0.0;for(int y=-JBU_EXTENT;y<=1+JBU_EXTENT;y++){for(int x=-JBU_EXTENT;x<=1+JBU_EXTENT;x++){vec2 sampleUv=(base+vec2(float(x),float(y))+0.5)*texelSize;vec4 data=texture2D(godrays,sampleUv);float sampleDepth=data.a;vec2 d=vec2(float(x),float(y))-f;float spatialW=exp(-dot(d,d)/(2.0*JBU_SPATIAL_SIGMA*JBU_SPATIAL_SIGMA));float depthDiff=(sampleDepth-correctDepth)/max(correctDepth,0.001);float depthW=exp(-0.5*depthDiff*depthDiff/(JBU_DEPTH_SIGMA*JBU_DEPTH_SIGMA));float w=spatialW*depthW;totalColorWeight+=w;totalColor+=data.rgb*w;}}gl_FragColor=vec4(totalColorWeight>0.0?totalColor/totalColorWeight:vec3(0.0),diffuse.a);
#else
gl_FragColor=vec4(mix(diffuse.rgb,color,bestChoice),diffuse.a);
#endif
#include <dithering_fragment>
if(gammaCorrection){gl_FragColor=LinearTosRGB_(gl_FragColor);}}`,le=class extends d{constructor({godrays:e,color:t,camera:n,gammaCorrection:r,upsampleQuality:i}){let a={godrays:{value:e},sceneDiffuse:{value:null},sceneDepth:{value:null},near:{value:.1},far:{value:1e3},color:{value:t},resolution:{value:new D(1,1)},godraysResolution:{value:new D(1,1)},gammaCorrection:{value:1}},o=+(i>=1);super({name:`GodraysCompositorMaterial`,uniforms:a,depthWrite:!1,depthTest:!1,fragmentShader:ce,vertexShader:ae,defines:{JBU_EXTENT:String(o),JBU_SPATIAL_SIGMA:(o===1?1:.5).toFixed(1),JBU_DEPTH_SIGMA:`0.02`}}),this.updateUniforms(t,r,n.near,n.far)}updateUniforms(e,t,n,r){this.uniforms.color.value=e,this.uniforms.near.value=n,this.uniforms.far.value=r,this.uniforms.gammaCorrection.value=+!!t}setSize(e,t){this.uniforms.resolution.value.set(e,t)}setGodraysResolution(e,t){this.uniforms.godraysResolution.value.set(e,t)}},ue=class extends W{constructor(e){super(`GodraysCompositorPass`,void 0,new G),this.depthCopyTarget=null,this.fullscreenMaterial=new le(e),this.sceneCamera=e.camera}updateUniforms(e){this.fullscreenMaterial.updateUniforms(e.color,e.gammaCorrection,this.sceneCamera.near,this.sceneCamera.far)}updateDebugSteps(e){let t=this.fullscreenMaterial,n=t.defines.DEBUG_STEPS!==void 0;e&&!n?(t.defines.DEBUG_STEPS=``,t.needsUpdate=!0):!e&&n&&(delete t.defines.DEBUG_STEPS,t.needsUpdate=!0)}updateUpsampleQuality(e){let t=this.fullscreenMaterial,n=+(e>=1),r=n===1?1:.5;t.defines.JBU_EXTENT!==String(n)&&(t.defines.JBU_EXTENT=String(n),t.defines.JBU_SPATIAL_SIGMA=r.toFixed(1),t.needsUpdate=!0)}maybeInitDepthCopyTarget(e,n){var r;this.depthCopyTarget&&this.depthCopyTarget.width===e&&this.depthCopyTarget.height===n||((r=this.depthCopyTarget)==null||r.dispose(),this.depthCopyTarget=new v(e,n),this.depthCopyTarget.depthTexture=new t(e,n,k),this.depthCopyTarget.depthTexture.format=z,this.depthCopyTarget.depthTexture.compareFunction=null,this.depthCopyTarget.depthTexture.minFilter=b,this.depthCopyTarget.depthTexture.magFilter=b)}blitDepthTexture(e,t){let n=e.getContext(),r=e.properties.get(t).__webglFramebuffer,i=e.properties.get(this.depthCopyTarget)?.__webglFramebuffer;if(i||=(e.setRenderTarget(this.depthCopyTarget),e.clear(),e.setRenderTarget(null),e.properties.get(this.depthCopyTarget).__webglFramebuffer),!r||!i)return;let a=t.width,o=t.height;n.bindFramebuffer(n.READ_FRAMEBUFFER,r),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,i),n.blitFramebuffer(0,0,a,o,0,0,a,o,n.DEPTH_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null)}render(e,t,n,r,i){this.fullscreenMaterial.uniforms.sceneDiffuse.value=t.texture;let a=this.fullscreenMaterial.uniforms.sceneDepth.value;a&&n&&n.depthTexture&&a===n.depthTexture&&(this.maybeInitDepthCopyTarget(n.width,n.height),this.blitDepthTexture(e,n),this.fullscreenMaterial.uniforms.sceneDepth.value=this.depthCopyTarget.depthTexture),e.setRenderTarget(n),e.render(this.scene,this.camera),this.fullscreenMaterial.uniforms.sceneDepth.value=a}setDepthTexture(e,t){if(t&&t!==3200)throw Error(`Only BasicDepthPacking is supported`);this.fullscreenMaterial.uniforms.sceneDepth.value=e}setSize(e,t){this.fullscreenMaterial.setSize(e,t)}setGodraysResolution(e,t){this.fullscreenMaterial.setGodraysResolution(e,t)}},de=`varying vec2 vUv;varying vec3 vWorldRay;uniform sampler2D sceneDepth;uniform vec3 lightPos;uniform vec3 cameraPos;uniform vec2 resolution;uniform mat4 cameraProjectionMatrixInv;uniform mat4 cameraMatrixWorld;
#if defined(USE_CUBE_SHADOW_SAMPLER)
uniform samplerCubeShadow shadowMap;
#elif defined(USE_CUBE_SHADOWMAP)
uniform samplerCube shadowMap;
#else
uniform sampler2D shadowMap;
#endif
uniform float texelSizeY;uniform float lightCameraNear;uniform float lightCameraFar;uniform float near;uniform float far;uniform float density;uniform float maxDensity;uniform float distanceAttenuation;uniform vec3[6]fNormals;uniform float[6]fConstants;uniform float raymarchSteps;uniform float raymarchStepSize;uniform float minSteps;uniform float maxSteps;uniform float shadowTexelWorldSize;uniform mat4 premultipliedLightCameraMatrix;
#include <packing>
float linearize_depth(float depth,float zNear,float zFar){
#if defined( USE_LOGDEPTHBUF ) || defined( USE_LOGARITHMIC_DEPTH_BUFFER )
float d=pow(2.0,depth*log2(zFar+1.0))-1.0;float a=zFar/(zFar-zNear);float b=zFar*zNear/(zNear-zFar);depth=a+b/d;
#elif defined( USE_REVERSED_DEPTH_BUFFER )
depth=1.0-depth;
#endif
return zNear*zFar/(zFar+depth*(zNear-zFar));}vec3 WorldPosFromDepth(float depth){
#if defined( USE_LOGDEPTHBUF ) || defined( USE_LOGARITHMIC_DEPTH_BUFFER )
float d=pow(2.0,depth*log2(far+1.0))-1.0;float a=far/(far-near);float b=far*near/(near-far);depth=a+b/d;
#endif
#if defined( USE_REVERSED_DEPTH_BUFFER )
float ndcZ=depth;
#else
float ndcZ=depth*2.0-1.0;
#endif
float invW=1.0/(cameraProjectionMatrixInv[2][3]*ndcZ+cameraProjectionMatrixInv[3][3]);return vWorldRay*invW+cameraMatrixWorld[3].xyz;}vec2 cubeToUV(vec3 v){vec3 absV=abs(v);float scaleToCube=1.0/max(absV.x,max(absV.y,absV.z));absV*=scaleToCube;v*=scaleToCube*(1.0-2.0*texelSizeY);vec2 planar=v.xy;float almostATexel=1.5*texelSizeY;float almostOne=1.0-almostATexel;if(absV.z>=almostOne){if(v.z>0.0)planar.x=4.0-v.x;}else if(absV.x>=almostOne){float signX=sign(v.x);planar.x=v.z*signX+2.0*signX;}else if(absV.y>=almostOne){float signY=sign(v.y);planar.x=v.x+2.0*signY+2.0;planar.y=v.z*signY-2.0;}return vec2(0.125,0.25)*planar+vec2(0.375,0.75);}vec3 projectToShadowMap(vec3 worldPos){vec4 lightSpacePos=premultipliedLightCameraMatrix*vec4(worldPos,1.0);lightSpacePos/=lightSpacePos.w;
#if defined( USE_REVERSED_DEPTH_BUFFER )
return vec3(lightSpacePos.xy*0.5+0.5,1.0-lightSpacePos.z);
#else
return lightSpacePos.xyz*0.5+0.5;
#endif
}vec2 inShadow(vec3 worldPos){
#if defined(USE_CUBE_SHADOWMAP)
vec3 lightToPos=worldPos-lightPos;vec3 absV=abs(lightToPos);float viewZ=max(absV.x,max(absV.y,absV.z));float dp=lightCameraFar*(viewZ-lightCameraNear)/(viewZ*(lightCameraFar-lightCameraNear));
#if defined(USE_CUBE_SHADOW_SAMPLER)
#if defined( USE_REVERSED_DEPTH_BUFFER )
dp=1.0-dp;
#endif
float lit=texture(shadowMap,vec4(lightToPos,dp));
#else
float depth=textureCube(shadowMap,lightToPos).r;
#if defined( USE_REVERSED_DEPTH_BUFFER )
depth=1.0-depth;
#endif
float lit=step(dp,depth);
#endif
return vec2(1.0-lit,length(lightToPos));
#else
#if defined(IS_POINT_LIGHT)
vec2 shadowMapUV=cubeToUV(normalize(worldPos-lightPos));
#elif defined(IS_DIRECTIONAL_LIGHT)
vec3 shadowMapUV=projectToShadowMap(worldPos);bool isOutsideShadowMap=shadowMapUV.x<0.0||shadowMapUV.x>1.0||shadowMapUV.y<0.0||shadowMapUV.y>1.0||shadowMapUV.z<0.0||shadowMapUV.z>1.0;if(isOutsideShadowMap){return vec2(1.0,0.0);}
#endif
vec4 packedDepth=texture2D(shadowMap,shadowMapUV.xy);
#if defined( USE_UNPACKED_DEPTH )
#if defined(IS_DIRECTIONAL_LIGHT)
float depth=packedDepth.x;
#else
float depth=1.-packedDepth.x;
#endif
#else
float depth=unpackRGBAToDepth(packedDepth);
#endif
#if defined( USE_REVERSED_DEPTH_BUFFER ) && defined( IS_DIRECTIONAL_LIGHT )
depth=1.0-depth;
#endif
depth=lightCameraNear+(lightCameraFar-lightCameraNear)*depth;
#if defined(IS_POINT_LIGHT)
float lightDist=distance(worldPos,lightPos);
#elif defined(IS_DIRECTIONAL_LIGHT)
float lightDist=(lightCameraNear+(lightCameraFar-lightCameraNear)*shadowMapUV.z);
#endif
float difference=lightDist-depth;return vec2(float(difference>0.0),lightDist);
#endif
}float sdPlane(vec3 p,vec3 n,float h){return dot(p,n)+h;}void main(){float depth=texture2D(sceneDepth,vUv).x;float linearDepth=linearize_depth(depth,near,far);vec3 worldPos=WorldPosFromDepth(depth);vec3 direction=normalize(worldPos-cameraPos);float distToTarget=distance(worldPos,cameraPos);float tEntry=0.0;float tExit=distToTarget;bool missed=false;for(int i=0;i<6;i++){float denom=dot(fNormals[i],direction);float dist=sdPlane(cameraPos,fNormals[i],fConstants[i]);if(abs(denom)<1e-6){if(dist>0.0){missed=true;break;}}else{float t=-dist/denom;if(denom<0.0){tEntry=max(tEntry,t);}else{tExit=min(tExit,t);}}}if(missed||tEntry>=tExit){gl_FragColor=vec4(0.0,0.0,0.0,linearDepth);return;}float startOffset=tEntry>0.0?0.001:0.0;vec3 startPos=cameraPos+(tEntry+startOffset)*direction;worldPos=cameraPos+tExit*direction;float illum=0.0;float rayLength=distance(startPos,worldPos);float densityFactor=rayLength*density;float baseSteps;if(raymarchStepSize>0.0){float effectiveStepSize=max(raymarchStepSize,shadowTexelWorldSize*0.5);baseSteps=clamp(rayLength/effectiveStepSize,minSteps,maxSteps);}else{baseSteps=raymarchSteps;}float noise=fract(52.9829189*fract(0.06711056*gl_FragCoord.x+0.00583715*gl_FragCoord.y));float samplesFloat=round(baseSteps+((baseSteps/8.0)+2.0)*noise);int samples=int(samplesFloat);float earlyOutThreshold=-log(1.0-maxDensity)*samplesFloat;int stepsTaken=samples;for(int i=0;i<samples;i++){vec3 samplePos=mix(startPos,worldPos,float(i)/samplesFloat);vec2 shadowInfo=inShadow(samplePos);float shadowAmount=1.0-shadowInfo.x;illum+=shadowAmount*densityFactor*pow(1.0-shadowInfo.y/lightCameraFar,distanceAttenuation);if(illum>earlyOutThreshold){stepsTaken=i+1;break;}}illum/=samplesFloat;
#if defined(DEBUG_STEPS)
float t=clamp(float(stepsTaken)/150.0,0.0,1.0);gl_FragColor=vec4(0.0,t,0.0,linearDepth);
#else
gl_FragColor=vec4(vec3(clamp(1.0-exp(-illum),0.0,maxDensity)),linearDepth);
#endif
}`,fe=`varying vec2 vUv;varying vec3 vWorldRay;uniform mat4 cameraProjectionMatrixInv;uniform mat4 cameraMatrixWorld;void main(){vec2 ndcXY=position.xy;vUv=ndcXY*0.5+0.5;vec3 viewRay=vec3(cameraProjectionMatrixInv[0][0]*ndcXY.x+cameraProjectionMatrixInv[3][0],cameraProjectionMatrixInv[1][1]*ndcXY.y+cameraProjectionMatrixInv[3][1],cameraProjectionMatrixInv[3][2]);vWorldRay=mat3(cameraMatrixWorld)*viewRay;gl_Position=vec4(ndcXY,1.0,1.0);}`,pe=class extends d{constructor(e){let t={density:{value:1/128},maxDensity:{value:.5},distanceAttenuation:{value:2},sceneDepth:{value:null},lightPos:{value:new A(0,0,0)},cameraPos:{value:new A(0,0,0)},resolution:{value:new D(1,1)},premultipliedLightCameraMatrix:{value:new p},cameraProjectionMatrixInv:{value:new p},cameraMatrixWorld:{value:new p},shadowMap:{value:null},texelSizeY:{value:1},lightCameraNear:{value:.1},lightCameraFar:{value:1e3},near:{value:.1},far:{value:1e3},fNormals:{value:q.map(()=>new A)},fConstants:{value:q.map(()=>0)},raymarchSteps:{value:60},raymarchStepSize:{value:0},minSteps:{value:8},maxSteps:{value:125},shadowTexelWorldSize:{value:0}},n={};e instanceof w||e.isPointLight?n.IS_POINT_LIGHT=``:(e instanceof R||e.isDirectionalLight)&&(n.IS_DIRECTIONAL_LIGHT=``),n.USE_UNPACKED_DEPTH=``,super({name:`GodraysMaterial`,uniforms:t,depthWrite:!1,depthTest:!1,fragmentShader:de,vertexShader:fe,defines:n})}},q=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],me=q.map(()=>new n),J=new A,Y=new A,he=new A,X=new m,ge=new p,_e=class extends W{constructor(e,t){super(`GodraysPass`,void 0,new G),this.shadowMapSet=!1,this.lightWorldPos=new A,this.needsDepthCopy=!1,this.depthCopyTarget=null,this.originalShadowMap=null,this.props=e,this.lastParams=t,this.material=new pe(e.light),this.updateUniforms(e,t),this.fullscreenMaterial=this.material}setSize(e,t){this.material.uniforms.resolution.value.set(e,t),this.material.uniforms.near.value=this.props.camera.near,this.material.uniforms.far.value=this.props.camera.far}render(e,t,n,r,i){!this.shadowMapSet&&this.props.light.shadow.map?.texture&&(this.updateUniforms(this.props,this.lastParams),this.shadowMapSet=!0,this.checkForDepthCopy(e)),this.updateLightParams(this.props),this.needsDepthCopy&&this.originalShadowMap&&this.depthCopyTarget&&(this.copyDepthTexture(e),this.material.uniforms.shadowMap.value=this.depthCopyTarget.depthTexture),e.setRenderTarget(n),e.render(this.scene,this.camera),this.needsDepthCopy&&this.originalShadowMap&&(this.material.uniforms.shadowMap.value=this.originalShadowMap)}copyDepthTexture(e){let t=e.getContext(),n=this.props.light.shadow,r=e.properties.get(n.map).__webglFramebuffer,i=e.properties.get(this.depthCopyTarget)?.__webglFramebuffer;if(i||=(e.setRenderTarget(this.depthCopyTarget),e.clear(),e.setRenderTarget(null),e.properties.get(this.depthCopyTarget).__webglFramebuffer),!r||!i)return;let a=n.map.width,o=n.map.height;t.bindFramebuffer(t.READ_FRAMEBUFFER,r),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,i),t.blitFramebuffer(0,0,a,o,0,0,a,o,t.DEPTH_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)}checkForDepthCopy(e){let n=this.props.light;if(!(n instanceof R||n.isDirectionalLight||n instanceof H||n.isSpotLight)){this.needsDepthCopy=!1;return}let r=n.shadow.map?.depthTexture;if(r&&r.compareFunction!==null){this.needsDepthCopy=!0,this.originalShadowMap=r;let e=n.shadow.mapSize;this.depthCopyTarget=new v(e.x,e.y),this.depthCopyTarget.depthTexture=new t(e.x,e.y,k),this.depthCopyTarget.depthTexture.format=z,this.depthCopyTarget.depthTexture.compareFunction=null,this.depthCopyTarget.depthTexture.minFilter=b,this.depthCopyTarget.depthTexture.magFilter=b}else this.needsDepthCopy=!1,this.originalShadowMap=null}setDepthTexture(e,t){if(this.material.uniforms.sceneDepth.value=e,t&&t!==3200)throw Error(`Only BasicDepthPacking is supported`)}computeEffectiveMaxDist(e,t){return t<=0?e:Math.min(e,e*(1-.005**(1/t)))}updateLightParams({light:e}){e.getWorldPosition(this.lightWorldPos);let t=this.material.uniforms;if(t.premultipliedLightCameraMatrix.value.multiplyMatrices(e.shadow.camera.projectionMatrix,e.shadow.camera.matrixWorldInverse),e instanceof w||e.isPointLight){let n=this.computeEffectiveMaxDist(t.lightCameraFar.value,t.distanceAttenuation.value);for(let r=0;r<q.length;r+=1){let i=q[r],a=me[r];J.copy(e.position),J.addScaledVector(i,n),a.setFromNormalAndCoplanarPoint(i,J),t.fNormals.value[r].copy(a.normal),t.fConstants.value[r]=a.constant}t.shadowTexelWorldSize.value=2*t.lightCameraFar.value/e.shadow.mapSize.x}else if(e instanceof R||e.isDirectionalLight){let n=e.shadow.camera;ge.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),X.setFromProjectionMatrix(ge,n.coordinateSystem,n.reversedDepth);let r=this.computeEffectiveMaxDist(t.lightCameraFar.value,t.distanceAttenuation.value);r<t.lightCameraFar.value&&(e.shadow.camera.getWorldDirection(Y),e.shadow.camera.getWorldPosition(he),J.copy(he).addScaledVector(Y,r),Y.negate(),X.planes[4].setFromNormalAndCoplanarPoint(Y,J));for(let e=0;e<6;e+=1){let n=X.planes[e];t.fNormals.value[e].copy(n.normal).multiplyScalar(-1),t.fConstants.value[e]=n.constant*-1}t.shadowTexelWorldSize.value=(n.right-n.left)/e.shadow.mapSize.x}}updateUniforms({light:e,camera:t},n){let r=e.shadow;if(!r)throw Error(`Light used for godrays must have shadow`);let i=r.map?.texture??null,a=r.map?.depthTexture;a&&(e instanceof R||e.isDirectionalLight||a.isCubeDepthTexture)&&(i=a);let o=r.map?.height??1,s=!!i?.isCubeTexture;this.toggleDefine(`USE_CUBE_SHADOWMAP`,s),this.toggleDefine(`USE_CUBE_SHADOW_SAMPLER`,s&&i.compareFunction!=null);let c=this.material.uniforms;c.density.value=n.density,c.maxDensity.value=n.maxDensity,c.lightPos.value=this.lightWorldPos,c.cameraPos.value=t.position,c.cameraProjectionMatrixInv.value=t.projectionMatrixInverse,c.cameraMatrixWorld.value=t.matrixWorld,c.shadowMap.value=i,c.texelSizeY.value=1/(o*2),c.lightCameraNear.value=r?.camera.near??.1,c.lightCameraFar.value=r?.camera.far??1e3,c.near.value=t.near,c.far.value=t.far,c.distanceAttenuation.value=n.distanceAttenuation,c.raymarchSteps.value=n.raymarchSteps,n.adaptiveSteps?(c.raymarchStepSize.value=n.adaptiveSteps.stepSize,c.minSteps.value=n.adaptiveSteps.minSteps??8,c.maxSteps.value=n.adaptiveSteps.maxSteps??125):c.raymarchStepSize.value=0,this.toggleDefine(`DEBUG_STEPS`,!!n.debugSteps)}toggleDefine(e,t){t!==(this.material.defines[e]!==void 0)&&(t?this.material.defines[e]=``:delete this.material.defines[e],this.material.needsUpdate=!0)}},ve=(e=>(e[e.LOW=0]=`LOW`,e[e.HIGH=1]=`HIGH`,e))(ve||{}),ye={density:1/128,maxDensity:.5,distanceAttenuation:2,color:new r(0xffffff),raymarchSteps:60,blur:!0,gammaCorrection:!0,resolutionScale:.5,upsampleQuality:1},be=e=>{if(`raymarchSteps`in e&&`adaptiveSteps`in e)throw Error(`Cannot specify both raymarchSteps and adaptiveSteps`);return{...ye,...e,color:new r(e.color??ye.color)}},xe={variance:.1,kernelSize:P.SMALL},Se=e=>typeof e==`boolean`?{...xe}:{...xe,...e},Ce=class extends W{constructor(e,t,n={}){super(`GodraysPass`,void 0,new G),this.depthTexture=null,this.depthPacking=null,this.lastWidth=1,this.lastHeight=1,this.godraysRenderTarget=new v(1,1,{minFilter:b,magFilter:b,format:S,type:g,generateMipmaps:!1}),this.enableBlurPass=!0,this.blurPass=null,this.blurRenderTarget=null,this.props={light:e,camera:t};let r=be(n);this.lastParams=r,this.illumPass=new _e(this.props,r),this.illumPass.needsDepthTexture=!0,this.compositorPass=new ue({godrays:this.godraysRenderTarget.texture,color:r.color,camera:t,gammaCorrection:r.gammaCorrection,upsampleQuality:r.upsampleQuality}),this.compositorPass.needsDepthTexture=!0,this.needsDepthTexture=!0,this.setParams(n)}setParams(e){let t=this.lastParams.resolutionScale,n=be(e);if(this.lastParams=n,this.illumPass.updateUniforms(this.props,n),this.compositorPass.updateUniforms(n),this.compositorPass.updateUpsampleQuality(n.upsampleQuality),this.compositorPass.updateDebugSteps(!!n.debugSteps),n.resolutionScale!==t&&this.setSize(this.lastWidth,this.lastHeight),this.enableBlurPass=!!n.blur,n.blur&&this.blurPass){let e=Se(n.blur);this.blurPass.material.defines.KSIZE_ENUM!==e.kernelSize&&(this.blurPass.dispose(),this.maybeInitBlur(this.godraysRenderTarget.texture)),this.blurPass.updateUniforms(e),this.blurPass.updateDebugSteps(!!n.debugSteps)}}maybeInitBlur(e){if(!this.blurPass){this.blurPass=new se(e);let t=Se(this.lastParams.blur);this.blurPass.updateUniforms(t),this.blurPass.updateDebugSteps(!!this.lastParams.debugSteps),this.depthTexture&&this.blurPass.setDepthTexture(this.depthTexture,this.depthPacking??void 0)}this.blurRenderTarget||=new v(Math.ceil(this.godraysRenderTarget.width*K),Math.ceil(this.godraysRenderTarget.height*K),{minFilter:b,magFilter:b,format:S,type:g,generateMipmaps:!1})}render(e,t,n,r,i){this.illumPass.render(e,t,this.godraysRenderTarget),this.enableBlurPass?(this.maybeInitBlur(this.godraysRenderTarget.texture),this.blurPass.render(e,this.godraysRenderTarget,this.blurRenderTarget),this.compositorPass.fullscreenMaterial.uniforms.godrays.value=this.blurRenderTarget.texture):this.compositorPass.fullscreenMaterial.uniforms.godrays.value=this.godraysRenderTarget.texture,this.compositorPass.render(e,t,this.renderToScreen?null:n)}setDepthTexture(e,t){this.illumPass.setDepthTexture(e,t),this.compositorPass.setDepthTexture(e,t),this.depthTexture=e,this.depthPacking=t}setSize(e,t){var n,r;this.lastWidth=e,this.lastHeight=t;let i=this.lastParams.resolutionScale,a=Math.ceil(e*i),o=Math.ceil(t*i);this.godraysRenderTarget.setSize(a,o),this.illumPass.setSize(a,o),this.compositorPass.setSize(e,t),this.compositorPass.setGodraysResolution(a,o),(n=this.blurPass)==null||n.setSize(a,o),(r=this.blurRenderTarget)==null||r.setSize(Math.ceil(a*K),Math.ceil(o*K))}dispose(){var e;this.godraysRenderTarget.dispose(),this.illumPass.dispose(),this.compositorPass.dispose(),(e=this.blurPass)==null||e.dispose(),super.dispose()}};function we(e){let t=e.ShaderChunk?.tonemapping_pars_fragment??``,n=t.indexOf(`vec3 RRTAndODTFit(`),r=t.indexOf(`vec3 ACESFilmicToneMapping(`),i=t.indexOf(`
}`,n),a=t.indexOf(`
}`,r),o=t.slice(n,i+2),s=t.slice(r,a+2),c=` - 0.000090537`;if(e.REVISION!==`187`||n<0||r<=i||a<=r||o.indexOf(c)<0||o.indexOf(c)!==o.lastIndexOf(c)||!s.includes(`RRTAndODTFit( color )`))return new U({mode:te.ACES_FILMIC});let l=(`uniform float toneMappingExposure;
`+o.replace(c,``)+`
`+s).replaceAll(`RRTAndODTFit`,`sceneBlackNormalizedFit`).replace(`ACESFilmicToneMapping`,`sceneDisplayCurve`);return new O(`SceneToneMap`,l+`
    void mainImage(const in vec4 c,const in vec2 uv,out vec4 outColor) {
      outColor=vec4(sceneDisplayCurve(c.rgb),c.a);
    }
  `,{blendFunction:V.SRC})}var Te=.0027,Ee=.075,De=.029,Oe=.17,ke=.025;function Z(e){if(!e?.isShaderMaterial||typeof e.fragmentShader!=`string`)return!1;let t=e.fragmentShader.replace(`#include <dithering_fragment>`,``),n=[[`float spatialW=exp(-dot(d,d)/(2.0*JBU_SPATIAL_SIGMA*JBU_SPATIAL_SIGMA));`,`vec2 support=1.0-smoothstep(vec2(0.0),vec2(1.0),abs(d));float spatialW=support.x*support.y;`],[`totalWeight>0.0?totalIllum/totalWeight:0.0`,`totalIllum/max(totalWeight,0.15)`],[`mix(diffuse.rgb,color,bestChoice)`,`diffuse.rgb+max(color,vec3(0.0))*clamp(bestChoice,0.0,1.0)`]],r=t;for(let[i,[a,o]]of n.entries()){let n=i===0?2:1;if(r.split(a).length!==1+n)return e.fragmentShader=t,!1;r=r.replaceAll(a,o)}return e.fragmentShader=r,!0}function Ae(e,t,n,r){Z(e.compositorPass?.fullscreenMaterial);let i=e.illumPass?.fullscreenMaterial,a=i?.fragmentShader;if(!i?.isShaderMaterial||typeof a!=`string`)return;let o=[[`float sdPlane(`,T+x+`
uniform vec3 dustSource; uniform bool belowLantern;
float sdPlane(`],[`float densityFactor=rayLength*density;`,`
      vec2 workshop = workshopSpan(startPos, worldPos-startPos);
      float upperLimit = ${De} + ${Oe} * (workshop.y-workshop.x);
      float densityFactor = rayLength * ${Te};
      // Forward scattering from suspended paper fibres, normalised over
      // solid angle. A side view of the lit column is not a white screen.
      float cosine = clamp(dot(direction,dustSource),-1.,1.);
      const float g=.34;
      float lobe=1.+g*g-2.*g*cosine;
      float phase=(1.-g*g)*inversesqrt(lobe)/lobe;
      vec3 toPane=32.*dustSource;
    `],[`float earlyOutThreshold=-log(1.0-maxDensity)*samplesFloat;`,`
      vec2 workSteps = workshop * samplesFloat;
      float earlyOutThreshold = -log(1.0-upperLimit) * samplesFloat;
    `],[`illum+=shadowAmount*densityFactor*pow(1.0-shadowInfo.y/lightCameraFar,distanceAttenuation);`,`
      float coverage = clamp(workSteps.y-float(i),0.,1.) - clamp(workSteps.x-float(i),0.,1.);
      // Extinguish the light on both legs, from the first opening to
      // this sample and back through the hall to the eye. Opaque geometry
      // and passing carriages still remove the incident ray entirely.
      float dustPath=max(0.,float(i)/samplesFloat-workshop.x)*rayLength;
      float pathToPane=workshopSpan(samplePos,toPane).y*32.;
      float scattering=phase*exp(-${ke}*(dustPath+pathToPane));
      float screen=belowLantern?1.:roofTransmission(samplePos);
      float falloff=pow(max(0.,1.-shadowInfo.y/lightCameraFar),distanceAttenuation);
      if(belowLantern)scattering=falloff;
      illum += shadowAmount * screen * (densityFactor * falloff + rayLength * ${Ee} * coverage * scattering);
    `],[`clamp(1.0-exp(-illum),0.0,maxDensity)`,`clamp(1.0-exp(-illum),0.0,upperLimit)`]];for(let[e,t]of o){let n=a.indexOf(e);if(n<0||n!==a.lastIndexOf(e))return;a=a.replace(e,t)}i.uniforms.belowLantern=r,i.uniforms.dustSource={value:n},t&&(i.uniforms.stockOrigin=t.origin,i.uniforms.stockSlopes=t.slopes,i.uniforms.stockGrid=t.fieldMap,a=a.replace(`float sdPlane(`,`uniform highp sampler3D stockGrid;
`+M+`
float sdPlane(`).replace(`float shadowAmount=1.0-shadowInfo.x;`,`float shadowAmount=(1.0-shadowInfo.x)*carriageSun(samplePos);`)),i.fragmentShader=a}function Q(e,t){let n=t?.texture;return!t?.depthTexture?.isDepthTexture||t.samples!==0||t.textures.length!==1||n?.format!==e.RGBAFormat||n.type!==e.UnsignedByteType?!1:(n.format=e.RedFormat,!0)}function je(e,t,n,r){let i=e.illumPass,a=i?.copyDepthTexture,o=t.updateMatrices,s=!!n&&typeof o==`function`;if(typeof a!=`function`||!s&&!r)return;let c,l;function u(...e){return c=l=null,o.apply(this,e)}return s&&(t.updateMatrices=u),i.copyDepthTexture=function(e){let n=t.map,i=this.depthCopyTarget;if(r&&i&&!e.properties.get(i).__webglFramebuffer&&Q(r,i),!s||!n||!i||t.autoUpdate||t.needsUpdate||t.updateMatrices!==u)return c=l=null,a.call(this,e);let o=e.properties.get(n).__webglFramebuffer,d=e.properties.get(i).__webglFramebuffer;o&&d&&o===c&&d===l||(c=l=null,a.call(this,e),c=o,l=e.properties.get(i).__webglFramebuffer)},()=>{i.copyDepthTexture=a,t.updateMatrices===u&&(t.updateMatrices=o)}}function Me(e,t,n,r,i,a,o){let s=new e.Matrix4,c=new e.Frustum,l=new e.Uniform(new e.Matrix4),u=new e.Uniform(new e.Vector3),d=new Map([[`inverseClip`,l],[`observer`,u],[`earlyVeil`,a]]),f=``,p=``,m=n.map((t,n)=>{let a=n===6,o=a?3.2:n?2.4:3.6,s=new e.Sphere(t.position,o),l=new e.Color,u=t.position,m=new e.Vector4(Math.cos(t.angle),Math.cos((1-t.penumbra)*t.angle),o,1/t.distance),h=new e.Uniform(null),g=new e.Uniform(.012);return d.set(`columnSize`+n,g),d.set(`columnDepth`+n,h),d.set(`columnVP`+n,new e.Uniform(t.shadow.matrix)),d.set(`columnRGB`+n,new e.Uniform(l)),d.set(`columnP`+n,new e.Uniform(u)),d.set(`columnLobe`+n,new e.Uniform(m)),f+=`uniform float columnSize`+n+`; uniform highp sampler2DShadow columnDepth`+n+`; uniform mat4 columnVP`+n+`; uniform vec3 columnP`+n+`,columnRGB`+n+`; uniform vec4 columnLobe`+n+`;
`,p+=`if (columnRGB`+n+`.r>0.) light+=through(columnDepth`+n+`,columnVP`+n+`,columnP`+n+`,columnLobe`+n+`,dir,stop,columnSize`+n+`)*columnRGB`+n+`;
`,()=>{let e=i.value;s.radius=e&&!a?2.4:o,g.value=a?.0204*.0204:e?.003025:n?.012:.154,m.set(Math.cos(t.angle),Math.cos((1-t.penumbra)*t.angle),s.radius,1/t.distance),h.value=t.shadow.map?.depthTexture;let u=(n<4||e||a)&&r()&&t.visible&&t.castShadow&&h.value&&c.intersectsSphere(s);l.copy(t.color).multiplyScalar(u?t.intensity*(n||e?.0023:.00105)/(4*Math.PI):0)}}),h=Array.from({length:5},()=>new e.Sphere),g=Array.from({length:5},(t,n)=>{let r=new e.Vector3,i=new e.Vector3(0,0,1),a=new e.Color,o=new e.Vector4(.9,.98,16,1/16),s=new e.Vector2(.014,+(n<2));return d.set(`extP`+n,new e.Uniform(r)),d.set(`extAxis`+n,new e.Uniform(i)),d.set(`extRGB`+n,new e.Uniform(a)),d.set(`extLobe`+n,new e.Uniform(o)),d.set(`extMeta`+n,new e.Uniform(s)),f+=`uniform vec3 extP${n},extAxis${n},extRGB${n}; uniform vec4 extLobe${n}; uniform vec2 extMeta${n};\n`,p+=`if (extRGB${n}.r>0.) light+=throughExteriorCone(extP${n},extAxis${n},extLobe${n},dir,stop,extMeta${n}.x,extMeta${n}.y)*extRGB${n};\n`,{p:r,axis:i,rgb:a,lobe:o,meta:s}}),_=null,v=null,y=null,b=null,x=null,S=null,C=new e.Vector3,w=new e.Vector3,T=new e.Quaternion;function D(){for(let e of g)e.rgb.setScalar(0);if(!o||i.value||!r())return;_??=o.getObjectByName(F(-1)),v??=o.getObjectByName(F(1));let e=[_,v];for(let t=0;t<2;t++){let n=e[t],r=g[t];if(!n||!n.visible||n.intensity<=.5)continue;let i=Math.min(n.distance||18.875,20);if(r.p.copy(n.position),r.axis.copy(n.target.position).sub(n.position).normalize(),h[t].center.copy(r.p).addScaledVector(r.axis,i*.48),h[t].radius=i*.58,!c.intersectsSphere(h[t]))continue;let a=n.angle,o=a*(1-(n.penumbra??.68)*.72);r.lobe.set(Math.cos(a),Math.cos(o),i,1/i),r.meta.set(.0135,1),r.rgb.copy(n.color).multiplyScalar(n.intensity*N/(4*Math.PI))}if(x??=o.getObjectByName(`Bay 18 · service pit`),x?.visible&&(y??=x.getObjectByName(`Bay 18 · Honda S800`),y&&!b&&y.traverse(e=>{e.isMesh&&e.material?.name===`hedlights_ON`&&(b=e.material)}),y&&b&&b.emissiveIntensity>1)){y.getWorldQuaternion(T),w.set(0,-.11,1).normalize().applyQuaternion(T).normalize();let e=8.5;for(let t=0;t<2;t++){let n=g[2+t],r=t?1:-1;C.set(r*.56,.63,1.62).applyMatrix4(y.matrixWorld),n.p.copy(C),n.axis.copy(w),h[2+t].center.copy(C).addScaledVector(w,e*.45),h[2+t].radius=e*.6,c.intersectsSphere(h[2+t])&&(n.lobe.set(Math.cos(.44),Math.cos(.16),e,1/e),n.meta.set(.011,0),n.rgb.setHex(0xffcf8b).multiplyScalar(.0185))}}if(S??=o.getObjectByName(`Pilot launch`),S?.visible&&S.parent?.visible){S.updateWorldMatrix(!0,!1),S.getWorldQuaternion(T),C.set(0,2.54,2.08).applyMatrix4(S.matrixWorld),w.set(0,-.16,1).normalize().applyQuaternion(T).normalize();let e=14.5,t=g[4];h[4].center.copy(C).addScaledVector(w,e*.45),h[4].radius=e*.58,c.intersectsSphere(h[4])&&(t.p.copy(C),t.axis.copy(w),t.lobe.set(Math.cos(.34),Math.cos(.12),e,1/e),t.meta.set(.018,0),t.rgb.setHex(0xffe1b0).multiplyScalar(.0135))}}let k=new O(`Practical lights · suspended dust`,`
    uniform mat4 inverseClip;
    uniform vec3 observer;
    uniform float earlyVeil;

  ${j}
${I}

    ${f}
    ${B}
    void mainImage(const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor) {
      vec4 p=inverseClip*vec4(uv*2.-1.,depth*2.-1.,1.);
      vec3 ray=p.xyz/p.w-observer;
      float stop=length(ray);
      vec3 dir=ray/max(stop,.0001);
      vec3 light=vec3(0.);
      ${p}
      outputColor=vec4(inputColor.rgb+light,inputColor.a);
    }
  `,{attributes:E.DEPTH,blendFunction:V.SRC,uniforms:d});return k.update=()=>{s.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),c.setFromProjectionMatrix(s),u.value.setFromMatrixPosition(t.matrixWorld),l.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse);for(let e of m)e();D()},k}function Ne(e){let t=e?.luminancePass?.fullscreenMaterial,n=`vec4 texel=texture2D(inputBuffer,vUv);`,r=`gl_FragColor=texel*mask;`,i=`outputColor=texture2D(map,uv)*intensity;`,a=e?.getFragmentShader?.();if(!t?.fragmentShader?.includes(n))return!1;let o=t.fragmentShader.replace(n,`vec4 texel=texture2D(inputBuffer,vUv);
    if(any(isnan(texel))||any(isinf(texel)))texel=vec4(0.);
  `);return!a?.includes(i)||!o.includes(r)||!e.mipmapBlurPass?.enabled?(t.fragmentShader=o,!1):(o=o.replace(r,`
    float clippedCore=smoothstep(1.22,3.7,l);
    float coreTail=min(max(l-1.22,0.),5.)*clippedCore;
    gl_FragColor=vec4(texel.rgb*mask,coreTail);
  `),e.setFragmentShader(a.replace(i,`
    vec4 halo=texture2D(map,uv);
    vec3 lumaWeights=vec3(.2126,.7152,.0722);
    float surrounding=max(dot(inputColor.rgb,lumaWeights),0.);
    float dark=1.-smoothstep(.07,.38,surrounding);
    float nearCore=smoothstep(.0006,.009,halo.a);
    vec3 tint=clamp(halo.rgb/max(dot(halo.rgb,lumaWeights),.0001),0.,2.5);
    // Rapida/ejection already modulate intensity. Do not stack another
    // bright tail on these scripted flashes.
    float ordinary=1.-smoothstep(.175,.31,intensity);
    float tail=min(halo.a,.85)*nearCore*dark*ordinary*.58;
    outputColor=vec4(halo.rgb*intensity+tail*tint,inputColor.a);
  `)),t.fragmentShader=o,!0)}function Pe(e,t){let n=e.domElement?.ownerDocument?.defaultView??globalThis;if(!t&&n.matchMedia?.(`(hover: none), (pointer: coarse)`)?.matches===!0||!e.extensions.has(`EXT_color_buffer_float`))return 0;let r=e.getContext(),i=e=>r.getInternalformatParameter(r.RENDERBUFFER,e,r.SAMPLES);return i(r.RGBA16F)?.includes(2)&&i(r.DEPTH_COMPONENT32F)?.includes(2)?2:0}async function $(e,t,n,r,i){let o=n=>{let a=e.getRenderTarget(),o=e.getActiveCubeFace?.()??0,s=e.getActiveMipmapLevel?.()??0;e.setRenderTarget(t);try{return e.compileAsync(n,r,i)}finally{e.setRenderTarget(a,o,s)}},s=n?.traverseVisible??n?.traverse;if(!re(e)||typeof s!=`function`)return o(n);let c=new Set,l=[];s.call(n,e=>{if((e?.isMesh||e?.isPoints||e?.isLine||e?.isSprite)&&e.material){if(e.geometry?.attributes&&e.geometry?.morphAttributes){let t=a(e)+`:`+(e.layers?.mask??0);if(c.has(t))return;c.add(t)}l.push(e)}});let u=globalThis.navigator?.hardwareConcurrency||8,d=u<=4?2:u<=8?3:4,f=u<=4?24:u<=8?16:10;if(l.length<=d)return o(n);for(let t=0;t<l.length;t+=d){if(e.getContext?.()?.isContextLost?.())return;let n=l.slice(t,t+d),r=e=>n.forEach(e);await o({traverse:r,traverseVisible:r}),t+d<l.length&&await new Promise(e=>setTimeout(e,f))}}function Fe(t,n,r,i,a,d,p,m,h,g={value:!1},v,b=!1){let x=r.autoClear,S=r.toneMapping,w=b?0:Pe(r,m),T=new ee(r,{frameBufferType:t.HalfFloatType,multisampling:w});r.toneMapping=t.NoToneMapping,T.addPass(new ne(n,i));let E={distanceAttenuation:.74,color:a.color.clone().multiplyScalar(a.intensity/Math.PI),resolutionScale:.36,adaptiveSteps:{stepSize:.145,minSteps:12,maxSteps:72},blur:{kernelSize:P.VERY_SMALL,variance:.065},upsampleQuality:ve.LOW,gammaCorrection:!1},D=new t.Color,O=new t.Vector3,k,A,j=.175,M=.98,N={},F=m&&new l({mipmapBlur:!0,radius:.53,intensity:j,blendFunction:V.ADD,luminanceThreshold:M,luminanceSmoothing:.24});F&&Ne(F);let I=!0,te=m&&Me(t,i,d,()=>I,g,s(n).earlyVeil,n),R=u(t,i,m),z=m?[R,te,F]:[R],B=new _(i,R.projection,...z,p.effect(),we(t)),H=new e;H.minEdgeThreshold=.008,H.subpixelQuality=.67;let U=new _(i,H);return T.addPass(B),T.addPass(U),T.outputBuffer.samples=0,T.outputBuffer.depthTexture=null,T.outputBuffer.depthBuffer=!1,Q(t,T.depthRenderTarget),{setSmoothing(e){U.enabled=e,B.renderToScreen=!e},pickUV:(e,t)=>R.pickUV(e,t),prepare(e,t=i){return $(r,T.inputBuffer,e??c(n,t),t,n)},async prepareOpeningTurns(e,t,a=!0){let o,s,c;if(a&&!r.getContext().isContextLost()&&(o=y(n,i,t),s=i.projectionMatrix.clone(),c=i.matrixWorld.clone(),C(r,n,i,t,o)),!await e()||r.getContext().isContextLost())return;i.updateWorldMatrix(!0,!1);let l=o&&s.equals(i.projectionMatrix)&&c.equals(i.matrixWorld)?o.programs:f(n,i,t),u=new Set(r.info?.programs??[]);if(await $(r,T.inputBuffer,l,i,n),await e()&&!r.getContext().isContextLost())for(let e of r.info?.programs??[])u.has(e)||(e.getUniforms?.(),e.getAttributes?.())},render(e,n=!0,r=!1){R.steady=r;let s=v?.();if(o(s?.visual?.()??s,r,N),R.setEjection(N),F&&(F.intensity=j+(N.tuned?.88:.65)*N.bloom,F.luminanceMaterial.threshold=t.MathUtils.lerp(M,.48,Math.min(1,N.bloom))),!m)return T.render(e);I=n;let{x:c,z:l}=i.position,u=Math.max(c-L.main.maxX,l-L.main.maxZ,L.main.minZ-l),d=1-t.MathUtils.smoothstep(u,-.75,1.8),f=Te+Ee*d;if(O.subVectors(a.position,a.target.position).normalize(),D.copy(a.color).multiplyScalar(a.intensity*Math.SQRT1_2/Math.PI),!k||Math.abs(f-E.density)>5e-5||!E.color.equals(D)){if(E.color.copy(D),E.density=f,E.maxDensity=De+Oe*d,k)k.setParams(E);else{k=new Ce(a,i,E);let e=h?.();Ae(k,e,O,g),A=je(k,a.shadow,e,t),T.addPass(k,1)}}k.enabled=I&&a.visible&&a.intensity>0,T.render(e)},resize(e,t){T.setSize(e,t,!1)},dispose(){A?.(),T.dispose(),r.autoClear=x,r.toneMapping=S}}}export{Ne as brightCoreBloom,Q as compactDepthAttachment,Z as compositeShaftLight,h as eyeMeter,Fe as lightTransport,je as reuseKeyDepth,we as sceneToneMap,Pe as transportSamples};