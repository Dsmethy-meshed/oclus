import{At as e,Bt as t,Ht as n,T as r,Vt as i,l as a,r as o}from"./events-e51d7528.esm-B0BulhEy.js";import{c as s,d as c,f as l,m as u,s as d,u as f,v as p}from"./viaje-B2jF-Rb_.js";import{i as m,l as h,n as g,s as _}from"./sitios-CE3EA-QQ.js";var v=p(u(),1),y={uFoco:{value:[new r,new r,new r]},uPosFoco:{value:[new i(-4.6,5,-3.6),new i(4.6,5,-3.6),new i(-2.4,4.8,8.2)]},uAmbiente:{value:new r},uBruma:{value:new r},uIris:{value:new r(h.azul.luz)},uNegra:{value:0},uGolpe:{value:0},uReloj:{value:0},uHaz:{value:new t},uBarrido:{value:0},uCorte:{value:-100},uNiebla:{value:1},uSala:{value:1},uTrama:{value:.005}},b=[h.azul,h.verde,h.marron].map(e=>new r(e.luz)),x=54,S=.055;function C(e,t){let n=(e%1+1)%1*3,r=Math.floor(n);return t.copy(b[r]).lerp(b[(r+1)%3],f(n-r,.3,1))}var w=new r(`#fff0dc`),T=new r(`#ffc58a`),E=new r,D={apagon:0},O=[4.86,5.175,5.44,5.7],k=[`escenario`,`bar`,`plaza`,`playa`,`escenario`],A=e=>k[O.filter(t=>e>=t).length],j={puesto:`escenario`,luz:1,quieto:0};function M(e){let t=j,n=A(c.t);c.salto?(t.puesto=n,t.luz=t.quieto=1):n===t.puesto?A(c.destino)===n&&(t.quieto+=e,t.quieto>.1&&(t.luz=Math.min(1,t.luz+e/.5))):(t.quieto=0,t.luz=Math.max(0,t.luz-e/.16),t.luz||(t.puesto=n))}var N=0;function P(e,t,n){let r=c.t;M(e),N=n?Math.min(1,N+e/1.6):0;let i=c.reloj/x+S,a=C(i,y.uIris.value),o=+!t,l=_.graves*o+_.toque*.8;y.uNegra.value=t?0:_.negra,y.uGolpe.value=l,y.uReloj.value=c.reloj;let u=f(r,1.25,1.8),p=f(r,1.4,1.95),m=f(N,0,1);y.uNiebla.value=-Math.log(Math.max(1e-5,f(r,1.42,2.35)*m))/12;let h=f(r,5.9,6)*(1-f(r,6.75,6.95)),g=f(r,3.9,4)*(1-f(r,4.72,4.84)),v=f(r,6.8,7.05),b=1.15+.5*l;b=s(b,.55,g),b=s(b,.6,h),b=s(b,1.75+.7*l,v);let O=.62*f(r,2,2.4);O=s(O,.95,f(r,2.85,3)*(1-f(r,3.88,3.98))),O=s(O,.8,g),O=s(O,.95,h),O=s(O,.3,v);let k=f(j.luz,0,1)*m;D.apagon=y.uSala.value=k;let A=y.uFoco.value;C(i+S,A[0]).multiplyScalar(b*u*k*2.1),C(i-S,A[1]).lerp(E.set(`#ffffff`),.05).multiplyScalar(b*p*k*1.7),A[2].copy(w).lerp(T,h*.1).multiplyScalar(O*k),y.uAmbiente.value.copy(a).multiplyScalar(.035*k*d(r,1.3,1.8)),y.uBruma.value.copy(a).multiplyScalar(.03*k*Math.max(u,p)*(1-.7*g-.5*h));let P=u*k*(1-.75*g)*(1-.6*h);y.uHaz.value.set(P*(.75+.55*l)*s(1,1.35,v),O*k*.4),y.uBarrido.value=t?0:s(.1,.34,Math.max(v,f(r,5.68,5.8)*(1-f(r,5.9,6))))}var F=`
uniform vec3 uFoco[3]; uniform vec3 uPosFoco[3]; uniform vec3 uAmbiente, uBruma, uIris;
uniform float uNegra, uGolpe, uReloj, uCorte, uTrama, uNiebla, uSala;
/**
 * La niebla de la entrada: lo cercano sale de ella antes que lo del fondo. Teñir no basta, porque lo que aún no se ve
 * taparía el humo que tiene detrás y se notaría su silueta: mientras está muy dentro, además, se deshace en grano.
 */
float claro(vec3 p){ return exp(-max(length(cameraPosition - p) - 1., 0.) * uNiebla); }
#define DE_LA_NIEBLA(c) if ((c) < azar(gl_FragCoord.xy) * .6) discard;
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
  float fila = smoothstep(.10, .0, abs(R.y - .55) - .04) * smoothstep(.1, -.1, R.z) * pow(abs(sin(R.x * 9.)), mix(14., 1.5, rug));
  e += (uFoco[0] + uFoco[1]) * fila * mix(.8, .15, rug);
  // Las cabezas de delante, en blanco cálido: son las que hacen que el bronce sea bronce y no verde
  float frente = smoothstep(.30, .0, abs(R.y - .72) - .10) * smoothstep(-.35, .25, R.z);
  e += uFoco[2] * frente * mix(.35 + 1.5 * pow(abs(sin(R.x * 6. + .8)), 10.), .55, rug);
  e += uFoco[2] * smoothstep(-.3, .9, R.z) * smoothstep(-1., .4, R.y) * .3;
  return e;
}
`,I=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += (azar(gl_FragCoord.xy) - .5) * uTrama;
`,L=`
varying vec3 vP, vN;
#ifdef FIGURA
  varying vec2 vUv;
