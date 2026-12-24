const estudio=document.createElement('dialog');
estudio.id='estudio3d';
estudio.innerHTML='<button type="button">Ver solo el entrenador</button><iframe title="Anatomía 3D"></iframe>';
document.body.appendChild(estudio);
estudio.querySelector('button').onclick=()=>estudio.close();
estudio.onclose=()=>{if(estudio.open)return;const f=estudio.querySelector('iframe');f.removeAttribute('src');f.removeAttribute('srcdoc')};
function volverFuerza(){


 if($('acerca').open){$('acerca').close();return true}
 if(estudio.open){estudio.close();return true}
 if(session){if(session.run)toggle();if(confirm('¿Abandonar esta sesión sin guardar?')){session=null;go('hoy')}return true}
 if(p&&screen!=='hoy'){go('hoy');return true}
 return false
}

setTimeout(()=>$('entrada15')?.remove(),1050);
document.addEventListener('visibilitychange',()=>{if(session&&session.run&&!document.hidden)tick()});
recover();

if(!session)openAtlas();
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&session?.run)FuerzaAndroid.activo(true)
});
