'use strict';
const $=id=>document.getElementById(id),app=$('app');
let key='fuerza.historia.v1';
const esc=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const today=()=>iso(new Date()),dateAt=(s,n)=>{let d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return iso(d)};
const diff=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/86400000);
const fmt=s=>new Date(s+'T12:00:00').toLocaleDateString(localStorage.getItem('fuerza.lang')==='en'?'en-US':'es-ES',{day:'numeric',month:'short',year:'numeric'});
const empty=()=>({version:1,profile:null,tests:[],sessions:[]});
let data=empty(),p=null,session=null,screen='',chosen=0,vistaMovil15='guia';
const last=()=>data.tests[data.tests.length-1],save=()=>{try{localStorage.setItem(key,JSON.stringify(data))}catch(e){alert('No se pudo guardar en el teléfono. Exporta una copia desde Historial.');throw e}};
const btn=(s,a,c='')=>'<button type="button" class="'+c+'" onclick="'+a+'">'+s+'</button>';
const input=(name,label,type,val,min,max,step=1)=>'<label>'+label+'<input required name="'+name+'" type="'+type+'" value="'+esc(val)+'" min="'+min+'" max="'+max+'" step="'+step+'"></label>';
const pick=(n,l,opts,v)=>'<label>'+l+'<select name="'+n+'" required>'+opts.map((a,i)=>'<option value="'+i+'" '+(i===Number(v)?'selected':'')+'>'+a+'</option>').join('')+'</select></label>';
const warning='<div class="warn">Si aparece dolor, mareo o falta de aire inusual, detente. Ante dolor de pecho o dificultad respiratoria intensa, solicita ayuda urgente.</div>';
const activities=['Caminar','Bicicleta','Elíptica'],levels=['Adaptación','Principiante','Intermedio','Avanzado','Alto rendimiento relativo'],goals=['Salud general','Fuerza','Resistencia','Hipertrofia'],gear=['Sin pesas','Mancuernas ligeras'],sex=['Prefiero no indicarlo','Mujer','Hombre','Otro'];
const catalog={
 85:['Sentadilla','Piernas','Separa los pies al ancho de los hombros. Lleva la cadera atrás, flexiona hasta una altura cómoda y sube con los talones apoyados. Empieza sin peso.'],
 53:['Flexión en pared','Pecho y tríceps','Usa una pared en vez del suelo de la ilustración. Apoya las manos a la altura del pecho, mantén el cuerpo alineado y acerca el pecho doblando los codos. Empuja con suavidad.'],
 109:['Puente de glúteos','Glúteos','Túmbate boca arriba con las rodillas flexionadas. Apoya ambos pies, eleva la pelvis sin arquear la espalda y baja despacio.'],
 99:['Elevación de talones','Gemelos','Haz la variante sin máquina. Apóyate en una pared, eleva ambos talones y baja lentamente sobre suelo plano.'],
 72:['Remo con apoyo','Espalda','Apoya una mano en un banco firme, conserva la espalda neutra y lleva una mancuerna ligera hacia la cadera. Cambia de lado a mitad de las repeticiones.'],
 10:['Curl martillo','Brazos','Sujeta dos mancuernas ligeras con las palmas enfrentadas. Flexiona los codos sin balancear el tronco y baja despacio.'],
 34:['Elevación lateral','Hombros','Con muy poco peso y los codos algo flexionados, abre los brazos sin superar los hombros. Baja con control.'],
 105:['Zancada con apoyo','Piernas','Sin peso, apóyate en una superficie estable. Da un paso corto hacia atrás, flexiona un poco y vuelve. Alterna los lados.'],
 116:['Flexión abdominal corta','Abdomen','Boca arriba, rodillas dobladas y pies apoyados. Al exhalar eleva ligeramente los hombros sin tirar del cuello. Baja de forma controlada.'],
 0:['Retracción escapular','Espalda','De pie, con los codos doblados a los lados, acerca suavemente los omóplatos sin elevar los hombros. Mantén dos segundos y suelta.']
};

