const estudio=document.createElement('dialog');
estudio.id='estudio3d';
estudio.innerHTML='<button type="button">Volver al entrenador</button><iframe title="Ejercicios 3D"></iframe>';
document.body.appendChild(estudio);
estudio.querySelector('button').onclick=()=>estudio.close();
estudio.onclose=()=>{estudio.querySelector('iframe').removeAttribute('srcdoc')};
$('abrir3d').onclick=()=>ver3D();function ver3D(id){
 if(session&&session.run)toggle();
 estudio.showModal();
 estudio.querySelector('iframe').srcdoc=id==null?visorHTML:escena(id,false);
};
function volverFuerza(){
 if(estudio.open){estudio.close();return true}

 if($('acerca').open){$('acerca').close();return true}
 if(session){if(session.run)toggle();if(confirm('¿Abandonar esta sesión sin guardar?')){session=null;go('hoy')}return true}
 if(p&&screen!=='hoy'){go('hoy');return true}
 return false
}
let wasActive=false;
setInterval(()=>{let on=!!(session&&session.run);if(on!==wasActive){FuerzaAndroid.activo(on);wasActive=on}},500);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&session&&session.run)toggle()});
