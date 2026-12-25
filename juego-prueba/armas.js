// Las 12 armas del juego: modelos 3D propios, hechos con formas simples.
// x = hacia adelante, y = arriba. La empuñadura está en 0,0. 1 unidad son unos 10 cm.
// d: multiplica el daño · cad: ms entre tiros · auto: mantener apretado · carg: tiros · rec: ms de recarga
{
const M={m:0x34383d,n:0x1d1f22,g:0x565c63,o:0x0c0d0e,t:0x8a7550,w:0x7a4526,v:0x4b5440,r:0xc9432b};
const riel=(a,x0,x1,y)=>{for(let x=x0;x<x1-.05;x+=.16)a.b(x,x+.09,y,y+.07,.24,'n')};
const mano=(a,x=0,l=1.1,m='n')=>{a.p([[x-.2,0],[x+.22,0],[x+.02,-l],[x-.46,-l]],.3,m);a.b(x+.22,x+.75,-.42,-.36,.12,'m');a.b(x+.7,x+.76,-.4,.02,.12,'m');a.p([[x+.36,0],[x+.45,0],[x+.42,-.28],[x+.34,-.28]],.08,'g')};
const curvo=(a,x,y,l,m='n',k=.45)=>{const f=[],b=[];for(let i=0;i<=6;i++){const t=i/6,q=x+k*t*t*1.5;f.push([q+.5,y-l*t+t*.12]);b.unshift([q,y-l*t])}a.p([...f,...b],.24,m,'c')};
const pistola=(a,sil)=>{
 a.p([[-.75,.2],[1.35,.2],[1.35,.62],[1.25,.68],[-.72,.68],[-.8,.6]],.34,'m');a.p([[-.6,-.02],[1.25,-.02],[1.25,.2],[-.68,.2]],.3,'n');
 for(let i=0;i<5;i++)a.b(-.62+i*.1,-.58+i*.1,.26,.62,.37,'o');a.b(.15,.62,.5,.7,.3,'g');a.c(1.3,1.42,.46,.09,'g');
 a.b(-.68,-.56,.68,.77,.09,'o');a.b(-.68,-.56,.68,.79,.24,'n');a.b(-.7,-.54,.71,.8,.08,'g');a.b(1.12,1.22,.68,.8,.07,'r');
 a.p([[-.28,0],[.3,0],[.06,-1.1],[-.62,-1.1]],.32,'n');a.b(-.62,.1,-1.2,-1.08,.36,'m','c');a.b(.3,.85,-.42,-.35,.12,'n');a.p([[.8,-.38],[.88,-.38],[.95,.02],[.86,.02]],.12,'n');a.p([[.42,0],[.52,0],[.46,-.28],[.38,-.28]],.08,'g');
 if(sil){a.c(1.4,1.55,.46,.12,'g');a.c(1.5,3.3,.46,.2,'n');for(let i=0;i<4;i++)a.c(1.7+i*.12,1.75+i*.12,.46,.21,'g')}};
window.ARMAS=[
{n:'Fusil pesado',d:3.2,cad:1100,carg:5,rec:2600,s:'fuerte',boca:[7.6,.45],izq:2.3,f(a){
 a.b(-.7,1.6,.05,.72,.42,'m');mano(a);a.b(.55,1.35,-.55,.08,.3,'n','c');a.p([[1.6,.12],[3.9,.18],[3.9,.7],[1.6,.74]],.4,'n');for(let i=0;i<6;i++)a.b(1.8+i*.34,1.98+i*.34,.3,.58,.43,'o');
 a.c(3.8,7,.45,.1,'m');a.c(6.9,7.6,.45,.18,'n');for(let i=0;i<4;i++)a.c(6.98+i*.16,7.04+i*.16,.45,.195,'g');riel(a,-.5,1.6,.72);a.b(.0,1.1,.8,.92,.24,'n');a.b(-.05,.12,.8,1.22,.3,'n');a.b(1,1.16,.8,1.22,.3,'n');a.b(-.05,1.16,1.16,1.26,.3,'n');
 a.v([3.7,.1,.08],[4.2,-1.2,.45],.05,'g');a.v([3.7,.1,-.08],[4.2,-1.2,-.45],.05,'g');a.b(3.5,3.9,.02,.2,.3,'m');
 a.p([[-.7,.62],[-3,.5],[-3,-.55],[-2.6,-.5],[-.7,.1]],.32,'n','q');a.b(-3.18,-2.98,-.6,.56,.36,'o','q')}},
{n:'Francotirador',mira:2,d:4,cad:1500,carg:5,rec:2800,s:'fuerte',boca:[7.4,.42],izq:2.2,f(a){
 a.p([[-.7,0],[3.2,-.02],[3.4,.2],[3.3,.45],[-.7,.55]],.42,'v');a.b(-.5,2,.42,.68,.34,'m');mano(a,-.05,1.05,'v');a.b(.7,1.4,-.5,.02,.28,'n','c');a.c(2,5.6,.5,.1,'m');a.c(5.5,7.4,.5,.19,'n');
 a.b(.2,.36,.66,1.05,.2,'n');a.b(1.3,1.46,.66,1.05,.2,'n');a.c(-.5,2,1.13,.14,'n');a.c(1.75,2.6,1.13,.24,'n');a.c(-.95,-.3,1.13,.2,'n');a.c(2.58,2.62,1.13,.2,'g');a.c(-.98,-.94,1.13,.16,'o');a.b(.7,.95,1.2,1.42,.22,'n');a.v([.8,1.13,.1],[.8,1.13,.36],.1,'n');a.v([-.35,.5,.15],[-.5,.32,.55],.05,'g');
 a.p([[-.7,.5],[-2.9,.45],[-2.9,-.5],[-2.3,-.35],[-1.6,-.05],[-.7,.02]],.34,'v','q');a.b(-2.5,-1.4,.45,.66,.3,'n','q');a.b(-3.05,-2.88,-.55,.5,.36,'o','q')}},
{n:'Fusil clásico',d:.75,cad:170,auto:1,carg:30,rec:2200,s:'medio',boca:[5.7,.45],izq:2.5,f(a){
 a.p([[-.7,.05],[1.5,.05],[1.5,.68],[-.6,.68]],.34,'m');mano(a);a.p([[.75,.1],[1.4,.1],[1.45,-.2],[.75,-.2]],.3,'m');a.b(.82,1.36,-1.1,.05,.22,'n','c');for(let i=0;i<3;i++)a.b(.9+i*.15,.96+i*.15,-1.02,-.25,.25,'m','c');
 a.b(-.35,-.2,.66,1,.13,'m');a.b(1,1.15,.66,1,.13,'m');a.b(-.35,1.15,.95,1.06,.17,'m');a.c(1.45,3.7,.42,.27,'n');for(let i=0;i<8;i++)a.c(1.7+i*.24,1.74+i*.24,.42,.283,'o');
 a.c(3.6,5.2,.45,.08,'m');a.c(5.1,5.7,.45,.12,'n');a.p([[3.8,.5],[4.2,.5],[4.12,1.05],[4.02,1.05]],.1,'m');a.b(4.04,4.1,1,1.12,.05,'r');
 a.p([[-.7,.62],[-2.8,.55],[-2.85,-.45],[-2.6,-.4],[-.7,.12]],.3,'n','q')}},
{n:'Escopeta',d:2.6,cad:900,carg:6,rec:2600,s:'fuerte',corta:1,boca:[4.9,.5],izq:2.4,f(a){
 a.p([[-.7,.08],[1.5,.02],[1.5,.7],[-.5,.72]],.38,'m');mano(a);a.c(1.4,4.9,.52,.13,'m');a.c(1.4,4.5,.24,.12,'g');a.p([[1.75,.02],[3.2,.02],[3.25,.4],[1.7,.4]],.4,'w');for(let i=0;i<7;i++)a.b(1.9+i*.18,1.95+i*.18,.05,.37,.43,'n');a.b(4.35,4.55,.1,.68,.16,'n');a.b(.2,.8,.42,.6,.41,'g');riel(a,-.3,1.4,.71);a.b(4.7,4.78,.64,.78,.06,'r');
 a.p([[-.7,.6],[-2.8,.25],[-2.85,-.75],[-2.55,-.72],[-.7,.08]],.32,'w','q');a.b(-2.98,-2.8,-.78,.28,.35,'o','q')}},
{n:'Fusil curvo',d:.9,cad:205,auto:1,carg:30,rec:2400,s:'medio',boca:[5.3,.45],izq:2.4,f(a){
 a.p([[-.75,.02],[1.6,.02],[1.6,.55],[-.75,.6]],.34,'m');a.p([[-.7,.58],[1.3,.55],[1.25,.75],[-.55,.8]],.3,'m');mano(a,0,1,'w');curvo(a,.75,.02,1.45,'n',.5);a.p([[1.6,.08],[3.1,.12],[3.1,.42],[1.6,.42]],.38,'w');a.p([[1.6,.48],[2.9,.5],[2.9,.75],[1.6,.77]],.3,'w');
 a.c(3,5,.36,.08,'m');a.c(2.9,3.7,.62,.07,'m');a.c(4.95,5.3,.36,.12,'n');a.p([[4.35,.4],[4.6,.4],[4.52,.95],[4.42,.95]],.1,'m');a.b(1.35,1.6,.75,.92,.16,'n');a.b(.3,.4,.4,.5,.6,'g');
 a.p([[-.75,.52],[-2.7,.2],[-2.75,-.7],[-2.5,-.7],[-.75,.05]],.28,'w','q')}},
{n:'Bullpup',mira:2,d:.7,cad:158,auto:1,carg:30,rec:2300,s:'medio',boca:[4.3,.42],izq:1.5,f(a){
 a.p([[-.9,.0],[1.5,.0],[1.9,.25],[1.8,.55],[-.9,.6]],.38,'v');mano(a,0,1,'v');a.p([[.6,-.9],[.74,-.9],[1.3,.05],[1.12,.05]],.16,'v');a.c(1.7,3.8,.42,.09,'m');a.c(3.7,4.3,.42,.14,'n');a.b(1.6,1.85,-.95,.1,.2,'n');
 a.p([[-.2,.55],[.15,.55],[.35,1.02],[0,1.02]],.14,'v');a.p([[1.2,.55],[1.5,.55],[1.1,1.02],[.85,1.02]],.14,'v');a.c(-.5,1.5,1.12,.15,'n');a.c(-.53,-.49,1.12,.12,'o');
 a.p([[-.9,.6],[-2.6,.55],[-2.6,-.6],[-2,-.55],[-.9,0]],.38,'v','q');curvo(a,-1.6,-.1,1.05,'n',.2)}},
{n:'Pistola',d:1.1,cad:240,carg:12,rec:1300,s:'corto',boca:[1.42,.46],izq:0,f(a){pistola(a)}},
{n:'Subfusil',d:.5,cad:105,auto:1,carg:32,rec:1700,s:'corto',boca:[2,.42],izq:0,f(a){
 a.b(-1,1.35,.05,.72,.42,'m');a.b(-.7,1.1,.72,.78,.3,'n');a.b(.1,.8,.4,.6,.45,'g');a.p([[-.25,.05],[.25,.05],[.2,-.95],[-.25,-.95]],.32,'n');a.b(-.18,.14,-1.95,-.9,.22,'m','c');a.b(.25,.75,-.38,-.31,.12,'m');a.b(.7,.77,-.35,.08,.12,'m');a.p([[.38,.05],[.47,.05],[.44,-.24],[.36,-.24]],.08,'g');a.c(1.3,2,.42,.11,'g');a.b(.95,1.05,.75,.92,.07,'r');a.b(-.8,-.7,.75,.9,.22,'n');a.b(-.1,.05,.75,.9,.12,'g');
 a.v([-1,.62,.15],[-1.9,.8,.15],.045,'g','q');a.v([-1,.62,-.15],[-1.9,.8,-.15],.045,'g','q')}},
{n:'Subfusil corto',d:.58,cad:125,auto:1,carg:25,rec:1700,s:'corto',boca:[2.5,.42],izq:1.45,f(a){
 a.p([[-1,.05],[1.9,.05],[1.9,.65],[-.6,.72],[-1,.55]],.38,'m');mano(a,-.1,1);curvo(a,.7,.05,1.4,'n',.35);for(let i=0;i<4;i++)a.b(1.2+i*.17,1.28+i*.17,.2,.36,.41,'o');a.c(1.85,2.5,.42,.11,'n');a.p([[1.55,.65],[1.85,.65],[1.85,1],[1.75,1]],.12,'n');a.p([[-.7,.7],[-.1,.7],[-.25,.95],[-.55,.95]],.22,'n');a.b(-.1,1.3,.68,.74,.28,'n')}},
{n:'Pistola silenciada',d:1.15,cad:260,carg:12,rec:1400,s:'mudo',boca:[3.3,.46],izq:0,f(a){pistola(a,1)}},
{n:'Carabina',mira:1,d:.8,cad:180,auto:1,carg:28,rec:2000,s:'medio',boca:[4.2,.45],izq:2.2,f(a){
 a.p([[-.7,.05],[1.45,.05],[1.45,.7],[-.7,.7]],.34,'m');mano(a);curvo(a,.8,.05,1.05,'t',.22);a.b(1.45,3.2,.15,.72,.4,'t');for(let i=0;i<8;i++)a.b(1.6+i*.19,1.7+i*.19,.38,.5,.43,'o');riel(a,-.6,3.2,.72);a.c(3.1,3.9,.45,.09,'m');a.c(3.8,4.2,.45,.13,'n');
 a.b(.1,.75,.78,.9,.26,'n');a.b(.15,.7,.88,1.3,.32,'n');a.b(.13,.72,.95,1.23,.22,'g');a.b(3,3.08,.78,1,.08,'n');a.c(-1.3,-.7,.45,.13,'m','q');
 a.p([[-1.2,.66],[-2.5,.62],[-2.55,-.35],[-2.2,-.3],[-1.9,.12],[-1.2,.2]],.32,'t','q')}},
{n:'Lanzador',d:4.5,cad:1800,carg:2,rec:3000,s:'grave',ancha:1,boca:[3.1,.4],izq:2,f(a){
 a.b(-.7,1,.02,.72,.4,'m');mano(a);a.c(.95,3.1,.4,.33,'v');a.c(3,3.12,.4,.36,'n');a.c(3.1,3.14,.4,.26,'o');a.c(1,1.12,.4,.37,'n');a.p([[1.75,.1],[2.25,.1],[2.15,-.95],[1.8,-.95]],.3,'n');riel(a,-.5,2.8,.76);a.b(-.5,2.8,.7,.77,.24,'n');a.b(2.5,2.6,.8,1.05,.08,'r');a.b(-.4,-.3,.8,1.05,.2,'n');a.c(.35,.95,-.2,.22,'t','c');
 a.p([[-.7,.62],[-2.7,.4],[-2.75,-.7],[-2.5,-.65],[-.7,.08]],.32,'n','q')}}
];
let ren,esc,luces;const mats={};
const mat=k=>mats[k]??=new THREE.MeshPhongMaterial({color:M[k]??k,specular:k==='o'?0x111111:k==='g'||k==='m'?0x8d99a6:0x3a3a3a,shininess:k==='g'||k==='m'?55:22});
function armar(A,op={}){
 const G=new THREE.Group(),on=t=>!(t==='q'&&op.sinCulata)&&!(t==='c'&&op.sinCargador),add=(g,m,t)=>{const o=new THREE.Mesh(g,mat(m));G.add(o);return o};
 const a={p(pts,w,m,t){if(!on(t))return;const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p))),v=Math.min(.035,w*.18);const g=new THREE.ExtrudeGeometry(s,{depth:w-v*2,bevelEnabled:true,bevelSize:v*.8,bevelThickness:v,bevelSegments:2});g.translate(0,0,-w/2+v);add(g,m)},
  b(x0,x1,y0,y1,w,m,t){if(on(t)){const v=Math.min(.02,(x1-x0)*.2,(y1-y0)*.2);a.p([[x0+v,y0+v],[x1-v,y0+v],[x1-v,y1-v],[x0+v,y1-v]],w,m,t)}},
  c(x0,x1,y,r,m,t){if(!r||!on(t))return;const g=new THREE.CylinderGeometry(r,r,x1-x0,28);g.rotateZ(-Math.PI/2);g.translate((x0+x1)/2,y,0);add(g,m)},
  v(p,q,r,m,t,r2){if(!on(t))return;const A=new THREE.Vector3(...p),B=new THREE.Vector3(...q),d=B.clone().sub(A),o=add(new THREE.CylinderGeometry(r2||r,r,d.length(),20),m);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize())},
  e(p,r,m){const o=add(new THREE.SphereGeometry(r,20,14),m);o.position.set(...p)}};
 A.f(a);
 if(op.manos){ // guantes y mangas
  const G1=0x2b2f36,G2=0x3d434c,MA=0x4d5a3f,dedo=(p,q,s,r=.105)=>{a.v(p,q,r,G2);a.e(p,r,G2);a.e(q,r,G2);a.v(q,s,r*.95,G2);a.e(s,r*.95,G2)};
  for(let i=0;i<3;i++){const y=-.3-i*.21,x=.2-i*.05;dedo([x-.25,y,.26],[x+.1,y,.27],[x+.16,y,-.12])}dedo([-.2,-.08,.27],[.25,-.1,.27],[.45,-.14,.12]);dedo([-.35,-.05,-.2],[-.1,.06,-.27],[.3,.08,-.26]);
  a.e([-.36,-.42,.05],.36,G1);a.e([-.42,-.62,.06],.33,G1);a.v([-.45,-.6,.08],[-1.05,-1.25,.3],.27,G1,0,.31);a.v([-1,-1.2,.28],[-3,-3.1,.9],.36,MA,0,.52);
  const L=A.izq;if(L){const y=A.n==='Bullpup'||A.n==='Lanzador'?-.55:-.02;for(let i=0;i<4;i++){const x=L-.3+i*.22;dedo([x,y-.12,-.12],[x,y-.06,.27],[x,y+.24,.29])}dedo([L-.2,y-.1,-.2],[L-.05,y+.12,-.31],[L+.2,y+.3,-.29]);a.e([L,y-.24,-.06],.34,G1);a.e([L-.2,y-.28,-.1],.33,G1);a.v([L-.2,y-.32,-.12],[L-.95,y-1,-.42],.26,G1,0,.3);a.v([L-.9,y-.95,-.4],[L-3,y-2.9,-1.3],.35,MA,0,.52)}
  else{for(let i=0;i<3;i++){const y=-.4-i*.21,x=.24-i*.05;dedo([x-.25,y,-.32],[x+.2,y,-.3],[x+.26,y,.2],.11)}a.e([-.25,-.6,-.32],.32,G1);a.v([-.3,-.68,-.34],[-.9,-1.35,-.75],.26,G1,0,.3);a.v([-.85,-1.3,-.7],[-2.7,-3.2,-1.9],.35,MA,0,.5)}}
 return G}
