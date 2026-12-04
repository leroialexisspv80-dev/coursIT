// Mini-jeux : configuration, routage, baie serveur (scénarios fictifs)
function mission(name,title,rounds,i,score){
 if(i===rounds.length){record(name,score,rounds.length);screen('Bilan : '+name);app.append(el('div',score+' / '+rounds.length+'. Record : '+best('lab:'+name,score),'box'),btn('Rejouer',()=>mission(name,title,rounds,0,0)),back());return}
 const [context,q,good,bad,why]=rounds[i];screen(title+' '+(i+1)+'/'+rounds.length);
 app.append(el('pre',context,'term-box'),el('h3',q));
 const all=mix([good,...bad]).map(a=>{const b=btn(a,()=>{const win=a===good;if(win)score++;
  all.forEach(o=>{o.disabled=true;if(o.textContent===good)o.className='ok'});if(!win)b.className='ko';
  app.append(el('div',(win?'✓ Correct. ':'✗ Réponse : '+good+'. ')+why,'box'),btn('Suivant',()=>mission(name,title,rounds,i+1,score)))});return b});
 app.append(...all,back())}
const PC='Réseau : 192.168.20.0/24\nRouteur : 192.168.20.254\nContrôleur de domaine + DNS : 192.168.20.10\nPlage DHCP : .100 à .200';
const CONFIG=[
 [PC,'Adresse IP fixe pour une imprimante ?','192.168.20.50',['192.168.20.150','192.168.20.254','192.168.20.255'],'Elle est libre et hors plage DHCP.'],
 [PC,'Quel masque ?','255.255.255.0',['255.255.0.0','255.0.0.0','255.255.255.255'],'/24 correspond à 255.255.255.0.'],
 [PC,'Quelle passerelle ?','192.168.20.254',['192.168.20.10','192.168.20.0','192.168.1.1'],'C\'est l\'adresse du routeur sur ce réseau.'],
 [PC,'Quel DNS pour joindre le domaine ?','192.168.20.10',['8.8.8.8','192.168.20.100','255.255.255.0'],'Le poste doit utiliser le DNS qui connaît le domaine.'],
 ['Switch (syntaxe de type Cisco IOS)\nPort Gi0/5 : poste de la comptabilité, VLAN 20','Quelle commande affecte le port au VLAN ?','switchport access vlan 20',['ip vlan 20','switchport trunk vlan','vlan port 5'],'Le port est aussi placé en mode access.'],
 ['Switch (syntaxe de type Cisco IOS)\nLien vers un autre switch, plusieurs VLAN','Quel mode pour ce port ?','switchport mode trunk',['switchport mode access','shutdown','ip address dhcp'],'Un trunk transporte plusieurs VLAN étiquetés.'],
 ['Routeur (syntaxe de type Cisco IOS)\nInterface configurée mais « administratively down »','Quelle commande l\'active ?','no shutdown',['enable port','start interface','reload'],'À saisir dans la configuration de l\'interface.']];
const TABLE='TABLE DE ROUTAGE\n10.0.0.0/8     -> R1\n10.1.0.0/16    -> R2\n10.1.5.0/24    -> R3\n0.0.0.0/0      -> R4';
const WHY='La route au préfixe le plus long qui correspond l\'emporte.';
const hop=(ip,r)=>[TABLE+'\n\nPaquet pour : '+ip,'Vers quel routeur ?',r,['R1','R2','R3','R4'].filter(x=>x!==r),WHY];
const ROUTES=[hop('10.1.5.20','R3'),hop('10.1.9.1','R2'),hop('10.200.3.4','R1'),hop('8.8.8.8','R4'),hop('10.1.6.5','R2'),hop('192.168.1.1','R4'),
 ['Routeur A doit atteindre 192.168.30.0/24\nProchain saut : 10.0.0.2\n(syntaxe de type Cisco IOS)','Quelle route statique ?','ip route 192.168.30.0 255.255.255.0 10.0.0.2',['ip route 10.0.0.2 255.255.255.0 192.168.30.0','route 192.168.30.0 trunk','ip gateway 192.168.30.0'],'Ordre : réseau, masque, prochain saut.']];
const RACK=['Onduleur (lourd)','Baie de stockage','Serveur de virtualisation','Serveur contrôleur de domaine','Pare-feu / routeur','Switch','Panneau de brassage'];
const INSTALL=['Vérifier le plan, l\'alimentation et le refroidissement','Fixer et stabiliser la baie, relier à la terre','Poser les rails','Monter les équipements, les plus lourds en bas','Câbler alimentation et réseau en les séparant','Étiqueter les câbles','Mettre sous tension et contrôler','Mettre à jour la documentation'];
function sequence(name,title,help,steps,visual){screen(title);let k=0,err=0;
 const msg=el('p',help),list=el('div','',visual?'rack':'steps');msg.setAttribute('role','status');app.append(msg,list);
 mix(steps).forEach(s=>{const b=btn(s,()=>{if(s!==steps[k]){err++;msg.textContent='✗ Pas encore. Erreurs : '+err;return}
  k++;const item=el('div',(visual?'U'+k+' · ':k+'. ')+s,'unit');visual?list.prepend(item):list.append(item);b.remove();msg.textContent='✓ Installé';
  if(k===steps.length){const sc=Math.max(0,steps.length-err);record(name,sc,steps.length);msg.textContent='Mission réussie : '+sc+' / '+steps.length;app.append(btn('Rejouer',()=>sequence(name,title,help,steps,visual)))}});app.append(b)});
 app.append(back())}
function labs(){app.append(el('h3','Atelier technique'),
 btn('Configuration système et réseau',()=>mission('Configuration','Configuration',CONFIG,0,0)),
 btn('Aiguillage : routage',()=>mission('Routage','Routage',ROUTES,0,0)),
 btn('Monter la baie serveur',()=>sequence('Montage de baie','Monter la baie','Montez de bas en haut (disposition type).',RACK,true)),
 btn('Procédure d\'installation de baie',()=>sequence('Installation de baie','Installation','Choisissez les étapes dans l\'ordre (ordre type).',INSTALL,false)))}
