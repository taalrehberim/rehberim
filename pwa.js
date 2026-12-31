(()=>{'use strict';
let pending=null; const root=()=>document.getElementById('taalInstallCard');
const mq=window.matchMedia('(display-mode: standalone)');
const standalone=()=>mq.matches||navigator.standalone===true;
function sync(){const el=root();if(el)el.hidden=standalone();}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pending=e;sync();});
window.addEventListener('appinstalled',()=>{pending=null;const el=root();if(el)el.hidden=true;});
if(mq.addEventListener)mq.addEventListener('change',sync);
function init(){
 const card=root(); if(!card)return;
 const btn=document.getElementById('taalInstallButton'),help=document.getElementById('taalInstallGuide'),status=document.getElementById('taalInstallStatus');
 function showHelp(){help.hidden=false;btn.setAttribute('aria-expanded','true');help.focus();}
 sync();
 btn.addEventListener('click',async()=>{
  if(standalone()){sync();return;}
  if(!pending){if(help.hidden)showHelp();else{help.hidden=true;btn.setAttribute('aria-expanded','false');}return;}
  const prompt=pending;pending=null;btn.disabled=true;
  try{await prompt.prompt();const result=await prompt.userChoice;
   if(result?.outcome==='accepted'){status.textContent='Kurulum tarayıcın tarafından başlatıldı.';help.hidden=true;btn.setAttribute('aria-expanded','false');}
   else{status.textContent='İstersen tarayıcı menüsünden daha sonra yükleyebilirsin.';showHelp();}
  }catch{showHelp();}finally{btn.disabled=false;sync();}
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
if('serviceWorker' in navigator && window.isSecureContext){navigator.serviceWorker.register('/rehberim/sw.js',{scope:'/rehberim/'}).catch(()=>{});}
})();
