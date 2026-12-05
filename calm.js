// Animations : on suit le réglage du téléphone, sauf si l'utilisateur choisit dans l'appli
(()=>{let c=null;try{c=localStorage.getItem('operation:anim')}catch(e){}
window.SYSTEM_CALM=matchMedia('(prefers-reduced-motion: reduce)').matches;
window.CALM=c?c==='off':window.SYSTEM_CALM;
document.documentElement.classList.toggle('calm',window.CALM)})();
