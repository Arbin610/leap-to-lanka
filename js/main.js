'use strict';
{
/* ---------- interface ---------- */
const root=$('ui'),esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m])),num=n=>Math.floor(n).toLocaleString('en-IN');
const btn=(a,t,c='')=>`<button data-a="${a}" class="${c}">${esc(t)}</button>`;
const lot=n=>`<span class="lot" role="img" aria-label="${n} / 3">${[0,1,2].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
const LOT='<svg viewBox="0 0 40 30"><path d="M20 2c6 7 7 16 0 25C13 18 14 9 20 2Z"/><path d="M8 7c7 3 11 10 11 20C10 25 5 16 8 7Zm24 0c-7 3-11 10-11 20 9-2 14-11 11-20Z"/><path d="M1 15c8-1 14 4 17 12C9 29 2 24 1 15Zm38 0c-8-1-14 4-17 12 9 2 16-3 17-12Z"/></svg>';
const FL='<svg class="fl" viewBox="0 0 24 24" aria-hidden="true"><g fill="#d9560f"><circle cx="12" cy="4.6" r="4"/><circle cx="17.8" cy="7.4" r="4"/><circle cx="19.2" cy="13.6" r="4"/><circle cx="15.2" cy="18.6" r="4"/><circle cx="8.8" cy="18.6" r="4"/><circle cx="4.8" cy="13.6" r="4"/><circle cx="6.2" cy="7.4" r="4"/></g><circle cx="12" cy="12" r="6.6" fill="#ffa928"/><circle cx="12" cy="12" r="3.2" fill="#ffe38a"/></svg>';
const IC={album:'M4 5h24v22H4zM8 21l6-8 5 6 3-3 4 5M21 11h.1',endless:'M3 14c4-9 8-9 12 0s8 6 14-4M3 24c4-5 8-5 12 0s8 4 14-3',chapters:'M4 6h10v20H4zM18 6h10v20H18z',boons:'M18 3 7 18h8l-2 11 12-16h-8z',missions:'M6 8l3 3 5-6M18 8h9M6 20l3 3 5-6M18 20h9',looks:'M11 4 4 9l3 6 3-2v15h12V13l3 2 3-6-7-5c-2 4-8 4-10 0z',settings:'M4 9h13M23 9h5M4 23h5M15 23h13M20 5v8M12 19v8'};
const tile=(a,t,dot)=>`<button data-a="${a}" class="tile"><svg viewBox="0 0 32 32"><path d="${IC[a]}"/></svg><span>${esc(t)}</span>${dot?'<i class="dot"></i>':''}</button>`;
const wallet=()=>`<div class="wallet">${FL}<b>${num(save.wallet)}</b></div>`;

/* ---------- things to work towards ---------- */
const BOON={dash:[150,450,1100],magnet:[120,300,700,1500],giant:[180,420,900,1800],garland:[200,500,1000,2000],body:[600,1600]};
const LOOKS={saffron:0,peacock:500,lotus:900,forest:1400,moon:-15};
const lotuses=()=>save.lotus.reduce((a,b)=>a+b,0),cost=k=>BOON[k][own(k)];
const MIS={garland:8,foe:10,jaw:6,smash:5,flower:250,flow:2,fire:40,close:8,lotus:2};
function missions(){while(save.mis.length<3){const o=Object.keys(MIS).filter(k=>!save.mis.some(m=>m.k==k)&&k!=save.lastM&&!(k=='lotus'&&lotuses()>=16)&&!(k=='fire'&&save.open<5)),k=save.total<60&&save.mis.length==0?'garland':o[Math.random()*o.length|0];save.mis.push({k,p:0,n:Math.max(1,Math.round(MIS[k]*(k=='lotus'?1:1+save.tier*.18)*(save.tier?1:.6))),r:Math.min(400,80+save.tier*15)})}store()}
const ready=()=>save.mis.some(m=>m.p>=m.n),afford=()=>Object.keys(BOON).some(k=>cost(k)&&cost(k)<=save.wallet);
const goal=()=>{const k=Object.keys(BOON).filter(cost).sort((a,b)=>cost(a)-cost(b))[0];if(!k)return'';const c=cost(k);return`<button class="goal" data-a="boons"><span>${T.nextgoal(Math.max(0,c-save.wallet),T.b[k][0])}</span><i style="--w:${Math.min(100,save.wallet/c*100)}%"></i></button>`};
const misRows=()=>`<ul class="mis">${save.mis.map((m,i)=>`<li class="${m.p>=m.n?'ok':''}"><span>${T.m[m.k](m.n)}</span>${m.p>=m.n?`<button data-a="claim" data-i="${i}" class="main">${T.claim} ${FL}${m.r}</button>`:`<em>${num(m.p)} / ${num(m.n)}</em>`}<i style="--w:${m.p/m.n*100}%"></i></li>`).join('')}</ul>`;
const gains=()=>`<div class="gain">${FL}<b id="gain">0</b><span>${T.earned}</span></div>`;
let toastT;window.toast=s=>{const e=$('toast');e.textContent=s;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),2400)};

/* ---------- one sky a day, and links that carry a ghost ---------- */
const hosted=/^https?:$/.test(location.protocol)&&!/claude/.test(location.hostname);
const dayKey=()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
const skyOf=n=>(n*7+(n/100|0))%5;
const link=()=>{const u=window.GAME_URL||(hosted?location.origin+location.pathname:'');return u?`${u}#race=${G.seed}.${Math.floor(G.score)}.${G.trail}`:''};
const dareText=()=>{const u=link();return u?T.dare(num(G.score),u):T.share(num(G.score),T.today)};
const readRace=()=>{const m=/^#race=(\d{1,9})\.(\d{1,8})\.((?:[\w-]{2}){1,730})$/.exec(location.hash);return m&&{seed:+m[1],rival:+m[2],trail:m[3]}};
let RACE=readRace(),installer=null,shot=null;
addEventListener('hashchange',()=>{RACE=readRace();if(RACE&&G.mode!='play'){G.mode='title';show('title')}});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installer=e;if(cur=='settings')show('settings')});
const flyDay=()=>{const k=dayKey(),d=save.dly;start(skyOf(k),{endless:1,seed:k,daily:k,trail:d.k==k?d.t:''});toast(T.fair)};
/* the poster is the real scene, painted tall, with the result lettered over it */
function poster(){
  const mode=G.mode,ci=G.ci,t=G.t,W0=1080,H0=1920,o=cnv(W0,H0),x=o.getContext('2d'),ty=hero.y;
  Object.assign(v,{w:700,tall:true,S:W0/700});const ex=700*16/9-720;v.top=-ex*.6;v.bot=720+ex*.4;cv.width=W0;cv.height=H0;
  G.mode='title';G.flash=0;G.shake=0;G.dark=0;G.t=1.2;W.build(ci,v,v.S);draw(0);x.drawImage(cv,0,0);G.mode=mode;G.t=t;hero.y=ty;resize();
  x.fillStyle='#b32a20';x.fillRect(0,1290,W0,H0-1290);for(const[y,h,k]of[[1284,6,'#2b1712'],[1308,5,'#f6d774'],[1890,5,'#f6d774']]){x.fillStyle=k;x.fillRect(0,y,W0,h)}
  x.textAlign='center';const w=(s,y,z,c,f='"Yatra One",Mukta')=>{x.font=`${z}px ${f}`;while(x.measureText(s).width>W0-110&&z>30)x.font=`${z-=4}px ${f}`;x.lineWidth=z*.13;x.lineJoin='round';x.strokeStyle='rgba(26,12,24,.9)';x.strokeText(s,W0/2,y);x.fillStyle=c;x.fillText(s,W0/2,y)};
  w(T.title,265,104,'#fff1cd');w(G.fair?T.today:G.endless?T.endless:T.ch[G.ci][0],1370,58,'#ffcf6a');w(num(G.score),1555,196,'#ffffff');w(T.beat,1690,74,'#f6d774');const u=window.GAME_URL||(hosted?location.host+location.pathname:'');if(u)w(u.replace(/^https?:\/\//,'').replace(/(index\.html)?$/,'').replace(/\/$/,''),1810,42,'#fff1cd','Mukta');
  return new Promise(r=>o.toBlob(b=>r(new File([b],'leap-to-lanka.png',{type:'image/png'})),'image/png'))}

/* what this flight added to the painting */
const strokes=()=>{const i=fi(),a=G.paint0||0,b=fo_()[i];if(b<=a)return'';return`<div class="fol"><canvas data-folio="${i}" data-from="${a}" data-n="${b}" width="960" height="600"></canvas><b>${b>=FOLIO?T.folioDone:T.strokes(b-a)}</b></div>`};
const paintFolios=()=>root.querySelectorAll('[data-folio]').forEach((c,k)=>setTimeout(()=>{const i=+c.dataset.folio,n=+c.dataset.n,f=c.dataset.from==null?n:+c.dataset.from,t0=performance.now()+350,D=Math.min(2600,500+(n-f)*110);const run=()=>{if(!c.isConnected)return;const u=calm?1:clamp((performance.now()-t0)/D,0,1);drawFolio(c,i,lerp(f,n,u));if(u<1)requestAnimationFrame(run)};run()},k*25));
let cur=null,prev=null,kb=false;addEventListener('keydown',()=>kb=true,true);addEventListener('pointerdown',()=>kb=false,true);
const fresh=()=>!save.seen;
const VIEW={
 title:()=>RACE?`<div class="title first"><h1><small>${T.who}</small>${T.title}</h1><nav><p class="dare">${T.raced(num(RACE.rival))}</p>${btn('race',T.race,'main huge')}${btn('norace',T.home,'quiet')}</nav></div>`:fresh()?`<div class="title first"><h1><small>${T.who}</small>${T.title}</h1><nav>${btn('hook',T.tapfly,'main huge')}${btn('set-lang',T.lang,'quiet')}</nav></div>`
  :`<div class="top">${wallet()}<button data-a="settings" class="gear" aria-label="${T.settings}"><svg viewBox="0 0 32 32"><path d="${IC.settings}"/></svg></button></div><div class="title"><h1><small>${T.who}</small>${T.title}</h1><nav><button data-a="cont" class="main huge">${T.fly}<small>${T.ch[save.open][0]}</small></button><div class="skies"><button data-a="today" class="today"><span>${T.today}</span><small>${T.todayb(save.dly.k==dayKey()?num(save.dly.s):'')}</small></button><button data-a="endless">${T.endless}</button></div><div class="tiles">${tile('album',T.album)}${tile('chapters',T.chapters)}${tile('boons',T.boons,afford())}${tile('missions',T.missions,ready())}</div></nav></div>`,
 intro:()=>`<div class="story"><p id="line" aria-live="polite">${T.intro[G.lineI]}</p>${G.lineI<2?`<div class="row">${btn('line',T.next,'main')}${btn('skip',T.skip,'quiet')}</div>`:`<button id="wake" class="main"><b></b><span>${T.remember}</span></button>`}</div>`,
 card:()=>{const c=T.ch[G.next];return`<div class="panel card"><div class="fol"><canvas data-folio="${G.next}" data-n="${fo_()[G.next]}" width="960" height="600"></canvas></div><h2>${c[0]}</h2><h3>${c[1]}</h3><p>${c[2]}</p>${btn('fly',T.fly,'main')}</div>`},
 settings:()=>`<div class="panel"><h2>${T.settings}</h2><div class="row">${btn('music',`${T.music}: ${save.music?T.on:T.off}`)}${btn('sfx',`${T.sound}: ${save.sfx?T.on:T.off}`)}</div><div class="row">${btn('set-lang',T.lang)}${btn('how',T.how)}</div>${installer?btn('install',T.install):''}${document.fullscreenEnabled?btn('full',T.full):''}${btn('home2',T.back,'main')}</div>`,
 how:()=>`<div class="panel"><h2>${T.how}</h2><dl>${T.howl.map(h=>`<dt>${h[0]}</dt><dd>${h[1]}</dd>`).join('')}</dl>${btn('back',T.back,'main')}</div>`,
 chapters:()=>`<div class="panel wide"><h2>${T.chapters}</h2><ol class="chs">${T.ch.map((c,i)=>{const o=i<=save.open;return`<li><button data-a="ch" data-i="${i}" class="ch c${i}" ${o?'':'disabled'}><canvas data-folio="${i}" data-n="${fo_()[i]}" width="480" height="300"></canvas><strong>${c[0]}</strong><em>${o?c[1]:T.locked}</em>${o?`<span>${lot(save.lotus[i])}${save.best[i]?num(save.best[i]):''}</span>`:''}</button></li>`}).join('')}</ol>${btn('home2',T.back,'main')}</div>`,
 album:()=>{const f=fo_(),i=G.folio;if(i==null)return`<div class="panel wide"><h2>${T.album}</h2><ol class="gal">${T.folio.map((s,i)=>`<li><button data-a="folio" data-i="${i}"><canvas data-folio="${i}" data-n="${f[i]}" width="480" height="300"></canvas><strong>${s}</strong><span>${f[i]>=FOLIO?T.finished:f[i]+' / '+FOLIO}</span></button></li>`).join('')}</ol><p class="soft">${T.howalbum}</p>${btn('home2',T.back,'main')}</div>`;
  return`<div class="panel wide album"><h2>${T.folio[i]}</h2><canvas data-folio="${i}" data-n="${f[i]}" width="960" height="600"></canvas><p>${f[i]>=FOLIO?T.finished:T.painted(f[i],FOLIO)}</p>${i==6?`<p class="soft">${T.howsky}</p>`:''}<div class="row">${btn('album',T.back)}${i==6?btn('endless',T.endless,'main'):i<=save.open?`<button data-a="ch" data-i="${i}" class="main">${T.flychapter}</button>`:''}</div></div>`},
 missions:()=>`<div class="panel"><h2>${T.missions}</h2>${wallet()}${misRows()}${btn('back',T.back,'main')}</div>`,
 boons:()=>`<div class="panel wide shop"><header><h2>${T.boons}</h2>${wallet()}</header><ul class="powers">${Object.keys(BOON).map(k=>{const c=cost(k);return`<li><div><strong>${T.b[k][0]}</strong><span>${T.b[k][1]}</span><u>${BOON[k].map((_,i)=>`<i class="${i<own(k)?'on':''}"></i>`).join('')}</u></div>${c?`<button data-a="buy" data-k="${k}" class="${c<=save.wallet?'main':''}" ${c<=save.wallet?'':'disabled'}>${FL}${num(c)}</button>`:`<em>${T.max}</em>`}</li>`}).join('')}</ul><h2>${T.looks}</h2><ul class="outfits">${Object.keys(LOOKS).map(k=>{const c=LOOKS[k],own=save.looks.includes(k),can=c<0?lotuses()>=-c:c<=save.wallet;return`<li><canvas width="300" height="200" data-look="${k}"></canvas><strong>${T.look[k]}</strong>${save.look==k?`<em>${T.worn}</em>`:own?`<button data-a="wear" data-k="${k}">${T.wear}</button>`:c<0&&!can?`<em>${T.need}: ${lotuses()}</em>`:`<button data-a="wear" data-k="${k}" class="${can?'main':''}" ${can?'':'disabled'}>${c<0?T.wear:FL+num(c)}</button>`}</li>`}).join('')}</ul>${btn('back',T.back,'main')}</div>`,
 pause:()=>`<div class="panel"><h2>${T.paused}</h2>${btn('resume',T.resume,'main')}<div class="row">${btn('restart',T.restart)}${btn('how',T.how)}</div><div class="row">${btn('music',`${T.music}: ${save.music?T.on:T.off}`)}${btn('sfx',`${T.sound}: ${save.sfx?T.on:T.off}`)}</div>${btn('home',T.home,'quiet')}</div>`,
 poster:()=>`<div class="panel post"><img src="${shot.url}" alt="${T.title}: ${num(G.score)}">${shot.can?btn('sharep',T.sharep,'main'):''}${hosted?`<a class="btn" download="leap-to-lanka.png" href="${shot.url}">${T.save}</a>`:`<p>${T.holdsave}</p>`}${btn('back',T.back,shot.can?'':'main')}</div>`,
 fail:()=>G.fair?`<div class="panel"><h2>${G.rival?(G.score>G.rival?T.won:T.endfail):T.today}</h2>${G.rival&&G.score<=G.rival?`<p>${T.lost(num(G.rival-G.score))}</p>`:''}<dl class="res"><dt>${T.score}</dt><dd>${num(G.score)}${G.nb?` <mark>${T.newbest}</mark>`:''}</dd>${G.daily?`<dt>${T.best}</dt><dd>${num(save.dly.s||0)}</dd>`:''}</dl>${gains()}${btn('again',T.again,'main')}${btn('dare',T.challenge,'gold')}<div class="row">${btn('poster',T.poster)}${btn('home',T.home)}</div>${G.daily?`<p class="soft">${T.newsky}</p>`:''}</div>`:G.endless?`<div class="panel"><h2>${T.endfail}</h2><dl class="res"><dt>${T.score}</dt><dd>${num(G.score)}${G.nb?` <mark>${T.newbest}</mark>`:''}</dd><dt>${T.best}</dt><dd>${num(save.endless)}</dd></dl>${gains()}${goal()}${ready()?misRows():''}${btn('endless',T.again,'main')}<div class="row">${btn('poster',T.poster)}${btn('home',T.home)}</div></div>`
  :`<div class="panel"><h2>${T.fail}</h2><p>${T.failt[G.falls%3]}</p>${G.falls>=1?`<p class="gift">${T.gift}</p>`:''}${strokes()||goal()}${gains()}${btn('retry',T.fromcp,'main')}<div class="row">${btn('restart',T.restart)}${btn('home',T.home)}</div></div>`,
 clear:()=>`<div class="panel"><h2>${T.ch[G.ci][0]}</h2><p>${T.done[G.ci]}</p>${G.ci==5?`<p class="gift">${T.lit(G.burn,G.homes)}</p>`:''}${strokes()}<div class="big">${lot(G.lotMask.filter(Boolean).length)}</div>${gains()}<dl class="res"><dt>${T.score}</dt><dd>${num(G.score)}${G.nb?` <mark>${T.newbest}</mark>`:''}</dd></dl>${ready()?misRows():strokes()?'':goal()}${btn('nextch',G.ci<4?T.nextch:T.next,'main')}<div class="row">${btn('poster',T.poster)}${btn('home',T.home)}</div></div>`,
 ending:()=>`<div class="story end">${G.mid&&G.lineI==1?`<canvas class="plate" data-folio="4" data-n="${FOLIO}" width="960" height="600"></canvas>`:''}<p aria-live="polite">${G.lineI<3?(G.mid?T.mid:T.ending)[G.lineI]:`<b>${T.endt}</b>${T.credit}`}</p><div class="row">${G.mid&&G.lineI==2?btn('tofire',T.next,'main'):G.lineI<3?btn('line',T.next,'main'):btn('endless',T.endless,'main')+btn('home',T.home)}</div></div>`};
window.show=(n,keep)=>{const sc=keep&&root.firstElementChild?.scrollTop;cur=n;document.body.classList.toggle('menu',!!n);if(n){$('hint').classList.remove('on');$('toast').classList.remove('on')}root.innerHTML=n?VIEW[n]():'';root.className=n||'';if(sc)root.firstElementChild.scrollTop=sc;
  root.querySelectorAll('.lot i').forEach(e=>e.innerHTML=LOT);const f=root.querySelector('.main:not([disabled])');if(f&&kb)f.focus({preventScroll:true});
  root.querySelectorAll('[data-look]').forEach(c=>{wear(c.dataset.look);const x=c.getContext('2d');x.translate(163,122);x.scale(1.02,1.02);drawHanuman(x,{t:1.2,vy:0})});wear(save.look);
  paintFolios();const g=$('gain');if(g){const N=G.bank,t0=performance.now();const run=()=>{const u=calm?1:Math.min(1,(performance.now()-t0)/900);g.textContent='+'+num(N*ease(u));if(u<1&&g.isConnected)setTimeout(run,30)};run()}
  const w=$('wake');if(w){const d=e=>{if(e.type=='keydown'&&![' ','Enter'].includes(e.key))return;e.preventDefault();snd.init();G.waking=true},u=()=>G.waking=false;w.onpointerdown=d;w.onkeydown=d;w.onpointerup=w.onpointercancel=w.onpointerleave=w.onkeyup=u}};
window.hud=on=>{$('hud').hidden=!on;$('hint').classList.remove('on');if(!G.boss)$('boss').classList.remove('on');if(on){$('btS').querySelector('span').textContent=T.small;$('btG').querySelector('span').textContent=T.big;$('btD').querySelector('span').textContent=T.dash;$('btD').querySelector('u').innerHTML='<i></i>'.repeat(maxDash())}};
window.veil=(f)=>{const e=$('veil');e.classList.add('on');setTimeout(()=>{f();requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.remove('on')))},340)};
window.toShore=()=>veil(()=>{G.boss=null;G.dark=0;G.shake=0;G.mode='intro';G.lineI=0;G.reach=0;G.wake=0;G.waking=false;paint(0);hud(false);show('intro');snd.stop();snd.start(0,0)});
const home=()=>veil(()=>{store();missions();G.mode='title';G.boss=null;G.parts=[];G.endless=false;paint(0);G.cam=0;hud(false);show('title');snd.stop();snd.start(0,0);gifts()});
const card=i=>veil(()=>{store();G.next=i;G.mode='card';G.ents=[];G.boss=null;G.parts=[];G.endless=false;Object.assign(hero,{y:330,vy:0,s:.8,big:0,ox:0,dx:0,dash:0,inv:0});G.cam=0;G.ending=0;G.pool=0;G.flow=0;paint(i);hud(false);show('card');snd.stop();snd.start(i,0)});
/* a small daily offering, larger on consecutive days */
function gifts(){if(fresh())return;const d=new Date(),key=x=>`${x.getFullYear()}-${x.getMonth()+1}-${x.getDate()}`,k=key(d);if(save.day==k)return;const y=new Date(d);y.setDate(d.getDate()-1);save.streak=save.day==key(y)?Math.min(7,save.streak+1):1;const old=!save.day&&save.best.some(Boolean)&&!save.total,n=old?250:40+save.streak*20;save.day=k;save.wallet+=n;store();if(cur=='title')show('title');toast(old?T.welcome(n):T.daily(n))}
const copy=(s,e)=>{const ok=()=>e.textContent=T.copied,old=()=>{const a=document.createElement('textarea');a.value=s;document.body.append(a);a.select();try{if(document.execCommand('copy'))ok()}catch(x){}a.remove()};navigator.clipboard?.writeText?navigator.clipboard.writeText(s).then(ok,old):old()};
const ACT={
 today(){veil(flyDay)},race(){const r=RACE;veil(()=>start(skyOf(r.seed),{endless:1,...r}))},norace(){RACE=null;history.replaceState(null,'',location.pathname+location.search);show('title')},
 again(){G.rival?ACT.race():ACT.today()},
 dare(e){const s=dareText();if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({text:s}).catch(x=>{if(x.name!='AbortError')copy(s,e)});else copy(s,e)},
 async poster(e){e.disabled=true;prev=cur;const f=await poster();if(shot)URL.revokeObjectURL(shot.url);shot={f,url:URL.createObjectURL(f),can:!!(navigator.canShare&&navigator.canShare({files:[f]}))};if(cur==prev)show('poster')},
 sharep(){navigator.share({files:[shot.f],text:G.fair?dareText():T.share(num(G.score),G.endless?T.endless:T.ch[G.ci][0])}).catch(()=>{})},
 install(){installer.prompt();installer=null;show('settings')},
 hook(){veil(()=>{show(null);startHook()})},album(){G.folio=null;show('album')},folio(b){G.folio=+b.dataset.i;show('album')},cont(){card(save.open)},
 line(){G.lineI++;show(G.mode=='ending'?'ending':'intro')},skip(){G.lineI=2;show('intro')},
 fly(){start(G.next)},chapters(){show('chapters')},ch(e){card(+e.dataset.i)},how(){prev=cur;show('how')},settings(){show('settings')},boons(){prev=cur;show('boons')},missions(){prev=cur;show('missions')},back(){show(prev||'title')},home2(){show('title')},home,
 full(){const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p&&p.catch(()=>{})},
 endless(){veil(()=>start(0,{endless:1}))},resume(){G.mode='play';G.ty=null;show(null);last=performance.now();snd.level=1},restart(){G.fair?ACT.again():G.endless?ACT.endless():veil(()=>start(G.ci))},retry(){veil(respawn)},
 tofire(){card(5)},
 nextch(){if(G.ci<4)card(G.ci+1);else veil(()=>{G.mid=G.ci==4;G.mode='ending';G.lineI=0;G.boss=null;paint(G.ci);hud(false);show('ending');snd.level=0})},
 buy(e){const k=e.dataset.k,c=cost(k);if(!c||c>save.wallet)return;save.wallet-=c;save.boon[k]=own(k)+1;store();snd.fx('buy');show('boons',1)},
 wear(e){const k=e.dataset.k,c=LOOKS[k];if(!save.looks.includes(k)){if(c<0?lotuses()<-c:c>save.wallet)return;if(c>0)save.wallet-=c;save.looks.push(k);snd.fx('buy')}save.look=k;store();show('boons',1)},
 claim(e){const m=save.mis[+e.dataset.i];if(!m||m.p<m.n)return;save.wallet+=m.r;save.tier++;save.lastM=m.k;save.mis.splice(+e.dataset.i,1);missions();snd.fx('buy');show(cur,1)},
 music(){snd.music=save.music=!save.music;store();snd.mute();show(cur)},sfx(){snd.sfx=save.sfx=!save.sfx;store();snd.mute();show(cur)},
 'set-lang'(){save.lang=save.lang=='en'?'hi':'en';T=TEXT[save.lang];store();lang();show(cur)}};
