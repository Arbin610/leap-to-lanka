/* The guardians, the serpents and golden Lanka, painted flat like the rest of the page.
   Mouths, spears and roofs keep the exact places the rules expect. */
'use strict';
const S_=(c,p,f,w=2.6)=>shape(c,p,f,Q.ink,w),ring_=(c,x,y,r,f,w=2.2)=>{disc(c,x,y,r+w,Q.ink);disc(c,x,y,r,f)};
/* rows of brushed scales inside a shape */
const scal=(c,pts,col,s=26)=>{c.save();spline(c,pts,true);c.clip();const X=pts.map(p=>p[0]),Y=pts.map(p=>p[1]);scales(c,Math.min(...X),Math.min(...Y),Math.max(...X)+s,Math.max(...Y)+s,s,col);c.restore()};
/* a wide almond eye, the way the hill painters set it */
const eye_=(c,x,y,s,a,look=-4,wh='#fff8e6',iris=Q.ink)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.beginPath();c.moveTo(-28,6);c.quadraticCurveTo(-4,-24,32,-4);c.quadraticCurveTo(4,16,-28,6);c.fillStyle=wh;c.fill();c.save();c.clip();disc(c,look,-3,11,iris);disc(c,look,-3,4.6,Q.ink);c.restore();c.strokeStyle=Q.ink;c.lineWidth=4;c.stroke();line(c,[[-32,8],[-6,-20],[40,-8]],Q.ink,5);c.restore()};
const crown_=(c,w,h,gem=Q.red)=>{ /* tiered, base centred on 0,0 */
  S_(c,[[-w,0],[-w*.95,-h*.24],[-w*.6,-h*.34],[-w*.5,-h*.62],[-w*.18,-h*.76],[0,-h],[w*.18,-h*.76],[w*.5,-h*.62],[w*.6,-h*.34],[w*.95,-h*.24],[w,0]],Q.gold);line(c,[[-w*.62,-h*.33],[0,-h*.27],[w*.62,-h*.33]],Q.ink,2.2);line(c,[[-w*.5,-h*.6],[0,-h*.54],[w*.5,-h*.6]],Q.ink,2.2);
  for(const u of[-.66,-.33,0,.33,.66])ring_(c,w*u,-h*.12,h*.055,u%.66?Q.green:gem,1.6);ring_(c,0,-h*.43,h*.07,gem,1.6);ring_(c,0,-h,h*.06,gem,1.8)};

/* ---------- serpents ---------- */
snakeHead=(c,x,y,a,s,col,lt)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
  line(c,[[-38,4],[-54,5],[-63,0]],Q.red,3);line(c,[[-54,5],[-62,11]],Q.red,2.4);
  S_(c,[[26,-14],[8,-24],[-14,-18],[-36,-7],[-42,2],[-30,10],[-6,16],[10,18],[26,14]],col,2.8);shape(c,[[-39,4],[-22,6],[-4,9],[10,13],[-6,16],[-28,11]],lt);line(c,[[-39,4],[-20,6],[2,9]],Q.ink,2.2);
  ring_(c,-13,-6,6,'#fff3cf',1.8);disc(c,-15,-6,3,Q.ink);line(c,[[-27,-11],[-13,-17],[0,-14]],Q.ink,3);ring_(c,14,-6,3.4,Q.goldL,1.4);c.restore()};
