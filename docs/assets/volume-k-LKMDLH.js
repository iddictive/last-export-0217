import{$ as e,A as t,B as n,Ct as r,D as i,Dt as a,Et as o,F as s,G as c,H as l,J as u,K as d,L as f,M as p,N as m,O as h,Ot as g,P as _,Q as v,R as ee,Tt as y,U as b,V as te,W as ne,X as x,Y as re,Z as S,ct as C,dt as w,et as T,gt as E,ht as D,k as ie,lt as O,ot as k,pt as A,q as j,st as M,ut as N,vt as P,wt as F,xt as I,yt as L,z as ae}from"./main-D3sFo_2P.js";import{t as R}from"./lamp-column-BMJYagKu.js";var z=class extends k{updateProjectionMatrix(){}},B=`uniform sampler2D tInput;uniform vec2 resolution;uniform float bSigma;varying vec2 vUv;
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
}`,V=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,H=1,oe=class extends r{constructor(e){super({uniforms:{tInput:{value:e},resolution:{value:new o(e.image.width*H,e.image.height*H)},bSigma:{value:0}},defines:{KSIZE_ENUM:j.SMALL},depthWrite:!1,depthTest:!1,vertexShader:V,fragmentShader:B})}},se=class extends u{constructor(e){super(`BilateralFilterPass`,void 0,new z),this.needsSwap=!1,this.material=new oe(e),this.fullscreenMaterial=this.material}setSize(e,t){this.material.uniforms.resolution.value.set(e,t)}render(e,t,n,r,i){e.setRenderTarget(n),e.render(this.scene,this.camera)}updateUniforms(e){this.material.uniforms.bSigma.value=e.variance,this.material.defines.KSIZE_ENUM=e.kernelSize}updateDebugSteps(e){let t=this.material.defines.DEBUG_STEPS!==void 0;e&&!t?(this.material.defines.DEBUG_STEPS=``,this.material.needsUpdate=!0):!e&&t&&(delete this.material.defines.DEBUG_STEPS,this.material.needsUpdate=!0)}dispose(){this.material.dispose(),super.dispose()}},ce=`#include <common>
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
if(gammaCorrection){gl_FragColor=LinearTosRGB_(gl_FragColor);}}`,le=class extends r{constructor({godrays:e,color:t,camera:n,gammaCorrection:r,upsampleQuality:i}){let a={godrays:{value:e},sceneDiffuse:{value:null},sceneDepth:{value:null},near:{value:.1},far:{value:1e3},color:{value:t},resolution:{value:new o(1,1)},godraysResolution:{value:new o(1,1)},gammaCorrection:{value:1}},s=+(i>=1);super({name:`GodraysCompositorMaterial`,uniforms:a,depthWrite:!1,depthTest:!1,fragmentShader:ce,vertexShader:V,defines:{JBU_EXTENT:String(s),JBU_SPATIAL_SIGMA:(s===1?1:.5).toFixed(1),JBU_DEPTH_SIGMA:`0.02`}}),this.updateUniforms(t,r,n.near,n.far)}updateUniforms(e,t,n,r){this.uniforms.color.value=e,this.uniforms.near.value=n,this.uniforms.far.value=r,this.uniforms.gammaCorrection.value=+!!t}setSize(e,t){this.uniforms.resolution.value.set(e,t)}setGodraysResolution(e,t){this.uniforms.godraysResolution.value.set(e,t)}},ue=class extends u{constructor(e){super(`GodraysCompositorPass`,void 0,new z),this.depthCopyTarget=null,this.fullscreenMaterial=new le(e),this.sceneCamera=e.camera}updateUniforms(e){this.fullscreenMaterial.updateUniforms(e.color,e.gammaCorrection,this.sceneCamera.near,this.sceneCamera.far)}updateDebugSteps(e){let t=this.fullscreenMaterial,n=t.defines.DEBUG_STEPS!==void 0;e&&!n?(t.defines.DEBUG_STEPS=``,t.needsUpdate=!0):!e&&n&&(delete t.defines.DEBUG_STEPS,t.needsUpdate=!0)}updateUpsampleQuality(e){let t=this.fullscreenMaterial,n=+(e>=1),r=n===1?1:.5;t.defines.JBU_EXTENT!==String(n)&&(t.defines.JBU_EXTENT=String(n),t.defines.JBU_SPATIAL_SIGMA=r.toFixed(1),t.needsUpdate=!0)}maybeInitDepthCopyTarget(e,t){var n;this.depthCopyTarget&&this.depthCopyTarget.width===e&&this.depthCopyTarget.height===t||((n=this.depthCopyTarget)==null||n.dispose(),this.depthCopyTarget=new g(e,t),this.depthCopyTarget.depthTexture=new O(e,t,y),this.depthCopyTarget.depthTexture.format=C,this.depthCopyTarget.depthTexture.compareFunction=null,this.depthCopyTarget.depthTexture.minFilter=E,this.depthCopyTarget.depthTexture.magFilter=E)}blitDepthTexture(e,t){let n=e.getContext(),r=e.properties.get(t).__webglFramebuffer,i=e.properties.get(this.depthCopyTarget)?.__webglFramebuffer;if(i||=(e.setRenderTarget(this.depthCopyTarget),e.clear(),e.setRenderTarget(null),e.properties.get(this.depthCopyTarget).__webglFramebuffer),!r||!i)return;let a=t.width,o=t.height;n.bindFramebuffer(n.READ_FRAMEBUFFER,r),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,i),n.blitFramebuffer(0,0,a,o,0,0,a,o,n.DEPTH_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null)}render(e,t,n,r,i){this.fullscreenMaterial.uniforms.sceneDiffuse.value=t.texture;let a=this.fullscreenMaterial.uniforms.sceneDepth.value;a&&n&&n.depthTexture&&a===n.depthTexture&&(this.maybeInitDepthCopyTarget(n.width,n.height),this.blitDepthTexture(e,n),this.fullscreenMaterial.uniforms.sceneDepth.value=this.depthCopyTarget.depthTexture),e.setRenderTarget(n),e.render(this.scene,this.camera),this.fullscreenMaterial.uniforms.sceneDepth.value=a}setDepthTexture(e,t){if(t&&t!==3200)throw Error(`Only BasicDepthPacking is supported`);this.fullscreenMaterial.uniforms.sceneDepth.value=e}setSize(e,t){this.fullscreenMaterial.setSize(e,t)}setGodraysResolution(e,t){this.fullscreenMaterial.setGodraysResolution(e,t)}},de=`varying vec2 vUv;varying vec3 vWorldRay;uniform sampler2D sceneDepth;uniform vec3 lightPos;uniform vec3 cameraPos;uniform vec2 resolution;uniform mat4 cameraProjectionMatrixInv;uniform mat4 cameraMatrixWorld;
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
}`,fe=`varying vec2 vUv;varying vec3 vWorldRay;uniform mat4 cameraProjectionMatrixInv;uniform mat4 cameraMatrixWorld;void main(){vec2 ndcXY=position.xy;vUv=ndcXY*0.5+0.5;vec3 viewRay=vec3(cameraProjectionMatrixInv[0][0]*ndcXY.x+cameraProjectionMatrixInv[3][0],cameraProjectionMatrixInv[1][1]*ndcXY.y+cameraProjectionMatrixInv[3][1],cameraProjectionMatrixInv[3][2]);vWorldRay=mat3(cameraMatrixWorld)*viewRay;gl_Position=vec4(ndcXY,1.0,1.0);}`,pe=class extends r{constructor(e){let t={density:{value:1/128},maxDensity:{value:.5},distanceAttenuation:{value:2},sceneDepth:{value:null},lightPos:{value:new a(0,0,0)},cameraPos:{value:new a(0,0,0)},resolution:{value:new o(1,1)},premultipliedLightCameraMatrix:{value:new D},cameraProjectionMatrixInv:{value:new D},cameraMatrixWorld:{value:new D},shadowMap:{value:null},texelSizeY:{value:1},lightCameraNear:{value:.1},lightCameraFar:{value:1e3},near:{value:.1},far:{value:1e3},fNormals:{value:U.map(()=>new a)},fConstants:{value:U.map(()=>0)},raymarchSteps:{value:60},raymarchStepSize:{value:0},minSteps:{value:8},maxSteps:{value:125},shadowTexelWorldSize:{value:0}},n={};e instanceof L||e.isPointLight?n.IS_POINT_LIGHT=``:(e instanceof N||e.isDirectionalLight)&&(n.IS_DIRECTIONAL_LIGHT=``),n.USE_UNPACKED_DEPTH=``,super({name:`GodraysMaterial`,uniforms:t,depthWrite:!1,depthTest:!1,fragmentShader:de,vertexShader:fe,defines:n})}},U=[new a(1,0,0),new a(-1,0,0),new a(0,1,0),new a(0,-1,0),new a(0,0,1),new a(0,0,-1)],me=U.map(()=>new P),W=new a,G=new a,K=new a,q=new w,J=new D,he=class extends u{constructor(e,t){super(`GodraysPass`,void 0,new z),this.shadowMapSet=!1,this.lightWorldPos=new a,this.needsDepthCopy=!1,this.depthCopyTarget=null,this.originalShadowMap=null,this.props=e,this.lastParams=t,this.material=new pe(e.light),this.updateUniforms(e,t),this.fullscreenMaterial=this.material}setSize(e,t){this.material.uniforms.resolution.value.set(e,t),this.material.uniforms.near.value=this.props.camera.near,this.material.uniforms.far.value=this.props.camera.far}render(e,t,n,r,i){!this.shadowMapSet&&this.props.light.shadow.map?.texture&&(this.updateUniforms(this.props,this.lastParams),this.shadowMapSet=!0,this.checkForDepthCopy(e)),this.updateLightParams(this.props),this.needsDepthCopy&&this.originalShadowMap&&this.depthCopyTarget&&(this.copyDepthTexture(e),this.material.uniforms.shadowMap.value=this.depthCopyTarget.depthTexture),e.setRenderTarget(n),e.render(this.scene,this.camera),this.needsDepthCopy&&this.originalShadowMap&&(this.material.uniforms.shadowMap.value=this.originalShadowMap)}copyDepthTexture(e){let t=e.getContext(),n=this.props.light.shadow,r=e.properties.get(n.map).__webglFramebuffer,i=e.properties.get(this.depthCopyTarget)?.__webglFramebuffer;if(i||=(e.setRenderTarget(this.depthCopyTarget),e.clear(),e.setRenderTarget(null),e.properties.get(this.depthCopyTarget).__webglFramebuffer),!r||!i)return;let a=n.map.width,o=n.map.height;t.bindFramebuffer(t.READ_FRAMEBUFFER,r),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,i),t.blitFramebuffer(0,0,a,o,0,0,a,o,t.DEPTH_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)}checkForDepthCopy(e){let t=this.props.light;if(!(t instanceof N||t.isDirectionalLight||t instanceof F||t.isSpotLight)){this.needsDepthCopy=!1;return}let n=t.shadow.map?.depthTexture;if(n&&n.compareFunction!==null){this.needsDepthCopy=!0,this.originalShadowMap=n;let e=t.shadow.mapSize;this.depthCopyTarget=new g(e.x,e.y),this.depthCopyTarget.depthTexture=new O(e.x,e.y,y),this.depthCopyTarget.depthTexture.format=C,this.depthCopyTarget.depthTexture.compareFunction=null,this.depthCopyTarget.depthTexture.minFilter=E,this.depthCopyTarget.depthTexture.magFilter=E}else this.needsDepthCopy=!1,this.originalShadowMap=null}setDepthTexture(e,t){if(this.material.uniforms.sceneDepth.value=e,t&&t!==3200)throw Error(`Only BasicDepthPacking is supported`)}computeEffectiveMaxDist(e,t){return t<=0?e:Math.min(e,e*(1-.005**(1/t)))}updateLightParams({light:e}){e.getWorldPosition(this.lightWorldPos);let t=this.material.uniforms;if(t.premultipliedLightCameraMatrix.value.multiplyMatrices(e.shadow.camera.projectionMatrix,e.shadow.camera.matrixWorldInverse),e instanceof L||e.isPointLight){let n=this.computeEffectiveMaxDist(t.lightCameraFar.value,t.distanceAttenuation.value);for(let r=0;r<U.length;r+=1){let i=U[r],a=me[r];W.copy(e.position),W.addScaledVector(i,n),a.setFromNormalAndCoplanarPoint(i,W),t.fNormals.value[r].copy(a.normal),t.fConstants.value[r]=a.constant}t.shadowTexelWorldSize.value=2*t.lightCameraFar.value/e.shadow.mapSize.x}else if(e instanceof N||e.isDirectionalLight){let n=e.shadow.camera;J.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),q.setFromProjectionMatrix(J,n.coordinateSystem,n.reversedDepth);let r=this.computeEffectiveMaxDist(t.lightCameraFar.value,t.distanceAttenuation.value);r<t.lightCameraFar.value&&(e.shadow.camera.getWorldDirection(G),e.shadow.camera.getWorldPosition(K),W.copy(K).addScaledVector(G,r),G.negate(),q.planes[4].setFromNormalAndCoplanarPoint(G,W));for(let e=0;e<6;e+=1){let n=q.planes[e];t.fNormals.value[e].copy(n.normal).multiplyScalar(-1),t.fConstants.value[e]=n.constant*-1}t.shadowTexelWorldSize.value=(n.right-n.left)/e.shadow.mapSize.x}}updateUniforms({light:e,camera:t},n){let r=e.shadow;if(!r)throw Error(`Light used for godrays must have shadow`);let i=r.map?.texture??null,a=r.map?.depthTexture;a&&(e instanceof N||e.isDirectionalLight||a.isCubeDepthTexture)&&(i=a);let o=r.map?.height??1,s=!!i?.isCubeTexture;this.toggleDefine(`USE_CUBE_SHADOWMAP`,s),this.toggleDefine(`USE_CUBE_SHADOW_SAMPLER`,s&&i.compareFunction!=null);let c=this.material.uniforms;c.density.value=n.density,c.maxDensity.value=n.maxDensity,c.lightPos.value=this.lightWorldPos,c.cameraPos.value=t.position,c.cameraProjectionMatrixInv.value=t.projectionMatrixInverse,c.cameraMatrixWorld.value=t.matrixWorld,c.shadowMap.value=i,c.texelSizeY.value=1/(o*2),c.lightCameraNear.value=r?.camera.near??.1,c.lightCameraFar.value=r?.camera.far??1e3,c.near.value=t.near,c.far.value=t.far,c.distanceAttenuation.value=n.distanceAttenuation,c.raymarchSteps.value=n.raymarchSteps,n.adaptiveSteps?(c.raymarchStepSize.value=n.adaptiveSteps.stepSize,c.minSteps.value=n.adaptiveSteps.minSteps??8,c.maxSteps.value=n.adaptiveSteps.maxSteps??125):c.raymarchStepSize.value=0,this.toggleDefine(`DEBUG_STEPS`,!!n.debugSteps)}toggleDefine(e,t){t!==(this.material.defines[e]!==void 0)&&(t?this.material.defines[e]=``:delete this.material.defines[e],this.material.needsUpdate=!0)}},Y=(e=>(e[e.LOW=0]=`LOW`,e[e.HIGH=1]=`HIGH`,e))(Y||{}),X={density:1/128,maxDensity:.5,distanceAttenuation:2,color:new M(0xffffff),raymarchSteps:60,blur:!0,gammaCorrection:!0,resolutionScale:.5,upsampleQuality:1},Z=e=>{if(`raymarchSteps`in e&&`adaptiveSteps`in e)throw Error(`Cannot specify both raymarchSteps and adaptiveSteps`);return{...X,...e,color:new M(e.color??X.color)}},ge={variance:.1,kernelSize:j.SMALL},_e=e=>typeof e==`boolean`?{...ge}:{...ge,...e},ve=class extends u{constructor(e,t,n={}){super(`GodraysPass`,void 0,new z),this.depthTexture=null,this.depthPacking=null,this.lastWidth=1,this.lastHeight=1,this.godraysRenderTarget=new g(1,1,{minFilter:E,magFilter:E,format:I,type:A,generateMipmaps:!1}),this.enableBlurPass=!0,this.blurPass=null,this.blurRenderTarget=null,this.props={light:e,camera:t};let r=Z(n);this.lastParams=r,this.illumPass=new he(this.props,r),this.illumPass.needsDepthTexture=!0,this.compositorPass=new ue({godrays:this.godraysRenderTarget.texture,color:r.color,camera:t,gammaCorrection:r.gammaCorrection,upsampleQuality:r.upsampleQuality}),this.compositorPass.needsDepthTexture=!0,this.needsDepthTexture=!0,this.setParams(n)}setParams(e){let t=this.lastParams.resolutionScale,n=Z(e);if(this.lastParams=n,this.illumPass.updateUniforms(this.props,n),this.compositorPass.updateUniforms(n),this.compositorPass.updateUpsampleQuality(n.upsampleQuality),this.compositorPass.updateDebugSteps(!!n.debugSteps),n.resolutionScale!==t&&this.setSize(this.lastWidth,this.lastHeight),this.enableBlurPass=!!n.blur,n.blur&&this.blurPass){let e=_e(n.blur);this.blurPass.material.defines.KSIZE_ENUM!==e.kernelSize&&(this.blurPass.dispose(),this.maybeInitBlur(this.godraysRenderTarget.texture)),this.blurPass.updateUniforms(e),this.blurPass.updateDebugSteps(!!n.debugSteps)}}maybeInitBlur(e){if(!this.blurPass){this.blurPass=new se(e);let t=_e(this.lastParams.blur);this.blurPass.updateUniforms(t),this.blurPass.updateDebugSteps(!!this.lastParams.debugSteps),this.depthTexture&&this.blurPass.setDepthTexture(this.depthTexture,this.depthPacking??void 0)}this.blurRenderTarget||=new g(Math.ceil(this.godraysRenderTarget.width*H),Math.ceil(this.godraysRenderTarget.height*H),{minFilter:E,magFilter:E,format:I,type:A,generateMipmaps:!1})}render(e,t,n,r,i){this.illumPass.render(e,t,this.godraysRenderTarget),this.enableBlurPass?(this.maybeInitBlur(this.godraysRenderTarget.texture),this.blurPass.render(e,this.godraysRenderTarget,this.blurRenderTarget),this.compositorPass.fullscreenMaterial.uniforms.godrays.value=this.blurRenderTarget.texture):this.compositorPass.fullscreenMaterial.uniforms.godrays.value=this.godraysRenderTarget.texture,this.compositorPass.render(e,t,this.renderToScreen?null:n)}setDepthTexture(e,t){this.illumPass.setDepthTexture(e,t),this.compositorPass.setDepthTexture(e,t),this.depthTexture=e,this.depthPacking=t}setSize(e,t){var n,r;this.lastWidth=e,this.lastHeight=t;let i=this.lastParams.resolutionScale,a=Math.ceil(e*i),o=Math.ceil(t*i);this.godraysRenderTarget.setSize(a,o),this.illumPass.setSize(a,o),this.compositorPass.setSize(e,t),this.compositorPass.setGodraysResolution(a,o),(n=this.blurPass)==null||n.setSize(a,o),(r=this.blurRenderTarget)==null||r.setSize(Math.ceil(a*H),Math.ceil(o*H))}dispose(){var e;this.godraysRenderTarget.dispose(),this.illumPass.dispose(),this.compositorPass.dispose(),(e=this.blurPass)==null||e.dispose(),super.dispose()}};function ye(e){let t=e.ShaderChunk?.tonemapping_pars_fragment??``,r=t.indexOf(`vec3 RRTAndODTFit(`),i=t.indexOf(`vec3 ACESFilmicToneMapping(`),a=t.indexOf(`
}`,r),o=t.indexOf(`
}`,i),s=t.slice(r,a+2),c=t.slice(i,o+2),u=` - 0.000090537`;if(e.REVISION!==`187`||r<0||i<=a||o<=i||s.indexOf(u)<0||s.indexOf(u)!==s.lastIndexOf(u)||!c.includes(`RRTAndODTFit( color )`))return new x({mode:S.ACES_FILMIC});let d=(`uniform float toneMappingExposure;
`+s.replace(u,``)+`
`+c).replaceAll(`RRTAndODTFit`,`sceneBlackNormalizedFit`).replace(`ACESFilmicToneMapping`,`sceneDisplayCurve`);return new l(`SceneToneMap`,d+`
    void mainImage(const in vec4 c,const in vec2 uv,out vec4 outColor) {
      outColor=vec4(sceneDisplayCurve(c.rgb),c.a);
    }
  `,{blendFunction:n.SRC})}var be=.0027,xe=.075,Q=.029,Se=.17,Ce=.025;function we(e){if(!e?.isShaderMaterial||typeof e.fragmentShader!=`string`)return!1;let t=e.fragmentShader.replace(`#include <dithering_fragment>`,``),n=[[`float spatialW=exp(-dot(d,d)/(2.0*JBU_SPATIAL_SIGMA*JBU_SPATIAL_SIGMA));`,`vec2 support=1.0-smoothstep(vec2(0.0),vec2(1.0),abs(d));float spatialW=support.x*support.y;`],[`totalWeight>0.0?totalIllum/totalWeight:0.0`,`totalIllum/max(totalWeight,0.15)`],[`mix(diffuse.rgb,color,bestChoice)`,`diffuse.rgb+max(color,vec3(0.0))*clamp(bestChoice,0.0,1.0)`]],r=t;for(let[i,[a,o]]of n.entries()){let n=i===0?2:1;if(r.split(a).length!==1+n)return e.fragmentShader=t,!1;r=r.replaceAll(a,o)}return e.fragmentShader=r,!0}function Te(e,t,n,r){we(e.compositorPass?.fullscreenMaterial);let i=e.illumPass?.fullscreenMaterial,a=i?.fragmentShader;if(!i?.isShaderMaterial||typeof a!=`string`)return;let o=[[`float sdPlane(`,s+_+`
uniform vec3 dustSource; uniform bool belowLantern;
float sdPlane(`],[`float densityFactor=rayLength*density;`,`
      vec2 workshop = workshopSpan(startPos, worldPos-startPos);
      float upperLimit = ${Q} + ${Se} * (workshop.y-workshop.x);
      float densityFactor = rayLength * ${be};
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
      float scattering=phase*exp(-${Ce}*(dustPath+pathToPane));
      float screen=belowLantern?1.:roofTransmission(samplePos);
      float falloff=pow(max(0.,1.-shadowInfo.y/lightCameraFar),distanceAttenuation);
      if(belowLantern)scattering=falloff;
      illum += shadowAmount * screen * (densityFactor * falloff + rayLength * ${xe} * coverage * scattering);
    `],[`clamp(1.0-exp(-illum),0.0,maxDensity)`,`clamp(1.0-exp(-illum),0.0,upperLimit)`]];for(let[e,t]of o){let n=a.indexOf(e);if(n<0||n!==a.lastIndexOf(e))return;a=a.replace(e,t)}i.uniforms.belowLantern=r,i.uniforms.dustSource={value:n},t&&(i.uniforms.stockOrigin=t.origin,i.uniforms.stockSlopes=t.slopes,i.uniforms.stockGrid=t.fieldMap,a=a.replace(`float sdPlane(`,`uniform highp sampler3D stockGrid;
`+v+`
float sdPlane(`).replace(`float shadowAmount=1.0-shadowInfo.x;`,`float shadowAmount=(1.0-shadowInfo.x)*carriageSun(samplePos);`)),i.fragmentShader=a}function $(e,t){let n=t?.texture;return!t?.depthTexture?.isDepthTexture||t.samples!==0||t.textures.length!==1||n?.format!==e.RGBAFormat||n.type!==e.UnsignedByteType?!1:(n.format=e.RedFormat,!0)}function Ee(e,t,n,r){let i=e.illumPass,a=i?.copyDepthTexture,o=t.updateMatrices,s=!!n&&typeof o==`function`;if(typeof a!=`function`||!s&&!r)return;let c,l;function u(...e){return c=l=null,o.apply(this,e)}return s&&(t.updateMatrices=u),i.copyDepthTexture=function(e){let n=t.map,i=this.depthCopyTarget;if(r&&i&&!e.properties.get(i).__webglFramebuffer&&$(r,i),!s||!n||!i||t.autoUpdate||t.needsUpdate||t.updateMatrices!==u)return c=l=null,a.call(this,e);let o=e.properties.get(n).__webglFramebuffer,d=e.properties.get(i).__webglFramebuffer;o&&d&&o===c&&d===l||(c=l=null,a.call(this,e),c=o,l=e.properties.get(i).__webglFramebuffer)},()=>{i.copyDepthTexture=a,t.updateMatrices===u&&(t.updateMatrices=o)}}function De(t,r,i,a,o,s){let c=new t.Matrix4,u=new t.Frustum,d=new t.Uniform(new t.Matrix4),f=new t.Uniform(new t.Vector3),p=new Map([[`inverseClip`,d],[`observer`,f],[`earlyVeil`,s]]),m=``,h=``,g=i.map((e,n)=>{let r=n===6,i=r?3.2:n?2.4:3.6,s=new t.Sphere(e.position,i),c=new t.Color,l=e.position,d=new t.Vector4(Math.cos(e.angle),Math.cos((1-e.penumbra)*e.angle),i,1/e.distance),f=new t.Uniform(null),g=new t.Uniform(.012);return p.set(`columnSize`+n,g),p.set(`columnDepth`+n,f),p.set(`columnVP`+n,new t.Uniform(e.shadow.matrix)),p.set(`columnRGB`+n,new t.Uniform(c)),p.set(`columnP`+n,new t.Uniform(l)),p.set(`columnLobe`+n,new t.Uniform(d)),m+=`uniform float columnSize`+n+`; uniform highp sampler2DShadow columnDepth`+n+`; uniform mat4 columnVP`+n+`; uniform vec3 columnP`+n+`,columnRGB`+n+`; uniform vec4 columnLobe`+n+`;
`,h+=`if (columnRGB`+n+`.r>0.) light+=through(columnDepth`+n+`,columnVP`+n+`,columnP`+n+`,columnLobe`+n+`,dir,stop,columnSize`+n+`)*columnRGB`+n+`;
`,()=>{let t=o.value;s.radius=t&&!r?2.4:i,g.value=r?.0204*.0204:t?.003025:n?.012:.154,d.set(Math.cos(e.angle),Math.cos((1-e.penumbra)*e.angle),s.radius,1/e.distance),f.value=e.shadow.map?.depthTexture;let l=(n<4||t||r)&&a()&&e.visible&&e.castShadow&&f.value&&u.intersectsSphere(s);c.copy(e.color).multiplyScalar(l?e.intensity*(n||t?.0023:.00105)/(4*Math.PI):0)}}),_=new l(`Practical lights · suspended dust`,`
    uniform mat4 inverseClip;
    uniform vec3 observer;
    uniform float earlyVeil;

  ${T}
${e}

    ${m}
    ${R}
    void mainImage(const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor) {
      vec4 p=inverseClip*vec4(uv*2.-1.,depth*2.-1.,1.);
      vec3 ray=p.xyz/p.w-observer;
      float stop=length(ray);
      vec3 dir=ray/max(stop,.0001);
      vec3 light=vec3(0.);
      ${h}
      outputColor=vec4(inputColor.rgb+light,inputColor.a);
    }
  `,{attributes:b.DEPTH,blendFunction:n.SRC,uniforms:p});return _.update=()=>{c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),u.setFromProjectionMatrix(c),f.value.setFromMatrixPosition(r.matrixWorld),d.value.multiplyMatrices(r.matrixWorld,r.projectionMatrixInverse);for(let e of g)e()},_}function Oe(e){let t=e?.luminancePass?.fullscreenMaterial,n=`vec4 texel=texture2D(inputBuffer,vUv);`,r=`gl_FragColor=texel*mask;`,i=`outputColor=texture2D(map,uv)*intensity;`,a=e?.getFragmentShader?.();if(!t?.fragmentShader?.includes(n))return!1;let o=t.fragmentShader.replace(n,`vec4 texel=texture2D(inputBuffer,vUv);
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
  `)),t.fragmentShader=o,!0)}function ke(e,t){let n=e.domElement?.ownerDocument?.defaultView??globalThis;if(!t&&n.matchMedia?.(`(hover: none), (pointer: coarse)`)?.matches===!0||!e.extensions.has(`EXT_color_buffer_float`))return 0;let r=e.getContext(),i=e=>r.getInternalformatParameter(r.RENDERBUFFER,e,r.SAMPLES);return i(r.RGBA16F)?.includes(2)&&i(r.DEPTH_COMPONENT32F)?.includes(2)?2:0}function Ae(e,r,i,a,o,s,l,u,g,_={value:!1},v,y=!1){let b=i.autoClear,x=i.toneMapping,S=y?0:ke(i,u),C=new ne(i,{frameBufferType:e.HalfFloatType,multisampling:S});i.toneMapping=e.NoToneMapping,C.addPass(new re(r,a));let w={distanceAttenuation:.74,color:o.color.clone().multiplyScalar(o.intensity/Math.PI),resolutionScale:.36,adaptiveSteps:{stepSize:.145,minSteps:12,maxSteps:72},blur:{kernelSize:j.VERY_SMALL,variance:.065},upsampleQuality:Y.LOW,gammaCorrection:!1},T=new e.Color,E=new e.Vector3,D,O,k=.175,A=.98,M={},N=u&&new te({mipmapBlur:!0,radius:.53,intensity:k,blendFunction:n.ADD,luminanceThreshold:A,luminanceSmoothing:.24});N&&Oe(N);let P=!0,F=u&&De(e,a,s,()=>P,_,m(r).earlyVeil),I=ae(e,a,u),L=u?[I,F,N]:[I],R=new c(a,I.projection,...L,l.effect(),ye(e)),z=new d;z.minEdgeThreshold=.008,z.subpixelQuality=.67;let B=new c(a,z);return C.addPass(R),C.addPass(B),C.outputBuffer.samples=0,C.outputBuffer.depthTexture=null,C.outputBuffer.depthBuffer=!1,$(e,C.depthRenderTarget),{setSmoothing(e){B.enabled=e,R.renderToScreen=!e},pickUV:(e,t)=>I.pickUV(e,t),prepare(e,t=a){let n=i.getRenderTarget(),o=i.getActiveCubeFace(),s=i.getActiveMipmapLevel();try{return i.setRenderTarget(C.inputBuffer),i.compileAsync(e??h(r,t),t,r)}finally{i.setRenderTarget(n,o,s)}},async prepareOpeningTurns(e,n,o=!0){let s,c,l;if(o&&!i.getContext().isContextLost()&&(s=t(r,a,n),c=a.projectionMatrix.clone(),l=a.matrixWorld.clone(),p(i,r,a,n,s)),!await e()||i.getContext().isContextLost())return;a.updateWorldMatrix(!0,!1);let u=s&&c.equals(a.projectionMatrix)&&l.equals(a.matrixWorld)?s.programs:ie(r,a,n),d=new Set(i.info.programs),f=i.getRenderTarget(),m=i.getActiveCubeFace(),h=i.getActiveMipmapLevel(),g;try{i.setRenderTarget(C.inputBuffer),g=i.compileAsync(u,a,r)}finally{i.setRenderTarget(f,m,h)}if(await g,await e()&&!i.getContext().isContextLost())for(let e of i.info.programs)d.has(e)||(e.getUniforms?.(),e.getAttributes?.())},render(t,n=!0,r=!1){I.steady=r;let i=v?.();if(ee(i?.visual?.()??i,r,M),I.setEjection(M),N&&(N.intensity=k+(M.tuned?.88:.65)*M.bloom,N.luminanceMaterial.threshold=e.MathUtils.lerp(A,.48,Math.min(1,M.bloom))),!u)return C.render(t);P=n;let{x:s,z:c}=a.position,l=Math.max(s-f.main.maxX,c-f.main.maxZ,f.main.minZ-c),d=1-e.MathUtils.smoothstep(l,-.75,1.8),p=be+xe*d;if(E.subVectors(o.position,o.target.position).normalize(),T.copy(o.color).multiplyScalar(o.intensity*Math.SQRT1_2/Math.PI),!D||Math.abs(p-w.density)>5e-5||!w.color.equals(T)){if(w.color.copy(T),w.density=p,w.maxDensity=Q+Se*d,D)D.setParams(w);else{D=new ve(o,a,w);let t=g?.();Te(D,t,E,_),O=Ee(D,o.shadow,t,e),C.addPass(D,1)}}D.enabled=P&&o.visible&&o.intensity>0,C.render(t)},resize(e,t){C.setSize(e,t,!1)},dispose(){O?.(),C.dispose(),i.autoClear=b,i.toneMapping=x}}}export{Oe as brightCoreBloom,$ as compactDepthAttachment,we as compositeShaftLight,i as eyeMeter,Ae as lightTransport,Ee as reuseKeyDepth,ye as sceneToneMap,ke as transportSamples};