import{a as e,n as t,o as n}from"./shell-CfO8M3GL.js";/* empty css            */var r=24,{THREE:i,renderer:a,scene:o,camera:s,movement:c,run:l,onShoot:u,shots:d,aim:f}=e({background:328714});a.xr.setFramebufferScaleFactor(.6);var p=1.8,m=.4,h=1.3,g=7,_=3,v=Math.acosh(Math.cos(Math.PI/_)/Math.sin(Math.PI/g)),y=Math.acosh(1/(Math.tan(Math.PI/g)*Math.tan(Math.PI/_))),b=Math.tanh(v/2),x=(1+b*b)/(2*b),S=Math.sqrt(x*x-1),C=[],w=[];for(let e=0;e<g;e++){let t=2*Math.PI*e/g;C.push(x*Math.cos(t),x*Math.sin(t));let n=t+Math.PI/g,r=Math.tanh(y/2);w.push(r*Math.cos(n),r*Math.sin(n))}var T={uG:{value:new i.Vector4(1,0,0,1)},uTheta0:{value:0},uEdges:{value:C},uVerts:{value:w},uRho:{value:S},uScale:{value:p},uTime:{value:0},uBallM:{value:Array.from({length:6},()=>new i.Vector4(1,0,0,1))},uBallInfo:{value:Array.from({length:6},()=>new i.Vector3(0,0,0))},uSegInv:{value:Array.from({length:r},()=>new i.Vector4(1,0,0,1))},uSegS:{value:Array.from({length:r},()=>new i.Vector4(0,0,0,0))},uSegF:{value:Array.from({length:r},()=>new i.Vector3(0,0,-1))}},E=new i.ShaderMaterial({uniforms:T,side:i.BackSide,depthWrite:!1,vertexShader:`
    varying vec3 vWorld;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.0);
      vWorld = w.xyz;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,fragmentShader:`
    uniform vec4 uG;
    uniform float uTheta0, uRho, uScale, uTime;
    uniform vec4 uBallM[6];
    uniform vec3 uBallInfo[6];
    uniform vec4 uSegInv[${r}];
    uniform vec4 uSegS[${r}];
    uniform vec3 uSegF[${r}];
    // frame coordinates (u₁, u₂, u₃) of M ≈ I + u₁X₁ + u₂X₂ + u₃X₃
    vec3 frameCoords(mat2 M) { return vec3(M[0][0] - M[1][1], M[1][0] + M[0][1], M[1][0] - M[0][1]); }
    uniform float uEdges[14];
    uniform float uVerts[14];
    varying vec3 vWorld;
    ${t}

    mat2 M(vec4 g) { return mat2(g.x, g.z, g.y, g.w); }          // column-major: [[a,b],[c,d]]
    // exp of the traceless matrix U = u₁X₁ + u₂X₂ + u₃X₃ (times h)
    mat2 expU(vec3 u, float h) {
      mat2 U = 0.5 * h * mat2(u.x, u.y - u.z, u.y + u.z, -u.x);   // [[u₁, u₂+u₃], [u₂−u₃, −u₁]]·h/2
      float delta = -(U[0][0] * U[1][1] - U[1][0] * U[0][1]);     // U² = δ·I
      float s = sqrt(abs(delta));
      float c0, c1;
      if (delta > 1e-9) { c0 = cosh(s); c1 = sinh(s) / s; }
      else if (delta < -1e-9) { c0 = cos(s); c1 = sin(s) / s; }
      else { c0 = 1.0; c1 = 1.0; }
      return c0 * mat2(1.0) + c1 * U;
    }
    float hypDisk(vec2 w, vec2 v) {
      float num = 2.0 * dot(w - v, w - v);
      return acosh(1.0 + num / max((1.0 - dot(w, w)) * (1.0 - dot(v, v)), 1e-6));
    }
    // scene distance at a point with disk coordinate w and fibre coordinate theta
    float sceneDist(vec2 w, float theta, mat2 g, out float id) {
      // balls: M = B⁻¹g; near the identity M − I ≈ u₁X₁ + u₂X₂ + u₃X₃, and |u| is the distance
      float bestBall = 1e9, ballId = 0.0;
      for (int b = 0; b < 6; b++) {
        vec3 info = uBallInfo[b];
        if (info.y <= 0.0 || abs(theta - info.x) > 3.0) continue;   // other sheets of the universal cover
        vec4 B = uBallM[b];
        mat2 M = mat2(B.w, -B.z, -B.y, B.x) * g;                     // B⁻¹ = [[d,−b],[−c,a]]
        float a = M[0][0], bb = M[1][0], c = M[0][1], d = M[1][1];
        vec3 u = vec3(a - d, bb + c, bb - c);
        float db = length(u) - info.y;
        if (db < bestBall) { bestBall = db; ballId = 11.0; }
      }
      // trails: straight tubes in the frame of each segment's first end
      for (int k = 0; k < ${r}; k++) {
        vec3 F = uSegF[k];
        if (F.z < 0.0 || abs(theta - uSegS[k].w) > 3.0) continue;
        vec4 Ai = uSegInv[k];
        vec3 u = frameCoords(mat2(Ai.x, Ai.z, Ai.y, Ai.w) * g);
        vec3 e = uSegS[k].xyz;
        float t = clamp(dot(u, e) / max(dot(e, e), 1e-9), 0.0, 1.0);
        float f = mix(F.x, F.y, t);
        float dt = length(u - t * e) - 0.018 * (0.4 + 0.6 * f);
        if (dt < bestBall) { bestBall = dt; ballId = 10.0 + 0.999 * f; }
      }
      // fold w into the central heptagon by inverting in the edge circles
      for (int it = 0; it < 14; it++) {
        bool moved = false;
        for (int k = 0; k < ${g}; k++) {
          vec2 C = vec2(uEdges[2 * k], uEdges[2 * k + 1]);
          vec2 d = w - C;
          float r2 = dot(d, d);
          if (r2 < uRho * uRho) { w = C + uRho * uRho * d / r2; moved = true; }
        }
        if (!moved) break;
      }
      float dTheta = theta - ${h.toFixed(4)} * floor(theta / ${h.toFixed(4)} + 0.5);
      float best = 1e9; id = 0.0;
      for (int k = 0; k < ${g}; k++) {
        float dv = hypDisk(w, vec2(uVerts[2 * k], uVerts[2 * k + 1]));
        float thread = dv - 0.05;
        if (thread < best) { best = thread; id = 0.0; }
        float bead = sqrt(dv * dv + dTheta * dTheta) - 0.16;
        if (bead < best) { best = bead; id = 1.0; }
        // ring along the edge k, at the bead heights
        vec2 C = vec2(uEdges[2 * k], uEdges[2 * k + 1]);
        float de = asinh(abs(dot(w - C, w - C) - uRho * uRho) / (uRho * max(1.0 - dot(w, w), 1e-6)));
        float ring = sqrt(de * de + dTheta * dTheta) - 0.045;
        if (ring < best) { best = ring; id = 2.0; }
      }
      if (bestBall < best) { best = bestBall; id = ballId; }
      return best;
    }

    void main() {
      vec3 dw = normalize(vWorld - cameraPosition);
      vec3 u = vec3(dw.x, -dw.z, dw.y);                  // render axes → frame (e₁, e₂, e₃): e₃ up
      vec3 eye = cameraPosition / uScale;
      mat2 g = M(uG) * expU(vec3(eye.x, -eye.z, eye.y), 1.0);
      float phi = atan(-g[0][1], g[1][1]);               // atan2(−c, d)
      float dp0 = phi - atan(-uG.z, uG.w);
      dp0 -= 6.2831853 * floor(dp0 / 6.2831853 + 0.5);
      float theta = uTheta0 + 2.0 * dp0;
      float travelled = 0.0, id = 0.0;
      bool hit = false;
      // exact geodesic: g(t) = g₀·exp(t(u₁X₁ + u₂X₂ − u₃X₃))·exp(2u₃t X₃)  (the velocity turns by conjugation)
      mat2 g0 = g;
      vec3 W = vec3(u.xy, -u.z);
      for (int i = 0; i < 90; i++) {
        // upper half-plane point z = g·i, then the Poincaré disk
        float a = g[0][0], b = g[1][0], c = g[0][1], d = g[1][1];
        float den = c * c + d * d;
        vec2 z = vec2((a * c + b * d) / den, 1.0 / den);
        vec2 num = vec2(z.x, z.y - 1.0), dn = vec2(z.x, z.y + 1.0);
        vec2 w = vec2(num.x * dn.x + num.y * dn.y, num.y * dn.x - num.x * dn.y) / dot(dn, dn);
        float dist = sceneDist(w, theta, g, id);
        if (dist < 0.004) { hit = true; break; }
        float h = clamp(0.8 * dist, 0.012, 0.25);
        travelled += h;
        float half_ = u.z * travelled;                     // exp(sX₃) = [[cos s/2, sin s/2], [−sin s/2, cos s/2]], s = 2u₃t
        g = g0 * expU(W, travelled) * mat2(cos(half_), -sin(half_), sin(half_), cos(half_));
        float phiNew = atan(-g[0][1], g[1][1]);
        float dp = phiNew - phi;
        dp -= 6.2831853 * floor(dp / 6.2831853 + 0.5);
        theta += 2.0 * dp;
        phi = phiNew;
        if (travelled > 6.0) break;
      }
      vec3 col = vec3(0.0);
      if (hit && id >= 10.0) {
        float f = min(id - 10.0, 1.0);
        col = mix(vec3(1.0, 0.45, 0.15), vec3(1.0, 0.95, 0.75), f) * (0.35 + 0.65 * f) * exp(-0.3 * travelled);
      } else if (hit) {
        float hue = fract(0.27 * id + 0.07 * travelled + 0.05 * theta - 0.05 * uTime);
        float sat = id > 0.5 && id < 1.5 ? 0.3 : 0.75;
        float pulse = 0.75 + 0.25 * sin(2.5 * travelled - 1.8 * uTime);
        // no surface normal at hand: shade by how far the ray went, with a rim from the step count
        col = hsv(hue, sat, 1.0) * pulse * exp(-0.5 * travelled);
      }
      gl_FragColor = vec4(col, 1.0);
    }`}),D=new i.Mesh(new i.SphereGeometry(40,32,16),E);D.frustumCulled=!1,o.add(D);var O=(e,t)=>[e[0]*t[0]+e[1]*t[2],e[0]*t[1]+e[1]*t[3],e[2]*t[0]+e[3]*t[2],e[2]*t[1]+e[3]*t[3]];function k(e,t){let n=[e[0],e[1]+e[2],e[1]-e[2],-e[0]].map(e=>.5*t*e),r=n[0]*n[0]+n[1]*n[2],i=Math.sqrt(Math.abs(r)),[a,o]=r>1e-12?[Math.cosh(i),Math.sinh(i)/i]:r<-1e-12?[Math.cos(i),Math.sin(i)/i]:[1,1];return[a+o*n[0],o*n[1],o*n[2],a+o*n[3]]}var A=k([0,0,1],h/2),j=h/2,M=e=>Math.atan2(-e[2],e[3]),N=1.3,P=.05;function F(e,t){let n=O(A,k([t.x/p,-t.z/p,t.y/p],1)),r=M(n)-M(A);r-=2*Math.PI*Math.round(r/(2*Math.PI));let i=j+2*r;return{g0:n.slice(),g:n,theta:i,t:0,u:[e.x,-e.z,e.y],current:[n.slice(),i]}}u((e,t)=>d.add(F(e,t)));function I(e,t){let n=N*t/4,r=[e.u[0],e.u[1],-e.u[2]];for(let t=0;t<4;t++){let t=M(e.g);e.t+=n;let i=e.u[2]*e.t;e.g=O(O(e.g0,k(r,e.t)),[Math.cos(i),Math.sin(i),-Math.sin(i),Math.cos(i)]);let a=M(e.g)-t;a-=2*Math.PI*Math.round(a/(2*Math.PI)),e.theta+=2*a}e.current=[e.g.slice(),e.theta]}var L=([e,t,n,r])=>[r,-t,-n,e],R=([e,t,n,r])=>[e-r,t+n,t-n];function z(){let e=T.uBallM.value,t=T.uBallInfo.value,i=0;for(let[n,r]of d.heads())e[i].set(...n),t[i].set(r,P,1),i++;for(;i<6;i++)t[i].y=0;let a=T.uSegInv.value,o=T.uSegS.value,s=T.uSegF.value,c=0,l=f();if(l){let e=n(()=>F(l.dir,l.origin),I,e=>[e.g.slice(),e.theta],7,N,14);for(let{a:[t,n],b:[r]}of e){let e=L(t),i=R(O(e,r));a[c].set(...e),o[c].set(i[0],i[1],i[2],n),s[c].set(1,1,1),c++}}let u=Math.max(1,Math.floor((r-c)/Math.max(1,d.balls.length)));for(let e of d.sparse(u))for(let t=0;t+1<e.length&&c<r;t++,c++){let[n,r]=e[t].s,[i]=e[t+1].s,l=L(n),u=R(O(l,i));a[c].set(...l),o[c].set(u[0],u[1],u[2],r),s[c].set(e[t].fade,e[t+1].fade,1)}for(;c<r;c++)s[c].z=-1}l((e,t)=>{let n=c(),r=n.length();if(r>0){let t=M(A);A=O(A,k([n.x/r,-n.z/r,n.y/r],m*e*r));let i=A[0]*A[3]-A[1]*A[2],a=Math.sqrt(i);A=A.map(e=>e/a);let o=M(A)-t;o-=2*Math.PI*Math.round(o/(2*Math.PI)),j+=2*o}d.update(e,I,e=>e.current.slice()),z(),D.position.copy(s.getWorldPosition(D.position)),T.uG.value.set(...A),T.uTheta0.value=j,T.uTime.value=t,a.render(o,s)});