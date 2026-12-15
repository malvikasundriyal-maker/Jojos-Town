/* ================= JoJo Stadium: core ================= */
const W=400,H=600;
const DIFF={e:'Easy',m:'Medium',h:'Hard'};
const PNAME=(()=>{try{return (window.JP&&JP.name())||'Joseph'}catch(e){return 'Joseph'}})();
const OWNER=PNAME==='Joseph';
const CALL=OWNER?'Joseph':PNAME;
const SHIRT=OWNER?'JOJO':PNAME.toUpperCase().slice(0,8);
const SHNUM=OWNER?21:7;

/* ---------- save ---------- */
const ST0={best:{pen:{e:0,m:0,h:0},wall:{e:0,m:0,h:0},dash:{e:0,m:0,h:0}},lvl:{e:0,m:0,h:0},diff:{pen:'m',wall:'m',dash:'m'},talk:true,tr:{},
 s:{penTaken:0,penScored:0,penSaved:0,shootPlayed:0,shootWon:0,faced:0,saves:0,catches:0,bestStreak:0,dashGoals:0,tackled:0,beaten:0,skills:0}};
let ST;try{ST=JSON.parse(localStorage.getItem('jojoStadium')||'null')}catch(e){}
ST=Object.assign(JSON.parse(JSON.stringify(ST0)),ST||{});ST.s=Object.assign({},ST0.s,ST.s||{});ST.best=Object.assign({},ST0.best,ST.best||{});
function save(){try{localStorage.setItem('jojoStadium',JSON.stringify(ST));const t=JSON.parse(localStorage.getItem('jojoTown')||'{}');t.coins=coinsV;
 t.trophies=[...new Set([...(t.trophies||[]),...Object.keys(ST.tr).map(k=>'Stadium: '+(TROPHIES.find(x=>x.id===k)||{n:k}).n)])];localStorage.setItem('jojoTown',JSON.stringify(t))}catch(e){}}
function coins(n){coinsV=Math.max(0,Math.round(coinsV+n));$('coinN').textContent=coinsV;save()}

/* ---------- trophies ---------- */
const TROPHIES=[
 {id:'pen_win',i:'🏆',n:'Derby Day',d:'Beat Southampton in a penalty shootout'},
 {id:'pen_five',i:'🎯',n:'Five From Five',d:'Score all five of your penalties in one shootout'},
 {id:'pen_top',i:'🚀',n:'Top Bins',d:'Score three top-corner penalties in one shootout'},
 {id:'pen_sd',i:'🧊',n:'Ice in His Veins',d:'Win a shootout in sudden death'},
 {id:'pen_hard',i:'👑',n:'Penalty King',d:'Win a shootout on Hard'},
 {id:'wall_gold',i:'🥇',n:'Golden Glove',d:'The Pompey Wall: save all ten shots and every rebound'},
 {id:'wall_streak',i:'🧱',n:'Brick Wall',d:'The Pompey Wall: five saves in a row'},
 {id:'wall_hard',i:'🏰',n:'Fratton Fortress',d:'The Pompey Wall: save eight or more on Hard'},
 {id:'dash_4',i:'💃',n:'Twinkle Toes',d:'Derby Dash: clear level 3'},
 {id:'dash_5',i:'⏱️',n:'Speed Merchant',d:'Derby Dash: clear level 5, the 20-second level'},
 {id:'dash_8',i:'🌪️',n:'Derby Dasher',d:'Derby Dash: clear level 8'},
 {id:'dash_hard',i:'🦁',n:'Lion of Fratton',d:'Derby Dash: clear level 5 on Hard'}];
let newTr=[];
function award(id){if(ST.tr[id])return;ST.tr[id]=Date.now();newTr.push(id);save();snd('ding')}

