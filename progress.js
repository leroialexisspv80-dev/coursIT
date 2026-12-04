const HKEY='operation:sessions';
let sessions=[];
try{const v=JSON.parse(localStorage.getItem(HKEY));if(Array.isArray(v))sessions=v}catch(e){}
function store(){try{localStorage.setItem(HKEY,JSON.stringify(sessions))}catch(e){}}
function rate(list){const r=list.filter(x=>x.max);return r.length?Math.round(100*r.reduce((a,x)=>a+x.score,0)/r.reduce((a,x)=>a+x.max,0))+' %':'–'}
function counters(){document.getElementById('pts').textContent=sessions.reduce((a,x)=>a+x.score,0);document.getElementById('nb').textContent=sessions.length;document.getElementById('rate').textContent=rate(sessions)}
function record(mode,score,max){sessions.push({mode,score,max,date:Date.now()});sessions=sessions.slice(-200);store();counters()}
function progress(){screen('Mon évolution');
 if(!sessions.length){app.append(el('div','Aucune session terminée. Lancez une mission !','box'),back());return}
 const rated=sessions.filter(x=>x.max).slice(-20);
 if(rated.length){const chart=el('div','','chart');chart.setAttribute('role','img');chart.setAttribute('aria-label','Réussite des dernières sessions : '+rated.map(x=>Math.round(100*x.score/x.max)+' %').join(', '));
  rated.forEach(x=>{const bar=el('i');bar.style.height=Math.max(3,100*x.score/x.max)+'%';chart.append(bar)});
  app.append(el('h3','Réussite (%) des 20 dernières sessions notées'),chart)}
 app.append(el('h3','Historique'));
 sessions.slice(-15).reverse().forEach(x=>{const prev=sessions.filter(y=>y.mode===x.mode&&y.date<x.date).pop();
  const diff=prev?x.score-prev.score:null;
  app.append(el('div',new Date(x.date).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'})+' · '+x.mode+' : '+x.score+(x.max?' / '+x.max:' pts')+(diff===null?'':' ('+(diff>0?'+':'')+diff+')'),'box'))});
 const reset=btn('Effacer mon historique',()=>{if(reset.dataset.sure){sessions=[];store();counters();progress()}else{reset.dataset.sure=1;reset.textContent='Toucher encore pour confirmer'}});
 app.append(reset,back())}
counters();
