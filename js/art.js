/* Paint helpers and the cast. Everything is drawn in code: no image files. */
'use strict';
const TAU=Math.PI*2, INK='#2b1418';
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a,b)=>v<a?a:v>b?b:v;
const ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function cnv(w,h){const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const rgba=(h,a)=>{const c=hex(h);return`rgba(${c[0]},${c[1]},${c[2]},${a})`};
function mix(a,b,t){const p=hex(a),q=hex(b);return'#'+p.map((v,i)=>Math.round(lerp(v,q[i],t)).toString(16).padStart(2,'0')).join('')}
const ramp=(cols,t)=>{t=clamp(t,0,.9999)*(cols.length-1);const i=t|0;return mix(cols[i],cols[i+1],t-i)};

/* smooth path through points */
function spline(c,p,closed){
  const n=p.length,g=i=>closed?p[(i+n)%n]:p[clamp(i,0,n-1)];
  c.beginPath();c.moveTo(p[0][0],p[0][1]);
  for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);
    c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}
  if(closed)c.closePath();
}
function shape(c,p,fill,ink,lw=1.3){spline(c,p,true);if(fill){c.fillStyle=fill;c.fill()}if(ink){c.strokeStyle=ink;c.lineWidth=lw;c.lineJoin='round';c.stroke()}}
function line(c,p,col,lw){spline(c,p,false);c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.stroke()}
/* a limb: centre line with a width at each point */
function sample(p,k){const o=[],n=p.length;
  for(let i=0;i<n-1;i++){const a=p[Math.max(0,i-1)],b=p[i],d=p[i+1],e=p[Math.min(n-1,i+2)];
    for(let j=0;j<k;j++){const t=j/k,q=t*t,r=q*t;o.push([0,1].map(m=>.5*(2*b[m]+(d[m]-a[m])*t+(2*a[m]-5*b[m]+4*d[m]-e[m])*q+(3*b[m]-a[m]-3*d[m]+e[m])*r)))}}
  o.push(p[n-1]);return o}
function limb(c,p,w,fill,ink,lw=1.3){
  const k=6,s=sample(p,k),m=s.length,L=[],R=[];
  for(let i=0;i<m;i++){const a=s[Math.max(0,i-1)],b=s[Math.min(m-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;
    const u=i/k,j=Math.min(w.length-2,u|0),r=lerp(w[j],w[j+1],ease(u-j))/2;
    L.push([s[i][0]-dy/d*r,s[i][1]+dx/d*r]);R.push([s[i][0]+dy/d*r,s[i][1]-dx/d*r])}
  c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));
  const e=s[m-1],er=w[w.length-1]/2,ea=Math.atan2(L[m-1][1]-e[1],L[m-1][0]-e[0]);c.arc(e[0],e[1],er,ea,ea-Math.PI,true);
  for(let i=m-1;i>=0;i--)c.lineTo(R[i][0],R[i][1]);
  const f=s[0],fa=Math.atan2(R[0][1]-f[1],R[0][0]-f[0]);c.arc(f[0],f[1],w[0]/2,fa,fa-Math.PI,true);c.closePath();
  if(fill){c.fillStyle=fill;c.fill()}if(ink){c.strokeStyle=ink;c.lineWidth=lw;c.lineJoin='round';c.stroke()}
}
function band(c,x,y,a,w,h){c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(-w/2,-h/2);c.quadraticCurveTo(-w*.1,0,-w/2,h/2);c.lineTo(w/2,h/2);c.quadraticCurveTo(w*.9,0,w/2,-h/2);c.closePath();c.fillStyle=grad(c,0,-h/2,0,h/2,HK.goldL,HK.gold,HK.goldD);c.fill();c.strokeStyle=INK;c.lineWidth=1.1;c.stroke();c.restore()}
function disc(c,x,y,r,col,ry){c.beginPath();c.ellipse(x,y,r,ry||r,0,0,TAU);c.fillStyle=col;c.fill()}
function glow(c,x,y,r,col,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(col,a));g.addColorStop(.35,rgba(col,a*.42));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}

/* ---------- Hanuman ---------- */
const HK={skin:'#c8713c',dark:'#8f4227',lite:'#eda866',fur:'#a8562c',furL:'#e8b071',furD:'#7a3820',face:'#dd8a5c',cloth:'#e2551e',clothD:'#a02c18',clothL:'#ffa03c',scarf:'#d8232f',scarfD:'#8e1428',gold:'#f5b935',goldL:'#fff0ae',goldD:'#a4661a'};
const LOOK={saffron:{},peacock:{cloth:'#1487a0',clothD:'#0c4668',clothL:'#4fd0c0',scarf:'#2457b8',scarfD:'#142a6a'},lotus:{cloth:'#e0528a',clothD:'#8e1f58',clothL:'#ffb0c8',scarf:'#f7f0e0',scarfD:'#c99aa8'},
 forest:{cloth:'#4f8f3a',clothD:'#1f4f2c',clothL:'#b8d85a',scarf:'#e8a020',scarfD:'#8a4a12'},moon:{cloth:'#3a3f9a',clothD:'#161a4c',clothL:'#8fa0f0',scarf:'#f2f4ff',scarfD:'#8a92c8',skin:'#cf9048',lite:'#ffd890',dark:'#8a5528'}};
const HK0={...HK};const wear=k=>Object.assign(HK,HK0,LOOK[k]||{});
function grad(c,x0,y0,x1,y1,...s){const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g}