/* ---------- sound ---------- */
let nBuf=null;function noiseBuf(a){if(nBuf)return nBuf;const b=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=b.getChannelData(0);for(let k=0;k<d.length;k++)d[k]=Math.random()*2-1;return nBuf=b}
function nz(dur,type,f,vol,att=.01,q=.8){const a=ac();if(!a)return;try{const n=a.currentTime,s=a.createBufferSource();s.buffer=noiseBuf(a);const fl=a.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=a.createGain();g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(vol,n+att);g.gain.exponentialRampToValueAtTime(.0001,n+dur);s.connect(fl).connect(g).connect(a.destination);s.start(n);s.stop(n+dur+.05)}catch(e){}}
function tone(f1,f2,dur,type='sine',vol=.12,delay=0){const a=ac();if(!a)return;try{const n=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f1,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),n+dur);g.gain.setValueAtTime(vol,n);g.gain.exponentialRampToValueAtTime(.0001,n+dur);o.connect(g).connect(a.destination);o.start(n);o.stop(n+dur+.05)}catch(e){}}
function snd(k){switch(k){
 case 'kick':tone(150,45,.18,'sine',.35);nz(.08,'bandpass',900,.25);break;
 case 'net':nz(.45,'bandpass',1500,.22,.02,.6);break;
 case 'roar':nz(2.2,'lowpass',900,.28,.35);nz(1.6,'bandpass',2200,.06,.3);break;
 case 'groan':nz(1.3,'lowpass',380,.22,.15);tone(220,120,1,'triangle',.05);break;
 case 'whistle':{const a=ac();if(!a)return;try{const n=a.currentTime,o=a.createOscillator(),l=a.createOscillator(),lg=a.createGain(),g=a.createGain();o.frequency.value=2900;l.frequency.value=28;lg.gain.value=180;l.connect(lg).connect(o.frequency);g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(.08,n+.03);g.gain.setValueAtTime(.08,n+.32);g.gain.exponentialRampToValueAtTime(.0001,n+.45);o.connect(g).connect(a.destination);o.start(n);l.start(n);o.stop(n+.5);l.stop(n+.5)}catch(e){}break}
 case 'post':tone(1400,1300,.7,'triangle',.18);tone(2150,2000,.5,'sine',.1);break;
 case 'glove':tone(180,80,.15,'sine',.3);nz(.1,'lowpass',700,.25);break;
 case 'catch':tone(160,90,.12,'sine',.3);nz(.06,'lowpass',500,.2);tone(660,990,.15,'sine',.07,.05);break;
 case 'tackle':tone(120,60,.2,'triangle',.3);nz(.25,'lowpass',600,.25);break;
 case 'skill':tone(500,1100,.18,'sine',.09);nz(.12,'highpass',3000,.06);break;
 case 'ding':tone(988,1480,.3,'sine',.12);tone(1480,1980,.35,'sine',.08,.12);break;
 case 'tick':tone(1200,900,.05,'sine',.06);break;
 case 'coin':tone(988,1480,.2,'sine',.1);break;
 case 'charge':break;
}}
let murm=null;function crowdOn(on){const a=ac();if(!a)return;try{if(on&&!murm){const s=a.createBufferSource();s.buffer=noiseBuf(a);s.loop=true;const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=520;const g=a.createGain();g.gain.value=.035;s.connect(f).connect(g).connect(a.destination);s.start();murm={s,g}}if(!on&&murm){murm.s.stop();murm=null}}catch(e){}}

/* ---------- Malvika ---------- */
let lastTalk=0,tT,saidFirst={};
function malv(t,force){if(!ST.talk)return;const now=Date.now();if(!force&&now-lastTalk<5500)return;lastTalk=now;
 $('toastTxt').textContent=t;face($('mvMini'),MALV,'laugh');const ts=$('toast');ts.classList.toggle('up',!$('game').classList.contains('hidden'));ts.classList.add('on');
 try{if(window.VOX)VOX.say(t,'Malvika');else speak(t)}catch(e){}const inG=ts.classList.contains('up');$('prompt').classList.toggle('shift',inG);clearTimeout(tT);tT=setTimeout(()=>{ts.classList.remove('on');$('prompt').classList.remove('shift')},4300)}
/* key line first, then occasional others */
function quip(key,pool,chance=.55){const k0=pool[0];if(!saidFirst[key]){saidFirst[key]=1;malv(k0,true);return}if(Math.random()<chance)malv(rnd(pool))}
const nm=s=>s.replace(/\{n\}/g,CALL);

/* ---------- canvas + loop ---------- */
const cv=$('cv'),cx=cv.getContext('2d');let SC=1;
function fit(){const st=$('stage');const w=st.clientWidth,h=st.clientHeight;if(!w||!h)return;SC=Math.min(w/W,h/H);const dpr=Math.min(2,window.devicePixelRatio||1);
 const ww=Math.floor(W*SC),hh=Math.floor(H*SC);$('wrap').style.width=ww+'px';$('wrap').style.height=hh+'px';$('wrap').style.top=Math.max(0,(h-hh)/2)+'px';
 cv.style.width=ww+'px';cv.style.height=hh+'px';cv.width=Math.round(ww*dpr);cv.height=Math.round(hh*dpr);cx.setTransform(cv.width/W,0,0,cv.height/H,0,0)}
addEventListener('resize',()=>{fit();heroFit()});
let G=null,lastT=0,TT=0;
function loop(t){const dt=Math.min(.05,Math.max(0,(t-lastT)/1000));lastT=t;TT+=dt;
 if(G){if(!G.paused&&$('how').classList.contains('hidden')&&$('ov').classList.contains('hidden'))G.update(dt);cx.save();G.draw(cx);cx.restore()}
 if(!$('menu').classList.contains('hidden'))drawHero(dt);
 requestAnimationFrame(loop)}
