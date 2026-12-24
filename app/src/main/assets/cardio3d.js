// Posiciones en metros. Se conservan las longitudes de ambos eslabones al resolver
// rodillas y codos en el plano sagital. La fase opuesta corresponde al otro lado.
const inicioCardio=catalogo.list.length;
const actividades3D=[
 ['Caminar','Paso alterno y balanceo contralateral de brazos.',[gl,gm,va,st,ge,m('Tibial anterior','tibialis_anterior')]],
 ['Bicicleta','Pedaleo circular alterno con apoyo de las manos.',[va,rf,gl,bf,ge,so]],
 ['Elíptica','Pedales en trayectoria ovalada y empuje y tracción alternos.',[gl,va,st,ge,dorsal,tr]],
 ['Trote suave','Alternancia de apoyo, impulso y fase de vuelo.',[gl,va,bf,ge,so,gm]]
];
actividades3D.forEach(([nombre,texto,grupos],k)=>{
 const n=301+k;
 catalogo.db.ejercicios.push({id:'A00'+(k+1),nombre,grupo:'Cardio'});
 catalogo.list.push([n,nombre,'Cardio','Movimiento cíclico','','','',texto,null,null,68,'']);
 perfiles.set(n,grupos)
});
function articulacion15(a,b,l,r,signo){
 const v=b.clone().sub(a),d=v.length(),e=v.normalize(),x=(l*l-r*r+d*d)/(2*d);
 const h=Math.sqrt(Math.max(0,l*l-x*x));
 return a.clone().addScaledVector(e,x).addScaledVector(V([0,e.z,-e.y]),signo*h)
}
function ciclo15(i,t){
 const modo=i-inicioCardio,bici=modo===1,oval=modo===2,theta=2*Math.PI*t;
 const trote=modo===3;
 const H=V([0,trote?.95+.052*Math.cos(2*theta):bici?1.03:oval?.953+.012*Math.cos(2*theta):.914-.021*Math.cos(2*theta),0]);
 const lean=trote?.14:bici?.52:oval?.13:.045,up=V([0,Math.cos(lean),Math.sin(lean)]),front=V([0,-up.z,up.y]);
 return [1,-1].map(s=>{
 const u=theta+(s<0?Math.PI:0),c=Math.cos(u),v=Math.sin(u);
 const hip=H.clone();hip.x=-s*.105;
 const sh=H.clone().addScaledVector(up,.51);sh.x=-s*.212;
 const a=V([hip.x,bici?.39+.164*c:oval?.20+.064*v:.086+.115*Math.max(0,-v)**2,
 bici?.09+.164*v:oval?.27*c:.292*c]);
 if(trote){
   const vuelo=Math.max(0,Math.abs(c)-.84)/.16;
   a.y=.086+.20*Math.max(0,-v)**2+.13*vuelo;
   a.z=.31*c;
   const delta=a.clone().sub(hip);
   if(delta.length()>.872)a.copy(hip).addScaledVector(delta.normalize(),.872)
  }
  const k=articulacion15(hip,a,.445,.435,1);
 let w,el;
 if(bici||oval){
  w=V([sh.x,bici?1.18:1.39-.04*c,bici?.705:.46-.14*c]);
  el=articulacion15(sh,w,.303,.266,-1)
 }else{
  const swing=trote?-.42-.54*c:-.43*c;
  el=sh.clone().add(V([0,-.303*Math.cos(swing),.303*Math.sin(swing)]));
  w=el.clone().add(V([0,-.266*Math.cos(swing+(trote?1.38:.42)),.266*Math.sin(swing+(trote?1.38:.42))]))
 }
 const pitch=bici?-.11*v:oval?0:.32*c*Math.max(0,-v);
 return {hip,k,a,sh,el,w,hand:w.clone().addScaledVector(normal(w,el),.072),side:s===1?'_r':'_l',up:up.clone(),front:front.clone(),fd:V([0,Math.sin(pitch),Math.cos(pitch)]),fu:V([0,Math.cos(pitch),-Math.sin(pitch)]),H:H.clone()}
 })
}
// Referencias de aparato en las mismas coordenadas que el maniquí.
function aparato15(scene){
 const grupo=new THREE.Group();scene.add(grupo);
 const tubos=[],forma=new THREE.CylinderGeometry(1,1,1,12),color=new THREE.MeshBasicMaterial({color:0x82bbb1});
 const ejeY=V([0,1,0]);
 return function(i,t,factor){
 grupo.visible=i>=inicioCardio;if(!grupo.visible)return;
 grupo.scale.setScalar(factor);
 let j=0;
 function barra(a,b,r=.014){
  if(!tubos[j]){const mesh=new THREE.Mesh(forma,color);grupo.add(mesh);tubos.push(mesh)}
  const o=tubos[j++],v=b.clone().sub(a);
  o.visible=true;o.position.copy(a).lerp(b,.5);o.scale.set(r,v.length(),r);o.quaternion.setFromUnitVectors(ejeY,v.normalize())
 }
 const modo=i-inicioCardio;
 barra(V([0,.015,-.52]),V([0,.015,.85]),.019);
 if(modo===1){
  const centro=V([0,.32,.16]),soporte=V([0,1.15,.77]);
  barra(V([0,.02,.16]),centro);barra(centro,V([0,.945,0]),.024);
  barra(V([0,.945,-.12]),V([0,.945,.08]),.036);
  barra(centro,soporte);barra(V([-.28,1.15,.77]),V([.28,1.15,.77]))
 }
 if(modo===1||modo===2)for(const p of ciclo15(i,t)){
  const pie=p.a.clone().add(V([0,-.07,.07]));
  const ext=modo===1?.067:.18;
  barra(pie.clone().add(V([0,0,-ext])),pie.clone().add(V([0,0,ext])),.021);
  if(modo===1)barra(V([pie.x,.32,.16]),pie);
  else{
   const pivote=V([p.w.x,.78,.55]);
   barra(pivote,p.hand.clone().lerp(pivote,-.23));
   barra(pivote,pie)
  }
 }
 for(;j<tubos.length;j++)tubos[j].visible=false
 }
}