function dibujar(g,cam,w,h){
 if(!ren){ren=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});ren.setPixelRatio(1);esc=new THREE.Scene();esc.add(new THREE.HemisphereLight(0xffffff,0x6b5a50,2.1));for(const[x,y,z,i]of[[-3,6,-5,2.6],[-4,3,6,1.8],[6,2,1,1]]){const l=new THREE.DirectionalLight(0xffffff,i);l.position.set(x,y,z);esc.add(l)}}
 ren.setSize(w,h,false);esc.add(g);ren.render(esc,cam);const u=ren.domElement.toDataURL('image/png');esc.remove(g);g.traverse(o=>o.geometry?.dispose());return u}
// Vista de costado para elegir
window.fotoArma=i=>{const g=armar(ARMAS[i]),b=new THREE.Box3().setFromObject(g),c=b.getCenter(new THREE.Vector3()),s=b.getSize(new THREE.Vector3()),W=480,H=220,k=Math.max(s.x/(W*.94),s.y/(H*.9));
 const cam=new THREE.OrthographicCamera(-W*k/2,W*k/2,H*k/2,-H*k/2,.1,60);cam.position.set(c.x,c.y+1.5,c.z+20);cam.lookAt(c);return dibujar(g,cam,W,H)};
// Vista en primera persona: devuelve la imagen con y sin cargador, y dónde queda la boca del caño (-1 a 1)
window.vistaArma=i=>{const A=ARMAS[i],corta=!A.izq,cam=new THREE.PerspectiveCamera(50,1,.25,80);
 if(corta)cam.position.set(-3.5,1.45,-.62);else cam.position.set(-2.7,1.6,-.72);
 cam.up.set(0,1,0);const f=new THREE.Vector3(1,corta?.02:.0,-.0).normalize();cam.lookAt(cam.position.clone().add(f));cam.updateMatrixWorld();cam.updateProjectionMatrix();
 const giro=g=>{g.rotation.y=corta?.08:.06;g.rotation.z=corta?.1:.07;g.updateMatrixWorld();return g},S=1000;
 const g=giro(armar(A,{manos:1,sinCulata:1})),b=new THREE.Vector3(A.boca[0],A.boca[1],0).applyMatrix4(g.matrixWorld).project(cam);
 return{con:dibujar(g,cam,S,S),sin:dibujar(giro(armar(A,{manos:1,sinCulata:1,sinCargador:1})),cam,S,S),x:b.x,y:-b.y}};
}
