import{a as e,i as t,n,o as r,t as i}from"./shell-CfO8M3GL.js";function a({kappa:a,p:o,q:s,radius:c,floors:l,floorHeight:u,scale:d,title:f}){let{THREE:p,renderer:m,scene:h,camera:g,movement:ee,run:te,onShoot:ne,shots:_,aim:re}=e({background:a<0?263691:525579}),v=a>0,y=1/Math.tan(Math.PI/o),b=1/Math.tan(Math.PI/s),x=v?Math.acos(y*b):Math.acosh(y*b),S=v?Math.tan(x):Math.tanh(x),C=S*Math.cos(Math.PI/o),w=e=>{let t=2*Math.PI*e/o;return[S*Math.cos(t),S*Math.sin(t)]},T=[1,1,v?1:-1],E=(e,t)=>{let n=new Float64Array(9);for(let r=0;r<3;r++)for(let i=0;i<3;i++){let a=0;for(let n=0;n<3;n++)a+=e[r*3+n]*t[n*3+i];n[r*3+i]=a}return n},D=()=>new Float64Array([1,0,0,0,1,0,0,0,1]),ie=e=>{let t=e[0]**2+e[1]**2+T[2]*e[2]**2,n=new Float64Array(9);for(let r=0;r<3;r++)for(let i=0;i<3;i++)n[r*3+i]=+(r===i)-2*e[r]*T[i]*e[i]/t;return n},O=[];for(let e=0;e<o;e++){let t=2*Math.PI*(e+.5)/o;O.push({n:[Math.cos(t),Math.sin(t)],R:ie([Math.cos(t),Math.sin(t),v?-C:C])})}let ae=e=>v?Math.acos(Math.max(-1,Math.min(1,e[8]))):Math.acosh(e[8]),k=[D()];{let e=e=>[2,5,8].map(t=>Math.round(e[t]*1e5)).join(`,`),t=new Set([e(k[0])]);for(let n=0;n<k.length;n++)for(let{R:r}of O){let i=E(k[n],r);if(!v&&ae(i)>c)continue;let a=e(i);t.has(a)||(t.add(a),k.push(i))}}let A=.035;function oe(){let e=[],t=[],n=(n,r,i,a,o,s,c,l)=>{e.push(...n,...r,...i,...n,...i,...a),t.push(o,s,c,o,c,l)};for(let e=0;e<o;e++){let t=w(e),r=w(e+1),i=[r[0]-t[0],r[1]-t[1]],a=Math.hypot(...i),o=[-i[1]/a,i[0]/a],s=(e,n,r)=>[t[0]+i[0]*e+o[0]*n,r,t[1]+i[1]*e+o[1]*n],c=[[-.035,-.035],[A,-.035],[A,A],[-.035,A]];for(let e=0;e<14;e++){let t=e/14,r=(e+1)/14;for(let e=0;e<4;e++){let[i,a]=c[e],[o,l]=c[(e+1)%4];n(s(t,i,a),s(t,o,l),s(r,o,l),s(r,i,a),0,0,0,0)}}let l=(e,n,r)=>[t[0]+e,r,t[1]+n],u=[[-.035,-.035],[A,-.035],[A,A],[-.035,A]];for(let e=0;e<6;e++){let t=e/6*1,r=(e+1)/6*1;for(let e=0;e<4;e++){let[i,a]=u[e],[o,s]=u[(e+1)%4];n(l(i,a,t),l(o,s,t),l(o,s,r),l(i,a,r),1,1,1,1)}}}let r=new p.BufferGeometry;return r.setAttribute(`position`,new p.Float32BufferAttribute(e,3)),r.setAttribute(`aPillar`,new p.Float32BufferAttribute(t,1)),r}let j=oe(),M=k.length*l,N=new p.InstancedMesh(j,null,M),P=new Float32Array(M);{let e=new p.Matrix4,t=0;for(let n=0;n<l;n++)for(let r of k)e.set(r[0],0,r[1],r[2],0,1,0,0,r[3],0,r[4],r[5],r[6],0,r[7],r[8]),N.setMatrixAt(t,e),P[t]=n-(l-1)/2,t++}j.setAttribute(`aFloor`,new p.InstancedBufferAttribute(P,1)),N.frustumCulled=!1;let F={uG:{value:new p.Matrix4},uT0:{value:0},uH:{value:u},uScale:{value:d},uTime:{value:0},uWrap:{value:0}};N.material=new p.ShaderMaterial({uniforms:F,side:p.DoubleSide,vertexShader:`
      uniform mat4 uG;
      uniform float uT0, uH, uScale, uWrap;
      attribute float aFloor;
      attribute float aPillar;
      varying float vDist;
      varying float vHeight;
      varying float vPillar;
      void main() {
        // horizontal point on the hyperboloid / sphere
        vec2 k = position.xz;
        vec3 x = vec3(k, 1.0) / sqrt(max(1.0 ${v?`+`:`-`} dot(k, k), 1e-6));
        vec4 q = uG * instanceMatrix * vec4(x.x, 0.0, x.y, x.z);
        float w = q.w;
        vec2 h2 = q.xz;
        float r = length(h2);
        ${v?`float alpha = atan(r, w);                                  // in [0, π]`:`float alpha = log(w + sqrt(max(w * w - 1.0, 0.0)));        // acosh`}
        vec2 u = r > 1e-6 ? h2 / r : vec2(0.0);
        if (uWrap > 0.5) { alpha = alpha - 6.28318530718; }   // long way round: −u, length 2π − α
        float height = (aFloor + position.y * (aPillar > 0.5 ? 1.0 : 0.0)) * uH
                     + (aPillar > 0.5 ? 0.0 : position.y) - uT0;
        vec3 L = vec3(alpha * u.x, height, alpha * u.y);
        vDist = length(L);
        vHeight = height;
        vPillar = aPillar;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(L * uScale, 1.0);
      }`,fragmentShader:`
      uniform float uTime, uH;
      varying float vDist;
      varying float vHeight;
      varying float vPillar;
      ${n}
      void main() {
        float hue = fract(0.06 * vDist + 0.11 * vHeight / uH - 0.05 * uTime + 0.18 * vPillar);
        float pulse = 0.72 + 0.28 * sin(2.2 * vDist - 1.6 * uTime);
        vec3 col = hsv(hue, 0.72, 1.0) * pulse;
        col *= exp(-0.11 * vDist);
        gl_FragColor = vec4(col, 1.0);
      }`}),h.add(N);let I=D(),L=u/2;function se(e,t){let n=v?Math.cos(t):Math.cosh(t),r=v?Math.sin(t):Math.sinh(t),i=D();for(let t=0;t<2;t++){for(let r=0;r<2;r++)i[t*3+r]+=(n-1)*e[t]*e[r];i[t*3+2]=r*e[t],i[6+t]=(v?-1:1)*r*e[t]}return i[8]=n,i}function ce(){let e=(e,t)=>e[0]*t[0]+e[1]*t[1]+T[2]*e[2]*t[2],t=[0,1,2].map(e=>[I[e*3],I[e*3+1],I[e*3+2]]);for(let n of[2,0,1]){for(let r of[2,0,1]){if(r===n)break;let i=e(t[n],t[r])/e(t[r],t[r]);t[n]=t[n].map((e,n)=>e-i*t[r][n])}let r=Math.sqrt(Math.abs(e(t[n],t[n])));t[n]=t[n].map(e=>e/r)}I=Float64Array.from(t.flat())}function le(){if(!v)for(let e=0;e<4;e++){let e=I[8],t=[-I[6]/e,-I[7]/e],n=O.find(({n:e})=>e[0]*t[0]+e[1]*t[1]>C);if(!n)return;I=E(I,n.R);for(let e of _.balls)e.x=z(n.R,e.x),e.v=z(n.R,e.v),e.current=[e.x,e.h],e.trail=e.trail.map(([e,t])=>[z(n.R,e),t])}}let R=1.6,z=(e,t)=>[0,1,2].map(n=>e[n*3]*t[0]+e[n*3+1]*t[1]+e[n*3+2]*t[2]),ue=()=>{let e=new Float64Array(9);for(let t=0;t<3;t++)for(let n=0;n<3;n++)e[t*3+n]=T[t]*I[n*3+t]*T[n];return e};function B(e,t){let n=[t.x/d,t.z/d],r=Math.hypot(...n),i=v?Math.cos(r):Math.cosh(r),a=v?Math.sin(r):Math.sinh(r),o=r>1e-9?[a*n[0]/r,a*n[1]/r,i]:[0,0,1],s=Math.hypot(e.x,e.z),c=s>1e-6?[e.x/s,e.z/s,0]:[1,0,0],l=c[0]*o[0]+c[1]*o[1],u=v?c.map((e,t)=>e-l*o[t]):c.map((e,t)=>e+l*o[t]),f=Math.sqrt(Math.abs(u[0]**2+u[1]**2+T[2]*u[2]**2));u=u.map(e=>e/f);let p=ue(),m=z(p,o),h=L+t.y/d;return{x:m,v:z(p,u),h,vh:R*e.y,sp:R*s,current:[m,h]}}ne((e,t)=>_.add(B(e,t)));function V(e,t){let n=e.sp*t,r=v?Math.cos(n):Math.cosh(n),i=v?Math.sin(n):Math.sinh(n),a=e.x.map((t,n)=>r*t+i*e.v[n]),o=e.x.map((t,n)=>(v?-i:i)*t+r*e.v[n]);e.x=a,e.v=o,e.h+=e.vh*t,e.current=[a,e.h]}function H([e,t],n,r){let i=z(I,e),a=Math.hypot(i[0],i[1]),o=v?Math.atan2(a,i[2]):Math.acosh(Math.max(i[2],1));n&&(o-=2*Math.PI);let s=a>1e-9?[i[0]/a,i[1]/a]:[0,0];return r.set(o*s[0],t-L,o*s[1]).multiplyScalar(d)}let de=new p.ShaderMaterial({vertexShader:`
      attribute float aFade;
      varying vec3 vN;
      varying float vFade;
      varying float vDepth;
      void main() {
        vN = position; vFade = aFade;
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vDepth = length(mv.xyz) / ${d.toFixed(3)};
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec3 vN;
      varying float vFade;
      varying float vDepth;
      void main() {
        float shade = 0.55 + 0.45 * dot(normalize(vN), normalize(vec3(0.3, 0.8, 0.5)));
        vec3 col = mix(vec3(1.0, 0.45, 0.15), vec3(1.0, 0.95, 0.75), vFade) * shade * (0.35 + 0.65 * vFade);
        gl_FragColor = vec4(col * exp(-0.11 * vDepth), 1.0);
      }`});function U(){let e=new p.IcosahedronGeometry(1,2);e.setAttribute(`aFade`,new p.InstancedBufferAttribute(new Float32Array(6).fill(1),1));let t=new p.InstancedMesh(e,de,6);return t.frustumCulled=!1,t.count=0,h.add(t),t}let W=U(),G=v?U():null,K=new p.Vector3,q=e=>{let n=t(p,{clip:i(d),fog:.11,toVec4:t=>(H(t,e,K),[K.x,K.y,K.z,1])});return h.add(n.mesh),n},J=q(!1),Y=v?q(!0):null,X=e=>{let n=t(p,{clip:i(d),fog:.1,width:.007,max:260,toVec4:t=>(H(t,e,K),[K.x,K.y,K.z,1])});return h.add(n.mesh),n},Z=X(!1),Q=v?X(!0):null,$=[],fe=new p.Vector3,pe=new p.Matrix4;function me(e,t){let n=0;for(let r of _.heads()){H(r,t,fe);let i=.04*d;pe.makeScale(i,i,i).setPosition(fe),e.setMatrixAt(n,pe),n++}e.count=n,e.instanceMatrix.needsUpdate=!0,(t?Y:J).update(_.segments()),(t?Q:Z).update($)}m.autoClear=!v,te((e,t)=>{let n=ee(),i=Math.hypot(n.x,n.z);i>1e-6&&(I=E(se([n.x/i,n.z/i],-.35*e*i),I),ce(),le()),L+=.35*e*n.y;let a=(L%u+u)%u;if(a!==L){let e=L-a;for(let t of _.balls)t.h-=e,t.current=[t.x,t.h],t.trail=t.trail.map(([t,n])=>[t,n-e]);L=a}_.update(e,V,e=>[e.x.slice(),e.h]);let o=re();$=o?r(()=>B(o.dir,o.origin),V,e=>[e.x.slice(),e.h],12,R):[],me(W,!1),G&&me(G,!0),F.uG.value.set(I[0],0,I[1],I[2],0,1,0,0,I[3],0,I[4],I[5],I[6],0,I[7],I[8]),F.uT0.value=L,F.uTime.value=t,v&&(m.clear(),F.uWrap.value=1,W.visible=!1,G.visible=!0,J.mesh.visible=!1,Y.mesh.visible=!0,Z.mesh.visible=!1,Q.mesh.visible=!0,m.render(h,g),m.clearDepth(),F.uWrap.value=0,W.visible=!0,G.visible=!1,J.mesh.visible=!0,Y.mesh.visible=!1,Z.mesh.visible=!0,Q.mesh.visible=!1),m.render(h,g)});let he=document.getElementById(`info`);he&&(he.textContent=`${k.length} ${f} por piso × ${l} pisos`)}export{a as t};