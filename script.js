// [question, bonne réponse, [mauvaises], explication]
const LEVELS={
"Niveau 1 · Recrue":[
["Quel port utilise HTTP par défaut ?","80",["443","25","53"],"HTTPS utilise 443."],
["Que signifie LAN ?","Réseau local",["Réseau mondial","Pare-feu","Mot de passe"],"Local Area Network."],
["Quel appareil relie des réseaux IP différents ?","Un routeur",["Un écran","Un clavier","Un onduleur"],"Le routeur achemine les paquets entre réseaux."],
["Que teste d'abord la commande ping ?","La joignabilité d'une machine",["La force d'un mot de passe","La taille du disque","La version du BIOS"],"Un pare-feu peut toutefois bloquer la réponse."],
["Laquelle est une adresse IPv4 privée ?","192.168.1.10",["8.8.8.8","1.1.1.1","200.10.10.1"],"192.168.0.0/16 est réservé aux réseaux privés."],
["À quoi sert une sauvegarde ?","Restaurer des données perdues",["Accélérer le réseau","Bloquer le spam","Attribuer des IP"],"Il faut aussi tester la restauration."],
["Que signifie MFA ?","Authentification à plusieurs facteurs",["Mise à jour automatique","Pare-feu matériel","Fichier chiffré"],"Un mot de passe volé ne suffit alors plus."],
["Quel est le meilleur mot de passe ?","Une longue phrase unique",["123456","Votre date de naissance","Le nom du service"],"Longueur et unicité comptent."],
["Vous quittez votre poste un instant. Que faire ?","Verrouiller la session",["Éteindre l'écran seulement","Laisser ouvert","Demander à un inconnu de surveiller"],"Sous Windows : touche Windows + L."],
["Que fait le service DNS ?","Il traduit un nom en adresse IP",["Il attribue les mots de passe","Il chiffre le disque","Il filtre les virus"],"DNS associe les noms aux adresses IP."],
["Quel service distribue automatiquement les adresses IP ?","DHCP",["DNS","FTP","SMTP"],"DHCP fournit l'adresse, le masque, la passerelle et le DNS."],
["L'authentification sert à…","Prouver son identité",["Définir ses droits","Sauvegarder les données","Segmenter le réseau"],"Les droits relèvent de l'autorisation."],
["Quelle commande Windows affiche la configuration IP détaillée ?","ipconfig /all",["ping /all","netstat -r","hostname"],"ipconfig /all montre notamment les serveurs DNS."],
["Un e-mail urgent avec pièce jointe inattendue : que faire ?","Ne pas ouvrir et signaler",["Ouvrir pour vérifier","Le transférer aux collègues","Répondre avec son mot de passe"],"En cas de doute, on n'ouvre rien et on signale."],
["Qu'est-ce qu'un VLAN ?","Un réseau local segmenté logiquement",["Un antivirus","Un câble réseau","Un type de mot de passe"],"Il sépare logiquement un réseau physique."]],
"Niveau 2 · Agent":[
["Combien d'hôtes utilisables dans un réseau /24 ?","254",["256","255","128"],"256 adresses, moins réseau et diffusion."],
["Quel port utilise SSH par défaut ?","22",["23","21","25"],"23 correspond à Telnet."],
["Quel port utilise RDP par défaut ?","3389",["443","445","110"],"445 correspond à SMB."],
["Quel objet applique des réglages aux postes d'un domaine ?","Une stratégie de groupe (GPO)",["Un bail DHCP","Un enregistrement MX","Un câble croisé"],"Les GPO se lient aux sites, domaines et unités d'organisation."],
["À quoi sert l'enregistrement MX ?","Désigner les serveurs de messagerie",["Nommer une imprimante","Chiffrer le web","Attribuer une IP"],"MX : Mail Exchanger."],
["Que fait un IDS ?","Il détecte et signale des activités suspectes",["Il imprime les logs","Il remplace les sauvegardes","Il distribue les IP"],"Un IPS peut en plus bloquer."],
["Une adresse en 169.254.x.x sur un poste Windows indique souvent…","L'absence de réponse d'un serveur DHCP",["Un VPN actif","Un DNS parfait","Un disque plein"],"C'est une adresse automatique (APIPA)."],
["Quelle commande affiche le chemin vers une destination sous Windows ?","tracert",["ipconfig","whoami","tasklist"],"Sous Linux : traceroute."],
["Quel événement signale la création d'un compte utilisateur ?","4720",["4625","4624","1102"],"À surveiller si elle est inattendue."],
["L'accès à un serveur marche par IP mais pas par nom. Première piste ?","La résolution DNS",["La carte graphique","Le disque plein","L'écran"],"Testez avec nslookup."],
["Quel événement Windows signale un échec de connexion ?","4625",["4624","4720","1102"],"4624 : réussite. 4625 : échec."],
["Quel protocole d'authentification est utilisé par défaut dans un domaine Active Directory ?","Kerberos",["Telnet","SNMP","ARP"],"NTLM reste utilisé dans certains cas."],
["Quel principe limite chacun aux droits nécessaires ?","Moindre privilège",["Haute disponibilité","Redondance","Transparence"],"On réduit ainsi les dégâts d'un compte compromis."],
["Quel port utilise HTTPS par défaut ?","443",["80","22","3389"],"80 : HTTP, 22 : SSH, 3389 : RDP."],
["Rançongiciel détecté sur un poste : première action ?","L'isoler du réseau",["Payer","Formater sans prévenir","Redémarrer plusieurs fois"],"Isoler, alerter, préserver les preuves."]],
"Niveau 3 · Expert":[
["Quel port utilise LDAPS par défaut ?","636",["389","88","135"],"389 : LDAP. 88 : Kerberos."],
["Que permet souvent une attaque « Pass-the-Hash » ?","S'authentifier avec une empreinte NTLM volée",["Casser un câble","Effacer le DNS public","Changer une adresse MAC"],"Défenses : limiter les comptes administrateurs, LAPS, segmentation."],
["Quel compte du domaine permet de forger un « Golden Ticket » s'il est compromis ?","krbtgt",["invité","un compte d'imprimante","DHCP"],"Son mot de passe se réinitialise deux fois, de façon maîtrisée."],
["À quoi sert LAPS ?","Gérer un mot de passe administrateur local unique par machine",["Router les VLAN","Filtrer le spam","Sauvegarder l'AD"],"Cela freine la propagation latérale."],
["Dans le chiffrement asymétrique, avec quoi chiffre-t-on un message destiné à Alice ?","La clé publique d'Alice",["La clé privée d'Alice","Son mot de passe Wi-Fi","Votre adresse IP"],"Seule la clé privée d'Alice le déchiffre."],
["Une fonction de hachage sert surtout à…","Vérifier l'intégrité",["Compresser une vidéo","Attribuer une IP","Déchiffrer un message"],"Elle n'est pas conçue pour être inversée."],
["La règle de sauvegarde 3-2-1 signifie…","3 copies, 2 supports, 1 hors site",["3 mots de passe, 2 comptes, 1 poste","3 jours, 2 heures, 1 minute","3 pare-feu, 2 VLAN, 1 DNS"],"Une copie hors ligne protège aussi des rançongiciels."],
["Le protocole 802.1X sert à…","Contrôler l'accès au réseau par authentification",["Chiffrer les disques","Nommer les machines","Envoyer des e-mails"],"Il s'appuie souvent sur un serveur RADIUS."],
["Le « Kerberoasting » vise surtout…","Les mots de passe de comptes de service ayant un SPN",["Les câbles réseau","Les baux DHCP","Les imprimantes sans pilote"],"Défense : mots de passe longs ou comptes gMSA, et surveillance."],
["Quel enregistrement DNS publie les serveurs autorisés à envoyer les e-mails d'un domaine ?","SPF (enregistrement TXT)",["A","PTR","CNAME"],"DKIM signe, DMARC définit la politique."],
["Événement Windows 1102 :","Le journal de sécurité a été effacé",["Une connexion réussie","Un nouveau compte créé","Une mise à jour installée"],"C'est un signal à examiner de près."],
["Quel écart d'heure Kerberos tolère-t-il par défaut dans Active Directory ?","5 minutes",["1 heure","24 heures","10 secondes"],"Au-delà, l'authentification Kerberos échoue."],
["Des postes de deux VLAN doivent communiquer. Que faut-il ?","Un routage inter-VLAN, avec filtrage",["Un simple câble en plus","Désactiver le DNS","Le même mot de passe"],"Le filtrage conserve l'intérêt de la segmentation."],
["Pourquoi éviter d'éteindre tout de suite un poste compromis ?","La mémoire vive contient des preuves volatiles",["Cela efface le BIOS","Cela supprime le VLAN","Cela change l'adresse MAC"],"Isolez-le et suivez les consignes de l'équipe sécurité."]],
"Entretien · Motivation":[
["« Présentez-vous. » Quelle structure choisir ?","Présent, passé, projet",["Enfance détaillée","Liste de loisirs","Salaire souhaité"],"Visez environ une minute."],
["Vous ignorez la réponse à une question technique. Que faire ?","Le dire et expliquer comment vous chercheriez",["Inventer","Rester muet","Critiquer la question"],"La méthode compte."],
["Comment parler d'un défaut ?","Un vrai défaut, un exemple et un progrès",["« Je n'en ai pas »","« Trop perfectionniste », sans plus","Critiquer un ancien collègue"],"Montrez ce que vous faites pour progresser."],
["Que préparer sur l'employeur ?","Ses missions publiques et le poste visé",["La vie privée du recruteur","Des rumeurs","Rien"],"Reliez une mission à vos compétences."],
["Comment prouver une qualité ?","Avec une situation vécue et son résultat",["En la répétant","En parlant plus fort","Avec un adjectif de plus"],"Situation, tâche, action, résultat."],
["On demande un détail confidentiel d'une ancienne mission. Que faire ?","Expliquer que c'est confidentiel et rester général",["Tout raconter","Montrer des documents","Inventer un secret"],"La discrétion est une preuve en soi."]]};
const app=document.getElementById('app');
const el=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const btn=(x,f)=>{const b=el('button',x);b.onclick=f;return b};
let timer=null;
function screen(title){clearInterval(timer);app.replaceChildren(el('h2',title))}
const back=()=>{const b=btn('← Retour au QG',menu);b.hidden=true;return b};
function best(key,val){let b=0;try{b=Number(localStorage.getItem(key))||0;if(val>b){b=val;localStorage.setItem(key,val)}}catch(e){b=Math.max(b,val)}return b}
function menu(){screen('Quartier général');
 app.append(btn('Mon évolution',progress));
 app.append(el('h3','Quiz'));Object.keys(LEVELS).forEach(n=>app.append(btn(n+' ('+LEVELS[n].length+' questions)',()=>play(n,mix(LEVELS[n]),0,0))));
 app.append(el('h3','Mini-jeux'),btn('Décodeur de ports (45 secondes)',ports),btn('Intervention : remettre les étapes en ordre',()=>order(0)),btn('Détecteur de hameçonnage',()=>phish(mix(MAILS),0,0)));
 labs();
 app.append(el('h3','Entretien'),btn('Interrogatoire chronométré (60 s)',oral),btn('Astuces pour l\'entretien',tips))}
