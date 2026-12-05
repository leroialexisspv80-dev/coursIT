// Cours sous-réseaux et tickets, exercices et examen blanc (tout est fictif)
LESSONS.subnet={name:'Sous-réseaux',hints:['Bits d\'hôtes = 32 moins le préfixe.','Hôtes utilisables = 2 puissance bits d\'hôtes, moins 2.','Pas = 256 moins la valeur de l\'octet intéressant du masque.','Le réseau est le multiple du pas juste en dessous.'],
 chapters:[['Adresse et préfixe',['Une adresse IPv4 compte 32 bits.','Avec /26, 26 bits désignent le réseau.','Il reste 6 bits pour les hôtes.']],['Masque et hôtes',['6 bits donnent 64 adresses.','On retire réseau et diffusion : 62 hôtes.','Le masque est 255.255.255.192.']],['Exemple : .77/26',['Le pas vaut 256 - 192 = 64.','77 est dans le bloc qui commence à 64.','Réseau .64, diffusion .127, hôtes .65 à .126.']]]};
LESSONS.ticket={name:'Gestion des tickets',hints:['Qui est touché, et combien de personnes ?','Y a-t-il une solution de contournement ?','Testez le plus simple d\'abord.','Une bonne clôture note cause, solution et validation.'],
 chapters:[['Enregistrer',['Notez qui, quoi et depuis quand.','Ouvrez un ticket par problème.']],['Prioriser',['La priorité combine impact et urgence.','Tout le monde bloqué ou attaque : P1.','Demande à planifier sans blocage : P4.']],['Résoudre et clôturer',['Testez du plus simple au plus complexe.','Informez l\'utilisateur, escaladez si besoin.','Notez cause, solution et validation.']]]};
