// Cada perfil identifica estructuras del rig, sin asignar porcentajes de activación.
tintas.push('#72baff','#fb92b6');
const perfiles=new Map();
function perfil(nums,...grupos){
 for(const n of nums)perfiles.set(n,grupos)
}
const [da,tr,se,trap]=mapa.press;
const [bi,br,bra]=mapa.curl;
const grupoMuscular=(nombre,ids)=>[nombre,ids.split(' ')];
const m=grupoMuscular,
 dl=m('Deltoides lateral','deltoid_lateral'),dp=m('Deltoides posterior','deltoid_posterior'),
 supra=m('Supraespinoso','supraspinatus'),rom=m('Romboides','rhomboids'),
 tm=m('Trapecio medio','trapezius_middle'),ts=m('Trapecio superior','trapezius_upper'),
 pec=m('Pectoral mayor','pectoralis_major_abdominal pectoralis_major_sternocostal pectoralis_major_clavicular'),
 dorsal=m('Dorsal ancho','latissimus_dorsi'),red=m('Redondo mayor','teres_major'),
 esp=m('Erectores espinales','erector_spinae'),gl=m('Glúteo mayor','gluteus_maximus'),
 gm=m('Glúteo medio','gluteus_medius'),ad=m('Aductor mayor','adductor_magnus'),
 bf=m('Bíceps femoral','biceps_femoris_long biceps_femoris_short'),
 st=m('Semitendinoso','semitendinosus'),sm=m('Semimembranoso','semimembranosus'),
 rf=m('Recto femoral','rectus_femoris'),va=m('Vastos','vastus_lateralis vastus_medialis vastus_intermedius'),
 ab=m('Recto abdominal','rectus_abdominis'),ob=m('Oblicuos','external_oblique internal_oblique'),
 il=m('Iliopsoas','iliacus psoas_major'),cu=m('Cuadrado lumbar','quadratus_lumborum'),
 ex=m('Extensores del carpo','extensor_carpi_radialis_longus extensor_carpi_radialis_brevis extensor_carpi_ulnaris'),
 ge=m('Gastrocnemio','gastrocnemius_lateral gastrocnemius_medial'),so=m('Sóleo','soleus');
perfil([8,9,11,12,13,14,15,201],bi,br,bra);
perfil([10,202],bra,br,bi);
perfil([16],bra,br,ex,bi);
perfil([17],ex,m('Extensor de los dedos','extensor_digitorum'));
perfil([18],m('Flexores del carpo','flexor_carpi_radialis flexor_carpi_ulnaris'),m('Palmar largo','palmaris_longus'));
perfil([19,20,21,22,23,24,25,26,27,203],tr,m('Ancóneo','anconeus'));
perfil([28,50,54],tr,pec,da);
perfil([30,32,33],da,dl,tr,se,trap);
perfil([31],...mapa.press);
perfil([34,38,39,45,205],dl,supra,trap,se);
perfil([36,41,46,212],dp,rom,tm,m('Infraespinoso','infraspinatus'));
perfil([37,40,42,43],da,se,trap);
perfil([44,80],dl,ts,bi);
perfil([48,51,52,55,57],pec,da,tr);
perfil([53,208,209],pec,tr,da,se);
perfil([56,58,59,60,207],pec,da);
perfil([61,62],pec,dorsal,red,tr);
perfil([64,66,67,68,69],dorsal,red,bi,br,rom);
perfil([70],dorsal,red,tr);
perfil([71,72,73,74,211],dorsal,rom,tm,dp,bi);
perfil([75,79,96],esp,gl,bf,st,sm);
perfil([76,78],gl,va,esp,ad,st);
perfil([81,82,83],ts,m('Elevador de la escápula','levator_scapulae'));
perfil([85,86,88,89,90,91,213,214],va,rf,gl,ad);
perfil([92],rf,va);
perfil([93,94,95],bf,st,sm,ge);
perfil([97,98],ad,m('Aductor largo','adductor_longus'),m('Aductor corto','adductor_brevis'),m('Grácil','gracilis'));
perfil([99,100,101],ge,so);
perfil([102,103],so,ge);
perfil([105,215,216],gl,va,rf,gm);
perfil([106,107,108,109,217,218],gl,st,sm,bf);
perfil([110,111,112,113],gm,m('Glúteo menor','gluteus_minimus'),m('Tensor de la fascia lata','tensor_fasciae_latae'));
perfil([116,122,123],ab,ob);
perfil([117,118,119,120,121],ab,ob,il);
perfil([124,125,126,221],il,rf,ab);
perfil([127,130],ob,m('Multífidos y otros profundos','deep_spinal_muscles'));
perfil([128,129],ob,cu,esp);
perfil([204],trap,dp,supra);
perfil([206],se,trap,da);
perfil([210],rom,tm);
perfil([219,220],ab,ob,m('Transverso abdominal','transversus_abdominis'),gl);
function etiquetas(meta,i){return perfiles.get(catalogo.list[i][0])}

