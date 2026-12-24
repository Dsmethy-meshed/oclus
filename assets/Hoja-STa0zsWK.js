import{At as e,Bt as t,Ht as n,T as r,Vt as i,l as a,r as o}from"./events-e51d7528.esm-DAZfu83r.js";import{A as s,E as c,S as l,d as u,f as d,i as f,k as p,l as m,m as h,o as g,p as _,u as v,x as y}from"./index-B0b_Z0Em.js";var b=s(c(),1),x={uFoco:{value:[new r,new r,new r]},uPosFoco:{value:[new i(-4.6,5,-3.6),new i(4.6,5,-3.6),new i(-2.4,4.8,8.2)]},uAmbiente:{value:new r},uBruma:{value:new r},uIris:{value:new r(l.azul.luz)},uNegra:{value:0},uGolpe:{value:0},uReloj:{value:0},uHaz:{value:new t},uBarrido:{value:0},uCorte:{value:-100},uTrama:{value:.005}},S=new r,C=new r(`#fff0dc`),w=new r(`#ffc58a`),T=new r,E={contra:0,frente:0,apagon:0,lugar:0},D=(e,t)=>{let n=v(e,t,t+.09);return n<=0?0:n>=1?1:n*(.55+.45*Math.sign(Math.sin(n*34)))},O=[4.86,5.175,5.44,5.7],k=e=>O.reduce((t,n)=>Math.min(t,d(Math.abs(e-n),.008,.045)),1);function A(e,t,n){let r=_.t;S.set(l[e].luz);let i=x.uIris.value;i.r=m(i.r,S.r,5,t),i.g=m(i.g,S.g,5,t),i.b=m(i.b,S.b,5,t);let a=+!n,o=y.graves*a+y.toque*.8;x.uNegra.value=n?0:y.negra,x.uGolpe.value=o,x.uReloj.value=_.reloj;let s=D(r,1.3),c=D(r,1.38),f=d(r,5.9,6)*(1-d(r,6.75,6.95)),p=d(r,3.9,4)*(1-d(r,4.72,4.84)),h=d(r,6.8,7.05),g=1.15+.5*o;g=u(g,.55,p),g=u(g,.6,f),g=u(g,1.75+.7*o,h);let b=.62*d(r,1.9,2.3);b=u(b,.95,d(r,2.85,3)*(1-d(r,3.88,3.98))),b=u(b,.8,p),b=u(b,.95,f),b=u(b,.3,h);let O=r>4.7&&r<5.9?k(r):1;E.contra=g*O,E.frente=b*O,E.apagon=O;let A=x.uFoco.value;A[0].copy(i).multiplyScalar(g*s*O*2.1),A[1].copy(i).lerp(T.set(`#ffffff`),.05).multiplyScalar(g*c*O*1.7),A[2].copy(C).lerp(w,f*.1).multiplyScalar(b*O),x.uAmbiente.value.copy(i).multiplyScalar(.035*O*v(r,1.3,1.8)),x.uBruma.value.copy(i).multiplyScalar(.03*O*Math.max(s,c)*(1-.7*p-.5*f));let j=s*O*(1-.75*p)*(1-.6*f);x.uHaz.value.set(j*(.75+.55*o)*u(1,1.35,h),b*O*.4),x.uBarrido.value=n?0:u(.1,.34,Math.max(h,d(r,5.68,5.8)*(1-d(r,5.9,6))))}var j=`
uniform vec3 uFoco[3]; uniform vec3 uPosFoco[3]; uniform vec3 uAmbiente, uBruma, uIris;
uniform float uNegra, uGolpe, uReloj, uCorte, uTrama;
float azar(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
float hash3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ruido(vec3 x){
  vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float brillo(vec3 N, vec3 V, vec3 L, float a){
  vec3 H = normalize(L + V); float nh = max(dot(N, H), 0.), a2 = a * a, d = nh * nh * (a2 - 1.) + 1.;
  return a2 / (3.14159 * d * d + 1e-5);
}
/** Lo que ve una superficie brillante: los tres grupos y la hilera de lámparas del fondo. */
vec3 entorno(vec3 R, vec3 p, float rug){
  vec3 e = uAmbiente * 1.4; float an = mix(90., 4., sqrt(rug));
  for (int i = 0; i < 3; i++) { vec3 L = normalize(uPosFoco[i] - p); e += uFoco[i] * pow(clamp(dot(R, L), 0., 1.), an) * mix(5., .9, rug); }
  float fila = smoothstep(.10, .0, abs(R.y - .55) - .04) * step(R.z, 0.) * pow(abs(sin(R.x * 9.)), mix(14., 1.5, rug));
  e += (uFoco[0] + uFoco[1]) * fila * mix(.8, .15, rug);
  e += uFoco[2] * smoothstep(-.3, .9, R.z) * smoothstep(-1., .4, R.y) * .3;
  return e;
}
`,M=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += (azar(gl_FragCoord.xy) - .5) * uTrama;
`,N=`
varying vec3 vP, vN;
#ifdef FIGURA
  varying vec2 vUv;
