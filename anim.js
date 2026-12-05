// Animations d'interface : entrée des écrans, onde au toucher, compteurs
(()=>{if(window.CALM)return;
const line=document.createElement('div');line.className='scanline';line.setAttribute('aria-hidden','true');document.body.append(line);
let off;const enter=()=>{app.classList.remove('enter');void app.offsetWidth;app.classList.add('enter');clearTimeout(off);off=setTimeout(()=>app.classList.remove('enter'),1100)};
const _s=screen;screen=(...a)=>{const r=_s(...a);enter();return r};enter();
addEventListener('pointerdown',e=>{const r=document.createElement('i');r.className='ripple';r.setAttribute('aria-hidden','true');r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.append(r);setTimeout(()=>r.remove(),700)},{passive:true});
document.querySelectorAll('.counters b').forEach(b=>{let last=b.textContent;new MutationObserver(()=>{if(b.textContent===last)return;last=b.textContent;const s=b.parentElement;s.classList.remove('bump');void s.offsetWidth;s.classList.add('bump')}).observe(b,{childList:true,characterData:true,subtree:true})})})();