drawSurasa=(c,t,open)=>{const G='#3f8f72',D='#27594f',B='#f0d79c',R=Q.red,j=open*.62,sw=Math.sin(t*1.6);
  const bd=[[120,30],[205,70+sw*5],[222,180],[150,280],[190,420],[250,560]];limb(c,bd,[150,150,142,140,150,170],G,Q.ink,3.2);
  {const s=sample(bd,7);for(let i=4;i<s.length-1;i++){const a=s[i],b=s[i+1],an=Math.atan2(b[1]-a[1],b[0]-a[0]);c.save();c.translate(a[0],a[1]);c.rotate(an);for(const r of[-46,-16]){c.beginPath();c.arc(0,r,13,-1.3,1.3);c.strokeStyle=D;c.lineWidth=3;c.stroke()}shape(c,[[-15,30],[15,30],[17,66],[-13,66]],i%2?B:'#e0b25c',Q.ink,2.2);c.restore()}}
  /* a fan of lesser serpents around the hood */
  const bx=140,by=-24;for(let i=0;i<7;i++){const u=i/6,a=-2.15+u*2.35,Rr=206+Math.sin(t*2+i*1.7)*8,ex=bx+Math.cos(a)*Rr,ey=by+Math.sin(a)*Rr,k=['#c9563c','#3a6f86','#d99a34'][i%3];
    limb(c,[[bx+Math.cos(a)*60,by+Math.sin(a)*60],[bx+Math.cos(a+.16)*Rr*.68,by+Math.sin(a+.16)*Rr*.68],[ex+12,ey+4]],[60,46,28],k,Q.ink,2.6);snakeHead(c,ex,ey,-.4+u*.5+Math.sin(t*2.4+i)*.09,.95,k,B)}
  const h0=[[58,-154],[150,-184],[236,-132],[260,-30],[232,74],[160,126],[92,96]],h1=[[80,-132],[148,-156],[212,-112],[232,-28],[208,60],[154,100],[100,78]],h2=[[96,-112],[146,-130],[192,-94],[208,-26],[188,46],[150,78],[106,62]];
  S_(c,h0,Q.indigo,3.2);S_(c,h1,Q.gold,2.4);S_(c,h2,R,2.4);scal(c,h2,'#7d1f1c',24);{const s=sample(h0.concat([h0[0]]),4);for(let i=1;i<s.length;i+=2)disc(c,lerp(146,s[i][0],.93),lerp(-28,s[i][1],.93),4.6,Q.goldL)}
  /* the way in */
  shape(c,[[-10,-46],[60,-62],[130,-42],[140,40],[96,96],[10,78],[-14,30]],'#4d1118');for(let i=0;i<3;i++)shape(c,[[36+i*16,-30+i*10],[84,-36+i*12],[122-i*5,-10+i*4],[116-i*6,40-i*8],[76,58-i*12],[36+i*14,34-i*8]],['#8e2320','#c9402a','#f0a63a'][i]);
  c.save();c.translate(118,28);c.rotate(-j*.85);
  S_(c,[[16,-22],[-40,2],[-96,6],[-142,0],[-156,12],[-138,36],[-88,52],[-30,60],[30,52],[48,10]],G,3);shape(c,[[-4,-6],[-50,3],[-98,8],[-138,4],[-134,15],[-90,23],[-30,21]],R);
  limb(c,[[-6,6],[-60,Math.sin(t*5)*4],[-112,-8+Math.sin(t*5+1)*9]],[26,22,8],'#e58a7c',Q.ink,2.2);for(let i=0;i<6;i++){const x=-138+i*22;S_(c,[[x-7,6],[x,-15+(i?6:-9)],[x+7,7]],'#fff6de',2)}
  S_(c,[[-126,38],[-70,50],[-16,54],[-14,60],[-68,64],[-118,50]],B,2);c.restore();
  c.save();c.translate(118,-18);c.rotate(j*.72);const hd=[[40,34],[20,8],[-40,12],[-100,18],[-146,20],[-162,6],[-158,-14],[-128,-28],[-114,-56],[-86,-90],[-30,-110],[30,-100],[66,-56],[70,0]];
  S_(c,hd,G,3.2);scal(c,[[38,30],[18,4],[0,-24],[-6,-74],[24,-94],[64,-54],[68,0]],D,22);
  shape(c,[[-150,18],[-100,17],[-40,11],[18,8],[-30,-3],[-96,3],[-156,6]],R,Q.ink,2.2);for(let i=0;i<7;i++){const x=-144+i*23,l=i==1?38:14;S_(c,[[x-7,14],[x+1,15+l],[x+8,14]],'#fff6de',2)}
  disc(c,-146,-9,4.6,Q.ink,3);line(c,[[-128,-26],[-116,-14],[-124,-2]],Q.ink,2.6);eye_(c,-74,-40,1.18,.1,-8,'#fff8e6','#e8811f');limb(c,[[-116,-56],[-84,-78],[-36,-68]],[4,11,3],Q.ink);
  ring_(c,-30,-14,13,'#e58a7c',0);ring_(c,-108,-70,6,R);c.save();c.translate(-24,-92);c.rotate(-.05);crown_(c,66,82);c.restore();c.strokeStyle=Q.ink;c.lineWidth=11;c.beginPath();c.arc(30,28+sw*2,16,0,TAU);c.stroke();c.strokeStyle=Q.goldL;c.lineWidth=6;c.stroke();ring_(c,30,52+sw*2,7,R);c.restore()};