const modelos={208:'C001',209:'C007',210:'C006',0:'C010',53:'C008',105:'C016',201:'C013',202:'C014',203:'C009',204:'C011',205:'C005',206:'C002',207:'C004'};
Object.assign(catalog,{
208:['Curl con autorresistencia','Brazos','Flexiona un codo mientras la otra mano ofrece una resistencia suave. Alterna los lados.'],
209:['Presión entre palmas','Pecho','Junta las palmas frente al pecho. Presiona suavemente y suelta en cada repetición.'],
210:['Deslizamiento en pared','Hombros','Desliza los brazos por la pared dentro de un recorrido cómodo.'],

201:['Sentadilla sin carga','Piernas','Flexiona las rodillas hasta una profundidad cómoda y vuelve con control.'],
202:['Sentarse y levantarse','Piernas','Usa una silla estable contra la pared. Levántate y vuelve a sentarte sin dejarte caer.'],
203:['Flexiones con rodillas apoyadas','Pecho','Sobre una superficie cómoda, alinea hombros, cadera y rodillas. Baja solo hasta donde controles.'],
204:['Remo con mochila','Espalda','Cierra la mochila, usa poca carga y acerca el peso al cuerpo sin tirones.'],
205:['Elevaciones laterales con botellas','Hombros','Eleva dos botellas ligeras sin balancear el cuerpo y baja despacio.'],
206:['Curl con botellas','Brazos','Con los codos junto al tronco, flexiona y vuelve con control.'],
207:['Elevaciones en Y','Espalda','Boca abajo, eleva ligeramente los brazos en Y sin arquear el tronco.']
});
catalog[85][0]='Sentadilla con mancuernas';catalog[85][2]='Sujeta dos mancuernas ligeras a los lados. Flexiona las rodillas hasta donde controles y vuelve a subir.';
catalog[53][2]='Apoya las manos sobre una pared firme. Acerca el pecho y empuja sin perder la alineación.';
function escena(id,mini){
 const code=modelos[id]||'D'+String(id).padStart(3,'0');
 return visorHTML.replace('<script>', '<script>window.elegido="'+code+'";').replace('</style>',(mini?'header,.filtros,details,nav,aside,.controls{display:none!important}main{padding:0}article{display:block}figure{height:100vh;margin:0}':'')+'</style>').replace('</script></html>','</script><script src="idioma.js"></script></html>')
}
function photo(id){return vista15(id)}
function cover(){return ''}
const material3D=JSON.parse(visorHTML.split('const db=')[1].split(';\n')[0]);
const equipos=['Casa','Sin equipo','Objetos de casa','Gimnasio'];
function disponibles(){return Array.isArray(p.items)?p.items:p.gear?['mancuernas']:[]}
function configurar(a){
 const f=$('form'),sel=f.elements.entorno;
 function mostrar(items){$('material').innerHTML=Object.entries(material3D.material).map(([k,v])=>'<label><input style="width:auto" type="checkbox" value="'+k+'" '+(items.includes(k)?'checked':'')+'> '+v+'</label>').join('')}
 mostrar(a.items||(a.start?(a.gear?['mancuernas']:[]):material3D.perfiles.Casa));
 sel.onchange=()=>mostrar(material3D.perfiles[equipos[+sel.value]])
}
function go(s){
 if(session && !confirm('¿Salir de la sesión sin registrar?'))return;
 session=null;if(typeof snapshot==="function")snapshot();screen=s;window.scrollTo(0,0);
 $('nav').innerHTML=(p?[['hoy','Hoy'],['evaluar','Evaluación'],['cardio','Cardio'],['test','Test semanal'],['historia','Historial'],['perfil','Perfil'],['usuarios','Cambiar usuario']]:[['usuarios','Usuarios'],['perfil','Nuevo usuario'],['historia','Importar historial']]).map(a=>btn(a[1],"go('"+a[0]+"')",a[0]===s?'on':'')).join('');
 ({evaluar:evaluar,usuarios:users,perfil:profile,hoy:home,cardio:cardio,test:weekly,historia:historyPage})[s]();if(s==='historia'&&p)balance15();
 if(typeof openAtlas==='function'&&estudio.open&&s!=='cardio')openAtlas();
}
function profile(){
 let a=p||{sex:0,level:0,goal:0,gear:0,capacity:0,activity:0};
 app.innerHTML='<div class="grid"><section><small>Tu entrenador personal</small><h1>Fuerza a<br>tu ritmo.</h1><p>Una semana a medida, con ejercicios guiados, descansos guiados y cardio independiente.</p>'+cover()+'</section><section class="card"><small>Ficha personal · Adultos</small><h2>'+(p?'Tu perfil':'Antes de empezar')+'</h2><p class="note">En Medidas corporales puedes personalizar el atlas. Las longitudes que falten se aproximan según tu estatura.</p><form id="form" class="form"><label class="wide">Nombre o alias<input required maxlength="45" name="name" value="'+esc(a.name||'')+'"></label>'+
 input('age','Edad · años','number',a.age||'',18,115)+input('weight','Peso · kg','number',a.weight||'',20,400,0.1)+input('height','Altura · cm','number',a.height||'',80,250)+campos15(a)+pick('sex','Sexo',sex,a.sex)+pick('experiencia','Experiencia declarada',levels,a.experiencia==null?(a.level?2:0):a.experiencia)+pick('goal','Objetivo',goals,a.goal)+pick('entorno','Equipo de partida',['Casa','Sin equipo','Objetos de casa','Gimnasio · Seleccionar todo'],a.entorno==null?(a.start?1:0):a.entorno)+'<details class="wide"><summary>Modificar equipo disponible</summary><div id="material"></div></details>'+pick('base','¿Controlas sentadillas y flexiones de rodillas sin molestias?',['Aún no o tengo dudas','Sí'],a.base||0)+pick('capacity','Paseo cómodo hoy',['Menos de 15 min','15–29 min','30 min o más'],a.capacity)+pick('activity','Cardio preferido',activities,a.activity)+
 '<label class="wide">Situación actual<select name="risk" required><option value="">Elige una opción</option><option value="0">Sin molestias ni restricciones conocidas</option><option value="1">Dolor, lesión, síntomas o restricciones médicas</option></select></label><div class="wide note">El peso y el sexo se guardan para tu seguimiento. La dosis depende de tu capacidad y recuperación. Si tienes una condición que limita el ejercicio, consulta antes de iniciar el plan.</div><button class="wide">'+(p?'Guardar perfil':'Crear mi semana →')+'</button></form></section></div>';
 configurar(a);vistaMedidas15($('form'));$('form').onsubmit=e=>{
 e.preventDefault();let x=values(e.target);if(!medidasValidas15(x))return alert(medidas15(x).error||"Revisa las medidas.");x.level=Number(x.experiencia>=2);x.name=x.name.trim();if(!x.name)return alert('Indica tu nombre o alias.');
 if(p&&x.name!==p.name&&!confirm('Cambiar el alias conservará el historial de esta misma persona. ¿Continuar?'))return;
 x.items=Array.from($('material').querySelectorAll('input:checked'),c=>c.value);x.gear=+x.items.includes('mancuernas');
 if(!p)createKey();else if(x.risk||p.risk||x.experiencia!==p.experiencia||x.level!==p.level||x.capacity!==p.capacity||x.goal!==p.goal){delete p.eval14;p.step=0;p.bonus={};p.extra14={};p.fase=0}
 p=data.profile=Object.assign({},p||{start:today(),step:0},x);
 if(!data.tests.length)data.tests.push({date:today(),weight:p.weight,step:0,pain:0,note:'Evaluación inicial'});
 save();go(p.risk||p.eval14?'hoy':'evaluar')};
}
function values(form){let x={};new FormData(form).forEach((v,k)=>x[k]=['name','note'].includes(k)?v:Number(v));return x}
const blocked=()=>p.risk||last().pain;
const due=()=>diff(today(),last().date)>=7;
function gate(){if(!blocked()&&bloqueo14())return bloqueo14();return blocked()?'<div class="card"><h2>Entrenamiento en pausa</h2><p>Has indicado molestias o restricciones. Consulta a un profesional antes de volver. Actualiza el perfil y la revisión cuando sea adecuado retomar.</p>'+btn('Revisar perfil',"go('perfil')")+' '+btn('Revisar evolución',"go('test')",'light')+'</div>':due()?'<div class="card"><h2>Toca revisar tu semana</h2><p>Cuéntame cómo has estado antes de preparar el siguiente entrenamiento.</p>'+btn('Hacer test semanal',"go('test')")+'</div>':''}
function weekDay(){return Math.max(0,diff(today(),p.start))%7}
// Adaptación funcional submáxima para adultos. No se asignan percentiles.
const opciones=['No realizado','Necesité parar o ayuda','Cómodo y estable','Dolor, mareo o falta de aire inusual'];
function evaluar(){
 if(p.risk||last().pain){app.innerHTML=gate();return}
 const anterior=p.eval14;
 app.innerHTML='<small>Punto de partida · '+esc(p.name)+'</small><h1>Evaluación funcional</h1>'+warning+
 '<form id="pruebas"><section class="card"><h2>1 · Antes de moverte</h2><p>No hagas pruebas si hay síntomas, restricciones, enfermedad sin valorar o riesgo de caída. No necesitas llegar al límite. Puedes dejar cualquier prueba sin hacer.</p>'+
 '<label>Situación actual<select required id="cribado" name="salud"><option value="">Selecciona</option><option value="1">Síntomas, lesión o restricciones pendientes</option><option value="2">Enfermedad cardiovascular, metabólica o renal sin orientación profesional para entrenar</option><option value="0">Sin impedimentos conocidos para este ejercicio o con orientación compatible</option></select></label></section>'+
 '<fieldset id="tareas" disabled class="card"><h2>2 · Comprueba movimientos cotidianos</h2><p>Usa calzado estable, un espacio despejado y descansa hasta recuperar el aliento entre tareas. Ante molestias detente y regístralas. Si dudas de tu equilibrio, omite la tarea y consulta.</p>'+
 (p.age>=60?'<p>Utiliza una silla firme contra la pared, con una persona cerca si precisas ayuda. Esta prueba breve no equivale al test clínico de 30 segundos.</p>':'')+
 pick('pierna','Piernas · Levántate y siéntate hasta tres veces sin impulso en una silla estable. Si no dispones de ella, omite la prueba.',opciones,0)+
 pick('empuje','Empuje · Hasta tres flexiones suaves contra una pared firme, sin arquear el tronco.',opciones,0)+
 pick('marcha','Marcha · Camina hasta dos minutos en llano a un ritmo que permita conversar.',opciones,0)+
 pick('suelo','¿Puedes bajar al suelo y volver a levantarte con seguridad según tu experiencia habitual? No lo pruebes si dudas.',['No o no lo sé','Sí'],0)+
 pick('correr','Preferencia aeróbica',['Mantener el cardio del perfil','Me interesa progresar hacia la carrera'],0)+
 pick('preparado','¿Caminas ya 30 minutos a paso vivo sin síntomas y toleras el impacto sin restricciones?',['No o no estoy seguro','Sí'],0)+'</fieldset>'+
 '<section class="card"><p>Las respuestas orientan tu plan. Las pruebas no son diagnósticas ni autorizan esfuerzos intensos. Repetirlas reinicia la progresión de series y carrera.</p><button>Guardar evaluación</button></section></form>'+
 (data.funcionales||[]).slice().reverse().map(v=>'<div class="card"><b>'+fmt(v.date)+'</b><p>'+esc(v.salud?'En pausa':['pierna','empuje','marcha'].map(k=>k+' · '+opciones[v[k]]).join(' / '))+'</p></div>').join('');
 $('cribado').onchange=()=>{$('tareas').disabled=$('cribado').value!=='0'};
 $('pruebas').onsubmit=e=>{
 e.preventDefault();let v=Object.assign({date:today(),pierna:0,empuje:0,marcha:0,suelo:0,correr:0,preparado:0},values(e.target));
 if([v.pierna,v.empuje,v.marcha].includes(3))v.salud=1;
 if(v.salud)p.risk=1;
 p.eval14=v;(data.funcionales||(data.funcionales=[])).push(v);p.extra14={};p.bonus={};p.fase=0;p.desde14=today();
 save();go('hoy')
 }
}
const grupos14={208:'Bíceps',209:'Pecho',210:'Hombros',0:'Espalda',10:'Bíceps',34:'Hombros',53:'Pecho',72:'Espalda',85:'Cuádriceps',99:'Gemelos',105:'Cuádriceps',109:'Glúteos',116:'Abdomen',201:'Cuádriceps',202:'Cuádriceps',203:'Pecho',204:'Espalda',205:'Hombros',206:'Bíceps',207:'Espalda'};
const secundario14={53:'Tríceps',203:'Tríceps',72:'Bíceps',204:'Bíceps',201:'Glúteos',202:'Glúteos',85:'Glúteos',109:'Isquiotibiales'};
const resultado=()=>p.eval14||{};
function plena(){let v=resultado();return v.pierna===2&&v.empuje===2&&v.marcha===2&&!v.salud}
function avanzado(){return plena()&&p.level&&p.capacity===2&&p.step>=0&&[1,3].includes(p.goal)}
function kind(i){return (avanzado()?[0,2,4]:[0,3]).includes(i)?'Fuerza':[2,6].includes(i)?'Descanso':'Cardio'}
function dose(){
 const cap=resultado().marcha===2?p.capacity:0;
 let len=[10,20,plena()?60:20][cap];
 if(p.step<0)len=len===60?50:10;
 return {len,reps:Math.max(4,(plena()?[6,8,9,10,10][p.experiencia==null?(p.level?3:1):p.experiencia]:6)+Math.min(0,p.step)*2),sets:2}
}
function ids(i){
 const v=resultado(),has=k=>disponibles().includes(k),list=[];
 if(v.pierna===2)list.push(avanzado()&&has('mancuernas')?85:has('silla')&&!p.level?202:201);
 if(v.empuje===2){
 if(has('pared')&&!(p.base&&v.suelo&&p.level))list.push(53);
 else if(p.base&&v.suelo)list.push(203);
 }
 if(v.pierna===2&&v.suelo)list.push(109);
 list.push(plena()&&has('banco')&&has('mancuernas')?72:plena()&&has('mochila')?204:0);
 if(plena()){
 if(has('mancuernas'))list.push(i===0?34:10);
 else if(has('botellas'))list.push(i===0?205:206);
 else if(v.suelo)list.push(116)
 }
 const agregar=id=>{if(!list.includes(id))list.push(id)};
 if(v.pierna===2&&has('pared'))agregar(99);
 if(v.empuje===2){
  if(has('mancuernas')){agregar(34);agregar(10)}
  else if(has('botellas')){agregar(205);agregar(206)}
  else agregar(208);
  if(has('pared'))agregar(210);
  if(!list.includes(53)&&!list.includes(203))agregar(209)
 }
 if(v.suelo&&plena()){agregar(116);agregar(207)}
 if(v.pierna===2&&p.level&&p.base&&has('pared'))agregar(105);
 if(v.empuje===2)agregar(209);
 if(v.pierna===2&&has('silla'))agregar(202);
 if(!list.includes(0))agregar(0);
 const seleccion=list.slice(0,8);
 if(i===3&&seleccion.length>2)seleccion.push(...seleccion.splice(0,2));
 return seleccion
}
function series14(id,i){
 if(id===0||p.step<0||!plena())return 1;
 if(!avanzado()||p.goal!==3)return avanzado()?3:2;
 const extra=(p.extra14||{})[grupos14[id]]||0;
 return 2+Number([0,2,4].indexOf(i)<extra)
}
function cuentas14(ids){
 let r={};for(const id of ids){
 const g=grupos14[id],b=secundario14[id];
 if(g&&id!==0)r[g]=(r[g]||0)+1;
 if(b)r['+'+b]=(r['+'+b]||0)+1
 }return r
}
function volumen14(){
 const programadas=[];
 for(let i=0;i<7;i++)if(kind(i)==='Fuerza')for(const id of ids(i))for(let j=0;j<series14(id,i);j++)programadas.push(id);
 const plan=cuentas14(programadas),hecho=cuentas14([].concat(...recent().map(s=>s.sets.map(r=>r.id))));
 return '<section class="card"><small>Series por grupo muscular</small><h2>Tu semana de fuerza</h2><p>Realizadas en los últimos 7 días / previstas en el ciclo actual. Las indirectas se muestran aparte.</p>'+
 Array.from(new Set(Object.values(grupos14).concat(['Tríceps','Isquiotibiales']))).map(g=>'<div class="item"><div class="row"><b>'+g+'</b><span>'+(hecho[g]||0)+' / '+(plan[g]||0)+'</span></div><progress max="'+Math.max(1,plan[g]||0,hecho[g]||0)+'" value="'+(hecho[g]||0)+'"></progress><small>Indirectas · '+(hecho['+'+g]||0)+' realizadas</small></div>').join('')+
 '<p class="note">Una serie se asigna a un grupo principal. La retracción sin carga es práctica de movimiento. Un cero indica que falta trabajo directo en esta selección. El material y la evaluación pueden limitar la cobertura.</p>'+
 (p.goal===3?'<p>Hipertrofia · Con experiencia y buena tolerancia, el plan puede pasar de 6 a 9 series semanales en los grupos trabajados tres días. La referencia de unas 10 series por músculo no es una cuota obligatoria.</p>':'')+'</section>'
}
function ajustarSeries(h,x,suben){
 const extra=p.extra14||(p.extra14={});
 if(x.pain||x.fatigue===2||x.effort===2||h.some(s=>s.pain||s.effort===2)){p.extra14={};return}
 if(!avanzado()||p.goal!==3||x.effort!==0||x.fatigue||x.capacity!==p.capacity)return;
 const dias=[0,2,4],ses=h.filter(s=>s.type==='Fuerza');
 if(new Set(ses.map(s=>s.date)).size!==3||ses.length!==3)return;
 for(const id of ids(0)){
 if(!id||!dias.every(i=>ids(i).includes(id)))continue;
 const g=grupos14[id],n=extra[g]||0;
 if(n>=3||!(p.bonus[id]>=2)||suben.includes(catalog[id][0]))continue;
 const filas=ses.map(s=>s.sets.filter(r=>r.id===id)),todas=[].concat(...filas);
 if(filas.some(f=>f.length<2)||todas.length!==6+n||!todas.every(r=>r.control&&r.target===12&&r.reps>=12&&r.kg===todas[0].kg&&(![85,72,204].includes(id)||r.kg>0)))continue;
 extra[g]=n+1;suben.push(g+' (+1 serie semanal)');break
 }
}
// Cada fila contiene segundos de trote, segundos de marcha y ciclos.
const etapas=[[0,120,5],[30,90,5],[60,90,5],[90,90,5],[120,60,5],[180,60,4],[300,60,3],[480,90,2],[600,60,2],[1200,0,1]];
function faseReal(){
 const v=resultado();
 if(!v.correr||!v.preparado||!plena()||p.capacity!==2||p.step<0)return 0;
 return p.fase||0
}
function ruta(i){
 const ayer=dateAt(today(),-1),hoy=i===weekDay();
 let f=faseReal();
 if(hoy&&recent(2).some(s=>s.ruta>0&&(s.date===ayer||s.date===today())))f=0;
 const [run,walk,n]=etapas[f],parts=[unit('Calentar',5,'Camina despacio, en llano.')];
 for(let j=1;j<=n;j++){
 if(run)parts.push(unit('Trote suave · '+j+'/'+n,run/60,'Ritmo conversacional. Pasa a caminar si lo necesitas.','trote'));
 if(walk)parts.push(unit('Marcha · '+j+'/'+n,walk/60,run?'Recupera el aliento caminando.':moderate,run?'suave':'moderado'))
 }
 parts.push(unit('Vuelta a la calma',5,'Reduce el paso gradualmente.'));
 parts.forEach(u=>u.ruta=f);return parts
}
function actualizarRuta(h,x){
 if(!resultado().correr)return '';
 const f=p.fase||0, sesiones=h.filter(s=>s.ruta===f);
 if(x.pain||x.fatigue===2||x.effort===2||h.some(s=>s.effort===2||s.pain)){p.fase=Math.max(0,f-1);return ' · Retrocede o mantén la marcha por recuperación.'}
 if(f===9||x.capacity!==2||p.capacity!==2||!plena()||!resultado().preparado||p.step<0||x.fatigue||x.effort===2||sesiones.length<2||!sesiones.every(s=>s.completa&&s.effort<2))return '';
 let fechas=sesiones.map(s=>s.date).sort();
 if(fechas.slice(1).some((d,i)=>diff(d,fechas[i])<2))return '';
 p.fase=f+1;return ' · Marcha y carrera avanzan una etapa.'
}
function pista(){
 if(!resultado().correr)return '';
 if(dose().len<20)return '<section class="card"><h2>Marcha breve</h2>El plan actual propone 10 minutos sin trote.</section>';
 const f=faseReal();
 return '<section class="card"><small>Marcha y carrera · Etapa '+f+'/9</small><h2>'+(!f?'Marcha de base':'Intervalos de trote')+'</h2><p>En los días de cardio del calendario. El reloj enlaza los intervalos automáticamente. Deja la pantalla visible. Pulsa Pausa para detener el reloj.</p>'+
 (p.capacity!==2||!plena()||!resultado().preparado?'<p>Solo marcha cómoda hasta confirmar una caminata rápida de 30 minutos, tolerancia al impacto y evaluación favorable. Repite la evaluación cuando cambie tu situación.</p>':'<p>Para avanzar necesitas dos sesiones completas en días separados, esfuerzo tolerable y buena recuperación semanal. Repite la etapa si lo necesitas.</p>')+
 etapas.map(([r,w,n],i)=>'<div class="item">'+(i===f?'● Actual · ':'')+i+' · '+(r?n+' × '+r+' s de trote'+(w?' + '+w+' s andando':''):'10 min de marcha')+'</div>').join('')+'<p>Se añaden 5 minutos de entrada y 5 de salida. Progresión experimental inspirada en el NHS, con ritmo propio.</p></section>'
}
function resumen14(){
 const v=resultado();
 return '<section class="card"><small>Evaluación funcional</small><h2>'+(!v.date?'Completa el punto de partida':fmt(v.date))+'</h2>'+
 (v.date?['pierna','empuje','marcha'].map(k=>'<p>'+k+' · '+opciones[v[k]]+'</p>').join(''):'')+
 btn('Evaluación funcional',"go('evaluar')",'light')+'</section>'+(!gate()?pista()+volumen14():'')
}
function bloqueo14(){
 const v=resultado();
 if(v.salud||!v.date||v.marcha!==2)return '<div class="card"><h2>Plan en espera</h2><p>Completa la evaluación. Si caminar resulta difícil o aparecen síntomas, consulta antes de iniciar sesiones sin supervisión.</p>'+btn('Revisar evaluación',"go('evaluar')")+'</div>';
 return ''
}
const unit=(title,min,text,type='suave',id=null,reps=0)=>({title,sec:Math.round(min*60),text,type,id,reps});
const moderate='Mantén un ritmo que te permita hablar en frases, pero no cantar. Reduce la intensidad si hace falta.';
function aero(minutes,activity,easy=false){
 if(minutes<3)return [unit(activity,minutes,'Ritmo suave.')];
 let edge=minutes>=20?5:minutes>=10?2:1;
 return [unit('Entrada suave',edge,activity+' a ritmo cómodo.'),unit(activity,minutes-2*edge,easy?'Ritmo fácil. Debes poder conversar sin esfuerzo.':moderate,easy?'suave':'moderado'),unit('Vuelta a la calma',edge,'Baja el ritmo poco a poco.')];
}
function plan(i){
 let k=kind(i),{reps}=dose();
 if(k==='Descanso')return [];
 
 if(k==='Cardio')return [];
 const list=ids(i),parts=[unit('Calentamiento',10,'Camina suavemente y moviliza hombros y caderas sin forzar.')];
 const series=list.reduce((n,id)=>n+series14(id,i),0);
 // Reparto al segundo para que los redondeos no cambien la duración.
 let j=0;
 for(const id of list){
  const n=series14(id,i);
  for(let r=1;r<=n;r++){
   parts.push(unit(catalog[id][0]+' · '+r+'/'+n,1,catalog[id][2],'fuerza',id,p.step<0?reps:Math.min(12,reps+((p.bonus||{})[id]||0))));
   const pausa=Math.round((j+1)*3600/series)-Math.round(j*3600/series)-60;
   parts.push(unit('Descanso',pausa/60,'Recupera el aliento. Prepara el siguiente movimiento o termina antes si lo necesitas.','pausa'));
   j++
  }
 }
 parts.push(unit('Vuelta a la calma',5,'Camina cada vez más despacio. Relaja brazos y hombros.'));
 return parts
}
const duration=parts=>parts.reduce((s,a)=>s+a.sec,0)/60;
const recent=(n=7)=>data.sessions.filter(x=>diff(today(),x.date)>=0&&diff(today(),x.date)<n);
const total=()=>recent().reduce((n,x)=>n+x.cardio,0);
const done=()=>recent(1).some(x=>x.type==='Fuerza');
function home(){
 let idx=weekDay();chosen=idx;
 app.innerHTML='<small>'+fmt(today())+' · Semana '+(1+Math.floor(diff(today(),p.start)/7))+'</small><h1>Hola, '+esc(p.name)+'.</h1>'+gate()+(p.age>=65?'<p class="note">Usa un apoyo estable para los ejercicios de pie. Si te preocupa el equilibrio, consulta antes de hacer zancadas.</p>':'')+'<div id="days" class="days"></div><div id="plan"></div>';
 if(gate()){app.insertAdjacentHTML("beforeend",resumen14());return}
 showDay(idx);app.insertAdjacentHTML("beforeend",resumen14())
}
function resumenHora15(parts){
 const trabajo=parts.filter(u=>u.type==='fuerza');
 return '<p>'+new Set(trabajo.map(u=>u.id)).size+' ejercicios · '+trabajo.length+' series</p><p>'+trabajo.length+' min de series y '+(60-trabajo.length)+' min de descansos programados. Con 10 min de calentamiento y 5 de vuelta a la calma, reserva 75 min en total.</p>'+(!plena()||p.step<0||p.capacity<2?'<p>Plan adaptado con menos trabajo. La hora es una reserva de tiempo. Puedes terminar antes y registrar los minutos reales.</p>':'')
}
function showDay(i){
 chosen=i;let idx=weekDay(),k=kind(i),parts=plan(i),day=dateAt(today(),i-idx);
 $('days').innerHTML=Array.from({length:7},(_,j)=>btn((idx===j?'Hoy':new Date(dateAt(today(),j-idx)+'T12:00:00').toLocaleDateString(localStorage.getItem('fuerza.lang')==='en'?'en-US':'es-ES',{weekday:'short',day:'numeric'}))+'<span>'+kind(j)+'</span>','showDay('+j+')',i===j?'sel':'')).join('');
 let finished=data.sessions.some(x=>x.date===day&&x.type===k);
 let details=k==='Cardio'?'<p>Elige la modalidad, el ritmo y los minutos en Cardio.</p>':parts.map((u,j)=>{
 if(u.type==='pausa'||u.type==='fuerza'&&parts[j-2]&&parts[j-2].id===u.id)return '';
 if(u.type==='fuerza'){
 let sets=parts.filter(x=>x.id===u.id).length,prior=previous(u.id);
 return '<details class="item"><summary>'+catalog[u.id][0]+' · '+sets+' × '+u.reps+' · '+parts[j+1].sec+' s de pausa</summary><p>'+u.text+'</p>'+(prior?'<p class="note">Última serie registrada · '+prior.reps+' repeticiones'+loadText(prior)+'</p>':'')+photo(u.id)+'</details>'}
 return '<div class="item"><b>'+u.title+' · '+u.sec/60+' min</b><p class="note">'+u.text+'</p></div>'
 }).join('');
 let view='<section><div class="card dark"><small>'+fmt(day)+' · '+goals[p.goal]+'</small><h2>'+(k==='Fuerza'?'Fuerza · 60 min':k==='Cardio'?'Cardio · Elige la duración':k)+'</h2>'+(k==='Fuerza'?resumenHora15(parts):'')+'<p>'+(k==='Fuerza'?'Un minuto por serie. Al acabar las repeticiones, descansa el tiempo restante. Respira con normalidad y elige una carga cómoda.':k==='Cardio'?'Calienta, mantén un ritmo sostenible y termina despacio.':'Hoy toca recuperar. No necesitas compensar los minutos de otros días.')+'</p>'+
 (finished?'<b>Sesión registrada ✓</b>':idx!==i?'Vista previa':(parts.length||k==='Cardio')&&!gate()?btn(k==='Cardio'?'Configurar cardio →':'Empezar sesión →','beginToday()'):'')+'</div>';
 if(k==='Fuerza')view+=perfilCarga15(i);
 if(k==='Fuerza'&&p.goal===3)view+='<div class="card"><small>Hipertrofia</small><h2>Progresión con control</h2><p>Elige una resistencia que permita terminar cada serie con técnica estable. Evita forzar hasta el fallo. Si te falta recuperación, prolonga la pausa antes de iniciar la serie siguiente.</p><p>Registra las repeticiones y la carga realmente utilizadas. El test semanal solo propondrá más repeticiones tras dos sesiones completas con objetivos cumplidos y buena recuperación.</p></div>';
 if(k==='Fuerza')view+='<div class="card"><small>Primera técnica · '+catalog[ids(i)[0]][1]+'</small>'+photo(ids(i)[0])+'</div>';
 else view+=progress();
 $('plan').innerHTML='<div class="grid">'+view+'</section><section class="card"><h2>Tu sesión</h2>'+(details||'Descanso libre.')+(parts.length?warning:'')+'</section></div>';
}
function previous(id){
 for(let i=data.sessions.length-1;i>=0;i--){
 let record=data.sessions[i].sets.slice().reverse().find(x=>x.id===id);
 if(record)return record
 }}