function lp(e){const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}}
cv.addEventListener('pointerdown',e=>{if(!G)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}ac();G.down&&G.down(lp(e),e)});
cv.addEventListener('pointermove',e=>{if(!G)return;G.move&&G.move(lp(e),e)});
cv.addEventListener('pointerup',e=>{if(!G)return;G.up&&G.up(lp(e),e)});
cv.addEventListener('pointercancel',e=>{if(!G)return;G.up&&G.up(lp(e),e)});
const KEY={};
addEventListener('keydown',e=>{if(!G||e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')return;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(e.code))e.preventDefault();if(e.repeat){KEY[e.code]=true;return}KEY[e.code]=true;G.key&&G.key(e.code,true)});
addEventListener('keyup',e=>{KEY[e.code]=false;if(G&&G.key)G.key(e.code,false)});
function prompt(h){$('prompt').innerHTML=h?`<span>${h}</span>`:''}
function hud(h){$('hud').innerHTML=h}

/* ---------- drawing helpers ---------- */
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)}
function ell(c,x,y,rx,ry){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),0,0,7);c.fill()}
const SKINS=['#f4d6c4','#f1d0b8','#e8c0a0','#d9a27e','#c08a64','#8a5a3c','#6b4430'],HAIRS=['#1a1a1a','#2a1a10','#4a3020','#8a5a2a','#c99a4a','#aaa','#5a3a24'];
function seeded(k){const x=Math.sin(k*127.1+311.7)*43758.5453;return x-Math.floor(x)}
/* crowd in stands. away:[x0,x1] for Saints fans */
function drawStands(c,x0,y0,w,h,t,cheer,opt={}){
 c.fillStyle=opt.bg||'#14244a';c.fillRect(x0,y0,w,h);
 const rowH=opt.rowH||13,sp=opt.sp||12;const rows=Math.floor(h/rowH);
 for(let r=0;r<rows;r++){const y=y0+r*rowH+rowH-1;c.fillStyle=r%2?'#1a2c55':'#172750';c.fillRect(x0,y-3,w,4);
  for(let k=0;k*sp<w+sp;k++){const id=r*97+k;const sd=seeded(id);if(sd<.05)continue;const x=x0+k*sp+(r%2?sp/2:0)+(seeded(id+3)-.5)*3;if(x>x0+w)continue;
   const away=opt.away&&x>opt.away[0]&&x<opt.away[1];
   const sh=away?(sd<.5?'#d71920':'#f4f4f4'):(sd<.62?'#1f4fa0':sd<.86?'#f4f4f4':sd<.93?'#2a3a6a':'#c8323a');
   const hype=away?(opt.awayCheer||0):cheer;
   const bob=Math.sin(t*(7+sd*4)+sd*30)*(hype>.05?hype*4:.5)-(hype>.3?hype*2:0);
   c.fillStyle=sh;rr(c,x-3.6,y-7+bob,7.2,7,2.5);c.fill();
   c.fillStyle=SKINS[Math.floor(seeded(id+7)*SKINS.length)];c.beginPath();c.arc(x,y-10+bob,3.1,0,7);c.fill();
   c.fillStyle=HAIRS[Math.floor(seeded(id+9)*HAIRS.length)];c.beginPath();c.arc(x,y-11+bob,3.1,Math.PI,0);c.fill();
   if(hype>.3){c.strokeStyle=sh;c.lineWidth=1.6;c.beginPath();c.moveTo(x-3,y-6+bob);c.lineTo(x-5,y-14+bob);c.moveTo(x+3,y-6+bob);c.lineTo(x+5,y-14+bob);c.stroke();
    if(sd>.88){c.fillStyle=away?'#d71920':'#1f4fa0';c.fillRect(x-7,y-17+bob,14,3);c.fillStyle='#fff';c.fillRect(x-2,y-17+bob,4,3)}}
  }}
 (opt.flags||[]).forEach(([fx,fy,col],i)=>{c.strokeStyle='#ddd';c.lineWidth=1.5;c.beginPath();c.moveTo(fx,fy+26);c.lineTo(fx,fy-2);c.stroke();
  const wv=k=>Math.sin(t*5+k/6+i)*(2+cheer*3);c.fillStyle=col;c.beginPath();c.moveTo(fx,fy);for(let k=0;k<=26;k+=2)c.lineTo(fx+k,fy+wv(k));for(let k=26;k>=0;k-=2)c.lineTo(fx+k,fy+15+wv(k));c.fill();
  if(col==='#1f4fa0'){c.fillStyle='#fff';c.beginPath();c.arc(fx+12,fy+7.5+wv(12),3.6,.6,5.7);c.fill();c.fillStyle=col;c.beginPath();c.arc(fx+13.4,fy+7.5+wv(12),3,0,7);c.fill();c.fillStyle='#ffd34a';c.beginPath();c.arc(fx+18,fy+7.5+wv(18),1.6,0,7);c.fill()}
  else{c.fillStyle='#fff';c.fillRect(fx+8,fy+wv(8),3,15);c.fillRect(fx+16,fy+wv(16),3,15)}})}
function drawBoards(c,y,h,t){const txt=['PLAY UP POMPEY','JOJO’S TOWN','LEBANESE EXPRESS','SIMPSONS’ CAFÉ','THE JOSEPH ARCHIVES'];const off=(t*30)%220;
 c.fillStyle='#0a1430';c.fillRect(0,y,W,h);c.save();c.beginPath();c.rect(0,y,W,h);c.clip();c.font=`400 ${h*.62}px Anton,sans-serif`;c.textBaseline='middle';
 for(let k=-1;k<4;k++){const x=k*220-off;const i=((k+Math.floor(t*30/220))%txt.length+txt.length)%txt.length;c.fillStyle=k%2?'#1f4fa0':'#f2c46b';c.fillRect(x,y,220,h);c.fillStyle=k%2?'#fff':'#0d1f45';c.textAlign='center';c.fillText(txt[i],x+110,y+h/2+1)}c.restore()}
