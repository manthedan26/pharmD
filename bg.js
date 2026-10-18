(function(){
var c=document.getElementById("bg"),x=c.getContext("2d"),W,H,P=[],M=["capsules","molecules","aurora"],m=0,rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
try{m=Math.max(0,M.indexOf(localStorage.getItem("pdc_bg")))}catch(e){}
function seed(){P=[];var n=M[m]=="molecules"?48:22;for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:7+Math.random()*14,a:Math.random()*6.28,s:.15+Math.random()*.4,v:(Math.random()-.5)*.012,k:i%3,dx:(Math.random()-.5)*.5,dy:(Math.random()-.5)*.5})}
function size(){W=c.width=innerWidth;H=c.height=innerHeight;seed();if(rm)draw()}
function cap(p){var l=p.r*.9;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.beginPath();x.arc(-l,0,p.r*.6,Math.PI/2,Math.PI*1.5);x.arc(l,0,p.r*.6,-Math.PI/2,Math.PI/2);x.closePath();x.fill();x.restore()}
function cross(p){var r=p.r*.3,L=p.r;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillRect(-r,-L,2*r,2*L);x.fillRect(-L,-r,2*L,2*r);x.restore()}
function draw(){
 x.clearRect(0,0,W,H);var mo=M[m],t=Date.now()/5000,i,j,p,q,d;
 if(mo=="aurora"){var cs=["25,194,154","20,120,200","120,90,220"];for(i=0;i<3;i++){var cx=W*(.5+.4*Math.sin(t+i*2)),cy=H*(.5+.35*Math.cos(t*.8+i*2)),g=x.createRadialGradient(cx,cy,0,cx,cy,Math.max(W,H)*.55);g.addColorStop(0,"rgba("+cs[i]+",.45)");g.addColorStop(1,"rgba("+cs[i]+",0)");x.fillStyle=g;x.fillRect(0,0,W,H)}return}
 for(i=0;i<P.length;i++){p=P[i];
  if(mo=="capsules"){x.fillStyle=p.k==0?"rgba(255,255,255,.16)":p.k==1?"rgba(255,209,102,.18)":"rgba(255,255,255,.1)";if(p.k==2)cross(p);else cap(p);p.y-=p.s;p.a+=p.v;if(p.y<-30){p.y=H+30;p.x=Math.random()*W}}
  else{p.x+=p.dx;p.y+=p.dy;if(p.x<0||p.x>W)p.dx*=-1;if(p.y<0||p.y>H)p.dy*=-1;x.fillStyle="rgba(255,255,255,.35)";x.beginPath();x.arc(p.x,p.y,2.5,0,6.3);x.fill();
   for(j=i+1;j<P.length;j++){q=P[j];d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){x.strokeStyle="rgba(255,255,255,"+(.22*(1-d/120))+")";x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}}}
}
function loop(){if(!document.hidden)draw();requestAnimationFrame(loop)}
addEventListener("resize",size);size();
document.getElementById("wp").addEventListener("click",function(){m=(m+1)%3;try{localStorage.setItem("pdc_bg",M[m])}catch(e){}seed();if(rm)draw()});
if(!rm)loop();
})();
