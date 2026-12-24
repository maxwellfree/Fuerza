const rad=Math.PI/180;
const conv=a=>new THREE.Vector3(-a[0],a[2],a[1]);
const normal=(a,b)=>a.clone().sub(b).normalize();
const eje=(a,b)=>Q().setFromUnitVectors(a,b);
function base(y,z){
 const x=y.clone().cross(z).normalize();
 return Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,x.clone().cross(y).normalize())).normalize()
}
const categorias={b:['Bíceps','biceps'],t:['Tríceps','triceps'],w:['Antebrazos','forearm_flexors','forearm_extensors'],d:['Hombros','shoulders'],p:['Pectorales','chest'],l:['Espalda','lats','upper_back'],q:['Cuádriceps','quads'],g:['Glúteos','glutes'],a:['Abdominales','abs','obliques'],h:['Isquiotibiales','hamstrings'],i:['Aductores','adductors'],c:['Pantorrilla','calves']};
function etiquetas(meta,i){
 const n=catalogo.list[i][0];
 let codes=[...new Set(catalogo.list[i][11])];
 if(n===210||[44,80,81,82,83].includes(n))return [['Trapecio',meta.structures.filter(s=>s.base.startsWith('trapezius')).map(s=>s.base)]];
 return codes.map(c=>{
 const [label,...grupos]=categorias[c];
 const ids=new Set([].concat(...meta.groups.filter(g=>grupos.includes(g.id)).map(g=>g.structures)));
 return [label,meta.structures.filter(s=>ids.has(s.id)).map(s=>s.base)]
 })
}
function captura(i,t){
 const lados=[];
 catalogo.scene(i,t,()=>{},(hip,knee,ankle,sh,elbow,hand,wrist,s,up,front,fd,footup,H)=>{
 lados.push({hip:conv(hip),k:conv(knee),a:conv(ankle),sh:conv(sh),el:conv(elbow),w:conv(wrist||hand),hand:conv(hand),side:s===1?'_r':'_l',up:conv(up),front:conv(front),fd:conv(fd),fu:conv(footup),H:conv(H)})
 });
 return lados
}
function preparar(meta){
 const js={},pos={};
 for(const j of meta.joints){js[j.name]=j;pos[j.name]=V(j.position)}
 const centro=pos.thigh_l.clone().lerp(pos.thigh_r,.5);
 const escala=pos.thigh_r.distanceTo(pos.shin_r)+pos.shin_r.distanceTo(pos.foot_r);
 const factor=escala/.88;
 return function(i,t){
 const lados=captura(i,t),p=lados[0],rot={},world=base(p.up.normalize(),p.front.normalize());
 const inv=world.clone().invert();
 for(const j of meta.joints)rot[j.name]=Q();
 rot.root=world;
 for(const z of lados){
  const s=z.side;
  function cadena(n,m,e,A,B,C,isArm){
   const x=n+s,y=m+s;
   const source=normal(pos[y],pos[x]),next=normal(pos[e+s],pos[y]);
   const d=normal(B,A).applyQuaternion(inv),f=normal(C,B).applyQuaternion(inv);
   const bend=d.angleTo(f),axis=V(js[y].dof.flexion).normalize();
   let R=eje(source,d);
   if(bend>.01&&bend<3.13){
    const hinge=d.clone().cross(f).normalize(),side=axis.clone().applyQuaternion(R);
    side.addScaledVector(d,-side.dot(d)).normalize();
    const twist=Math.atan2(d.dot(side.clone().cross(hinge)),side.dot(hinge));
    R.premultiply(Q().setFromAxisAngle(d,twist*Math.min(1,bend/.42)))
   }
   const end=eje(next.clone().applyQuaternion(R),f).multiply(R);
   rot[x]=R;rot[y]=R.clone().invert().multiply(end);
   if(!isArm){
    const foot=base(z.fu.clone().normalize(),z.fd).premultiply(inv);
    rot['foot'+s]=end.clone().invert().multiply(foot)
   }else{
    if(z.w.distanceTo(z.hand)>.001){
     const u=normal(z.hand,z.w).applyQuaternion(inv);
     rot['hand'+s]=eje(next,u.applyQuaternion(end.clone().invert()))
    }
    const r=meta.drivers.shoulder_rhythm;
    const turn=Math.min(r.limit,Math.max(0,(source.angleTo(d)/rad-r.from)*r.share));
    const joint='scapula'+s;
    rot[joint]=Q().setFromAxisAngle(V(js[joint].dof.upward).normalize(),turn*rad);
    rot[x].premultiply(rot[joint].clone().invert())
   }
  }
  cadena('thigh','shin','foot',z.hip,z.k,z.a,false);
  cadena('upper_arm','forearm','hand',z.sh,z.el,z.w,true);
  for(const d of meta.drivers.follow){
   const b=V(d.point);if(s==='_l')b.x*=-1;
   const o=pos[d.joint+s],piv=pos[d.of+s];
   rot[d.joint+s]=eje(normal(b,o),normal(b.clone().sub(piv).applyQuaternion(rot[d.of+s]).add(piv),o))
  }
 }
 for(const j of meta.joints)if(j.ease)rot[j.name].slerp(rot[j.ease.of],j.ease.share);
 return {rot,offset:p.H.multiplyScalar(factor).sub(centro.clone().applyQuaternion(world)),factor}
 }
}