const lang=()=>{document.documentElement.lang=save.lang;document.title=T.title};
root.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;snd.init();if(!snd.on&&snd.ctx&&b.dataset.a!='hook')snd.start(G.ci,0);snd.fx('ui');ACT[b.dataset.a](b)});
const pause=()=>{if(G.mode=='play'&&!G.ending&&!G.hook){G.mode='pause';store();letGo();snd.level=0;show('pause')}};

/* ---------- hands and keys ---------- */
const keys=new Set();let drag=null,sp=false;
const upd=()=>{G.axis=(keys.has('dive')?1:0)-(keys.has('rise')?1:0);if(G.axis)G.ty=null;G.shrink=keys.has('tiny')||sp;$('btS').classList.toggle('dn',G.shrink)};
const letGo=()=>{keys.clear();drag=null;sp=false;G.ty=null;upd()};
const mode=t=>{if(G.touch!==t){G.touch=t;document.body.classList.toggle('touch',t)}};mode(matchMedia('(pointer:coarse)').matches);
const wy=e=>v.top+e.clientY/innerHeight*(v.bot-v.top),lim=y=>clamp(y,50,SEA-34);
cv.addEventListener('pointerdown',e=>{e.preventDefault();snd.init();mode(e.pointerType!='mouse');
  if(e.pointerType=='mouse'){if(e.button==2){keys.add('tiny');upd()}else if(e.button==0)dash();return}
  if(!drag){drag={id:e.pointerId,y:wy(e),h:hero.y,t:performance.now(),m:0};G.ty=hero.y}try{cv.setPointerCapture(e.pointerId)}catch(x){}});
addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){if(G.mode=='play'&&(Math.abs(e.movementY)>0||G.ty!=null)&&!G.axis&&!e.target.closest('.act')){mode(false);if(G.ride)tug(e.movementY*(v.bot-v.top)/innerHeight);else G.ty=lim(wy(e))}return}
  if(drag&&e.pointerId==drag.id){const y=wy(e);if(G.ride||G.rel){if(G.ride)tug((y-(drag.l??y))*1.55);drag.l=drag.y=y;drag.h=hero.y;drag.m=99;G.rel=0;return}const d=(y-drag.y)*1.55;drag.l=y;drag.m=Math.max(drag.m,Math.abs(y-drag.y));const w=drag.h+d;G.ty=lim(w);if(w!=G.ty){drag.h=G.ty;drag.y=y}}});
/* moving along with the wind hardly counts; pulling against it breaks free */
const tug=d=>{G.push+=d*(d*hero.vy>0&&Math.abs(hero.vy)>50?.2:1)};
/* a quick tap that does not slide is a dash */
const off=e=>{if(e.pointerType=='mouse'){if(e.button==2){keys.delete('tiny');upd()}return}if(drag&&e.pointerId==drag.id){if(e.type=='pointerup'&&drag.m<12&&performance.now()-drag.t<190)dash();drag=null;G.ty=null}};for(const n of['pointerup','pointercancel'])addEventListener(n,off);
document.addEventListener('contextmenu',e=>{if(e.target.tagName!='IMG')e.preventDefault()});document.addEventListener('touchmove',e=>{if(!e.target.closest('.panel'))e.preventDefault()},{passive:false});
const S=$('btS');S.addEventListener('pointerdown',e=>{e.preventDefault();sp=true;upd();try{S.setPointerCapture(e.pointerId)}catch(x){}});for(const n of['pointerup','pointercancel','lostpointercapture'])S.addEventListener(n,()=>{sp=false;upd()});
for(const[id,f]of[['btG',go],['btD',dash]])$(id).addEventListener('pointerdown',e=>{e.preventDefault();snd.init();f()});$('btP').addEventListener('click',pause);
const K={ArrowUp:'rise',KeyW:'rise',ArrowDown:'dive',KeyS:'dive',ShiftLeft:'tiny',ShiftRight:'tiny',KeyZ:'tiny'},K1={Space:dash,ArrowRight:dash,KeyD:dash,KeyE:go,Enter:go,KeyX:go};
addEventListener('keydown',e=>{if(e.code=='Escape'||e.code=='KeyP'){if(G.mode=='play')pause();else if(G.mode=='pause'&&cur=='pause')ACT.resume();return}
  if(G.mode!='play')return;mode(false);if(K[e.code]){e.preventDefault();snd.init();keys.add(K[e.code]);upd()}else if(K1[e.code]){e.preventDefault();if(!e.repeat)K1[e.code]()}});