function drawBall(c,x,y,r,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.fillStyle='#fff';c.beginPath();c.arc(0,0,r,0,7);c.fill();c.fillStyle='#1b1b22';c.beginPath();
 for(let k=0;k<5;k++){const a=k/5*Math.PI*2-Math.PI/2;c.lineTo(Math.cos(a)*r*.38,Math.sin(a)*r*.38)}c.fill();
 for(let k=0;k<5;k++){const a=k/5*Math.PI*2-Math.PI/2;c.beginPath();c.arc(Math.cos(a)*r*.95,Math.sin(a)*r*.95,r*.25,0,7);c.fill()}
 c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=Math.max(.6,r*.08);c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.restore()}
/* Joseph / takers from behind. feet at x,y */
function drawBack(c,x,y,s,o){c.save();c.translate(x,y);c.scale(s,s);
 c.fillStyle='rgba(0,0,0,.25)';ell(c,0,0,13,3.6);c.rotate(o.lean||0);
 const sw=o.run?Math.sin(o.ph||0):0;const sai=o.team==='sai';
 const sock=sai?'#f4f4f4':'#c8323a',short=sai?'#111':'#f4f4f4',shirt=sai?'#d71920':'#1f4fa0';
 [[-4.2,sw],[4.2,-sw]].forEach(([lx,k],i)=>{const kick=o.kick&&i===1?o.kick:0;c.save();c.translate(lx,-22);c.rotate(-kick*.9);
  c.fillStyle=o.skin;c.fillRect(-2.6,0,5.2,10+k*2);c.fillStyle=sock;c.fillRect(-2.8,9+k*2,5.6,9);c.fillStyle='#151515';ell(c,0,19+k*2,3.6,2.4);c.restore()});
 c.fillStyle=short;rr(c,-9.5,-27,19,9,2.5);c.fill();
 [[-1,sw],[1,-sw]].forEach(([d,k])=>{c.save();c.translate(d*10.5,-42);c.rotate(d*(.18+(o.arms||0))+k*.35);c.fillStyle=shirt;c.fillRect(-2.6,0,5.2,6);c.fillStyle=o.skin;c.fillRect(-2.2,6,4.4,9);c.beginPath();c.arc(0,15,2.4,0,7);c.fill();c.restore()});
 c.fillStyle=shirt;rr(c,-10.5,-45,21,20,4);c.fill();
 if(sai){c.save();rr(c,-10.5,-45,21,20,4);c.clip();c.fillStyle='#f4f4f4';for(let k=-8;k<=8;k+=5.4)c.fillRect(k-1.3,-45,2.6,20);c.restore()}
 c.textAlign='center';c.fillStyle=sai?'#111':'#fff';if(o.name){c.font='900 4.2px Nunito,sans-serif';c.fillText(o.name,0,-39.5)}
 if(o.num){c.font='400 10px Anton,sans-serif';c.fillText(o.num,0,-28.5)}
 c.fillStyle=o.skin;c.fillRect(-2.6,-49,5.2,5);
 c.beginPath();c.arc(0,-55,8.2,0,7);c.fill();c.beginPath();c.arc(-8,-54.5,2,0,7);c.arc(8,-54.5,2,0,7);c.fill();
 const look=o.look||0;c.fillStyle=o.hair;
 if(o.hs==='bald'){c.fillStyle='rgba(0,0,0,.08)';c.beginPath();c.arc(0,-56,7.5,Math.PI,0);c.fill()}
 else{c.beginPath();c.arc(look*1.5,-56,8.4,Math.PI*1.02,Math.PI*1.98+.4);c.lineTo(8.2,-51);c.quadraticCurveTo(0,-47.5,-8.2,-51);c.closePath();c.fill();
  if(o.hs==='wavy'||o.hs==='curly'){for(let k=-6;k<=6;k+=3){c.beginPath();c.arc(k+look,-62.5+Math.abs(k)*.25,2.6,0,7);c.fill()}}
  if(o.hs==='long'||o.hs==='bob'){c.fillRect(-8.4,-54,16.8,o.hs==='long'?14:6)}}
 c.restore()}