/* the shadow-catcher: hair of curling dark water */
drawSimhika=(c,t,open,hurt)=>{const D=hurt?'#7a3350':'#33264f',M=hurt?'#94445c':'#4b3668',C='#f0dcc0',lk=(x,y,s,d)=>curl(c,x,y,s,d,C);
  for(let i=0;i<13;i++){const u=i/12,a=-2.6+u*2.75,R=205+26*Math.sin(i*2.4)+Math.sin(t*2.3+i)*10,x=70,y=10,k=Math.sin(t*2+i)*10,p=[[x+Math.cos(a)*50,y+Math.sin(a)*50],[x+Math.cos(a)*R*.62,y+Math.sin(a)*R*.64],[x+Math.cos(a+.18)*R*.98+k,y+Math.sin(a+.14)*R],[x+Math.cos(a+.42)*R*1.12+k,y+Math.sin(a+.32)*R*1.06],[x+Math.cos(a+.5)*R*.98+k,y+Math.sin(a+.42)*R*.94]];
    limb(c,p,[80,62,36,18,6],i%2?D:M,Q.ink,2.8);line(c,p.slice(1,4),C,2.4)}
  const bd=[[-96,-52],[-70,-122],[0,-154],[90,-142],[152,-70],[172,60],[192,240],[160,430],[-70,430],[-84,200],[-112,96],[-124,20]];S_(c,bd,D,3.4);
  c.save();spline(c,bd,true);c.clip();for(let j=0;j<7;j++)for(let i=0;i<4;i++)lk(-70+i*76+(j%2)*38,176+j*46+Math.sin(t*1.6+i+j)*4,.5,(i+j)%2?1:-1);c.restore();
  /* mask of the face */
  S_(c,[[-98,-44],[-78,-104],[-6,-128],[72,-116],[112,-60],[104,40],[62,118],[-40,130],[-104,92],[-116,24]],M,2.6);
  const oh=30+open*82,ow=54+open*34;ring_(c,0,0,0,D,0);c.save();c.translate(-20,18);c.rotate(-.06);disc(c,0,0,ow+17,Q.ink,oh+17);disc(c,0,0,ow+14,Q.red,oh+14);for(let i=0;i<18;i++){const a=i/18*TAU;disc(c,Math.cos(a)*(ow+8),Math.sin(a)*(oh+8),3,Q.goldL)}disc(c,0,0,ow+2,Q.ink,oh+2);c.beginPath();c.ellipse(0,0,ow,oh,0,0,TAU);c.clip();
  c.fillStyle='#4d1118';c.fillRect(-200,-200,400,400);for(let i=0;i<4;i++)disc(c,8,10,ow*(.78-i*.19),['#8e2320','#c9402a','#e8811f','#f6d774'][i],oh*(.78-i*.19));
  for(let i=0;i<9;i++){const u=i/8,x=-ow+u*ow*2,e=Math.sqrt(Math.max(0,1-(u*2-1)**2));S_(c,[[x-9,-oh*e-6],[x,-oh*e+(i%2?20:36)],[x+9,-oh*e-6]],'#fff6de',2);S_(c,[[x-9,oh*e+6],[x,oh*e-(i%2?28:16)],[x+9,oh*e+6]],'#fff6de',2)}c.restore();
  const up=open*15;for(const[x,y,s,a]of[[-62,-78-up,.98,.3],[42,-88-up,1.15,-.12]]){ring_(c,x,y,27*s,Q.goldL);disc(c,x,y,21*s,'#fff8e6');disc(c,x-6*s,y+2,11*s,Q.red);disc(c,x-6*s,y+2,5.4*s,Q.ink);limb(c,[[x-36*s,y-24*s+a*30],[x,y-38*s],[x+36*s,y-24*s-a*30]],[5,15,5],Q.ink)}
  S_(c,[[-28,-62-up],[-14,-78-up],[4,-62-up],[0,-50-up*.6],[-26,-49-up*.6]],D,2.4);S_(c,[[-14,-122-up*.4],[-4,-104-up*.4],[-14,-88-up*.4],[-24,-104-up*.4]],Q.red,2);
  for(const[x,y]of[[118,30],[-116,54]]){c.strokeStyle=Q.ink;c.lineWidth=11;c.beginPath();c.arc(x,y+Math.sin(t*2)*2,17,0,TAU);c.stroke();c.strokeStyle=Q.goldL;c.lineWidth=6;c.stroke()}};
shadowHand=(c,t,s,col='#33264f',rim='#f0dcc0')=>{const w=Math.sin(t*3+s)*4,k=Q.ink;limb(c,[[0,420],[w*1.5,200],[-w,70],[0,0]],[84,58,44,40],col,k,3);for(let i=0;i<5;i++)curl(c,-w*.5,60+i*70,.34+i*.05,i%2?1:-1,rim);
  for(const[x,y,a,l]of[[-24,-34,-.42,60],[-8,-44,-.14,74],[10,-44,.12,72],[25,-34,.38,60]]){const q=a+Math.sin(t*4+x)*.07,X=x+Math.sin(q-.5)*l,Y=y-Math.cos(q-.5)*l;limb(c,[[x,y+8],[x+Math.sin(q)*l*.55,y-Math.cos(q)*l*.55],[X,Y]],[17,15,9],col,k,2.4);S_(c,[[X-5,Y+4],[X-1,Y-15],[X+6,Y+3]],Q.red,1.8)}
  limb(c,[[-24,-2],[-50,-18],[-58,-42]],[19,15,9],col,k,2.4);S_(c,[[-26,6],[-32,-26],[-10,-46],[18,-44],[34,-20],[26,10]],col,2.8);ring_(c,1,-16,11,Q.red);disc(c,1,-16,5,Q.goldL);S_(c,[[-26,14],[26,14],[27,28],[-27,28]],Q.gold,2.4)};