addEventListener('keyup',e=>{if(K[e.code]){keys.delete(K[e.code]);upd()}});
const away=()=>{letGo();pause()};addEventListener('blur',away);
document.addEventListener('visibilitychange',()=>{if(document.hidden){away();store();snd.ctx&&snd.ctx.suspend()}else if(snd.ctx)snd.ctx.resume().catch(()=>{})});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(resize,80)});

/* ---------- heads-up display ---------- */
const H={};const put=(k,x,f)=>{if(H[k]!==x){H[k]=x;f(x)}};
$('lights').innerHTML=Array(6).fill('<svg viewBox="0 0 30 36"><path class="f" d="M15 2c1 6 7 8 7 15a7 7 0 0 1-14 0c0-6 5-8 7-15Z"/><path class="h" d="M15 11c1 3 3 4 3 7a3 3 0 0 1-6 0c0-3 2-4 3-7Z"/><path class="b" d="M2 22c8 4 18 4 26 0-1 8-6 12-13 12S3 30 2 22Z"/></svg>').join('');
function hudTick(){
  put('l',G.lights*10+maxLights(),()=>[...$('lights').children].forEach((e,i)=>{e.classList.toggle('on',i<G.lights);e.style.display=i<Math.max(maxLights(),G.lights)?'':'none'}));
  put('c',G.bank,n=>{const e=$('coin');e.textContent=num(n);if(!calm&&n)e.animate([{transform:'scale(1.25)'},{transform:'scale(1)'}],180)});
  put('s',G.score/10|0,()=>$('score').textContent=num(G.score));put('x',Math.min(5,1+(G.combo/10|0)),n=>$('mul').textContent=n>1?'×'+n:'');
  put('t',Math.round(G.tejas/FULL*100),n=>{$('btG').style.setProperty('--p',n);$('btG').classList.toggle('full',n>=100)});
  put('d',Math.round(hero.ch*20),()=>[...$('btD').querySelectorAll('u i')].forEach((e,i)=>e.style.setProperty('--w',clamp(hero.ch-i,0,1)*100+'%')));put('dz',hero.ch<1,z=>$('btD').classList.toggle('empty',z));
  put('g',G.flow>0?9:Math.min(3,G.chain),n=>[...$('beads').children].forEach((e,i)=>e.classList.toggle('on',i<n)));put('f',G.flow>0,f=>document.body.classList.toggle('flow',f));if(G.flow>0)$('beads').style.setProperty('--w',G.flow/8*100+'%');
  if(!G.endless)put('p',Math.round(clamp(G.boss?1:G.cam/G.len*(G.ci>1?.92:1),0,1)*200),n=>$('way').style.setProperty('--w',n/2+'%'));put('e',!!G.endless,e=>$('way').hidden=e);
  put('r',G.ghost&&!G.gdone&&ghostAt()?Math.round((G.cam-G.gx)/40):G.ci==5&&!G.endless?'f'+G.burn:'',n=>$('race').textContent=n===''?'':n[0]=='f'?T.lit(G.burn,G.homes):T.ghost(n));
  put('b',!!G.boss,b=>{$('boss').classList.toggle('on',b)});if(G.boss)$('boss').style.setProperty('--h',G.boss.hp/(G.boss.id==2?1:G.boss.id==3?2:3)*100+'%');
}
/* measure a chapter's length once, for the progress line */
const start0=start;start=function(ci,o={}){if(!o.endless){let n=0;const keep=G.ents;G.ents=[];G.grp={};for(const s of LEVELS[ci].steps)if(s[0]!='boss')n+=PAT[s[0]](0,...s.slice(1));G.homes=G.ents.filter(e=>e.k=='house'&&!e.good).length;G.ents=keep;G.len=n;G.edge=n-520}start0(ci,o);G.paint0=fo_()[fi()];save.seen=true;store()};