function play(n,qs,i,score){
 if(i===qs.length){record(n,score,qs.length);screen('Rapport de mission');app.append(el('div',n+' : '+score+' / '+qs.length+'. Record : '+best('q:'+n,score),'box'),btn('Recommencer',()=>play(n,mix(LEVELS[n]),0,0)),back());return}
 const [q,good,bad,why]=qs[i];screen(q);
 app.prepend(el('p',n+' · '+(i+1)+'/'+qs.length+' · Score '+score));
 const all=mix([good,...bad]).map(a=>{const b=btn(a,()=>{
  const win=a===good;if(win)score++;
  all.forEach(o=>{o.disabled=true;if(o.textContent===good){o.className='ok';o.textContent='✓ '+good}});
  if(!win){b.className='ko';b.textContent='✗ '+a}
  const next=btn(i+1===qs.length?'Voir le résultat':'Question suivante',()=>play(n,qs,i+1,score));
  app.append(el('div',(win?'Bonne réponse. ':'Raté. ')+why,'box'),next,back());next.focus()});return b});
 app.append(...all)}
const PORTS=[['HTTP','80'],['HTTPS','443'],['SSH','22'],['DNS','53'],['RDP','3389'],['SMTP','25'],['FTP (contrôle)','21'],['LDAP','389'],['LDAPS','636'],['Kerberos','88'],['SMB','445'],['Telnet','23']];
function ports(){screen('Décodeur de ports');let score=0,t=45;
 const info=el('p'),zone=el('div');const show=()=>info.textContent='Temps : '+t+' s · Score : '+score;
 const ask=(msg)=>{const [name,p]=mix(PORTS)[0];zone.replaceChildren(el('p',msg||''),el('h3','Port par défaut de '+name+' ?'),...mix([p,...mix(PORTS.filter(x=>x[1]!==p)).slice(0,3).map(x=>x[1])]).map(a=>btn(a,()=>{if(a===p)score++;show();ask(a===p?'✓ Correct':'✗ '+name+' : '+p)})))};
 app.append(info,zone,back());show();ask();
 timer=setInterval(()=>{t--;show();if(t<=0){clearInterval(timer);record('Décodeur de ports',score,null);zone.replaceChildren(el('div','Terminé : '+score+' points. Record : '+best('ports',score),'box'),btn('Rejouer',ports))}},1000)}
