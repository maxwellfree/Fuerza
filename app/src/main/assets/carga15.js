'use strict';
// Criterios de producto conservadores. No son umbrales clínicos ni un modelo de lesión.
const conPeso15=[85,72,10,34,204,205,206];
function criterioCarga15(id,objetivo,cantidad){
 const aviso=(nivel,titulo,motivo)=>({nivel,titulo,motivo,kg:null});
 const comprobar=texto=>aviso('revisar','Sin referencia de peso',texto);
 const reducir=texto=>aviso('reducir','Reduce la exigencia',texto);
 const prueba=last(),hoy=today();
 const recientes=data.sessions.filter(h=>diff(hoy,h.date)>=0&&diff(hoy,h.date)<28)
  .sort((a,b)=>a.date.localeCompare(b.date)).reverse();
 if(p.risk||prueba?.pain||resultado().salud||recientes.some(h=>h.pain&&diff(hoy,h.date)<7))
  return aviso('parar','Pausa y revisa las molestias','Si hay dolor, detén el ejercicio. Consulta con un profesional antes de retomarlo si persiste o tienes restricciones.');
 if(!prueba||prueba.pain!==0||diff(hoy,prueba.date)>=7||!plena()||!resultado().date)return comprobar('Revisa la evaluación y el test semanal antes de elegir una carga.');
 if(p.step<0||prueba.fatigue>0||prueba.effort===2||recientes.some(h=>diff(hoy,h.date)<7&&h.effort===2))
  return reducir('Hay señales de fatiga o esfuerzo alto. Descansa o elige una variante más fácil. No aumentes el peso.');
 const actuales=(session?.sets||[]).filter(r=>r.id===id);
 const estable=r=>r.control===true&&r.target>0&&r.reps>=r.target;
 if(actuales.some(r=>!estable(r)))return reducir('En esta sesión faltó margen, técnica estable o alguna repetición. Descansa y retira carga. Si persiste, termina el ejercicio.');
 const nombre=catalog[id][0]+' · ';
 const historial=recientes.filter(h=>h.sets.some(r=>r.id===id)||h.plan?.some(t=>t.startsWith(nombre))).slice(0,3);
 const filas=historial.map(h=>h.sets.filter(r=>r.id===id));
 if(historial.some(h=>h.pain||h.effort===2)||filas.flat().some(r=>!estable(r)))
  return reducir('En el historial reciente hubo molestias, esfuerzo alto o series sin margen confirmado. Revisa la técnica antes de repetir la carga.');
 if(!conPeso15.includes(id))return aviso('revisar','Control del movimiento','Usa una variante cómoda, sin añadir peso. Para si pierdes el control o aparece dolor.');
 if(!objetivo||!cantidad||new Set(historial.map(h=>h.date)).size!==3||historial.some(h=>h.type!=='Fuerza'||h.pain!==0||![0,1].includes(h.effort)))
  return comprobar('Faltan tres sesiones comparables en días distintos. Practica primero el gesto sin carga añadida. Si necesitas peso, pide orientación sobre la técnica y la carga inicial.');
 const kg=filas[0][0]?.kg;
 if(!Number.isFinite(kg)||kg<=0||kg>500||historial.some((h,i)=>!h.plan||h.plan.filter(t=>t.startsWith(nombre)).length!==filas[i].length||filas[i].length!==cantidad)
  ||filas.flat().some(r=>r.kg!==kg||r.target!==objetivo)||actuales.some(r=>r.kg!==kg||r.target!==objetivo))
  return comprobar('Faltan registros o cambiaron los kilos, las series o las repeticiones. No aumentes el peso por tu cuenta.');
 return {nivel:'referencia',titulo:'Referencia previa · '+kg+' kg en total',kg,
  motivo:'Si hoy estás recuperado y sin molestias, prueba primero con menos. No superes la referencia. Reduce o termina si cambia la técnica o pierdes el margen de dos repeticiones.'}
}
function compararCarga15(input,kg){
 const salida=input.nextElementSibling;
 const valor=input.valueAsNumber;
 salida.textContent=input.value===''?'':!Number.isFinite(valor)||valor<0?'Introduce un peso válido.':
  valor>kg?'Supera la referencia. No aumentes la carga.':'No supera la referencia. Esto no garantiza que sea adecuada hoy.';
 salida.className=valor>kg?'exceso15':''
}
function consejoCarga15(id,reps,series,interactivo=false){
 const r=criterioCarga15(id,reps,series);
 const comparar=interactivo&&r.kg!==null?'<label>¿Qué peso total prevés usar? (kg)<input type="number" step="any" min="0" placeholder="Opcional" oninput="compararCarga15(this,'+r.kg+')"><output aria-live="polite"></output></label>':'';
 return '<div class="consejo15 '+r.nivel+'"><strong>'+esc(r.titulo)+'</strong><p>'+esc(r.motivo)+'</p>'+comparar+'</div>'
}
function perfilCarga15(i){
 const partes=plan(i).filter(u=>u.reps);
 return '<details class="card"><summary>Perfil de carga · '+new Set(partes.map(u=>u.id)).size+' ejercicios</summary><p>Estas señales orientan la decisión de hoy. No predicen lesiones. Registra el peso externo total, sumando ambas mancuernas cuando corresponda.</p>'+
 [...new Set(partes.map(u=>u.id))].map(id=>'<h3>'+esc(catalog[id][0])+'</h3>'+consejoCarga15(id,partes.find(u=>u.id===id).reps,partes.filter(u=>u.id===id).length)).join('')+
 '<p class="note">Criterio experimental de Fuerza. Se comparan las tres últimas sesiones del ejercicio en 28 días, en días distintos, con las mismas series, objetivo y kilos, sin dolor ni esfuerzo alto y con técnica y margen confirmados. La referencia nunca se incrementa automáticamente. Los kilos del simulador son independientes.</p><a target="_self" rel="noopener" href="https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/weight-training/art-20045842">Técnica y precauciones · Mayo Clinic</a></details>'
}