drawPools=(c,t)=>{for(const e of G.ents){if(e.k!='pool'||e.dead)continue;const x=e.x-G.cam;if(x<-e.w||x>v.w+e.w)continue;c.save();const D='#33264f',C='#f0dcc0';
  const n=Math.round(e.w/52);for(let i=0;i<n;i++){const a=x-e.w/2+(i+.5)*e.w/n,h=76+50*Math.sin(t*2.1+i*1.8)+(e.on?90:0),k=Math.sin(t*1.6+i*2)*22,d=i%2?1:-1,p=[[a,SEA+22],[a+k*.3,SEA-h*.45],[a+k,SEA-h*.9],[a+k+d*16,SEA-h],[a+k+d*20,SEA-h*.82]];limb(c,p,[30,21,13,8,4],i%2?D:'#4b3668',Q.ink,2.6);line(c,p.slice(0,3),C,2)}
  disc(c,x,SEA+18,e.w*.58+3,Q.ink,41);disc(c,x,SEA+18,e.w*.58,D,38);for(let j=1;j<4;j++){c.beginPath();c.ellipse(x,SEA+18,e.w*(.58-j*.12),38-j*8,0,t*.8*(j%2?1:-1),t*.8*(j%2?1:-1)+4.9);c.strokeStyle=C;c.lineWidth=2.6;c.lineCap='round';c.stroke()}
  for(let i=0;i<3;i++){const a=x+(i-1)*e.w*.27,b=Math.sin(t*1.7+i*2)>-.8?1:.12;for(const s of[-13,13]){disc(c,a+s,SEA+14,10,Q.ink,7.5*b);disc(c,a+s,SEA+14,8,Q.goldL,5.6*b);disc(c,a+s-1,SEA+14,3,Q.red,4*b)}}
  c.setLineDash([2,16]);c.lineCap='round';c.strokeStyle='#fff3cf';c.lineWidth=5;c.lineDashOffset=-t*20;c.beginPath();c.moveTo(x-e.w/2,225);c.lineTo(x+e.w/2,225);c.stroke();c.restore()}};

/* Lankini at the gate */
drawLankini=(c,t,o)=>{const S='#6f86a8',D='#506688',y0=Math.sin(t*1.8)*3,h=o.hurt||0;
  /* veil */
  S_(c,[[-20,-296+y0],[34,-312+y0],[88,-268+y0],[118,-150],[146,-20+Math.sin(t*2)*8],[150,110+Math.sin(t*2)*10],[104,150],[60,20],[34,-120]],Q.green,3);for(const p of[[[60,-280],[96,-150],[122,-10],[120,120]],[[40,-250],[72,-130],[94,0],[104,110]]])line(c,p,Q.goldL,2.6);{const s=sample([[88,-262],[116,-150],[142,-20],[146,104]],5);for(const p of s)disc(c,p[0]-8,p[1],3.6,Q.goldL)}
  limb(c,[[56,-170+y0],[108,-112],[94,-44]],[42,34,22],D,Q.ink,2.8);S_(c,[[84,-62],[106,-56],[102,-44],[80,-50]],Q.gold,2.2);
  /* skirt, one woven band after another */
  const sk=[[-46,-20],[46,-24],[86,90],[116,262],[-116,262],[-80,100]];S_(c,sk,Q.red,3);c.save();spline(c,sk,true);c.clip();for(const[y,hh,k]of[[70,16,Q.gold],[86,34,Q.indigo],[120,12,Q.gold],[204,14,Q.gold],[218,40,Q.green]]){c.beginPath();c.moveTo(-140,y);c.quadraticCurveTo(0,y+22,140,y);c.lineTo(140,y+hh);c.quadraticCurveTo(0,y+hh+22,-140,y+hh);c.closePath();c.fillStyle=k;c.fill();c.strokeStyle=Q.ink;c.lineWidth=2.2;c.stroke()}
  for(let i=-4;i<5;i++){disc(c,i*22,112-Math.abs(i)*1.6,4.6,Q.goldL);S_(c,[[i*26,232],[i*26+8,246],[i*26,260],[i*26-8,246]],Q.goldL,1.6)}for(const[a,b]of[[-30,30],[6,20],[34,44],[-12,52],[-50,160],[-16,170],[20,176],[56,164],[84,158],[-84,158],[2,150],[-34,188],[40,190]])disc(c,a,b,3.6,Q.goldL);c.restore();
  S_(c,[[-22,-14],[20,-14],[26,60],[14,140],[-10,140],[-26,60]],Q.gold,2.6);for(let i=0;i<4;i++)S_(c,[[-2,6+i*32],[8,18+i*32],[-2,32+i*32],[-12,18+i*32]],i%2?Q.green:Q.red,1.8);
  /* waist and bodice */
  S_(c,[[-46,-20],[-40,-74],[-60,-140+y0],[-58,-186+y0],[0,-200+y0],[60,-186+y0],[62,-140+y0],[40,-74],[46,-22]],S,2.8);const bo=[[-52,-96+y0*.5],[-68,-146+y0],[-60,-188+y0],[-20,-196+y0],[0,-176+y0],[20,-196+y0],[62,-188+y0],[68,-146+y0],[50,-96+y0*.5],[0,-88+y0*.5]];S_(c,bo,Q.gold,2.8);scal(c,bo,'#a8731c',20);line(c,[[-54,-106+y0*.6],[0,-98+y0*.6],[52,-106+y0*.6]],Q.red,7);
  for(let i=0;i<9;i++){const u=i/8;ring_(c,-34+68*u,-188+y0+Math.sin(u*Math.PI)*34,5,i%2?Q.cream:Q.red,1.8)}limb(c,[[-50,-22],[0,-14],[50,-22]],[18,20,18],Q.gold,Q.ink,2.6);for(let i=-2;i<3;i++)disc(c,i*20,-18+(2-Math.abs(i))*1.6,4,Q.red);disc(c,-2,-54,3,Q.ink);
  limb(c,[[2,-190+y0],[-4,-222+y0]],[34,30],S,Q.ink,2.6);S_(c,[[-22,-206+y0],[22,-206+y0],[24,-194+y0],[-22,-192+y0]],Q.gold,2.2);
  /* profile */
  c.save();c.translate(-12,-250+y0);c.rotate(-.04+h*.3);S_(c,[[14,-52],[46,-34],[50,2],[36,30],[22,30]],'#241a30',2.6);
  S_(c,[[-28,-42],[4,-54],[36,-34],[36,0],[20,28],[-10,38],[-28,34],[-33,26],[-30,20],[-38,17],[-35,10],[-39,7],[-50,2],[-42,-12],[-37,-26]],S,2.8);eye_(c,-14,-10,.72,.04,-10,'#fff8e6',Q.red);line(c,[[-34,-24],[-14,-31],[12,-24]],Q.ink,4);
  line(c,[[-36,16],[-22,18],[-12,13]],Q.red,5);S_(c,[[-31,18],[-27,30],[-23,18]],'#fff6de',1.6);ring_(c,-40,8,4,Q.goldL,1.6);ring_(c,-28,-34,5,Q.red,1.6);c.save();c.translate(4,-40);c.rotate(.06);crown_(c,44,74,Q.red);c.restore();c.strokeStyle=Q.ink;c.lineWidth=9;c.beginPath();c.arc(26,16,11,0,TAU);c.stroke();c.strokeStyle=Q.goldL;c.lineWidth=5;c.stroke();c.restore();
  const a=o.arm||0,px=lerp(-104,-138,a),py=lerp(-96,-146,a)+(o.aim||0);c.save();c.translate(px,py);c.rotate(lerp(1.2,0,ease(a*1.5)));limb(c,[[-150,0],[150,0]],[10,10],'#7c4a1c',Q.ink,2.4);for(let i=0;i<6;i++)S_(c,[[-120+i*46,-6],[-110+i*46,-6],[-110+i*46,6],[-120+i*46,6]],Q.gold,1.6);S_(c,[[-146,-9],[-174,-28],[-236,0],[-174,28],[-146,9]],Q.cream,2.8);line(c,[[-150,0],[-226,0]],Q.ink,2.2);S_(c,[[-150,-13],[-136,-13],[-136,13],[-150,13]],Q.red,2.2);c.restore();
  limb(c,[[-64,-172+y0],[lerp(-104,-102,a),lerp(-126,-112,a)],[px,py]],[44,34,22],S,Q.ink,2.8);ring_(c,px,py,15,S,2.6);disc(c,px,py,6,Q.red);ring_(c,-66,-176+y0,20,Q.gold,2.6);disc(c,-66,-176+y0,9,Q.red);band(c,lerp(-86,-82,a),lerp(-150,-142,a),2.1,14,46)};