const CASES=[['Rançongiciel sur un poste',['Isoler le poste du réseau','Alerter le responsable et la sécurité','Préserver les preuves et mesurer la propagation','Fermer la porte d\'entrée','Restaurer depuis une sauvegarde saine','Rédiger le retour d\'expérience']],
['Panne : un serveur ne répond plus par son nom',['Constater et reproduire le problème','Tester la résolution avec nslookup','Vérifier la configuration et le cache du poste','Contrôler l\'enregistrement sur le serveur DNS','Corriger puis retester','Documenter']],
['Compte utilisateur suspect',['Vérifier l\'alerte','Désactiver le compte et fermer les sessions','Sauvegarder les journaux','Analyser les accès effectués','Réinitialiser les accès et corriger la faille','Rendre compte et documenter']]];
function order(n){const [title,steps]=CASES[n];screen(title);let k=0,err=0;const done=el('ol'),msg=el('p','Touchez les étapes dans le bon ordre (ordre type).');msg.setAttribute('role','status');
 app.append(msg,done);mix(steps).forEach(s=>{const b=btn(s,()=>{if(s===steps[k]){k++;done.append(el('li',s));b.remove();msg.textContent='✓ Correct';if(k===steps.length){record('Intervention : '+title,Math.max(0,steps.length-err),steps.length);msg.textContent='Mission réussie, erreurs : '+err;app.append(btn('Scénario suivant',()=>order((n+1)%CASES.length)))}}else{err++;msg.textContent='✗ Pas encore cette étape.'}});app.append(b)});app.append(back())}