function loadText(r){return r.kg==null?'':' · '+r.kg+' kg externos'}
function volume(){
 let rows={};recent().forEach(x=>x.sets.forEach(r=>{
 let a=rows[r.id]||(rows[r.id]={sets:0,reps:0});a.sets++;a.reps+=r.reps
 }));
 return '<div class="card"><small>Últimos 7 días</small><h2>Volumen realizado</h2>'+
 (Object.keys(rows).map(id=>'<div class="item"><b>'+catalog[id][0]+'</b><br>'+rows[id].sets+' series · '+rows[id].reps+' repeticiones</div>').join('')||'Confirma las series durante el entrenamiento para verlas aquí.')+
 '<p class="note">Cada serie se cuenta una vez por ejercicio, aunque intervengan varios músculos.</p></div>'
}
function progress(){let m=total();return '<div class="card"><small>Cardio moderado · Últimos 7 días</small><div class="big">'+m+' min</div><progress max="150" value="'+Math.min(m,150)+'"></progress><p class="note">150 min semanales es una referencia general para adultos. Progresa poco a poco, sin intentar recuperar de golpe los minutos pendientes.</p></div>'}
function beginToday(){let k=kind(weekDay());if(k==='Cardio')return go('cardio');if(!recent(1).some(x=>x.type===k))start(plan(weekDay()),k)}

