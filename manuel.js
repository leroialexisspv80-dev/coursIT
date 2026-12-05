// Cours détaillés système et réseau. S = [titre, [points], commandes facultatives]. Q = [question, bonne, [fausses], explication]
const MANUEL=[
{d:'Réseau',t:'Modèles OSI et TCP/IP',goal:'Situer une panne dans la bonne couche.',
s:[['Les 7 couches OSI',['1 Physique : câbles, signaux.','2 Liaison : trames, adresses MAC, switch.','3 Réseau : paquets, adresses IP, routeur.','4 Transport : TCP et UDP, ports.','5 Session, 6 Présentation, 7 Application : le service rendu à l\'utilisateur.']],
['TCP/IP en 4 couches',['Accès réseau (OSI 1-2), Internet (3), Transport (4), Application (5-7).']],
['TCP ou UDP',['TCP établit une connexion (SYN, SYN-ACK, ACK) et retransmet les pertes.','UDP envoie sans garantie : plus léger, utile pour la voix, la vidéo, le DNS.']],
['Méthode de dépannage',['Partir du bas : câble, voyants, adresse IP, passerelle, DNS, puis application.'],'ping 127.0.0.1\nping <passerelle>\nping <adresse distante>\nnslookup <nom>']],
trap:'Un ping qui échoue ne prouve pas que la machine est éteinte : un pare-feu peut bloquer ICMP.',oral:'« Je vérifie couche par couche, du physique vers l\'application. »',
q:[['À quelle couche travaille un routeur ?','Couche 3',['Couche 1','Couche 7'],'Il achemine des paquets IP.'],['Quel protocole garantit la livraison ?','TCP',['UDP','ARP'],'TCP accuse réception et retransmet.'],['Un switch classique utilise quelle adresse ?','L\'adresse MAC',['Le nom DNS','Le numéro de port TCP'],'Il commute des trames en couche 2.']]},
{d:'Réseau',t:'Adressage IP et sous-réseaux',goal:'Lire une configuration IP et découper un réseau.',video:'subnet',go:['S\'exercer aux sous-réseaux',()=>subnets()],
s:[['Adresses privées',['10.0.0.0/8','172.16.0.0/12','192.168.0.0/16','169.254.0.0/16 : adresse automatique, souvent signe que le DHCP n\'a pas répondu.']],
['Masque et préfixe',['/24 = 255.255.255.0, 254 hôtes.','Hôtes = 2^(32 - préfixe) - 2.','La première adresse désigne le réseau, la dernière la diffusion.']],
['Exemple',['192.168.10.77/26 : pas de 64, réseau .64, diffusion .127, hôtes .65 à .126.']],
['IPv6',['128 bits, notation hexadécimale.','fe80::/10 : adresse de lien local.','::1 : boucle locale.']],
['Vérifier',['Contrôler adresse, masque, passerelle et DNS.'],'ipconfig /all        (Windows)\nip address           (Linux)\nip route             (Linux)']],
trap:'Deux machines avec des masques incohérents peuvent communiquer dans un sens seulement.',oral:'Donnez le calcul à voix haute : bits d\'hôtes, pas, réseau, diffusion.',
q:[['Combien d\'hôtes en /27 ?','30',['32','62'],'2^5 - 2.'],['Que signale souvent une adresse 169.254.x.x ?','Aucune réponse du DHCP',['Un DNS en panne','Une adresse publique'],'Le poste s\'est attribué une adresse automatique.'],['Quelle adresse est privée ?','172.20.1.5',['172.40.1.5','8.8.8.8'],'La plage va de 172.16 à 172.31.']]},
{d:'Réseau',t:'Ports et protocoles',goal:'Reconnaître un service à son port.',video:'ports',go:['Jouer au décodeur de ports',()=>ports()],
s:[['Web et administration',['HTTP 80, HTTPS 443.','SSH 22 (chiffré), Telnet 23 (en clair).','RDP 3389.']],
['Fichiers et messagerie',['FTP 21, SFTP passe par SSH (22).','SMB 445.','SMTP 25, soumission 587, IMAPS 993, POP3S 995.']],
['Annuaire et services',['DNS 53, DHCP 67/68 (UDP), NTP 123 (UDP).','Kerberos 88, LDAP 389, LDAPS 636.','SNMP 161.']],
['Voir les ports ouverts',['Sur vos propres machines.'],'netstat -ano         (Windows)\nss -tulpn            (Linux)\nTest-NetConnection srv-web -Port 443']],
trap:'SFTP et FTPS sont différents : SFTP repose sur SSH, FTPS ajoute TLS à FTP.',oral:'Préférez toujours la version chiffrée et dites pourquoi.',
q:[['Port de HTTPS ?','443',['80','445'],'80 est HTTP.'],['Quel protocole synchronise l\'heure ?','NTP',['SNMP','SMTP'],'Kerberos dépend d\'une heure juste.'],['Port de RDP ?','3389',['389','22'],'389 est LDAP.']]},
{d:'Réseau',t:'Commutation et VLAN',goal:'Segmenter un réseau avec des VLAN.',
s:[['Le switch',['Il apprend les adresses MAC sur chaque port.','Une destination inconnue est diffusée sur le VLAN.']],
['VLAN',['Un VLAN sépare un réseau physique en réseaux logiques.','Port access : un seul VLAN pour un poste.','Port trunk : plusieurs VLAN, étiquetés en 802.1Q.','Entre VLAN, il faut un routeur ou un switch de niveau 3.']],
['Configuration type Cisco IOS',['Exemple de port utilisateur et de lien montant.'],'vlan 20\n name RH\ninterface gi0/1\n switchport mode access\n switchport access vlan 20\ninterface gi0/24\n switchport mode trunk\nshow vlan brief'],
['Boucles et protection',['Spanning Tree évite les boucles.','Désactiver les ports inutilisés.','La sécurité de port limite les adresses MAC.']]],
trap:'Créer un VLAN ne suffit pas : il faut affecter les ports et l\'autoriser sur le trunk.',oral:'Citez l\'intérêt : isolation, sécurité, moins de diffusion.',
q:[['Quel mode pour relier deux switchs avec plusieurs VLAN ?','Trunk',['Access','Console'],'Le trunk transporte des trames étiquetées.'],['Quelle norme étiquette les VLAN ?','802.1Q',['802.11','802.3af'],'802.11 est le Wi-Fi.'],['Que faut-il pour communiquer entre deux VLAN ?','Un routage',['Un câble croisé','Un hub'],'Routeur ou switch de niveau 3.']]},
{d:'Réseau',t:'Routage',goal:'Prévoir le chemin d\'un paquet.',video:'routing',
s:[['La table de routage',['Chaque route associe un réseau à un prochain saut ou une interface.','Le préfixe le plus long l\'emporte.','0.0.0.0/0 est la route par défaut.']],
['Statique ou dynamique',['Statique : saisie à la main, simple sur un petit réseau.','Dynamique : les routeurs échangent leurs routes, par exemple avec OSPF ou BGP.']],
['NAT',['Traduit des adresses privées vers une adresse publique.','Le NAT ne remplace pas un pare-feu.']],
['Commandes',['Lire avant de modifier.'],'show ip route\nip route 10.2.0.0 255.255.0.0 10.0.0.2\ntracert <destination>      (Windows)\ntraceroute <destination>   (Linux)']],
trap:'Pensez à la route de retour : sans elle, le paquet arrive mais la réponse se perd.',oral:'Expliquez le préfixe le plus long avec un exemple.',
q:[['Quelle route gagne pour 10.1.5.20 ?','10.1.5.0/24',['10.0.0.0/8','0.0.0.0/0'],'La plus précise.'],['Rôle de la route par défaut ?','Servir si rien de plus précis ne correspond',['Bloquer le trafic','Attribuer des adresses'],'Dernier recours.'],['OSPF est un protocole de ?','Routage dynamique',['Messagerie','Chiffrement de disque'],'Les routeurs échangent leurs informations.']]},
{d:'Réseau',t:'DHCP et DNS',goal:'Dépanner l\'attribution d\'adresses et la résolution de noms.',
s:[['DHCP : 4 messages',['Discover, Offer, Request, Acknowledge.','Le serveur fournit adresse, masque, passerelle, DNS et durée de bail.','Entre réseaux différents, un relais DHCP est nécessaire.']],
['DNS : enregistrements',['A : nom vers IPv4. AAAA : vers IPv6.','CNAME : alias. MX : messagerie. PTR : adresse vers nom.','TXT : texte, notamment SPF.']],
['Dépanner',['Comparer ping par adresse et par nom.'],'ipconfig /release\nipconfig /renew\nipconfig /flushdns\nnslookup srv-fichiers']],
trap:'Une adresse fixe placée dans la plage DHCP provoque un conflit.',oral:'Racontez un diagnostic : l\'adresse répond mais pas le nom, donc je regarde le DNS.',
q:[['Quel enregistrement désigne la messagerie ?','MX',['A','PTR'],'Mail Exchanger.'],['Premier message DHCP du client ?','Discover',['Offer','Acknowledge'],'Le client cherche un serveur.'],['Commande pour vider le cache DNS Windows ?','ipconfig /flushdns',['ipconfig /renew','netsh dns off'],'Le cache local est effacé.']]},
{d:'Réseau',t:'Sécurité réseau',goal:'Filtrer, isoler et accéder à distance sans s\'exposer.',go:['Jouer au pare-feu',()=>firewall()],
s:[['Pare-feu',['Les règles sont lues dans l\'ordre.','On autorise le nécessaire et on refuse le reste.','Chaque règle doit avoir une justification.']],
['Zones',['La DMZ accueille les services exposés, séparés du réseau interne.']],
['Accès distant',['VPN : tunnel chiffré.','Double facteur pour les accès sensibles.','Pas de RDP exposé directement sur Internet.']],
['Wi-Fi',['WPA3, ou WPA2 avec un mot de passe fort.','Réseau invité isolé.']],
['Détection',['IDS : alerte. IPS : peut bloquer.','fail2ban bannit temporairement une adresse après des échecs répétés.']]],
trap:'Une règle « tout autoriser » placée en haut rend les suivantes inutiles.',oral:'Parlez de moindre privilège et de défense en profondeur.',
q:[['Où placer un serveur web public ?','En DMZ',['Dans le VLAN des postes','Sur le contrôleur de domaine'],'On l\'isole du réseau interne.'],['Différence principale d\'un IPS ?','Il peut bloquer',['Il imprime les journaux','Il attribue les IP'],'L\'IDS se limite à alerter.'],['Politique de filtrage recommandée ?','Refuser tout ce qui n\'est pas autorisé',['Tout autoriser','Autoriser selon l\'heure seulement'],'Refus par défaut.']]},
{d:'Réseau',t:'Câblage et baie serveur',goal:'Installer proprement et sans danger.',video:'rack',
s:[['Câbles',['Cuivre à paires torsadées : 100 m maximum par lien.','Fibre : longues distances, insensible aux perturbations électromagnétiques.']],
['Disposition',['Unité de hauteur : 1U = 44,45 mm.','Lourd en bas : onduleur, stockage. Réseau en haut.']],
['Énergie et air',['Respecter le sens du flux d\'air.','Répartir la charge électrique, utiliser deux alimentations quand c\'est possible.','Obturer les U vides.']],
['Documentation',['Étiqueter les deux extrémités.','Tenir à jour le plan de baie et de brassage.']]],
trap:'Les interventions électriques demandent l\'habilitation et le respect des consignes.',oral:'Insistez sur la sécurité des personnes avant le matériel.',
q:[['Longueur maximale d\'un lien Ethernet cuivre ?','100 m',['10 m','1 km'],'Au-delà, fibre ou équipement intermédiaire.'],['Où placer l\'onduleur ?','En bas',['En haut','Devant la baie'],'Il est très lourd.'],['Que vaut 1U ?','44,45 mm',['10 cm','19 pouces'],'19 pouces est la largeur.']]},
{d:'Système',t:'Administration Windows',goal:'Diagnostiquer un poste ou un serveur Windows.',
s:[['Outils',['Gestionnaire des tâches, services (services.msc), observateur d\'événements (eventvwr).','Gestion des disques (diskmgmt.msc).']],
['Droits',['Partage et NTFS se cumulent : la restriction la plus forte s\'applique par le réseau.','Travailler avec un compte standard au quotidien.']],
['Commandes PowerShell',['Lire l\'état avant d\'agir.'],'Get-Service\nRestart-Service -Name Spooler\nGet-Process\nGet-WinEvent -LogName System -MaxEvents 20\nsfc /scannow'],
['Mises à jour',['Les planifier, les tester sur un groupe pilote, prévoir un retour arrière.']]],
trap:'Get-EventLog n\'existe pas dans PowerShell 7 : utilisez Get-WinEvent.',oral:'Montrez que vous consultez les journaux avant de redémarrer.',
q:[['Où lire les journaux Windows ?','Observateur d\'événements',['Bloc-notes seulement','Gestion des disques'],'eventvwr.'],['Quel service gère la file d\'impression ?','Spooler',['DNS Client','Netlogon'],'Spouleur d\'impression.'],['Que fait sfc /scannow ?','Vérifie les fichiers système',['Formate le disque','Crée un utilisateur'],'Et tente de les réparer.']]},
{d:'Système',t:'Active Directory et stratégies de groupe',goal:'Gérer comptes, groupes et GPO.',
s:[['Les objets',['Domaine, contrôleur de domaine, unités d\'organisation, utilisateurs, ordinateurs, groupes.','Le DNS est indispensable au fonctionnement du domaine.']],
['Droits par groupes',['Méthode AGDLP : comptes dans un groupe global, placé dans un groupe local de domaine qui reçoit la permission.']],
['GPO',['Ordre d\'application : local, site, domaine, unité d\'organisation.','En cas de conflit, la dernière appliquée gagne, sauf option particulière.'],'gpupdate /force\ngpresult /r'],
['Sécurité',['Comptes d\'administration séparés.','Désactiver les comptes inutilisés.','Surveiller 4624, 4625, 4720 et 1102.']]],
trap:'Donner des droits directement à un utilisateur rend les accès impossibles à suivre.',oral:'Appuyez-vous sur votre laboratoire : ce que vous avez créé, testé et observé.',
q:[['Commande pour voir les GPO appliquées ?','gpresult /r',['gpedit /list','netstat -r'],'Résultat des stratégies.'],['Événement d\'échec de connexion ?','4625',['4624','4720'],'4624 est un succès.'],['Service indispensable à Active Directory ?','DNS',['FTP','SNMP'],'Les clients localisent les contrôleurs par DNS.']]},
{d:'Système',t:'Administration Linux',goal:'Se repérer, gérer droits et services.',
s:[['Arborescence',['/etc configuration, /var/log journaux, /home utilisateurs, /root administrateur.']],
['Droits',['r=4, w=2, x=1, pour propriétaire, groupe, autres.','640 : le propriétaire lit et écrit, le groupe lit.'],'ls -l\nchmod 640 fichier\nchown alice:rh fichier'],
['Services et journaux',['systemd gère les services.'],'systemctl status ssh\nsudo systemctl restart ssh\njournalctl -u ssh --since today\ndf -h\nfree -h'],
['Durcir SSH',['Authentification par clé.','PermitRootLogin no.','Tester la configuration et garder une session ouverte avant de redémarrer le service.'],'sudo sshd -t']],
trap:'chmod 777 donne tous les droits à tout le monde : à éviter.',oral:'Expliquez un droit chiffré comme 750.',
q:[['Que signifie 750 pour le groupe ?','Lire et exécuter',['Tout','Rien'],'5 = 4 + 1.'],['Où sont les journaux ?','/var/log',['/bin','/tmp/bin'],'Et via journalctl.'],['Commande d\'état d\'un service ?','systemctl status',['service-delete','ls -s'],'Elle montre aussi les dernières lignes.']]},
{d:'Système',t:'Virtualisation',goal:'Comprendre hyperviseurs, réseaux virtuels et instantanés.',
s:[['Hyperviseurs',['Type 1 sur le matériel : ESXi, Hyper-V, Proxmox VE.','Type 2 sur un système : VirtualBox, VMware Workstation.']],
['Réseaux virtuels',['NAT : la machine sort via l\'hôte.','Pont : elle apparaît sur le réseau local.','Interne ou isolé : idéal pour un laboratoire.']],
['Instantanés et conteneurs',['Un instantané permet de revenir en arrière avant un changement.','Il ne remplace pas une sauvegarde.','Un conteneur partage le noyau de l\'hôte.']]],
trap:'Des instantanés conservés longtemps grossissent et ralentissent la machine.',oral:'Décrivez le réseau isolé de votre laboratoire.',
q:[['Quel hyperviseur est de type 2 ?','VirtualBox',['ESXi','Proxmox VE'],'Il s\'installe sur un système.'],['Réseau adapté à un labo d\'attaque ?','Isolé',['Pont sur le réseau d\'entreprise','Wi-Fi public'],'Rien ne doit sortir.'],['Un instantané est-il une sauvegarde ?','Non',['Oui, toujours','Seulement la nuit'],'Il dépend du disque d\'origine.']]},
{d:'Système',t:'Sauvegarde et restauration',goal:'Pouvoir récupérer les données.',
s:[['Règle 3-2-1',['3 copies, 2 supports différents, 1 hors site.','Une copie hors ligne ou non modifiable protège des rançongiciels.']],
['Types',['Complète : tout.','Différentielle : depuis la dernière complète.','Incrémentale : depuis la dernière sauvegarde.']],
['Objectifs',['RPO : quantité de données qu\'on accepte de perdre.','RTO : délai accepté pour rétablir le service.']],
['Tester',['Restaurer régulièrement et noter le résultat.']]],
trap:'Un RAID protège d\'une panne de disque, pas d\'une suppression ni d\'un chiffrement.',oral:'Dites qu\'une sauvegarde non testée n\'est pas fiable.',
q:[['Que mesure le RPO ?','La perte de données acceptable',['Le prix du disque','La vitesse du réseau'],'RTO mesure le délai.'],['Le RAID remplace-t-il la sauvegarde ?','Non',['Oui','Seulement en RAID 0'],'RAID 0 n\'offre même aucune redondance.'],['Sauvegarde depuis la dernière complète ?','Différentielle',['Incrémentale','Miroir'],'L\'incrémentale part de la dernière sauvegarde.']]},
{d:'Système',t:'Journaux et réponse à incident',goal:'Réagir sans détruire les preuves.',video:'incident',go:['Chasse aux intrus',()=>hunt()],
s:[['Les étapes',['Préparer, détecter et analyser, contenir, éradiquer, rétablir, tirer les leçons.']],
['Premiers gestes',['Noter l\'heure et les faits.','Alerter selon la procédure.','Isoler sans éteindre à la hâte : la mémoire contient des indices.']],
['Journaux',['Les centraliser et synchroniser l\'heure (NTP).','Limiter qui peut les modifier.']],
['Cadre',['Signaler au responsable.','Si des données personnelles sont touchées, la violation peut devoir être notifiée à la CNIL sous 72 heures.']]],
trap:'Réinstaller immédiatement efface les traces et laisse parfois la porte d\'entrée ouverte.',oral:'Racontez votre exemple fail2ban : alerte, vérification, blocage, analyse, compte rendu.',
q:[['Premier objectif après confirmation ?','Contenir',['Communiquer sur les réseaux sociaux','Effacer les journaux'],'Empêcher la propagation.'],['Pourquoi synchroniser l\'heure ?','Corréler les événements',['Économiser le disque','Accélérer le Wi-Fi'],'La chronologie doit être fiable.'],['Qui alerter en premier ?','Le responsable ou l\'équipe sécurité',['La presse','Personne'],'Suivez la procédure.']]},
{d:'Système',t:'Support, tickets et scripts',goal:'Servir les utilisateurs et automatiser prudemment.',video:'ticket',go:['Prendre une file de tickets',()=>tickets()],
s:[['Support',['Écouter, reformuler, qualifier, prioriser.','Informer même quand la panne n\'est pas résolue.','Vérifier l\'identité avant de toucher à un compte.']],
['Scripts',['Tester sur un jeu d\'essai.','Ne jamais écrire de mot de passe dans le script.','Journaliser les actions.']],
['Exemples',['Lister des informations sans rien modifier.'],'Get-Service | Where-Object Status -eq "Stopped"\n\n#!/bin/bash\ndf -h | tail -n +2']],
trap:'Lancer en production un script trouvé en ligne sans le lire.',oral:'Montrez votre sens du service et de la confidentialité.',
q:[['Avant de réinitialiser un mot de passe ?','Vérifier l\'identité',['Le publier','Désactiver la journalisation'],'Évite l\'usurpation.'],['Où mettre un mot de passe de script ?','Dans un coffre ou un gestionnaire de secrets',['En clair dans le code','Dans le nom du fichier'],'Jamais dans le source.'],['Une bonne clôture contient ?','Cause, solution, validation',['Seulement « OK »','Le mot de passe'],'Elle sert aux prochains incidents.']]}];
const RKEY='operation:lus';let lus=[];try{const v=JSON.parse(localStorage.getItem(RKEY));if(Array.isArray(v))lus=v}catch(e){}
function manuel(){screen('Cours détaillés');app.append(el('p','Modules lus : '+MANUEL.filter(m=>lus.includes(m.t)).length+' / '+MANUEL.length));
 ['Réseau','Système'].forEach(d=>{app.append(el('h3',d));MANUEL.forEach((m,i)=>{if(m.d===d)app.append(btn((lus.includes(m.t)?'✓ ':'')+(i+1)+'. '+m.t,()=>module_(i)))})})}