const MAILS=[['De : support@micros0ft-securite.example. « Votre compte expire dans 1 h, cliquez ici. »',true,'Domaine imité et urgence.'],
['Votre responsable confirme en réunion qu\'il envoie le planning ; le message arrive de son adresse habituelle, sans lien ni demande sensible.',false,'Contexte attendu et aucune demande risquée. Restez attentif.'],
['« Le directeur : achetez vite des cartes cadeaux et envoyez-moi les codes, ne dites rien. »',true,'Urgence, secret et paiement inhabituel.'],
['Facture inattendue en pièce jointe « facture.pdf.exe ».',true,'Double extension : c\'est un programme.'],
['Un collègue de l\'informatique demande votre mot de passe par e-mail.',true,'Un mot de passe ne se communique pas.'],
['Invitation à une formation annoncée la veille sur l\'intranet, à consulter sur l\'intranet, sans lien dans le message.',false,'Vérifiable par un canal connu, sans lien.']];
function phish(list,i,score){if(i===list.length){record('Hameçonnage',score,list.length);screen('Bilan');app.append(el('div',score+' / '+list.length,'box'),btn('Rejouer',()=>phish(mix(MAILS),0,0)),back());return}
 const [text,bad,why]=list[i];screen('Message '+(i+1)+'/'+list.length);app.append(el('div',text,'box'));
 const bs=[['Suspect',true],['Plutôt légitime',false]].map(([l,v])=>btn(l,()=>{const win=v===bad;if(win)score++;bs.forEach(b=>b.disabled=true);app.append(el('div',(win?'✓ ':'✗ ')+why,'box'),btn('Suivant',()=>phish(list,i+1,score)))}));
 app.append(...bs,back())}
const ORAL=['Présentez-vous.','Pourquoi voulez-vous nous rejoindre ?','Pourquoi cette reconversion ?','Parlez-moi de votre laboratoire Active Directory.','Quel est votre principal défaut ?','Racontez une situation sous pression.','Un collègue enfreint une règle de sécurité : que faites-vous ?','Comment vous tenez-vous à jour ?','Racontez un échec et ce que vous en avez tiré.','Pourquoi vous plutôt qu\'un autre ?','Comment gardez-vous une information confidentielle ?','Avez-vous des questions ?'];
function oral(){const q=mix(ORAL)[0];screen(q);let t=60;const c=el('div','Répondez à voix haute : 60 s','box');
 app.append(c,btn('Démarrer le chrono',e=>{e.target.disabled=true;timer=setInterval(()=>{t--;c.textContent=t>0?t+' s':'Temps écoulé. Concluez.';if(t<=0)clearInterval(timer)},1000)}),el('p','Auto-évaluation : réponse claire ? exemple concret ? lien avec le poste ?'),btn('Autre question',oral),back())}
const TIPS=[['Avant','Relisez l\'offre, les missions publiques et votre CV. Préparez trois exemples vécus.'],['Présentation','Présent, passé, projet, en une minute environ.'],['Exemples','Situation, tâche, action, résultat.'],['Technique','Dites votre hypothèse, vos vérifications, votre action, puis le compte rendu.'],['Si vous ne savez pas','« Je ne sais pas, mais voici comment je chercherais. »'],['Honnêteté','Ne gonflez rien : chaque ligne du CV peut être creusée.'],['Discrétion','Restez discret sur vos candidatures sensibles, surtout en ligne.'],['Le jour J','Arrivez en avance, apportez les documents demandés, suivez les consignes sur le téléphone.'],['À demander','« À quoi ressemblent les premiers mois sur ce poste ? »']];
function tips(){screen('Astuces d\'entretien');TIPS.forEach(([h,t])=>{const d=el('div','','box');d.append(el('strong',h),el('div',t));app.append(d)});app.append(back())}
menu();
