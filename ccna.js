// Interface du parcours CCNA
const CKEY='operation:ccna';let ccnaDone={};try{ccnaDone=JSON.parse(localStorage.getItem(CKEY))||{}}catch(e){}
const saveC=()=>{try{localStorage.setItem(CKEY,JSON.stringify(ccnaDone))}catch(e){}};
// Console : abréviations IOS acceptées (début de mot), chiffres exacts
function words(c){return c.trim().toLowerCase().replace(/\s+/g,' ').replace(/\b(gigabitethernet|gig|gi|g) ?(?=\d)/g,'g').replace(/\b(fastethernet|fas|fa|f) ?(?=\d)/g,'fa').replace(/\b(loopback|lo) ?(?=\d)/g,'loopback ').replace(/\bvlan(?=\d)/g,'vlan ').replace(/\b(port-channel|po) ?(?=\d)/g,'port-channel ').replace(/(\d) ?- ?(\d)/g,'$1 - $2').split(' ')}
function sameCmd(typed,expected){const a=words(typed),b=words(expected);return a.length===b.length&&a.every((w,i)=>w===b[i]||(!/\d/.test(b[i])&&w.length>=1&&b[i].startsWith(w)&&(w.length>=2||b[i].length<=2||/^(t|r|s)$/.test(w))))}
const gotoTop=()=>scrollTo(0,0);
function ccna(){screen('Parcours CCNA');const n=LABS.filter((l,i)=>ccnaDone['lab'+i]).length;
 const page=el('div','','panel cours');page.append(el('div','CCNA 200-301 : la version 1.1 se passe jusqu\'au 2 février 2027, la version 2.0 à partir du 3 février 2027. Ce parcours suit les 5 domaines de la version 2.0.','sheet'),
  el('p','Labos validés : '+n+' / '+LABS.length),el('h3','1. Cours'),...CCNA_COURS.map((c,i)=>btn(c.t,()=>ccnaCours(i))),
  el('h3','2. Labos Packet Tracer'),...LABS.map((l,i)=>btn((ccnaDone['lab'+i]?'✓ ':'')+l.t+' ('+l.lvl+')',()=>ccnaLab(i))),btn('Projet final : l\'entreprise complète',projet),
  el('h3','3. Mise en pratique'),btn('Pannes à diagnostiquer',pannes),btn('Questions type CCNA (10)',ccnaQuiz),btn('Exercices de sous-réseaux',subnets),
  sheet('Obtenir Packet Tracer',['Logiciel gratuit de Cisco, à télécharger depuis Cisco Networking Academy (netacad.com) avec un compte.','Créez un fichier par labo et gardez-les : ils montrent votre travail.']));app.append(page);gotoTop()}
function ccnaCours(i){const c=CCNA_COURS[i];screen(c.t);const page=el('div','','panel cours');
 c.s.forEach(([h,pts,code],k)=>{const d=el('details','','chapter'),ul=el('ul');d.open=k===0;pts.forEach(p=>ul.append(el('li',p)));d.append(el('summary',h),ul);if(code)d.append(el('pre',code,'term-box'));page.append(d)});
 if(i+1<CCNA_COURS.length)page.append(btn('Domaine suivant',()=>ccnaCours(i+1)));page.append(btn('Retour au parcours CCNA',ccna));app.append(page);gotoTop()}
function solution(l){const out=[];l.sol.forEach(x=>typeof x==='string'?out.push((out.length?'\n':'')+'! '+x.slice(1)):out.push(x[1]));return out.join('\n')}
function ccnaLab(i){const l=LABS[i];screen(l.t);const page=el('div','','panel cours');
 const list=(title,items)=>{const ul=el('ul');items.forEach(x=>ul.append(el('li',x)));page.append(el('h3',title),ul)};
 page.append(el('p',l.lvl+' · Objectif : '+l.goal));list('Matériel et câblage',l.topo);page.append(el('h3','Plan d\'adressage'),el('pre',l.addr,'term-box'));list('Travail à faire dans Packet Tracer',l.tasks);
 const sol=el('details','','chapter');sol.append(el('summary','Voir la correction (essayez d\'abord)'),el('pre',solution(l),'term-box'));
 page.append(sol,btn('S\'entraîner sur la console simulée',()=>consoleLab(i)),el('h3','Vérifications : cochez ce que vous obtenez'));
 const checks=l.verify.map(([c,r])=>{const lab=el('label','','check'),x=el('input');x.type='checkbox';x.checked=!!ccnaDone['lab'+i];lab.append(x,el('span',c+' → '+r));x.onchange=()=>{const all=checks.every(q=>q.firstChild.checked);if(all&&!ccnaDone['lab'+i]){ccnaDone['lab'+i]=1;saveC();record('CCNA '+l.t,l.verify.length,l.verify.length);msg.textContent='✓ Labo validé.'}else if(!all){delete ccnaDone['lab'+i];saveC();msg.textContent=''}};return lab});
 const msg=el('p');msg.setAttribute('role','status');page.append(...checks,msg);
 if(i+1<LABS.length)page.append(btn('Labo suivant',()=>ccnaLab(i+1)));page.append(btn('Retour au parcours CCNA',ccna));app.append(page);gotoTop()}