function module_(i){const m=MANUEL[i];screen(m.t);const page=el('div','','panel cours');page.append(el('p','Objectif : '+m.goal));
 m.s.forEach(([h,pts,code],k)=>{const d=el('details','','chapter');d.open=k===0;const ul=el('ul');pts.forEach(p=>ul.append(el('li',p)));d.append(el('summary',h),ul);if(code)d.append(el('pre',code,'term-box'));page.append(d)});
 page.append(el('div','Piège à éviter : '+m.trap,'sheet'),el('div','En entretien : '+m.oral,'sheet'));
 if(m.video)page.append(btn('▶ Voir la vidéo',()=>lesson(m.video,0)));if(m.go)page.append(btn(m.go[0],m.go[1]));
 page.append(el('h3','Contrôle du module'));let good=0,done=0;const score=el('p');score.setAttribute('role','status');
 m.q.forEach(([q,a,bad,why],n)=>{const box=el('div','','panel');const fb=el('p');let all;
  all=mix([a,...bad]).map(x=>{const b=btn(x,()=>{const win=x===a;if(win)good++;done++;all.forEach(o=>{o.disabled=true;if(o.textContent===a)o.className='ok'});if(!win)b.className='ko';fb.textContent=(win?'✓ ':'✗ ')+why;
    if(done===m.q.length){record('Cours : '+m.t,good,m.q.length);const pass=good>=2;if(pass&&!lus.includes(m.t)){lus.push(m.t);try{localStorage.setItem(RKEY,JSON.stringify(lus))}catch(e){}}score.textContent=(pass?'✓ Module validé : ':'✗ Module à relire : ')+good+'/'+m.q.length}});return b});
  box.append(el('strong',(n+1)+'. '+q),...all,fb);page.append(box)});
 page.append(score);if(i+1<MANUEL.length)page.append(btn('Module suivant : '+MANUEL[i+1].t,()=>{module_(i+1);scrollTo(0,0)}));page.append(btn('Tous les modules',manuel));app.append(page);scrollTo(0,0)}
