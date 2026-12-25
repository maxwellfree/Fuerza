const FuerzaAndroid={
 activo(){},
 exportar(raw){
 const a=document.createElement('a');a.download='Fuerza-'+today()+'.json';
 a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 },
 importar(){
 const a=document.createElement('input');a.type='file';a.accept='.json';a.onchange=()=>{
 const f=a.files[0];if(!f||f.size>20e6)return alert('Selecciona una copia válida de menos de 20 MB.');
 const r=new FileReader();r.onload=()=>importarDatos(String(r.result).split(',')[1]);r.readAsDataURL(f)
 };a.click()
 }
}