function consoleLab(i){const l=LABS[i];screen('Console simulée');const steps=[];let dev='';l.sol.forEach(x=>typeof x==='string'?dev=x.slice(1):steps.push([dev,...x]));
 let k=0,errors=0,tries=0;const status=el('p'),goal=el('div','','sheet'),log=el('pre','','term-box rules'),form=el('form','','prompt'),input=el('input'),ok=el('button','OK'),msg=el('p');
 input.setAttribute('aria-label','Commande IOS');input.autocomplete='off';input.autocapitalize='off';input.spellcheck=false;form.append(input,ok);msg.setAttribute('role','status');
 const page=el('div','','panel cours');
 const show=()=>{if(k===steps.length){const score=Math.max(0,steps.length-errors);record('Console '+l.t,score,steps.length);form.hidden=true;status.textContent='';goal.textContent=(score/steps.length>=.8?'Mission accomplie. ':'✗ À refaire. ')+'Score : '+score+'/'+steps.length;return}
  status.textContent=steps[k][0]+' · commande '+(k+1)+'/'+steps.length;goal.textContent=steps[k][1]};
 const advance=()=>{log.textContent=(log.textContent?log.textContent.split('\n').slice(-5).join('\n')+'\n':'')+steps[k][0].split(' ')[0]+'> '+steps[k][2];k++;tries=0;input.value='';show()};
 form.onsubmit=e=>{e.preventDefault();if(k>=steps.length||!input.value.trim())return;if(sameCmd(input.value,steps[k][2])){msg.textContent='✓ Commande acceptée.';advance()}else{errors+=tries?0:1;tries++;msg.textContent='✗ Commande incorrecte.'+(tries>1?' Début attendu : '+steps[k][2].split(' ')[0]:'')}};
 const reveal=btn('Montrer la commande (compte comme erreur)',()=>{if(k>=steps.length)return;if(!tries)errors++;msg.textContent='Commande : '+steps[k][2];advance()});
 page.append(el('p','Simulation d\'entraînement : tapez la commande demandée. Les abréviations courantes sont acceptées.'),status,goal,form,msg,log,reveal,btn('Retour au labo',()=>ccnaLab(i)));app.append(page);show();gotoTop()}
function projet(){screen('Projet final CCNA');const page=el('div','','panel cours'),ul=el('ul');PROJET.forEach(x=>ul.append(el('li',x)));
 page.append(el('p','À réaliser seul dans Packet Tracer, sans correction toute faite.'),ul,btn('Retour au parcours CCNA',ccna));app.append(page)}
function series(title,items,mode,again){screen(title);let i=0,score=0;const status=el('p'),zone=el('div','','panel cours'),msg=el('p');msg.setAttribute('role','status');
 const next=()=>{msg.textContent='';if(i===items.length){record(mode,score,items.length);status.textContent='';zone.replaceChildren(el('div',(score/items.length>=.75?'Mission accomplie. ':'✗ À retravailler. ')+'Score : '+score+'/'+items.length,'box'),btn('Rejouer',again),btn('Retour au parcours CCNA',ccna));return}
  const q=items[i];let done=false;status.textContent=(i+1)+'/'+items.length+' · Score '+score;
  const all=mix([q.good,...q.bad]).map(a=>{const b=btn(a,()=>{if(done)return;done=true;const win=a===q.good;if(win)score++;all.forEach(o=>{o.disabled=true;if(o.textContent===q.good)o.className='ok'});if(!win)b.className='ko';
   msg.textContent=(win?'✓ Bonne réponse. ':'✗ Raté. ')+q.why;i++;zone.append(btn(i===items.length?'Voir le résultat':'Suivant',next))});return b});
  zone.replaceChildren(el('h3',q.text),...(q.out?[el('pre',q.out,'term-box rules')]:[]),...all)};
 app.append(status,zone,msg);next()}
function pannes(){series('Pannes à diagnostiquer',mix(PANNES).slice(0,6).map(p=>({text:p[0],out:p[1],good:p[2],bad:p[3],why:'Correction : '+p[4]+'.'})),'CCNA pannes',pannes)}
function ccnaQuiz(){series('Questions type CCNA',mix(CCNA_Q).slice(0,10).map(q=>({text:q[0],good:q[1],bad:q[2],why:q[3]})),'CCNA questions',ccnaQuiz)}
const sc=(fn,kind)=>(...a)=>{fn(...a);scene(kind)};
ccna=sc(ccna,'routing');ccnaCours=sc(ccnaCours,'config');ccnaLab=sc(ccnaLab,'rack');consoleLab=sc(consoleLab,'terminal');pannes=sc(pannes,'hunt');ccnaQuiz=sc(ccnaQuiz,'routing');
const _mcc=menu;menu=()=>{_mcc();const a=[...app.querySelectorAll(':scope>button')].find(b=>b.textContent.startsWith('Cours détaillés'));a.before(btn('Parcours CCNA : cours, labos Packet Tracer, pratique',ccna))};
menu();