drawGuard=(c,t)=>{const f=Math.sin(t*13);for(const s of[1,-1]){c.save();c.translate(6,-8);c.scale(1,s>0?1:.78);S_(c,[[0,0],[8,-30*f-10],[34,-50*f-8],[70,-34*f],[52,-20*f+4],[46,-10*f+12],[32,-6*f+12],[16,6]],s>0?Q.gold:'#c98a2a',2.4);for(const p of[[[6,-4],[22,-26*f-4],[58,-32*f-1]],[[10,0],[28,-14*f+2],[46,-14*f+7]]])line(c,p,Q.red,2.4);c.restore()}
  S_(c,[[-20,-8],[-4,-20],[20,-13],[36,5],[22,16],[-4,18],[-20,8]],Q.red,2.4);for(const[a,b]of[[2,-8],[12,0],[0,6],[20,6]])disc(c,a,b,2.6,Q.goldL);
  S_(c,[[-42,-14],[-27,-26],[-9,-20],[-6,-2],[-17,12],[-35,10],[-47,-2]],'#5c6f7c',2.4);S_(c,[[-30,-22],[-32,-42],[-19,-23]],Q.cream,2);S_(c,[[-16,-21],[-6,-39],[-7,-16]],Q.cream,2);for(const x of[-32,-17]){ring_(c,x,-9,6,'#fff8e6',1.8);disc(c,x-2,-9,2.8,Q.ink)}line(c,[[-41,-18],[-31,-19],[-24,-13]],Q.ink,3);line(c,[[-23,-13],[-15,-19],[-8,-17]],Q.ink,3);S_(c,[[-39,0],[-26,1],[-12,0],[-26,9]],Q.red,2);S_(c,[[-36,1],[-34,8],[-31,1]],'#fff6de',1.2);S_(c,[[-22,1],[-19,8],[-16,1]],'#fff6de',1.2)};

