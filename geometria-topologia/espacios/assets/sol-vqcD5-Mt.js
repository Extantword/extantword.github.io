import{a as e,n as t,o as n}from"./shell-CfO8M3GL.js";/* empty css            */var r=24,{THREE:i,renderer:a,scene:o,camera:s,movement:c,run:l,onShoot:u,shots:d,aim:f}=e({background:328713});a.xr.setFramebufferScaleFactor(.6),a.setPixelRatio(.5),a.setSize(innerWidth,innerHeight);var p=1.8,m=.4,h=(1+Math.sqrt(5))/2,g=Math.log(h*h),_=1.4,v=[1,-h].map(e=>e/Math.hypot(1,h)),y=[1,1/h].map(e=>e/Math.hypot(1,1/h)),b=[v[0]*_,v[1]*_,y[0]*_,y[1]*_],x=b[0]*b[3]-b[1]*b[2],S=[b[3]/x,-b[1]/x,-b[2]/x,b[0]/x],C={uP:{value:new i.Vector3},uM:{value:new i.Matrix2().set(...b)},uMinv:{value:new i.Matrix2().set(...S)},uH:{value:g},uScale:{value:p},uTime:{value:0},uHeads:{value:Array.from({length:6},()=>new i.Vector4(0,0,0,0))},uSegA:{value:Array.from({length:r},()=>new i.Vector4(0,0,0,-1))},uSegB:{value:Array.from({length:r},()=>new i.Vector4(0,0,0,0))}},w=new i.ShaderMaterial({uniforms:C,side:i.BackSide,depthWrite:!1,vertexShader:`
    varying vec3 vWorld;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.0);
      vWorld = w.xyz;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,fragmentShader:`
    uniform vec3 uP;
    uniform mat2 uM, uMinv;
    uniform float uH, uScale, uTime;
    uniform vec4 uHeads[6];
    uniform vec4 uSegA[${r}];
    uniform vec4 uSegB[${r}];
    varying vec3 vWorld;
    ${t}

    vec3 solMul(vec3 a, vec3 b) { return vec3(a.x + exp(-a.z) * b.x, a.y + exp(a.z) * b.y, a.z + b.z); }
    // metric at height z
    float g2(vec2 d, float z) { return exp(2.0 * z) * d.x * d.x + exp(-2.0 * z) * d.y * d.y; }
    float gdot(vec2 a, vec2 b, float z) { return exp(2.0 * z) * a.x * b.x + exp(-2.0 * z) * a.y * b.y; }

    // approximate distance from p to the scene; id: 0 ball, 1/2 bars, 3 pillar. n = normal in the frame
    float sceneDist(vec3 p, out float id, out vec3 n) {
      // bring p to the floor around z = 0 with the lattice element (0, 0, −k h)
      float k = floor(p.z / uH + 0.5);
      float c = exp(k * uH);
      vec3 q = vec3(c * p.x, p.y / c, p.z - k * uH);
      vec2 ij = uMinv * q.xy;
      vec2 base = floor(ij);
      float best = 1e9;
      id = 0.0; n = vec3(0.0, 0.0, 1.0);
      for (int a = 0; a < 2; a++) for (int b = 0; b < 2; b++) {
        vec2 node = uM * (base + vec2(float(a), float(b)));
        vec2 d = q.xy - node;
        float z = q.z;
        // ball
        float db = sqrt(g2(d, z) + z * z) - 0.17;
        if (db < best) { best = db; id = 0.0; n = vec3(exp(z) * d.x, exp(-z) * d.y, z); }
        // vertical pillar through the node
        float dp = sqrt(g2(d, z)) - 0.045;
        if (dp < best) { best = dp; id = 3.0; n = vec3(exp(z) * d.x, exp(-z) * d.y, 0.0); }
        // bars along the two lattice directions, in the floor z = 0 of this cell
        for (int e = 0; e < 2; e++) {
          vec2 dir = e == 0 ? uM[0] : uM[1];
          float t = gdot(d, dir, z) / gdot(dir, dir, z);
          vec2 perp = d - t * dir;
          float dbar = sqrt(g2(perp, z) + z * z) - 0.055;
          if (dbar < best) { best = dbar; id = 1.0 + float(e); n = vec3(exp(z) * perp.x, exp(-z) * perp.y, z); }
        }
      }
      // balls (distance measured with the metric at the midpoint height)
      for (int b = 0; b < 6; b++) {
        if (uHeads[b].w <= 0.0) continue;
        vec3 d = p - uHeads[b].xyz;
        float zm = 0.5 * (p.z + uHeads[b].z);
        float db = sqrt(g2(d.xy, zm) + d.z * d.z) - uHeads[b].w;
        if (db < best) { best = db; id = 11.0; n = vec3(exp(zm) * d.x, exp(-zm) * d.y, d.z); }
      }
      // trails: thin tubes along straight pieces between consecutive samples
      for (int k = 0; k < ${r}; k++) {
        if (uSegA[k].w < 0.0) continue;
        vec3 a = uSegA[k].xyz, e = uSegB[k].xyz - a, d = p - a;
        float zm = p.z;
        float ee = g2(e.xy, zm) + e.z * e.z;
        float t = clamp((gdot(d.xy, e.xy, zm) + d.z * e.z) / max(ee, 1e-9), 0.0, 1.0);
        vec3 r = d - t * e;
        float f = mix(uSegA[k].w, uSegB[k].w, t);
        float dt = sqrt(g2(r.xy, zm) + r.z * r.z) - 0.018 * (0.4 + 0.6 * f);
        if (dt < best) { best = dt; id = 10.0 + 0.999 * f; n = vec3(exp(zm) * r.x, exp(-zm) * r.y, r.z); }
      }
      n = normalize(n + 1e-6);
      return best;
    }

    // geodesic flow in the frame: x' = e^{−z}u₁, y' = e^{z}u₂, z' = u₃; u₁' = −u₁u₃, u₂' = u₂u₃, u₃' = u₁² − u₂²
    void solField(vec3 p, vec3 u, out vec3 dp, out vec3 du) {
      dp = vec3(exp(-p.z) * u.x, exp(p.z) * u.y, u.z);
      du = vec3(-u.x * u.z, u.y * u.z, u.x * u.x - u.y * u.y);
    }
    void solStep(inout vec3 p, inout vec3 u, float h) {
      vec3 k1p, k1u, k2p, k2u, k3p, k3u, k4p, k4u;
      solField(p, u, k1p, k1u);
      solField(p + 0.5 * h * k1p, u + 0.5 * h * k1u, k2p, k2u);
      solField(p + 0.5 * h * k2p, u + 0.5 * h * k2u, k3p, k3u);
      solField(p + h * k3p, u + h * k3u, k4p, k4u);
      p += h / 6.0 * (k1p + 2.0 * k2p + 2.0 * k3p + k4p);
      u = normalize(u + h / 6.0 * (k1u + 2.0 * k2u + 2.0 * k3u + k4u));
    }

    void main() {
      // ray direction in render axes → frame (e₁, e₂, e₃) = (x, −z, y)
      vec3 dw = normalize(vWorld - cameraPosition);
      vec3 u = vec3(dw.x, -dw.z, dw.y);
      vec3 eye = cameraPosition / uScale;
      vec3 p = solMul(uP, vec3(eye.x, -eye.z, eye.y));     // eyes and head tracking, as a small offset
      float travelled = 0.0;
      float id; vec3 n;
      vec3 col = vec3(0.0);
      bool hit = false;
      for (int i = 0; i < 70; i++) {
        float d = sceneDist(p, id, n);
        if (d < 0.004) { hit = true; break; }
        float h = clamp(0.8 * d, 0.012, 0.25);
        // one RK4 step of the geodesic flow (checked: error 3·10⁻⁴ after 6 units with h = 0.25)
        solStep(p, u, h);
        travelled += h;
        if (travelled > 7.0) break;
      }
      if (hit && id >= 10.0) {
        float f = min(id - 10.0, 1.0);
        float shade = 0.45 + 0.55 * max(0.0, dot(n, -u));
        col = mix(vec3(1.0, 0.45, 0.15), vec3(1.0, 0.95, 0.75), f) * shade * (0.35 + 0.65 * f) * exp(-0.2 * travelled);
      } else if (hit) {
        float shade = 0.35 + 0.65 * max(0.0, dot(n, -u));
        // colores fijos (sin pulsar ni cambiar con el tiempo): bolas, barras de cada dirección y pilares
        float hue = fract(0.22 * id);
        float sat = id < 0.5 ? 0.3 : 0.75;
        col = hsv(hue, sat, 1.0) * shade * exp(-0.28 * travelled);
      }
      gl_FragColor = vec4(col, 1.0);
    }`}),T=new i.Mesh(new i.SphereGeometry(40,32,16),w);T.frustumCulled=!1,o.add(T);var E=(e,t)=>[e[0]+Math.exp(-e[2])*t[0],e[1]+Math.exp(e[2])*t[1],e[2]+t[2]];function D(e,t){let n=[0,0,0],r=e.slice(),i=Math.max(4,Math.ceil(t/.01)),a=t/i;for(let e=0;e<i;e++){let e=[r[0]-.5*a*r[0]*r[2],r[1]+.5*a*r[1]*r[2],r[2]+.5*a*(r[0]**2-r[1]**2)],t=n[2]+.5*a*r[2];n=[n[0]+a*Math.exp(-t)*e[0],n[1]+a*Math.exp(t)*e[1],n[2]+a*e[2]],r=[r[0]-a*e[0]*e[2],r[1]+a*e[1]*e[2],r[2]+a*(e[0]**2-e[1]**2)]}return n}var O=[.31,.27,.45*g];function k(){let e=Math.round(O[2]/g);O=E([0,0,-e*g],O),e!==0&&M([0,0,-e*g]);let t=S[0]*O[0]+S[1]*O[1],n=S[2]*O[0]+S[3]*O[1],r=Math.round(t),i=Math.round(n),a=[b[0]*r+b[1]*i,b[2]*r+b[3]*i,0];O=E([-a[0],-a[1],0],O),(r!==0||i!==0)&&M([-a[0],-a[1],0])}var A=1.3,j=.05;function M(e){for(let t of d.balls)t.p=E(e,t.p),t.current=t.p,t.trail=t.trail.map(t=>E(e,t))}function N(e,t){let n=E(O,[t.x/p,-t.z/p,t.y/p]);return{p:n,u:[e.x,-e.z,e.y],current:n.slice()}}u((e,t)=>d.add(N(e,t)));function P(e,t,n){let r=(e,t)=>[[Math.exp(-e[2])*t[0],Math.exp(e[2])*t[1],t[2]],[-t[0]*t[2],t[1]*t[2],t[0]**2-t[1]**2]],i=(e,t,n)=>e.map((e,r)=>e+n*t[r]),[a,o]=r(e,t),[s,c]=r(i(e,a,n/2),i(t,o,n/2)),[l,u]=r(i(e,s,n/2),i(t,c,n/2)),[d,f]=r(i(e,l,n),i(t,u,n)),p=e.map((e,t)=>e+n/6*(a[t]+2*s[t]+2*l[t]+d[t])),m=t.map((e,t)=>e+n/6*(o[t]+2*c[t]+2*u[t]+f[t])),h=Math.hypot(...m);return[p,m.map(e=>e/h)]}function F(e,t){let{p:n,u:r}=e,i=A*t/2;for(let e=0;e<2;e++)[n,r]=P(n,r,i);e.p=n,e.u=r,e.current=n}function I(){let e=C.uHeads.value,t=C.uSegA.value,i=C.uSegB.value,a=0;for(let t of d.heads())e[a++].set(t[0],t[1],t[2],j);for(;a<6;a++)e[a].w=0;let o=0,s=f();if(s)for(let{a:e,b:r}of n(()=>N(s.dir,s.origin),F,e=>e.p.slice(),7,A,14))t[o].set(e[0],e[1],e[2],1),i[o].set(r[0],r[1],r[2],1),o++;let c=Math.max(1,Math.floor((r-o)/Math.max(1,d.balls.length)));for(let e of d.sparse(c))for(let n=0;n+1<e.length&&o<r;n++,o++){let r=e[n].s,a=e[n+1].s;t[o].set(r[0],r[1],r[2],e[n].fade),i[o].set(a[0],a[1],a[2],e[n+1].fade)}for(;o<r;o++)t[o].w=-1}l((e,t)=>{let n=c(),r=n.length();r>0&&(O=E(O,D([n.x/r,-n.z/r,n.y/r],m*e*r)),k()),d.update(e,F,e=>e.p.slice()),I(),T.position.copy(s.getWorldPosition(T.position)),C.uP.value.set(...O),C.uTime.value=t,a.render(o,s)});