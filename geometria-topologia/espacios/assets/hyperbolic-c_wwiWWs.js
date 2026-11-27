import{B as e,D as t,M as n,V as r,a as i,i as a,k as o,m as s,o as c,p as l}from"./shell-CfO8M3GL.js";var u=2.2,d=4,f=.3,p=Math.cos(2*Math.PI/5),m=Math.sqrt(p/(1+p)),h=(e,t)=>{let n=new Float64Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++){let a=0;for(let n=0;n<4;n++)a+=e[r*4+n]*t[n*4+i];n[r*4+i]=a}return n},g=()=>{let e=new Float64Array(16);return e[0]=e[5]=e[10]=e[15]=1,e};function ee(e){let t=e[0]**2+e[1]**2+e[2]**2-e[3]**2,n=[e[0],e[1],e[2],-e[3]],r=new Float64Array(16);for(let i=0;i<4;i++)for(let a=0;a<4;a++)r[i*4+a]=+(i===a)-2*e[i]*n[a]/t;return r}var _=[];for(let e=0;e<3;e++)for(let t of[1,-1]){let n=[0,0,0,m];n[e]=t,_.push([e,t,ee(n)])}function v(){let e=e=>[3,7,11].map(t=>Math.round(e[t]/e[15]*1e5)).join(`,`),t=g(),n=[t],r=new Set([e(t)]);for(let t=0;t<n.length;t++)for(let[,,i]of _){let a=h(n[t],i);if(Math.acosh(a[15])>d)continue;let o=e(a);r.has(o)||(r.add(o),n.push(a))}return n}var{renderer:y,scene:b,camera:x,movement:S,run:te,onShoot:ne,shots:C,aim:w}=i({background:263435}),T=v(),E=new s(2*m,2*m,2*m),D={uG:{value:new n},uScale:{value:u},uTime:{value:0},uC:{value:m}},O=`
  uniform mat4 uG;
  uniform float uScale;
  varying vec2 vUv;
  varying vec4 vQ;
  varying vec3 vRef;
  void main() {
    vUv = uv;
    vRef = position;
    vec4 q = uG * instanceMatrix * vec4(position, 1.0);
    vQ = q;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(q.xyz * uScale, q.w);
  }`,k=`
  uniform float uTime, uC;
  varying vec2 vUv;
  varying vec4 vQ;
  varying vec3 vRef;
  vec3 hsv(float h, float s, float v) {
    vec3 k = clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
    return v * mix(vec3(1.0), k, s);
  }
  float hypDist() {                       // hyperbolic distance from the viewer
    float qq = vQ.w * vQ.w - dot(vQ.xyz, vQ.xyz);
    return acosh(max(vQ.w / sqrt(max(qq, 1e-12)), 1.0));
  }
  float edgeDist() { return min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)); }
  float hueAt(float d) {
    // colours flow outward from the viewer and drift slowly around each cube
    return fract(0.10 * d - 0.045 * uTime + 0.06 * (vRef.x + vRef.y + vRef.z) / uC);
  }`,A=.055,j=new e({uniforms:D,vertexShader:O,side:2,fragmentShader:`
    ${k}
    void main() {
      float e = edgeDist();
      if (e > ${A}) discard;
      float d = hypDist();
      float core = smoothstep(${A}, 0.0, e);
      float pulse = 0.75 + 0.25 * sin(2.6 * d - 1.7 * uTime);
      vec3 col = hsv(hueAt(d), 0.78, 1.0) * (0.35 + 0.9 * core * core) * pulse;
      col += vec3(1.0) * 0.35 * pow(core, 6.0);               // white-hot centre line
      col *= exp(-0.62 * d);
      gl_FragColor = vec4(col, 1.0);
    }`}),re=new e({uniforms:D,vertexShader:O,side:2,transparent:!0,depthWrite:!1,blending:2,fragmentShader:`
    ${k}
    void main() {
      if (edgeDist() <= ${A}) discard;
      float d = hypDist();
      if (d > 2.6) discard;
      // faint stained-glass panes, shimmering slowly
      float shimmer = 0.5 + 0.5 * sin(9.0 * (vUv.x + vUv.y) + 0.9 * uTime + 3.0 * d);
      vec3 col = hsv(hueAt(d) + 0.45, 0.65, 1.0) * (0.025 + 0.02 * shimmer) * exp(-0.9 * d);
      gl_FragColor = vec4(col, 1.0);
    }`});function M(e){let t=new o(E,e,T.length),r=new n;return T.forEach((e,n)=>{r.set(...e),t.setMatrixAt(n,r)}),t.instanceMatrix.needsUpdate=!0,t.frustumCulled=!1,t}var N=M(j),P=M(re);P.renderOrder=1,b.add(N,P);var F=g();function I(e,t){let n=Math.cosh(t),r=Math.sinh(t),i=g();for(let t=0;t<3;t++){for(let r=0;r<3;r++)i[t*4+r]+=(n-1)*e[t]*e[r];i[t*4+3]=r*e[t],i[12+t]=r*e[t]}return i[15]=n,i}function L(){let e=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2]-e[3]*t[3],t=[0,1,2,3].map(e=>[F[e*4],F[e*4+1],F[e*4+2],F[e*4+3]]),n=[3,0,1,2],r=[];for(let i of n){let n=t[i];for(let i of r){let r=e(n,t[i])/e(t[i],t[i]);for(let e=0;e<4;e++)n[e]-=r*t[i][e]}let a=Math.sqrt(Math.abs(e(n,n)));for(let e=0;e<4;e++)n[e]/=a;r.push(i)}t.forEach((e,t)=>e.forEach((e,n)=>{F[t*4+n]=e}))}function R(){for(let e=0;e<4;e++){let e=F[15],t=[-F[12]/e,-F[13]/e,-F[14]/e],n=0;for(let e=1;e<3;e++)Math.abs(t[e])>Math.abs(t[n])&&(n=e);if(Math.abs(t[n])<=m)return;let r=Math.sign(t[n]),i=_.find(([e,t])=>e===n&&t===r)[2];F=h(F,i),q(i)}}function z(e,t){let n=Math.hypot(...e);n<1e-9||t===0||(F=h(I(e.map(e=>e/n),-t),F),L(),R())}function B(){D.uG.value.set(...F)}var V=1.4,H=.045,U=()=>{let e=new Float64Array(16),t=[1,1,1,-1];for(let n=0;n<4;n++)for(let r=0;r<4;r++)e[n*4+r]=t[n]*F[r*4+n]*t[r];return e},W=(e,t)=>[0,1,2,3].map(n=>e[n*4]*t[0]+e[n*4+1]*t[1]+e[n*4+2]*t[2]+e[n*4+3]*t[3]);function G(e,t){let n=[t.x/u,t.y/u,t.z/u],r=Math.hypot(...n),i=r>1e-9?[...n.map(e=>Math.sinh(r)*e/r),Math.cosh(r)]:[0,0,0,1],a=e.x*i[0]+e.y*i[1]+e.z*i[2],o=[e.x+a*i[0],e.y+a*i[1],e.z+a*i[2],a*i[3]],s=Math.sqrt(o[0]**2+o[1]**2+o[2]**2-o[3]**2);o=o.map(e=>e/s);let c=U(),l=W(c,i);return{x:l,v:W(c,o),current:l}}ne((e,t)=>C.add(G(e,t)));function K(e,t){let n=V*t,r=Math.cosh(n),i=Math.sinh(n),a=e.x.map((t,n)=>r*t+i*e.v[n]),o=e.x.map((t,n)=>i*t+r*e.v[n]);e.x=a,e.v=o,e.current=a}function q(e){for(let t of C.balls)t.x=W(e,t.x),t.v=W(e,t.v),t.current=t.x,t.trail=t.trail.map(t=>W(e,t))}var J=new r(1,16,12);J.setAttribute(`aSize`,new t(new Float32Array(6).fill(1),1)),J.setAttribute(`aFade`,new t(new Float32Array(6).fill(1),1));var Y=new o(J,new e({uniforms:D,vertexShader:`
    uniform mat4 uG;
    uniform float uScale;
    attribute float aSize;
    attribute float aFade;
    varying vec3 vN;
    varying float vFade;
    varying vec4 vQ;
    void main() {
      vN = position;
      vFade = aFade;
      vec4 q = uG * instanceMatrix * vec4(position * ${H} * aSize, 1.0);
      vQ = q;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(q.xyz * uScale, q.w);
    }`,fragmentShader:`
    varying vec3 vN;
    varying float vFade;
    varying vec4 vQ;
    void main() {
      float qq = vQ.w * vQ.w - dot(vQ.xyz, vQ.xyz);
      float d = acosh(max(vQ.w / sqrt(max(qq, 1e-12)), 1.0));
      float shade = 0.55 + 0.45 * dot(normalize(vN), normalize(vec3(0.3, 0.8, 0.5)));
      vec3 col = mix(vec3(1.0, 0.45, 0.15), vec3(1.0, 0.95, 0.75), vFade) * shade * (0.35 + 0.65 * vFade);
      gl_FragColor = vec4(col * exp(-0.35 * d), 1.0);
    }`}),6);Y.frustumCulled=!1,Y.count=0,b.add(Y);var X=new n,Z=`
    uniform mat4 uG;
    uniform float uScale;
    vec4 toClip(vec4 P, out float d) {
      vec4 q = uG * P;
      float qq = q.w * q.w - dot(q.xyz, q.xyz);
      d = acosh(max(q.w / sqrt(max(qq, 1e-12)), 1.0));
      return projectionMatrix * modelViewMatrix * vec4(q.xyz * uScale, q.w);
    }`,Q=a(l,{uniforms:D,toVec4:e=>e,fog:.3,clip:Z});b.add(Q.mesh);var $=a(l,{uniforms:D,toVec4:e=>e,fog:.22,width:.007,max:260,clip:Z});b.add($.mesh);function ie(){let e=w();$.update(e?c(()=>G(e.dir,e.origin),K,e=>e.x.slice(),14,V):[])}function ae(){ie();let e=0;Q.update(C.segments());for(let t of C.heads()){t[3];let n=Math.hypot(t[0],t[1],t[2]),r=n>1e-9?[t[0]/n,t[1]/n,t[2]/n]:[1,0,0];X.set(...I(r,Math.asinh(n))),Y.setMatrixAt(e,X),e++}Y.count=e,Y.instanceMatrix.needsUpdate=!0}B(),te((e,t)=>{let n=S(),r=n.length();r>0&&z([n.x,n.y,n.z],f*e*r),C.update(e,K,e=>e.x.slice()),ae(),B(),D.uTime.value=t,y.render(b,x)}),document.getElementById(`cells`).textContent=T.length;