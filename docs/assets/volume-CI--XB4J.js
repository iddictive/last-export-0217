import{$ as e,At as t,B as n,Ct as r,Dt as i,Et as a,F as o,G as s,Gt as c,H as l,Ht as u,It as d,J as f,Jt as p,K as m,Kt as h,L as g,Lt as _,N as v,Nt as y,Ot as b,P as x,Pt as S,Q as C,R as w,St as T,Tt as E,U as D,Ut as O,V as ee,W as k,X as A,Y as te,Z as j,at as M,ct as N,dt as P,et as F,ft as I,j as L,pt as R,q as ne,qt as z,st as re,tt as B,z as V,zt as H}from"./main-9PypPh5V.js";var U=class extends T{updateProjectionMatrix(){}},ie=`uniform sampler2D tInput;uniform vec2 resolution;uniform float bSigma;varying vec2 vUv;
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
}`,ae=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,W=1,oe=class extends u{constructor(e){super({uniforms:{tInput:{value:e},resolution:{value:new h(e.image.width*W,e.image.height*W)},bSigma:{value:0}},defines:{KSIZE_ENUM:A.SMALL},depthWrite:!1,depthTest:!1,vertexShader:ae,fragmentShader:ie})}},se=class extends j{constructor(e){super(`BilateralFilterPass`,void 0,new U),this.needsSwap=!1,this.material=new oe(e),this.fullscreenMaterial=this.material}setSize(e,t){this.material.uniforms.resolution.value.set(e,t)}render(e,t,n,r,i){e.setRenderTarget(n),e.render(this.scene,this.camera)}updateUniforms(e){this.material.uniforms.bSigma.value=e.variance,this.material.defines.KSIZE_ENUM=e.kernelSize}updateDebugSteps(e){let t=this.material.defines.DEBUG_STEPS!==void 0;e&&!t?(this.material.defines.DEBUG_STEPS=``,this.material.needsUpdate=!0):!e&&t&&(delete this.material.defines.DEBUG_STEPS,this.material.needsUpdate=!0)}dispose(){this.material.dispose(),super.dispose()}},ce=`#include <common>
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
if(gammaCorrection){gl_FragColor=LinearTosRGB_(gl_FragColor);}}`,le=class extends u{constructor({godrays:e,color:t,camera:n,gammaCorrection:r,upsampleQuality:i}){let a={godrays:{value:e},sceneDiffuse:{value:null},sceneDepth:{value:null},near:{value:.1},far:{value:1e3},color:{value:t},resolution:{value:new h(1,1)},godraysResolution:{value:new h(1,1)},gammaCorrection:{value:1}},o=+(i>=1);super({name:`GodraysCompositorMaterial`,uniforms:a,depthWrite:!1,depthTest:!1,fragmentShader:ce,vertexShader:ae,defines:{JBU_EXTENT:String(o),JBU_SPATIAL_SIGMA:(o===1?1:.5).toFixed(1),JBU_DEPTH_SIGMA:`0.02`}}),this.updateUniforms(t,r,n.near,n.far)}updateUniforms(e,t,n,r){this.uniforms.color.value=e,this.uniforms.near.value=n,this.uniforms.far.value=r,this.uniforms.gammaCorrection.value=+!!t}setSize(e,t){this.uniforms.resolution.value.set(e,t)}setGodraysResolution(e,t){this.uniforms.godraysResolution.value.set(e,t)}},ue=class extends j{constructor(e){super(`GodraysCompositorPass`,void 0,new U),this.depthCopyTarget=null,this.fullscreenMaterial=new le(e),this.sceneCamera=e.camera}updateUniforms(e){this.fullscreenMaterial.updateUniforms(e.color,e.gammaCorrection,this.sceneCamera.near,this.sceneCamera.far)}updateDebugSteps(e){let t=this.fullscreenMaterial,n=t.defines.DEBUG_STEPS!==void 0;e&&!n?(t.defines.DEBUG_STEPS=``,t.needsUpdate=!0):!e&&n&&(delete t.defines.DEBUG_STEPS,t.needsUpdate=!0)}updateUpsampleQuality(e){let t=this.fullscreenMaterial,n=+(e>=1),r=n===1?1:.5;t.defines.JBU_EXTENT!==String(n)&&(t.defines.JBU_EXTENT=String(n),t.defines.JBU_SPATIAL_SIGMA=r.toFixed(1),t.needsUpdate=!0)}maybeInitDepthCopyTarget(e,t){var n;this.depthCopyTarget&&this.depthCopyTarget.width===e&&this.depthCopyTarget.height===t||((n=this.depthCopyTarget)==null||n.dispose(),this.depthCopyTarget=new p(e,t),this.depthCopyTarget.depthTexture=new a(e,t,c),this.depthCopyTarget.depthTexture.format=E,this.depthCopyTarget.depthTexture.compareFunction=null,this.depthCopyTarget.depthTexture.minFilter=S,this.depthCopyTarget.depthTexture.magFilter=S)}blitDepthTexture(e,t){let n=e.getContext(),r=e.properties.get(t).__webglFramebuffer,i=e.properties.get(this.depthCopyTarget)?.__webglFramebuffer;if(i||=(e.setRenderTarget(this.depthCopyTarget),e.clear(),e.setRenderTarget(null),e.properties.get(this.depthCopyTarget).__webglFramebuffer),!r||!i)return;let a=t.width,o=t.height;n.bindFramebuffer(n.READ_FRAMEBUFFER,r),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,i),n.blitFramebuffer(0,0,a,o,0,0,a,o,n.DEPTH_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null)}render(e,t,n,r,i){this.fullscreenMaterial.uniforms.sceneDiffuse.value=t.texture;let a=this.fullscreenMaterial.uniforms.sceneDepth.value;a&&n&&n.depthTexture&&a===n.depthTexture&&(this.maybeInitDepthCopyTarget(n.width,n.height),this.blitDepthTexture(e,n),this.fullscreenMaterial.uniforms.sceneDepth.value=this.depthCopyTarget.depthTexture),e.setRenderTarget(n),e.render(this.scene,this.camera),this.fullscreenMaterial.uniforms.sceneDepth.value=a}setDepthTexture(e,t){if(t&&t!==3200)throw Error(`Only BasicDepthPacking is supported`);this.fullscreenMaterial.uniforms.sceneDepth.value=e}setSize(e,t){this.fullscreenMaterial.setSize(e,t)}setGodraysResolution(e,t){this.fullscreenMaterial.setGodraysResolution(e,t)}},de=`varying vec2 vUv;varying vec3 vWorldRay;uniform sampler2D sceneDepth;uniform vec3 lightPos;uniform vec3 cameraPos;uniform vec2 resolution;uniform mat4 cameraProjectionMatrixInv;uniform mat4 cameraMatrixWorld;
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
}`,fe=`varying vec2 vUv;varying vec3 vWorldRay;uniform mat4 cameraProjectionMatrixInv;uniform mat4 cameraMatrixWorld;void main(){vec2 ndcXY=position.xy;vUv=ndcXY*0.5+0.5;vec3 viewRay=vec3(cameraProjectionMatrixInv[0][0]*ndcXY.x+cameraProjectionMatrixInv[3][0],cameraProjectionMatrixInv[1][1]*ndcXY.y+cameraProjectionMatrixInv[3][1],cameraProjectionMatrixInv[3][2]);vWorldRay=mat3(cameraMatrixWorld)*viewRay;gl_Position=vec4(ndcXY,1.0,1.0);}`,pe=class extends u{constructor(e){let t={density:{value:1/128},maxDensity:{value:.5},distanceAttenuation:{value:2},sceneDepth:{value:null},lightPos:{value:new z(0,0,0)},cameraPos:{value:new z(0,0,0)},resolution:{value:new h(1,1)},premultipliedLightCameraMatrix:{value:new y},cameraProjectionMatrixInv:{value:new y},cameraMatrixWorld:{value:new y},shadowMap:{value:null},texelSizeY:{value:1},lightCameraNear:{value:.1},lightCameraFar:{value:1e3},near:{value:.1},far:{value:1e3},fNormals:{value:G.map(()=>new z)},fConstants:{value:G.map(()=>0)},raymarchSteps:{value:60},raymarchStepSize:{value:0},minSteps:{value:8},maxSteps:{value:125},shadowTexelWorldSize:{value:0}},n={};e instanceof _||e.isPointLight?n.IS_POINT_LIGHT=``:(e instanceof i||e.isDirectionalLight)&&(n.IS_DIRECTIONAL_LIGHT=``),n.USE_UNPACKED_DEPTH=``,super({name:`GodraysMaterial`,uniforms:t,depthWrite:!1,depthTest:!1,fragmentShader:de,vertexShader:fe,defines:n})}},G=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],me=G.map(()=>new d),K=new z,q=new z,J=new z,Y=new b,X=new y,he=class extends j{constructor(e,t){super(`GodraysPass`,void 0,new U),this.shadowMapSet=!1,this.lightWorldPos=new z,this.needsDepthCopy=!1,this.depthCopyTarget=null,this.originalShadowMap=null,this.props=e,this.lastParams=t,this.material=new pe(e.light),this.updateUniforms(e,t),this.fullscreenMaterial=this.material}setSize(e,t){this.material.uniforms.resolution.value.set(e,t),this.material.uniforms.near.value=this.props.camera.near,this.material.uniforms.far.value=this.props.camera.far}render(e,t,n,r,i){!this.shadowMapSet&&this.props.light.shadow.map?.texture&&(this.updateUniforms(this.props,this.lastParams),this.shadowMapSet=!0,this.checkForDepthCopy(e)),this.updateLightParams(this.props),this.needsDepthCopy&&this.originalShadowMap&&this.depthCopyTarget&&(this.copyDepthTexture(e),this.material.uniforms.shadowMap.value=this.depthCopyTarget.depthTexture),e.setRenderTarget(n),e.render(this.scene,this.camera),this.needsDepthCopy&&this.originalShadowMap&&(this.material.uniforms.shadowMap.value=this.originalShadowMap)}copyDepthTexture(e){let t=e.getContext(),n=this.props.light.shadow,r=e.properties.get(n.map).__webglFramebuffer,i=e.properties.get(this.depthCopyTarget)?.__webglFramebuffer;if(i||=(e.setRenderTarget(this.depthCopyTarget),e.clear(),e.setRenderTarget(null),e.properties.get(this.depthCopyTarget).__webglFramebuffer),!r||!i)return;let a=n.map.width,o=n.map.height;t.bindFramebuffer(t.READ_FRAMEBUFFER,r),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,i),t.blitFramebuffer(0,0,a,o,0,0,a,o,t.DEPTH_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)}checkForDepthCopy(e){let t=this.props.light;if(!(t instanceof i||t.isDirectionalLight||t instanceof O||t.isSpotLight)){this.needsDepthCopy=!1;return}let n=t.shadow.map?.depthTexture;if(n&&n.compareFunction!==null){this.needsDepthCopy=!0,this.originalShadowMap=n;let e=t.shadow.mapSize;this.depthCopyTarget=new p(e.x,e.y),this.depthCopyTarget.depthTexture=new a(e.x,e.y,c),this.depthCopyTarget.depthTexture.format=E,this.depthCopyTarget.depthTexture.compareFunction=null,this.depthCopyTarget.depthTexture.minFilter=S,this.depthCopyTarget.depthTexture.magFilter=S}else this.needsDepthCopy=!1,this.originalShadowMap=null}setDepthTexture(e,t){if(this.material.uniforms.sceneDepth.value=e,t&&t!==3200)throw Error(`Only BasicDepthPacking is supported`)}computeEffectiveMaxDist(e,t){return t<=0?e:Math.min(e,e*(1-.005**(1/t)))}updateLightParams({light:e}){e.getWorldPosition(this.lightWorldPos);let t=this.material.uniforms;if(t.premultipliedLightCameraMatrix.value.multiplyMatrices(e.shadow.camera.projectionMatrix,e.shadow.camera.matrixWorldInverse),e instanceof _||e.isPointLight){let n=this.computeEffectiveMaxDist(t.lightCameraFar.value,t.distanceAttenuation.value);for(let r=0;r<G.length;r+=1){let i=G[r],a=me[r];K.copy(e.position),K.addScaledVector(i,n),a.setFromNormalAndCoplanarPoint(i,K),t.fNormals.value[r].copy(a.normal),t.fConstants.value[r]=a.constant}t.shadowTexelWorldSize.value=2*t.lightCameraFar.value/e.shadow.mapSize.x}else if(e instanceof i||e.isDirectionalLight){let n=e.shadow.camera;X.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Y.setFromProjectionMatrix(X,n.coordinateSystem,n.reversedDepth);let r=this.computeEffectiveMaxDist(t.lightCameraFar.value,t.distanceAttenuation.value);r<t.lightCameraFar.value&&(e.shadow.camera.getWorldDirection(q),e.shadow.camera.getWorldPosition(J),K.copy(J).addScaledVector(q,r),q.negate(),Y.planes[4].setFromNormalAndCoplanarPoint(q,K));for(let e=0;e<6;e+=1){let n=Y.planes[e];t.fNormals.value[e].copy(n.normal).multiplyScalar(-1),t.fConstants.value[e]=n.constant*-1}t.shadowTexelWorldSize.value=(n.right-n.left)/e.shadow.mapSize.x}}updateUniforms({light:e,camera:t},n){let r=e.shadow;if(!r)throw Error(`Light used for godrays must have shadow`);let a=r.map?.texture??null,o=r.map?.depthTexture;o&&(e instanceof i||e.isDirectionalLight||o.isCubeDepthTexture)&&(a=o);let s=r.map?.height??1,c=!!a?.isCubeTexture;this.toggleDefine(`USE_CUBE_SHADOWMAP`,c),this.toggleDefine(`USE_CUBE_SHADOW_SAMPLER`,c&&a.compareFunction!=null);let l=this.material.uniforms;l.density.value=n.density,l.maxDensity.value=n.maxDensity,l.lightPos.value=this.lightWorldPos,l.cameraPos.value=t.position,l.cameraProjectionMatrixInv.value=t.projectionMatrixInverse,l.cameraMatrixWorld.value=t.matrixWorld,l.shadowMap.value=a,l.texelSizeY.value=1/(s*2),l.lightCameraNear.value=r?.camera.near??.1,l.lightCameraFar.value=r?.camera.far??1e3,l.near.value=t.near,l.far.value=t.far,l.distanceAttenuation.value=n.distanceAttenuation,l.raymarchSteps.value=n.raymarchSteps,n.adaptiveSteps?(l.raymarchStepSize.value=n.adaptiveSteps.stepSize,l.minSteps.value=n.adaptiveSteps.minSteps??8,l.maxSteps.value=n.adaptiveSteps.maxSteps??125):l.raymarchStepSize.value=0,this.toggleDefine(`DEBUG_STEPS`,!!n.debugSteps)}toggleDefine(e,t){t!==(this.material.defines[e]!==void 0)&&(t?this.material.defines[e]=``:delete this.material.defines[e],this.material.needsUpdate=!0)}},ge=(e=>(e[e.LOW=0]=`LOW`,e[e.HIGH=1]=`HIGH`,e))(ge||{}),_e={density:1/128,maxDensity:.5,distanceAttenuation:2,color:new r(0xffffff),raymarchSteps:60,blur:!0,gammaCorrection:!0,resolutionScale:.5,upsampleQuality:1},ve=e=>{if(`raymarchSteps`in e&&`adaptiveSteps`in e)throw Error(`Cannot specify both raymarchSteps and adaptiveSteps`);return{..._e,...e,color:new r(e.color??_e.color)}},ye={variance:.1,kernelSize:A.SMALL},be=e=>typeof e==`boolean`?{...ye}:{...ye,...e},xe=class extends j{constructor(e,n,r={}){super(`GodraysPass`,void 0,new U),this.depthTexture=null,this.depthPacking=null,this.lastWidth=1,this.lastHeight=1,this.godraysRenderTarget=new p(1,1,{minFilter:S,magFilter:S,format:H,type:t,generateMipmaps:!1}),this.enableBlurPass=!0,this.blurPass=null,this.blurRenderTarget=null,this.props={light:e,camera:n};let i=ve(r);this.lastParams=i,this.illumPass=new he(this.props,i),this.illumPass.needsDepthTexture=!0,this.compositorPass=new ue({godrays:this.godraysRenderTarget.texture,color:i.color,camera:n,gammaCorrection:i.gammaCorrection,upsampleQuality:i.upsampleQuality}),this.compositorPass.needsDepthTexture=!0,this.needsDepthTexture=!0,this.setParams(r)}setParams(e){let t=this.lastParams.resolutionScale,n=ve(e);if(this.lastParams=n,this.illumPass.updateUniforms(this.props,n),this.compositorPass.updateUniforms(n),this.compositorPass.updateUpsampleQuality(n.upsampleQuality),this.compositorPass.updateDebugSteps(!!n.debugSteps),n.resolutionScale!==t&&this.setSize(this.lastWidth,this.lastHeight),this.enableBlurPass=!!n.blur,n.blur&&this.blurPass){let e=be(n.blur);this.blurPass.material.defines.KSIZE_ENUM!==e.kernelSize&&(this.blurPass.dispose(),this.maybeInitBlur(this.godraysRenderTarget.texture)),this.blurPass.updateUniforms(e),this.blurPass.updateDebugSteps(!!n.debugSteps)}}maybeInitBlur(e){if(!this.blurPass){this.blurPass=new se(e);let t=be(this.lastParams.blur);this.blurPass.updateUniforms(t),this.blurPass.updateDebugSteps(!!this.lastParams.debugSteps),this.depthTexture&&this.blurPass.setDepthTexture(this.depthTexture,this.depthPacking??void 0)}this.blurRenderTarget||=new p(Math.ceil(this.godraysRenderTarget.width*W),Math.ceil(this.godraysRenderTarget.height*W),{minFilter:S,magFilter:S,format:H,type:t,generateMipmaps:!1})}render(e,t,n,r,i){this.illumPass.render(e,t,this.godraysRenderTarget),this.enableBlurPass?(this.maybeInitBlur(this.godraysRenderTarget.texture),this.blurPass.render(e,this.godraysRenderTarget,this.blurRenderTarget),this.compositorPass.fullscreenMaterial.uniforms.godrays.value=this.blurRenderTarget.texture):this.compositorPass.fullscreenMaterial.uniforms.godrays.value=this.godraysRenderTarget.texture,this.compositorPass.render(e,t,this.renderToScreen?null:n)}setDepthTexture(e,t){this.illumPass.setDepthTexture(e,t),this.compositorPass.setDepthTexture(e,t),this.depthTexture=e,this.depthPacking=t}setSize(e,t){var n,r;this.lastWidth=e,this.lastHeight=t;let i=this.lastParams.resolutionScale,a=Math.ceil(e*i),o=Math.ceil(t*i);this.godraysRenderTarget.setSize(a,o),this.illumPass.setSize(a,o),this.compositorPass.setSize(e,t),this.compositorPass.setGodraysResolution(a,o),(n=this.blurPass)==null||n.setSize(a,o),(r=this.blurRenderTarget)==null||r.setSize(Math.ceil(a*W),Math.ceil(o*W))}dispose(){var e;this.godraysRenderTarget.dispose(),this.illumPass.dispose(),this.compositorPass.dispose(),(e=this.blurPass)==null||e.dispose(),super.dispose()}};function Se(t){let n=t.ShaderChunk?.tonemapping_pars_fragment??``,r=n.indexOf(`vec3 RRTAndODTFit(`),i=n.indexOf(`vec3 ACESFilmicToneMapping(`),a=n.indexOf(`
}`,r),o=n.indexOf(`
}`,i),c=n.slice(r,a+2),l=n.slice(i,o+2),u=` - 0.000090537`;if(t.REVISION!==`187`||r<0||i<=a||o<=i||c.indexOf(u)<0||c.indexOf(u)!==c.lastIndexOf(u)||!l.includes(`RRTAndODTFit( color )`))return new e({mode:F.ACES_FILMIC});let d=(`uniform float toneMappingExposure;
`+c.replace(u,``)+`
`+l).replaceAll(`RRTAndODTFit`,`sceneBlackNormalizedFit`).replace(`ACESFilmicToneMapping`,`sceneDisplayCurve`);return new s(`SceneToneMap`,d+`
    void mainImage(const in vec4 c,const in vec2 uv,out vec4 outColor) {
      outColor=vec4(sceneDisplayCurve(c.rgb),c.a);
    }
  `,{blendFunction:D.SRC})}var Ce=.0027,we=.075,Te=.029,Z=.17,Ee=.025;function De(e){if(!e?.isShaderMaterial||typeof e.fragmentShader!=`string`)return!1;let t=e.fragmentShader.replace(`#include <dithering_fragment>`,``),n=[[`float spatialW=exp(-dot(d,d)/(2.0*JBU_SPATIAL_SIGMA*JBU_SPATIAL_SIGMA));`,`vec2 support=1.0-smoothstep(vec2(0.0),vec2(1.0),abs(d));float spatialW=support.x*support.y;`],[`totalWeight>0.0?totalIllum/totalWeight:0.0`,`totalIllum/max(totalWeight,0.15)`],[`mix(diffuse.rgb,color,bestChoice)`,`diffuse.rgb+max(color,vec3(0.0))*clamp(bestChoice,0.0,1.0)`]],r=t;for(let[i,[a,o]]of n.entries()){let n=i===0?2:1;if(r.split(a).length!==1+n)return e.fragmentShader=t,!1;r=r.replaceAll(a,o)}return e.fragmentShader=r,!0}function Oe(e,t,r,i){De(e.compositorPass?.fullscreenMaterial);let a=e.illumPass?.fullscreenMaterial,o=a?.fragmentShader;if(!a?.isShaderMaterial||typeof o!=`string`)return;let s=[[`float sdPlane(`,n+V+`
uniform vec3 dustSource; uniform bool belowLantern;
float sdPlane(`],[`float densityFactor=rayLength*density;`,`
      vec2 workshop = workshopSpan(startPos, worldPos-startPos);
      float upperLimit = ${Te} + ${Z} * (workshop.y-workshop.x);
      float densityFactor = rayLength * ${Ce};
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
      float scattering=phase*exp(-${Ee}*(dustPath+pathToPane));
      float screen=belowLantern?1.:roofTransmission(samplePos);
      float falloff=pow(max(0.,1.-shadowInfo.y/lightCameraFar),distanceAttenuation);
      if(belowLantern)scattering=falloff;
      illum += shadowAmount * screen * (densityFactor * falloff + rayLength * ${we} * coverage * scattering);
    `],[`clamp(1.0-exp(-illum),0.0,maxDensity)`,`clamp(1.0-exp(-illum),0.0,upperLimit)`]];for(let[e,t]of s){let n=o.indexOf(e);if(n<0||n!==o.lastIndexOf(e))return;o=o.replace(e,t)}a.uniforms.belowLantern=i,a.uniforms.dustSource={value:r},t&&(a.uniforms.stockOrigin=t.origin,a.uniforms.stockSlopes=t.slopes,a.uniforms.stockGrid=t.fieldMap,o=o.replace(`float sdPlane(`,`uniform highp sampler3D stockGrid;
`+B+`
float sdPlane(`).replace(`float shadowAmount=1.0-shadowInfo.x;`,`float shadowAmount=(1.0-shadowInfo.x)*carriageSun(samplePos);`)),a.fragmentShader=o}function Q(e,t){let n=t?.texture;return!t?.depthTexture?.isDepthTexture||t.samples!==0||t.textures.length!==1||n?.format!==e.RGBAFormat||n.type!==e.UnsignedByteType?!1:(n.format=e.RedFormat,!0)}function ke(e,t,n,r){let i=e.illumPass,a=i?.copyDepthTexture,o=t.updateMatrices,s=!!n&&typeof o==`function`;if(typeof a!=`function`||!s&&!r)return;let c,l;function u(...e){return c=l=null,o.apply(this,e)}return s&&(t.updateMatrices=u),i.copyDepthTexture=function(e){let n=t.map,i=this.depthCopyTarget;if(r&&i&&!e.properties.get(i).__webglFramebuffer&&Q(r,i),!s||!n||!i||t.autoUpdate||t.needsUpdate||t.updateMatrices!==u)return c=l=null,a.call(this,e);let o=e.properties.get(n).__webglFramebuffer,d=e.properties.get(i).__webglFramebuffer;o&&d&&o===c&&d===l||(c=l=null,a.call(this,e),c=o,l=e.properties.get(i).__webglFramebuffer)},()=>{i.copyDepthTexture=a,t.updateMatrices===u&&(t.updateMatrices=o)}}function Ae(e,t,n,r,i,a,o){let c=new e.Matrix4,l=new e.Frustum,u=new e.Uniform(new e.Matrix4),d=new e.Uniform(new e.Vector3),f=new Map([[`inverseClip`,u],[`observer`,d],[`earlyVeil`,a]]),p=``,h=``,g=n.map((t,n)=>{let a=n===6,o=a?3.2:n?2.4:3.6,s=new e.Sphere(t.position,o),c=new e.Color,u=t.position,d=new e.Vector4(Math.cos(t.angle),Math.cos((1-t.penumbra)*t.angle),o,1/t.distance),m=new e.Uniform(null),g=new e.Uniform(.012);return f.set(`columnSize`+n,g),f.set(`columnDepth`+n,m),f.set(`columnVP`+n,new e.Uniform(t.shadow.matrix)),f.set(`columnRGB`+n,new e.Uniform(c)),f.set(`columnP`+n,new e.Uniform(u)),f.set(`columnLobe`+n,new e.Uniform(d)),p+=`uniform float columnSize`+n+`; uniform highp sampler2DShadow columnDepth`+n+`; uniform mat4 columnVP`+n+`; uniform vec3 columnP`+n+`,columnRGB`+n+`; uniform vec4 columnLobe`+n+`;
`,h+=`if (columnRGB`+n+`.r>0.) light+=through(columnDepth`+n+`,columnVP`+n+`,columnP`+n+`,columnLobe`+n+`,dir,stop,columnSize`+n+`)*columnRGB`+n+`;
`,()=>{let e=i.value;s.radius=e&&!a?2.4:o,g.value=a?.0204*.0204:e?.003025:n?.012:.154,d.set(Math.cos(t.angle),Math.cos((1-t.penumbra)*t.angle),s.radius,1/t.distance),m.value=t.shadow.map?.depthTexture;let u=(n<4||e||a)&&r()&&t.visible&&t.castShadow&&m.value&&l.intersectsSphere(s);c.copy(t.color).multiplyScalar(u?t.intensity*(n||e?.0023:.00105)/(4*Math.PI):0)}}),_=Array.from({length:5},()=>new e.Sphere),v=Array.from({length:5},(t,n)=>{let r=new e.Vector3,i=new e.Vector3(0,0,1),a=new e.Color,o=new e.Vector4(.9,.98,16,1/16),s=new e.Vector2(.014,+(n<2));return f.set(`extP`+n,new e.Uniform(r)),f.set(`extAxis`+n,new e.Uniform(i)),f.set(`extRGB`+n,new e.Uniform(a)),f.set(`extLobe`+n,new e.Uniform(o)),f.set(`extMeta`+n,new e.Uniform(s)),p+=`uniform vec3 extP${n},extAxis${n},extRGB${n}; uniform vec4 extLobe${n}; uniform vec2 extMeta${n};\n`,h+=`if (extRGB${n}.r>0.) light+=throughExteriorCone(extP${n},extAxis${n},extLobe${n},dir,stop,extMeta${n}.x,extMeta${n}.y)*extRGB${n};\n`,{p:r,axis:i,rgb:a,lobe:o,meta:s}}),y=null,b=null,x=null,S=null,C=null,w=null,T=new e.Vector3,E=new e.Vector3,O=new e.Quaternion;function ee(){for(let e of v)e.rgb.setScalar(0);if(!o||i.value||!r())return;y??=o.getObjectByName(N(-1)),b??=o.getObjectByName(N(1));let e=[y,b];for(let t=0;t<2;t++){let n=e[t],r=v[t];if(!n||!n.visible||n.intensity<=.5)continue;let i=Math.min(n.distance||18.875,20);if(r.p.copy(n.position),r.axis.copy(n.target.position).sub(n.position).normalize(),_[t].center.copy(r.p).addScaledVector(r.axis,i*.48),_[t].radius=i*.58,!l.intersectsSphere(_[t]))continue;let a=n.angle,o=a*(1-(n.penumbra??.68)*.72);r.lobe.set(Math.cos(a),Math.cos(o),i,1/i),r.meta.set(.0135,1),r.rgb.copy(n.color).multiplyScalar(n.intensity*re/(4*Math.PI))}if(C??=o.getObjectByName(`Bay 18 · service pit`),C?.visible&&(x??=C.getObjectByName(`Bay 18 · Honda S800`),x&&!S&&x.traverse(e=>{e.isMesh&&e.material?.name===`hedlights_ON`&&(S=e.material)}),x&&S&&S.emissiveIntensity>1)){x.getWorldQuaternion(O),E.set(0,-.11,1).normalize().applyQuaternion(O).normalize();let e=8.5;for(let t=0;t<2;t++){let n=v[2+t],r=t?1:-1;T.set(r*.56,.63,1.62).applyMatrix4(x.matrixWorld),n.p.copy(T),n.axis.copy(E),_[2+t].center.copy(T).addScaledVector(E,e*.45),_[2+t].radius=e*.6,l.intersectsSphere(_[2+t])&&(n.lobe.set(Math.cos(.44),Math.cos(.16),e,1/e),n.meta.set(.011,0),n.rgb.setHex(0xffcf8b).multiplyScalar(.0185))}}if(w??=o.getObjectByName(`Pilot launch`),w?.visible&&w.parent?.visible){w.updateWorldMatrix(!0,!1),w.getWorldQuaternion(O),T.set(0,2.54,2.08).applyMatrix4(w.matrixWorld),E.set(0,-.16,1).normalize().applyQuaternion(O).normalize();let e=14.5,t=v[4];_[4].center.copy(T).addScaledVector(E,e*.45),_[4].radius=e*.58,l.intersectsSphere(_[4])&&(t.p.copy(T),t.axis.copy(E),t.lobe.set(Math.cos(.34),Math.cos(.12),e,1/e),t.meta.set(.018,0),t.rgb.setHex(0xffe1b0).multiplyScalar(.0135))}}let k=new s(`Practical lights · suspended dust`,`
    uniform mat4 inverseClip;
    uniform vec3 observer;
    uniform float earlyVeil;

  ${R}
${I}

    ${p}
    ${M}
    void mainImage(const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor) {
      vec4 p=inverseClip*vec4(uv*2.-1.,depth*2.-1.,1.);
      vec3 ray=p.xyz/p.w-observer;
      float stop=length(ray);
      vec3 dir=ray/max(stop,.0001);
      vec3 light=vec3(0.);
      ${h}
      outputColor=vec4(inputColor.rgb+light,inputColor.a);
    }
  `,{attributes:m.DEPTH,blendFunction:D.SRC,uniforms:f});return k.update=()=>{c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),l.setFromProjectionMatrix(c),d.value.setFromMatrixPosition(t.matrixWorld),u.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse);for(let e of g)e();ee()},k}function je(e){let t=e?.luminancePass?.fullscreenMaterial,n=`vec4 texel=texture2D(inputBuffer,vUv);`,r=`gl_FragColor=texel*mask;`,i=`outputColor=texture2D(map,uv)*intensity;`,a=e?.getFragmentShader?.();if(!t?.fragmentShader?.includes(n))return!1;let o=t.fragmentShader.replace(n,`vec4 texel=texture2D(inputBuffer,vUv);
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
  `)),t.fragmentShader=o,!0)}function $(e,t){let n=e.domElement?.ownerDocument?.defaultView??globalThis;if(!t&&n.matchMedia?.(`(hover: none), (pointer: coarse)`)?.matches===!0||!e.extensions.has(`EXT_color_buffer_float`))return 0;let r=e.getContext(),i=e=>r.getInternalformatParameter(r.RENDERBUFFER,e,r.SAMPLES);return i(r.RGBA16F)?.includes(2)&&i(r.DEPTH_COMPONENT32F)?.includes(2)?2:0}function Me(e,t,n,r,i,a,s,c,u,d={value:!1},p,m=!1){let h=n.autoClear,_=n.toneMapping,y=m?0:$(n,c),b=new ne(n,{frameBufferType:e.HalfFloatType,multisampling:y});n.toneMapping=e.NoToneMapping,b.addPass(new C(t,r));let S={distanceAttenuation:.74,color:i.color.clone().multiplyScalar(i.intensity/Math.PI),resolutionScale:.36,adaptiveSteps:{stepSize:.145,minSteps:12,maxSteps:72},blur:{kernelSize:A.VERY_SMALL,variance:.065},upsampleQuality:ge.LOW,gammaCorrection:!1},T=new e.Color,E=new e.Vector3,O,j,M=.175,N=.98,F={},I=c&&new k({mipmapBlur:!0,radius:.53,intensity:M,blendFunction:D.ADD,luminanceThreshold:N,luminanceSmoothing:.24});I&&je(I);let L=!0,R=c&&Ae(e,r,a,()=>L,d,w(t).earlyVeil,t),z=l(e,r,c),re=c?[z,R,I]:[z],B=new f(r,z.projection,...re,s.effect(),Se(e)),V=new te;V.minEdgeThreshold=.008,V.subpixelQuality=.67;let H=new f(r,V);return b.addPass(B),b.addPass(H),b.outputBuffer.samples=0,b.outputBuffer.depthTexture=null,b.outputBuffer.depthBuffer=!1,Q(e,b.depthRenderTarget),{setSmoothing(e){H.enabled=e,B.renderToScreen=!e},pickUV:(e,t)=>z.pickUV(e,t),prepare(e,i=r){let a=n.getRenderTarget(),o=n.getActiveCubeFace(),s=n.getActiveMipmapLevel();try{return n.setRenderTarget(b.inputBuffer),n.compileAsync(e??v(t,i),i,t)}finally{n.setRenderTarget(a,o,s)}},async prepareOpeningTurns(e,i,a=!0){let s,c,l;if(a&&!n.getContext().isContextLost()&&(s=o(t,r,i),c=r.projectionMatrix.clone(),l=r.matrixWorld.clone(),g(n,t,r,i,s)),!await e()||n.getContext().isContextLost())return;r.updateWorldMatrix(!0,!1);let u=s&&c.equals(r.projectionMatrix)&&l.equals(r.matrixWorld)?s.programs:x(t,r,i),d=new Set(n.info.programs),f=n.getRenderTarget(),p=n.getActiveCubeFace(),m=n.getActiveMipmapLevel(),h;try{n.setRenderTarget(b.inputBuffer),h=n.compileAsync(u,r,t)}finally{n.setRenderTarget(f,p,m)}if(await h,await e()&&!n.getContext().isContextLost())for(let e of n.info.programs)d.has(e)||(e.getUniforms?.(),e.getAttributes?.())},render(t,n=!0,a=!1){z.steady=a;let o=p?.();if(ee(o?.visual?.()??o,a,F),z.setEjection(F),I&&(I.intensity=M+(F.tuned?.88:.65)*F.bloom,I.luminanceMaterial.threshold=e.MathUtils.lerp(N,.48,Math.min(1,F.bloom))),!c)return b.render(t);L=n;let{x:s,z:l}=r.position,f=Math.max(s-P.main.maxX,l-P.main.maxZ,P.main.minZ-l),m=1-e.MathUtils.smoothstep(f,-.75,1.8),h=Ce+we*m;if(E.subVectors(i.position,i.target.position).normalize(),T.copy(i.color).multiplyScalar(i.intensity*Math.SQRT1_2/Math.PI),!O||Math.abs(h-S.density)>5e-5||!S.color.equals(T)){if(S.color.copy(T),S.density=h,S.maxDensity=Te+Z*m,O)O.setParams(S);else{O=new xe(i,r,S);let t=u?.();Oe(O,t,E,d),j=ke(O,i.shadow,t,e),b.addPass(O,1)}}O.enabled=L&&i.visible&&i.intensity>0,b.render(t)},resize(e,t){b.setSize(e,t,!1)},dispose(){j?.(),b.dispose(),n.autoClear=h,n.toneMapping=_}}}export{je as brightCoreBloom,Q as compactDepthAttachment,De as compositeShaftLight,L as eyeMeter,Me as lightTransport,ke as reuseKeyDepth,Se as sceneToneMap,$ as transportSamples};