#else
  attribute vec4 color; attribute vec4 color_1; varying vec4 vC, vL;
#endif
uniform float uNegra;
#ifdef MENEO
  uniform vec4 uMeneo, uCuello; uniform vec3 uBase; uniform float uGiro;
  #ifdef BRAZO
    attribute float brazo; uniform vec3 uHombro; uniform float uBrazo;
  #endif
  mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
#endif
#ifdef GOLPE
  uniform vec3 uPivote; uniform vec2 uVuelco;
#endif
void main() {
  mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
    m = modelMatrix * instanceMatrix;
  #endif
  vec3 w = (m * vec4(position, 1.)).xyz; vec3 n = normalize(mat3(m) * normal);
  #ifdef GOLPE
    // Platos y cajas: se inclinan alrededor de su soporte
    vec3 g = w - uPivote; g.y += g.x * uVuelco.x + g.z * uVuelco.y; w = uPivote + g; n.xz -= uVuelco * n.y; n = normalize(n);
  #endif
  #ifdef MENEO
    vec3 q = w - uBase; q.xz = rot(uGiro) * q.xz; n.xz = rot(uGiro) * n.xz;
    float h = clamp(q.y / 1.75, 0., 1.2), f = uNegra * 3.14159 + uMeneo.w;
    #ifdef BRAZO
      vec3 b = q - uHombro; float ab = uBrazo * brazo; b.yz = rot(ab) * b.yz; q = uHombro + b; n.yz = rot(ab) * n.yz;
    #endif
    // uCuello: altura por la que dobla, cuánto tarda en doblar y hasta dónde llega a los lados (radio, x del centro).
    // El radio deja quieto lo que está a la altura de la cabeza sin ser cabeza, como la pala de la guitarra
    float c = smoothstep(uCuello.x - uCuello.y, uCuello.x + uCuello.y, q.y) * (1. - smoothstep(uCuello.z * .7, uCuello.z, abs(q.x - uCuello.w))) * uMeneo.z * (sin(f * 2.) * .5 + .5);
    vec2 z = q.yz - vec2(uCuello.x, 0.); q.yz = rot(c) * z + vec2(uCuello.x, 0.); n.yz = rot(c) * n.yz;
    q.x += uMeneo.x * sin(f) * h * h; q.z += uMeneo.y * cos(f * 2.) * h * h; q.y -= uMeneo.y * .5 * (sin(f * 2.) * .5 + .5) * smoothstep(.15, .6, h);
    q.xz = rot(-uGiro) * q.xz; n.xz = rot(-uGiro) * n.xz; w = q + uBase;
  #endif
  vP = w; vN = n;
  #ifdef FIGURA
    vUv = uv;
  #else
    vC = color; vL = color_1;
  #endif
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
}
`,P=`
varying vec3 vP, vN;
uniform vec3 uGanancia; uniform vec3 uTinte; uniform float uRugosidad, uEmision;
#ifdef FIGURA
  varying vec2 vUv; uniform sampler2D uMapa, uRelieve, uLuz;