// Momentos externos gravitatorios respecto a puntos, módulo de la suma vectorial.
// Y vertical. Masas de referencia de Arm26 para el brazo. Resto: supuestos ilustrativos.
function modeloCarga(n,m=medidas15()){
 const r=modeloBase15(n);
 r[5]=({brazo:m.antebrazoCm+m.agarreCm,mano:m.antebrazoCm+m.agarreCm,pierna:m.piernaCm,tronco:m.troncoCm*.5,apoyo:m.troncoCm*.6,rodilla:0})[r[2]];
 r[5]=Math.round(r[5]*10)/10;
 return r
}
function modeloBase15(n){
 if([99,100,101,102,103].includes(n))return ['Tobillo','Antepié','rodilla','Carga vertical por pierna',30,0];
 if([124,125,126,221].includes(n)||n>=92&&n<=98&&n!==96||[106,107,108,110,111,112,113,217,220].includes(n))
 return ['Cadera','Rodilla','pierna','Lastre por tobillo',0,40];
 if(n>=116&&n<=130||n===219)return ['Caderas','Hombros','tronco','Carga en el pecho',0,25];
 if(n>=75&&n<=79||n>=85&&n<=91||[96,105,109,213,214,215,216,218].includes(n))
 return ['Cadera','Rodilla','apoyo','Carga vertical por lado',0,30];
 return ['Hombro',n===17||n===18?'Muñeca':'Codo',n===17||n===18?'mano':'brazo','Peso por mano',[8,9,10,13,15,16,17,18,22,23,24,25,26,27,30,31,32,33,34,36,37,38,42,43,44,48,50,51,52,55,56,57,58,61,62,72,73,74,80,81,82].includes(n)?3:0,34]
}
function ajustar15(p,m){
 const mover=(base,u,v,cm)=>base.clone().addScaledVector(normal(v,u),cm/100);
 const hip=p.hip,k=mover(hip,hip,p.k,m.musloCm),a=mover(k,p.k,p.a,m.piernaCm);
 const sh=mover(hip,hip,p.sh,m.troncoCm),el=mover(sh,p.sh,p.el,m.brazoCm),w=mover(el,p.el,p.w,m.antebrazoCm);
 return {hip,k,a,sh,el,w,fd:p.fd}
}
function momentos(p,otro,tipo,kg,d,m=medidas15()){
 p=ajustar15(p,m);
 if(tipo==='tronco')otro=ajustar15(otro,m);
 const {sh,el,w,hip,k,a}=p,mid=(u,v,f=.5)=>u.clone().lerp(v,f);
 const desde=(u,v,l)=>u.clone().addScaledVector(normal(v,u),l);
 // La última masa de cada suma es la carga ajustable.
 const palancas=[];
 function suma(origen,...masas){
  const punto=masas[masas.length-1][0];
  palancas.push(100*Math.hypot(punto.x-origen.x,punto.z-origen.z));
  let x=0,z=0;
  for(const [p,m] of masas){x+=(p.x-origen.x)*m;z+=(p.z-origen.z)*m}
  return 9.8066*Math.hypot(x,z)
 }
 function resolver(){
 if(tipo==='rodilla')return [suma(a,[k,kg]),suma(a.clone().addScaledVector(p.fd.clone().normalize(),m.apoyoCm/100),[k,kg])];
 if(tipo==='pierna'){
  const inf=[[mid(k,a,.43),3.3],[a,1],[desde(k,a,d),kg]];
  return [suma(hip,[mid(hip,k,.43),7],...inf),suma(k,...inf)]
 }
 if(tipo==='tronco'){
  const h=mid(hip,otro.hip),s=mid(sh,otro.sh),pesos=[[mid(h,s),30],[desde(h,s,d),kg]];
  return [suma(h,...pesos),suma(s,...pesos)]
 }
 if(tipo==='apoyo'){
  const carga=[[mid(hip,sh),20],[desde(hip,sh,d),kg]];
  return [suma(hip,...carga),suma(k,[mid(hip,k,.43),7],...carga)]
 }
 const peso=[desde(el,w,d),kg],distal=[[desde(el,w,.181479*m.antebrazoCm/25.55),1.534315],peso];
 return [suma(sh,[desde(sh,el,.180496*m.brazoCm/32.55),1.864572],...distal),suma(tipo==='mano'?w:el,...(tipo==='mano'?[peso]:distal))]
}
 const pares=resolver();pares.palancas=palancas;return pares
}