function ribbon(c,x,y,t,len,w,phase,col,dark){
  const n=9,p=[],W=[];for(let i=0;i<n;i++){const u=i/(n-1);p.push([x-len*u,y+Math.sin(t*7-u*6+phase)*11*u-u*u*9+u*5]);W.push(w*(.55+.75*Math.sin(u*2.6+.35)))}
  W[n-1]=w*.35;limb(c,p,W,col,INK,1);
  line(c,p.slice(1,8).map(q=>[q[0],q[1]+w*.16]),dark,w*.18);
}
function gada(c,s=1){ /* mace: handle along +x, head at far end */
  c.save();c.scale(s,s);
  limb(c,[[-10,0],[22,0],[48,0]],[4.6,4,5.4],grad(c,0,-3,0,3,HK.goldL,HK.gold,HK.goldD),INK,1);
  disc(c,-11,0,4,HK.gold);
  for(const x of[2,20,40]){c.fillStyle=HK.goldD;c.fillRect(x,-3.4,2.4,6.8)}
  const g=c.createRadialGradient(58,-7,2,62,0,20);g.addColorStop(0,HK.goldL);g.addColorStop(.45,HK.gold);g.addColorStop(1,HK.goldD);
  c.beginPath();c.ellipse(63,0,17,17.5,0,0,TAU);c.fillStyle=g;c.fill();c.strokeStyle=INK;c.lineWidth=1.3;c.stroke();
  c.strokeStyle='rgba(120,66,16,.7)';c.lineWidth=1.1;for(const k of[.35,.78]){c.beginPath();c.ellipse(63,0,17*k,17.5,0,0,TAU);c.stroke()}
  c.beginPath();c.moveTo(46.5,-2.5);c.lineTo(79.5,-2.5);c.moveTo(46.5,2.5);c.lineTo(79.5,2.5);c.stroke();
  shape(c,[[79,-5],[84,-3],[92,0],[84,3],[79,5]],HK.gold,INK,1);
  c.restore();
}
function hand(c,x,y,a,open){
  c.save();c.translate(x,y);c.rotate(a);
  if(open){limb(c,[[0,0],[9,-1]],[8.5,8],HK.skin,INK,1.1);
    for(const[i,l]of[[-3.4,10],[-1,11.5],[1.6,11],[3.9,9]])limb(c,[[8,i],[8+l*.55,i*1.05-.4],[8+l,i*1.1-1.4]],[3.1,2.9,2.1],HK.skin,INK,.8);
    limb(c,[[4,-3],[7,-8],[12,-10]],[3.6,3.2,2.3],HK.skin,INK,.8);
    disc(c,6,-.6,4.2,HK.skin,3.4)}
  else{shape(c,[[-3,-5],[4,-6.5],[9.5,-4],[10,2],[6,6],[-2,5]],HK.skin,INK,1.1);line(c,[[4,-4],[5.2,0],[4,4]],HK.dark,.9);line(c,[[7,-4],[8,0],[6.6,4]],HK.dark,.9)}
  c.restore();
}
function foot(c,x,y,a,col){c.save();c.translate(x,y);c.rotate(a);
  shape(c,[[3,-4.4],[-6,-4.6],[-16,-2.6],[-24,-.4],[-25,2.2],[-15,3],[-7,6.4],[0,7],[4,3]],col,INK,1.1);line(c,[[-24,.8],[-19,.6]],INK,.7);c.restore()}
