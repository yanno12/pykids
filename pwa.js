(()=>{
const button=document.getElementById('install-app'), dialog=document.getElementById('install-help'), lang=document.getElementById('lang');let promptEvent;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function update(){const fr=lang.value==='fr';button.textContent=fr?'Installer KivviStudio':'Install KivviStudio';document.getElementById('install-close').textContent=fr?'Fermer':'Close';button.hidden=standalone();}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;update()});window.addEventListener('appinstalled',()=>{promptEvent=null;button.hidden=true});lang.addEventListener('change',update);update();
button.onclick=async()=>{if(promptEvent){const p=promptEvent;promptEvent=null;try{await p.prompt();await p.userChoice;update();return}catch{}}const fr=lang.value==='fr';document.getElementById('install-text').textContent=fr?'iPhone/iPad : dans Safari, touche Partager, puis Sur l\u2019\u00e9cran d\u2019accueil. Android : dans Chrome, ouvre le menu \u22ee, puis Installer l\u2019application ou Ajouter \u00e0 l\u2019\u00e9cran d\u2019accueil.':'iPhone/iPad: in Safari, tap Share, then Add to Home Screen. Android: in Chrome, open the \u22ee menu, then Install app or Add to Home screen.';dialog.showModal()};document.getElementById('install-close').onclick=()=>dialog.close();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('PWA registration failed',e)));
})();
