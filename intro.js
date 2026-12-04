(()=>{
const $=id=>document.getElementById(id),box=$('intro'),main=document.querySelector('main');
const TEXT='OPÉRATION ENTRETIEN',CHARS='ABCDEF0123456789#$%&@<>/*';
let timer,closed=false,p=0;
function close(){if(closed)return;closed=true;clearInterval(timer);box.remove();main.inert=false}
function done(){clearInterval(timer);$('code').textContent=TEXT;$('fill').style.width='100%';$('status').textContent='Accès autorisé, agent.';$('skip').textContent='Ouvrir le dossier';$('skip').focus()}
main.inert=true;$('skip').onclick=close;
if(matchMedia('(prefers-reduced-motion: reduce)').matches){done();return}
timer=setInterval(()=>{p+=2;const n=Math.floor(TEXT.length*p/100);
$('code').textContent=[...TEXT].map((c,i)=>i<n||c===' '?c:CHARS[Math.floor(Math.random()*CHARS.length)]).join('');
$('fill').style.width=p+'%';if(p%20===0)$('status').textContent='Déchiffrement : '+p+' %';
if(p>=100){done();setTimeout(close,1200)}},60);
})();
