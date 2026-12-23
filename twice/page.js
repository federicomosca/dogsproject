{
 const $=(s,r=document)=>r.querySelector(s), all=s=>document.querySelectorAll(s);
 // Schermata grande al clic
 const zoom=$('#zoom'), big=$('img',zoom);
 all('.shot').forEach(b=>b.addEventListener('click',()=>{const i=$('img',b);big.src=i.src;big.alt=i.alt;zoom.showModal()}));
 zoom.addEventListener('click',e=>{if(e.target!==big)zoom.close()});
 // Tema scuro o chiaro: cambia la pagina e tutte le schermate
 const root=document.documentElement;
 const theme=light=>{
  if(light)root.dataset.theme='light';else delete root.dataset.theme;
  all('.shot img').forEach(i=>{const f=i.getAttribute('src').replace(/(-scuro)?\.webp$/,light?'.webp':'-scuro.webp');if(f!==i.getAttribute('src'))i.src=f});
  $('#chiaro').setAttribute('aria-pressed',light);$('#scuro').setAttribute('aria-pressed',!light);
 };
 const choose=light=>{theme(light);try{localStorage.setItem('tema',light?'chiaro':'scuro')}catch{}};
 $('#chiaro').addEventListener('click',()=>choose(true));
 $('#scuro').addEventListener('click',()=>choose(false));
 if(root.dataset.theme==='light')theme(true);
 // Il pulsante punta all'installer dell'ultima versione; se GitHub non risponde resta il link alla pagina delle versioni
 fetch('https://api.github.com/repos/federicomosca/twice/releases/latest').then(r=>r.ok?r.json():Promise.reject()).then(rel=>{
  const f=(rel.assets||[]).find(a=>/_x64-setup\.exe$/i.test(a.name));
  if(f)all('[data-download]').forEach(a=>{a.href=f.browser_download_url});
 }).catch(()=>{});
}
