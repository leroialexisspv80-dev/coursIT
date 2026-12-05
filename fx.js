// Illustrations animées (dessins originaux en SVG) et réactions aux actions
const svg=body=>'<svg viewBox="0 0 320 110" aria-hidden="true">'+body+'</svg>';
const server=(x,y)=>`<g transform="translate(${x} ${y})"><rect class="s" width="46" height="62" rx="4"/><path class="l" d="M6 14H40M6 30H40M6 46H40"/><circle class="led" cx="34" cy="8" r="3"/><circle class="led d2" cx="34" cy="24" r="3"/><circle class="led d3" cx="34" cy="40" r="3"/></g>`;
const pc=(x,y)=>`<g transform="translate(${x} ${y})"><rect class="s" width="52" height="36" rx="3"/><path class="l" d="M18 46H34M26 36V46M8 12H30M8 20H40"/></g>`;
const router=(x,y,t)=>`<g transform="translate(${x} ${y})"><circle class="s" r="17"/><text y="4">${t}</text></g>`;
const flow=(d,delay=0)=>`<path class="w" d="${d}"/><rect class="pk" width="8" height="8" x="-4" y="-4" style="offset-path:path('${d}');animation-delay:${delay}s"/>`;
const shield='<path class="s float" d="M160 18L190 30V55Q188 82 160 94Q132 82 130 55V30Z"/><path class="chk" d="M145 55L156 67L177 42"/>';
const SCENES={
ports:svg(flow('M20 55H110')+['22','53','80','443'].map((p,i)=>`<g class="door" style="animation-delay:${i*.4}s"><rect class="s" x="${115+i*50}" y="25" width="38" height="60" rx="3"/><text x="${134+i*50}" y="59">${p}</text></g>`).join('')),
incident:svg(pc(25,30)+flow('M77 50H130')+shield+flow('M190 50H245',.8)+server(248,22)),
phish:svg('<g class="float"><rect class="s" x="100" y="22" width="120" height="74" rx="4"/><path class="l" d="M100 24L160 66L220 24"/></g><g class="lens"><circle class="g" cx="70" cy="55" r="22"/><path class="g" d="M86 71L104 90"/></g>'),
config:svg(pc(14,28)+flow('M66 48H130')+'<rect class="s" x="130" y="34" width="70" height="28" rx="3"/><path class="l" d="M140 48H190"/>'+flow('M200 48H262',.7)+server(262,22)),
routing:svg(flow('M30 55L110 25L215 25L290 55')+flow('M30 55L110 88L215 88L290 55',1)+router(30,55,'A')+router(110,25,'R1')+router(215,25,'R2')+router(110,88,'R3')+router(215,88,'R4')+router(290,55,'B')),
rack:svg('<rect class="l" x="108" y="4" width="104" height="102"/>'+[0,1,2,3,4].map(i=>`<g class="slide" style="animation-delay:${(4-i)*.25}s"><rect class="s" x="112" y="${8+i*19}" width="96" height="16"/><circle class="led" cx="198" cy="${16+i*19}" r="3"/></g>`).join('')),
terminal:svg('<rect class="s" x="70" y="8" width="180" height="88" rx="6"/><path class="type" d="M84 28H180"/><path class="type d2" d="M84 46H220"/><path class="type d3" d="M84 64H150"/><rect class="cur" x="84" y="75" width="9" height="12"/>'),
sentinel:svg('<circle class="l" cx="160" cy="55" r="50"/><circle class="l" cx="160" cy="55" r="28"/><path class="sweep" d="M160 55L160 5A50 50 0 0 1 203 30Z"/>'+flow('M45 30L160 55')+flow('M280 82L160 55',.9)+pc(10,8)+server(264,42)),
firewall:svg(flow('M20 30H135')+flow('M20 80H135',.7)+flow('M185 55H262',1.2)+'<g class="door"><rect class="s" x="140" y="10" width="40" height="90"/><path class="l" d="M140 28H180M140 46H180M140 64H180M140 82H180M160 10V28M150 28V46M170 46V64M150 64V82M160 82V100"/></g>'+server(264,24)),
hunt:svg('<rect class="s" x="60" y="8" width="200" height="94" rx="6"/><path class="l" d="M76 26H230M76 44H210M76 80H225"/><path class="g" d="M76 62H195"/><g class="lens" transform="translate(0 6)"><circle class="g" cx="90" cy="56" r="18"/><path class="g" d="M103 69L118 86"/></g>'),
subnet:svg([0,1,2,3].map(i=>`<g class="door" style="animation-delay:${i*.5}s"><rect class="s" x="${24+i*69}" y="34" width="64" height="44" rx="3"/><text x="${56+i*69}" y="61">.${i*64}</text></g>`).join('')+flow('M24 94H296')),
ticket:svg([0,1,2].map(i=>`<g class="slide" style="animation-delay:${i*.3}s"><rect class="s" x="${40+i*14}" y="${10+i*30}" width="150" height="26" rx="4"/><circle class="led d${i+1}" cx="${54+i*14}" cy="${23+i*30}" r="4"/><path class="l" d="M${68+i*14} ${23+i*30}H${175+i*14}"/></g>`).join('')+'<g class="float"><circle class="s" cx="270" cy="55" r="28"/><path class="chk" d="M257 55L266 65L284 45"/></g>'),
oral:svg('<g class="float"><circle class="s" cx="110" cy="40" r="18"/><path class="s" d="M80 96Q82 64 110 64T140 96Z"/></g><rect class="s" x="165" y="22" width="90" height="48" rx="10"/><circle class="led" cx="190" cy="46" r="5"/><circle class="led d2" cx="210" cy="46" r="5"/><circle class="led d3" cx="230" cy="46" r="5"/>')};
let stage=null;
function scene(kind){const h=app.querySelector('h2');if(!h)return;stage=document.createElement('div');stage.className='scene';
 stage.innerHTML=SCENES[kind]+'<span class="verdict" aria-hidden="true"></span>';stage.onclick=()=>react('ping');h.after(stage);
 // le contenu initial de l'écran n'est pas une réaction du joueur
 watcher.takeRecords();app.querySelectorAll('.shell').forEach(e=>seen.set(e,e.textContent));if(judge(app.textContent)==='win')react('win')}
