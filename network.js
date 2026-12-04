(()=>{const c=document.getElementById('net'),g=c.getContext('2d');if(!g)return;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,LABELS=['SRV-AD','DNS','DHCP','FW','VLAN 10','VLAN 20','SWITCH','ROUTEUR','PC','SAUVEGARDE'];
let w,h,nodes=[],links=[],t=0,last=0;
function build(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);
 const cols=Math.max(3,Math.round(w/190)),rows=Math.max(4,Math.round(h/170));nodes=[];links=[];
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const i=nodes.length;nodes.push({x:(x+.25+Math.random()*.5)*w/cols,y:(y+.25+Math.random()*.5)*h/rows,l:LABELS[i%LABELS.length]});
  if(x)links.push([i-1,i]);if(y&&(x+y)%2===0)links.push([i-cols,i])}draw()}
function draw(){g.clearRect(0,0,w,h);g.font='10px monospace';
 links.forEach(([a,b],i)=>{const p=nodes[a],q=nodes[b];g.strokeStyle='#7dff9b33';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,p.y);g.lineTo(q.x,q.y);g.stroke();
  if(i%3===0){const k=(t+i*.17)%1,l1=Math.abs(q.x-p.x),l2=Math.abs(q.y-p.y),s=k*(l1+l2);g.fillStyle='#7dff9b';g.fillRect((s<l1?p.x+(q.x-p.x)*s/(l1||1):q.x)-2,(s<l1?p.y:p.y+(q.y-p.y)*(s-l1)/(l2||1))-2,5,5)}});
 nodes.forEach(n=>{g.fillStyle='#0f1a15';g.strokeStyle='#7dff9b88';g.fillRect(n.x-13,n.y-9,26,18);g.strokeRect(n.x-13,n.y-9,26,18);g.fillStyle='#7dff9b88';g.fillRect(n.x-8,n.y-1,3,3);g.fillRect(n.x-2,n.y-1,3,3);g.fillText(n.l,n.x-13,n.y+22)})}
function loop(now){if(now-last>50){t+=.006;last=now;draw()}requestAnimationFrame(loop)}
let pending;addEventListener('resize',()=>{clearTimeout(pending);pending=setTimeout(build,200)});
build();if(!still)requestAnimationFrame(loop)})();