/* keeper from the front, hands at K, rotated a. s = scale */
function drawKeeper(c,K,a,L,s,glC,hold){c.save();const feet={x:K.x-Math.sin(a)*52*s,y:K.y+Math.cos(a)*52*s};
 c.fillStyle='rgba(0,0,0,.2)';ell(c,K.x,Math.max(K.y+52*s*.9, feet.y)+2,16*s,4*s);
 c.translate(feet.x,feet.y);c.rotate(a);
 drawPerson(c,0,0,{...L,mood:L.mood||'happy'},s);
 const sh=[[-8,-29],[8,-29]],gl=[[-9,-52],[9,-52]];c.lineCap='round';
 sh.forEach(([sx,sy],i)=>{const [gx,gy]=gl[i];c.strokeStyle=L.topC;c.lineWidth=5*s;c.beginPath();c.moveTo(sx*s,sy*s);c.lineTo(gx*s,(gy+5)*s);c.stroke()});
 gl.forEach(([gx,gy])=>{c.fillStyle=glC||'#fff';rr(c,(gx-4.2)*s,(gy-5)*s,8.4*s,9.5*s,3*s);c.fill();c.fillStyle='#1f4fa0';c.fillRect((gx-4.2)*s,(gy+3)*s,8.4*s,2*s)});
 c.restore()}
const GK_POMPEY=()=>({...JOE,top:'jumper',topC:'#2f9a5a',legs:'black',shoes:'black',hat:'none'});
const GK_SAINTS={skin:'#e8c0a0',hair:'#2a1a10',hs:'short',eyes:'#3a2a1a',brows:true,top:'jumper',topC:'#f2d64b',legs:'black',shoes:'black'};
const SAINT_LOOKS=[{skin:'#f1d0b8',hair:'#c99a4a',hs:'quiff'},{skin:'#8a5a3c',hair:'#111',hs:'buzz'},{skin:'#e8c0a0',hair:'#2a1a10',hs:'short'},{skin:'#d9a27e',hair:'#5a3a24',hs:'curly'}];
/* front view pitch with goal */
function drawFront(c,g,t,st){
 const sky=c.createLinearGradient(0,0,0,40);sky.addColorStop(0,'#050b1c');sky.addColorStop(1,'#0e1d40');c.fillStyle=sky;c.fillRect(0,0,W,40);
 for(const fx of [40,360]){const gr=c.createRadialGradient(fx,8,2,fx,8,60);gr.addColorStop(0,'rgba(255,250,220,.9)');gr.addColorStop(1,'rgba(255,250,220,0)');c.fillStyle=gr;c.fillRect(fx-60,0,120,60);c.fillStyle='#fffbe6';c.fillRect(fx-10,4,20,6)}
 c.fillStyle='#22345e';c.fillRect(0,16,W,8);
 drawStands(c,0,24,W,g.standB-24-14,t,st.cheer||0,{away:[0,92],awayCheer:st.awayCheer||0,flags:[[150,30,'#1f4fa0'],[300,36,'#1f4fa0'],[30,34,'#d71920']]});
 drawBoards(c,g.standB-14,14,t);
 const gy=g.standB;
 for(let k=0;k<12;k++){const y0=gy+(H-gy)*Math.pow(k/12,1.45),y1=gy+(H-gy)*Math.pow((k+1)/12,1.45);c.fillStyle=k%2?'#2f8a3e':'#348f43';c.fillRect(0,y0,W,y1-y0+1)}
 const v=c.createLinearGradient(0,gy,0,H);v.addColorStop(0,'rgba(0,0,0,.18)');v.addColorStop(.3,'rgba(0,0,0,0)');c.fillStyle=v;c.fillRect(0,gy,W,H-gy);
 c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2.5;c.beginPath();
 c.moveTo(0,g.GL);c.lineTo(W,g.GL);
 c.moveTo(g.L-55,g.GL);c.lineTo(g.L-110,g.box);c.lineTo(g.R+110,g.box);c.lineTo(g.R+55,g.GL);
 c.moveTo(g.L+28,g.GL);c.lineTo(g.L+18,g.GL+g.six);c.lineTo(g.R-18,g.GL+g.six);c.lineTo(g.R-28,g.GL);c.stroke();
 c.beginPath();c.ellipse(200,g.box,70,22,0,.15,Math.PI-.15);c.stroke();
 c.fillStyle='#fff';ell(c,200,g.spot,4.5,2);
 /* net */
 const d=g.depth;const net=st.net||0,nx=st.netX||200,ny=st.netY||(g.TOP+g.GL)/2;
 const bulge=(x,y)=>{const dd=Math.hypot(x-nx,(y-ny)*1.2);return net*Math.max(0,1-dd/90)};
 c.fillStyle='rgba(255,255,255,.07)';c.fillRect(g.L+d,g.TOP-d*.4,g.R-g.L-2*d,g.GL-g.TOP-d*.4);
 c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1;
 for(let x=g.L+d;x<=g.R-d+.1;x+=11){c.beginPath();for(let y=g.TOP-d*.4;y<=g.GL-d*.8;y+=6){const b=bulge(x,y);c.lineTo(x+(x-200)*b*.004,y-b*.25+Math.sin(t*30+x)*b*.05)}c.stroke()}
 for(let y=g.TOP-d*.4;y<=g.GL-d*.8+.1;y+=11){c.beginPath();for(let x=g.L+d;x<=g.R-d;x+=6){const b=bulge(x,y);c.lineTo(x+(x-200)*b*.004,y-b*.25)}c.stroke()}
 for(const [x0,x1] of [[g.L,g.L+d],[g.R,g.R-d]]){for(let k=0;k<=6;k++){const y0=lerp(g.TOP,g.GL,k/6),y1=lerp(g.TOP-d*.4,g.GL-d*.8,k/6);c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()}}
 for(let k=0;k<=12;k++){const x0=lerp(g.L,g.R,k/12),x1=lerp(g.L+d,g.R-d,k/12);c.beginPath();c.moveTo(x0,g.TOP);c.lineTo(x1,g.TOP-d*.4);c.stroke()}
 /* posts */
 c.fillStyle='rgba(0,0,0,.25)';c.fillRect(g.L-2,g.GL-2,g.R-g.L+4,5);
 c.strokeStyle='#fff';c.lineWidth=g.pw;c.lineCap='round';c.beginPath();c.moveTo(g.L,g.GL+1);c.lineTo(g.L,g.TOP);c.lineTo(g.R,g.TOP);c.lineTo(g.R,g.GL+1);c.stroke();
 c.strokeStyle='rgba(0,0,0,.12)';c.lineWidth=g.pw*.35;c.beginPath();c.moveTo(g.L+g.pw*.3,g.GL);c.lineTo(g.L+g.pw*.3,g.TOP+g.pw*.3);c.lineTo(g.R-g.pw*.3,g.TOP+g.pw*.3);c.stroke();c.lineCap='butt'}