/* ---------- loop ---------- */
let last=performance.now(),acc=0,slow=0,frames=0,was=0,settled=false;
function frame(now){
  requestAnimationFrame(frame);const raw=now-last;last=now;let dt=Math.min(.05,raw/1000);G.t+=dt;
  if(G.mode=='play'){if(G.stop>0&&!calm)G.stop-=dt;else{acc+=dt;while(acc>=1/120){acc-=1/120;if(G.mode=='play')step(1/120)}}if(!G.hook)hudTick()}
  if(G.mode=='card'){G.cam+=60*dt;hero.y=330+Math.sin(G.t*1.4)*12;hero.vy=Math.cos(G.t*1.4)*-60}
  if(G.mode=='intro'&&G.lineI==2){const w=$('wake');G.wake=clamp((G.wake||0)+(G.waking?dt/1.5:-dt*.8),0,1);if(w)w.style.setProperty('--k',G.wake);if(G.wake>=1){G.wake=0;G.waking=false;G.lineI=1.99;snd.init();snd.fx('conch');snd.fx('big');start(0);G.flash=1.6;G.flashC='#fff3c8';G.shake=24;hero.vy=-600;hero.y=520}}
  draw(G.mode=='pause'?0:dt);
  /* step the resolution down on slow phones */
  if(!settled&&raw<200&&!document.hidden){frames++;slow+=raw;if(frames>=100){const a=slow/frames;if(was&&a>was*.93){v.q/=.8;settled=true;resize()}else if(a>23&&v.q>.55){was=a;v.q*=.8;resize()}else was=0;frames=0;slow=0}}
}
window.start=start;lang();resize();
const boot=()=>{if(!save.v2){save.v2=1;save.seen=false}wear(save.look);missions();paint(0);show('title');gifts();hud(false);$('veil').classList.remove('on');requestAnimationFrame(frame);if(hosted&&'serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})};
(document.fonts&&document.fonts.load?Promise.race([Promise.all([document.fonts.load('30px "Yatra One"','Aल'),document.fonts.load('500 16px Mukta','Aल')]),new Promise(r=>setTimeout(r,1800))]):Promise.resolve()).then(boot,boot);
}
