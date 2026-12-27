var e=e=>Math.max(0,Math.min(1,e)),t=(e,t,n)=>e+(t-e)*n,n=(t,n,r)=>{let i=e((r-t)/(n-t));return i*i*(3-2*i)};function r(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263)>>>0;return n=Math.imul(n^n>>>13,0x4bf19f61)>>>0,((n^n>>>16)>>>8)/16777216}function i(e,n){let i=Math.floor(e),a=Math.floor(n),o=e-i,s=n-a,c=o*o*(3-2*o),l=s*s*(3-2*s);return t(t(r(i,a),r(i+1,a),c),t(r(i,a+1),r(i+1,a+1),c),l)}function a(t,r,a,o){let s=e(Number(o)||0);if(s<=.004)return 0;let c=n(.28,.72,i(t*.055+4.1,r*.055-2.7)),l=Math.sqrt(s)*.53*(.64+c*.36),u=t*.45,d=r*.45,f=(i(u*.34+3.1,d*.34+7.7)-.5)*.85,p=(i(u*.34+11.9,d*.34+2.3)-.5)*.85;u+=f,d+=p;let m=e(i(u*.42,d*.42)*.5+i(u*1.18+7.3,d*1.18+13.1)*.3+i(u*3.1+19.4,d*3.1+5.7)*.2);return n(.32,.72,n(m*.58,m*.58+.42,l)*n(.015,.14,l))}var o=new WeakMap;function s(e){if(!e?.wgslFn)return null;if(o.has(e))return o.get(e);let t=e.wgslFn(`
fn sw_hash(p: vec2i) -> f32 {
  var h = bitcast<u32>(p.x) * 374761393u + bitcast<u32>(p.y) * 668265263u;
  h = (h ^ (h >> 13u)) * 1274126177u;
  return f32((h ^ (h >> 16u)) >> 8u) / 16777216.0;
}`),n=e.wgslFn(`
fn sw_noise(p: vec2f) -> f32 {
  let i = vec2i(floor(p));
  let f = fract(p);
  let u = f*f*(3.0-2.0*f);
  return mix(mix(sw_hash(i),sw_hash(i+vec2i(1,0)),u.x),mix(sw_hash(i+vec2i(0,1)),sw_hash(i+vec2i(1,1)),u.x),u.y);
}`,[t]),r=e.wgslFn(`
fn sw_depth(wp: vec2f, level: f32) -> f32 {
  let l=clamp(level,0.0,1.0);
  if(l<=0.004){return 0.0;}
  let macroPond = smoothstep(0.28,0.72,sw_noise(wp*0.055+vec2f(4.1,-2.7)));
  let water=sqrt(l)*0.53*(0.64+macroPond*0.36);
  let xz=wp*0.45;
  let warp=(vec2f(sw_noise(xz*0.34+vec2f(3.1,7.7)),sw_noise(xz*0.34+vec2f(11.9,2.3)))-0.5)*0.85;
  let p=xz+warp;
  let basin=clamp(sw_noise(p*0.42)*0.50+sw_noise(p*1.18+vec2f(7.3,13.1))*0.30+sw_noise(p*3.10+vec2f(19.4,5.7))*0.20,0.0,1.0);
  let raw=smoothstep(basin*0.58,basin*0.58+0.42,water)*smoothstep(0.015,0.14,water);
  return smoothstep(0.32,0.72,raw);
}`,[n]);return o.set(e,r),r}var c=`
float sw_hash(ivec2 p) {
  uint h=uint(p.x)*374761393u+uint(p.y)*668265263u;
  h=(h^(h>>13u))*1274126177u;
  return float((h^(h>>16u))>>8u)/16777216.0;
}
float sw_noise(vec2 p) {
  ivec2 i=ivec2(floor(p)); vec2 f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(sw_hash(i),sw_hash(i+ivec2(1,0)),u.x),mix(sw_hash(i+ivec2(0,1)),sw_hash(i+ivec2(1,1)),u.x),u.y);
}
float sw_depth(vec2 wp,float level) {
  float l=clamp(level,0.0,1.0);if(l<=0.004)return 0.0;
  float macro=smoothstep(0.28,0.72,sw_noise(wp*0.055+vec2(4.1,-2.7)));
  float water=sqrt(l)*0.53*(0.64+macro*0.36);
  vec2 xz=wp*0.45;
  vec2 p=xz+(vec2(sw_noise(xz*0.34+vec2(3.1,7.7)),sw_noise(xz*0.34+vec2(11.9,2.3)))-0.5)*0.85;
  float basin=clamp(sw_noise(p*0.42)*0.50+sw_noise(p*1.18+vec2(7.3,13.1))*0.30+sw_noise(p*3.10+vec2(19.4,5.7))*0.20,0.0,1.0);
  float raw=smoothstep(basin*0.58,basin*0.58+0.42,water)*smoothstep(0.015,0.14,water);
  return smoothstep(0.32,0.72,raw);
}
`;export{s as n,a as r,c as t};