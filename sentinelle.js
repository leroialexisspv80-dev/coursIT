// Cellule Sentinelle : console d'analyste défensive, données entièrement fictives
const MODS=['Veille','Réseau','Analyse','Défense','Rapport'];
// étape : [module, objectif, données, bonne action, [autres], tuto]
const MISSIONS=[
{name:'Mission 1 · Marée noire (hameçonnage)',steps:[
['Veille','Identifiez l\'alerte à traiter en priorité.','A1  Mise à jour antivirus réussie\nA2  Pièce jointe .exe ouverte sur PC-12\nA3  Imprimante sans papier','Traiter A2',['Traiter A1','Traiter A3'],'La Veille trie les alertes. Priorité à celle qui peut compromettre une machine : un programme exécuté.'],
['Réseau','Repérez la communication anormale de PC-12.','PC-12 -> srv-fichiers:445   (habituel)\nPC-12 -> dns-interne:53     (habituel)\nPC-12 -> 198.51.100.77:4444  toutes les 60 s','198.51.100.77:4444',['srv-fichiers:445','dns-interne:53'],'Le module Réseau montre les flux. Un contact régulier avec une adresse inconnue et un port inhabituel est suspect.'],
['Défense','Contenez la menace.','PC-12 est allumé et connecté.','Isoler PC-12 et bloquer l\'adresse',['Éteindre tout le réseau','Attendre demain'],'La Défense contient : on isole la machine touchée et on bloque le contact, sans paralyser tout le service.'],
['Analyse','Qui d\'autre a reçu le même message ?','Messagerie : « facture.pdf.exe »\nDestinataires : PC-12 (ouvert), PC-04 (non ouvert), PC-09 (supprimé)','Retirer le message et contrôler les 3 postes',['Contrôler PC-12 seulement','Répondre à l\'expéditeur'],'L\'Analyse mesure l\'étendue : tous les destinataires sont concernés.'],
['Rapport','Clôturez la mission.','Menace contenue, preuves conservées.','Rédiger chronologie, impact et actions',['Effacer les journaux','Ne rien signaler'],'Le Rapport transmet les faits : quoi, quand, impact, actions, suites.']]},
{name:'Mission 2 · Compte fantôme (annuaire)',steps:[
['Veille','Quelle alerte est la plus inquiétante ?','B1  Événement 4720 à 02:47 : compte « svc_tmp » créé\nB2  Événement 4624 à 09:01 : connexion d\'un agent\nB3  Mise à jour planifiée','Examiner B1',['Examiner B2','Examiner B3'],'4720 signale la création d\'un compte. À 2 h 47, sans demande connue, c\'est suspect.'],
['Analyse','Que montrent les journaux ensuite ?','02:48  svc_tmp ajouté au groupe Admins du domaine\n02:55  1102 : journal de sécurité effacé sur SRV-02','Élévation de droits puis effacement de traces',['Maintenance normale','Panne de disque'],'Un compte neuf devenu administrateur, puis un journal effacé (1102) : signes forts de compromission.'],
['Réseau','D\'où venait la session d\'administration ?','02:45  VPN -> compte adm_old depuis 203.0.113.9\n08:30  VPN -> a.petit depuis une adresse habituelle','Le compte adm_old via le VPN',['Le compte a.petit','L\'imprimante'],'Cherchez la session qui précède de peu la création du compte.'],
['Défense','Que faites-vous ?','svc_tmp actif, adm_old actif.','Désactiver les deux comptes, couper la session et escalader',['Renommer svc_tmp','Supprimer SRV-02'],'On neutralise les accès sans détruire les preuves, puis on escalade : un domaine compromis demande l\'équipe de réponse.'],
['Rapport','Quelle recommandation ajouter ?','Cause probable : ancien compte administrateur sans double facteur.','Supprimer les comptes inutilisés et imposer le double facteur',['Partager un compte administrateur','Désactiver la journalisation'],'Le rapport propose de fermer la porte d\'entrée.']]}];
function sentinel(){screen('Cellule Sentinelle');
 app.append(el('p','Console d\'analyste en français. Données fictives.'),el('h3','Avec tutoriel (apprendre)'));
 MISSIONS.forEach((m,i)=>app.append(btn(m.name,()=>sortie(i,true))));
 app.append(el('h3','Sans tutoriel (chrono 3 min)'));
 MISSIONS.forEach((m,i)=>app.append(btn(m.name+' · expert',()=>sortie(i,false))))}
function sortie(n,guide){const m=MISSIONS[n];let k=0,score=10,t=180,ended=false;screen(m.name);
 const status=el('p'),tabs=el('div','','chips tabs'),panel=el('div','','panel'),msg=el('p');msg.setAttribute('role','status');
 const show=()=>status.textContent='Étape '+Math.min(k+1,m.steps.length)+'/'+m.steps.length+' · Score '+score+'/10'+(guide?' · Tutoriel':' · '+t+' s');
 const lose=text=>{score=Math.max(0,score-1);msg.textContent=text;show()};
 const end=won=>{ended=true;clearInterval(timer);const final=won?score:0;record('Sentinelle : '+m.name+(guide?' (tuto)':' (expert)'),final,10);tabs.replaceChildren();
  panel.replaceChildren(el('div',(won?'Mission accomplie. ':'Temps écoulé, mission échouée. ')+'Score : '+final+'/10','box'),btn('Rejouer',()=>sortie(n,guide)),btn('Choisir une mission',sentinel));msg.textContent=''};
 const brief=()=>{const s=m.steps[k];panel.replaceChildren(el('div','Objectif : '+s[1],'box'));
  if(guide)panel.append(el('div','Tutoriel : '+s[5]+' Ouvrez le module « '+s[0]+' ».','tuto'));else panel.append(el('p','Choisissez le bon module.'))};
 const open=name=>{if(ended)return;const s=m.steps[k];if(name!==s[0]){lose('Rien d\'utile dans « '+name+' » pour cet objectif. (-1)');return}
  msg.textContent='';panel.replaceChildren(el('div','Objectif : '+s[1],'box'),el('pre',s[2],'term-box'));
  if(guide)panel.append(el('div','Tutoriel : '+s[5],'tuto'));
  mix([s[3],...s[4]]).forEach(a=>{const b=btn(a,()=>{if(ended)return;if(a!==s[3]){b.disabled=true;b.className='ko';lose('Mauvaise décision. (-1)');return}
   k++;msg.textContent='✓ Étape validée.';if(k===m.steps.length)end(true);else{brief();show()}});panel.append(b)})};
 MODS.forEach(x=>tabs.append(btn(x,()=>open(x))));
 app.append(status,tabs,msg,panel);brief();show();
 if(!guide)timer=setInterval(()=>{t--;show();if(t<=0)end(false)},1000)}
const _ms=menu;menu=()=>{_ms();app.insertBefore(btn('Cellule Sentinelle (avec ou sans tutoriel)',sentinel),app.children[1])};
menu();
