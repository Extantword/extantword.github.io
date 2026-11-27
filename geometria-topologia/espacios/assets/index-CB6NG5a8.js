import{A as e,B as t,C as n,D as r,E as i,F as a,H as o,I as s,L as c,M as l,N as u,O as ee,P as te,R as ne,S as re,T as ie,U as d,V as f,_ as ae,b as oe,c as se,d as ce,f as le,g as ue,h as de,j as fe,k as p,l as m,m as h,r as pe,u as me,v as g,w as he,x as ge,y as _e,z as ve}from"./shell-CfO8M3GL.js";var _=[{id:`torus`,name:`3-toro  T³`,desc:`Pegando caras opuestas del cubo por traslaciones. Todas las copias son idénticas.`,linear:()=>[1,1,1]},{id:`klein`,name:`Botella de Klein × S¹`,desc:`Al cruzar en la dirección x, el espacio se refleja en y (glide reflection). No orientable: el triedro rojo-verde-azul cambia de mano.`,linear:e=>[1,e%2==0?1:-1,1]},{id:`halfturn`,name:`Espacio de media vuelta`,desc:`Al cruzar en la dirección x, el espacio gira 180° alrededor del eje x. Orientable, pero las copias aparecen giradas.`,linear:e=>e%2==0?[1,1,1]:[1,-1,-1]}];function ye(e,t,n,r,i,a=new l){let[o,s,c]=e.linear(t,n,r);return a.set(o,0,0,t*i,0,s,0,n*i,0,0,c,r*i,0,0,0,1)}function be(e){let t=[],n=(e,n,r)=>{e.applyMatrix4(r);let i=new g(n),a=e.attributes.position.count,o=new Float32Array(a*3);for(let e=0;e<a;e++)o.set([i.r,i.g,i.b],e*3);e.setAttribute(`color`,new de(o,3)),t.push(e)},r=()=>new l,i=e/2,a=.015;for(let t of[-i,i])for(let o of[-i,i])n(new h(e,a,a),4871792,r().makeTranslation(0,t,o)),n(new h(a,e,a),4871792,r().makeTranslation(t,0,o)),n(new h(a,a,e),4871792,r().makeTranslation(t,o,0));let o=new d(-.55,-.35,-.45),s=(e,t)=>{let i=.6,a=new c().setFromUnitVectors(new d(0,1,0),e),s=new oe(.03,.03,i,10);s.translate(0,i/2,0);let l=new _e(.08,.18,12);l.translate(0,.69,0);let u=r().compose(o,a,new d(1,1,1));n(s,t,u),n(l,t,u.clone())};s(new d(1,0,0),15026253),s(new d(0,1,0),4630360),s(new d(0,0,1),4088797),n(new f(.06,12,8),16777215,r().makeTranslation(o.x,o.y,o.z));let u=r().makeTranslation(.6,-.2,.55);return n(new h(.1,.8,.1),16214805,u.clone().multiply(r().makeTranslation(0,0,0))),n(new h(.45,.1,.1),16214805,u.clone().multiply(r().makeTranslation(.175,.35,0))),n(new h(.3,.1,.1),16214805,u.clone().multiply(r().makeTranslation(.1,.05,0))),n(new f(.22,20,14),16766073,r().makeTranslation(.75,.75,-.6)),m(t)}function xe(e){let t=e/2,n=[],r=(t,r)=>{let i=new s(e,e);i.applyMatrix4(r);let a=new g(t),o=new Float32Array(i.attributes.position.count*3);for(let e=0;e<i.attributes.position.count;e++)o.set([a.r,a.g,a.b],e*3);i.setAttribute(`color`,new de(o,3)),n.push(i)},i=()=>new l;return r(15026253,i().makeTranslation(-t,0,0).multiply(i().makeRotationY(Math.PI/2))),r(4630360,i().makeTranslation(0,-t,0).multiply(i().makeRotationX(-Math.PI/2))),r(4088797,i().makeTranslation(0,0,-t)),m(n)}var v={center:1.3,corner:.5,earth:.1,earthPos:[0,0,-.25]};function Se(e,t){let r=e.index?e.toNonIndexed():e,i=r.attributes.position,a=Object.keys(r.attributes),o=Object.fromEntries(a.map(e=>[e,[]])),s=[new d,new d,new d];for(let e=0;e<i.count;e+=3){for(let t=0;t<3;t++)s[t].fromBufferAttribute(i,e+t);if(t(s))for(let t of a){let n=r.attributes[t];for(let r=0;r<3;r++)for(let i=0;i<n.itemSize;i++)o[t].push(n.array[(e+r)*n.itemSize+i])}}let c=new ue;for(let e of a)c.setAttribute(e,new n(o[e],r.attributes[e].itemSize));return c}function Ce(e){let t=e/2,r=.04*t,i=e=>Math.abs(e.x)<=t+r&&Math.abs(e.y)<=t+r&&Math.abs(e.z)<=t+r,a=[],o=(e,t)=>{e.setAttribute(`aKind`,new n(new Float32Array(e.attributes.position.count).fill(t),1)),e.deleteAttribute(`uv`),a.push(e)};o(Se(new f(v.center*t,72,48),e=>e.some(i)),0);for(let e=0;e<8;e++){let n=new d(e&1?t:-t,e&2?t:-t,e&4?t:-t),a=new f(v.corner*t,24,16);a.translate(n.x,n.y,n.z),o(Se(a,e=>e.some(e=>i(e)&&e.length()>=v.center*t-r)),1)}return m(a)}function we(e){let t=e/2,n=new f(v.earth*t,32,20);return n.translate(v.earthPos[0]*t,v.earthPos[1]*t,v.earthPos[2]*t),n}var y=3,b=3,x=new g(724242),S=new le({antialias:!0});S.setPixelRatio(1),S.setSize(innerWidth,innerHeight),S.xr.enabled=!0,document.body.appendChild(S.domElement),document.body.appendChild(ce.createButton(S));var C=new ve;C.background=x;var w=new ie,T=new a(75,innerWidth/innerHeight,.05,100);w.add(T),C.add(w),T.position.set(0,0,1.1),S.xr.addEventListener(`sessionstart`,()=>w.position.set(0,-1.6,1.1));var Te=new t({vertexColors:!0,side:2,uniforms:{fogColor:{value:x},fogNear:{value:y*.8},fogFar:{value:y*2.8}},vertexShader:`
    varying vec3 vColor;
    varying vec3 vNormal;
    varying float vDepth;
    void main() {
      vColor = color;
      vNormal = normal;
      vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      vDepth = length(mv.xyz);
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    uniform vec3 fogColor;
    uniform float fogNear, fogFar;
    varying vec3 vColor;
    varying vec3 vNormal;
    varying float vDepth;
    void main() {
      vec3 l = normalize(vec3(0.4, 0.8, 0.5));
      float diff = max(dot(normalize(vNormal), l), 0.0);
      vec3 col = vColor * (0.35 + 0.65 * diff);
      float f = smoothstep(fogNear, fogFar, vDepth);
      gl_FragColor = vec4(mix(col, fogColor, f), 1.0);
    }`}),E=343,D=new p(be(y),Te,E);D.frustumCulled=!1,C.add(D);var Ee=new t({vertexColors:!0,side:2,transparent:!0,depthWrite:!1,uniforms:{fogNear:{value:y*.8},fogFar:{value:y*2.8}},vertexShader:`
    varying vec3 vColor;
    varying vec2 vUv;
    varying float vDepth;
    void main() {
      vColor = color;
      vUv = uv;
      vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      vDepth = length(mv.xyz);
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    uniform float fogNear, fogFar;
    varying vec3 vColor;
    varying vec2 vUv;
    varying float vDepth;
    void main() {
      vec2 q = vUv * 6.0;
      vec2 gd = abs(fract(q - 0.5) - 0.5) / fwidth(q);
      float line = 1.0 - min(min(gd.x, gd.y), 1.0);
      float alpha = 0.12 + 0.5 * line;
      float f = smoothstep(fogNear, fogFar, vDepth);
      gl_FragColor = vec4(vColor, alpha * (1.0 - f));
    }`}),O=new p(xe(y),Ee,E);O.frustumCulled=!1,O.renderOrder=1,C.add(O);function De(){O.visible=!O.visible}var k=y/2,Oe=new t({side:2,uniforms:{s:{value:k},rCenter:{value:v.center*k},rCorner:{value:v.corner*k},fogColor:{value:x},fogNear:{value:y*1.5},fogFar:{value:y*3.3}},vertexShader:`
    attribute float aKind;
    varying vec3 vLocal;
    varying vec3 vNormal;
    varying float vKind;
    varying float vDepth;
    void main() {
      vLocal = position;
      vNormal = -normal;          // the solid is outside the balls: its normal points into the cavity
      vKind = aKind;
      vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      vDepth = length(mv.xyz);
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    uniform float s, rCenter, rCorner;
    uniform vec3 fogColor;
    uniform float fogNear, fogFar;
    varying vec3 vLocal;
    varying vec3 vNormal;
    varying float vKind;
    varying float vDepth;
    void main() {
      vec3 p = vLocal;
      // exact boundary: stay inside the cube, and outside the other kind of ball
      if (any(greaterThan(abs(p), vec3(s)))) discard;
      if (vKind < 0.5) {
        vec3 c = sign(p) * s;                       // nearest corner
        if (length(p - c) < rCorner) discard;
      } else {
        if (length(p) < rCenter) discard;
      }
      vec3 u = p / s;                               // unit coordinates
      vec3 base = vec3(1.0, 0.2, 0.2) + vec3(0.0, -0.2, 0.2) * u;
      vec3 n = normalize(vNormal);
      float light = 0.18;
      vec3 L0 = vec3(1.0, 0.0, 0.0) * s, L1 = vec3(0.0, 1.0, -1.0) * s, L2 = vec3(-1.0, -1.0, 1.0) * s;
      light += 0.4 * max(0.0, (dot(n, normalize(L0 - p)) + 0.5) / 1.5);
      light += 0.4 * max(0.0, (dot(n, normalize(L1 - p)) + 0.5) / 1.5);
      light += 0.4 * max(0.0, (dot(n, normalize(L2 - p)) + 0.5) / 1.5);
      vec3 col = clamp(base, 0.0, 1.0) * light;
      float f = smoothstep(fogNear, fogFar, vDepth);
      gl_FragColor = vec4(mix(col, fogColor, f), 1.0);
    }`}),A=new p(Ce(y),Oe,E);A.frustumCulled=!1,C.add(A);var ke=new o().load(`earth.jpg`);ke.anisotropy=4;var Ae=new t({uniforms:{map:{value:ke},fogColor:{value:x},fogNear:{value:y*1.5},fogFar:{value:y*3.3}},vertexShader:`
    varying vec2 vUv;
    varying vec3 vNormal;
    varying float vDepth;
    void main() {
      vUv = uv;
      vNormal = normal;
      vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      vDepth = length(mv.xyz);
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    uniform sampler2D map;
    uniform vec3 fogColor;
    uniform float fogNear, fogFar;
    varying vec2 vUv;
    varying vec3 vNormal;
    varying float vDepth;
    void main() {
      vec3 col = texture2D(map, vUv).rgb;
      float light = 0.35 + 0.65 * max(0.0, dot(normalize(vNormal), normalize(vec3(1.0, 0.3, 0.6))));
      float f = smoothstep(fogNear, fogFar, vDepth);
      gl_FragColor = vec4(mix(col * light, fogColor, f), 1.0);
    }`}),j=new p(we(y),Ae,E);j.frustumCulled=!1,C.add(j);var M=[`Habitaciones con la Tierra`,`Cubo con triedro`],N=0;function P(e){N=(e+M.length)%M.length;let t=N===0;A.visible=t,j.visible=t,D.visible=!t;let n=document.getElementById(`content-name`);n&&(n.textContent=M[N])}O.visible=!1;var F=0,I=null,L=new l;function je(e,t,n){let r=_[F],i=0;for(let a=e-b;a<=e+b;a++)for(let e=t-b;e<=t+b;e++)for(let t=n-b;t<=n+b;t++)ye(r,a,e,t,y,L),D.setMatrixAt(i,L),O.setMatrixAt(i,L),A.setMatrixAt(i,L),j.setMatrixAt(i,L),i++;D.instanceMatrix.needsUpdate=!0,O.instanceMatrix.needsUpdate=!0,A.instanceMatrix.needsUpdate=!0,j.instanceMatrix.needsUpdate=!0}function R(e){F=(e+_.length)%_.length,document.getElementById(`space-name`).textContent=_[F].name,document.getElementById(`space-desc`).textContent=_[F].desc,I=null}R(0),P(0);var Me=new me(T,S.domElement);S.domElement.addEventListener(`click`,()=>{S.xr.isPresenting||Me.lock()});var z=new Set;addEventListener(`keydown`,e=>{z.add(e.code),e.code===`Digit1`&&R(0),e.code===`Digit2`&&R(1),e.code===`Digit3`&&R(2),e.code===`KeyP`&&De(),e.code===`KeyC`&&P(N+1)}),addEventListener(`keyup`,e=>z.delete(e.code)),addEventListener(`resize`,()=>{T.aspect=innerWidth/innerHeight,T.updateProjectionMatrix(),S.setSize(innerWidth,innerHeight)});var B=.75,Ne=!0,V=new Map;function Pe(e){let t=S.xr.getSession();if(!t)return;let n=new d;T.getWorldDirection(n);let r=new d().crossVectors(n,T.up).normalize();for(let i of t.inputSources){let t=i.gamepad;if(!t)continue;let[,,a=0,o=0]=t.axes,s=e=>Math.abs(e)<.15?0:e;if(i.handedness===`left`)w.position.addScaledVector(n,-s(o)*B*e),w.position.addScaledVector(r,s(a)*B*e);else if(i.handedness===`right`){if(w.position.y+=-s(o)*B*e,Math.abs(a)>.7&&Ne){let e=new d;T.getWorldPosition(e);let t=-Math.sign(a)*Math.PI/6;w.position.sub(e).applyAxisAngle(te.DEFAULT_UP,t).add(e),w.rotateY(t),Ne=!1}else Math.abs(a)<.3&&(Ne=!0)}let c=!!t.buttons[4]?.pressed;c&&!V.get(i)&&R(F+1),V.set(i,c);let l=!!t.buttons[5]?.pressed;l&&!V.get(i.handedness+`B`)&&De(),V.set(i.handedness+`B`,l);let u=!!t.buttons[1]?.pressed;u&&!V.get(i.handedness+`G`)&&at(),V.set(i.handedness+`G`,u);let ee=!!t.buttons[3]?.pressed;ee&&!V.get(i.handedness+`S`)&&P(N+1),V.set(i.handedness+`S`,ee)}}function Fe(e){if(!Me.isLocked)return;let t=new d;T.getWorldDirection(t);let n=new d().crossVectors(t,T.up).normalize(),r=B*1.5*e;z.has(`KeyW`)&&w.position.addScaledVector(t,r),z.has(`KeyS`)&&w.position.addScaledVector(t,-r),z.has(`KeyD`)&&w.position.addScaledVector(n,r),z.has(`KeyA`)&&w.position.addScaledVector(n,-r),z.has(`Space`)&&(w.position.y+=r),z.has(`ShiftLeft`)&&(w.position.y-=r)}var Ie=2.2,Le=.05,Re=b,H=1500,U=new pe;function ze(e,t){let n=t.clone();U.add({p:n,v:e.clone().normalize().multiplyScalar(Ie),current:n.clone()})}var W=!1,Be=()=>({dir:T.getWorldDirection(new d),origin:T.getWorldPosition(new d)});S.domElement.addEventListener(`mousedown`,e=>{e.button===0&&Me.isLocked&&(W=!0)}),addEventListener(`mouseup`,e=>{if(e.button!==0||!W)return;W=!1;let t=Be();ze(t.dir,t.origin)});var Ve=[],G=[!1,!1],He=e=>({dir:new d(0,0,-1).applyQuaternion(e.getWorldQuaternion(new c)),origin:e.getWorldPosition(new d)}),Ue=new se,We=new ue().setFromPoints([new d(0,0,0),new d(0,0,-1)]),Ge=new fe({color:16777215,transparent:!0,opacity:.55});for(let t=0;t<2;t++){let n=S.xr.getController(t);w.add(n),Ve[t]=n;let r=new e(We,Ge);r.scale.z=2.5,n.add(r);let i=S.xr.getControllerGrip(t);i.add(Ue.createControllerModel(i)),w.add(i),n.addEventListener(`selectstart`,()=>{G[t]=!0}),n.addEventListener(`selectend`,()=>{if(!G[t])return;G[t]=!1;let e=He(n);ze(e.dir,e.origin)})}function Ke(){for(let e=0;e<2;e++)if(G[e]&&S.xr.isPresenting)return He(Ve[e]);return W?Be():null}new URLSearchParams(location.search).has(`disparo`)&&[[.15,.1,-1],[-.6,.35,-1],[.7,-.3,-1]].forEach((e,t)=>setTimeout(()=>ze(new d(...e).normalize(),T.getWorldPosition(new d)),300+250*t));var K=343,qe=new i(1,1);qe.setAttribute(`aFade`,new r(new Float32Array(6*K).fill(1),1));var q=new p(qe,new t({uniforms:{fogColor:{value:x},fogNear:{value:y*1.5},fogFar:{value:y*3.3}},vertexShader:`
    attribute float aFade;
    varying vec3 vN;
    varying float vFade;
    varying float vDepth;
    void main() {
      vN = position; vFade = aFade;
      vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      vDepth = length(mv.xyz);
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    uniform vec3 fogColor;
    uniform float fogNear, fogFar;
    varying vec3 vN;
    varying float vFade;
    varying float vDepth;
    void main() {
      float shade = 0.55 + 0.45 * dot(normalize(vN), normalize(vec3(0.3, 0.8, 0.5)));
      vec3 col = mix(vec3(1.0, 0.45, 0.15), vec3(1.0, 0.95, 0.75), vFade) * shade * (0.35 + 0.65 * vFade);
      gl_FragColor = vec4(mix(col, fogColor, smoothstep(fogNear, fogFar, vDepth)), 1.0);
    }`}),6*K);q.frustumCulled=!1,q.count=0,C.add(q);var J=new l,Je=new l,Y=new d,Ye=new l,Xe=new Float32Array(K*16),Ze=new ge(Xe,4,K,ne,he),X=new ee;X.setAttribute(`position`,new n([0,-1,0,0,1,0,1,-1,0,1,1,0],3)),X.setIndex([0,2,1,1,2,3]);var Qe=new Float32Array(H*3),$e=new Float32Array(H*3),et=new Float32Array(H*2);for(let[e,t,n]of[[`aA`,Qe,3],[`aB`,$e,3],[`aF`,et,2]]){let i=new r(t,n,!1,K);i.setUsage(re),X.setAttribute(e,i)}X.instanceCount=0;var tt=new u(X,new t({uniforms:{uCopies:{value:Ze},fogNear:{value:y*1.5},fogFar:{value:y*3.3}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`
    uniform sampler2D uCopies;
    attribute vec3 aA;
    attribute vec3 aB;
    attribute vec2 aF;
    varying float vFade;
    varying float vDepth;
    void main() {
      int c = gl_InstanceID % ${K};
      mat4 M = mat4(texelFetch(uCopies, ivec2(0, c), 0), texelFetch(uCopies, ivec2(1, c), 0),
                    texelFetch(uCopies, ivec2(2, c), 0), texelFetch(uCopies, ivec2(3, c), 0));
      vec4 va = viewMatrix * M * vec4(aA, 1.0), vb = viewMatrix * M * vec4(aB, 1.0);
      vec4 ca = projectionMatrix * va, cb = projectionMatrix * vb;
      if (ca.w <= 0.0 || cb.w <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      vec2 dir = cb.xy / cb.w - ca.xy / ca.w;
      dir = length(dir) > 1e-7 ? normalize(dir) : vec2(1.0, 0.0);
      bool atA = position.x < 0.5;
      vec4 cc = atA ? ca : cb;
      float f = atA ? aF.x : aF.y;
      cc.xy += vec2(-dir.y, dir.x) * position.y * 0.005 * (0.3 + 0.7 * f) * cc.w;
      vFade = f;
      vDepth = length(atA ? va.xyz : vb.xyz);
      gl_Position = cc;
    }`,fragmentShader:`
    uniform float fogNear, fogFar;
    varying float vFade;
    varying float vDepth;
    void main() {
      vec3 col = mix(vec3(1.0, 0.4, 0.12), vec3(1.0, 0.92, 0.7), vFade) * (0.15 + 0.85 * pow(vFade, 1.3));
      gl_FragColor = vec4(col * (1.0 - smoothstep(fogNear, fogFar, vDepth)), 1.0);
    }`}));tt.frustumCulled=!1,C.add(tt);var nt=(e,t,n)=>{let r=[t.x,t.y,t.z].map(e=>Math.floor(e/y+.5));return Je.copy(ye(_[F],r[0],r[1],r[2],y,J)).invert(),n.copy(e).applyMatrix4(Je)},Z=new d,Q=new d;function*rt(){let e=Ke();if(e)for(let t=0;t<24;t++)yield{a:e.origin.clone().addScaledVector(e.dir,.5*t),b:e.origin.clone().addScaledVector(e.dir,.5*(t+1)),fa:1,fb:1};let t=0;for(let e of U.balls)t+=e.trail.length;if(t<=H){yield*U.segments();return}let n=Math.max(2,Math.floor(H/Math.max(1,U.balls.length)));for(let e of U.sparse(n))for(let t=0;t+1<e.length;t++)yield{a:e[t].s,b:e[t+1].s,fa:e[t].fade,fb:e[t+1].fade}}function it(e){let t=_[F],n=0;for(let r=-3;r<=Re;r++)for(let i=-3;i<=Re;i++)for(let a=-3;a<=Re;a++)Xe.set(ye(t,e[0]+r,e[1]+i,e[2]+a,y,J).elements,16*n++);Ze.needsUpdate=!0;let r=0;for(let e of U.heads()){nt(e,e,Y),Ye.makeTranslation(Y.x,Y.y,Y.z).scale(new d(Le,Le,Le));for(let e=0;e<K;e++)J.fromArray(Xe,16*e).multiply(Ye),q.setMatrixAt(r++,J)}q.count=r,q.instanceMatrix.needsUpdate=!0;let i=0;for(let{a:e,b:t,fa:n,fb:r}of rt()){if(i>=H)break;nt(e,e,Z),Q.copy(t).applyMatrix4(Je),Qe.set([Z.x,Z.y,Z.z],i*3),$e.set([Q.x,Q.y,Q.z],i*3),et[i*2]=n,et[i*2+1]=r,i++}X.instanceCount=i*K;for(let e of[`aA`,`aB`,`aF`]){let t=X.attributes[e];t.clearUpdateRanges(),t.addUpdateRange(0,i*t.itemSize),t.needsUpdate=!0}}function at(){U.persistent=!U.persistent;let e=document.getElementById(`persist`);e&&(e.textContent=U.persistent?`Estelas permanentes (T / agarre para apagar)`:``)}addEventListener(`keydown`,e=>{e.code===`KeyT`&&!e.repeat&&at()});var ot=new ae,$=new d;S.setAnimationLoop(()=>{let e=Math.min(ot.getDelta(),.1);S.xr.isPresenting?Pe(e):Fe(e),T.getWorldPosition($);let t=[$.x,$.y,$.z].map(e=>Math.floor(e/y+.5)),n=t.join(`,`);n!==I&&(je(...t),I=n),U.update(e,(e,t)=>{e.p.addScaledVector(e.v,t),e.current=e.p},e=>e.p.clone()),it(t),S.render(C,T)});