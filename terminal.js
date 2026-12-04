// Mode Terminal : réseau 100 % fictif et simulé, aucune connexion réelle
// commande : [sortie, indicateurs requis, indicateur obtenu, pénalité]
const OPS=[
{title:'Op. 1 · Le serveur fantôme',brief:'Les agents ne joignent plus « srv-dossiers » par son nom. Trouvez la cause et réparez.',goal:'fini',
 cmds:{'ping 10.10.0.20':['Réponse de 10.10.0.20 : temps=1 ms',[],'ping'],
 'nslookup srv-dossiers':['Nom : srv-dossiers.agence.example\nAdresse : 10.10.0.99',[],'dns'],
 'show dns':['Zone agence.example\nsrv-dossiers   A   10.10.0.99   (ancienne adresse)',['dns'],'zone'],
 'set dns srv-dossiers 10.10.0.20':['Enregistrement A mis à jour.',['ping','zone'],'fix'],
 'flushdns':['Cache de résolution vidé.',['fix'],'flush'],
 'test srv-dossiers':['srv-dossiers répond depuis 10.10.0.20. MISSION ACCOMPLIE.',['flush'],'fini'],
 'reboot server':['Redémarrage inutile : des agents ont été interrompus.',[],null,2]},
 path:['ping 10.10.0.20','nslookup srv-dossiers','show dns','set dns srv-dossiers 10.10.0.20','flushdns','test srv-dossiers']},
{title:'Op. 2 · L\'intrus de 3 heures',brief:'Une connexion nocturne a été signalée. Enquêtez, contenez et rendez compte.',goal:'fini',
 cmds:{'cat auth.log':['03:12 ECHEC  user=m.durand ip=203.0.113.50\n03:13 ECHEC  user=m.durand ip=203.0.113.50\n03:14 SUCCES user=m.durand ip=203.0.113.50\n08:55 SUCCES user=a.petit  ip=10.10.0.31',[],'log'],
 'whois user m.durand':['m.durand : comptabilité. En congés cette semaine.',['log'],'user'],
 'disable m.durand':['Compte désactivé, sessions fermées.',['user'],'off'],
 'block 203.0.113.50':['Adresse bloquée sur le pare-feu.',['log'],'block'],
 'backup logs':['Journaux copiés et horodatés.',['off','block'],'save'],
 'report':['Rapport transmis au responsable sécurité. MISSION ACCOMPLIE.',['save'],'fini'],
 'delete logs':['Les preuves sont détruites !',[],null,3],
 'disable a.petit':['Mauvais compte : a.petit se connecte normalement.',[],null,2]},
 path:['cat auth.log','whois user m.durand','disable m.durand','block 203.0.113.50','backup logs','report']},
{title:'Op. 3 · Fichiers pris en otage',brief:'Le poste PC-07 affiche une demande de rançon. Limitez les dégâts puis rétablissez le service.',goal:'fini',
 cmds:{'isolate PC-07':['PC-07 retiré du réseau, laissé sous tension.',[],'iso'],
 'alert securite':['L\'équipe sécurité prend la main avec vous.',['iso'],'alert'],
 'scan partages':['Partage COMPTA touché. Autres partages sains.',['alert'],'scan'],
 'check sauvegarde':['Sauvegarde hors ligne d\'hier soir : saine.',['scan'],'bkp'],
 'close faille':['Accès distant vulnérable fermé, comptes réinitialisés.',['scan'],'closed'],
 'restore COMPTA':['Partage restauré et contrôlé. MISSION ACCOMPLIE.',['bkp','closed'],'fini'],
 'pay rancon':['Aucune garantie de récupération. Action refusée par la direction.',[],null,3],
 'shutdown PC-07':['Les preuves en mémoire risquent d\'être perdues.',[],null,2]},
 path:['isolate PC-07','alert securite','scan partages','check sauvegarde','close faille','restore COMPTA']}];
function terminal(){screen('Mode Terminal');app.append(el('p','Simulation fictive. Choisissez une opération.'));OPS.forEach((o,i)=>app.append(btn(o.title,()=>operation(i))))}
function operation(n){const o=OPS[n];screen(o.title);const flags=new Set();let score=10,over=false;
 const out=el('pre','','term-box shell'),status=el('p'),form=el('form','','prompt'),input=el('input'),chips=el('div','','chips');
 out.setAttribute('role','log');input.setAttribute('aria-label','Commande');input.placeholder='Tapez une commande (help)';input.autocomplete='off';input.autocapitalize='off';input.spellcheck=false;
 const print=t=>{out.textContent+=t+'\n';out.scrollTop=out.scrollHeight};
 const show=()=>status.textContent='Indice de discrétion : '+score+' / 10';
 const run=raw=>{const c=raw.trim().replace(/\s+/g,' ');if(!c||over)return;print('agent@qg:~$ '+c);
  const key=Object.keys(o.cmds).find(k=>k.toLowerCase()===c.toLowerCase());
  if(c.toLowerCase()==='help')print('Commandes : '+Object.keys(o.cmds).sort().join(' | ')+' | hint | clear');
  else if(c.toLowerCase()==='clear')out.textContent='';
  else if(c.toLowerCase()==='hint'){const nx=o.path.find(k=>!flags.has(o.cmds[k][2]));score=Math.max(0,score-1);print('Indice (-1) : essayez « '+nx+' »')}
  else if(!key)print('Commande inconnue. Tapez help.');
  else{const [text,need,flag,pen]=o.cmds[key];
   if(pen){score=Math.max(0,score-pen);print('! '+text+' (-'+pen+')')}
   else if(!need.every(f=>flags.has(f))){score=Math.max(0,score-1);print('Trop tôt : il manque une étape avant. (-1)')}
   else{flags.add(flag);print(text);if(flag===o.goal){over=true;record('Terminal : '+o.title,score,10);print('Score : '+score+' / 10');if(n+1<OPS.length)app.append(btn('Opération suivante',()=>operation(n+1)));app.append(btn('Rejouer',()=>operation(n)))}}}
  show()};
 form.onsubmit=e=>{e.preventDefault();run(input.value);input.value=''};
 const send=el('button','Exécuter');send.type='submit';form.append(input,send);
 ['help','hint',...Object.keys(o.cmds).sort()].forEach(k=>chips.append(btn(k,()=>run(k))));
 app.append(el('div',o.brief,'box'),status,out,form,el('h3','Commandes rapides'),chips,btn('Liste des opérations',terminal));
 print('Connexion simulée au réseau agence.example…\nTapez help pour la liste des commandes.');show()}
const _mt=menu;menu=()=>{_mt();app.insertBefore(btn('>_ Mode Terminal (3 opérations)',terminal),app.children[1])};
menu();
