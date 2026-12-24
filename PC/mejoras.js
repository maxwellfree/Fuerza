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
function openAtlas(id){
 const frame=estudio.querySelector('iframe');
 const code=id==null?'':modelos[id]||'D'+String(id).padStart(3,'0');
 frame.removeAttribute('srcdoc');frame.src='atlas.html#'+(localStorage.getItem('cuerpo15')||'masculino')+'/'+code;
 estudio.showModal()
}
function stageExtras(u,next){
 const box=app.querySelector('section:last-of-type');
 if(u.type==='pausa'&&next&&next.reps){
 const before=previous(next.id);
 const preview=document.createElement('div');
 preview.innerHTML='<small>Siguiente serie</small><h2>'+esc(next.title)+'</h2><b>'+next.reps+' repeticiones</b><p>'+esc(next.text)+'</p>'+(before&&before.kg!=null?'<p>Última carga registrada · '+Number(before.kg)+' kg</p>':'')+photo(next.id);
 const f=document.createElement('iframe');f.title='Siguiente ejercicio';f.style.cssText='width:100%;height:230px;border:0;border-radius:14px';f.srcdoc=escena(next.id,true);preview.append(f);box.prepend(preview)
 }
 if(/calentamiento/i.test(u.title)){
 box.insertAdjacentHTML('afterbegin','<div class="marcha"><svg viewBox="0 0 220 145" width="100%" height="175" role="img" aria-label="Marcha suave alternando brazos y piernas"><path d="M25 137H195" stroke="#859b85"/><g stroke-linecap="round" fill="none" stroke-width="10" stroke="#185449"><circle cx="110" cy="21" r="11" fill="#185449"/><path d="M110 42V83"/><path class="paso" d="M110 80L116 109L110 132"/><path class="paso op" d="M110 42L110 67L126 79"/><g stroke="#86a62e"><path class="paso op" d="M110 80L116 109L110 132"/><path class="paso" d="M110 42L110 67L126 79"/></g></g></svg><p>Marcha suave · Alterna los brazos sin forzar.</p></div>')
 }
 if(nativeClock)box.insertAdjacentHTML('beforeend','<button class="light" onclick="FuerzaAndroid.permisos()">Configurar avisos del reloj</button><p id="aviso15"></p>');
 if(u.type==='moderado'||session.type==='Cardio'){
 box.insertAdjacentHTML('beforeend','<details><summary>Durante el cardio</summary><p>Abre tu reproductor externo. El reloj sigue contando. El control de audio y la reproducción en segundo plano dependen de cada aplicación.</p>'+ (nativeClock?btn('Reproductor de audio','FuerzaAndroid.audio()','light'):'')+' <a target="_blank" rel="noopener" href="https://www.rtve.es/play/radio/">Radio</a> · <a target="_blank" rel="noopener" href="https://www.youtube.com/">YouTube</a></details>')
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
