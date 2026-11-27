import{a as e,i as t,n,o as r,s as i}from"./shell-CfO8M3GL.js";/* empty css            */var{THREE:a,renderer:o,scene:s,camera:c,movement:l,run:u,onShoot:d,action:f,shots:p,onPersistent:ee,aim:te}=e({background:0}),m=3,h=Math.sqrt(1-2/Math.sqrt(5)),g=(1+Math.sqrt(5))/2,ne=[];for(let e of[1,-1])for(let t of[1,-1])ne.push([0,e,t*g],[e,t*g,0],[t*g,0,e]);var _=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},v=ne.map(_),y=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],b=[];for(let e=0;e<12;e++)for(let t=e+1;t<12;t++)for(let n=t+1;n<12;n++){let r=(e,t)=>Math.abs(y(v[e],v[t])-1/Math.sqrt(5))<1e-6;if(!(r(e,t)&&r(t,n)&&r(e,n)))continue;let i=_([0,1,2].map(r=>v[e][r]+v[t][r]+v[n][r])),a=h/y(i,v[e]);b.push(i.map(e=>e*a))}var x=[],re=(e,t)=>{let n=b.indexOf(e),r=b.indexOf(t),i=Math.min(n,r)+`,`+Math.max(n,r),a=x.findIndex(e=>e.k===i);return a<0&&(x.push({k:i,a:e,b:t}),a=x.length-1),a};function ie(){let e=[],t=[],n=[];for(let r of v){let i=b.filter(e=>Math.abs(y(e,r)-h)<1e-6),a=[0,1,2].map(e=>i.reduce((t,n)=>t+n[e],0)/5),o=_(i[0].map((e,t)=>e-a[t])),s=[r[1]*o[2]-r[2]*o[1],r[2]*o[0]-r[0]*o[2],r[0]*o[1]-r[1]*o[0]];i.sort((e,t)=>{let n=e=>Math.atan2(y(e.map((e,t)=>e-a[t]),s),y(e.map((e,t)=>e-a[t]),o));return n(e)-n(t)});for(let r=0;r<5;r++){e.push(...a,...i[r],...i[(r+1)%5]),t.push(1,0,0);let o=re(i[r],i[(r+1)%5]);n.push(o,o,o)}}let r=new a.BufferGeometry;return r.setAttribute(`position`,new a.Float32BufferAttribute(e,3)),r.setAttribute(`aEdge`,new a.Float32BufferAttribute(t,1)),r.setAttribute(`aArista`,new a.Float32BufferAttribute(n,1)),r}function ae(e){let t=e.reduce((e,t)=>e+t*t,0),n=new Float64Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++)n[r*4+i]=+(r===i)-2*e[r]*e[i]/t;return n}var oe=v.map(e=>ae([e[0],e[1],e[2],-h])),S=[i.identity()];{let e=e=>[3,7,11,15].map(t=>Math.round(e[t]*1e5)).join(`,`),t=new Set([e(S[0])]);for(let n=0;n<S.length;n++)for(let r of oe){let a=i.mul(S[n],r),o=e(a);t.has(o)||(t.add(o),S.push(a))}}var se=[[.18,.44,.82],[.88,.12,.75],[.89,.44,.11],[.24,.6,.23],[.83,.25,.2],[.95,.8,.2],[.42,.31,.78],[.1,.65,.65]],C=(()=>{ie().dispose();let e=new Uint8Array(30*S.length*4),t=new Map,n=[],r=(e,t)=>{let n=[t[0],t[1],t[2],1],r=[0,1,2,3].map(t=>e[t*4]*n[0]+e[t*4+1]*n[1]+e[t*4+2]*n[2]+e[t*4+3]*n[3]),i=Math.hypot(...r);return r.map(e=>e/i)};S.forEach((i,a)=>x.forEach((o,s)=>{let c=r(i,[0,1,2].map(e=>(o.a[e]+o.b[e])/2)).map(e=>Math.round(e*1e4)).join(`,`);t.has(c)||(t.set(c,t.size),n.push({A:r(i,o.a),B:r(i,o.b),lugares:[]}));let l=t.get(c),u=se[(l*5+(l>>3))%se.length],d=(a*30+s)*4;n[l].lugares.push(d),n[l].color=u,e[d]=u[0]*255,e[d+1]=u[1]*255,e[d+2]=u[2]*255,e[d+3]=255}));let i=new a.DataTexture(e,30,S.length,a.RGBAFormat);if(i.needsUpdate=!0,i.userData={datos:e,unicas:n},/[?&]prueba\b/.test(location.search)){for(let t of n[0].lugares)e[t+3]=128;console.log(`PRUEBA`,n.length,n[0].lugares.join(` `))}return i})(),w={uG:{value:new a.Matrix4},uSign:{value:1},uScale:{value:m},uTime:{value:0},uColores:{value:C}},ce=`
  uniform mat4 uG;
  uniform float uSign, uScale;
  attribute float aEdge;
  attribute float aArista;
  varying float vEdge;
  varying vec2 vColorUv;
  varying vec4 vQ;
  varying vec3 vRef;
  void main() {
    vEdge = aEdge;
    vColorUv = vec2((aArista + 0.5) / 30.0, (float(gl_InstanceID) + 0.5) / ${S.length}.0);
    vRef = position;
    vec4 q = uG * instanceMatrix * vec4(position, 1.0);
    vQ = q;
    vec4 h = uSign * q;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(h.xyz * uScale, h.w);
    // the projective depth is useless past π/2 (w < 0), so depth = distance travelled by the light,
    // normalised within this pass: d/π for short arcs, (2π − d − π)/π for long arcs
    float d = acos(clamp(q.w / length(q), -1.0, 1.0));
    float zn = uSign > 0.0 ? d / 3.14159265 : (3.14159265 - d) / 3.14159265;
    gl_Position.z = (2.0 * clamp(zn, 0.0, 1.0) - 1.0) * gl_Position.w;
  }`,le=`
  uniform float uTime, uSign;
  uniform sampler2D uColores;
  varying vec2 vColorUv;
  varying float vEdge;
  varying vec4 vQ;
  varying vec3 vRef;
  ${n}
  float sphDist() {             // distance travelled by the light: d (short arc) or 2π − d (long arc)
    float d = acos(clamp(vQ.w / length(vQ), -1.0, 1.0));
    return uSign > 0.0 ? d : 6.28318530718 - d;
  }`,ue=.09,de=new a.ShaderMaterial({uniforms:w,vertexShader:ce,side:a.DoubleSide,fragmentShader:`
    ${le}
    void main() {
      if (vEdge > ${ue}) discard;
      float d = sphDist();
      float core = smoothstep(${ue}, 0.0, vEdge);
      // cada arista con su color fijo (el mismo cuando se ve repetida a lo lejos); más tenue con la distancia
      vec4 tc = texture2D(uColores, vColorUv);
      vec3 col = tc.rgb * (0.45 + 0.75 * core * core) + 0.2 * pow(core, 6.0);
      // la arista elegida (alfa < 1): blanca y brillante, y se apaga menos con la distancia para que se vea su imagen lejana
      if (tc.a < 0.99) col = vec3(1.0, 0.97, 0.85) * (0.8 + 0.9 * core) * exp(-0.12 * d);
      else col *= exp(-0.3 * d);
      gl_FragColor = vec4(col, 1.0);
    }`}),fe=ie();function pe(e){let t=new a.InstancedMesh(fe,e,S.length),n=new a.Matrix4;return S.forEach((e,r)=>{n.set(...e),t.setMatrixAt(r,n)}),t.frustumCulled=!1,t}var T=pe(de);s.add(T);var E=-1;function me(e,t){let{datos:n,unicas:r}=C.userData;for(let i of r[e].lugares)n[i+3]=t?128:255;C.needsUpdate=!0}function he(e){let{unicas:t}=C.userData,n=e=>[0,1,2,3].map(t=>O[t*4]*e[0]+O[t*4+1]*e[1]+O[t*4+2]*e[2]+O[t*4+3]*e[3]),r=c.getWorldPosition(new a.Vector3).toArray(),i=-1,o=.035;t.forEach((t,a)=>{let s=n(t.A),c=n(t.B);for(let t=0;t<=8;t++){let n=[0,1,2,3].map(e=>s[e]*(1-t/8)+c[e]*(t/8)),l=[0,1,2].map(e=>n[e]*m-n[3]*r[e]),u=Math.hypot(...l);if(u<1e-6)continue;let d=(l[0]*e.x+l[1]*e.y+l[2]*e.z)/u,f=d>0?Math.acos(Math.min(1,d)):Math.acos(Math.min(1,-d))+.03;f<o&&(o=f,i=a)}}),E>=0&&me(E,!1),E=i===E?-1:i,E>=0&&me(E,!0)}var ge=new a.Raycaster;function D(){he(c.getWorldDirection(new a.Vector3))}o.domElement.addEventListener(`contextmenu`,e=>{if(e.preventDefault(),document.pointerLockElement)return D();let t=o.domElement.getBoundingClientRect();ge.setFromCamera(new a.Vector2((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),c),he(ge.ray.direction)}),f({key:`KeyH`,run:D}),/[?&]barra\b/.test(location.search)&&setTimeout(D,300);var O=i.identity();function _e(e,t){let n=Math.cos(t),r=Math.sin(t),a=i.identity();for(let t=0;t<3;t++){for(let r=0;r<3;r++)a[t*4+r]+=(n-1)*e[t]*e[r];a[t*4+3]=r*e[t],a[12+t]=-r*e[t]}return a[15]=n,a}function ve(){let e=[0,1,2,3].map(e=>Array.from(O.slice(e*4,e*4+4)));for(let t=0;t<4;t++){for(let n=0;n<t;n++){let r=e[t].reduce((t,r,i)=>t+r*e[n][i],0);e[t]=e[t].map((t,i)=>t-r*e[n][i])}let n=Math.hypot(...e[t]);e[t]=e[t].map(e=>e/n)}O=Float64Array.from(e.flat())}var ye=.9,be=.025,xe=(e,t)=>[0,1,2,3].map(n=>e[n]*t[0]+e[4+n]*t[1]+e[8+n]*t[2]+e[12+n]*t[3]);function Se(e,t){let n=[t.x/m,t.y/m,t.z/m],r=Math.hypot(...n),i=r>1e-9?[...n.map(e=>Math.sin(r)*e/r),Math.cos(r)]:[0,0,0,1],a=e.x*i[0]+e.y*i[1]+e.z*i[2],o=[e.x-a*i[0],e.y-a*i[1],e.z-a*i[2],-a*i[3]],s=Math.hypot(...o);o=o.map(e=>e/s);let c=xe(O,i);return{x:c,v:xe(O,o),current:c}}d((e,t)=>{X.visible?Ye(e):p.add(Se(e,t))});function Ce(e,t){let n=ye*t,r=Math.cos(n),i=Math.sin(n),a=e.x.map((t,n)=>r*t+i*e.v[n]),o=e.x.map((t,n)=>-i*t+r*e.v[n]);e.x=a,e.v=o,e.current=a}var we=new a.SphereGeometry(1,16,12);we.setAttribute(`aSize`,new a.InstancedBufferAttribute(new Float32Array(6).fill(1),1)),we.setAttribute(`aFade`,new a.InstancedBufferAttribute(new Float32Array(6).fill(1),1));var k=new a.InstancedMesh(we,new a.ShaderMaterial({uniforms:w,vertexShader:`
    uniform mat4 uG;
    uniform float uSign, uScale;
    attribute float aSize;
    attribute float aFade;
    varying vec3 vN;
    varying float vFade;
    varying float vD;
    void main() {
      vN = position;
      vFade = aFade;
      vec4 q = uG * instanceMatrix * vec4(position * ${be} * aSize, 1.0);
      vec4 h = uSign * q;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(h.xyz * uScale, h.w);
      float d = acos(clamp(q.w / length(q), -1.0, 1.0));
      vD = uSign > 0.0 ? d : 6.28318530718 - d;
      float zn = uSign > 0.0 ? d / 3.14159265 : (3.14159265 - d) / 3.14159265;
      gl_Position.z = (2.0 * clamp(zn, 0.0, 1.0) - 1.0) * gl_Position.w;
    }`,fragmentShader:`
    varying vec3 vN;
    varying float vFade;
    varying float vD;
    void main() {
      float shade = 0.55 + 0.45 * dot(normalize(vN), normalize(vec3(0.3, 0.8, 0.5)));
      vec3 col = mix(vec3(1.0, 0.45, 0.15), vec3(1.0, 0.95, 0.75), vFade) * shade * (0.35 + 0.65 * vFade);
      gl_FragColor = vec4(col * exp(-0.25 * vD), 1.0);
    }`}),6);k.frustumCulled=!1,k.count=0,s.add(k);var Te=new a.Matrix4,A=`
  uniform mat4 uG;
  uniform float uSign, uScale;
  vec4 s3Clip(vec4 p, out float dist) {
    vec4 h = uSign * p;
    vec4 c = projectionMatrix * modelViewMatrix * vec4(h.xyz * uScale, h.w);
    float d = acos(clamp(p.w, -1.0, 1.0));
    dist = uSign > 0.0 ? d : 6.28318530718 - d;
    float zn = uSign > 0.0 ? d / 3.14159265 : (3.14159265 - d) / 3.14159265;
    c.z = (2.0 * clamp(zn, 0.0, 1.0) - 1.0) * c.w;
    return c;
  }`,Ee=t(a,{uniforms:w,toVec4:e=>e,fog:.25,clip:`${A}
    vec4 toClip(vec4 P, out float d) { return s3Clip(normalize(uG * P), d); }`});s.add(Ee.mesh);var De=t(a,{uniforms:w,toVec4:e=>e,fog:.2,width:.007,max:260,clip:`${A}
    vec4 toClip(vec4 P, out float d) { return s3Clip(normalize(uG * P), d); }`});s.add(De.mesh);function Oe(){let e=te();De.update(e&&!X.visible?r(()=>Se(e.dir,e.origin),Ce,e=>e.x.slice(),2*Math.PI,ye):[]);let t=0;Ee.update(p.segments());for(let e of p.heads()){let n=Math.hypot(e[0],e[1],e[2]),r=n>1e-9?[e[0]/n,e[1]/n,e[2]/n]:[1,0,0];Te.set(..._e(r,Math.atan2(n,e[3]))),k.setMatrixAt(t,Te),t++}k.count=t,k.instanceMatrix.needsUpdate=!0}var ke=(1+Math.sqrt(5))/2,j=[{name:`Hopf: v = (−y, x, −w, z) — cada órbita es un círculo máximo y dos órbitas cualesquiera están enlazadas`,f:([e,t,n,r])=>[-t,e,-r,n]},{name:`Hopf al revés: v = (−y, x, w, −z) — las fibras se enlazan con la quiralidad opuesta`,f:([e,t,n,r])=>[-t,e,r,-n]},{name:`Toro irracional: v = (−y, x, −φw, φz) — las órbitas se enrollan en toros de Clifford sin cerrarse`,f:([e,t,n,r])=>[-t,e,-ke*r,ke*n]},{name:`Rotación en un plano: v = (−y, x, 0, 0) — se anula en todo el círculo máximo x = y = 0`,f:([e,t])=>[-t,e,0,0]},{name:`Gradiente de la altura w: fuente en (0,0,0,−1) y sumidero en (0,0,0,1)`,f:e=>{let t=[0,0,0,1],n=e[3];return t.map((t,r)=>1.6*(t-n*e[r]))}}],M=0,N=!1,P=700,F=300,Ae=40,je=.05,Me=.55,I=new Float64Array(P*4),L=new Float32Array(P),Ne=new Float32Array(P*4),Pe=()=>{let e;do e=[0,0,0,0].map(()=>Math.random()*2-1);while(Math.hypot(...e)>1||Math.hypot(...e)<.001);let t=Math.hypot(...e);return e.map(e=>e/t)},Fe=new Float32Array(P*F*4),R=0,z=0,B=0;function Ie(e){I.set(Pe(),e*4),Ne[e*4]=z,L[e]=4+8*Math.random()}for(let e=0;e<P;e++)Ie(e);var V=new a.DataTexture(Fe,P,F,a.RGBAFormat,a.FloatType),H=new a.DataTexture(Ne,P,1,a.RGBAFormat,a.FloatType);V.needsUpdate=!0,H.needsUpdate=!0,w.uHead={value:0},w.uCount={value:0},w.uLen={value:Ae},w.uTrail={value:V},w.uBirth={value:H};var Le=`
  ${A}
  uniform sampler2D uTrail, uBirth;
  uniform float uHead, uCount, uLen;
  float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
  vec4 sampleAt(int slot, int i) { return normalize(uG * texelFetch(uTrail, ivec2(i, slot), 0)); }`,Re=`
  uniform float uTime;
  varying float vFade;
  varying float vSeed;
  varying float vD;
  ${n}
  void main() {
    vec3 col = hsv(fract(vSeed * 0.35 + 0.55 + 0.03 * uTime), 0.6 * (1.0 - pow(vFade, 10.0)), 1.0);
    col *= (0.12 + 0.88 * pow(vFade, 1.5)) * exp(-0.3 * vD);
    gl_FragColor = vec4(col, 1.0);
  }`,ze={transparent:!0,depthWrite:!1,blending:a.AdditiveBlending,side:a.DoubleSide},Be=new a.BufferGeometry;Be.setAttribute(`position`,new a.Float32BufferAttribute([0,-1,0,0,1,0,1,-1,0,1,1,0],3)),Be.setIndex([0,2,1,1,2,3]);var Ve=new a.InstancedMesh(Be,new a.ShaderMaterial({uniforms:w,...ze,vertexShader:`
    ${Le}
    varying float vFade;
    varying float vSeed;
    varying float vD;
    void main() {
      int k = gl_InstanceID / ${P};
      int i = gl_InstanceID - k * ${P};
      int k2 = (k + 299) % ${F};                        // the next older slot
      float age = mod(uHead - float(k) + ${F}.0, ${F}.0);
      float born = texelFetch(uBirth, ivec2(i, 0), 0).x;
      // keep segments within the visible length and not older than the particle
      if (age + 1.0 > uLen || uCount - age - 1.0 < born) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      float da, db;
      vec4 qa = sampleAt(k, i), qb = sampleAt(k2, i);
      vec4 ca = s3Clip(qa, da), cb = s3Clip(qb, db);
      if (ca.w <= 0.0 || cb.w <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      vec2 dir = cb.xy / cb.w - ca.xy / ca.w;
      dir = length(dir) > 1e-7 ? normalize(dir) : vec2(1.0, 0.0);
      vec2 nrm = vec2(-dir.y, dir.x);
      float end = position.x;
      vec4 c = end < 0.5 ? ca : cb;
      float fade = uLen > 41.0 ? 0.85 : 1.0 - (age + end) / uLen;
      c.xy += nrm * position.y * 0.0035 * (0.25 + 0.75 * fade) * c.w;
      vFade = fade;
      vSeed = hash(float(i));
      vD = end < 0.5 ? da : db;
      gl_Position = c;
    }`,fragmentShader:Re}),P*F);Ve.frustumCulled=!1;var He=new a.InstancedMesh(new a.IcosahedronGeometry(1,1),new a.ShaderMaterial({uniforms:w,...ze,vertexShader:`
    ${Le}
    varying float vFade;
    varying float vSeed;
    varying float vD;
    void main() {
      int i = gl_InstanceID;
      vec4 q = sampleAt(int(uHead), i);
      vec4 o = vec4(position, 0.0);
      vec4 p = normalize(q + 0.0055 * (o - dot(o, q) * q));
      vFade = 1.0;
      vSeed = hash(float(i));
      gl_Position = s3Clip(p, vD);
    }`,fragmentShader:Re}),P);He.frustumCulled=!1;var U=new a.Group;U.add(Ve,He),U.visible=!1,s.add(U);function Ue(e){let t=j[M].f,n=Me*e;for(let r=0;r<P;r++){if(!p.persistent&&(L[r]-=e,L[r]<=0)){Ie(r);continue}let i=Array.from(I.subarray(r*4,r*4+4)),a=t(i),o=t(i.map((e,t)=>e+.5*n*a[t])),s=i.map((e,t)=>e+n*o[t]),c=Math.hypot(...s);s=s.map(e=>e/c),I.set(s,r*4)}B+=e,B>=je&&(B=0,R=(R+1)%F,z++);let r=R*P*4;for(let e=0;e<P*4;e++)Fe[r+e]=I[e];V.addUpdateRange&&(V.clearUpdateRanges(),V.addUpdateRange(r,P*4)),V.needsUpdate=!0,H.needsUpdate=!0,w.uHead.value=R,w.uCount.value=z,w.uLen.value=p.persistent?F:Ae}var W=48,We=.02,G=700,K=10,Ge=[2*Math.PI,2*Math.PI,4*Math.PI,2*Math.PI,5],q=new a.InstancedBufferGeometry;q.setAttribute(`position`,new a.Float32BufferAttribute([0,-1,0,0,1,0,1,-1,0,1,1,0],3)),q.setIndex([0,2,1,1,2,3]);var J=new Float32Array(W*G*4),Ke=new Float32Array(W*G*4),qe=new Float32Array(W*G),Y=new Float32Array(W*G);q.setAttribute(`aA`,new a.InstancedBufferAttribute(J,4)),q.setAttribute(`aB`,new a.InstancedBufferAttribute(Ke,4)),q.setAttribute(`aHue`,new a.InstancedBufferAttribute(qe,1)),q.setAttribute(`aLine`,new a.InstancedBufferAttribute(Y,1)),w.uSel={value:-1},q.instanceCount=0;var X=new a.Mesh(q,new a.ShaderMaterial({uniforms:w,transparent:!0,depthWrite:!1,blending:a.AdditiveBlending,side:a.DoubleSide,vertexShader:`
    ${A}
    attribute vec4 aA;
    attribute vec4 aB;
    attribute float aHue;
    attribute float aLine;
    uniform float uSel;
    varying float vGlow;
    varying float vHue;
    varying float vD;
    void main() {
      float da, db;
      vec4 ca = s3Clip(normalize(uG * aA), da), cb = s3Clip(normalize(uG * aB), db);
      if (ca.w <= 0.0 || cb.w <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      vec2 dir = cb.xy / cb.w - ca.xy / ca.w;
      dir = length(dir) > 1e-7 ? normalize(dir) : vec2(1.0, 0.0);
      bool atA = position.x < 0.5;
      vec4 c = atA ? ca : cb;
      bool chosen = uSel >= 0.0 && abs(aLine - uSel) < 0.5;
      // the selected line is thicker and brighter, the others step back
      vGlow = uSel < 0.0 ? 1.0 : (chosen ? 2.4 : 0.3);
      c.xy += vec2(-dir.y, dir.x) * position.y * (chosen ? 0.009 : 0.0045) * c.w;
      vHue = aHue;
      vD = atA ? da : db;
      gl_Position = c;
    }`,fragmentShader:`
    uniform float uTime;
    varying float vHue;
    varying float vD;
    varying float vGlow;
    ${n}
    void main() {
      float sat = vGlow > 1.5 ? 0.35 : 0.65;
      gl_FragColor = vec4(hsv(fract(vHue + 0.02 * uTime), sat, 1.0) * 0.9 * vGlow * exp(-0.28 * vD / min(vGlow, 1.6)), 1.0);
    }`}));X.frustumCulled=!1,X.visible=!1,s.add(X);function Je(){let e=j[M].f,t=Ge[M],n=(t,n)=>{let r=(e,t,n)=>e.map((e,r)=>e+n*t[r]),i=e(t),a=e(r(t,i,n/2)),o=e(r(t,a,n/2)),s=e(r(t,o,n)),c=t.map((e,t)=>e+n/6*(i[t]+2*a[t]+2*o[t]+s[t])),l=Math.hypot(...c);return c.map(e=>e/l)},r=M===4,i=0;for(let e=0;e<K;e++){let a=Pe(),o=e/K;for(let s of r?[1,-1]:[1]){let c=a,l=Math.min(Math.ceil(t/We),r?G/2:G);for(let t=0;t<l;t++){let t=n(c,s*We);J.set(c,i*4),Ke.set(t,i*4),qe[i]=o,Y[i]=e,i++,c=t}}}q.instanceCount=i;for(let e of[`aA`,`aB`,`aHue`,`aLine`])q.attributes[e].needsUpdate=!0;w.uSel.value=-1}function Ye(e){let t=[e.x,e.y,e.z],n=-1,r=Math.cos(4*Math.PI/180);for(let e=0;e<q.instanceCount;e++){let i=e*4,a=[0,1,2].map(e=>O[e*4]*J[i]+O[e*4+1]*J[i+1]+O[e*4+2]*J[i+2]+O[e*4+3]*J[i+3]),o=Math.hypot(...a);if(o<1e-6)continue;let s=Math.abs(t[0]*a[0]+t[1]*a[1]+t[2]*a[2])/o;s>r&&(r=s,n=Y[e])}w.uSel.value=n===w.uSel.value?-1:n}function Z(){let e=N&&p.persistent;U.visible=N&&!e,X.visible=e,e&&Je()}ee(()=>{Z(),$()});var Q=e=>{K=Math.max(2,Math.min(W,K+e)),X.visible&&Je(),$()};f({key:`Equal`,run:()=>Q(2)}),f({key:`NumpadAdd`,run:()=>Q(2)}),f({key:`Minus`,run:()=>Q(-2)}),f({key:`NumpadSubtract`,run:()=>Q(-2)});var Xe=document.getElementById(`flow`);function $(){Xe&&(Xe.textContent=N?`Flujo: ${j[M].name}${p.persistent?` · ${K} líneas de flujo (+ / −)`:``}`:`Flujo apagado (F o A/X para encenderlo)`)}f({key:`KeyF`,button:4,run:()=>{N=!N,Z(),$()}}),f({key:`KeyB`,button:5,run:()=>{T.visible=!T.visible}}),f({key:`KeyG`,button:3,run:()=>{M=(M+1)%j.length,Z(),$()}}),new URLSearchParams(location.search).has(`flujo`)&&(N=!0,Z()),$(),o.autoClear=!1,u((e,t)=>{N&&!p.persistent&&Ue(e),p.update(e,Ce,e=>e.x.slice()),Oe();let n=l(),r=n.length();r>0&&(O=i.mul(_e([n.x/r,n.y/r,n.z/r],-.22*e*r),O),ve()),w.uG.value.set(...O),w.uTime.value=t,o.clear(),w.uSign.value=-1,o.render(s,c),o.clearDepth(),w.uSign.value=1,o.render(s,c)}),document.getElementById(`info`).textContent=`${S.length} dodecaedros`;