import{A as e,B as t,C as n,D as r,F as i,H as a,I as o,L as s,M as c,N as l,O as u,P as d,R as f,S as p,U as m,V as h,W as g,_,a as v,b as ee,c as y,d as b,f as te,g as x,h as S,i as C,j as w,k as T,l as ne,m as re,n as ie,o as ae,p as E,r as D,s as oe,u as O,v as k,x as A,y as se,z as j}from"./main-lKsgztOV.js";var M=class extends r{updateProjectionMatrix(){}},N=`uniform sampler2D tInput;uniform vec2 resolution;uniform float bSigma;varying vec2 vUv;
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
}`,P=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,F=1,ce=class extends j{constructor(e){super({uniforms:{tInput:{value:e},resolution:{value:new a(e.image.width*F,e.image.height*F)},bSigma:{value:0}},defines:{KSIZE_ENUM:S.SMALL},depthWrite:!1,depthTest:!1,vertexShader:P,fragmentShader:N})}},le=class extends x{constructor(e){super(`BilateralFilterPass`,void 0,new M),this.needsSwap=!1,this.material=new ce(e),this.fullscreenMaterial=this.material}setSize(e,t){this.material.uniforms.resolution.value.set(e,t)}render(e,t,n,r,i){e.setRenderTarget(n),e.render(this.scene,this.camera)}updateUniforms(e){this.material.uniforms.bSigma.value=e.variance,this.material.defines.KSIZE_ENUM=e.kernelSize}updateDebugSteps(e){let t=this.material.defines.DEBUG_STEPS!==void 0;e&&!t?(this.material.defines.DEBUG_STEPS=``,this.material.needsUpdate=!0):!e&&t&&(delete this.material.defines.DEBUG_STEPS,this.material.needsUpdate=!0)}dispose(){this.material.dispose(),super.dispose()}},ue=`#include <common>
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
if(gammaCorrection){gl_FragColor=LinearTosRGB_(gl_FragColor);}}`,de=class extends j{constructor({godrays:e,color:t,camera:n,gammaCorrection:r,upsampleQuality:i}){let o={godrays:{value:e},sceneDiffuse:{value:null},sceneDepth:{value:null},near:{value:.1},far:{value:1e3},color:{value:t},resolution:{value:new a(1,1)},godraysResolution:{value:new a(1,1)},gammaCorrection:{value:1}},s=+(i>=1);super({name:`GodraysCompositorMaterial`,uniforms:o,depthWrite:!1,depthTest:!1,fragmentShader:ue,vertexShader:P,defines:{JBU_EXTENT:String(s),JBU_SPATIAL_SIGMA:(s===1?1:.5).toFixed(1),JBU_DEPTH_SIGMA:`0.02`}}),this.updateUniforms(t,r,n.near,n.far)}updateUniforms(e,t,n,r){this.uniforms.color.value=e,this.uniforms.near.value=n,this.uniforms.far.value=r,this.uniforms.gammaCorrection.value=+!!t}setSize(e,t){this.uniforms.resolution.value.set(e,t)}setGodraysResolution(e,t){this.uniforms.godraysResolution.value.set(e,t)}},fe=class extends x{constructor(e){super(`GodraysCompositorPass`,void 0,new M),this.depthCopyTarget=null,this.fullscreenMaterial=new de(e),this.sceneCamera=e.camera}updateUniforms(e){this.fullscreenMaterial.updateUniforms(e.color,e.gammaCorrection,this.sceneCamera.near,this.sceneCamera.far)}updateDebugSteps(e){let t=this.fullscreenMaterial,n=t.defines.DEBUG_STEPS!==void 0;e&&!n?(t.defines.DEBUG_STEPS=``,t.needsUpdate=!0):!e&&n&&(delete t.defines.DEBUG_STEPS,t.needsUpdate=!0)}updateUpsampleQuality(e){let t=this.fullscreenMaterial,n=+(e>=1),r=n===1?1:.5;t.defines.JBU_EXTENT!==String(n)&&(t.defines.JBU_EXTENT=String(n),t.defines.JBU_SPATIAL_SIGMA=r.toFixed(1),t.needsUpdate=!0)}maybeInitDepthCopyTarget(t,n){var r;this.depthCopyTarget&&this.depthCopyTarget.width===t&&this.depthCopyTarget.height===n||((r=this.depthCopyTarget)==null||r.dispose(),this.depthCopyTarget=new g(t,n),this.depthCopyTarget.depthTexture=new e(t,n,h),this.depthCopyTarget.depthTexture.format=T,this.depthCopyTarget.depthTexture.compareFunction=null,this.depthCopyTarget.depthTexture.minFilter=i,this.depthCopyTarget.depthTexture.magFilter=i)}blitDepthTexture(e,t){let n=e.getContext(),r=e.properties.get(t).__webglFramebuffer,i=e.properties.get(this.depthCopyTarget)?.__webglFramebuffer;if(i||=(e.setRenderTarget(this.depthCopyTarget),e.clear(),e.setRenderTarget(null),e.properties.get(this.depthCopyTarget).__webglFramebuffer),!r||!i)return;let a=t.width,o=t.height;n.bindFramebuffer(n.READ_FRAMEBUFFER,r),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,i),n.blitFramebuffer(0,0,a,o,0,0,a,o,n.DEPTH_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null)}render(e,t,n,r,i){this.fullscreenMaterial.uniforms.sceneDiffuse.value=t.texture;let a=this.fullscreenMaterial.uniforms.sceneDepth.value;a&&n&&n.depthTexture&&a===n.depthTexture&&(this.maybeInitDepthCopyTarget(n.width,n.height),this.blitDepthTexture(e,n),this.fullscreenMaterial.uniforms.sceneDepth.value=this.depthCopyTarget.depthTexture),e.setRenderTarget(n),e.render(this.scene,this.camera),this.fullscreenMaterial.uniforms.sceneDepth.value=a}setDepthTexture(e,t){if(t&&t!==3200)throw Error(`Only BasicDepthPacking is supported`);this.fullscreenMaterial.uniforms.sceneDepth.value=e}setSize(e,t){this.fullscreenMaterial.setSize(e,t)}setGodraysResolution(e,t){this.fullscreenMaterial.setGodraysResolution(e,t)}},pe=`varying vec2 vUv;varying vec3 vWorldRay;uniform sampler2D sceneDepth;uniform vec3 lightPos;uniform vec3 cameraPos;uniform vec2 resolution;uniform mat4 cameraProjectionMatrixInv;uniform mat4 cameraMatrixWorld;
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
}`,me=`varying vec2 vUv;varying vec3 vWorldRay;uniform mat4 cameraProjectionMatrixInv;uniform mat4 cameraMatrixWorld;void main(){vec2 ndcXY=position.xy;vUv=ndcXY*0.5+0.5;vec3 viewRay=vec3(cameraProjectionMatrixInv[0][0]*ndcXY.x+cameraProjectionMatrixInv[3][0],cameraProjectionMatrixInv[1][1]*ndcXY.y+cameraProjectionMatrixInv[3][1],cameraProjectionMatrixInv[3][2]);vWorldRay=mat3(cameraMatrixWorld)*viewRay;gl_Position=vec4(ndcXY,1.0,1.0);}`,he=class extends j{constructor(e){let t={density:{value:1/128},maxDensity:{value:.5},distanceAttenuation:{value:2},sceneDepth:{value:null},lightPos:{value:new m(0,0,0)},cameraPos:{value:new m(0,0,0)},resolution:{value:new a(1,1)},premultipliedLightCameraMatrix:{value:new d},cameraProjectionMatrixInv:{value:new d},cameraMatrixWorld:{value:new d},shadowMap:{value:null},texelSizeY:{value:1},lightCameraNear:{value:.1},lightCameraFar:{value:1e3},near:{value:.1},far:{value:1e3},fNormals:{value:I.map(()=>new m)},fConstants:{value:I.map(()=>0)},raymarchSteps:{value:60},raymarchStepSize:{value:0},minSteps:{value:8},maxSteps:{value:125},shadowTexelWorldSize:{value:0}},n={};e instanceof s||e.isPointLight?n.IS_POINT_LIGHT=``:(e instanceof w||e.isDirectionalLight)&&(n.IS_DIRECTIONAL_LIGHT=``),n.USE_UNPACKED_DEPTH=``,super({name:`GodraysMaterial`,uniforms:t,depthWrite:!1,depthTest:!1,fragmentShader:pe,vertexShader:me,defines:n})}},I=[new m(1,0,0),new m(-1,0,0),new m(0,1,0),new m(0,-1,0),new m(0,0,1),new m(0,0,-1)],ge=I.map(()=>new o),L=new m,R=new m,z=new m,B=new c,V=new d,_e=class extends x{constructor(e,t){super(`GodraysPass`,void 0,new M),this.shadowMapSet=!1,this.lightWorldPos=new m,this.needsDepthCopy=!1,this.depthCopyTarget=null,this.originalShadowMap=null,this.props=e,this.lastParams=t,this.material=new he(e.light),this.updateUniforms(e,t),this.fullscreenMaterial=this.material}setSize(e,t){this.material.uniforms.resolution.value.set(e,t),this.material.uniforms.near.value=this.props.camera.near,this.material.uniforms.far.value=this.props.camera.far}render(e,t,n,r,i){!this.shadowMapSet&&this.props.light.shadow.map?.texture&&(this.updateUniforms(this.props,this.lastParams),this.shadowMapSet=!0,this.checkForDepthCopy(e)),this.updateLightParams(this.props),this.needsDepthCopy&&this.originalShadowMap&&this.depthCopyTarget&&(this.copyDepthTexture(e),this.material.uniforms.shadowMap.value=this.depthCopyTarget.depthTexture),e.setRenderTarget(n),e.render(this.scene,this.camera),this.needsDepthCopy&&this.originalShadowMap&&(this.material.uniforms.shadowMap.value=this.originalShadowMap)}copyDepthTexture(e){let t=e.getContext(),n=this.props.light.shadow,r=e.properties.get(n.map).__webglFramebuffer,i=e.properties.get(this.depthCopyTarget)?.__webglFramebuffer;if(i||=(e.setRenderTarget(this.depthCopyTarget),e.clear(),e.setRenderTarget(null),e.properties.get(this.depthCopyTarget).__webglFramebuffer),!r||!i)return;let a=n.map.width,o=n.map.height;t.bindFramebuffer(t.READ_FRAMEBUFFER,r),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,i),t.blitFramebuffer(0,0,a,o,0,0,a,o,t.DEPTH_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)}checkForDepthCopy(n){let r=this.props.light;if(!(r instanceof w||r.isDirectionalLight||r instanceof t||r.isSpotLight)){this.needsDepthCopy=!1;return}let a=r.shadow.map?.depthTexture;if(a&&a.compareFunction!==null){this.needsDepthCopy=!0,this.originalShadowMap=a;let t=r.shadow.mapSize;this.depthCopyTarget=new g(t.x,t.y),this.depthCopyTarget.depthTexture=new e(t.x,t.y,h),this.depthCopyTarget.depthTexture.format=T,this.depthCopyTarget.depthTexture.compareFunction=null,this.depthCopyTarget.depthTexture.minFilter=i,this.depthCopyTarget.depthTexture.magFilter=i}else this.needsDepthCopy=!1,this.originalShadowMap=null}setDepthTexture(e,t){if(this.material.uniforms.sceneDepth.value=e,t&&t!==3200)throw Error(`Only BasicDepthPacking is supported`)}computeEffectiveMaxDist(e,t){return t<=0?e:Math.min(e,e*(1-.005**(1/t)))}updateLightParams({light:e}){e.getWorldPosition(this.lightWorldPos);let t=this.material.uniforms;if(t.premultipliedLightCameraMatrix.value.multiplyMatrices(e.shadow.camera.projectionMatrix,e.shadow.camera.matrixWorldInverse),e instanceof s||e.isPointLight){let n=this.computeEffectiveMaxDist(t.lightCameraFar.value,t.distanceAttenuation.value);for(let r=0;r<I.length;r+=1){let i=I[r],a=ge[r];L.copy(e.position),L.addScaledVector(i,n),a.setFromNormalAndCoplanarPoint(i,L),t.fNormals.value[r].copy(a.normal),t.fConstants.value[r]=a.constant}t.shadowTexelWorldSize.value=2*t.lightCameraFar.value/e.shadow.mapSize.x}else if(e instanceof w||e.isDirectionalLight){let n=e.shadow.camera;V.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),B.setFromProjectionMatrix(V,n.coordinateSystem,n.reversedDepth);let r=this.computeEffectiveMaxDist(t.lightCameraFar.value,t.distanceAttenuation.value);r<t.lightCameraFar.value&&(e.shadow.camera.getWorldDirection(R),e.shadow.camera.getWorldPosition(z),L.copy(z).addScaledVector(R,r),R.negate(),B.planes[4].setFromNormalAndCoplanarPoint(R,L));for(let e=0;e<6;e+=1){let n=B.planes[e];t.fNormals.value[e].copy(n.normal).multiplyScalar(-1),t.fConstants.value[e]=n.constant*-1}t.shadowTexelWorldSize.value=(n.right-n.left)/e.shadow.mapSize.x}}updateUniforms({light:e,camera:t},n){let r=e.shadow;if(!r)throw Error(`Light used for godrays must have shadow`);let i=r.map?.texture??null,a=r.map?.depthTexture;a&&(e instanceof w||e.isDirectionalLight||a.isCubeDepthTexture)&&(i=a);let o=r.map?.height??1,s=!!i?.isCubeTexture;this.toggleDefine(`USE_CUBE_SHADOWMAP`,s),this.toggleDefine(`USE_CUBE_SHADOW_SAMPLER`,s&&i.compareFunction!=null);let c=this.material.uniforms;c.density.value=n.density,c.maxDensity.value=n.maxDensity,c.lightPos.value=this.lightWorldPos,c.cameraPos.value=t.position,c.cameraProjectionMatrixInv.value=t.projectionMatrixInverse,c.cameraMatrixWorld.value=t.matrixWorld,c.shadowMap.value=i,c.texelSizeY.value=1/(o*2),c.lightCameraNear.value=r?.camera.near??.1,c.lightCameraFar.value=r?.camera.far??1e3,c.near.value=t.near,c.far.value=t.far,c.distanceAttenuation.value=n.distanceAttenuation,c.raymarchSteps.value=n.raymarchSteps,n.adaptiveSteps?(c.raymarchStepSize.value=n.adaptiveSteps.stepSize,c.minSteps.value=n.adaptiveSteps.minSteps??8,c.maxSteps.value=n.adaptiveSteps.maxSteps??125):c.raymarchStepSize.value=0,this.toggleDefine(`DEBUG_STEPS`,!!n.debugSteps)}toggleDefine(e,t){t!==(this.material.defines[e]!==void 0)&&(t?this.material.defines[e]=``:delete this.material.defines[e],this.material.needsUpdate=!0)}},H=(e=>(e[e.LOW=0]=`LOW`,e[e.HIGH=1]=`HIGH`,e))(H||{}),U={density:1/128,maxDensity:.5,distanceAttenuation:2,color:new u(0xffffff),raymarchSteps:60,blur:!0,gammaCorrection:!0,resolutionScale:.5,upsampleQuality:1},W=e=>{if(`raymarchSteps`in e&&`adaptiveSteps`in e)throw Error(`Cannot specify both raymarchSteps and adaptiveSteps`);return{...U,...e,color:new u(e.color??U.color)}},G={variance:.1,kernelSize:S.SMALL},K=e=>typeof e==`boolean`?{...G}:{...G,...e},ve=class extends x{constructor(e,t,n={}){super(`GodraysPass`,void 0,new M),this.depthTexture=null,this.depthPacking=null,this.lastWidth=1,this.lastHeight=1,this.godraysRenderTarget=new g(1,1,{minFilter:i,magFilter:i,format:f,type:l,generateMipmaps:!1}),this.enableBlurPass=!0,this.blurPass=null,this.blurRenderTarget=null,this.props={light:e,camera:t};let r=W(n);this.lastParams=r,this.illumPass=new _e(this.props,r),this.illumPass.needsDepthTexture=!0,this.compositorPass=new fe({godrays:this.godraysRenderTarget.texture,color:r.color,camera:t,gammaCorrection:r.gammaCorrection,upsampleQuality:r.upsampleQuality}),this.compositorPass.needsDepthTexture=!0,this.needsDepthTexture=!0,this.setParams(n)}setParams(e){let t=this.lastParams.resolutionScale,n=W(e);if(this.lastParams=n,this.illumPass.updateUniforms(this.props,n),this.compositorPass.updateUniforms(n),this.compositorPass.updateUpsampleQuality(n.upsampleQuality),this.compositorPass.updateDebugSteps(!!n.debugSteps),n.resolutionScale!==t&&this.setSize(this.lastWidth,this.lastHeight),this.enableBlurPass=!!n.blur,n.blur&&this.blurPass){let e=K(n.blur);this.blurPass.material.defines.KSIZE_ENUM!==e.kernelSize&&(this.blurPass.dispose(),this.maybeInitBlur(this.godraysRenderTarget.texture)),this.blurPass.updateUniforms(e),this.blurPass.updateDebugSteps(!!n.debugSteps)}}maybeInitBlur(e){if(!this.blurPass){this.blurPass=new le(e);let t=K(this.lastParams.blur);this.blurPass.updateUniforms(t),this.blurPass.updateDebugSteps(!!this.lastParams.debugSteps),this.depthTexture&&this.blurPass.setDepthTexture(this.depthTexture,this.depthPacking??void 0)}this.blurRenderTarget||=new g(Math.ceil(this.godraysRenderTarget.width*F),Math.ceil(this.godraysRenderTarget.height*F),{minFilter:i,magFilter:i,format:f,type:l,generateMipmaps:!1})}render(e,t,n,r,i){this.illumPass.render(e,t,this.godraysRenderTarget),this.enableBlurPass?(this.maybeInitBlur(this.godraysRenderTarget.texture),this.blurPass.render(e,this.godraysRenderTarget,this.blurRenderTarget),this.compositorPass.fullscreenMaterial.uniforms.godrays.value=this.blurRenderTarget.texture):this.compositorPass.fullscreenMaterial.uniforms.godrays.value=this.godraysRenderTarget.texture,this.compositorPass.render(e,t,this.renderToScreen?null:n)}setDepthTexture(e,t){this.illumPass.setDepthTexture(e,t),this.compositorPass.setDepthTexture(e,t),this.depthTexture=e,this.depthPacking=t}setSize(e,t){var n,r;this.lastWidth=e,this.lastHeight=t;let i=this.lastParams.resolutionScale,a=Math.ceil(e*i),o=Math.ceil(t*i);this.godraysRenderTarget.setSize(a,o),this.illumPass.setSize(a,o),this.compositorPass.setSize(e,t),this.compositorPass.setGodraysResolution(a,o),(n=this.blurPass)==null||n.setSize(a,o),(r=this.blurRenderTarget)==null||r.setSize(Math.ceil(a*F),Math.ceil(o*F))}dispose(){var e;this.godraysRenderTarget.dispose(),this.illumPass.dispose(),this.compositorPass.dispose(),(e=this.blurPass)==null||e.dispose(),super.dispose()}},q=`eye-ev:rgba16f:v1`;function ye(e){return{format:q,take(){let t=e;return e=null,t},dispose(){e?.dispose(),e=null}}}function be(e,t){let n=(t,n=!1)=>{let r=new e.WebGLRenderTarget(t,t,{depthBuffer:!1,type:e.HalfFloatType,generateMipmaps:n,minFilter:n?e.LinearMipmapLinearFilter:e.NearestFilter,magFilter:e.NearestFilter});return r.texture.name=n?`Light · meter`:`Light · adaptation`,r},r=(t,n={})=>new k(new e.ShaderMaterial({uniforms:{inputBuffer:new e.Uniform(null),...n},depthTest:!1,depthWrite:!1,blending:e.NoBlending,vertexShader:`void main() { gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`uniform highp sampler2D inputBuffer;
`+t})),i=n(64,!0),a=r(`
    vec4 measure(vec2 uv, vec2 scale) {
      vec3 rgb = texture2D(inputBuffer,uv).rgb;
      // The meter reduces the entire frame. One invalid MSAA edge must
      // not enter that reduction or persist through the history transfer.
      if(any(isnan(rgb)) || any(isinf(rgb)))return vec4(0.);
      float l = clamp(dot(rgb,vec3(.2126,.7152,.0722)),1./4096.,4.);
      vec2 p = (uv-.5)*scale;
      float weight = .18 + .82*exp(-10.*dot(p,p));
      // The centre sees a small, bright luminaire even when most of the
      // frame is unlit. Integrate the absolute highlight energy inside
      // a Gaussian cone, independent of screen width and aspect ratio.
      float spot = scale.x * (54./3.14159265) * exp(-54.*dot(p,p));
      float logL = log2(l);
      return vec4(weight * vec3(max(logL,-8.),smoothstep(.09,.37,l),max(-8.-logL,0.)),
                  spot*max(0.,l-.06));
    }
    void main() {
      vec2 size = vec2(textureSize(inputBuffer,0));
      vec2 scale = size / size.y;
      vec2 uv = gl_FragCoord.xy / 64.;
      vec2 d = vec2(1.,-1.) / 256.;
      vec4 m = measure(uv+d.xx,scale) + measure(uv+d.xy,scale)
             + measure(uv+d.yx,scale) + measure(uv+d.yy,scale);
      gl_FragColor = m*.25;
    }
  `),o=e=>{let t=0;for(let n=0;n<128;n++)t+=Math.exp(-10*(((n+.5)/128-.5)*e)**2);return t/128},s=o(1),c=new e.Uniform(1),l,u=new e.Uniform(null),d=new e.Uniform(0),f=r(`
    uniform highp sampler2D previous;
    uniform float elapsed, totalWeight;
    void main() {
      vec4 sums = textureLod(inputBuffer,vec2(.5),6.);
      vec2 light = sums.xy / totalWeight;
      // The broad key leaves night scenes dark; a bright source near
      // the fovea closes the iris even on a shadowed wall. Ignore less
      // than a small filament's worth of excess light. Manual EV applies
      // separately to the adapted result.
      float centre = .62*log2(1.+22.*max(0.,sums.a-.003));
      float key = .75*(-5.30-light.x) - .48*smoothstep(.02,.11,light.y);
      // Only extend the ceiling where detail is lost below -8 EV and
      // there is no bright source in the field. No additive floor.
      float deficit = sums.z / totalWeight;
      float dim = (1.-smoothstep(.0002,.003,light.y)) * (1.-smoothstep(0.,.16,centre));
      // A few windows or a small monitor do not stop the rest of the
      // retina adapting. A bright area in the field or a direct look
      // into a lamp still closes both pathways.
      float night = smoothstep(2.25,3.7,deficit)*smoothstep(1.57,1.95,key)
                   *(1.-smoothstep(.0016,.016,light.y))*(1.-smoothstep(.08,.48,centre));
      // Only a fully rod-adapted field gives up a stop of headroom.
      // Lit views, including the inspection lamp, keep the base meter.
      float extra = min(1.56-night,deficit*.596)*dim*smoothstep(1.1,1.5,key);
      float goal = clamp(key - centre,-1.45,1.45) + extra;
      goal = max(goal, clamp(key-centre,-1.45,1.45) + .555*night);
      vec4 prior = texture2D(previous,vec2(.5));
      if(any(isnan(prior)) || any(isinf(prior)))prior=vec4(goal,goal,0.,0.);
      float oldEV = prior.r;
      // The pupil closes fastest after a dark stay; rods take longer to
      // take over than cones. The slow tail belongs only to deep shadows.
      float contraction = smoothstep(.2,1.65,oldEV-goal);
      float tau = goal < oldEV ? mix(.27,.145,contraction) : mix(1.45,2.65,smoothstep(.2,2.85,goal));
      float gain = oldEV + (goal-oldEV)*(1.-exp(-elapsed/tau));
      // The previous meter put a negative log-luminance in B. Start
      // rods at zero on a hot handover from that format.
      float rods = prior.a<0. ? prior.b : 0.;
      rods += (night-rods)*(1.-exp(-elapsed/(night < rods ? .19 : 2.82)));
      gl_FragColor = vec4(gain,goal,rods,-1.-deficit);
    }
  `,{previous:u,elapsed:d,totalWeight:c}),p,m=n(1);if(t?.format===q){let n=t.take();n?.width===1&&n.height===1&&n.texture?.type===e.HalfFloatType&&n.texture.format===e.RGBAFormat?(p=n,u.value=n.texture):n?.dispose()}p??=n(1);let h=!0,g=null;return{takeAdaptation(){if(!(u.value||g))return;let e=p;return p=u.value=g=null,ye(e)},get enabled(){return h},set enabled(e){e!==h&&(h=e,h?(u.value=g,g=null):(g=u.value,u.value=null))},effect(){let e=new O(`EyeAdaptation`,`
        uniform highp sampler2D exposureHistory;
        void mainImage(const in vec4 color,const in vec2 uv,out vec4 result) {
          vec4 history = texture2D(exposureHistory,vec2(.5));
          if(any(isnan(history)) || any(isinf(history)))history=vec4(0.);
          float offset = history.r;
          // Rods contribute luminance, not a green or blue tint. Preserve
          // the wall's photometry and the actual colour of lit markings.
          float y = dot(color.rgb,vec3(.2126,.7152,.0722));
          float rod = .68 * smoothstep(1.28,3.12,offset) * (1.-smoothstep(.001,.013,y));
          // Saturating achromatic response to the measured shadow signal.
          // Zero radiance stays black; bright surfaces retain their colour.
          float night = history.a<0. ? history.b : 0.;
          // Retain the toe but roll off sooner on lit dust and matte
          // returns. Only the rod signal saturates, not the scene colour.
          float response = 25.*night/(1.+6000.*max(0.,y));
          // Keep neighbouring black levels apart where the rod response saturates.
          response *= .62 + .38*smoothstep(.000018,.00025,y);
          vec3 cone = mix(color.rgb,vec3(y),rod);
          // In mixed vision a weak cone signal survives on lit surfaces.
          // Borrow chroma only from that pixel, with unchanged luminance.
          // A black pixel or a colourless material gains no colour.
          float share = .54*y/(.00007+max(0.,y));
          vec3 detail = mix(vec3(y),color.rgb,share);
          result = vec4((cone + detail*response)*exp2(offset),color.a);
        }
      `,{blendFunction:y.SRC,uniforms:new Map([[`exposureHistory`,u]])});return e.update=(e,t,n)=>{n>0&&(h?(t.width/t.height!==l&&(l=t.width/t.height,c.value=.18+.82*o(l)*s),d.value=Math.min(n,1/12),a.render(e,t,i),f.render(e,i,m),u.value=m.texture,[p,m]=[m,p]):g=null)},e},dispose(){a.dispose(),f.dispose(),i.dispose(),p?.dispose(),m.dispose()}}}var J=.0027,Y=.0154,X=.029,Z=.072;function xe(e,t,n,r){let i=e.compositorPass?.fullscreenMaterial;i?.isShaderMaterial&&typeof i.fragmentShader==`string`&&(i.fragmentShader=i.fragmentShader.replace(`#include <dithering_fragment>`,``));let a=e.illumPass?.fullscreenMaterial,o=a?.fragmentShader;if(!a?.isShaderMaterial||typeof o!=`string`)return;let s=[[`float sdPlane(`,C+D+`
uniform vec3 dustSource; uniform bool belowLantern;
float sdPlane(`],[`float densityFactor=rayLength*density;`,`
      vec2 workshop = workshopSpan(startPos, worldPos-startPos);
      float upperLimit = ${X} + ${Z} * (workshop.y-workshop.x);
      float densityFactor = rayLength * ${J};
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
      float scattering=phase*exp(-.054*(dustPath+pathToPane));
      float screen=belowLantern?1.:roofTransmission(samplePos);
      float falloff=pow(max(0.,1.-shadowInfo.y/lightCameraFar),distanceAttenuation);
      if(belowLantern)scattering=falloff;
      illum += shadowAmount * screen * (densityFactor * falloff + rayLength * ${Y} * coverage * scattering);
    `],[`clamp(1.0-exp(-illum),0.0,maxDensity)`,`clamp(1.0-exp(-illum),0.0,upperLimit)`]];for(let[e,t]of s){let n=o.indexOf(e);if(n<0||n!==o.lastIndexOf(e))return;o=o.replace(e,t)}a.uniforms.belowLantern=r,a.uniforms.dustSource={value:n},t&&(a.uniforms.stockOrigin=t.origin,a.uniforms.stockSlopes=t.slopes,a.uniforms.stockGrid=t.fieldMap,o=o.replace(`float sdPlane(`,`uniform highp sampler3D stockGrid;
`+A+`
float sdPlane(`).replace(`float shadowAmount=1.0-shadowInfo.x;`,`float shadowAmount=(1.0-shadowInfo.x)*carriageSun(samplePos);`)),a.fragmentShader=o}function Q(e,t,n){let r=e.illumPass,i=r?.copyDepthTexture,a=t.updateMatrices;if(!n||typeof i!=`function`||typeof a!=`function`)return;let o,s;function c(...e){return o=s=null,a.apply(this,e)}return t.updateMatrices=c,r.copyDepthTexture=function(e){let n=t.map,r=this.depthCopyTarget;if(!n||!r||t.autoUpdate||t.needsUpdate||t.updateMatrices!==c)return o=s=null,i.call(this,e);let a=e.properties.get(n).__webglFramebuffer,l=e.properties.get(r).__webglFramebuffer;a&&l&&a===o&&l===s||(o=s=null,i.call(this,e),o=a,s=e.properties.get(r).__webglFramebuffer)},()=>{r.copyDepthTexture=i,t.updateMatrices===c&&(t.updateMatrices=a)}}function Se(e,t,r,i,a,o){let s=new e.Matrix4,c=new e.Frustum,l=new e.Uniform(new e.Matrix4),u=new e.Uniform(new e.Vector3),d=new Map([[`inverseClip`,l],[`observer`,u],[`earlyVeil`,o]]),f=``,m=``,h=r.map((t,n)=>{let r=n===6,o=r?3.2:n?2.4:3.6,s=new e.Sphere(t.position,o),l=new e.Color,u=t.position,p=new e.Vector4(Math.cos(t.angle),Math.cos((1-t.penumbra)*t.angle),o,1/t.distance),h=new e.Uniform(null),g=new e.Uniform(.012);return d.set(`columnSize`+n,g),d.set(`columnDepth`+n,h),d.set(`columnVP`+n,new e.Uniform(t.shadow.matrix)),d.set(`columnRGB`+n,new e.Uniform(l)),d.set(`columnP`+n,new e.Uniform(u)),d.set(`columnLobe`+n,new e.Uniform(p)),f+=`uniform float columnSize`+n+`; uniform highp sampler2DShadow columnDepth`+n+`; uniform mat4 columnVP`+n+`; uniform vec3 columnP`+n+`,columnRGB`+n+`; uniform vec4 columnLobe`+n+`;
`,m+=`if (columnRGB`+n+`.r>0.) light+=through(columnDepth`+n+`,columnVP`+n+`,columnP`+n+`,columnLobe`+n+`,dir,stop,columnSize`+n+`)*columnRGB`+n+`;
`,()=>{let e=a.value;s.radius=e&&!r?2.4:o,g.value=r?.0204*.0204:e?.003025:n?.012:.154,p.set(Math.cos(t.angle),Math.cos((1-t.penumbra)*t.angle),s.radius,1/t.distance),h.value=t.shadow.map?.depthTexture;let u=(n<4||e||r)&&i()&&t.visible&&t.castShadow&&h.value&&c.intersectsSphere(s);l.copy(t.color).multiplyScalar(u?t.intensity*(n||e?.0023:.00105)/(4*Math.PI):0)}}),g=new O(`Practical lights · suspended dust`,`
    uniform mat4 inverseClip;
    uniform vec3 observer;
    uniform float earlyVeil;

  ${n}
${p}

    ${f}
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
    void mainImage(const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor) {
      vec4 p=inverseClip*vec4(uv*2.-1.,depth*2.-1.,1.);
      vec3 ray=p.xyz/p.w-observer;
      float stop=length(ray);
      vec3 dir=ray/max(stop,.0001);
      vec3 light=vec3(0.);
      ${m}
      outputColor=vec4(inputColor.rgb+light,inputColor.a);
    }
  `,{attributes:b.DEPTH,blendFunction:y.SRC,uniforms:d});return g.update=()=>{s.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),c.setFromProjectionMatrix(s),u.value.setFromMatrixPosition(t.matrixWorld),l.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse);for(let e of h)e()},g}function $(e,t){let n=e.domElement?.ownerDocument?.defaultView??globalThis;return(t||n.matchMedia?.(`(hover: none), (pointer: coarse)`)?.matches!==!0)&&e.extensions.has(`EXT_color_buffer_float`)?2:0}function Ce(e,t,n,r,i,a,o,s,c,l={value:!1},u,d=!1){let f=n.autoClear,p=n.toneMapping,m=d?0:$(n,s),h=new te(n,{frameBufferType:e.HalfFloatType,multisampling:m});n.toneMapping=e.NoToneMapping,h.addPass(new _(t,r));let g={distanceAttenuation:.74,color:i.color.clone().multiplyScalar(i.intensity/Math.PI),resolutionScale:.36,adaptiveSteps:{stepSize:.145,minSteps:12,maxSteps:72},blur:{kernelSize:S.VERY_SMALL,variance:.065},upsampleQuality:H.LOW,gammaCorrection:!1},b=new e.Color,x=new e.Vector3,C,w,T=.155,D={},O=s&&new ne({mipmapBlur:!0,radius:.53,intensity:T,blendFunction:y.ADD,luminanceThreshold:1.1,luminanceSmoothing:.24});if(O){let e=O.luminancePass.fullscreenMaterial,t=`vec4 texel=texture2D(inputBuffer,vUv);`;e.fragmentShader.includes(t)&&(e.fragmentShader=e.fragmentShader.replace(t,`vec4 texel=texture2D(inputBuffer,vUv);
        if(any(isnan(texel))||any(isinf(texel)))texel=vec4(0.);
      `))}let k=!0,A=s&&Se(e,r,a,()=>k,l,ie(t).earlyVeil),j=oe(e,r,s),M=s?[j,A,O]:[j],N=new E(r,j.projection,...M,o.effect(),new se({mode:ee.ACES_FILMIC})),P=new re;P.minEdgeThreshold=.008,P.subpixelQuality=.67;let F=new E(r,P);return h.addPass(N),h.addPass(F),h.outputBuffer.samples=0,h.outputBuffer.depthTexture=null,h.outputBuffer.depthBuffer=!1,{setSmoothing(e){F.enabled=e,N.renderToScreen=!e},pickUV:(e,t)=>j.pickUV(e,t),prepare(e=t){let i=n.getRenderTarget(),a=n.getActiveCubeFace(),o=n.getActiveMipmapLevel();try{return n.setRenderTarget(h.inputBuffer),n.compileAsync(e,r,t)}finally{n.setRenderTarget(i,a,o)}},render(t,n=!0,a=!1){j.steady=a;let o=u?.();if(ae(o?.visual?.()??o,a,D),j.setEjection(D),O&&(O.intensity=T+(D.tuned?.88:.65)*D.bloom,O.luminanceMaterial.threshold=1.1-.62*Math.min(1,D.bloom)),!s)return h.render(t);k=n;let{x:d,z:f}=r.position,p=Math.max(d-v.main.maxX,f-v.main.maxZ,v.main.minZ-f),m=1-e.MathUtils.smoothstep(p,-.75,1.8),_=J+Y*m;if(x.subVectors(i.position,i.target.position).normalize(),b.copy(i.color).multiplyScalar(i.intensity*Math.SQRT1_2/Math.PI),!C||Math.abs(_-g.density)>5e-5||!g.color.equals(b)){if(g.color.copy(b),g.density=_,g.maxDensity=X+Z*m,C)C.setParams(g);else{C=new ve(i,r,g);let e=c?.();xe(C,e,x,l),w=Q(C,i.shadow,e),h.addPass(C,1)}}C.enabled=k&&i.visible&&i.intensity>0,h.render(t)},resize(e,t){h.setSize(e,t,!1)},dispose(){w?.(),h.dispose(),n.autoClear=f,n.toneMapping=p}}}export{be as eyeMeter,Ce as lightTransport,Q as reuseKeyDepth,$ as transportSamples};