const full=(...n)=>{const d=el('div','','panel');d.append(...n);return d};
const live=()=>{const m=el('p');m.setAttribute('role','status');return m};
function sheet(title,lines){const d=el('details','','transcript');d.append(el('summary',title),...lines.map(l=>el('p',l)));return d}
// Calculs IPv4
const ipStr=n=>[24,16,8,0].map(s=>(n>>>s)&255).join('.');
function net(ip,p){const mask=(0xFFFFFFFF<<(32-p))>>>0,n=(ip&mask)>>>0,bc=(n|~mask)>>>0;return{mask:ipStr(mask),net:ipStr(n),bc:ipStr(bc),first:ipStr(n+1),last:ipStr(bc-1),hosts:2**(32-p)-2}}
function parseCidr(t){const m=/^\s*(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\s*\/\s*(\d{1,2})\s*$/.exec(t);if(!m)return null;const v=m.slice(1).map(Number);if(v.slice(0,4).some(x=>x>255)||v[4]<1||v[4]>30)return null;return[((v[0]<<24)|(v[1]<<16)|(v[2]<<8)|v[3])>>>0,v[4]]}
function method(p){const bits=32-p,oct=Math.min(3,Math.floor(p/8)),val=Number(net(0,p).mask.split('.')[oct]),step=256-val;
 return'/'+p+' : '+bits+' bits d\'hôtes, 2^'+bits+' - 2 = '+(2**bits-2)+' hôtes. Octet n°'+(oct+1)+' du masque : '+val+', pas de '+step+'.'}
function subnets(){screen('Sous-réseaux');
 app.append(el('p','Apprenez la méthode, puis entraînez-vous.'),btn('▶ Cours vidéo : sous-réseaux',()=>lesson('subnet',0)),btn('Exercices Recrue (/24 à /30)',()=>drill(false)),btn('Exercices Expert (/17 à /30)',()=>drill(true)),btn('Calculatrice expliquée',calc),
  sheet('Fiche : la méthode en 4 étapes',['1. Bits d\'hôtes = 32 - préfixe.','2. Hôtes utilisables = 2^bits - 2.','3. Pas = 256 - octet intéressant du masque.','4. Réseau = multiple du pas juste en dessous. Diffusion = réseau suivant - 1.']),
  sheet('Fiche : tableau à connaître',[24,25,26,27,28,29,30].map(p=>'/'+p+' · '+net(0,p).mask+' · '+net(0,p).hosts+' hôtes')))}
function calc(){screen('Calculatrice expliquée');const f=el('form','','prompt'),i=el('input');i.value='192.168.10.77/26';i.setAttribute('aria-label','Adresse avec préfixe');i.autocomplete='off';const go=el('button','Calculer');f.append(i,go);const out=full();
 f.onsubmit=e=>{e.preventDefault();const v=parseCidr(i.value);if(!v){out.replaceChildren(el('p','Format attendu : 10.0.0.5/24 (préfixe de 1 à 30).'));return}const r=net(...v);
  out.replaceChildren(el('pre',['Masque     : '+r.mask,'Réseau     : '+r.net,'1er hôte   : '+r.first,'Dern. hôte : '+r.last,'Diffusion  : '+r.bc,'Hôtes      : '+r.hosts].join('\n'),'term-box rules'),el('p',method(v[1])))};
 app.append(f,out,btn('Retour aux sous-réseaux',subnets))}
function question(expert){const r=n=>Math.floor(Math.random()*n),p=expert?17+r(14):24+r(7);
 const ip=expert?(((10<<24)|(r(250)<<16)|(r(256)<<8)|(1+r(254)))>>>0):(((192<<24)|(168<<16)|(r(250)<<8)|(1+r(254)))>>>0),a=net(ip,p),cidr=ipStr(ip)+'/'+p;
 const type=r(4),key=['mask','net','bc','hosts'][type],good=String(a[key]);
 const text=['Quel est le masque de '+cidr+' ?','Quelle est l\'adresse réseau de '+cidr+' ?','Quelle est l\'adresse de diffusion de '+cidr+' ?','Combien d\'hôtes utilisables avec '+cidr+' ?'][type];
 const wrong=new Set();for(let d=1;wrong.size<3&&d<15;d++)for(const s of[-d,d]){const q=p+s;if(q<1||q>30||wrong.size>=3)continue;const w=String(net(ip,q)[key]);if(w!==good)wrong.add(w)}
 if(type===1||type===2)for(const w of[ipStr(ip),a.first,a.last,a.net,a.bc]){if(wrong.size>=3)break;if(w!==good)wrong.add(w)}
 return{text,good,wrong:[...wrong].slice(0,3),why:method(p)+' Réseau '+a.net+', diffusion '+a.bc+'.'}}
function drill(expert){screen('Sous-réseaux · '+(expert?'Expert':'Recrue'));let i=0,score=0;const N=8,status=el('p'),zone=full(),msg=live();
 const next=()=>{msg.textContent='';if(i===N){record('Sous-réseaux'+(expert?' (expert)':''),score,N);status.textContent='';zone.replaceChildren(el('div',(score>=6?'Mission accomplie. ':'✗ À retravailler. ')+'Score : '+score+'/'+N,'box'),btn('Rejouer',()=>drill(expert)),btn('Retour aux sous-réseaux',subnets));return}
  const q=question(expert);let done=false;status.textContent='Question '+(i+1)+'/'+N+' · Score '+score;
  const all=mix([q.good,...q.wrong]).map(a=>{const b=btn(a,()=>{if(done)return;done=true;const win=a===q.good;if(win)score++;all.forEach(o=>{o.disabled=true;if(o.textContent===q.good)o.className='ok'});if(!win)b.className='ko';
   msg.textContent=(win?'✓ Bonne réponse. ':'✗ Raté. ')+q.why;i++;zone.append(btn(i===N?'Voir le résultat':'Question suivante',next))});return b});
  zone.replaceChildren(el('h3',q.text),...all)};
 app.append(status,zone,msg,sheet('Indice : la méthode',LESSONS.subnet.hints));next()}
// Tickets : [demandeur, message, priorité 1-4, pourquoi, premier test, [autres], note de clôture, [autres]]
const PRIO=['P1 Critique : tout le monde bloqué ou attaque en cours','P2 Haute : une équipe, ou une personne totalement bloquée','P3 Moyenne : gêne avec solution de contournement','P4 Basse : demande à planifier, sans blocage'];
const TICKETS=[
['Accueil','« Plus personne n\'accède à rien depuis 5 minutes. »',1,'Tout le monde est bloqué.','Vérifier le cœur de réseau : alimentation et voyants du switch principal',['Réinstaller un poste','Changer les mots de passe de tous'],'Cause : switch principal débranché. Rebranché, accès validé par l\'accueil.',['Réglé.','Problème réseau, fermé.']],
['Comptabilité','« Des fichiers changent de nom et un message réclame une rançon. »',1,'Attaque en cours.','Isoler le poste du réseau et alerter la sécurité',['Redémarrer le poste','Ouvrir le message pour lire'],'Poste isolé à l\'heure notée, sécurité alertée, preuves conservées, suites confiées à la réponse à incident.',['Virus supprimé.','Utilisateur prévenu.']],
['Service RH (6 personnes)','« Notre dossier partagé est inaccessible, les autres services travaillent. »',2,'Une équipe entière est bloquée.','Vérifier les droits du groupe RH sur le partage',['Formater le serveur','Remplacer les écrans'],'Cause : groupe RH retiré du partage. Droits rétablis selon la demande validée, accès testé avec un agent.',['Droits donnés à tout le monde.','Ça remarche.']],
['M. Martin','« Mon compte est verrouillé, je ne peux pas travailler du tout. »',2,'Une personne est totalement bloquée.','Vérifier son identité puis l\'état du compte dans l\'annuaire',['Lui prêter le compte d\'un collègue','Désactiver le verrouillage pour tous'],'Identité vérifiée, compte déverrouillé après contrôle des échecs de connexion, ouverture de session confirmée.',['Mot de passe envoyé en clair à un collègue.','Compte OK.']],
['Mme Roux','« L\'imprimante du bureau ne marche pas, j\'imprime à l\'étage en attendant. »',3,'Gêne avec contournement.','Vérifier alimentation, papier et file d\'attente',['Remplacer le serveur d\'impression','Réinstaller Windows'],'Cause : travail bloqué dans la file. File vidée, page de test validée par l\'utilisatrice.',['Imprimante réparée.','Fermé sans test.']],
['M. Petit','« La messagerie web marche mais le logiciel de messagerie plante. »',3,'Le webmail sert de contournement.','Reproduire le problème et lire le message d\'erreur',['Supprimer sa boîte mail','Changer son poste sans test'],'Cause : profil corrompu. Profil recréé, envoi et réception testés avec l\'utilisateur.',['Bug connu.','Voir avec lui plus tard.']],
['Chef de service','« Un nouvel agent arrive dans trois semaines, préparez son poste. »',4,'Demande planifiable.','Recueillir le besoin : poste, logiciels, droits, date',['Créer tout de suite un compte administrateur','Interrompre un incident en cours'],'Poste et compte préparés selon la demande validée, droits minimaux, remise planifiée.',['Poste donné.','Compte admin créé.']],
['Mme Durand','« Quand vous aurez un moment, pourrais-je avoir un second écran ? »',4,'Confort, aucun blocage.','Vérifier la validation du responsable et le stock',['Prendre l\'écran d\'un collègue','Escalader en urgence'],'Demande validée, écran installé, inventaire mis à jour.',['Écran posé.','Refusé sans explication.']]];
function tickets(){screen('Gestion des tickets');
 app.append(el('p','Traitez la file du support : priorité, premier test, clôture.'),btn('▶ Cours vidéo : les tickets',()=>lesson('ticket',0)),btn('Prendre une file de 5 tickets',queue),sheet('Fiche : les priorités',PRIO),sheet('Fiche : un bon ticket',LESSONS.ticket.hints))}
function queue(){screen('File de tickets');const list=mix(TICKETS).slice(0,5),max=15;let i=0,score=0;const status=el('p'),zone=full(),msg=live();
 const show=()=>status.textContent='Ticket '+Math.min(i+1,5)+'/5 · Score '+score+'/'+max;
 const next=()=>{msg.textContent='';if(i===list.length){record('File de tickets',score,max);status.textContent='';zone.replaceChildren(el('div',(score>=12?'Mission accomplie. ':'✗ À retravailler. ')+'Score : '+score+'/'+max,'box'),btn('Nouvelle file',queue),btn('Retour aux tickets',tickets));return}
  const[who,text,prio,why,test,tests,note,notes]=list[i],card=el('div','','packet'),steps=full();card.append(el('b','TICKET #'+(104+i)),el('span',who),el('span',text));
  const ask=(title,choices,good,explain,then)=>{let done=false;const box=full(el('h3',title));const all=choices.map(a=>{const b=btn(a,()=>{if(done)return;done=true;const win=a===good;if(win)score++;all.forEach(o=>{o.disabled=true;if(o.textContent===good)o.className='ok'});if(!win)b.className='ko';
    msg.textContent=(win?'✓ Bonne réponse. ':'✗ Raté. ')+explain;show();const n=btn('Continuer',()=>{n.remove();msg.textContent='';then()});box.append(n)});return b});box.append(...all);steps.replaceChildren(box)};
  ask('1. Quelle priorité ?',PRIO,PRIO[prio-1],why,()=>ask('2. Que faites-vous d\'abord ?',mix([test,...tests]),test,'Premier geste : '+test+'.',()=>ask('3. Quelle note de clôture ?',mix([note,...notes]),note,'Une bonne note dit la cause ou l\'action, et la validation.',()=>{i++;show();next()})));
  zone.replaceChildren(card,steps);show()};
 app.append(status,zone,msg,sheet('Rappel des priorités',PRIO));next()}
// Examen blanc
const MOTIV=['Pourquoi voulez-vous nous rejoindre ?','Pourquoi cette reconversion ?','Quel est votre principal défaut ?','Racontez une situation sous pression.','Racontez un échec et ce que vous en avez tiré.','Pourquoi vous plutôt qu\'un autre ?','Comment gardez-vous une information confidentielle ?'];
const CASE=['Un utilisateur n\'a plus accès au réseau : comment procédez-vous ?','Vous découvrez un compte administrateur inconnu : que faites-vous ?','Un collègue branche une clé USB personnelle : que faites-vous ?','Parlez-moi de votre laboratoire Active Directory.','Un responsable vous demande par courriel un mot de passe en urgence : que faites-vous ?','Comment sécuriseriez-vous un serveur neuf ?'];
function exam(){screen('Examen blanc');
 app.append(el('p','Environ 15 minutes : présentation, 3 questions de motivation, 3 mises en situation, puis 10 questions techniques. Note sur 20.'),el('p','L\'application ne vous écoute pas : à l\'oral, vous vous évaluez vous-même. Soyez exigeant, ou faites-vous noter par un proche.'),btn('Commencer l\'examen',examRun))}
function examRun(){screen('Examen blanc en cours');
 const orals=[{q:'Présentez-vous.',t:120,k:'Présentation',c:['Présent, passé et projet','J\'ai dit pourquoi ce poste','Clair et dans le temps']},
  ...mix(MOTIV).slice(0,3).map(q=>({q,t:60,k:'Motivation',c:['Réponse claire et dans le temps','Un exemple concret et vrai','Un lien avec le poste']})),
  ...mix(CASE).slice(0,3).map(q=>({q,t:90,k:'Mise en situation',c:['Étapes dans un ordre logique','Je rends compte au bon interlocuteur','J\'ai justifié mes choix']}))];
 const qcm=mix(Object.entries(LEVELS).filter(([n])=>!/Entretien/.test(n)).flatMap(x=>x[1])).slice(0,10);
 let i=0,oralPts=0,j=0,tech=0;const missed=[],weak={},status=el('p'),zone=full();
 const oralStep=()=>{if(i===orals.length)return tec();const o=orals[i];let t=o.t;clearInterval(timer);status.textContent='Oral '+(i+1)+'/'+orals.length+' · '+o.k;
  const clock=el('p','Temps conseillé : '+o.t+' s','clock');
  const start=btn('Démarrer le chrono',()=>{start.disabled=true;timer=setInterval(()=>{t--;clock.textContent=t>0?t+' s':'Temps écoulé. Concluez.';if(t<=0)clearInterval(timer)},1000)});
  const stop=btn('J\'ai terminé, je m\'évalue',()=>{clearInterval(timer);const boxes=o.c.map(c=>{const l=el('label','','check'),x=el('input');x.type='checkbox';l.append(x,el('span',c));return l});
   zone.replaceChildren(el('h3',o.q),el('p','Cochez seulement ce que vous avez vraiment fait.'),...boxes,btn('Valider',()=>{const n=boxes.filter(l=>l.firstChild.checked).length;oralPts+=n;weak[o.k]=(weak[o.k]||0)+3-n;i++;oralStep()}))});
  zone.replaceChildren(el('h3',o.q),clock,start,stop);scrollTo(0,0)};
 const tec=()=>{if(j===qcm.length)return end();const[q,good,bad]=qcm[j];status.textContent='Technique '+(j+1)+'/'+qcm.length+' · correction à la fin';let done=false;
  zone.replaceChildren(el('h3',q),...mix([good,...bad]).map(a=>btn(a,()=>{if(done)return;done=true;if(a===good)tech++;else missed.push([qcm[j],a]);learn(q,a===good);j++;tec()})))};
 const end=()=>{const oralNote=Math.round(oralPts/(orals.length*3)*10),total=oralNote+tech;record('Examen blanc',total,20);status.textContent='';
  const worst=Object.entries(weak).sort((a,b)=>b[1]-a[1])[0];
  zone.replaceChildren(el('div',(total>=14?'Mission accomplie. ':'Rapport d\'examen. ')+'Note : '+total+'/20 (oral auto-évalué '+oralNote+'/10, technique '+tech+'/10)','box'),
   el('p',worst&&worst[1]?'À travailler en priorité à l\'oral : '+worst[0].toLowerCase()+'.':'Oral : tous vos critères sont cochés.'),el('h3',missed.length?'Corrigé technique':'Technique : sans faute'),
   ...missed.map(([q,a])=>el('div',q[0]+' Votre réponse : '+a+'. Attendu : '+q[1]+'. '+q[3],'sheet')),btn('Nouvel examen',exam))};
 app.append(status,zone);oralStep()}
const _mc=menu;menu=()=>{_mc();const first=app.children[1];[el('h3','Examen et cours'),btn('Examen blanc d\'entretien (note sur 20)',exam),btn('Sous-réseaux : cours et exercices',subnets),btn('Gestion des tickets : cours et jeu',tickets)].forEach(n=>app.insertBefore(n,first))};
menu();
