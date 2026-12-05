// Bouton d'animations et effets pensés pour le tactile
(()=>{const b=document.getElementById('motion');
b.textContent=window.CALM?'▶ Activer les animations':'⏸ Couper les animations';b.classList.toggle('call',window.CALM);
b.onclick=()=>{const next=window.CALM?'on':'off';try{localStorage.setItem('operation:anim',next);location.reload()}catch(e){window.CALM=next==='off';document.documentElement.classList.toggle('calm',window.CALM);b.textContent=window.CALM?'▶ Activer les animations':'⏸ Couper les animations'}};
// indispensable pour que l'effet d'appui fonctionne sur iPhone
document.addEventListener('touchstart',()=>{},{passive:true});
if(window.CALM||!('IntersectionObserver'in window)||!Element.prototype.animate)return;
const bar=document.createElement('div');bar.className='readbar';bar.setAttribute('aria-hidden','true');document.body.append(bar);
const prog=()=>{const m=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?Math.min(1,scrollY/m):0)+')'};
addEventListener('scroll',prog,{passive:true});
// les éléments hors écran surgissent quand on fait défiler
const first=new WeakSet();let n=0;
const io=new IntersectionObserver(list=>list.forEach(e=>{const t=e.target;if(!first.has(t)){first.add(t);if(e.isIntersecting)io.unobserve(t);return}
 if(e.isIntersecting){io.unobserve(t);t.animate([{opacity:0,transform:'translateX('+(n++%2?'':'-')+'48px) scale(.94)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.2,.8,.2,1)'})}}),{rootMargin:'0px 0px -24px 0px'});
const watch=()=>{app.querySelectorAll(':scope>button,:scope>h3,:scope>.panel>*,:scope>.box,:scope>.sheet,:scope>details').forEach(x=>{if(!first.has(x))io.observe(x)});prog()};
new MutationObserver(watch).observe(app,{childList:true,subtree:true});watch();
// petite vibration sur les téléphones qui le permettent
app.addEventListener('click',()=>{try{navigator.vibrate?.(12)}catch(e){}})})();