// Momentos externos gravitatorios por articulación, con masas segmentarias orientativas.
// Se proyecta el momento sobre un eje local de flexión estimado por la pose.
function momentosArticulares15(p,kg,tipo,d){
 const g=new THREE.Vector3(0,-9.8066,0),zero=new THREE.Vector3(1,0,0);
 const mid=(a,b,t)=>a.clone().lerp(b,t == null ? 0.5 : t),unit=v=>v.clone().normalize();
 const axis=(a,b,c)=>{const v=b.clone().sub(a).cross(c.clone().sub(b));return v.lengthSq()<1e-8?zero.clone():v.normalize()};
 const sh=p.sh,el=p.el,w=p.w,hand=p.hand||p.w,hip=p.hip,k=p.k,a=p.a,fu=p.fu;
 const masses={upper:[mid(sh,el,.44),1.864572],fore:[mid(el,w,.43),1.534315],hand:[mid(w,hand,.5),.44],thigh:[mid(hip,k,.43),7],shank:[mid(k,a,.43),3.3],foot:[mid(a,fu,.5),1],trunk:[mid(hip,sh,.5),30]};
 const loadPoint=()=>{
  if(tipo==='pierna')return a.clone().add(unit(a.clone().sub(k)).multiplyScalar(d));
  if(tipo==='tronco'||tipo==='apoyo')return hip.clone().lerp(sh,.6).add(unit(sh.clone().sub(hip)).multiplyScalar(d));
  if(tipo==='rodilla')return k.clone();
  if(tipo==='mano')return w.clone();
  return hand.clone().add(unit(hand.clone().sub(w)).multiplyScalar(d));
 };
 const lp=loadPoint(),load=Math.max(0,kg||0);
 function torque(joint,ax,segments,withLoad){
  let t=0;
  for(const name of segments){const cm=masses[name][0],mass=masses[name][1],r=cm.clone().sub(joint),tau=r.cross(g.clone().multiplyScalar(mass));t+=tau.dot(ax)}
  if(withLoad){const tau=lp.clone().sub(joint).cross(g.clone().multiplyScalar(load));t+=tau.dot(ax)}
  return Math.abs(t)
 }
 const shoulderAxis=axis(hip,sh,el),elbowAxis=axis(sh,el,w),wristAxis=axis(el,w,hand),legAxis=axis(hip,k,a),footAxis=axis(k,a,fu),hipAxis=axis(sh,hip,k);
 return [
  ['Muñeca',torque(w,wristAxis,['hand'],tipo==='mano'||tipo==='brazo')],
  ['Codo',torque(el,elbowAxis,['fore','hand'],tipo==='mano'||tipo==='brazo')],
  ['Hombro',torque(sh,shoulderAxis,['upper','fore','hand'],tipo==='mano'||tipo==='brazo')],
  ['Tobillo',torque(a,footAxis,['foot'],tipo==='rodilla'||tipo==='pierna')],
  ['Rodilla',torque(k,legAxis,['shank','foot'],tipo==='rodilla'||tipo==='pierna')],
  ['Cadera',torque(hip,hipAxis,['thigh','shank','foot','trunk'],tipo==='pierna'||tipo==='apoyo'||tipo==='tronco')],
  ['Tronco · cadera',torque(hip,hipAxis,['trunk'],tipo==='tronco'||tipo==='apoyo')]
 ];
}