function hanuHead(c,t,o){ /* origin: base of skull; 3/4 view, looking right */
  const bl=o.blink;
  /* hair behind */
  shape(c,[[-14,-14],[-20,-5],[-24,5],[-19,8],[-22,16],[-12,13],[-7,18],[0,8],[0,-12]],'#4a1f1b',INK,1.2);
  line(c,[[-13,-8],[-17,1],[-17,9]],'#8a4427',1.3);line(c,[[-9,-6],[-12,4],[-11,11]],'#8a4427',1.2);
  /* skull + fur ruff */
  shape(c,[[-12,-14],[-3,-20],[9,-18],[15,-9],[14,3],[8,12],[-2,14],[-10,7],[-14,-3]],HK.fur,INK,1.2);
  shape(c,[[-9,-6],[-11,3],[-7,10],[-3,16],[1,13],[5,17.5],[8,13],[12,14],[12,7],[4,2],[0,-8]],HK.furL,INK,1);
  line(c,[[-7,2],[-5,8],[-2,12]],'#b97a40',1);line(c,[[-2,4],[1,9],[4,13]],'#b97a40',1);
  /* face mask */
  shape(c,[[-1,-13],[6,-15],[13,-12],[15.5,-5],[17,1],[15,8],[9,11],[2,8],[-2,1],[-4,-6]],grad(c,-3,8,16,-12,'#b85e3c',HK.face,'#f6b17c'),null);
  /* muzzle */
  shape(c,[[7.5,.4],[12.6,-1],[17.4,.4],[19.2,3.8],[17,8.4],[11,10.6],[6.2,7.2]],grad(c,8,10,16,-2,'#c97a50','#f0ab7b','#ffd0a0'),'#6d2c22',.9);
  shape(c,[[12.6,-1],[14.8,-2.6],[17.2,-1.6],[18.2,.4],[15.6,1.2],[13.2,.6]],'#a85a40',null);disc(c,14.2,.3,.7,'#5a2220',.45);disc(c,17,.4,.6,'#5a2220',.45);line(c,[[15.8,1.4],[15.9,4.6]],'#8a4634',.7);
  line(c,[[8.8,5.6],[12.6,6.6],[17.8,4.9]],'#5a2220',1.15);line(c,[[8.3,5],[9,6],[8.7,7]],'#5a2220',.9);
  /* eyes and brows */
  for(const[x,w]of[[4.2,4],[12.6,2.9]]){
    c.save();c.translate(x,-5.4);c.rotate(-.06);
    c.beginPath();c.moveTo(-w,.6);c.quadraticCurveTo(0,-4*bl,w,-.2);c.quadraticCurveTo(0,3*bl,-w,.6);c.fillStyle='#fffaf0';c.fill();
    if(bl>.3){c.save();c.clip();disc(c,.9,-.3,2.3,'#7a3410');disc(c,1.2,-.3,1.25,'#1b0a0a');disc(c,.6,-1.1,.65,'#fff');c.restore()}
    c.beginPath();c.moveTo(-w-.4,.8);c.quadraticCurveTo(0,-4.3*bl,w+.3,-.3);c.strokeStyle='#26100f';c.lineWidth=1.35;c.lineCap='round';c.stroke();
    c.restore()}
  limb(c,[[-1,-9],[4,-11.6],[8,-9.6]],[1.2,2.5,1.1],'#4a1f1b');limb(c,[[10.6,-9.8],[13.6,-11.4],[16,-9]],[1,2.1,.8],'#4a1f1b');
  line(c,[[9.6,-7],[10.8,-3],[13.8,-2]],'rgba(110,44,30,.5)',.8);
  /* tilak */
  line(c,[[7.4,-15.6],[8.6,-11.6]],'#fff3d6',.9);line(c,[[10.6,-15.4],[9.6,-11.6]],'#fff3d6',.9);line(c,[[9,-15.4],[9.2,-11]],'#d8232f',1.1);
  /* ear + ring */
  shape(c,[[-6,-7],[-9,-11],[-13,-8],[-12.5,-1],[-8,2],[-5,-2]],HK.skin,INK,1);shape(c,[[-7.6,-6],[-10,-8],[-11,-4],[-8.4,-1]],'#a34f3a');
  c.strokeStyle=HK.gold;c.lineWidth=1.9;c.beginPath();c.arc(-8.6,5.6,4,0,TAU);c.stroke();c.strokeStyle=HK.goldL;c.lineWidth=.7;c.beginPath();c.arc(-8.6,5.6,4,3.4,5);c.stroke();
  /* crown */
  const gg=grad(c,-14,-20,14,-34,HK.goldD,HK.gold,HK.goldL,HK.gold);
  shape(c,[[-13,-15],[-14,-25],[-9,-30],[-7,-38],[-1,-49],[4,-39],[9,-32],[14,-26],[14.5,-16],[6,-19.5],[-4,-19.5]],gg,INK,1.3);
  line(c,[[-9,-30],[0,-33.5],[9,-32]],HK.goldD,1.2);line(c,[[-6,-38],[-1,-40],[4,-39]],HK.goldD,1.1);
  limb(c,[[-13.4,-15.5],[-2,-20.4],[8,-20],[15,-15.8]],[5,5.4,5.4,4.6],gg,INK,1.1);
  disc(c,-1,-50,2.6,HK.goldL);
  shape(c,[[1,-31],[4.4,-26.5],[2,-22.4],[-1.8,-26]],'#d8232f',HK.goldD,1);disc(c,.8,-27.6,1,'#ffb3a4');
  for(const[x,y]of[[-8.6,-18.2],[-3,-20],[8.6,-19.7],[12.4,-17.6]])disc(c,x,y,1.25,'#1c8a86');
}
/* full figure, flying right. o:{t,vy,form,power} */
function drawHanuman(c,o){
  const t=o.t,k=clamp((o.vy||0)/430,-1,1),fl=Math.sin(t*9)*.6,sw=Math.sin(t*3);
  const bl=(t%3.7)>3.55?.1:1;
  /* tail */
  {const q=[[-26,2],[-60,-6],[-96,-4],[-128,-24],[-138,-56],[-122,-84],[-98,-84],[-92,-68]].map((v,i)=>[v[0]+Math.sin(t*3.4-i*.8)*i*.7,v[1]+Math.sin(t*4.2-i*.9)*i*1.1+k*i*3]);
   limb(c,q,[10,9,8.4,8,7.4,6.6,6,5],grad(c,-30,10,-130,-80,HK.furD,HK.fur,HK.skin),INK,1.3);
   const e=q[7];limb(c,[[e[0]-1,e[1]-5],[e[0]+2,e[1]+5],[e[0]+11,e[1]+12]],[5,12,1.5],'#6a2c1c',INK,1);}
  ribbon(c,14,-16,t,108,11,1.2,HK.scarfD,'#6a0d20');
  /* far leg */
  limb(c,[[-24,3],[-50,2+fl*2+k*3],[-64,-3+fl*3+k*5],[-80,-9+fl*4+k*6]],[23,16,15,8.5],HK.dark,INK);
  foot(c,-80,-9+fl*4+k*6,.12,HK.dark);
  band(c,-78,-8.4+fl*4+k*6,.35,4.6,11.5);
  shape(c,[[-14,-8],[-32,-9],[-55,-8+fl*2],[-60,2+fl*3],[-48,13],[-24,15]],HK.clothD,INK);
  /* far arm carrying the mace over the shoulder */
  c.save();c.translate(9,-35);c.rotate(Math.PI+.42+sw*.05);gada(c,.98);c.restore();
  limb(c,[[17,-13],[25,-31],[12,-37]],[14,11,8.5],HK.dark,INK);
  /* torso */
  shape(c,[[-26,-8],[-8,-10],[8,-19],[24,-22],[33,-14],[33,1],[24,11],[8,11],[-8,12],[-26,14]],grad(c,2,16,8,-20,HK.dark,HK.skin,HK.lite),INK,1.4);
  line(c,[[10,9],[18,5],[27,6]],'rgba(110,44,28,.65)',1.5);line(c,[[18,5],[20,-4]],'rgba(110,44,28,.35)',1.2);
  line(c,[[-10,3],[-3,2],[4,4]],'rgba(110,44,28,.5)',1.2);line(c,[[-12,-3],[-4,-4],[4,-2]],'rgba(110,44,28,.4)',1.1);
  line(c,[[22,-20],[14,-6],[-2,6],[-16,12]],'#fff0cf',1.3);              /* sacred thread */
  limb(c,[[25,-19],[21,-6],[25,5],[33,3]],[3,3,3.4,3],HK.gold,INK,.9);      /* necklace */
  disc(c,24,6,3.8,'#d8232f');c.strokeStyle=HK.gold;c.lineWidth=1.4;c.stroke();
  /* garland, swinging back in the wind */
  for(let i=0;i<13;i++){const u=i/12,x=30-46*Math.sin(u*Math.PI)*.62-u*2,y=-18+u*24+Math.sin(u*Math.PI)*9+Math.sin(t*6-u*4)*1.4;disc(c,x,y,3.3,'#8c2f10');disc(c,x-.2,y-.5,2.8,i%3?'#ff9a1f':'#ffd23f')}
  /* near leg + dhoti */
  limb(c,[[-22,8],[-45,20+fl*-2+k*3],[-60,17-fl*3+k*5],[-77,9-fl*3+k*7]],[25,18,16.5,9.5],grad(c,-40,30,-40,2,HK.dark,HK.skin,HK.lite),INK);
  foot(c,-77,9-fl*3+k*7,.18,HK.skin);
  band(c,-75,10-fl*3+k*7,.42,5,12.8);
  shape(c,[[-9,-10],[-24,-10],[-42,2],[-59,10+k*4],[-61,25+k*5],[-49,33+k*3],[-34,28],[-16,18],[-8,13]],grad(c,-30,32,-24,-10,HK.clothD,HK.cloth,HK.clothL),INK,1.4);
  for(const[a,b,d]of[[[-14,-4],[-32,8],[-54,17]],[[-13,4],[-30,16],[-52,25]],[[-12,10],[-24,19],[-42,29]]])line(c,[a,b,[d[0],d[1]+k*4]],'rgba(130,28,18,.7)',1.4);
  line(c,[[-59,11+k*4],[-61,24+k*5],[-50,32+k*3]],HK.gold,2.6);
  const sash=Math.sin(t*8)*4;limb(c,[[-10,10],[-24,24+sash*.4],[-44,34+sash],[-58,31+sash*1.6]],[7,8,7,3],HK.scarf,INK,1);
  limb(c,[[-11,-11],[-8,1],[-10,14]],[6.5,7,6.5],grad(c,0,14,0,-12,HK.goldD,HK.gold,HK.goldL),INK,1.1);disc(c,-8,2,3,'#1c8a86');
  /* neck + head */
  limb(c,[[22,-14],[33,-25]],[17,15],HK.skin,null);
  c.save();c.translate(39,-31+sw*.6);c.rotate(-.1-k*.06);c.scale(1.12,1.12);hanuHead(c,t,{blink:bl});c.restore();
  ribbon(c,20,-13,t,84,9,0,HK.scarf,HK.scarfD);
  limb(c,[[32,-18],[23,-13],[14,-16]],[7,11,8],HK.scarf,INK,1);
  /* near arm reaching forward */
  const r=sw*1.4-k*4;
  limb(c,[[20,-7],[43,1+r*.3],[70,-7+r]],[17,14,8.6],grad(c,40,8,40,-14,HK.dark,HK.skin,HK.lite),INK);
  line(c,[[27,-2],[35,0],[42,-2]],'rgba(110,44,28,.45)',1.2);
  band(c,34,-2.6,.3,6,18);disc(c,35,-3.4,2.1,'#d8232f');
  band(c,64,-5.6+r*.85,-.28,6,12.6);
  hand(c,70,-7+r,-.22-k*.1,true);
}
/* draws fn on its own layer, then lights it from one side like the films do */
const _L=[];
function lit(ctx,fn,x,y,scale,S,box,L,rot=0,alpha=1){
  const sc=scale*S,w=Math.ceil(box[2]*sc),h=Math.ceil(box[3]*sc);
  while(_L.length<2)_L.push(cnv(4,4));
  for(const q of _L)if(q.width<w||q.height<h){q.width=Math.max(q.width,w);q.height=Math.max(q.height,h)}
  const[a,b]=_L,c=a.getContext('2d'),d=b.getContext('2d');
  c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,w,h);
  c.setTransform(sc,0,0,sc,-box[0]*sc,-box[1]*sc);fn(c);
  c.setTransform(1,0,0,1,0,0);
  /* local light, undoing the sprite's rotation */
  const lx=Math.cos(L.a-rot),ly=Math.sin(L.a-rot),R=Math.max(w,h)*.5;
  c.globalCompositeOperation='source-atop';
  let g=c.createLinearGradient(w/2+lx*R,h/2+ly*R,w/2-lx*R,h/2-ly*R);
  g.addColorStop(0,rgba(L.key,L.k));g.addColorStop(.42,rgba(L.key,0));g.addColorStop(.5,rgba(L.shade,0));g.addColorStop(1,rgba(L.shade,L.s));
  c.fillStyle=g;c.fillRect(0,0,w,h);
  /* rim */
  if(L.r){const off=Math.max(1,1.9*sc);
    d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation='source-over';d.clearRect(0,0,w,h);d.drawImage(a,0,0,w,h,0,0,w,h);
    d.globalCompositeOperation='destination-out';d.drawImage(a,0,0,w,h,-lx*off,-ly*off,w,h);
    d.globalCompositeOperation='source-in';d.fillStyle=L.rim;d.fillRect(0,0,w,h);
    c.globalAlpha=L.r;c.drawImage(b,0,0,w,h,0,0,w,h);c.globalAlpha=1}
  c.globalCompositeOperation='source-over';
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.globalAlpha*=alpha;
  ctx.drawImage(a,0,0,w,h,box[0]*scale,box[1]*scale,w/S,h/S);ctx.restore();
}
const HBOX=[-162,-122,284,190];