#else
  attribute vec4 color; attribute vec4 color_1; varying vec4 vC, vL;
  #ifdef HORNO
    varying vec2 vH;
  #endif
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
    #ifdef HORNO
      vH = uv;
    #endif
  #endif
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
}
`,R=`
varying vec3 vP, vN;
uniform vec3 uGanancia; uniform vec3 uTinte; uniform float uRugosidad, uEmision;
#ifdef FIGURA
  varying vec2 vUv; uniform sampler2D uMapa, uRelieve, uLuz;
#else
  varying vec4 vC, vL;
  #ifdef HORNO
    varying vec2 vH; uniform sampler2D uHorno;
  #endif
  #ifdef GRANO
    uniform sampler2D uDetalle;
  #endif
  #ifdef GOLPE
    uniform vec3 uPivote;
  #endif
#endif
${F} 
/**
 * Aspereza que de verdad se puede pintar. Un foco no es un punto (tiene su disco), y donde la superficie se dobla
 * más deprisa que los píxeles el reflejo se reparte: sin esto los brillos salen de un píxel y centellean al moverse.
 */
float aspereza(vec3 N, float rug){
  vec3 a = dFdx(N), b = dFdy(N); float al = rug * rug + .035;
  return sqrt(min(al * al + min(.5 * (dot(a, a) + dot(b, b)), .2), 1.));
}