/* ---------- fire, houses, towers, the city ---------- */
flame=(c,x,y,h,w,t,p,k=0)=>{for(const[s,col]of[[1,'#d9381e'],[.7,'#ef8a24'],[.38,Q.goldL]]){const H=h*s*(1+.16*Math.sin(t*11+p)),W=w*s*1.12,a=Math.sin(t*8+p*1.7)*w*.22,b=k*H+Math.sin(t*6.3+p)*w*.4;c.beginPath();c.moveTo(x-W/2,y);c.bezierCurveTo(x-W*.8,y-H*.35,x-W*.1+a+k*H*.4,y-H*.5,x+b,y-H);c.bezierCurveTo(x+W*.18+a+k*H*.5,y-H*.62,x+W*.8,y-H*.32,x+W/2,y);c.quadraticCurveTo(x,y+w*.24,x-W/2,y);if(s==1){c.strokeStyle=Q.ink;c.lineWidth=Math.min(4.6,1.6+w*.07);c.lineJoin='round';c.stroke()}c.fillStyle=col;c.fill()}};
const dome_=(x,X,Y,w,h,f)=>{shape(x,[[X-w*.8,Y],[X-w*1.02,Y-h*.32],[X-w*.62,Y-h*.6],[X,Y-h],[X+w*.62,Y-h*.6],[X+w*1.02,Y-h*.32],[X+w*.8,Y]],f,Q.ink,2.4);for(const d of[-.42,0,.42])line(x,[[X+d*w,Y-3],[X+d*w*1.1,Y-h*.4],[X,Y-h*.92]],Q.ink,1.3);line(x,[[X,Y-h+3],[X,Y-h-15]],Q.ink,3);disc(x,X,Y-h-9,4.6,Q.ink);disc(x,X,Y-h-9,3,Q.goldL)};
paintHouse=(P,q,k)=>{const good=k==3,W=190,H=620,c=cnv(W*q,(H+90)*q),x=c.getContext('2d');x.scale(q,q);x.translate(W/2,90);const A=good?Q.cream:['#e8b840','#e0a040','#efc65c'][k],B=good?'#8fb0b4':['#b32a20','#7d3a4a','#2f6a5b'][k],w0=k==1?62:56;
  wall_(x,-w0,66,w0*2,H,A);let j=0;for(let y=88;y<H;y+=0){const m=j++%3;if(m==0){for(let i=0;i<3;i++)arch_(x,-w0+9+i*(w0*2-14)/3,y,(w0*2-14)/3-8,50,i%2?Q.indigo:B);y+=58}else if(m==1){wall_(x,-w0-5,y,w0*2+10,12,Q.cream);y+=12;wall_(x,-w0,y,w0*2,30,B);for(let i=0;i<5;i++){const X=-w0+13+i*(w0*2-26)/4;S_(x,[[X,y+5],[X+8,y+15],[X,y+25],[X-8,y+15]],Q.goldL,1.4)}y+=30;wall_(x,-w0-5,y,w0*2+10,8,Q.cream);y+=16}else{for(let i=0;i<7;i++){disc(x,-w0+12+i*(w0*2-24)/6,y+6,3.4,B)}y+=18}}
  wall_(x,-w0-10,58,w0*2+20,13,Q.cream);for(let i=-3;i<=3;i++)S_(x,[[i*17-6,71],[i*17+6,71],[i*17,84]],B,1.6);const R=good?Q.gold:B;
  if(k==1){for(const X of[-34,34]){wall_(x,X-15,32,30,26,A,2);arch_(x,X-7,38,14,20,Q.indigo);dome_(x,X,32,18,32,R)}wall_(x,-13,18,26,40,A,2);arch_(x,-7,28,14,30,R);dome_(x,0,18,18,42,R)}
  else if(k==2){wall_(x,-40,28,80,30,A,2);for(const X of[-24,0,24])arch_(x,X-9,34,18,24,Q.indigo);S_(x,[[-54,29],[-38,8],[0,-6],[38,8],[54,29]],R,2.4);for(let i=-3;i<4;i++)disc(x,i*13,22-(3-Math.abs(i))*2,2.8,Q.goldL);dome_(x,0,-4,15,34,Q.gold)}
  else{wall_(x,-34,24,68,34,A,2);for(const X of[-16,16])arch_(x,X-11,30,22,28,Q.indigo);dome_(x,0,24,36,62,R)}
  const F=k==2?-52:k==1?-40:-54;line(x,[[0,F+10],[0,F-22]],Q.ink,3);S_(x,[[1,F-23],[32,F-16],[24,F-11],[32,F-4],[1,F-5]],good?'#e8811f':Q.red,2);
  if(good){for(let i=0;i<3;i++)mTree(x,-60+i*9,46,.36,rng(i),MP[1]);wall_(x,-76,48,34,11,Q.red,2)}c.wU=W;c.hU=H+90;c.top=90;return c};