/* ---------- Jambavan and the seated Hanuman (shore scene) ---------- */
function drawSeated(c,t,k){ /* k: 0 bowed .. 1 awake. origin: seat */
  const h=-k*7,b=Math.sin(t*1.6)*1.1;
  const q=[[-14,-6],[-40,2],[-66,-6],[-78,-30],[-66,-50],[-52,-42]].map((v,i)=>[v[0]+Math.sin(t*1.3-i)*i*.8,v[1]-k*i*5]);
  limb(c,q,[10,9,8,7,6,5],HK.fur,INK,1.3);
  shape(c,[[-26,-14],[-10,-24],[16,-22],[44,-26],[58,-20],[52,-8],[56,4],[40,8],[4,6],[-22,6],[-30,-2]],grad(c,0,8,0,-26,HK.clothD,HK.cloth,HK.clothL),INK,1.4);
  for(const p of[[[-10,-16],[14,-13],[44,-20]],[[-8,-8],[14,-6],[40,-6]]])line(c,p,'rgba(130,28,18,.7)',1.4);
  limb(c,[[44,-20],[56,-2],[52,20]],[18,14,9],HK.skin,INK);foot2(c,52,20);
  shape(c,[[-20,-16],[-22,-44+h],[-12,-66+h+b],[8,-70+h+b],[20,-58+h+b],[18,-36],[14,-18]],grad(c,-22,0,20,0,HK.dark,HK.skin,HK.lite),INK,1.4);
  line(c,[[6,-66+h],[0,-44],[-14,-22]],'#fff0cf',1.3);
  for(let i=0;i<12;i++){const u=i/11;disc(c,-6+24*u-Math.sin(u*3.14)*3,-64+h+Math.sin(u*Math.PI)*30,3.1,i%3?'#ff9a1f':'#ffd23f')}
  limb(c,[[-6,-60+h],[4,-36],[34,-24]],[15,12,8],HK.skin,INK);band(c,-2,-48+h*.6,1.2,5.5,15);band(c,28,-26,.3,5,11);hand(c,34,-24,.2,false);
  limb(c,[[-14,-16],[-10,-17],[14,-15]],[7,7,7],HK.gold,INK,1);
  c.save();c.translate(6,-72+h+b);c.rotate(lerp(.5,-.16,k));c.scale(1.12,1.12);hanuHead(c,t,{blink:lerp(.12,(t%3.7)>3.55?.1:1,ease(k*1.4))});c.restore();
}
function foot2(c,x,y){shape(c,[[x-5,y-3],[x+5,y-3],[x+9,y+4],[x+20,y+7],[x+20,y+11],[x-5,y+11]],HK.skin,INK,1.1);band(c,x,y-4,1.57,5,12)}
function drawJambavan(c,t,reach=0){ /* old bear king, stands leaning on a staff; origin: feet */
  const b=Math.sin(t*1.4)*1.4,F='#5b4a4a',D='#3a2c32',G='#b9aca0';
  limb(c,[[-62,-136],[-60,-60],[-64,2]],[5,4.6,4],'#7a4a26',INK,1.2);disc(c,-62,-139,5,'#a4661a');
  limb(c,[[-24,-100+b],[-52,-78],[-61,-98]],[24,18,13],F,INK,1.4);band(c,-57,-89,-1.9,6,17);
  shape(c,[[-44,0],[-46,-50],[-40,-96],[-24,-122+b],[6,-126+b],[30,-108+b],[38,-66],[36,-20],[38,0]],D,INK,1.5);
  shape(c,[[-40,0],[-34,-40],[-20,-64],[6,-60],[22,-40],[34,-2]],'#8c5a2c',INK,1.3);
  for(const x of[-22,-6,12])line(c,[[x,-54],[x*1.3,-28],[x*1.5,-3]],'rgba(60,26,16,.6)',1.6);
  limb(c,[[-38,-56],[0,-64],[34,-50]],[7,8,7],HK.goldD,INK,1);
  c.save();c.translate(2,-132+b);
  shape(c,[[-30,-6],[-32,-26],[-20,-42],[2,-46],[20,-38],[28,-24],[26,-4],[12,10],[-14,12]],F,INK,1.4);
  disc(c,-24,-40,9,F);disc(c,-24,-40,5,D);disc(c,14,-44,8,F);disc(c,14,-44,4.4,D);
  shape(c,[[8,-22],[24,-24],[40,-14],[42,-6],[34,0],[14,0],[6,-8]],'#8d7a74',INK,1.2);shape(c,[[34,-18],[42,-16],[43,-10],[36,-10]],'#22161a');
  line(c,[[18,-5],[28,-4],[38,-6]],'#2a1a1c',1.3);
  c.beginPath();c.ellipse(13,-25,3.4,2.6*((t%4.4)>4.25?.1:1),0,0,TAU);c.fillStyle='#ffe7a8';c.fill();disc(c,14,-25,1.5,'#1b0a0a');
  limb(c,[[4,-31],[12,-34],[20,-31]],[2,5,2],G);
  shape(c,[[-16,2],[2,-2],[20,0],[34,0],[30,16],[22,34],[12,50+Math.sin(t)*2],[2,36],[-10,22]],G,INK,1.2);
  for(const x of[2,12,22])line(c,[[x,4],[x+1,20],[x*.6+4,38]],'rgba(80,62,64,.55)',1.3);
  shape(c,[[-22,-40],[-18,-54],[-8,-48],[-2,-60],[6,-49],[16,-54],[16,-40],[-4,-45]],HK.gold,INK,1.2);
  c.restore();
  const rx=lerp(46,96,reach),ry=lerp(-50,-86,reach);
  limb(c,[[22,-100+b],[lerp(48,58,reach),lerp(-76,-84,reach)],[rx,ry]],[25,19,13],F,INK,1.4);band(c,lerp(47,82,reach),lerp(-60,-85.5,reach),lerp(1.6,-.05,reach),6,18);
  for(let i=0;i<4;i++)limb(c,[[rx+2,ry-4+i*3],[rx+11,ry-2+i*3.4],[rx+15,ry+3+i*3]],[5,4.6,3],F,INK,.9);
}
/* ---------- guardians ---------- */
function scales(c,x0,y0,x1,y1,s,col){c.strokeStyle=col;c.lineWidth=1.4;c.beginPath();let j=0;for(let y=y0;y<y1;y+=s*.62,j++)for(let x=x0+(j%2)*s*.5;x<x1;x+=s){c.moveTo(x-s*.5,y);c.quadraticCurveTo(x,y+s*.8,x+s*.5,y)}c.stroke()}
function snakeHead(c,x,y,a,s,col,lt){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
  shape(c,[[24,-10],[8,-20],[-12,-16],[-34,-6],[-38,2],[-28,9],[-6,14],[10,16],[24,10]],col,INK,1.7);
  shape(c,[[-37,3],[-22,5],[-4,8],[8,13],[-6,15],[-26,11]],lt,null);line(c,[[-37,3],[-20,5],[-2,7]],INK,1.5);
  disc(c,-14,-6,4,'#ffd23f');disc(c,-15.4,-6,1.5,'#140808',3.4);limb(c,[[-24,-9],[-14,-13],[-4,-10]],[1.5,4,1],INK);
  line(c,[[-38,3],[-52,5],[-60,1]],'#d8232f',2);line(c,[[-52,5],[-59,9]],'#d8232f',1.6);c.restore()}
