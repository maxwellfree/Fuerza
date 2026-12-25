(()=>{
const $=id=>document.getElementById(id),db=catalogo.db.ejercicios,body=location.hash.includes('femenino')?'femenino':'masculino',key='atlas14-'+body;
const sesion15=location.search.includes('sesion');
if(sesion15)document.documentElement.classList.add('serie15');
const compacto=location.search.includes('mini');
if(compacto)document.documentElement.classList.add('compacto');
const datos15=location.hash.slice(1).split('/')[0].split(',').map(Number);
const perfil15={height:datos15[0]};
segmentos15.forEach(([k],n)=>perfil15[k]=datos15[n+1]||0);
const personal15=medidas15(medidasValidas15(perfil15)?perfil15:{});
$('resumen15').innerHTML=resumen15(personal15);
$('base15').textContent='Medidas · '+personal15.altura+' cm'+(perfil15.height?' · perfil':' · referencia');
let i=Math.max(0,db.findIndex(x=>location.hash.endsWith(x.id))),j=0,playing=true,speed=1;
$('cuerpo').value=body;
$('cuerpo').onchange=()=>{localStorage.setItem('cuerpo15',$('cuerpo').value);location.hash=(perfil15.height?datos15.join(','):'')+'/'+$('cuerpo').value+'/'+db[i].id;location.reload()};
const error=e=>{$('estado').textContent=String(e);console.error(e)};
const script=document.createElement('script');
script.src=body+'.js';
script.onload=()=>{ $('estado').textContent='Modelo anatómico cargado; procesando la malla 3D…'; init(window.modeloActual).catch(error) };
script.onerror=()=>error('Falta el modelo '+body+'. Para instalar el femenino guarda human-muscle-rig-female-1.1.1.zip en Downloads y ejecuta python3 construir.py en Atlas132. Después recarga esta página.');
$('estado').textContent='Cargando modelo anatómico local…';
document.head.append(script);
async function init({meta,glb}){
 $('estado').textContent='Preparando el modelo 3D…';
 const renderer=new THREE.WebGLRenderer({canvas:$('cv'),antialias:true,alpha:true});
 const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.01,100),ctrl=new OrbitControls(cam,$('cv')),bones={},mover=preparar(meta);
 const rig=await new Promise((ok,fail)=>new GLTFLoader().parse(Uint8Array.from(atob(glb),c=>c.charCodeAt(0)).buffer,'',ok,fail));
 $('estado').textContent='Anatomía cargada; preparando los ejercicios…';
 const {width,height}=meta.palette,pal=new THREE.DataTexture(null,width,height);
 pal.colorSpace=THREE.SRGBColorSpace;pal.magFilter=pal.minFilter=THREE.LinearFilter;
 rig.scene.traverse(o=>{if(o.isBone)bones[o.name]=o;if(o.isSkinnedMesh){o.frustumCulled=false;o.material=new THREE.MeshBasicMaterial({map:pal,side:THREE.DoubleSide})}});
 scene.add(rig.scene);
 const aparato=aparato15(scene);
 const layers=[];rig.scene.traverse(o=>{if(o.isSkinnedMesh)layers.push(o)});
 let skeleton=false,rows=[];
 $('huesos').onclick=()=>{skeleton=!skeleton;for(const l of meta.layers)layers[l.index].visible=!skeleton||l.id==='bones';$('huesos').textContent=skeleton?'Ver músculos':'Ver esqueleto';draw()};
 $('esquina').onclick=()=>$('original').classList.toggle('izq');
 $('lateral').onclick=()=>{cam.position.set(-cam.position.distanceTo(ctrl.target),0,0).add(ctrl.target);ctrl.update()};
 let modelo,pares=[],paresArticulares=[],poses=[],ranges=[],moving=[false,false];
 const notas={
 brazo:['Codo–carga','Brazo y antebrazo con mano según Arm26 (1,86 y 1,53 kg). La carga sigue la dirección del antebrazo.'],
 mano:['Codo–carga','En la muñeca solo se considera la carga alineada con el antebrazo. El modelo no sigue el giro de la mano.'],
 pierna:['Rodilla–carga','Pierna libre de referencia con muslo de 7 kg, segmento inferior de 3,3 kg y pie de 1 kg en el tobillo.'],
 apoyo:['Cadera–carga','Por lado, 20 kg en el centro del tronco y 7 kg de muslo para la rodilla. La carga se sitúa hacia el hombro.'],
 tronco:['Caderas–carga','Tronco de 30 kg entre los centros de caderas y hombros. La gravedad no representa la resistencia al giro axial.'],
 rodilla:['','Carga vertical en la rodilla respecto al tobillo y al apoyo del antepié. Se omite la reacción del suelo.']
 };
 function configurar(){
 modelo=modeloCarga(catalogo.list[i][0],personal15);
 const [a,b,t,label,kg,cm]=modelo;
 $('peso').textContent=label;$('kg').value=kg;$('cm').value=cm;
 $('volver15').onclick=()=>{$('cm').value=cm;calcular();draw()};
 $('dist').hidden=!cm;$('longitud').textContent=notas[t][0];
 }
 function calcular(){
 const kg=+$('kg').value,cm=+$('cm').value;
 $('masa').textContent=kg+' kg';$('medida').textContent=cm+' cm';
 paresArticulares=poses.map(([p])=>momentosArticulares15(p,kg,modelo[2],cm/100));
 }
 $('kg').oninput=$('cm').oninput=()=>{calcular();draw()};
 function chart(){
 poses=[];
 rows=Array.from({length:120},(_,n)=>{
 const lados=captura(i,n/120),p=lados.find(x=>x.side===$('lado').value);poses.push([p,lados.find(x=>x!==p)]);
 const flex=(a,b,c)=>b.clone().sub(a).angleTo(c.clone().sub(b))/rad;
 const degrees=(a,b)=>a.angleTo(b)/rad,vertical=new THREE.Vector3(0,1,0);
 return [flex(p.sh,p.el,p.w),flex(p.hip,p.k,p.a),flex(p.sh,p.hip,p.k),degrees(p.el.clone().sub(p.sh),vertical),degrees(p.k.clone().sub(p.a),p.fu.clone().sub(p.a)),degrees(p.sh.clone().sub(p.hip),vertical)]});
 ranges=rows[0].map((_,k)=>{const v=rows.map(r=>r[k]);return [Math.min(...v),Math.max(...v)]});
 moving=ranges.map(r=>r[1]-r[0]>3);
 if(i<inicioCardio)calcular();else {pares=[];paresArticulares=[]}let html='';
 const labels=[['Codo','codo','#13665b'],['Rodilla','rodilla','#ae4a20'],['Cadera','cadera','#3879a8'],['Brazo respecto a vertical','brazoAng','#8158a6'],['Tobillo','tobillo','#b47a18'],['Tronco respecto a vertical','troncoAng','#54764a']];
 for(const a of [0,90,180]){const y=113-a*.55;html+='<text x="3" y="'+(y+4)+'" font-size="11" fill="#46625a">'+a+'°</text><path d="M35 '+y+'h318" stroke="#d3dfd8"/>'}
 for(let k=0;k<labels.length;k++)if(moving[k])html+='<polyline fill="none" stroke="'+labels[k][2]+'" stroke-width="2.5" points="'+rows.map((r,n)=>(35+n*2.65)+','+(113-r[k]*.55)).join(' ')+'"/>';
 $('angulos').innerHTML=labels.map((x,k)=>moving[k]?'<div style="color:'+x[2]+'">━ '+x[0]+'<b id="'+x[1]+'"></b><small>'+Math.round(ranges[k][0])+'–'+Math.round(ranges[k][1])+'° en el ciclo</small></div>':'').join('')||'<p>Sin cambio angular apreciable en las medidas mostradas.</p>';
 $('graf').innerHTML=html+'<path id="cursor" d="M0 7V119" stroke="#112f2b"/>';
 }
 $('lado').onchange=()=>{chart();draw()};
 function draw(){
 if(rows.length){
 if(paresArticulares.length){
   const current=paresArticulares[j],maxes=current.map((x,k)=>Math.max(...paresArticulares.map(row=>row[k][1])));
   const colores=['#647a9b','#ae4a20','#13665b','#b47a18','#3879a8','#8158a6','#54764a'];
   $('paresArticulares').innerHTML=current.map((x,k)=>'<div class="item" style="border-left:5px solid '+colores[k]+'"><span>'+x[0]+'</span><b>'+x[1].toFixed(1)+' N·m</b><small>Máximo del ciclo '+maxes[k].toFixed(1)+' N·m</small></div>').join('');
   let total=0;for(const row of paresArticulares)for(const item of row)total=Math.max(total,item[1]);
   const max=Math.max(1,Math.ceil(total)),svg=$('grafParesArt15');let grid='';
   for(const f of [0,.5,1]){const y=108-94*f;grid+='<text x="2" y="'+(y+4)+'" font-size="10" fill="#46625a">'+(max*f).toFixed(f?1:0)+'</text><path d="M37 '+y+'h315" stroke="#d3dfd8"/>'}
   for(let k=0;k<current.length;k++)grid+='<polyline fill="none" stroke="'+colores[k]+'" stroke-width="2.2" points="'+paresArticulares.map((row,n)=>(37+n*2.65)+','+(108-row[k][1]*94/max)).join(' ')+'"/>';
   svg.innerHTML=grid+'<path id="cursorParArt15" d="M0 6V111" stroke="#112f2b"/><g font-size="10" fill="#46625a"><text x="37" y="123">Inicio</text><text x="336" y="123">Fin</text></g>';
   $('cursorParArt15').setAttribute('transform','translate('+(j*2.65)+' 0)');
  }
 $('cursor').setAttribute('transform','translate('+(35+j*2.65)+' 0)');
 const ids=['codo','rodilla','cadera','brazoAng','tobillo','troncoAng'];for(let k=0;k<ids.length;k++)if(moving[k]){const node=$(ids[k]);if(node)node.textContent=Math.round(rows[j][k])+'°'}
 $('fase').textContent=Math.round(j/119*100)+' %'}
 if(i<inicioCardio&&window.parent!==window){
  const mod=modeloCarga(catalogo.list[i][0],personal15),torques=paresArticulares[j]||[];
  window.parent.postMessage({type:'fuerza-pose-pc16',id:catalogo.db.ejercicios[i].id,frame:j,total:120,
   elbow:rows[j]?.[0]??null,knee:rows[j]?.[1]??null,angles:rows[j],angleRanges:ranges,movingAngles:moving,
   proximal:mod[0],distal:mod[1],kind:mod[2],loadName:mod[3],loadKg:+$('kg').value,
   distanceCm:+$('cm').value,externalTorque:torques.length?Math.max(...torques.map(x=>x[1])):null,leverCm:null,
   jointTorques:torques,modelNotes:mod[2]},'*')
 }
 const p=mover(i,j/120);
 for(const n in p.rot)bones[n].quaternion.copy(p.rot[n]);
 bones.root.position.copy(p.offset);aparato(i,j/120,p.factor);renderer.render(scene,cam);
 $('barra').value=j;
 if(!$('original').hidden)$('ref').contentWindow.pintarOriginal?.(i,j);
 }
 $('ref').onload=draw;
 function reset(){
 const w=$('cv').clientWidth,h=$('cv').clientHeight;if(!w||!h)return;
 renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
 const box=new THREE.Box3(),scale=mover(i,0).factor;
 for(let t=0;t<1;t+=.125)for(const l of captura(i,t)){
 for(const n of ['hip','k','a','sh','el','w','hand'])box.expandByPoint(l[n]);
 box.expandByPoint(l.sh.clone().addScaledVector(l.up,.37))}
 ctrl.target.copy(box.getCenter(new THREE.Vector3())).multiplyScalar(scale);
 const d=(box.getSize(new THREE.Vector3()).length()*.5+.09)*scale/Math.sin(17.5*rad)*Math.max(1,1/cam.aspect),yaw=catalogo.list[i][10]*rad;
 cam.position.set(-Math.sin(yaw)*d,.08*d,Math.cos(yaw)*d).add(ctrl.target);ctrl.update();draw()
 }
 ctrl.addEventListener('change',()=>renderer.render(scene,cam));
 new ResizeObserver(reset).observe($('cv'));$('reset').onclick=reset;
 $('ver').onclick=()=>{const hide=$('original').hidden=!$('original').hidden;$('original').style.display=hide?'none':'';$('panel').classList.toggle('uno',hide);$('ver').textContent=hide?'Mostrar maniquí':'Ocultar maniquí';draw()};
 function color(k){pal.image.data=pintar(meta,'atlas',k);pal.needsUpdate=true;
 Array.from($('ms').children).forEach((b,n)=>b.classList.toggle('active',n===k+1));draw()}
 
 function show(){
 i=Number($('ficha').value);j=0;const x=db[i],q=catalogo.list[i];
 const cardio=i>=inicioCardio;
 $('estatica').hidden=cardio;
 $('original').hidden=cardio||compacto||$('ver').textContent==='Mostrar maniquí';
 $('ver').hidden=$('esquina').hidden=cardio;
 if(!cardio&&!compacto&&!$('ref').srcdoc)$('ref').srcdoc=referenciaHTML;
 const en=window.FuerzaIdioma15?.name(x.id);$('titulo').textContent=x.id+' · '+(en||x.nombre);$('detalle').textContent=(window.FuerzaIdioma15?.translate(x.grupo)||x.grupo)+' · '+(window.FuerzaIdioma15?.translate(q[3])||q[3])+' · '+(window.FuerzaIdioma15?.translate(q[7])||q[7]);
 $('estado').textContent=['D024','D026','C001','C004'].includes(x.id)?'⚠ Revisar salto angular del brazo a cámara lenta':'';
 mapa.atlas=etiquetas(meta,i);$('ms').replaceChildren();
 ['Todos',...mapa.atlas.map(g=>g[0])].forEach((s,n)=>{const b=document.createElement('button');b.textContent=s;if(n){const dot=document.createElement('em');dot.style.background=tintas[n-1];b.prepend(dot)}b.onclick=()=>color(n-1);$('ms').append(b)});
 if(!cardio)configurar();chart();color(-1);reset()
 }

 for(const g of new Set(db.map(x=>x.grupo)))$('grupo').add(new Option(window.FuerzaIdioma15?.translate(g)||g,g));
 const f=$('ficha');
 function filter(){f.length=0;db.forEach((x,n)=>{const nm=window.FuerzaIdioma15?.name(x.id)||x.nombre,s=x.id+' · '+nm;if((!$('grupo').value||$('grupo').value===x.grupo)&&s.toLowerCase().includes($('buscar').value.toLowerCase()))f.add(new Option(s,n))});
 if(!f.length){$('estado').textContent='Sin coincidencias. Se mantiene la ficha anterior.';return}
 f.value=i;if(f.selectedIndex<0)f.selectedIndex=0;show()}
 $('grupo').onchange=$('buscar').oninput=filter;f.onchange=show;
 for(const [id,n] of [['atras',-1],['sig',1]])$(id).onclick=()=>{if(f.length){f.selectedIndex=(f.selectedIndex+n+f.length)%f.length;show()}};
 function play(v){playing=v;$('play').textContent=v?'Pausa':'Reproducir'}
 $('play').onclick=()=>play(!playing);$('barra').oninput=()=>{play(false);j=+$('barra').value;draw()};
 $('lento').onclick=()=>{speed=speed===1?.25:1;$('lento').textContent='×'+speed};
 filter();let last=performance.now(),acc=0;
 function loop(t){if(playing){acc+=Math.min(100,t-last)*speed*(i>=inicioCardio?.088:.024);if(acc>=1){j=(j+Math.floor(acc))%120;acc%=1;draw()}}last=t;requestAnimationFrame(loop)}requestAnimationFrame(loop)
}
})();