paintRoofs=(P,q)=>{const W=1600,H=230,c=cnv(W*q,H*q),x=c.getContext('2d'),r=rng(88);x.scale(q,q);for(const[y,s,cols]of[[40,1,['#5a2b3a','#6b3330','#4a2540']],[84,1.3,['#3a1c30','#46222c','#30182c']]]){const n=Math.round(W/(66*s));for(let i=0;i<n;i++){const X=i*W/n,w=W/n+8,h=(16+r()*40)*s,f=cols[i%3],ty=r(),Y=y+36-h;for(const o of i==0?[0,W]:i==n-1?[0,-W]:[0]){const X0=X+o;wall_(x,X0,Y,w,H,f,2);if(ty>.6)dome_(x,X0+w/2,Y,w*.3,30*s,cols[(i+1)%3]);else if(ty>.3)S_(x,[[X0-4,Y+1],[X0+w/2,Y-22*s],[X0+w+4,Y+1]],cols[(i+1)%3],2);else for(let k=0;k<3;k++)arch_(x,X0+4+k*w/3,Y-12,w/3-7,13,f);for(let k=0;k<2;k++)arch_(x,X0+w*(.2+k*.36),Y+14,w*.2,20*s,i%2?Q.gold:'#d9702a')}}}return c};
paintTower=(P,q)=>{const c=cnv(150*q,620*q),x=c.getContext('2d');x.scale(q,q);x.beginPath();x.moveTo(50,96);x.lineTo(100,96);x.lineTo(118,620);x.lineTo(32,620);x.closePath();x.fillStyle='#d9a23a';x.fill();x.save();x.clip();for(let y=110,j=0;y<620;y+=0){if(j++%2){x.fillStyle=Q.red;x.fillRect(20,y,110,26);for(let i=0;i<5;i++)disc(x,43+i*16,y+13,4,Q.goldL);for(const z of[y,y+26])line(x,[[20,z],[130,z]],Q.ink,2);y+=26}else{arch_(x,64,y+12,22,42,Q.indigo);y+=64}}x.restore();x.strokeStyle=Q.ink;x.lineWidth=3;x.stroke();
  wall_(x,26,84,98,17,Q.cream);for(let i=0;i<6;i++)S_(x,[[31+i*15,101],[43+i*15,101],[37+i*15,113]],Q.red,1.6);wall_(x,36,44,10,40,Q.gold);wall_(x,104,44,10,40,Q.gold);S_(x,[[56,84],[62,72],[88,72],[94,84]],Q.red,2.2);flame(x,75,74,32,22,.3,1);S_(x,[[18,47],[56,36],[75,6],[94,36],[132,47]],Q.red,2.8);line(x,[[24,43],[75,38],[126,43]],Q.goldL,3);disc(x,75,8,5,Q.ink);disc(x,75,8,3.4,Q.goldL);return c};
/* the golden city on its hill, 1500 x 560 */
paintLanka=(P,q)=>{const W=1500,H=560,m=W>2e3?1:q*.8,c=cnv(W*m,H*m),x=c.getContext('2d'),M=MP[W_ci(P)],r=rng(17);x.scale(m,m);const top=X=>H-70-250*Math.pow(Math.max(0,Math.sin(X/W*Math.PI)),.7);
  x.save();x.translate(60,H-190);cones(x,r,W-120,150,M.hill,0,.9);x.restore();
  for(let row=0;row<4;row++){const f=[1,.74,.47,.2][row],n=[9,11,13,15][row];for(let i=0;i<n;i++){const u=.1+.8*(i+.5)/n,X=u*W,Y=lerp(H-34,top(X),f)+((i*37+row*11)%5)*5,w=58+(i*53+row*29)%44,h=54+(i*31)%24,g=['#e8b840','#f0cc6a','#d99a2e',Q.cream][(i+row)%4],t=(i+row)%3;wall_(x,X-w/2-9,Y+h,w+18,70,['#d99a2e','#c98a2a','#e0a840','#c07c28'][row]);merl_(x,X-w/2-9,Y+h,w+18);pav_(x,X-w/2,Y,w,h,g,t==0?Q.red:t==1?Q.gold:null)}}
  /* outer wall and gate */
  const gy=H-66;wall_(x,120,gy,W-240,70,'#d99a2e');merl_(x,120,gy,W-240);for(let X=140;X<W-150;X+=46)arch_(x,X,gy+16,24,40,(X/46|0)%2?Q.indigo:Q.red);wall_(x,W/2-62,gy-46,124,120,Q.gold);merl_(x,W/2-62,gy-46,124);arch_(x,W/2-40,gy-26,80,100,Q.red);arch_(x,W/2-24,gy,48,74,Q.ink);for(const X of[W/2-86,W/2+62,150,W-190]){wall_(x,X,gy-34,26,110,Q.cream);dome_(x,X+13,gy-34,17,34,Q.red)}
  x.globalCompositeOperation='source-atop';x.globalAlpha=.4;x.fillStyle=M.ground;x.fillRect(0,0,W,H);return c};
const W_ci=P=>Math.max(0,PAL.indexOf(P));
/* inside her: ribs and a small brave light */
function insideArt(c,a,H){const t=G.t;c.save();c.globalAlpha=a;c.fillStyle='#3d1020';c.fillRect(-20,v.top-20,v.w+40,v.bot-v.top+40);for(let i=9;i>0;i--){const R=i*95-((t*60)%95);if(R>0)disc(c,H+R*.25,hero.y,R,i%2?'#5c1622':'#7a2024',R*.78+Math.sin(t*4+i)*6)}for(let i=0;i<22;i++){const X=(i+.5)*v.w/22;for(const s of[-1,1]){const Y=s<0?v.top-20:v.bot+20,l=(i%2?90:140)+Math.sin(t*3+i)*8;S_(c,[[X-22,Y],[X,Y-s*l],[X+22,Y]],'#fff0d2',3)}}for(let i=0;i<20;i++){c.save();c.translate(H,hero.y);c.rotate(i/20*TAU+t*.4);S_(c,[[74,-6],[i%2?112:96,0],[74,6]],i%2?Q.red:Q.goldL,2);c.restore()}disc(c,H,hero.y,76,Q.ink);disc(c,H,hero.y,73,Q.goldL);c.restore()}

