(()=>{
const $=id=>document.getElementById(id),db=catalogo.db.ejercicios,body=location.hash.includes('femenino')?'femenino':'masculino',key='atlas14-'+body;
let i=Math.max(0,db.findIndex(x=>location.hash.endsWith(x.id))),notes={},j=0,playing=true,speed=1;
try{notes=JSON.parse(localStorage.getItem(key))||{}}catch(e){}
$('cuerpo').value=body;
$('cuerpo').onchange=()=>{localStorage.setItem('cuerpo15',$('cuerpo').value);location.hash=$('cuerpo').value+'/'+db[i].id;location.reload()};
const error=e=>{$('estado').textContent=String(e);console.error(e)};
const script=document.createElement('script');
script.src=body+'.js';
script.onerror=()=>error('Falta el modelo '+body+'. Para instalar el femenino guarda human-muscle-rig-female-1.1.1.zip en Downloads y ejecuta python3 construir.py en Atlas132. Después recarga esta página.');
script.onload=()=>init(window.modeloActual).catch(error);
document.head.append(script);
async function init({meta,glb}){
 const renderer=new THREE.WebGLRenderer({canvas:$('cv'),antialias:true,alpha:true});
 const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.01,100),ctrl=new OrbitControls(cam,$('cv')),bones={},mover=preparar(meta);
 const rig=await new Promise((ok,fail)=>new GLTFLoader().parse(Uint8Array.from(atob(glb),c=>c.charCodeAt(0)).buffer,'',ok,fail));
 const {width,height}=meta.palette,pal=new THREE.DataTexture(null,width,height);
 pal.colorSpace=THREE.SRGBColorSpace;pal.magFilter=pal.minFilter=THREE.LinearFilter;
 rig.scene.traverse(o=>{if(o.isBone)bones[o.name]=o;if(o.isSkinnedMesh){o.frustumCulled=false;o.material=new THREE.MeshBasicMaterial({map:pal,side:THREE.DoubleSide})}});
 scene.add(rig.scene);
 const layers=[];rig.scene.traverse(o=>{if(o.isSkinnedMesh)layers.push(o)});
 let skeleton=false,rows=[];
 $('huesos').onclick=()=>{skeleton=!skeleton;for(const l of meta.layers)layers[l.index].visible=!skeleton||l.id==='bones';$('huesos').textContent=skeleton?'Ver músculos':'Ver esqueleto';draw()};
 $('esquina').onclick=()=>$('original').classList.toggle('izq');
 $('lateral').onclick=()=>{cam.position.set(-cam.position.distanceTo(ctrl.target),0,0).add(ctrl.target);ctrl.update()};
 function chart(){
 rows=Array.from({length:120},(_,n)=>{
 const p=captura(i,n/120).find(x=>x.side===$('lado').value);
 const flex=(a,b,c)=>b.clone().sub(a).angleTo(c.clone().sub(b))/rad;
 return [flex(p.sh,p.el,p.w),flex(p.hip,p.k,p.a)]});
 let html='';
 for(const a of [0,90,180]){const y=113-a*.55;html+='<text x="3" y="'+(y+4)+'" font-size="11" fill="#46625a">'+a+'°</text><path d="M35 '+y+'h318" stroke="#d3dfd8"/>'}
 for(const k of [0,1])html+='<polyline fill="none" stroke="'+['#13665b','#ae4a20'][k]+'" stroke-width="2.5" points="'+rows.map((r,n)=>(35+n*2.65)+','+(113-r[k]*.55)).join(' ')+'"/>';
 $('graf').innerHTML=html+'<path id="cursor" d="M0 7V119" stroke="#112f2b"/>';
 }
 $('lado').onchange=()=>{chart();draw()};
 function draw(){
 if(rows.length){
 $('cursor').setAttribute('transform','translate('+(35+j*2.65)+' 0)');
 $('codo').textContent=Math.round(rows[j][0])+'°';$('rodilla').textContent=Math.round(rows[j][1])+'°';
 $('fase').textContent=Math.round(j/119*100)+' %'}
 const p=mover(i,j/120);
 for(const n in p.rot)bones[n].quaternion.copy(p.rot[n]);
 bones.root.position.copy(p.offset);renderer.render(scene,cam);
 $('barra').value=j;
 if(!$('original').hidden)$('ref').contentWindow.pintarOriginal?.(i,j);
 }
 $('ref').onload=draw;$('ref').srcdoc=referenciaHTML;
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
 function count(){$('saldo').textContent=Object.values(notes).filter(x=>x.estado==='Aprobado visualmente').length+' / 132 aprobadas'}
 function show(){
 i=Number($('ficha').value);j=0;const x=db[i],q=catalogo.list[i];
 $('titulo').textContent=x.id+' · '+x.nombre;$('detalle').textContent=x.grupo+' · '+q[3]+' · '+q[7];
 $('estado').textContent=['D024','D026','C001','C004'].includes(x.id)?'⚠ Revisar salto angular del brazo a cámara lenta':'';
 mapa.atlas=etiquetas(meta,i);$('ms').replaceChildren();
 ['Todos',...mapa.atlas.map(g=>g[0])].forEach((s,n)=>{const b=document.createElement('button');b.textContent=s;if(n)b.style.borderBottom='4px solid '+tintas[n-1];b.onclick=()=>color(n-1);$('ms').append(b)});
 $('revision').value=notes[x.id]?.estado||'Pendiente';$('notas').value=notes[x.id]?.notas||'';$('guardado').textContent='';count();chart();color(-1);reset()
 }
 $('revision').onchange=$('notas').oninput=()=>{notes[db[i].id]={estado:$('revision').value,notas:$('notas').value};count();try{localStorage.setItem(key,JSON.stringify(notes));$('guardado').textContent='Guardado en este navegador'}catch(e){$('guardado').textContent='Exporta la revisión para conservarla'}};
 $('guardar').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({body,notes},null,2)],{type:'application/json'}));a.download=key+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
 for(const g of new Set(db.map(x=>x.grupo)))$('grupo').add(new Option(g,g));
 const f=$('ficha');
 function filter(){f.length=0;db.forEach((x,n)=>{const s=x.id+' · '+x.nombre;if((!$('grupo').value||$('grupo').value===x.grupo)&&s.toLowerCase().includes($('buscar').value.toLowerCase()))f.add(new Option(s,n))});
 if(!f.length){$('estado').textContent='Sin coincidencias. Se mantiene la ficha anterior.';return}
 f.value=i;if(f.selectedIndex<0)f.selectedIndex=0;show()}
 $('grupo').onchange=$('buscar').oninput=filter;f.onchange=show;
 for(const [id,n] of [['atras',-1],['sig',1]])$(id).onclick=()=>{if(f.length){f.selectedIndex=(f.selectedIndex+n+f.length)%f.length;show()}};
 function play(v){playing=v;$('play').textContent=v?'Pausa':'Reproducir'}
 $('play').onclick=()=>play(!playing);$('barra').oninput=()=>{play(false);j=+$('barra').value;draw()};
 $('lento').onclick=()=>{speed=speed===1?.25:1;$('lento').textContent='×'+speed};
 filter();let last=performance.now(),acc=0;
 function loop(t){if(playing){acc+=Math.min(100,t-last)*speed*.024;if(acc>=1){j=(j+Math.floor(acc))%120;acc%=1;draw()}}last=t;requestAnimationFrame(loop)}requestAnimationFrame(loop)
}
})();
