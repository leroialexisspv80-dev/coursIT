// Deux jeux défensifs entièrement simulés : pare-feu et analyse de journaux
const RULES=['Toute source en 203.0.113.x : BLOQUER (liste noire)','Port 443 vers srv-web : AUTORISER','Port 53 depuis 192.168.1.x vers srv-dns : AUTORISER','Port 22 depuis 192.168.1.10 (poste admin) : AUTORISER','Tout le reste : BLOQUER'];
function verdictFw(p){if(p.src.startsWith('203.0.113.'))return[false,1];if(p.port===443&&p.dst==='srv-web')return[true,2];if(p.port===53&&p.dst==='srv-dns'&&p.src.startsWith('192.168.1.'))return[true,3];if(p.port===22&&p.src==='192.168.1.10')return[true,4];return[false,5]}
function packets(){const n=()=>20+Math.floor(Math.random()*200),one=a=>a[Math.floor(Math.random()*a.length)];
 const lan=()=>'192.168.1.'+n(),web=()=>'198.51.100.'+n(),black=()=>'203.0.113.'+n(),P=(src,dst,port)=>({src,dst,port});
 const good=[()=>P(web(),'srv-web',443),()=>P(lan(),'srv-web',443),()=>P(lan(),'srv-dns',53),()=>P('192.168.1.10',one(['srv-web','srv-dns','srv-fichiers']),22)];
 const bad=[()=>P(black(),'srv-web',443),()=>P(black(),'srv-dns',53),()=>P(web(),'srv-dns',53),()=>P(lan(),'srv-fichiers',22),()=>P(web(),'srv-web',22),()=>P(web(),'srv-web',23),()=>P(web(),'srv-fichiers',445),()=>P(lan(),'srv-web',3389)];
 return mix([...mix([...good,one(good)]),...mix(bad).slice(0,5)]).map(f=>f())}
function firewall(){screen('Pare-feu en direct');
 app.append(el('p','Des paquets arrivent. Appliquez les règles dans l\'ordre : la première qui correspond décide.'),
  btn('Niveau Recrue (sans chrono)',()=>fwGame(false)),btn('Niveau Expert (12 secondes par paquet)',()=>fwGame(true)))}
function fwGame(expert){screen('Pare-feu · '+(expert?'Expert':'Recrue'));const list=packets();let i=0,score=0,t=0,done;
 const rules=el('pre',RULES.map((r,k)=>(k+1)+'. '+r).join('\n'),'term-box rules'),status=el('p'),panel=el('div','','panel'),msg=el('p');msg.setAttribute('role','status');
 const show=()=>status.textContent='Paquet '+Math.min(i+1,list.length)+'/'+list.length+' · Score '+score+(expert&&!done?' · '+t+' s':'');
 const end=()=>{clearInterval(timer);done=true;record('Pare-feu'+(expert?' (expert)':''),score,list.length);msg.textContent='';status.textContent='';
  panel.replaceChildren(el('div',(score>=8?'Mission accomplie. ':'✗ Mission à refaire. ')+'Score : '+score+'/'+list.length,'box'),btn('Rejouer',()=>fwGame(expert)),btn('Changer de niveau',firewall))};
 const next=()=>{if(i>=list.length)return end();const p=list[i],[ok,rule]=verdictFw(p);done=false;t=12;msg.textContent='';
  const card=el('div','','packet');card.append(el('b','PAQUET #'+(i+1)),el('span','Source : '+p.src),el('span','Destination : '+p.dst),el('span','Port : '+p.port));
  const bar=el('div','','choices');
  const decide=choice=>{if(done)return;done=true;clearInterval(timer);const right=choice===ok;if(right)score++;
   card.classList.add(choice===null?'drop':choice?'pass':'drop');bar.querySelectorAll('button').forEach(b=>b.disabled=true);
   msg.textContent=(right?'✓ Bonne réponse. ':choice===null?'✗ Trop tard. ':'✗ Mauvaise décision. ')+'Règle '+rule+' : il fallait '+(ok?'autoriser.':'bloquer.');
   i++;show();panel.append(btn(i<list.length?'Paquet suivant':'Voir le rapport',next))};
  bar.append(btn('✔ Autoriser',()=>decide(true)),btn('⛔ Bloquer',()=>decide(false)));panel.replaceChildren(card,bar);show();
  if(expert)timer=setInterval(()=>{t--;if(t<=0)decide(null);else show()},1000)};
 app.append(rules,status,panel,msg);next()}