function bigText(c,txt,col,k,y=300){if(!txt)return;const s=1+Math.max(0,.4-k)*1.5;c.save();c.translate(200,y);c.scale(s,s);c.font='400 74px Anton,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=9;c.strokeStyle='#081430';c.lineJoin='round';c.strokeText(txt,0,0);c.fillStyle=col;c.fillText(txt,0,0);c.restore()}
function subText(c,txt,y,col='#fff',size=18){c.save();c.font=`900 ${size}px Nunito,sans-serif`;c.textAlign='center';c.lineWidth=5;c.strokeStyle='rgba(8,20,48,.9)';c.lineJoin='round';c.strokeText(txt,200,y);c.fillStyle=col;c.fillText(txt,200,y);c.restore()}
const floats=[];function floatT(x,y,t,col='#fff'){floats.push({x,y,t,col,a:1.4})}
function drawFloats(c,dt){for(let k=floats.length-1;k>=0;k--){const f=floats[k];f.a-=dt;f.y-=dt*30;if(f.a<=0){floats.splice(k,1);continue}c.globalAlpha=Math.min(1,f.a);c.font='900 19px Nunito,sans-serif';c.textAlign='center';c.lineWidth=5;c.strokeStyle='#081430';c.strokeText(f.t,f.x,f.y);c.fillStyle=f.col;c.fillText(f.t,f.x,f.y);c.globalAlpha=1}}

/* ---------- screens ---------- */
const GAMES={};
let cur=null;
function showMenu(){G=null;cur=null;crowdOn(false);document.body.classList.remove('noChat');$('menu').classList.remove('hidden');$('game').classList.add('hidden');$('hud').classList.add('hidden');$('helpB').classList.add('hidden');$('coinC').classList.remove('hidden');$('ttl').classList.remove('hidden');
 $('backB').setAttribute('aria-label','Back to town');$('backB').textContent='‹';$('ttlS').textContent=(T.foot||'Fratton Park')+", JoJo's Town";
 const bs=g=>{const b=ST.best[g];const parts=['e','m','h'].filter(d=>b[d]).map(d=>`${DIFF[d]} ${b[d]}`);return parts.length?'Best: '+parts.join(' · '):'Not played yet'};
 $('bpen').textContent=bs('pen');$('bwall').textContent=bs('wall');$('bdash').textContent=['e','m','h'].some(d=>ST.lvl[d])?'Best level: '+['e','m','h'].filter(d=>ST.lvl[d]).map(d=>`${DIFF[d]} ${ST.lvl[d]}`).join(' · '):'Not played yet';
 $('trN').textContent=`${Object.keys(ST.tr).length} of ${TROPHIES.length} won`;$('coinN').textContent=coinsV;heroFit()}
function openGame(id,instant){const Gm=GAMES[id];cur=id;howCard(id,false,()=>startGame(id))}
function startGame(id){const Gm=GAMES[id];$('menu').classList.add('hidden');$('game').classList.remove('hidden');$('hud').classList.remove('hidden');$('helpB').classList.remove('hidden');$('coinC').classList.add('hidden');$('ttl').classList.add('hidden');
 $('backB').setAttribute('aria-label','Back to the stadium menu');$('backB').textContent='✕';document.body.classList.add('noChat');
 newTr=[];floats.length=0;$('ctl').innerHTML='';prompt('');requestAnimationFrame(()=>{fit();G=Gm.make(ST.diff[id]);crowdOn(true);snd('whistle')})}
$('backB').onclick=()=>{if(!$('game').classList.contains('hidden')){if(G&&G.cleanup)G.cleanup();showMenu();return}try{speechSynthesis.cancel()}catch(e){}location.href='index.html#back'};
$('helpB').onclick=()=>{if(cur)howCard(cur,true)};
document.querySelectorAll('.gcard').forEach(b=>b.onclick=()=>{ac();openGame(b.dataset.g)});
function setTalk(v){ST.talk=v;save();$('talkSw').setAttribute('aria-checked',v);$('talkB').classList.toggle('off',!v);$('talkB').textContent=v?'🗣️':'🤐';if(!v){$('toast').classList.remove('on');$('prompt').classList.remove('shift');try{speechSynthesis.cancel()}catch(e){}}}
$('talkSw').onclick=()=>setTalk(!ST.talk);$('talkB').onclick=()=>{setTalk(!ST.talk);if(ST.talk)malv("I'm back. Did you miss me?",true)};

/* how-to card */
function howCard(id,mid,go){const h=GAMES[id].how;const d=ST.diff[id];const best=g=>id==='dash'?(ST.lvl[g]?`Best level ${ST.lvl[g]}`:'—'):(ST.best[id][g]?`Best ${ST.best[id][g]}`:'—');
 $('howC').innerHTML=`<h2 id="howT">${h.icon} ${h.title}</h2><p class="ab">${h.about}</p>
  <h3>How to play</h3><ol class="steps">${h.steps.map(s=>`<li><i>${s[0]}</i><div><b>${s[1]}</b>${s[2]}${s[3]?`<small>💻 ${s[3]}</small>`:''}</div></li>`).join('')}</ol>
  ${h.extra?`<h3>${h.extra[0]}</h3>${h.extra[1]}`:''}
  <h3>Points &amp; coins</h3>${h.points}
  ${mid?'':`<h3>Difficulty</h3><div class="diff">${['e','m','h'].map(g=>`<button data-d="${g}" aria-pressed="${g===d}">${DIFF[g]}<small>${h.diff[g]}</small><small>${best(g)}</small></button>`).join('')}</div>`}
  <div class="row"><button class="btn lt" id="hRead">🔊 Read me the rules</button>${mid?'<button class="btn gr" id="hGo">Back to the game</button>':`<button class="btn lt" id="hBack">Stadium</button><button class="btn gr" id="hGo">Let's play</button>`}</div>`;
 $('how').classList.remove('hidden');$('howC').scrollTop=0;
 $('howC').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{ST.diff[id]=b.dataset.d;save();$('howC').querySelectorAll('[data-d]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 $('hRead').onclick=()=>{const txt=[h.title+'.',h.about,...h.steps.map((s,i)=>`Step ${i+1}. ${s[1]}. ${s[2].replace(/<[^>]+>/g,'')}`),h.readExtra||''].join(' ');try{if(window.VOX)VOX.say(txt,'Malvika');else speak(txt)}catch(e){}};
 $('hGo').onclick=()=>{$('how').classList.add('hidden');try{speechSynthesis.cancel()}catch(e){}ac();if(!mid&&go)go()};
 if($('hBack'))$('hBack').onclick=()=>{$('how').classList.add('hidden');try{speechSynthesis.cancel()}catch(e){}};
 try{if(window.VOX&&VOX.readAll())setTimeout(()=>$('hRead').click(),300)}catch(e){}}

/* results card */
function results(o){const id=cur;const d=ST.diff[id];
 const tr=newTr.map(k=>TROPHIES.find(x=>x.id===k)).filter(Boolean);
 $('ovC').innerHTML=`<h2>${o.title}</h2>${o.big?`<div class="big">${o.big}</div>`:''}<p class="ab" style="text-align:center">${o.sub||''}</p>
  <div class="res">${o.rows.map(([a,b])=>`<span>${a}</span><b>${b}</b>`).join('')}</div>
  ${o.record?`<div class="newT"><i>⭐</i><div>New personal best on ${DIFF[d]}!</div></div>`:''}
  ${tr.map(t=>`<div class="newT"><i>${t.i}</i><div>Trophy won: ${t.n}<br><small style="font-weight:700">${t.d}</small></div></div>`).join('')}
  <div class="row"><button class="btn lt" id="rMenu">Stadium</button><button class="btn lt" id="rHow">Rules &amp; difficulty</button><button class="btn gr" id="rAgain">Play again</button></div>`;
 $('ov').classList.remove('hidden');try{if(window.VOX&&VOX.readAll())VOX.say(`${o.title}. ${o.big||''}. ${o.sub||''}. `+o.rows.map(r=>r[0]+': '+r[1]).join('. '),'Malvika')}catch(e){}newTr=[];
 $('rMenu').onclick=()=>{$('ov').classList.add('hidden');showMenu()};
 $('rAgain').onclick=()=>{$('ov').classList.add('hidden');startGame(id)};
 $('rHow').onclick=()=>{$('ov').classList.add('hidden');howCard(id,false,()=>startGame(id))}}
function record(id,score){const d=ST.diff[id];const rec=score>(ST.best[id][d]||0);if(rec)ST.best[id][d]=score;save();try{window.NET&&NET.score(id,score,{diff:d})}catch(e){}return rec}

$('trophyB').onclick=()=>{const n=Object.keys(ST.tr).length;$('ovC').innerHTML=`<h2>🏆 Trophy Cabinet</h2><p class="ab">${n} of ${TROPHIES.length} won. Locked ones show what you need to do.</p>
 <div class="trs">${TROPHIES.map(t=>`<div class="tr ${ST.tr[t.id]?'':'lock'}"><i>${t.i}</i>${t.n}<small>${t.d}${ST.tr[t.id]?'<br>✅ Won '+new Date(ST.tr[t.id]).toLocaleDateString('en-GB'):''}</small></div>`).join('')}</div>
 <div class="row"><button class="btn" id="oClose">Close</button></div>`;$('ov').classList.remove('hidden');$('oClose').onclick=()=>$('ov').classList.add('hidden')};
$('recB').onclick=()=>{const s=ST.s;const row=(n,f)=>`<tr><td>${n}</td>${['e','m','h'].map(d=>`<td>${f(d)||'—'}</td>`).join('')}</tr>`;
 $('ovC').innerHTML=`<h2>📋 Personal Records</h2><p class="ab">Saved for ${esc(PNAME)} on this phone.</p>
 <table class="rec"><tr><th>Best score</th><th>Easy</th><th>Medium</th><th>Hard</th></tr>${row('⚽ Penalties',d=>ST.best.pen[d])}${row('🧤 Pompey Wall',d=>ST.best.wall[d])}${row('👟 Derby Dash',d=>ST.best.dash[d])}${row('👟 Highest level',d=>ST.lvl[d])}</table>
 <h3>Career</h3><div class="res">
 <span>Penalties scored</span><b>${s.penScored} of ${s.penTaken}</b><span>Shootouts won</span><b>${s.shootWon} of ${s.shootPlayed}</b><span>Southampton penalties saved</span><b>${s.penSaved}</b>
 <span>Pompey Wall saves</span><b>${s.saves} of ${s.faced}</b><span>Catches</span><b>${s.catches}</b><span>Longest save streak</span><b>${s.bestStreak}</b>
 <span>Derby Dash goals</span><b>${s.dashGoals}</b><span>Defenders beaten</span><b>${s.beaten}</b><span>Times tackled</span><b>${s.tackled}</b></div>
 <div class="row"><button class="btn" id="oClose">Close</button></div>`;$('ov').classList.remove('hidden');$('oClose').onclick=()=>$('ov').classList.add('hidden')};

/* hero */
const hc=$('heroCv'),hx=hc.getContext('2d');let hT=0,hCheer=0;
function heroFit(){const r=hc.getBoundingClientRect();if(!r.width)return;const dpr=Math.min(2,devicePixelRatio||1);hc.width=Math.round(r.width*dpr);hc.height=Math.round(r.height*dpr)}
function drawHero(dt){hT+=dt;hCheer=Math.max(0,Math.sin(hT*.5))*.8;const c=hx;const w=hc.width,h=hc.height;if(!w)return;const s=h/190;c.setTransform(s,0,0,s,0,0);const vw=w/s;
 const sky=c.createLinearGradient(0,0,0,190);sky.addColorStop(0,'#0b1738');sky.addColorStop(1,'#20407a');c.fillStyle=sky;c.fillRect(0,0,vw,190);
 for(const fx of [vw*.12,vw*.88]){const gr=c.createRadialGradient(fx,14,2,fx,14,90);gr.addColorStop(0,'rgba(255,250,220,.9)');gr.addColorStop(1,'rgba(255,250,220,0)');c.fillStyle=gr;c.fillRect(fx-90,0,180,120);c.fillStyle='#fffbe6';c.fillRect(fx-14,8,28,8);c.fillStyle='#3a4a6a';c.fillRect(fx-2,16,4,40)}
 c.fillStyle='#22345e';c.fillRect(0,40,vw,8);
 drawStands(c,0,48,vw,88,hT,hCheer,{away:[vw*.78,vw],awayCheer:.1,flags:[[vw*.2,54,'#1f4fa0'],[vw*.5,60,'#1f4fa0'],[vw*.7,52,'#1f4fa0']]});
 c.fillStyle='#2f8a3e';c.fillRect(0,136,vw,54);for(let k=0;k<vw;k+=40){c.fillStyle='#348f43';c.fillRect(k,136,20,54)}
 c.fillStyle='rgba(5,12,30,.55)';c.fillRect(0,136,vw,54)}

/* deep link + boot */
function stBoot(){$('coinN').textContent=coinsV;setTalk(ST.talk!==false);showMenu();requestAnimationFrame(loop);
 const m=location.hash.match(/how=(\w+)/);if(m&&GAMES[m[1]])setTimeout(()=>openGame(m[1]),300);
 if(!ST.seenIntro){ST.seenIntro=1;save();setTimeout(()=>malv(OWNER?"Welcome to your stadium, Joseph. Three games, all against Southampton. Pick one and read the rules first. I'll be watching.":`Welcome to Joseph's stadium, ${PNAME}. Pick a game and read the rules first.`,true),700)}}