// Menu rangé : examen, cours, mini-jeux, quiz, ateliers techniques, entretiens
const PLAN=[['Examen',[/^Examen blanc/]],['Cours',[/^Cours détaillés/,/cours vidéo/,/^Sous-réseaux/,/^Gestion des tickets/]],
 ['Mini-jeux',[/Sentinelle/,/Terminal/,/ports/,/^Intervention/,/hameçonnage/,/^Pare-feu/,/^Chasse/]],['Quiz',[/^Niveau/,/^Réviser/]],
 ['Ateliers tech',[/^Configuration/,/^Aiguillage/,/^Monter/,/^Procédure/]],['Entretiens',[/^Interrogatoire/,/Motivation/,/^Astuces/]]];
const wrapC=fn=>(...a)=>{fn(...a);scene('config')};module_=wrapC(module_);
const _mm=menu;menu=()=>{_mm();app.querySelector(':scope>h2').after(btn('Cours détaillés (système et réseau)',manuel));
 const left=[...app.querySelectorAll(':scope>button')],nav=el('div','','chips sommaire'),out=[nav];
 const label=b=>[...b.childNodes].filter(n=>!n.classList?.contains('ico')).map(n=>n.textContent).join('');
 const section=(name,list)=>{const h=el('h3',name);nav.append(btn(name,()=>h.scrollIntoView({behavior:'smooth'})));out.push(h,...list)};
 PLAN.forEach(([name,rules])=>{const list=[];rules.forEach(r=>{for(let k=0;k<left.length;k++)if(r.test(label(left[k]))){list.push(...left.splice(k,1));k--}});section(name,list)});
 if(left.length)section('Suivi',left);
 const h2=app.querySelector(':scope>h2');app.replaceChildren(h2,...out)};
menu();
