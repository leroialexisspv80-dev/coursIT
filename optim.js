// Optimisation de l'apprentissage : sessions courtes et répétition espacée
const MKEY='operation:memo',SIZE=10,DAY=864e5,DELAYS=[0,1,3,7];
let memo={};try{memo=JSON.parse(localStorage.getItem(MKEY))||{}}catch(e){}
function learn(q,win){const m=memo[q]||{box:0};m.box=win?Math.min(3,m.box+1):0;m.due=Date.now()+DELAYS[m.box]*DAY;m.wrong=!win;memo[q]=m;try{localStorage.setItem(MKEY,JSON.stringify(memo))}catch(e){}}
function rank(q){const m=memo[q[0]];if(!m)return 1;if(m.wrong)return 0;return m.due<=Date.now()?2:3}
function pick(list,n){return mix(mix(list).sort((a,b)=>rank(a)-rank(b)).slice(0,n))}
const mistakes=()=>Object.values(LEVELS).flat().filter(q=>memo[q[0]]&&memo[q[0]].wrong);
LEVELS['Niveau 2 · Agent'].push(
 ['Un poste ping 192.168.1.10 mais pas « srv-fichiers ». Quelle commande lancer ensuite ?','nslookup srv-fichiers',['format c:','shutdown /s','netstat -e'],'L\'IP répond : on teste la résolution du nom.'],
 ['nslookup renvoie une ancienne adresse du serveur. Que vérifier ?','L\'enregistrement A sur le serveur DNS',['Le câble de l\'écran','La mémoire du poste','Le port USB'],'Corrigez l\'enregistrement, puis videz les caches.'],
 ['Le DNS est corrigé mais un poste garde l\'ancienne réponse. Que faire ?','ipconfig /flushdns',['ipconfig /release6 seul','Réinstaller Windows','Changer de VLAN'],'Le cache DNS local doit être vidé.'],
 ['Un seul poste résout mal un nom, les autres non. Quel fichier local contrôler ?','Le fichier hosts',['boot.ini','Le journal d\'impression','pagefile.sys'],'Une entrée hosts est prioritaire sur le DNS.']);
play=(n,qs,i,score,missed)=>{
 if(i===0&&!missed){qs=pick(qs,SIZE);missed=[]}
 if(i===qs.length){record(n,score,qs.length);screen('Rapport de mission');
  app.append(el('div',n+' : '+score+' / '+qs.length,'box'),el('h3',missed.length?'À revoir':'Aucune erreur, bravo !'));
  missed.forEach(q=>app.append(el('div',q[0]+' → '+q[1]+'. '+q[3],'box')));
  if(missed.length)app.append(btn('Rejouer mes erreurs',()=>play('Révision des erreurs',mix(missed),0,0,[])));
  app.append(btn('Nouvelle session',()=>n==='Révision des erreurs'?menu():play(n,LEVELS[n],0,0)),back());return}
 const [q,good,bad,why]=qs[i];screen(q);app.prepend(el('p',n+' · '+(i+1)+'/'+qs.length+' · Score '+score));
 const all=mix([good,...bad]).map(a=>{const b=btn(a,()=>{const win=a===good;if(win)score++;else missed.push(qs[i]);learn(q,win);
  all.forEach(o=>{o.disabled=true;if(o.textContent===good){o.className='ok';o.textContent='✓ '+good}});if(!win){b.className='ko';b.textContent='✗ '+a}
  const fb=el('div',(win?'Bonne réponse. ':'Raté. ')+why,'box');fb.setAttribute('role','status');
  const next=btn(i+1===qs.length?'Voir le résultat':'Question suivante',()=>play(n,qs,i+1,score,missed));app.append(fb,next);next.focus()});return b});
 app.append(...all)};
// Décodeur de ports : les ports ratés reviennent plus souvent
ports=()=>{screen('Décodeur de ports');let score=0,t=45,streak=0,last='';const missed=new Set();
 const info=el('p'),zone=el('div');const show=()=>info.textContent='Temps : '+t+' s · Score : '+score+' · Série : '+streak;
 const ask=msg=>{const pool=PORTS.flatMap(x=>{const m=memo['port:'+x[0]];return x[0]===last?[]:m&&m.wrong?[x,x,x]:[x]});const [name,p]=mix(pool)[0];last=name;
  const m=el('p',msg||'');m.setAttribute('role','status');
  zone.replaceChildren(m,el('h3','Port par défaut de '+name+' ?'),...mix([p,...mix(PORTS.filter(x=>x[1]!==p)).slice(0,3).map(x=>x[1])]).map(a=>btn(a,()=>{if(t<=0)return;const win=a===p;learn('port:'+name,win);if(win){score++;streak++}else{streak=0;missed.add(name+' : '+p)}show();ask(win?'✓ Correct':'✗ '+name+' : '+p)})))};
 app.append(info,zone);show();ask();
 timer=setInterval(()=>{t--;show();if(t<=0){clearInterval(timer);record('Décodeur de ports',score,null);zone.replaceChildren(el('div','Terminé : '+score+' points. Record : '+best('ports',score),'box'),el('div',missed.size?'À revoir : '+[...missed].join(', '):'Aucune erreur !','box'),btn('Rejouer',ports))}},1000);aid('ports')};
// Routage : nouvelles adresses à chaque partie
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function newRoutes(){const h=()=>rnd(1,254);return mix([hop('10.1.5.'+h(),'R3'),hop('10.1.'+rnd(6,254)+'.'+h(),'R2'),hop('10.1.'+rnd(0,4)+'.'+h(),'R2'),hop('10.'+rnd(2,254)+'.'+h()+'.'+h(),'R1'),hop('172.16.'+h()+'.'+h(),'R4'),hop('192.168.'+h()+'.'+h(),'R4'),ROUTES[ROUTES.length-1]])}
const _mis=mission;mission=(name,t,r,i,s)=>{if(i===0)r=name==='Routage'?newRoutes():mix(r);_mis(name,t,r,i,s)};
MAILS.push(['« Votre colis est bloqué. Payez 1,99 € via ce lien raccourci. » Vous n\'attendez rien.',true,'Colis inattendu, paiement et lien masqué.'],
 ['Le service informatique annonce sur l\'intranet une maintenance ; le message interne reprend l\'information et ne demande rien.',false,'Information vérifiable, sans action sensible.'],
 ['« Scannez ce QR code pour conserver votre accès à la messagerie. »',true,'Un QR code peut cacher une fausse page de connexion.'],
 ['Un fournisseur connu annonce par e-mail un changement de RIB, à appliquer aujourd\'hui.',true,'Vérifiez par un numéro déjà connu avant tout changement.']);
const _ph=phish;phish=(l,i,s)=>{if(i===0)l=mix(l).slice(0,6);_ph(l,i,s)};
let nextCase=Math.floor(Math.random()*CASES.length);const _ord=order;order=n=>{if(n===0){n=nextCase;nextCase=(nextCase+1)%CASES.length}_ord(n)};
const _m=menu;menu=()=>{_m();const k=mistakes().length;const b=btn(k?'Réviser mes erreurs ('+k+')':'Réviser mes erreurs : aucune pour le moment',()=>play('Révision des erreurs',mistakes().slice(0,SIZE),0,0,[]));b.disabled=!k;app.insertBefore(b,app.children[1]);
 [...app.children].forEach(c=>{if(c.textContent&&c.textContent.startsWith('Niveau')||c.textContent&&c.textContent.startsWith('Entretien ·'))c.textContent=c.textContent.replace(/\((\d+) questions\)/,(x,t)=>'('+Math.min(SIZE,t)+' sur '+t+')')})};
menu();