#else
  varying vec4 vC, vL;
#endif
${j}
void main() {
  if (vP.y < uCorte) discard;
  vec3 N = normalize(vN), V = normalize(cameraPosition - vP);
  vec3 alb, luz; float ao = 1., rug, metal = 0., emite = 0.;
  #ifdef FIGURA
    vec3 rl = texture2D(uRelieve, vUv).xyz; ao = rl.z; rug = uRugosidad;
    alb = texture2D(uMapa, vUv).rgb; luz = texture2D(uLuz, vUv).rgb;
    // Base tangente sacada de las derivadas: la malla no la lleva
    vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 ux = dFdx(vUv), uy = dFdy(vUv);
    vec3 a = cross(dy, N), b = cross(N, dx), T = a * ux.x + b * uy.x, B = a * ux.y + b * uy.y;
    float e = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-12)); vec2 nm = rl.xy * 2. - 1.;
    N = normalize(T * e * nm.x + B * e * nm.y + N * sqrt(max(1. - dot(nm, nm), .05)));
  #else
    alb = vC.rgb * vC.rgb; rug = clamp(vC.a * uRugosidad, .08, 1.); luz = vL.rgb;
    metal = step(.75, vL.a); emite = step(.25, vL.a) * step(vL.a, .75);
  #endif
  alb *= uTinte;
  luz = luz * luz * 2.2 * uGanancia;
  #ifdef ESTUDIO
    // Sin luz horneada: se calcula aquí
    for (int i = 0; i < 3; i++) { vec3 L = normalize(uPosFoco[i] - vP); luz[i] = max(dot(N, L), 0.) * uGanancia[i]; }
  #endif
  vec3 dif = uAmbiente * ao, esp = vec3(0.);
  float nv = clamp(dot(N, V), 0., 1.), fr = pow(1. - nv, 4.);
  for (int i = 0; i < 3; i++) {
    vec3 L = normalize(uPosFoco[i] - vP); float ve = smoothstep(0., .22, luz[i]);
    dif += uFoco[i] * luz[i];
    esp += uFoco[i] * brillo(N, V, L, rug * rug) * max(dot(N, L), 0.) * ve * (.04 + .5 * pow(1. - clamp(dot(V, normalize(L + V)), 0., 1.), 5.));
    // Contraluz que se cuela por el borde: pelo, hombros, ala del sombrero
    if (i < 2) esp += uFoco[i] * fr * max(dot(N, L) * .7 + .3, 0.) * ve * .22;
  }
  vec3 R = reflect(-V, N), col;
  vec3 ent = entorno(R, vP, rug) * ao;
  float vis = .25 + .75 * smoothstep(0., .3, max(max(luz.x, luz.y), luz.z));
  col = mix(alb * dif + esp + ent * (.035 + .4 * fr) * (1. - rug) * vis, alb * (ent * vis + dif * .55) + esp, metal);
  col = mix(col, alb * vL_FUERZA, emite);
  col = mix(uBruma * 1.6, col, exp(-max(length(cameraPosition - vP) - 4., 0.) * BRUMA));
  gl_FragColor = vec4(clamp(col, 0., 60.), 1.);
  ${M}
}
`;function F(a={}){let o={BRUMA:(a.bruma??.018).toFixed(4),vL_FUERZA:a.figura?`1.`:`(vL.r * 10. * uEmision)`},s={...x,...a.focos??{},uGanancia:{value:new i(1,1,1)},uTinte:{value:new r(1,1,1)},uRugosidad:{value:a.figura?.55:1},uEmision:{value:1}};return a.figura&&(o.FIGURA=1,s.uMapa={value:a.figura.mapa},s.uRelieve={value:a.figura.relieve},s.uLuz={value:a.figura.luz}),a.meneo&&(o.MENEO=1,s.uMeneo={value:new n(...a.meneo.fuerza,a.meneo.fase)},s.uBase={value:a.meneo.base},s.uGiro={value:a.meneo.giro},s.uCuello={value:a.meneo.cuello},a.meneo.brazo&&(o.BRAZO=1,s.uHombro={value:a.meneo.brazo},s.uBrazo={value:0})),a.golpe&&(o.GOLPE=1,s.uPivote={value:a.golpe},s.uVuelco={value:new t}),a.estudio&&(o.ESTUDIO=1),new e({defines:o,uniforms:s,vertexShader:N,fragmentShader:P})}var I={abierta:!1},L=new Map;o(()=>{L.forEach((e,t)=>{t.visible=e(_.t)})});var R=e=>t=>{if(t)return L.set(t,e),()=>{L.delete(t)}},z=p({papel:()=>U}),B=h();function V(){let e=b.useRef(null),t=b.useMemo(()=>[0,1,2,3].map(()=>new i),[]);return a(({camera:n,size:r})=>{let i=document.getElementById(`hoja`);if(!i||!e.current)return;let a=_.t>3.86&&_.t<4.5;if(i.style.visibility=a?`visible`:`hidden`,!a)return;let{ancho:o,alto:s,px:c}=f;t[0].set(-o/2,0,-s/2),t[1].set(o/2,0,-s/2),t[2].set(o/2,0,s/2),t[3].set(-o/2,0,s/2);let l=i.parentElement.getBoundingClientRect(),u=!1,d=t.map(t=>(t.applyMatrix4(e.current.matrixWorld).project(n),t.z>1&&(u=!0),[(t.x+1)/2*r.width-l.left,(1-t.y)/2*r.height-l.top]));u?i.style.visibility=`hidden`:i.style.transform=`matrix3d(${H(c[0],c[1],d).join(`,`)})`},-5),e}function H(e,t,n){let[[r,i],[a,o],[s,c],[l,u]]=n,d=a-s,f=l-s,p=r-a+s-l,m=o-c,h=u-c,g=i-o+c-u,_=d*h-f*m,v=(p*h-f*g)/_,y=(d*g-p*m)/_;return[(a-r+v*a)/e,(o-i+v*o)/e,0,v/e,(l-r+y*l)/t,(u-i+y*u)/t,0,y/t,0,0,1,0,r,i,0,1].map(e=>Number(e.toFixed(9)))}var U=new e({uniforms:{...x},vertexShader:`varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
    varying vec2 vU; varying vec3 vP; ${j}
    float doblez(float x, float s){ float d = x + (ruido(vec3(vU * 14., s)) - .5) * .006; return smoothstep(-.03, 0., d) * (1. - smoothstep(0., .004, d)) * .10 - smoothstep(0., .003, d) * (1. - smoothstep(.003, .02, d)) * .06; }
    void main(){
      float n = ruido(vec3(vU * vec2(340., 480.), 1.)), m = ruido(vec3(vU * vec2(5., 7.), 7.));
      vec3 c = vec3(.80, .76, .67) * (.95 + .05 * n) * (.93 + .1 * m);
      c *= 1. - doblez(vU.y - .5, 3.) - doblez(vU.x - .5, 5.) * .7;
      c *= mix(.80, 1.04, smoothstep(0., .75, vU.x * .55 + vU.y * .6));
      c = mix(c, c * (uIris * 1.1 + .25), .30 * smoothstep(.55, 0., vU.x * .5 + vU.y * .55));
      gl_FragColor = vec4(c * .86, 1.); ${M}
    }`});function W(){let e=V();return B.jsx(`group`,{ref:R(e=>e>2),children:B.jsx(`group`,{ref:e,position:g.hoja.pos,"rotation-y":g.hoja.giro,children:B.jsxs(`mesh`,{"rotation-x":-Math.PI/2,children:[B.jsx(`planeGeometry`,{args:[f.ancho,f.alto]}),B.jsx(`primitive`,{object:U,attach:`material`})]})})})}export{j as a,O as c,A as d,R as i,x as l,z as n,M as o,I as r,F as s,W as t,E as u};