/* spouts and leaping serpents */
const ent1=drawEnt;drawEnt=(c,e,t)=>{const x=e.x-G.cam;if(x<-460||x>v.w+520)return;
  if(e.k=='spout'){const h=e.h,A=W.M.sea[0],sw=Math.sin(e.t*1.7+e.s*2)*46,mid=u=>x+sw*Math.pow(u,.8)+Math.sin(u*7-e.t*6)*9*u*(1.2-u),wd=u=>15+30*Math.pow(1-u,6)+u*u*34,L=[],R=[];for(let j=0;j<=14;j++){const u=j/14;L.push([mid(u)-wd(u),SEA+14-u*h]);R.unshift([mid(u)+wd(u),SEA+14-u*h])}S_(c,[...L,...R],mix(A,W.M.sea[1],.25),3.2);
    c.save();spline(c,[...L,...R],true);c.clip();c.lineCap='round';for(let i=0;i<13;i++){const u=(i/13+t*.36)%1,X=mid(u),w=wd(u)+3,y=SEA+8-u*h;for(let k=0;k<3;k++){c.strokeStyle=Q.cream;c.globalAlpha=k?.5:1;c.lineWidth=k?1.6:3.4;c.beginPath();c.moveTo(X-w,y+w*.2+k*6);c.quadraticCurveTo(X,y+w*.8+k*6,X+w,y-w*.4+k*6);c.stroke()}}c.restore();
    const X=mid(1),y=SEA+4-h;for(const f of[3.2,0])for(const[a,b,r]of[[-44,4,17],[44,4,17],[-20,-8,20],[22,-9,20],[0,2,22]])disc(c,X+a,y+b+Math.sin(t*5+a)*3,r+f,f?Q.ink:mix(A,Q.cream,.35),(r+f)*.86);curl(c,X-26,y-2+Math.sin(t*5)*2,.42,1,Q.cream);curl(c,X+28,y-3-Math.sin(t*5)*2,.42,-1,Q.cream);return}
  if(e.k=='naga'){if(e.go==null||e.go>1.6)return;const p=[],w=[],K=['#c9563c','#3f8f72','#3a6f86'][Math.abs(e.x|0)%3];for(let i=0;i<13;i++){const a=nagaAt(e,e.go-(12-i)*.035);p.push([a[0]-G.cam,a[1]]);w.push(8+24*Math.sin(Math.min(1,(i+1)/9)*1.6))}c.save();c.beginPath();c.rect(-50,v.top,v.w+600,SEA+12-v.top);c.clip();limb(c,p,w,K,Q.ink,3);
    for(let i=1;i<12;i++){const a=p[i],b=p[i+1],n=Math.atan2(b[1]-a[1],b[0]-a[0]);c.save();c.translate(a[0],a[1]);c.rotate(n);S_(c,[[-7,0],[0,-w[i]*.38],[7,0],[0,w[i]*.38]],i%2?Q.goldL:Q.cream,1.6);c.restore()}
    const a=p[12],b=p[10],an=Math.atan2(a[1]-b[1],a[0]-b[0]);if(e.go<1.04)snakeHead(c,a[0],a[1],an-Math.PI,1.22,K,'#f0d79c');c.restore();return}
  if(e.k=='tower'){const top=SEA-e.h,ly=top+66,a=beamA(e),hot=e.see>0;if(x>-60){c.save();c.globalAlpha=.5;for(let i=0;i<5;i++){c.beginPath();c.moveTo(x,ly);c.arc(x,ly,640,a-.14+i*.056,a-.14+(i+1)*.056);c.closePath();c.fillStyle=hot?(i%2?Q.red:'#ef7a50'):i%2?Q.goldL:'#fff3cf';c.fill()}c.globalAlpha=1;c.strokeStyle=hot?Q.red:Q.goldL;c.lineWidth=3;c.beginPath();for(const s of[-.14,.14]){c.moveTo(x,ly);c.lineTo(x+Math.cos(a+s)*640,ly+Math.sin(a+s)*640)}c.stroke();c.restore()}const q=W.tower.width/150,h=Math.min(620,e.h+30);c.drawImage(W.tower,0,0,W.tower.width,h*q,x-75,top,150,h);return}
  if(e.k=='house'&&e.good){c.save();c.translate(x,SEA-e.h+6);c.rotate(t*.3);for(let i=0;i<24;i++){c.rotate(TAU/24);line(c,[[92,0],[i%2?122:108,0]],Q.cream,4)}c.restore()}
  ent1(c,e,t)};
