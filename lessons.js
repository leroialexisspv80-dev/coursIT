// Assistant et cours vidéo. Chaque chapitre : [titre, [phrases]]
const LESSONS={
ports:{name:'Ports',hints:['Web : HTTP 80, HTTPS 443.','Administration : SSH 22, Telnet 23, RDP 3389.','Annuaire : Kerberos 88, LDAP 389, LDAPS 636.','Autres : FTP 21, SMTP 25, DNS 53, SMB 445.'],
 chapters:[['Qu\'est-ce qu\'un port ?',['L\'adresse IP désigne la machine.','Le port désigne le service sur cette machine.']],['Web et administration',['HTTP utilise 80, HTTPS 443.','SSH utilise 22, Telnet 23, RDP 3389.','Préférez SSH à Telnet, qui ne chiffre pas.']],['Annuaire et fichiers',['Kerberos utilise 88.','LDAP 389, LDAPS 636.','SMB utilise 445.']]]},
incident:{name:'Réponse à incident',hints:['Commencez par constater ou vérifier.','Contenez avant d\'analyser en profondeur.','Gardez les preuves avant de nettoyer.','La documentation vient à la fin du rapport, mais notez tout dès le début.'],
 chapters:[['Confirmer',['Vérifiez l\'alerte.','Notez l\'heure et ce que vous observez.']],['Contenir',['Isolez le poste ou désactivez le compte.','Alertez le responsable et la sécurité.']],['Analyser et rétablir',['Préservez les journaux.','Fermez la porte d\'entrée.','Restaurez, puis documentez.']]]},
phish:{name:'Hameçonnage',hints:['Cherchez l\'urgence, le secret ou l\'autorité.','Lisez le domaine réel de l\'expéditeur.','Méfiez-vous des doubles extensions.','Vérifiez par un autre canal.'],
 chapters:[['Les signaux',['Urgence et pression.','Demande inhabituelle : argent, mot de passe, secret.']],['Les vérifications',['Contrôlez l\'adresse réelle et les liens.','Dans l\'en-tête : SPF, DKIM, DMARC.']],['Réagir',['N\'ouvrez rien en cas de doute.','Signalez à l\'équipe sécurité.']]]},
config:{name:'Configuration système et réseau',hints:['Une IP fixe doit être libre et hors plage DHCP.','La passerelle est l\'adresse du routeur.','Dans un domaine, le DNS est celui du domaine.','Access : un VLAN. Trunk : plusieurs VLAN.'],
 chapters:[['Adresse et masque',['Un /24 correspond à 255.255.255.0.','La première adresse désigne le réseau, la dernière la diffusion.']],['Passerelle et DNS',['La passerelle permet de sortir du réseau.','Le DNS traduit les noms.']],['VLAN (type Cisco IOS)',['switchport mode access','switchport access vlan 20','switchport mode trunk pour un lien multi-VLAN.','no shutdown active une interface.']]]},
routing:{name:'Routage',hints:['Repérez toutes les routes qui correspondent.','Gardez le préfixe le plus long.','0.0.0.0/0 est la route par défaut.','Route statique : réseau, masque, prochain saut.'],
 chapters:[['La table',['Chaque ligne associe un réseau à un prochain saut.']],['Préfixe le plus long',['10.1.5.20 correspond à /8, /16 et /24.','Le /24 est le plus précis : il gagne.']],['Route par défaut',['Elle sert si aucune route plus précise ne correspond.']]]},
rack:{name:'Baie serveur',hints:['Le plus lourd va en bas.','Ordre type : onduleur, stockage, serveurs.','Le réseau se place en haut : pare-feu, switch, brassage.'],
 chapters:[['Stabilité',['Les équipements lourds en bas abaissent le centre de gravité.']],['Disposition type',['Onduleur et stockage en bas.','Serveurs au milieu.','Réseau et brassage en haut.']],['Sécurité',['Suivez les notices et les consignes électriques.','Portez les charges lourdes à deux ou avec un lève-serveur.']]]},
install:{name:'Installation de baie',hints:['On planifie avant de toucher au matériel.','Fixer la baie, puis les rails, puis les équipements.','On étiquette avant le contrôle final, et on documente à la fin.'],
 chapters:[['Préparer',['Vérifiez plan, alimentation et refroidissement.','Stabilisez la baie et reliez-la à la terre.']],['Monter et câbler',['Posez les rails puis les équipements.','Séparez courant et réseau, étiquetez.']],['Valider',['Mettez sous tension et contrôlez.','Mettez à jour la documentation.']]]},
interview:{name:'Entretien',hints:['Présent, passé, projet.','Un exemple : situation, tâche, action, résultat.','Dites « voici comment je chercherais » plutôt qu\'inventer.'],
 chapters:[['Se présenter',['Qui vous êtes aujourd\'hui.','Votre parcours.','Pourquoi ce poste.']],['Prouver',['Une qualité sans exemple convainc peu.','Racontez ce que vous avez fait.']],['Conclure',['Posez une question sur le poste.','Remerciez.']]]}};