function cardio(){
 let max=dose().len,suggest=Math.min(max,p.goal===2?40:25,p.step<0?15:60),easy=!p.capacity||recent(1).length>0||p.step<0;
 app.innerHTML='<small>Sesión independiente</small><h1>Cardio</h1>'+gate()+'<div class="grid"><section class="card"><h2>Tu propuesta de hoy</h2><p>'+(easy?'Hoy puedes descansar o escoger un paseo corto y suave.':'Puedes hacer cardio en otro momento del día. Si ya entrenaste, respeta la recuperación.')+'</p><form class="form" id="aero">'+pick('activity','Modalidad',activities.concat(['Correr · marcha y carrera']),resultado().correr?activities.length:p.activity)+input('minutes','Minutos totales','number',easy?Math.min(max,10):suggest,1,1440)+pick('easy','Ritmo',['Moderado','Suave'],easy?1:0)+'<div class="wide note" id="preview"></div>'+(gate()?'':'<button type="submit" class="wide">Iniciar cardio →</button>')+'</form></section><section><div id="cardio15"></div>'+progress()+warning+'<p>En bicicleta o elíptica usa poca resistencia y un equipo que ya sepas manejar. El calentamiento y la vuelta a la calma se incluyen en el tiempo total.</p></section></div>';
 if(p.goal===3)$('aero').insertAdjacentHTML('beforebegin','<p class="note">Si la fuerza es tu prioridad, hazla primero o reserva el cardio para otro momento. Ajusta la duración a tu recuperación. </p>');
 conectarCardio()
}
function carreraHoy(){
 if(gate())return {msg:'Resuelve el aviso de arriba antes de iniciar el programa.'};
 if(!resultado().correr)return {msg:'Activa el programa para añadirlo también a tu calendario. Empezarás con marcha.',activar:true};
 if(recent(1).length)return {msg:'Ya has registrado actividad hoy. El programa de carrera queda en pausa hasta otro día.'};
 if(recent(2).some(s=>s.ruta>0))return {msg:'Ayer corriste. Hoy toca descansar de la carrera. Puedes elegir Caminar en Modalidad.'};
 if(p.step<0)return {msg:'Semana de recuperación. Elige Caminar a ritmo suave.'};
 if(dose().len<20)return {msg:'Tu plan actual permite paseos breves. Elige Caminar y revisa tu capacidad en el próximo test.'};
 const partes=ruta(weekDay()),fase=partes[0].ruta;
 let msg=fase?'Etapa '+fase+' de 9 · Trote y marcha':'Etapa 0 · Marcha de base';
 if(fase===9)msg='Etapa 9 · Carrera continua';
 const revisar=!plena()||!resultado().preparado||p.capacity!==2;
 msg+=' · '+duration(partes)+' min en la etapa completa. Si acortas la sesión no avanzas de etapa. Los minutos adicionales son de marcha.';
 if(revisar)msg+=' El trote requiere evaluación favorable, caminar 30 minutos a paso vivo y tolerar el impacto. Comprueba tu perfil y evaluación.';
 else if(!fase)msg+=' El primer trote llega después de dos sesiones completas en días separados y una revisión semanal favorable.';
 return {msg,partes,revisar}
}
function activarCarrera(){
 if(!carreraHoy().activar)return;
 p.eval14.correr=1;p.fase=0;save();cardio()
}
function ajustarRuta15(base,minutos){
 if(!base.length)return [];
 const meta=minutos*60,original=duration(base)*60;
 if(meta===original)return base;
 if(meta<original){
  const salida=[],fin=base[base.length-1];
  let saldo=meta-Math.min(fin.sec,Math.floor(meta/3));
  for(const tramo of base.slice(0,-1)){
   if(saldo<=0)break;
   const sec=Math.min(saldo,tramo.sec);
   salida.push({...tramo,sec,recortada:true});saldo-=sec
  }
  salida.push({...fin,sec:Math.min(fin.sec,Math.floor(meta/3))});
  return salida
 }
 return [...base.slice(0,-1),{...unit('Marcha adicional',(meta-original)/60,'Camina a ritmo cómodo.'),ruta:base[0].ruta},base[base.length-1]]
}
function conectarCardio(){
 const f=$('aero'),m=f.elements.activity,run=()=>Number(m.value)===activities.length;
 const enviar=f.querySelector('button[type="submit"]');
 function build(){
  const minutos=Number(f.elements.minutes.value);
  if(!Number.isInteger(minutos)||minutos<1||minutos>1440)return [];
  if(run())return ajustarRuta15(carreraHoy().partes||[],minutos);
  const v=values(f);return aero(v.minutes||10,activities[v.activity],v.easy||!p.capacity)
 }
 function mostrar(){
  const zona=$('cardio15'),codigo=run()?'A001':'A00'+(+m.value+1);
  if(zona.dataset.codigo!==codigo){if(estudio.open)openAtlas(codigo);zona.dataset.codigo=codigo;zona.innerHTML=(run()?'<p>Tramo de marcha</p>':'')+vista15(codigo)}
  const carrera=run(),info=carrera?carreraHoy():{};
  for(const c of [f.elements.easy]){
   c.disabled=carrera||(c===f.elements.easy&&!p.capacity);
   c.closest('label').style.display=carrera?'none':''
  }
  if(enviar){
   enviar.disabled=carrera&&!info.partes;
   enviar.style.display=enviar.disabled?'none':'';
   enviar.textContent=carrera?(info.partes&&info.partes[0].ruta?'Iniciar carrera →':'Iniciar marcha →'):'Iniciar cardio →'
  }
  const encabezado=carrera?'<strong>'+info.msg+'</strong><p>'+(info.activar?btn('Activar marcha y carrera','activarCarrera()'):info.revisar?btn('Revisar evaluación',"go(\'evaluar\')",'light'):info.partes?'El reloj cambia de intervalo automáticamente. Mantén la pantalla visible.':'')+'</p>':'';
  $('preview').innerHTML=encabezado+build().map(u=>'<b>'+(u.sec%60?u.sec+' s':u.sec/60+' min')+' · '+u.title+'</b><br>'+u.text).join('<br><br>')
 }
 f.oninput=mostrar;m.onchange=mostrar;mostrar();
 f.onsubmit=e=>{e.preventDefault();const partes=build();if(!partes.length){mostrar();return}start(partes,'Cardio')}
}
function start(parts,type){
 if(!parts.length||gate())return;
 session={parts,type,index:0,run:false,elapsed:0,spent:0,aerobic:0,sets:[],date:today()};
 display()
}
const nowPart=()=>session.parts[session.index];
function alternarVistaMovil15(){
 const root=app.querySelector('.entreno15'),button=app.querySelector('.cambiarVista15');
 if(!root||!button)return;
 vistaMovil15=vistaMovil15==='guia'?'modelo':'guia';
 root.dataset.vista=vistaMovil15;
 const en=document.documentElement.lang==='en';
 button.textContent=vistaMovil15==='guia'?(en?'View trainer':'Ver entrenador'):(en?'View workout':'Ver entrenamiento');
}
function abrirAcerca15(){
 if(session?.run)toggle();
 const dialogo=$('acerca');
 dialogo.showModal();
 dialogo.scrollTop=0
}
function display(){
 let s=session,u=nowPart();window.scrollTo(0,0);
 if(!u)return finish();
 if(estudio.open)estudio.close();
 let next=s.parts[s.index+1];
 const movimiento=u.type==='pausa'?next:u;
 const codigo=movimiento&&(movimiento.id!=null?movimiento.id:modalidad15(movimiento));
 const ejemplo=codigo==null?'':'<iframe class="modeloSesion" title="'+esc((u.type==='pausa'?'Después · ':'')+movimiento.title)+'" src="'+esc(urlAtlas15(codigo,false).replace('atlas.html#','atlas.html?sesion#'))+'"></iframe>';
 const guia='<section class="guia15"><div class="card dark">'+
  '<small>'+esc(s.type)+' · Paso '+(s.index+1)+' de '+s.parts.length+'</small><h2>'+esc(u.title)+'</h2>'+
  (u.reps?'<span class="pill">'+u.reps+' repeticiones en total</span>':'')+
  '<div id="relojTotal15"></div><div id="clock" class="time"></div><progress id="bar" max="'+u.sec+'"></progress>'+
  '<div class="row">'+btn('Iniciar','toggle()')+btn(u.reps?'Serie hecha':'Siguiente','advance()')+'</div>'+
  '<p>'+esc(u.text)+'</p></div>'+
  (movimiento?.reps?consejoCarga15(movimiento.id,movimiento.reps,s.parts.filter(v=>v.id===movimiento.id&&v.reps).length,true):'')+
  '<div class="acciones15">'+btn('Parar por dolor','stopPain()','light')+btn('Terminar y registrar','finish()','light')+(u.reps?btn('Omitir serie','advance(false)','light'):'')+'</div>'+
  '<div class="card"><small>'+(next?'Después · '+next.sec+' s':'Último paso')+'</small>'+
  (next?'<h3>'+esc(next.title)+'</h3>':'')+
  (u.type==='pausa'&&next?'<p>La vista muestra el siguiente movimiento.</p>'+(next.reps?'<b>'+next.reps+' repeticiones</b>':'')+'<p>'+esc(next.text)+'</p>':'')+
  (u.reps?'<p>La animación es orientativa. Controla la bajada y descansa si terminas antes.</p>':'')+
  '</div>'+btn('Acerca de','abrirAcerca15()','light acerca15')+warning+'</section>';
 const en=document.documentElement.lang==='en';
 const cambiar=vistaMovil15==='guia'?(en?'View trainer':'Ver entrenador'):(en?'View workout':'Ver entrenamiento');
 app.innerHTML='<div class="entreno15" data-vista="'+vistaMovil15+'">'+ejemplo+guia+btn(cambiar,'alternarVistaMovil15()','cambiarVista15')+'</div>';
 stageExtras(u,next);
 paint()
}
function paint(){
 snapshot();
 let s=session,u=nowPart(),remain=Math.ceil(u.sec-s.elapsed);
 $('clock').textContent=String(Math.floor(remain/60)).padStart(2,'0')+':'+String(remain%60).padStart(2,'0');
 $('bar').value=s.elapsed;
 const bloque=s.type==='Fuerza',resto=s.parts.slice(s.index).reduce((t,v,j)=>t+(!bloque||['fuerza','pausa'].includes(v.type)?v.sec-(j===0?s.elapsed:0):0),0);
 const segundos=Math.max(0,Math.ceil(resto));
 $('relojTotal15').textContent=(bloque?'Fuerza restante':'Cardio restante')+' · '+Math.floor(segundos/60)+':'+String(segundos%60).padStart(2,'0');
 let b=app.querySelector('.dark button');b.textContent=s.run?'Pausa':remain===0?'Tiempo cumplido':s.elapsed?'Continuar':'Iniciar';b.disabled=!remain;

}
function tick(auto=false){
 let s=session;if(!s||!s.run||(auto&&document.hidden))return;
 let u=nowPart(),t=Date.now(),dt=Math.max(0,Math.min((t-s.last)/1000,u.sec-s.elapsed));s.last=t;s.elapsed+=dt;s.spent+=dt;
 if(u.type==='moderado')s.aerobic+=dt;
 if(s.elapsed>=u.sec){s.run=false;if(nativeClock&&!document.hidden)FuerzaAndroid.completado();
 if(auto&&u.ruta!=null&&!document.hidden){if(!nativeClock&&navigator.vibrate)navigator.vibrate(150);s.index++;s.elapsed=0;display();if(session&&nowPart()&&!document.hidden){s.run=true;s.last=Date.now();paint()};return}if(!nativeClock&&navigator.vibrate)navigator.vibrate(150);$('clock').setAttribute('aria-live','polite')}
 paint()
}
setInterval(()=>tick(true),250);
function toggle(){tick();if(session.elapsed>=nowPart().sec)return;session.run=!session.run;session.last=Date.now();paint()}
function advance(completed=true){
 tick();let s=session,u=nowPart();s.run=false;snapshot();
 if(u.ruta!=null&&s.elapsed<u.sec)s.salto=true;
 if(completed&&u.reps){let r=prompt('Repeticiones realizadas',u.reps);if(r===null){paint();return}if(!/^\d{1,2}$/.test(r)){alert('Indica un número entero entre 0 y 99.');paint();return}
 if(+r){
 let entry={id:u.id,reps:+r,target:u.reps};
 if(conPeso15.includes(u.id)){
 let raw=prompt('Carga externa total utilizada en kg. Suma las dos mancuernas. Escribe 0 si no usaste peso o deja vacío para omitir.','');
 if(raw!==null&&raw.trim()){
 let kg=Number(raw.replace(',','.'));
 if(!Number.isFinite(kg)||kg<0||kg>500){alert('Carga no válida. Vuelve a confirmar la serie.');paint();return}
 entry.kg=kg
 }}
 entry.control=confirm('¿Terminaste con técnica estable y margen para al menos dos repeticiones más? Cancelar si tienes dudas.');s.sets.push(entry)
 }}
 s.index++;s.elapsed=0;display()
}
function stopPain(){
 tick();session.run=false;
 if(!confirm('¿Interrumpir por dolor y pausar el plan hasta revisar tu perfil?')){paint();return}
 p.risk=1;
 data.sessions.push({minutes:Math.floor(session.spent/60),cardio:Math.floor(session.aerobic/60),pain:1,effort:2,type:'Interrumpida',date:session.date,sets:session.sets,note:'Pausa por dolor'});
 save();session=null;go('hoy')
}
function finish(){
 tick();let s=session;s.run=false;snapshot();
 app.innerHTML='<section class="card"><small>'+s.type+' · Registro</small><h2>¿Cómo te ha ido?</h2><p>'+s.sets.length+' series confirmadas · '+Math.floor(s.spent/60)+' min '+Math.floor(s.spent%60)+' s cronometrados. Ajusta los tiempos si entrenaste fuera del reloj.</p><form class="form" id="log">'+
 input('minutes','Minutos realizados','number',Math.round(s.spent/60),1,duration(s.parts))+
 input('cardio','De ellos, cardio moderado (min)','number',Math.round(s.aerobic/60),0,duration(s.parts))+
 pick('effort','Esfuerzo percibido',['Fácil','Cómodo','Difícil'],1)+pick('pain','¿Has sentido dolor?',['No','Sí'],0)+
 '<label class="wide">Notas, pesos utilizados y sensaciones<textarea name="note" maxlength="600"></textarea></label><button class="wide">Guardar sesión</button></form><br>'+btn('Descartar registro',"go('hoy')",'light')+'</section>';
 $('log').onsubmit=e=>{e.preventDefault();let x=values(e.target);
 if(x.cardio>x.minutes)return alert('El cardio no puede superar los minutos realizados.');
 if(s.parts[0].ruta!=null){x.ruta=s.parts[0].ruta;x.completa=!s.parts[0].recortada&&!s.salto&&s.index>=s.parts.length&&x.minutes>=duration(s.parts)&&!x.pain&&confirm('¿Has completado todos los intervalos tal como estaban previstos, sin molestias?')}
 data.sessions.push(Object.assign(x,{date:s.date,type:s.type,sets:s.sets,plan:s.parts.map(u=>u.title)}));
 if(x.pain)p.risk=1;
 save();session=null;if(x.pain){go('hoy')}else{app.innerHTML=informeFinal(data.sessions[data.sessions.length-1]);window.scrollTo(0,0)}}
}
function resumenSemanal(registros){
 const fuerza=registros.filter(s=>s.type==='Fuerza');
 let hechas=0,previstas=0;
 for(const s of fuerza){
  if(!Array.isArray(s.plan))continue;
  const n=s.plan.filter(t=>typeof t==='string'&&/ · [0-9]+[/][0-9]+$/.test(t)).length;
  if(!n)continue;
  previstas+=n;
  hechas+=Math.min(n,s.sets.filter(r=>r.target&&r.reps>=r.target).length)
 }
 return {min:registros.reduce((a,s)=>a+s.cardio,0),dias:new Set(fuerza.filter(s=>s.sets.length).map(s=>s.date)).size,hechas,previstas}
}
function vistaSemanas(){
 const filas=data.tests.filter(t=>t.semana&&t.semana.v===1).slice(-12);
 if(!filas.length)return '<section class="card"><h2>Progreso semanal</h2>Al guardar tu próxima revisión aparecerá la primera medición. Los registros anteriores se conservan en Historial.</section>';
 function barras(titulo,valor,limite,etiqueta,nota){
  let max=Math.max(limite,...filas.map(t=>valor(t)||0));
  return '<section class="card"><h2>'+titulo+'</h2><p class="note">'+nota+'</p>'+filas.map(t=>{
   const n=valor(t);
   return '<div class="medida"><div class="row"><time>'+esc(t.date)+'</time><b>'+(Number.isFinite(n)?esc(etiqueta(t,n)):'Sin dato')+'</b></div>'+(Number.isFinite(n)?'<div class="pista"><span style="width:'+Math.min(100,Math.max(0,n*100/max))+'%"></span></div>':'')+'</div>'
  }).join('')+'</section>'
 }
 return '<details class="tendencia" open><summary>Progreso · '+filas.length+' revisiones</summary><p>Cada fecha resume los siete días que terminan ese día. Solo se representan registros guardados. Las ventanas pueden solaparse si repites una revisión por molestias.</p><div class="grid">'+
 barras('Días de fuerza',t=>t.semana.dias,7,(t,n)=>n+' de '+t.semana.meta+' previstos','Días con al menos una serie registrada. El objetivo corresponde al plan al revisar.')+
 barras('Series con objetivo cumplido',t=>t.semana.previstas?100*t.semana.hechas/t.semana.previstas:null,100,(t,n)=>t.semana.hechas+' de '+t.semana.previstas+' · '+Math.round(n)+' %','Repeticiones alcanzadas en sesiones guardadas. Se cuentan las series omitidas. Este porcentaje no mide ganancia de fuerza.')+
 barras('Cardio moderado',t=>t.semana.min,150,(t,n)=>n+' min','Referencia general de 150 min por semana. Avanza a tu ritmo.')+
 barras('Recuperación percibida',t=>[3,2,1][t.fatigue],3,t=>['Buena','Regular','Insuficiente'][t.fatigue],'Escala de tres categorías. Una barra más larga indica mejor recuperación declarada.')+
 '</div></details>'
}

