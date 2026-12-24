const estudio=document.createElement('dialog');
estudio.id='estudio3d';
estudio.innerHTML='<button type="button">Volver al entrenador</button><iframe title="Ejercicios 3D"></iframe>';
document.body.appendChild(estudio);
estudio.querySelector('button').onclick=()=>estudio.close();
estudio.onclose=()=>{const f=estudio.querySelector('iframe');f.removeAttribute('src');f.removeAttribute('srcdoc')};
$('abrir3d').onclick=()=>ver3D();function ver3D(id){
 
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

setTimeout(()=>$('entrada15')?.remove(),1050);
document.addEventListener('visibilitychange',()=>{if(session&&session.run&&!document.hidden)tick()});
recover();