let calm,note;
function toast(type,text){note?.remove();if(!text)return;note=document.createElement('div');note.className='toast '+type;note.setAttribute('aria-hidden','true');note.textContent=text;document.body.append(note);const n=note;setTimeout(()=>n.remove(),1500)}
function react(type){if(!stage||!stage.isConnected)return;clearTimeout(calm);stage.classList.remove('good','bad','win','ping');void stage.offsetWidth;stage.classList.add(type);const s0=stage;if(type!=='win')calm=setTimeout(()=>s0.classList.remove(type),1500);
 const msg={good:'✓ BIEN JOUÉ',bad:'✗ ALERTE',win:'★ MISSION TERMINÉE',ping:''}[type];stage.querySelector('.verdict').textContent=msg;
 // message flottant quand l'illustration est hors de l'écran
 toast(type,stage.getBoundingClientRect().bottom<60?msg:'');
 if(type==='win')for(let i=0;i<18;i++){const s=document.createElement('i');s.className='spark';s.style.cssText=`left:${Math.random()*100}%;animation-delay:${Math.random()*.4}s`;stage.append(s);setTimeout(()=>s.remove(),2000)}}
// Réactions : on observe les messages affichés par les jeux
const seen=new WeakMap();
function judge(t){if(/MISSION ACCOMPLIE|Mission accomplie|Mission réussie/.test(t))return'win';if(/✗|Mauvaise|Rien d'utile|^! |\n! |Trop tôt|échouée|inconnue|^Raté/.test(t))return'bad';if(/✓|Bonne réponse|Correct|mis à jour|bloquée|désactivé|copiés|retiré|prend la main|touché|saine|fermé|vidé|répond/i.test(t))return'good'}
const watcher=new MutationObserver(list=>{let best;for(const m of list){let t='';
 if(m.type==='attributes'){if(m.target.classList.contains('ko'))t='✗';else if(m.target.classList.contains('ok'))t='✓'}
 else{const el=m.target.nodeType===3?m.target.parentElement:m.target;if(!el||el.closest('.scene'))continue;
  if(el.matches('.shell')){const old=seen.get(el)||'';t=el.textContent.slice(old.length);seen.set(el,el.textContent);if(t&&!judge(t)&&!best)best='ping'}
  else if(el.matches('[role=status],.box'))t=el.textContent;
  else t=[...m.addedNodes].filter(n=>n.nodeType===1&&n.matches('.box,[role=status]')).map(n=>n.textContent).join('\n')}
 const r=t&&judge(t);if(r==='win'||(r==='bad'&&best!=='win')||(r&&(!best||best==='ping')))best=r}
 if(best)react(best)});watcher.observe(app,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});
const withScene=(fn,kind)=>(...a)=>{fn(...a);scene(typeof kind==='function'?kind(...a):kind)};
ports=withScene(ports,'ports');order=withScene(order,'incident');phish=withScene(phish,'phish');
mission=withScene(mission,name=>name==='Routage'?'routing':'config');sequence=withScene(sequence,'rack');
operation=withScene(operation,'terminal');sortie=withScene(sortie,'sentinel');oral=withScene(oral,'oral');
play=withScene(play,'sentinel');
fwGame=withScene(fwGame,'firewall');firewall=withScene(firewall,'firewall');hunt=withScene(hunt,'hunt');
drill=withScene(drill,'subnet');subnets=withScene(subnets,'subnet');calc=withScene(calc,'subnet');
tickets=withScene(tickets,'ticket');queue=withScene(queue,'ticket');exam=withScene(exam,'oral');examRun=withScene(examRun,'oral');
// Icônes du QG
const ICONS=[[/Examen blanc/,'oral'],[/Sous-réseaux/,'subnet'],[/tickets/i,'ticket'],[/Pare-feu/,'firewall'],[/Chasse/,'hunt'],[/Terminal/,'terminal'],[/Sentinelle/,'sentinel'],[/ports/i,'ports'],[/Intervention/,'incident'],[/hameçonnage/i,'phish'],[/Configuration/,'config'],[/routage/i,'routing'],[/baie/i,'rack'],[/Interrogatoire/,'oral']];
const _mf=menu;menu=()=>{_mf();[...app.children].forEach((b,i)=>{if(b.tagName!=='BUTTON')return;const f=ICONS.find(x=>x[0].test(b.textContent));if(!f)return;
 b.classList.add('card');b.style.animationDelay=i*30+'ms';const s=document.createElement('span');s.className='ico';s.innerHTML=SCENES[f[1]];b.prepend(s)})};
menu();
