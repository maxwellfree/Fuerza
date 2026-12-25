// Fracciones orientativas de estatura. Agarre y apoyo son aproximaciones funcionales.
const segmentos15=[
 ['brazoCm','Hombro a codo',.186,15,60],
 ['antebrazoCm','Codo a muñeca',.146,10,50],
 ['agarreCm','Muñeca al centro del agarre',.04,1,20],
 ['musloCm','Cadera a rodilla',.245,15,80],
 ['piernaCm','Rodilla a tobillo',.246,15,80],
 ['apoyoCm','Tobillo al apoyo del antepié',.09,4,35],
 ['troncoCm','Cadera a hombro',.288,20,95],
 ['totalCm','Cadera a tobillo con la pierna recta',.491,30,160]
];
function medidas15(a={}){
 const altura=a.height>=80&&a.height<=250?+a.height:175;
 const origen={},m={altura,origen};
 const red=x=>Math.round(x*10)/10;
 for(const [k,,r,min,max] of segmentos15){
  const manual=Number.isFinite(a[k])&&a[k]>=min&&a[k]<=max;
  m[k]=manual?a[k]:red(altura*r);
  origen[k]=manual?'medida':'estimada';
 }
 const u='musloCm',v='piernaCm';
 if(origen.totalCm==='medida'){
  if(!a[u]&&!a[v]){
   m[u]=red(m.totalCm*.245/.491);m[v]=red(m.totalCm-m[u]);
   origen[u]=origen[v]='estimada del total';
  }else if(!a[u]||!a[v]){
   const k=a[u]?v:u;
   m[k]=red(m.totalCm-m[a[u]?u:v]);origen[k]='por diferencia';
   if(m[k]<15||m[k]>80)m.error='Revisa la longitud total y el tramo de pierna indicado.';
  }else if(Math.abs(m.totalCm-m[u]-m[v])>.11)m.error='La longitud total debe coincidir con muslo más rodilla a tobillo. Puedes dejar el total vacío.';
 }
 m.totalCm=red(m[u]+m[v]);
 if(!a.totalCm)origen.totalCm='suma';
 return m
}
function medidasValidas15(a){
 return segmentos15.every(([k,,r,min,max])=>a[k]==null||a[k]===0||Number.isFinite(a[k])&&a[k]>=min&&a[k]<=max)&&!medidas15(a).error
}
function resumen15(m){
 return segmentos15.map(([k,label])=>label+' · '+m[k].toFixed(1)+' cm ('+m.origen[k]+')').join('<br>')
}
function campos15(a){
 return '<details class="wide"><summary>Medidas corporales · opcionales (cm)</summary><p>Mide entre centros articulares. Deja en blanco lo que desconozcas. Para la pierna puedes indicar el total, los dos tramos o el total y un tramo.</p>'+segmentos15.map(([k,label,,min,max])=>input(k,label,'number',a[k]||'',min,max,.1).replace(' required','')).join('')+'<p class="note" id="estimadas15" aria-live="polite"></p></details>'
}
function vistaMedidas15(form){
 function actualizar(){
  const a=values(form),m=medidas15(a);
  $('estimadas15').innerHTML=!a.height?'Introduce la estatura para ver las estimaciones.':m.error||resumen15(m)
 }
 form.addEventListener('input',actualizar);actualizar()
}