function weekly(){
 let days=diff(today(),last().date),history=recent().filter(h=>!p.desde14||h.date>=p.desde14),count=history.filter(x=>x.type==='Fuerza').length;
 app.innerHTML='<small>Revisión cada 7 días</small><h1>Tu evolución</h1><div class="grid"><section class="card"><h2>Últimos siete días</h2><p>'+count+' sesiones de fuerza · '+total()+' minutos de cardio moderado.</p><p>Último peso registrado · '+last().weight+' kg</p><p>La revisión ajusta las repeticiones según la recuperación, el esfuerzo y las sesiones registradas. El peso por sí solo no aumenta las cargas.</p></section><section class="card">'+
 (days<7&&!last().pain?'<h2>Próxima revisión</h2><p>'+fmt(dateAt(last().date,7))+'</p>'+btn('Ver historial',"go('historia')"):'<form class="form" id="week">'+input('weight','Peso actual · kg','number',p.weight,20,400,0.1)+pick('capacity','Paseo cómodo',['Menos de 15 min','15–29 min','30 min o más'],p.capacity)+pick('effort','Esfuerzo semanal',['Fácil','Cómodo','Difícil'],1)+pick('fatigue','Recuperación',['Buena','Regular','Insuficiente'],1)+pick('pain','Dolor o restricciones',['No','Sí'],1)+'<label class="wide">Observaciones<textarea maxlength="600" name="note"></textarea></label><button class="wide">Adaptar mi plan</button></form>')+'</section></div>';
 app.insertAdjacentHTML('beforeend',vistaSemanas());
 if($('week'))$('week').onsubmit=e=>{e.preventDefault();let x=values(e.target);
 x.semana=Object.assign(resumenSemanal(history),{v:1,meta:[0,1,2,3,4,5,6].filter(i=>kind(i)==='Fuerza').length});
 let decrease=x.pain||x.fatigue===2||x.effort===2||history.some(h=>h.pain||h.effort===2);
 let completed=history.filter(h=>h.type==='Fuerza'&&h.sets.length>0&&h.sets.every(r=>r.target&&r.reps>=r.target)&&h.plan&&h.plan.filter(t=>/^.+ · [0-9]+[/][0-9]+$/.test(t)).length===h.sets.length).length;
 let up=!decrease&&completed>=2&&!x.fatigue&&!x.effort&&days>=7;
 let step=decrease?-1:(p.step<0&&!up?-1:0),bonus={},suben=[];
 if(!decrease&&p.step>=0)for(let id of new Set(ids(0).concat(ids(3),ids(4)))){
 let series=history.filter(h=>h.type==='Fuerza'&&(h.sets.some(r=>r.id===id)||(Array.isArray(h.plan)&&h.plan.some(t=>t.startsWith(catalog[id][0]+' · ')))));
 let rows=[].concat(...series.map(h=>h.sets.filter(r=>r.id===id)));
 let old=(p.bonus||{})[id]||0;
 let posible=plena()&&up&&series.every(h=>h.sets.some(r=>r.id===id))&&x.capacity===p.capacity&&new Set(series.map(h=>h.date)).size>=2&&series.every(h=>h.plan&&h.plan.filter(t=>t.startsWith(catalog[id][0]+' · ')).length===h.sets.filter(r=>r.id===id).length)&&rows.every(r=>r.control&&r.reps>=r.target&&r.kg===rows[0].kg&&r.target===(p.level?10:8)+old)&&(![85,72,10,34,204,205,206].includes(id)||rows[0].kg!=null);
 bonus[id]=Math.min(4,Math.max(0,old+(posible?1:rows.some(r=>r.reps<r.target)?-1:0)));
 if(posible&&old+dose().reps<12)suben.push(catalog[id][0])
 }
 p.bonus=bonus;
 let reason=x.pain?'Pausa por molestias':decrease?'Reducir la dosis y revisar recuperación':suben.length?'Una repetición más en '+suben.join(', '):'Sin aumentos por ejercicio';
 let cambios=[];if(up&&!suben.length||decrease)ajustarSeries(history,x,cambios);
 if(cambios.length)reason+=' · '+cambios.join(', ');
 reason+=actualizarRuta(history,x);
 const nueva=Math.min(p.capacity,x.capacity);
 if(x.capacity>p.capacity)reason+=' · Mejor paseo declarado. Revisa tu perfil antes de aumentar la duración.';
 data.tests.push(Object.assign(x,{date:today(),step,reason}));Object.assign(p,{weight:x.weight,capacity:nueva,step});save();alert(reason);go('hoy')}
}
function historyPage(){
 app.innerHTML='<small>Datos privados · Este teléfono</small><h1>Historial</h1><div class="card"><div class="row">'+(p?btn('Exportar mi historia','backup()'):'')+'<button type="button" class="light" onclick="FuerzaAndroid.importar()">Importar copia JSON</button></div><p class="note">Una copia incluye tus datos personales y de salud en texto sin cifrar. Guárdala en un lugar privado. Exporta antes de cambiar de equipo, de teléfono o de borrar los datos de la aplicación.</p></div>'+
 (p?'<div class="grid"><section class="card"><h2>Sesiones · '+data.sessions.length+'</h2>'+data.sessions.slice().reverse().map(x=>'<div class="item"><b>'+fmt(x.date)+' · '+esc(x.type)+' · '+x.minutes+' min</b><p>'+x.cardio+' min de cardio moderado · '+['Fácil','Cómodo','Difícil'][x.effort]+(x.pain?' · Dolor':'')+'</p>'+x.sets.map(r=>catalog[r.id][0]+' × '+r.reps+loadText(r)).join('<br>')+'<p>'+esc(x.note)+'</p></div>').join('')+(!data.sessions.length?'Aún no has guardado ninguna sesión.':'')+'</section><section>'+volume()+progress()+'<div class="card"><h2>Revisiones</h2>'+data.tests.slice().reverse().map(x=>'<div class="item"><b>'+fmt(x.date)+' · '+x.weight+' kg</b><p>'+esc(x.reason||'')+' '+esc(x.note)+'</p></div>').join('')+'</div></section></div>':'');
 }