void main() {
  if (vP.y < uCorte) discard;
  float cl = claro(vP); DE_LA_NIEBLA(cl)
  vec3 N = normalize(vN), V = normalize(cameraPosition - vP);
  vec3 alb, luz; float ao = 1., rug, metal = 0., emite = 0., tela = 0.; vec3 N0 = N, surco = vec3(0.);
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
    // Qué material es (scripts/empaquetar.mjs): 0 liso, 1 tólex, 2 rejilla, 3 tela, 8 metal, 9 bronce, 15 luz propia
    float tipo = floor(vL.a * 15. + .5); emite = step(14.5, tipo); metal = step(7.5, tipo) * (1. - emite); tipo -= 8. * metal;
    #ifdef HORNO
      // Las piezas menudas llevan la luz en los vértices y las UV a cero
      if (vH.x + vH.y > 1e-4) luz = texture2D(uHorno, vH).rgb;
    #endif
    tela = step(2.5, tipo) * step(tipo, 3.5) * (1. - metal);
    #ifdef GRANO
      if (metal < .5 && tipo > .5 && tipo < 3.5) {
        vec3 e = abs(N), px = dFdx(vP), py = dFdy(vP); float s = tipo < 1.5 ? 7. : tipo < 2.5 ? 6.2 : 9.;
        vec2 u, ux, uy;
        if (e.x > max(e.y, e.z)) { u = vP.zy; ux = px.zy; uy = py.zy; } else if (e.y > e.z) { u = vP.xz; ux = px.xz; uy = py.xz; } else { u = vP.xy; ux = px.xy; uy = py.xy; }
        u *= s; ux *= s; uy *= s; vec3 mk = tipo < 1.5 ? vec3(1., 0., 0.) : tipo < 2.5 ? vec3(0., 1., 0.) : vec3(0., 0., 1.);
        float h = dot(textureGrad(uDetalle, u, ux, uy).rgb, mk), hx = dot(textureGrad(uDetalle, u + ux, ux, uy).rgb, mk) - h, hy = dot(textureGrad(uDetalle, u + uy, ux, uy).rgb, mk) - h;
        vec3 r1 = cross(py, N), r2 = cross(N, px); float d = dot(px, r1), al = tipo < 1.5 ? .0011 : tipo < 2.5 ? .0008 : .0005;
        N = normalize(abs(d) * N - sign(d) * al * (hx * r1 + hy * r2));
        alb *= tipo < 1.5 ? .72 + .45 * h : tipo < 2.5 ? .25 + .95 * h : .7 + .7 * h;
      }
    #endif
    #ifdef GOLPE
      // Surcos del torno en los platos: el brillo se estira en abanico desde el centro
      if (metal > .5 && tipo > .5) surco = normalize(cross(N, vec3(vP.x - uPivote.x, 0., vP.z - uPivote.z)) + 1e-5);
    #endif
  #endif
  alb *= uTinte;
  luz = luz * luz * 2.2 * uGanancia;
  #ifdef ESTUDIO
    // Sin luz horneada: se calcula aquí
    for (int i = 0; i < 3; i++) { vec3 L = normalize(uPosFoco[i] - vP); luz[i] = max(dot(N, L), 0.) * uGanancia[i]; }
  #endif
  vec3 dif = uAmbiente * ao, esp = vec3(0.);
  float nv = clamp(dot(N, V), 0., 1.), fr = pow(1. - nv, 4.), as = aspereza(N, rug);
  // El mismo brillo repartido en más sitio: que no queme una cara entera
  float reparto = min(1., (rug * rug + .012) / as);
  for (int i = 0; i < 3; i++) {
    vec3 L = normalize(uPosFoco[i] - vP); float ve = smoothstep(0., .22, luz[i]);
    #ifdef GRANO
      // El relieve no está en la luz horneada: se le aplica lo que cambia de cara al foco
      luz[i] *= clamp((dot(N, L) + .3) / max(dot(N0, L) + .3, .05), .3, 1.7);
    #endif
    dif += uFoco[i] * luz[i];
    dif += uFoco[i] * tela * fr * ve * .8;
    if (dot(surco, surco) > .5) { float th = dot(surco, normalize(L + V)); esp += alb * uFoco[i] * pow(max(1. - th * th, 0.), 260.) * smoothstep(-.1, .5, dot(N, L)) * ve * 2.6; }
    esp += uFoco[i] * reparto * brillo(N, V, L, as) * max(dot(N, L), 0.) * ve * (.04 + .5 * pow(1. - clamp(dot(V, normalize(L + V)), 0., 1.), 5.));
    // Contraluz que se cuela por el borde: pelo, hombros, ala del sombrero
    if (i < 2) esp += uFoco[i] * fr * max(dot(N, L) * .7 + .3, 0.) * ve * .22;
  }
  vec3 R = reflect(-V, N), col;
  vec3 ent = entorno(R, vP, rug) * ao;
  // En un metal lo que se ve es la lámpara, y en cámara una lámpara se quema hacia el blanco: por eso el bronce sigue siendo dorado
  ent = mix(ent, vec3(dot(ent, vec3(.34, .42, .24))), metal * mix(.22, .62, step(.5, dot(surco, surco))));
  float vis = .25 + .75 * smoothstep(0., .3, max(max(luz.x, luz.y), luz.z));
  col = mix(alb * dif + esp + ent * (.035 + .4 * fr) * (1. - rug) * vis, alb * (ent * vis * 1.5 + dif * .10) + esp * (.3 + 4. * alb), metal);
  col = mix(col, alb * vL_FUERZA, emite);
  col = mix(uBruma * 1.6, col, cl * exp(-max(length(cameraPosition - vP) - 4., 0.) * BRUMA));
  gl_FragColor = vec4(clamp(col, 0., 14.), 1.);
  ${I}
}
`;function z(a={}){let o={BRUMA:(a.bruma??.018).toFixed(4),vL_FUERZA:a.figura?`1.`:`(vL.r * 10. * uEmision)`},s={...y,...a.focos??{},uGanancia:{value:new i(1,1,1)},uTinte:{value:new r(1,1,1)},uRugosidad:{value:a.figura?.55:1},uEmision:{value:1}};return a.figura&&(o.FIGURA=1,s.uMapa={value:a.figura.mapa},s.uRelieve={value:a.figura.relieve},s.uLuz={value:a.figura.luz}),a.meneo&&(o.MENEO=1,s.uMeneo={value:new n(...a.meneo.fuerza,a.meneo.fase)},s.uBase={value:a.meneo.base},s.uGiro={value:a.meneo.giro},s.uCuello={value:a.meneo.cuello},a.meneo.brazo&&(o.BRAZO=1,s.uHombro={value:a.meneo.brazo},s.uBrazo={value:0})),a.golpe&&(o.GOLPE=1,s.uPivote={value:a.golpe},s.uVuelco={value:new t}),a.estudio&&(o.ESTUDIO=1),a.horno&&(o.HORNO=1,s.uHorno={value:a.horno}),a.detalle&&(o.GRANO=1,s.uDetalle={value:a.detalle}),new e({defines:o,uniforms:s,vertexShader:L,fragmentShader:R})}var B={abierta:!1},V=new Map;o(()=>{V.forEach((e,t)=>{t.visible=e(c.t)})});var H=e=>t=>{if(t)return V.set(t,e),()=>{V.delete(t)}},U=l();function W(){let e=v.useRef(null),t=v.useMemo(()=>[0,1,2,3].map(()=>new i),[]);return a(({camera:n,size:r})=>{let i=document.getElementById(`hoja`);if(!i||!e.current)return;let a=c.t>3.86&&c.t<4.5;if(i.style.opacity=a?`1`:`0`,!a)return;let{ancho:o,alto:s,px:l}=g;t[0].set(-o/2,0,-s/2),t[1].set(o/2,0,-s/2),t[2].set(o/2,0,s/2),t[3].set(-o/2,0,s/2);let u=i.parentElement.getBoundingClientRect(),d=!1,f=t.map(t=>(t.applyMatrix4(e.current.matrixWorld).project(n),t.z>1&&(d=!0),[(t.x+1)/2*r.width-u.left,(1-t.y)/2*r.height-u.top]));d?i.style.opacity=`0`:i.style.transform=`matrix3d(${G(l[0],l[1],f).join(`,`)})`},-5),e}function G(e,t,n){let[[r,i],[a,o],[s,c],[l,u]]=n,d=a-s,f=l-s,p=r-a+s-l,m=o-c,h=u-c,g=i-o+c-u,_=d*h-f*m,v=(p*h-f*g)/_,y=(d*g-p*m)/_;return[(a-r+v*a)/e,(o-i+v*o)/e,0,v/e,(l-r+y*l)/t,(u-i+y*u)/t,0,y/t,0,0,1,0,r,i,0,1].map(e=>Number(e.toFixed(9)))}var K=new e({uniforms:{...y},vertexShader:`varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
    varying vec2 vU; varying vec3 vP; ${F}
    float doblez(float x, float s){ float d = x + (ruido(vec3(vU * 14., s)) - .5) * .006; return smoothstep(-.03, 0., d) * (1. - smoothstep(0., .004, d)) * .10 - smoothstep(0., .003, d) * (1. - smoothstep(.003, .02, d)) * .06; }
    void main(){
      float cl = claro(vP); DE_LA_NIEBLA(cl)
      float n = ruido(vec3(vU * vec2(340., 480.), 1.)), m = ruido(vec3(vU * vec2(5., 7.), 7.));
      vec3 c = vec3(.80, .76, .67) * (.95 + .05 * n) * (.93 + .1 * m);
      c *= 1. - doblez(vU.y - .5, 3.) - doblez(vU.x - .5, 5.) * .7;
      c *= mix(.80, 1.04, smoothstep(0., .75, vU.x * .55 + vU.y * .6));
      c = mix(c, c * (uIris * 1.1 + .25), .30 * smoothstep(.55, 0., vU.x * .5 + vU.y * .55));
      gl_FragColor = vec4(c * .86 * uSala, 1.); ${I}
    }`});function q(){let e=W();return U.jsx(`group`,{ref:H(e=>e>2),children:U.jsx(`group`,{ref:e,position:m.hoja.pos,"rotation-y":m.hoja.giro,children:U.jsxs(`mesh`,{"rotation-x":-Math.PI/2,children:[U.jsx(`planeGeometry`,{args:[g.ancho,g.alto]}),U.jsx(`primitive`,{object:K,attach:`material`})]})})})}export{H as a,z as c,D as d,P as f,B as i,j as l,K as n,F as o,W as r,I as s,q as t,y as u};