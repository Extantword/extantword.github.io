import{a as e,i as t,n,o as r,t as i}from"./shell-CfO8M3GL.js";/* empty css            */var{THREE:a,renderer:o,scene:s,camera:c,movement:l,run:u,onShoot:d,shots:f,aim:p}=e({background:394250}),m=1.25,h=4,g=3,_=1.6,v=.45,y=.045,b=.14;function x(){let e=[],t=[],n=[],r=[],i=0;for(let a=0;a<3;a++){let o=[0,0,0];o[a]=1;let s=a===2?[1,0,0]:[0,0,1],c=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]];for(let r=0;r<=18;r++)for(let i=0;i<6;i++){let o=2*Math.PI*i/6;e.push(a),t.push(r/18),n.push(...[0,1,2].map(e=>y*(Math.cos(o)*s[e]+Math.sin(o)*c[e])))}for(let e=0;e<18;e++)for(let t=0;t<6;t++){let n=i+e*6+t,a=i+e*6+(t+1)%6;r.push(n,a,n+6,a,a+6,n+6)}i+=114}let o=new a.SphereGeometry(b,12,8),s=o.attributes.position;for(let r=0;r<s.count;r++)e.push(3),t.push(0),n.push(s.getX(r),s.getY(r),s.getZ(r));for(let e of o.index.array)r.push(i+e);let c=new a.BufferGeometry;return c.setAttribute(`position`,new a.Float32BufferAttribute(n,3)),c.setAttribute(`aKind`,new a.Float32BufferAttribute(e,1)),c.setAttribute(`aT`,new a.Float32BufferAttribute(t,1)),c.setIndex(r),c}var S=x(),C=[];for(let e=-4;e<=h;e++)for(let t=-4;t<=h;t++)for(let n=-3;n<=g;n++)C.push(m*e,m*t,m*m*(n+e*t/2));S.setAttribute(`aQ`,new a.InstancedBufferAttribute(new Float32Array(C),3));var w=C.length/3,T={uP:{value:new a.Vector3},uLambda:{value:m},uScale:{value:_},uTime:{value:0}},E=new a.ShaderMaterial({uniforms:T,vertexShader:`
    uniform vec3 uP;
    uniform float uLambda, uScale;
    attribute vec3 aQ;
    attribute float aKind;
    attribute float aT;
    varying float vDist;
    varying float vKind;
    varying vec3 vOff;
    vec3 nilMul(vec3 a, vec3 b) { return vec3(a.xy + b.xy, a.z + b.z + 0.5 * (a.x * b.y - a.y * b.x)); }
    vec3 nilLog(vec3 p) {
      float r = length(p.xy);
      float lo = -3.1415, hi = 3.1415;
      for (int i = 0; i < 22; i++) {
        float s = 0.5 * (lo + hi);
        float sn = sin(s);
        float f = 2.0 * s + (abs(s) < 1e-4 ? r * r * s / 3.0 : r * r * (2.0 * s - sin(2.0 * s)) / (8.0 * sn * sn));
        if (f < p.z) lo = s; else hi = s;
      }
      float s = 0.5 * (lo + hi);
      float A = abs(s) < 1e-4 ? r : r * s / sin(s);
      float al = atan(p.y, p.x) - s;
      return vec3(A * cos(al), A * sin(al), 2.0 * s);
    }
    void main() {
      vec3 axisPoint = vec3(0.0);
      if (aKind < 0.5) axisPoint = vec3(aT * uLambda, 0.0, 0.0);
      else if (aKind < 1.5) axisPoint = vec3(0.0, aT * uLambda, 0.0);
      else if (aKind < 2.5) axisPoint = vec3(0.0, 0.0, aT * uLambda * uLambda);
      vec3 v = nilMul(nilMul(aQ, axisPoint), position);       // Q · γ(t) · offset
      vec3 rel = nilMul(-uP, v);                             // P⁻¹ · v
      vec3 L = nilLog(rel);
      vDist = length(L);
      vKind = aKind;
      vOff = position;
      // frame (e₁, e₂, e₃) → render axes (x, −z, y): e₃ points up
      gl_Position = projectionMatrix * modelViewMatrix * vec4(vec3(L.x, L.z, -L.y) * uScale, 1.0);
    }`,fragmentShader:`
    uniform float uTime;
    varying float vDist;
    varying float vKind;
    varying vec3 vOff;
    ${n}
    void main() {
      vec3 n = normalize(vOff);
      float shade = 0.55 + 0.45 * dot(n, normalize(vec3(0.4, 0.3, 0.8)));
      float hue = fract(0.21 * vKind + 0.05 * vDist - 0.045 * uTime);
      float sat = vKind > 2.5 ? 0.25 : 0.75;
      float pulse = 0.75 + 0.25 * sin(2.4 * vDist - 1.8 * uTime);
      vec3 col = hsv(hue, sat, 1.0) * shade * pulse * exp(-0.16 * vDist);
      gl_FragColor = vec4(col, 1.0);
    }`}),D=new a.InstancedMesh(S,E,w);D.frustumCulled=!1,s.add(D);var O=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]+.5*(e[0]*t[1]-e[1]*t[0])];function k(e,t){let n=Math.hypot(e[0],e[1]),r=e[2],i=Math.atan2(e[1],e[0]);if(Math.abs(r)<1e-9)return[n*t*Math.cos(i),n*t*Math.sin(i),0];let a=r*t/2;return[2*n/r*Math.sin(a)*Math.cos(a+i),2*n/r*Math.sin(a)*Math.sin(a+i),r*t+n*n/(2*r)*(t-Math.sin(r*t)/r)]}var A=[.42*m,.47*m,.3*m*m];function j(){let e=Math.round(A[0]/m),t=Math.round(A[1]/m),n=[m*e,m*t,m*m*(e*t)/2];A=O([-n[0],-n[1],-n[2]],A);let r=Math.round(A[2]/(m*m));A=O([0,0,-1.25*m*r],A);let i=O([0,0,-1.25*m*r],[-n[0],-n[1],-n[2]]);if(i.some(e=>e!==0))for(let e of f.balls)e.Q0=O(i,e.Q0),e.current=O(i,e.current),e.trail=e.trail.map(e=>O(i,e))}var M=1.5,N=.05;function P(e,t){let n=O(A,[t.x/_,-t.z/_,t.y/_]);return{Q0:n,d:[e.x,-e.z,e.y],t:0,current:n.slice()}}d((e,t)=>f.add(P(e,t)));function F(e,t){e.t+=M*t,e.current=O(e.Q0,k(e.d,e.t))}function I(e){let t=Math.hypot(e[0],e[1]),n=-Math.PI+1e-6,r=Math.PI-1e-6;for(let i=0;i<40;i++){let i=.5*(n+r),a=Math.sin(i);2*i+(Math.abs(i)<1e-4?t*t*i/3:t*t*(2*i-Math.sin(2*i))/(8*a*a))<e[2]?n=i:r=i}let i=.5*(n+r),a=Math.abs(i)<1e-4?t:t*i/Math.sin(i),o=Math.atan2(e[1],e[0])-i;return[a*Math.cos(o),a*Math.sin(o),2*i]}var L=new a.IcosahedronGeometry(1,2);L.setAttribute(`aFade`,new a.InstancedBufferAttribute(new Float32Array(6).fill(1),1));var R=new a.InstancedMesh(L,new a.ShaderMaterial({vertexShader:`
    attribute float aFade;
    varying vec3 vN;
    varying float vFade;
    varying float vDepth;
    void main() {
      vN = position; vFade = aFade;
      vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      vDepth = length(mv.xyz) / ${_.toFixed(3)};
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    varying vec3 vN;
    varying float vFade;
    varying float vDepth;
    void main() {
      float shade = 0.55 + 0.45 * dot(normalize(vN), normalize(vec3(0.3, 0.8, 0.5)));
      vec3 col = mix(vec3(1.0, 0.45, 0.15), vec3(1.0, 0.95, 0.75), vFade) * shade * (0.35 + 0.65 * vFade);
      gl_FragColor = vec4(col * exp(-0.16 * vDepth), 1.0);
    }`}),6);R.frustumCulled=!1,R.count=0,s.add(R);var z=new a.Matrix4,B=e=>{let t=I(O([-A[0],-A[1],-A[2]],e));return[t[0]*_,t[2]*_,-t[1]*_,1]},V=t(a,{clip:i(_),fog:.16,toVec4:B});s.add(V.mesh);var H=t(a,{clip:i(_),fog:.14,width:.007,max:260,toVec4:B});s.add(H.mesh);function U(){let e=0;for(let t of f.heads()){let[n,r,i]=B(t),a=N*_;z.makeScale(a,a,a).setPosition(n,r,i),R.setMatrixAt(e,z),e++}R.count=e,R.instanceMatrix.needsUpdate=!0,V.update(f.segments());let t=p();H.update(t?r(()=>P(t.dir,t.origin),F,e=>e.current.slice(),10,M):[])}u((e,t)=>{let n=l(),r=n.length();if(r>0){let t=[n.x/r,-n.z/r,n.y/r];A=O(A,k(t,v*e*r)),j()}f.update(e,F,e=>e.current.slice()),U(),T.uP.value.set(...A),T.uTime.value=t,o.render(s,c)}),document.getElementById(`info`).textContent=`${w} nodos`;