function importarDatos(encoded){
 try{
 const raw=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
 const x=JSON.parse(new TextDecoder().decode(raw));validate(x);
 if(confirm('¿Añadir el perfil de '+x.profile.name+' con su historial?')){
  const k=prefix+Date.now()+'-'+Math.random().toString(36).slice(2);
  localStorage.setItem(k,JSON.stringify(x));key=k;data=x;p=data.profile;go('hoy');
 }
 }catch(e){alert('No se pudo importar el historial. Comprueba el formato de la copia y el espacio disponible.')}
}
function backup(){FuerzaAndroid.exportar(JSON.stringify(data))}
function validate(x){
 const valido=v=>v&&typeof v==='object'&&/^\d{4}-\d{2}-\d{2}$/.test(v.date)&&['marcha','pierna','empuje','salud','suelo','preparado','correr'].every(k=>Number.isInteger(v[k])&&v[k]>=0&&v[k]<=3);
 const q=x.profile;if((q.eval14&&!valido(q.eval14))||(x.funcionales&&(!Array.isArray(x.funcionales)||!x.funcionales.every(valido)))||(q.fase!=null&&(!Number.isInteger(q.fase)||q.fase<0||q.fase>9))||(q.extra14&&!Object.values(q.extra14).every(n=>Number.isInteger(n)&&n>=0&&n<=3)))throw Error('Evaluación no válida')

 const num=(v,n,m)=>Number.isInteger(v)&&v>=n&&v<=m;
 const date=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&dateAt(d,0)===d&&d<=today();
 const weight=w=>Number.isFinite(w)&&w>=20&&w<=400;
 let a=x.profile;
 if((a.bonus!=null&&(!a.bonus||typeof a.bonus!=="object"||!Object.values(a.bonus).every(v=>Number.isInteger(v)&&v>=0&&v<=4)))||x.version!==1||typeof a.name!=='string'||!date(a.start)||!num(a.age,18,115)||!num(a.height,80,250)||!weight(a.weight)||!medidasValidas15(a)||!num(a.step,-1,1)||!num(a.activity,0,2)||!num(a.goal,0,3)||!num(a.capacity,0,2)||!num(a.level,0,1)||(a.experiencia!=null&&!num(a.experiencia,0,4))||!num(a.sex,0,3)||!num(a.gear,0,1)||!num(a.risk,0,1)||
 !Array.isArray(x.tests)||!x.tests.length||!x.tests.every(t=>date(t.date)&&weight(t.weight)&&(!t.semana||(t.semana.v===1&&num(t.semana.meta,0,7)&&num(t.semana.dias,0,7)&&num(t.semana.min,0,10080)&&num(t.semana.previstas,0,100000)&&num(t.semana.hechas,0,t.semana.previstas)&&num(t.fatigue,0,2))))||
 !Array.isArray(x.sessions)||!x.sessions.every(s=>date(s.date)&&(!s.plan||(Array.isArray(s.plan)&&s.plan.every(t=>typeof t==="string")))&&num(s.minutes,0,1440)&&num(s.cardio,0,s.minutes)&&num(s.effort,0,2)&&Array.isArray(s.sets)&&s.sets.every(r=>num(r.id,0,210)&&catalog[r.id]&&num(r.reps,1,99)&&(r.kg==null||(Number.isFinite(r.kg)&&r.kg>=0&&r.kg<=500))&&(r.target==null||num(r.target,1,99)))))throw Error('Datos inválidos')
}