// [titre, lignes, index de la ligne suspecte, explication, bonne réaction, [autres], indice]
const HUNTS=[
['Serveur SSH',['08:02 Accepted publickey for admin from 192.168.1.10','08:15 session opened for user backup (cron)','03:11 600 x Failed password for root from 203.0.113.45','09:00 session closed for user admin'],2,'Des centaines d\'échecs sur root depuis la même adresse : attaque par force brute.','Bannir l\'adresse (fail2ban) et interdire la connexion root',['Autoriser root sans mot de passe','Supprimer le journal'],'Cherchez une répétition anormale.'],
['Annuaire Windows',['08:58 4624 ouverture de session : j.martin','09:30 4634 fermeture de session : j.martin','02:14 4720 compte créé : support_x (aucune demande)','10:05 4723 changement de mot de passe : l.roux'],2,'Un compte créé en pleine nuit sans demande connue.','Désactiver le compte, conserver les journaux et signaler',['Lui donner les droits administrateur','Attendre une semaine'],'4720 correspond à la création d\'un compte.'],
['Serveur web',['GET /index.html 200','GET /images/logo.png 200','GET /produit?id=1\' OR \'1\'=\'1 200','POST /contact 302'],2,'La chaîne OR 1=1 dans un paramètre est une tentative d\'injection SQL.','Faire corriger avec des requêtes préparées et vérifier les accès',['Changer la couleur du site','Désactiver les journaux web'],'Regardez les paramètres des adresses.'],
['Pare-feu sortant',['10:12 PC-03 -> mise-a-jour.interne 80 Mo','03:40 PC-07 -> 198.51.100.200 12 Go','11:45 PC-02 -> messagerie.interne 3 Mo','14:20 PC-05 -> intranet 1 Mo'],1,'12 Go envoyés la nuit vers une adresse externe inconnue : fuite de données possible.','Isoler PC-07, bloquer la destination et escalader',['Augmenter la bande passante','Formater sans rien noter'],'Volume, horaire et destination.'],
['Journal de sécurité',['07:55 4624 session ouverte : svc_sauvegarde','23:48 1102 le journal d\'audit a été effacé','08:10 4624 session ouverte : a.petit','12:00 4634 session fermée : a.petit'],1,'L\'événement 1102 signale l\'effacement du journal d\'audit.','Préserver les copies centralisées et lancer la réponse à incident',['Effacer les autres journaux','Redémarrer et oublier'],'Quelqu\'un tente-t-il de cacher ses traces ?'],
['Accès VPN',['08:01 m.durand connecté depuis Lyon','08:20 m.durand connecté depuis un autre continent','09:15 s.leroy connecté depuis Lille','18:00 s.leroy déconnecté'],1,'Deux lieux très éloignés en 19 minutes : voyage impossible.','Couper la session, réinitialiser le mot de passe et vérifier le double facteur',['Ajouter le pays à la liste de confiance','Désactiver le double facteur'],'Comparez heures et lieux.'],
['Poste utilisateur',['09:00 lancement : tableur.exe','09:05 lancement : navigateur.exe','09:06 tableur.exe lance powershell.exe -EncodedCommand ...','09:30 lancement : lecteur-pdf.exe'],2,'Un tableur qui lance PowerShell avec une commande encodée : macro malveillante probable.','Isoler le poste et préserver les preuves',['Relancer le fichier pour vérifier','Désactiver l\'antivirus'],'Quel programme en lance un autre ?'],
['Serveur DNS',['PC-01 A intranet.agence.example','PC-04 A messagerie.agence.example','PC-09 TXT 900 requêtes : k7f9q2zx8.tunnel.invalid','PC-02 A mise-a-jour.agence.example'],2,'Des centaines de requêtes TXT à noms aléatoires : possible exfiltration par DNS.','Bloquer le domaine, isoler PC-09 et analyser',['Supprimer le serveur DNS','Ignorer, le DNS est sans risque'],'Type de requête, nombre et nom étrange.']];
function hunt(){screen('Chasse aux intrus');const list=mix(HUNTS).slice(0,6),max=12;let i=0,score=0;
 const status=el('p'),panel=el('div','','panel'),msg=el('p');msg.setAttribute('role','status');
 const show=()=>status.textContent='Journal '+Math.min(i+1,list.length)+'/'+list.length+' · Score '+score+'/'+max;
 const end=()=>{record('Chasse aux intrus',score,max);status.textContent=msg.textContent='';
  panel.replaceChildren(el('div',(score>=10?'Mission accomplie. ':'✗ Mission à refaire. ')+'Score : '+score+'/'+max,'box'),btn('Rejouer',hunt))};
 const next=()=>{if(i>=list.length)return end();const[title,lines,bad,why,fix,others,hint]=list[i];msg.textContent='';
  const logs=el('div','','logs'),after=el('div','','panel');let found=false;
  const help=btn('Indice',()=>{msg.textContent='Indice : '+hint;help.disabled=true});
  const all=lines.map((l,k)=>btn(l,()=>{if(found)return;found=true;help.disabled=true;if(k===bad)score++;else all[k].className='logline ko';
   all[bad].className='logline ok';all.forEach(b=>b.disabled=true);msg.textContent=(k===bad?'✓ Bonne réponse. ':'✗ Mauvaise ligne. ')+why;show();
   after.append(el('h3','Que faites-vous ?'));
   const acts=mix([fix,...others]).map(a=>btn(a,()=>{const right=a===fix;if(right)score++;acts.forEach(b=>{b.disabled=true;if(b.textContent===fix)b.className='ok';else if(b.textContent===a)b.className='ko'});
    msg.textContent=right?'✓ Bonne réaction.':'✗ Mauvaise réaction. Il fallait : '+fix+'.';i++;show();after.append(btn(i<list.length?'Journal suivant':'Voir le rapport',next))}));
   after.append(...acts)}));
  all.forEach(b=>{b.className='logline';logs.append(b)});
  panel.replaceChildren(el('h3',title+' : touchez la ligne suspecte'),logs,help,after);show()};
 app.append(status,msg,panel);next()}
const _mg=menu;menu=()=>{_mg();const h=[...app.querySelectorAll('h3')].find(x=>x.textContent==='Mini-jeux');
 const a=btn('Pare-feu en direct (2 niveaux)',firewall),b=btn('Chasse aux intrus (journaux)',hunt);h?h.after(a,b):app.append(a,b)};
