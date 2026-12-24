// Adaptación del esquema de articulaciones y de los controladores de Robin Neubauer, v1.1.1.
const V=xyz=>new THREE.Vector3().fromArray(xyz),Q=()=>new THREE.Quaternion();
function postura(meta,a,b){
 const qs={},js={};
 for(const j of meta.joints){qs[j.name]=Q();js[j.name]=j}
 function girar(j,n,x){
  const lim=js[j].limits[n].limit;
  if(x<lim[0]||x>lim[1])throw Error('Ángulo fuera del modelo en '+j);
  return Q().setFromAxisAngle(V(js[j].dof[n]).normalize(),x*rad)
 }
 for(const s of ['_r','_l']){
  const h='upper_arm'+s,f='forearm'+s;
  qs[h]=girar(h,'flexion',a);qs[f]=girar(f,'flexion',b);
  const u=V(js[f].position).sub(V(js[h].position)).normalize();
  const v=u.clone().applyQuaternion(qs[h]),r=meta.drivers.shoulder_rhythm;
  const ang=x=>Math.min(r.limit,Math.max(0,(x-r.from)*r.share));
  const tilt=ang(u.angleTo(v)/rad)-2*ang(Math.asin(Math.max(0,-v.z))/rad);
  for(const [coord,factor] of Object.entries(r.split)){
   const [name,n]=coord.split('.');
   const g=girar(name+s,n,tilt*factor);qs[name+s]=g;qs[h].premultiply(g.clone().invert())
  }
  for(const d of meta.drivers.follow){
   const punto=V(d.point);if(s==='_l')punto.x*=-1;
   const o=V(js[d.joint+s].position),piv=V(js[d.of+s].position);
   const nueva=punto.clone().sub(piv).applyQuaternion(qs[d.of+s]).add(piv);
   qs[d.joint+s].setFromUnitVectors(punto.sub(o).normalize(),nueva.sub(o).normalize())
  }
 }
 for(const j of meta.joints)if(j.ease)qs[j.name].slerp(qs[j.ease.of],j.ease.share);
 return qs
}
const mapa={
 press:[['Deltoides anterior',['deltoid_anterior']],['Tríceps',['triceps_long','triceps_medial','triceps_lateral']],['Serrato anterior',['serratus_anterior']],['Trapecio',['trapezius_upper','trapezius_lower']]],
 curl:[['Bíceps',['biceps_brachii_long','biceps_brachii_short']],['Braquial',['brachialis']],['Braquiorradial',['brachioradialis']]]
};
const tintas=['#ff663d','#ffcb51','#55dfcb','#ab9bff'];
function pintar(meta,modo,foco){
 const {width,height,rows,cellPixels,shadeMin}=meta.palette;
 const pixels=new Uint8Array(width*height*4);
 for(const s of meta.structures){
  let k=mapa[modo].findIndex(x=>x[1].includes(s.base));
  let base=s.layer==='bones'?[246,233,193]:s.layer==='muscles'?[140,157,154]:[181,195,189];
  if(k>=0&&(foco===-1||k===foco))base=tintas[k].slice(1).match(/../g).map(x=>parseInt(x,16));
  for(let y=0;y<rows;y++)for(let i=0;i<cellPixels;i++){
   let f=shadeMin+(1-shadeMin)*y/(rows-1),off=4*(width*y+s.cell*cellPixels+i);
   pixels.set([...base.map(c=>Math.round(c*f)),255],off)
  }
 }
 for(const patch of meta.patches){
  const skin=meta.structures.find(s=>s.id===patch.covering);
  if(!skin)continue;
  for(let y=0;y<rows;y++){
   let start=4*(width*y+skin.cell*cellPixels);
   pixels.copyWithin(4*(width*y+patch.cell*cellPixels),start,start+4*cellPixels)
  }
 }
 return pixels
}