const prefix='fuerza.pc14.';
function createKey(){key=prefix+Date.now()+'-'+Math.random().toString(36).slice(2)}
let keys=[];
function users(){
 keys=Object.keys(localStorage).filter(k=>k.indexOf(prefix)===0);
 app.innerHTML='<div class="grid"><section><small>Fuerza · Entrenador personal</small><h1>¿Quién entrena hoy?</h1><p>Cada perfil conserva sus propias sesiones y revisiones en este dispositivo.</p>'+cover()+'</section><section class="card"><h2>Perfiles locales</h2>'+keys.map((k,i)=>{
 try{let x=JSON.parse(localStorage.getItem(k));return '<div class="row item"><div><b>'+esc(x.profile.name)+'</b><br>'+x.sessions.length+' sesiones · Desde '+fmt(x.profile.start)+'</div>'+btn('Entrar','enter('+i+')')+btn('Borrar perfil','borrarPerfil15('+i+')','borrarPerfil15')+'</div>'}catch(e){return '<p>Perfil ilegible</p>'}
 }).join('')+'<div class="row item">'+btn('Crear perfil','register()','light')+btn('Importar copia',"go('historia')",'light')+'</div><p class="note">Los perfiles no tienen contraseña. Usa una cuenta privada del PC si compartes el PC.</p></section></div>'
}
function borrarPerfil15(i){
 const k=keys[i];
 if(session||!k||!k.startsWith(prefix))return;
 try{
  const original=localStorage.getItem(k);
  if(!original){users();return}
  const x=JSON.parse(original);
  if(!confirm('¿Borrar el perfil «'+x.profile.name+'» creado el '+fmt(x.profile.start)+'?\n\nSe eliminarán de este navegador sus medidas, evaluaciones, revisiones y '+x.sessions.length+' sesiones, además de cualquier sesión pendiente. No se puede deshacer. Para conservar una copia, cancela y usa Historial → Exportar mi historia.'))return;
  if(localStorage.getItem(k)!==original){alert('El perfil ha cambiado. Revisa la lista antes de borrarlo.');users();return}
  let borrador;
  try{borrador=JSON.parse(localStorage.getItem(draftKey))}catch(e){}
  if(borrador?.key===k)localStorage.removeItem(draftKey);
  localStorage.removeItem(k);
  if(localStorage.getItem(k)!==null)throw Error();
 }catch(e){alert('No se pudo completar el borrado. Revisa los perfiles locales.');return}
 if(k===key){p=null;data=empty();key='';saved='';go('usuarios')}
 else users()
}
window.addEventListener('storage',e=>{
 if(p&&e.key===key&&e.newValue===null){
  session=null;p=null;data=empty();key='';saved='';go('usuarios')
 }
});
function enter(i){key=keys[i];data=JSON.parse(localStorage.getItem(key));p=data.profile;go('hoy')}
function register(){data=empty();p=null;go('perfil')}
window.addEventListener('beforeunload',e=>{if(session&&!nativeClock){e.preventDefault();e.returnValue=''}});
go(Object.keys(localStorage).some(k=>k.indexOf(prefix)===0)?'usuarios':'perfil');