function aid(key){const L=LESSONS[key],box=el('div','','assist'),tip=el('div','','box');let i=0;tip.hidden=true;tip.setAttribute('role','status');
 const b=btn('Assistant : un indice',()=>{tip.hidden=false;tip.textContent='Indice '+(i%L.hints.length+1)+'/'+L.hints.length+' : '+L.hints[i%L.hints.length];i++});
 box.append(b,tip,btn('Voir le cours vidéo (quitte la partie)',()=>lesson(key,0)));app.append(box)}
function library(){screen('Cours vidéo');app.append(el('p','Vidéos sans son, texte à l\'écran.'));
 Object.keys(LESSONS).forEach(k=>app.append(btn('▶ '+LESSONS[k].name,()=>lesson(k,0))));app.append(back())}
function lesson(key,c){const L=LESSONS[key];screen(L.name);
 const v=el('video','','course');v.controls=true;v.muted=true;v.playsInline=true;v.preload='auto';v.poster='videos/'+key+'.jpg';v.src='videos/'+key+'.mp4';
 v.setAttribute('aria-label','Cours vidéo : '+L.name);
 const go=j=>{const seek=()=>{v.currentTime=VIDEOS[key][j];const p=v.play();if(p)p.catch(()=>{})};v.readyState?seek():v.addEventListener('loadedmetadata',seek,{once:true})};
 app.append(v,el('h3','Chapitres'));
 L.chapters.forEach((ch,j)=>app.append(btn((j+1)+'. '+ch[0],()=>go(j))));
 const text=el('details','','transcript');text.append(el('summary','Lire le texte du cours'));
 L.chapters.forEach(ch=>text.append(el('p',ch[0]+' : '+ch[1].join(' '))));
 app.append(text,btn('Tous les cours',library),back());if(c)go(c)}
// Branchement sur les écrans existants
const home=document.getElementById('home');home.onclick=()=>{menu();scrollTo(0,0)};
const _screen=screen;screen=t=>{_screen(t);home.hidden=t==='Quartier général'};
const _ports=ports;ports=()=>{_ports();aid('ports')};
const _order=order;order=n=>{_order(n);aid('incident')};
const _phish=phish;phish=(l,i,s)=>{_phish(l,i,s);if(i<l.length)aid('phish')};
const _mission=mission;mission=(name,t,r,i,s)=>{_mission(name,t,r,i,s);if(i<r.length)aid(name==='Routage'?'routing':'config')};
const _sequence=sequence;sequence=(name,t,h,s,v)=>{_sequence(name,t,h,s,v);aid(v?'rack':'install')};
const _oral=oral;oral=()=>{_oral();aid('interview')};
const _menu=menu;menu=()=>{_menu();const first=app.children[1];app.insertBefore(btn('▶ Section cours vidéo',library),first)};
menu();