/* Surasa: mother of serpents. Faces left. open 0..1. origin: mouth centre */
function drawSurasa(c,t,open){
  const G='#1f7f74',GD='#0d4347',GL='#63c4a0',B='#e8d08e',j=open*.62,sw=Math.sin(t*1.6);
  /* rising body */
  const bd=[[120,30],[205,70+sw*5],[222,180],[150,280],[190,420],[250,560]];
  limb(c,bd,[150,150,142,140,150,170],grad(c,80,0,290,0,G,GD),INK,2.6);
  {const s=sample(bd,7);for(let i=5;i<s.length-1;i++){const a=s[i],b=s[i+1],an=Math.atan2(b[1]-a[1],b[0]-a[0]);c.save();c.translate(a[0],a[1]);c.rotate(an);c.beginPath();c.ellipse(0,46,17,24,0,0,TAU);c.fillStyle=i%2?B:'#d3b26c';c.fill();c.strokeStyle='rgba(43,20,24,.6)';c.lineWidth=1.6;c.stroke();c.restore()}}
  /* small serpents rising behind, like a crown */
  for(let i=0;i<6;i++){const u=i/5,a=-1.95+u*1.75,R=196+Math.sin(t*2+i*1.7)*9,bx=128,by=-30;
    const ex=bx+Math.cos(a)*R,ey=by+Math.sin(a)*R;
    limb(c,[[bx,by],[bx+Math.cos(a+.22)*R*.55,by+Math.sin(a+.22)*R*.55],[ex+14,ey+4]],[52,40,25],i%2?G:'#2a6a86',INK,2);
    snakeHead(c,ex,ey,-.25+u*.25+Math.sin(t*2.4+i)*.09,.86,i%2?G:'#2a6a86',B)}
  /* hood */
  shape(c,[[60,-150],[150,-178],[230,-128],[252,-30],[226,70],[160,120],[92,96]],grad(c,60,-60,260,20,G,GD),INK,2.6);
  c.save();spline(c,[[78,-130],[148,-154],[208,-112],[226,-28],[204,58],[154,98],[100,78]],true);c.clip();c.fillStyle='#c8553a';c.fill();scales(c,60,-160,250,120,26,'rgba(70,16,24,.55)');c.restore();
  /* throat */
  shape(c,[[-10,-46],[60,-60],[130,-40],[140,40],[96,96],[10,78],[-14,30]],'#3b0716',null);
  const g=c.createRadialGradient(70,10,4,60,10,95);g.addColorStop(0,'#ff9a3c');g.addColorStop(.35,'#a3122a');g.addColorStop(1,'rgba(59,7,22,0)');c.fillStyle=g;c.fillRect(-40,-80,200,190);
  /* lower jaw */
  c.save();c.translate(118,28);c.rotate(-j*.85);
  shape(c,[[16,-22],[-40,2],[-96,6],[-142,0],[-154,12],[-136,34],[-88,50],[-30,58],[30,50],[48,10]],grad(c,0,-10,0,60,GL,G,GD),INK,2.4);
  shape(c,[[-4,-6],[-50,3],[-98,8],[-138,4],[-134,14],[-90,22],[-30,20]],'#8e1630',null);
  limb(c,[[-6,6],[-60,0+Math.sin(t*5)*4],[-112,-8+Math.sin(t*5+1)*9]],[26,22,8],'#e2546a','#6a0d20',1.6);
  for(let i=0;i<6;i++){const x=-136+i*22;shape(c,[[x-6,5],[x,-14+(i?6:-6)],[x+6,6]],'#fff4d6',INK,1.2)}
  shape(c,[[-120,38],[-70,52],[-20,58],[-66,60]],B);
  c.restore();
  /* upper head: a queen's face */
  c.save();c.translate(118,-18);c.rotate(j*.72);
  shape(c,[[40,34],[20,8],[-40,12],[-100,18],[-146,20],[-160,6],[-156,-12],[-126,-26],[-112,-54],[-84,-88],[-30,-108],[30,-98],[66,-56],[70,0]],grad(c,-40,30,-60,-110,GD,G,GL),INK,2.6);
  c.save();spline(c,[[40,34],[20,8],[-10,-20],[-20,-70],[20,-92],[66,-56],[70,0]],true);c.clip();scales(c,-20,-110,80,40,20,'rgba(10,50,54,.6)');c.restore();
  shape(c,[[-150,17],[-100,16],[-40,10],[18,7],[-30,0],[-96,6],[-154,8]],'#b32440','#5a0d1c',1.4);
  for(let i=0;i<7;i++){const x=-142+i*22,l=i==1?34:13;shape(c,[[x-6,14],[x+1,14+l],[x+7,14]],'#fff4d6',INK,1.2)}
  disc(c,-144,-8,4,'#0b2f33',2.6);
  /* eye */
  c.save();c.translate(-76,-42);c.rotate(.12);c.beginPath();c.moveTo(-25,8);c.quadraticCurveTo(-4,-19,28,-4);c.quadraticCurveTo(4,14,-25,8);c.fillStyle='#fff0b8';c.fill();c.save();c.clip();disc(c,-4,-2,11,'#e88a1a');disc(c,-6,-2,3,'#140808',10);disc(c,-9,-6,2.4,'#fff');c.restore();c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(-28,9);c.quadraticCurveTo(-4,-21,34,-7);c.stroke();c.restore();
  limb(c,[[-112,-52],[-84,-70],[-42,-60]],[3,10,3],'#0b2f33');
  disc(c,-104,-68,5.5,'#d8232f');disc(c,-105,-70,2,'#ffb3a4');
  /* crown + earring */
  shape(c,[[-90,-84],[-92,-116],[-72,-104],[-58,-142],[-34,-114],[-8,-156],[10,-112],[40,-128],[36,-90],[-28,-108]],grad(c,-90,-150,30,-80,HK.goldL,HK.gold,HK.goldD),INK,2);
  for(const[x,y]of[[-68,-104],[-30,-117],[10,-108]])disc(c,x,y,5,'#d8232f');
  c.strokeStyle=HK.gold;c.lineWidth=6;c.beginPath();c.arc(28,26+sw*2,15,0,TAU);c.stroke();disc(c,28,46+sw*2,6,'#d8232f');
  c.restore();
}
/* Simhika: the shadow-catcher. A head of dark water. origin: mouth centre, faces left */
function drawSimhika(c,t,open,hurt){
  const D=hurt?'#5a2348':'#1c1030',M='#3b1c52',E='#ff5a3c';
  for(let i=0;i<15;i++){const u=i/14,a=-2.5+u*2.7,R=190+34*Math.sin(i*2.4)+Math.sin(t*2.3+i)*12,x=70,y=10;
    limb(c,[[x,y],[x+Math.cos(a)*R*.6,y+Math.sin(a)*R*.62],[x+Math.cos(a+.16)*R*.95+Math.sin(t*2+i)*12,y+Math.sin(a+.12)*R],[x+Math.cos(a+.36)*R*1.16+Math.sin(t*2.6+i)*17,y+Math.sin(a+.24)*R*1.1]],[74,56,28,3],i%3?D:M,null)}
  shape(c,[[-96,-52],[-70,-120],[0,-152],[90,-140],[150,-70],[170,60],[190,240],[150,420],[-60,420],[-84,200],[-112,96],[-122,20]],grad(c,-120,-60,180,80,M,D),INK,3);
  /* cheek planes */
  shape(c,[[-90,-58],[-52,-92],[10,-104],[60,-86],[40,-60],[-30,-58]],'rgba(150,80,150,.28)');
  const oh=30+open*82,ow=54+open*34;
  c.beginPath();c.ellipse(-20,18,ow+12,oh+12,-.06,0,TAU);c.fillStyle='#6b1f3f';c.fill();c.strokeStyle=INK;c.lineWidth=2.4;c.stroke();
  const g=c.createRadialGradient(0,24,3,-14,20,ow+20);g.addColorStop(0,'#ff7a3c');g.addColorStop(.3,'#8c1030');g.addColorStop(1,'#16040f');
  c.save();c.beginPath();c.ellipse(-20,18,ow,oh,-.06,0,TAU);c.fillStyle=g;c.fill();c.clip();
  for(let i=0;i<9;i++){const u=i/8,x=-20-ow+u*ow*2,e=Math.sqrt(Math.max(0,1-(u*2-1)**2));
    shape(c,[[x-9,18-oh*e-6],[x,18-oh*e+(i%2?20:34)],[x+9,18-oh*e-6]],'#f3e4d2',INK,1.3);shape(c,[[x-8,18+oh*e+6],[x,18+oh*e-(i%2?26:16)],[x+8,18+oh*e+6]],'#e6d0be',INK,1.3)}
  c.restore();
  for(const[x,y,s]of[[-66,-86-open*12,1],[30,-98-open*10,1.15]]){glow(c,x,y,64*s,E,.6);
    c.save();c.translate(x,y);c.rotate(x<0?.34:-.24);c.scale(s,s);c.beginPath();c.moveTo(-26,2);c.quadraticCurveTo(0,-15,26,2);c.quadraticCurveTo(0,17,-26,2);c.fillStyle='#ffd23f';c.fill();c.strokeStyle='#ff5a3c';c.lineWidth=2.5;c.stroke();disc(c,-5,2,4,'#1a0510',9);c.restore()}
  limb(c,[[-104,-104],[-66,-112],[-34,-94]],[4,13,5],'#0d0618');limb(c,[[-4,-106],[36,-128],[74,-112]],[5,15,4],'#0d0618');
  shape(c,[[-30,-78],[-22,-84],[-12,-62],[-20,-54],[-38,-56]],'#2a1440',INK,1.4);
}
/* a hand of shadow reaching out of the water. origin: wrist */
function shadowHand(c,t,s,col='#1c1030',rim='#a0486a'){
  const w=Math.sin(t*3+s)*4;
  limb(c,[[0,420],[w*1.5,200],[-w,70],[0,0]],[84,58,44,40],col,rim,1.6);
  shape(c,[[-26,6],[-32,-26],[-10,-46],[18,-44],[34,-20],[26,10]],col,rim,1.6);
  for(const[x,y,a,l]of[[-24,-34,-.42,56],[-8,-44,-.14,70],[10,-44,.12,68],[25,-34,.38,56]]){const q=a+Math.sin(t*4+x)*.07;
    limb(c,[[x,y+8],[x+Math.sin(q)*l*.55,y-Math.cos(q)*l*.55],[x+Math.sin(q-.5)*l,y-Math.cos(q-.5)*l]],[15,13,2],col,rim,1.4)}
  limb(c,[[-24,-2],[-50,-18],[-58,-42]],[17,13,2],col,rim,1.4);
}
/* Lankini: guardian of the gate. origin: waist; faces left. arm: 0 rest, 1 spear drawn back; hurt 0..1 */
function drawLankini(c,t,o){
  const S='#5d6fa8',SD='#2c2f62',SL='#9db3d8',b=Math.sin(t*1.8)*3,y0=b;
  /* hair */
  shape(c,[[-44,-262+y0],[-10,-304+y0],[50,-300+y0],[86,-250+y0],[104,-160],[132,-60+Math.sin(t*2)*8],[104,40],[62,-10],[40,-120],[-30,-200+y0]],'#1a1024',INK,2);
  for(const p of[[[40,-280],[76,-200],[90,-60]],[[60,-270],[96,-180],[112,-40]]])line(c,p,'#4b2a58',3);
  /* far arm + shield */
  limb(c,[[56,-170+y0],[104,-110],[88,-46]],[46,38,26],SD,INK,2);
  /* skirt */
  shape(c,[[-46,-20],[46,-24],[84,90],[110,260],[-110,260],[-78,100]],grad(c,0,-20,0,240,'#8e1630','#3d0a24'),INK,2.4);
  for(const x of[-48,-16,16,48])line(c,[[x*.5,-8],[x,90],[x*1.6,250]],'rgba(30,5,20,.6)',3);
  shape(c,[[-22,-14],[22,-14],[30,120],[0,190],[-30,120]],HK.gold,INK,2);shape(c,[[-10,0],[10,0],[14,110],[0,150],[-14,110]],'#c8553a',HK.goldD,1.5);
  /* torso armour */
  shape(c,[[-50,-22],[-44,-80],[-66,-140+y0],[-60,-186+y0],[0,-200+y0],[62,-186+y0],[66,-140+y0],[44,-80],[50,-22]],grad(c,-70,0,70,0,HK.goldL,HK.gold,HK.goldD),INK,2.4);
  line(c,[[-60,-128+y0],[-28,-112+y0],[0,-126+y0],[28,-112+y0],[60,-128+y0]],HK.goldD,3);line(c,[[0,-190+y0],[0,-126+y0],[0,-40]],HK.goldD,2.4);
  for(const y of[-88,-66,-44])line(c,[[-42,y],[0,y+8],[42,y]],HK.goldD,2);
  disc(c,0,-126+y0,9,'#d8232f');disc(c,-3,-129+y0,3,'#ffb3a4');
  limb(c,[[-52,-22],[0,-14],[52,-22]],[17,19,17],HK.goldD,INK,2);
  /* neck, head */
  limb(c,[[-4,-190+y0],[-8,-222+y0]],[34,32],S,INK,2);
  c.save();c.translate(-12,-250+y0);c.rotate(-.04+(o.hurt||0)*.3);
  shape(c,[[-34,-40],[0,-52],[34,-38],[36,-4],[16,28],[-12,40],[-34,24],[-46,8],[-41,-10]],grad(c,-40,0,40,10,SL,S,SD),INK,2.2);
  for(const[x,w]of[[-26,9],[4,11]]){c.beginPath();c.moveTo(x-w,-8);c.quadraticCurveTo(x,-20,x+w,-11);c.quadraticCurveTo(x,-1,x-w,-8);c.fillStyle='#fff0b8';c.fill();disc(c,x-3,-10,4,'#d8232f');disc(c,x-3,-10,1.8,'#140808');line(c,[[x-w-1,-7],[x,-16],[x+w+3,-12]],INK,2.6)}
  limb(c,[[-42,-19],[-27,-23],[-14,-16]],[2,6,3],'#1a1024');limb(c,[[-6,-17],[8,-26],[24,-23]],[3,6,2],'#1a1024');
  line(c,[[-20,-8],[-25,6],[-15,8]],SD,2);
  shape(c,[[-32,17],[-18,13],[0,17],[-10,22],[-20,23]],'#8e1630',INK,1.4);
  shape(c,[[-29,17],[-26,27],[-23,17]],'#fff4d6',INK,1);shape(c,[[-10,17],[-7,27],[-4,17]],'#fff4d6',INK,1);
  shape(c,[[-14,-45],[-8,-32],[-14,-26],[-20,-32]],'#d8232f');
  shape(c,[[-42,-36],[-54,-74],[-32,-60],[-22,-100],[2,-68],[22,-104],[30,-62],[52,-78],[40,-32],[0,-46]],grad(c,-50,-90,50,-30,HK.goldL,HK.gold,HK.goldD),INK,2.2);
  disc(c,0,-60,6,'#1c8a86');c.strokeStyle=HK.gold;c.lineWidth=5;c.beginPath();c.arc(32,18,12,0,TAU);c.stroke();
  c.restore();
  for(const s of[-1,1])shape(c,[[s*44,-196+y0],[s*72,-202+y0],[s*92,-176+y0],[s*84,-148+y0],[s*56,-154+y0]],HK.gold,INK,2.2);
  /* spear arm */
  const a=o.arm||0,px=lerp(-104,-138,a),py=lerp(-96,-146,a)+(o.aim||0);
  c.save();c.translate(px,py);c.rotate(lerp(1.2,0,ease(a*1.5)));
  limb(c,[[-150,0],[150,0]],[9,9],'#7a3a22',INK,2);shape(c,[[-146,-9],[-176,-26],[-232,0],[-176,26],[-146,9]],grad(c,-190,-24,-190,24,'#ffffff','#b9c8d8','#5a6a8a'),INK,2.2);line(c,[[-150,0],[-222,0]],'#5a6a8a',2);
  limb(c,[[-146,0],[-138,0]],[22,22],'#d8232f',INK,1.6);c.restore();
  limb(c,[[-66,-172+y0],[lerp(-104,-102,a),lerp(-126,-112,a)],[px,py]],[48,38,24],grad(c,-110,0,-60,0,SL,S,SD),INK,2.2);disc(c,px,py,16,S);c.strokeStyle=INK;c.lineWidth=2;c.stroke();
  band(c,lerp(-86,-82,a),lerp(-150,-142,a),2.1,12,46);
}
/* small winged night-guard */
function drawGuard(c,t){const f=Math.sin(t*13);
  for(const s of[1,-1]){c.save();c.translate(4,-8);c.scale(1,s>0?1:.8);shape(c,[[0,0],[10,-28*f-8],[36,-46*f-6],[62,-30*f],[46,-14*f+6],[34,-8*f+10],[18,4]],s>0?'#4a2350':'#2c1536',INK,1.4);c.restore()}
  shape(c,[[-22,-8],[-6,-18],[18,-12],[34,4],[22,14],[-4,16],[-20,8]],'#6a3a66',INK,1.5);
  shape(c,[[-40,-14],[-26,-24],[-10,-18],[-8,-2],[-18,10],[-34,8],[-44,-2]],'#84507a',INK,1.5);
  shape(c,[[-28,-22],[-26,-38],[-18,-22]],'#f3e4d2',INK,1.1);shape(c,[[-16,-20],[-8,-36],[-8,-16]],'#f3e4d2',INK,1.1);
  disc(c,-29,-9,4.4,'#ffd23f');disc(c,-30.4,-9,1.6,'#140808');disc(c,-17,-9,4,'#ffd23f');disc(c,-18.4,-9,1.5,'#140808');limb(c,[[-37,-15],[-30,-15],[-24,-11]],[1,3.6,1],INK);limb(c,[[-22,-11],[-16,-16],[-10,-15]],[1,3.6,1],INK);
  shape(c,[[-38,0],[-26,-1],[-14,0],[-26,6]],'#8e1630',INK,1);shape(c,[[-34,0],[-32,6],[-30,0]],'#fff4d6');shape(c,[[-22,0],[-20,6],[-18,0]],'#fff4d6');
}
