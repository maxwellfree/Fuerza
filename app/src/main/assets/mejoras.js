const draftKey='fuerza.sesion15',nativeClock=typeof FuerzaAndroid.programar==='function';
let scheduled='',saved='';
function snapshot(){
 const s=session,u=s&&nowPart(),active=!!(s&&u&&s.run);
 const stamp=s&&u?[key,s.index,s.run,s.run?Math.round(s.last-s.elapsed*1000):s.elapsed].join('|'):'';
 if(stamp!==saved){
 try{if(stamp)localStorage.setItem(draftKey,JSON.stringify({key,s}));else localStorage.removeItem(draftKey);saved=stamp}
 catch(e){if($('clock'))$('clock').title='No se pudo guardar la sesión'}
 }
 if(nativeClock&&scheduled!==(active?stamp:'')){
 scheduled=active?stamp:'';
 FuerzaAndroid.activo(active);
 FuerzaAndroid.programar(active?Math.round(s.last+(u.sec-s.elapsed)*1000):0)
 }
}
function recover(){
 try{
 const d=JSON.parse(localStorage.getItem(draftKey)||'null');
 if(!d||!d.key.startsWith(prefix)||!localStorage.getItem(d.key)||!d.s.parts[d.s.index])return;
 if(!confirm('Hay una sesión pendiente. ¿Recuperarla? Cancelar descarta la sesión sin registrar.')){
 localStorage.removeItem(draftKey);if(nativeClock)FuerzaAndroid.programar(0);return}
 key=d.key;data=JSON.parse(localStorage.getItem(key));p=data.profile;go('hoy');session=d.s;
 if(session.run&&Date.now()-session.last>=1000*(nowPart().sec-session.elapsed))scheduled='';
 display();tick();snapshot()
 }catch(e){console.error(e)}
}
function urlAtlas15(id,mini){
 const code=id==null?'':typeof id==='string'&&id.startsWith('A00')?id:modelos[id]||'D'+String(id).padStart(3,'0');
 const medidas=p?[p.height,...segmentos15.map(([k])=>p[k]||0)].join(','):'';
 return 'atlas.html'+(mini?'?mini':'')+'#'+medidas+'/'+(localStorage.getItem('cuerpo15')||'masculino')+'/'+code
}
function openAtlas(id){
 const frame=estudio.querySelector('iframe');
 frame.removeAttribute('srcdoc');frame.src=urlAtlas15(id,false);
 if(!estudio.open)estudio.setAttribute('open','')
}
function vista15(id){
 return '<iframe class="vista15" loading="lazy" title="Movimiento y músculos" src="'+esc(urlAtlas15(id,true))+'"></iframe><a href="'+esc(urlAtlas15(id,false))+'" onclick="openAtlas('+JSON.stringify(id).replace(/"/g,'&quot;')+');return false">Ampliar vista</a>'
}
function modalidad15(u){
 if(u.title==='Calentamiento'||u.title.startsWith('Marcha')||u.title==='Caminar')return 'A001';
 const actividad=session.parts.find(x=>activities.includes(x.title));
 if(actividad&&session.type==='Cardio')return 'A00'+(activities.indexOf(actividad.title)+1);
 if(u.type==='trote')return 'A004';
 if(['Calentar','Vuelta a la calma'].includes(u.title))return 'A001';
 return null
}
function stageExtras(u,next){
 const box=app.querySelector('.guia15');
 if(nativeClock)box.insertAdjacentHTML('beforeend','<button class="light" onclick="FuerzaAndroid.permisos()">Configurar avisos del reloj</button><p id="aviso15"></p>');
 if(u.id!=null){const f=fisicaMovimiento(u.id);f.open=false;box.append(f)}
 if(u.type==='moderado'||session.type==='Cardio'){
 box.insertAdjacentHTML('beforeend','<details><summary>Durante el cardio</summary><p>Abre tu reproductor externo. El reloj sigue contando. El control de audio y la reproducción en segundo plano dependen de cada aplicación.</p>'+ (nativeClock?btn('Reproductor de audio','FuerzaAndroid.audio()','light'):'')+' <a target="_self" rel="noopener" href="https://www.rtve.es/play/radio/">Radio</a> · <a target="_self" rel="noopener" href="https://www.youtube.com/">YouTube</a></details>')
 }
}
function balance15(){
 const groups=new Map();
 for(const h of data.sessions.slice(-30))for(const r of h.sets||[]){
 if(!r.target||typeof r.control!=='boolean')continue;
 const name=grupos14[r.id]||'Otros',g=groups.get(name)||[0,0];
 g[1]++;if(r.control&&r.reps>=r.target&&!h.pain)g[0]++;groups.set(name,g)
 }
 const card=document.createElement('section');card.className='card';
 card.innerHTML='<small>Últimas 30 sesiones · Experimental</small><h2>Cumplimiento por grupo</h2><p>Series registradas con objetivo alcanzado, técnica estable, margen y sesión sin dolor. Las omitidas quedan fuera. La estimación bayesiana usa una distribución inicial Beta(1,1). No determina cargas ni evalúa la salud.</p>';
 if(!groups.size)card.append('Faltan series con objetivo y valoración de técnica.');
 for(const [name,[ok,n]] of groups){
 const a=ok+1,b=n-ok+1,v=a/(a+b),sd=Math.sqrt(v*(1-v)/(a+b+1));
 card.insertAdjacentHTML('beforeend','<div class="item"><b>'+esc(name)+'</b> · '+ok+' de '+n+'<progress max="1" value="'+v+'"></progress>Estimación '+Math.round(100*v)+' % · Desviación posterior '+(sd*100).toFixed(1)+' puntos</div>')
 }
 app.append(card)
}
function informeFinal(h){
 const grupos={};for(const r of h.sets||[]){const g=grupos14[r.id]||'Otros',a=grupos[g]||(grupos[g]={series:0,reps:0,carga:0,cargadas:0,ejercicios:new Set()});a.series++;a.reps+=r.reps;a.ejercicios.add(r.id);if(Number.isFinite(r.kg)){a.carga+=r.kg*r.reps;a.cargadas+=r.reps}}
 const expected=(h.plan||[]).filter(x=>/ · \d+\/\d+$/.test(x)).length,done=(h.sets||[]).length,sorted=Object.entries(grupos).sort((a,b)=>b[1].series-a[1].series);
 return '<section class="card informe"><small>Informe de sesión · '+fmt(h.date)+'</small><h1>Tu balance de hoy</h1><p>'+esc(h.type)+' · '+h.minutes+' min · '+h.cardio+' min de cardio moderado</p><div class="cifras"><div>Series completadas<b>'+done+' / '+expected+'</b></div><div>Esfuerzo declarado<b>'+['Fácil','Cómodo','Difícil'][h.effort]+'</b></div><div>Trabajo directo<b>'+sorted.reduce((n,x)=>n+x[1].series,0)+' series</b></div><div>Repeticiones<b>'+sorted.reduce((n,x)=>n+x[1].reps,0)+'</b></div></div>'+
 '<h2>Detalle por ejercicio y grupo muscular</h2>'+ (sorted.length?sorted.map(([name,a])=>'<article class="item"><h3>'+esc(name)+'</h3><p>'+a.ejercicios.size+' ejercicios · '+a.series+' series · '+a.reps+' repeticiones</p>'+Array.from(a.ejercicios).map(id=>'<p>'+esc(catalog[id][0])+' · '+h.sets.filter(r=>r.id===id).map(r=>r.reps+' rep'+(r.kg!=null?' · '+r.kg+' kg':'' )).join(' / ')+'</p>').join('')+(a.cargadas?'<small>Repeticiones con carga registrada: '+a.cargadas+' · suma kg × repeticiones: '+a.carga.toFixed(0)+'</small>':'')+'</article>').join(''):'<p>No se registraron series. La sesión queda guardada como cardio o actividad incompleta.</p>')+
 '<h2>Balance y próxima revisión</h2><p>'+(done<expected?'Quedaron '+(expected-done)+' series sin confirmar.':'Se confirmaron todas las series previstas.')+(h.pain?' Indicaste dolor. La aplicación pausará la progresión.':' No se usa este informe para diagnosticar ni asignar un nivel poblacional.')+'</p><p>'+esc(h.note||'Sin notas adicionales.')+'</p><p class="note">Las series cuentan el trabajo registrado; no estiman activación muscular. Registra el próximo test semanal para comparar tu evolución contigo mismo.</p>'+btn('Ver historial','go(\'historia\')')+' '+btn('Volver a Hoy','go(\'hoy\')','light')+'</section>'
}

