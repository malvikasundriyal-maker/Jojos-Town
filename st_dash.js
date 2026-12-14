/* ================= Derby Dash ================= */
(function(){
const HALF=720,BOX={x0:90,x1:310,y:140},GP={x0:168,x1:232};
const DD={e:{v:.8,kr:.25,kV:120,reach:12,aimW:3,tk:15},m:{v:1,kr:.17,kV:150,reach:13,aimW:3.8,tk:17},h:{v:1.15,kr:.11,kV:175,reach:14,aimW:4.6,tk:18}};
const LV=['','Beat one defender','Beat two moving defenders','Beat three defenders','Get through the defensive wall','Score within 20 seconds','Random formation'];
const HINT=['','Run at him, then tap <b>SKILL</b> when he’s close to skip past.','They move side to side. Time your run through the gap.','Three of them. One chases you, so hold <b>SPRINT</b> to get away.','A wall! Find a gap and go through it.','<b>20 seconds!</b> Go go go!','Random formation. Watch for chasers.'];
const DTACK=["Tackled by Southampton. I'm telling your dad.","You had one job. Run. With the ball.","He took the ball like it owed him money.","Was that a dribble or a donation?"];
const DGOAL=["Look at you, dancing through them!","Messi who?","Okay, that was smooth. Don't tell anyone I said that."];
const DSAVED=["You shot it straight at him. Bold.","The keeper says cheers."];

function make(dk){const d=DD[dk];
 const P={d,dk,lvl:1,att:3,score:0,cleared:0,phase:'ready',t:0,cam:180,p:null,defs:[],ball:null,kx:200,kt:200,joy:null,sprint:false,aiming:false,aimT:0,shot:null,timer:null,lvlT:0,cheer:0,awayCheer:0,big:null,bigK:0,boxTold:false,trail:[],netK:0,sawJoy:false};
 const setPh=ph=>{P.phase=ph;P.t=0};
 const sp=()=>d.v*(1+Math.min(.3,(P.lvl-1)*.03));
 function D(type,x,y,o={}){return Object.assign({type,x,y,hx:x,hy:y,range:80,ph:0,ang:Math.PI/2,v:{jockey:80,patrol:75,chaser:92,wall:48}[type]*sp(),fool:0,beaten:false,active:false,L:rnd(SAINT_LOOKS),run:0},o)}
 function build(){const L=P.lvl;const sx=L<3?200:R(70,330);let defs=[];P.timer=null;
  if(L===1)defs=[D('jockey',200,420,{range:80})];
  else if(L===2)defs=[D('patrol',200,470,{range:110}),D('patrol',200,280,{range:120,ph:Math.PI})];
  else if(L===3)defs=[D('jockey',200,520,{range:90}),D('patrol',200,360,{range:130}),dk==='e'?D('patrol',200,210,{range:100,ph:1.5}):D('chaser',200,200)];
  else if(L===4){const ph=R(0,6);defs=[80,160,240,320].map(x=>D('wall',x,330,{range:22,ph,sp:1.6}));defs.push(D('jockey',200,175,{range:70}))}
  else if(L===5){defs=[D('jockey',200,520,{range:100}),D('chaser',300,330),D('patrol',200,190,{range:110})];P.timer=20}
  else{const n=Math.min(7,3+Math.floor((L-6)/2));const ys=[];for(let k=0;k<n;k++)ys.push(lerp(560,170,n<2?0:k/(n-1)));
   ys.forEach(y=>{const t=rnd(['jockey','patrol','chaser','patrol','jockey']);if(t==='chaser')defs.push(D('chaser',R(80,320),y));else defs.push(D(t,R(120,280),y,{range:R(70,130),ph:R(0,6)}))});
   if(Math.random()<.4){const ph=R(0,6),wy=rnd(ys.filter(y=>y>250))||330;defs=defs.filter(x=>Math.abs(x.y-wy)>40);[80,160,240,320].forEach(x=>defs.push(D('wall',x,wy,{range:22,ph,sp:1.6})))}
   P.timer=L%2===0?25:null}
  P.defs=defs;P.p={x:sx,y:L>=6&&Math.random()<.4?640:700,vx:0,vy:0,ang:-Math.PI/2,stam:1,inv:0,skT:0,cd:0,ph:0};P.kx=200;P.kt=200;P.shot=null;P.aiming=false;P.lvlT=0;P.cam=180;P.attBeaten=0}
 function updHud(){hud(`<span class="h">Level ${P.lvl}</span><span class="h">${'❤'.repeat(P.att)}${'<span style="opacity:.3">❤</span>'.repeat(3-P.att)}</span><span class="h">⭐ ${P.score}</span>${P.timer?`<span class="h" style="color:${P.timer-P.lvlT<6?'#ff8a8a':'#fff'}">⏱ ${Math.max(0,Math.ceil(P.timer-P.lvlT))}</span>`:''}`)}
 function startLevel(){build();setPh('ready');P.big=`LEVEL ${P.lvl}`;P.bigC='#f2c46b';P.bigK=0;prompt(`<b>${LV[Math.min(P.lvl,6)]}.</b> ${HINT[Math.min(P.lvl,6)]}`);updHud()}
 function lose(why){if(P.phase!=='play'&&P.phase!=='shot')return;P.att--;P.aiming=false;setBtn();
  if(why==='tackle'){ST.s.tackled++;snd('tackle');snd('whistle');P.awayCheer=1;P.big='TACKLED!';quip('dtack',DTACK,.6)}
  else if(why==='saved'){snd('glove');snd('groan');P.awayCheer=1;P.big='SAVED';if(Math.random()<.5)malv(rnd(DSAVED))}
  else{snd('whistle');P.big='TIME UP';P.awayCheer=.8}
  P.bigC='#ff8a8a';P.bigK=0;setPh('lost');updHud();save()}
 function scored(){const bonus=Math.max(0,Math.floor(30-P.lvlT))*5;const pts=100*P.lvl+bonus;P.score+=pts;P.cleared=P.lvl;ST.s.dashGoals++;
  floatT(200,300,`GOAL +${100*P.lvl}`,'#7fb0ff');if(bonus)setTimeout(()=>floatT(200,330,`time bonus +${bonus}`,'#f2c46b'),300);
  if(P.lvl>(ST.lvl[dk]||0)){ST.lvl[dk]=P.lvl}
  if(P.lvl>=3)award('dash_4');if(P.lvl>=5)award('dash_5');if(P.lvl>=8)award('dash_8');if(P.lvl>=5&&dk==='h')award('dash_hard');
  P.cheer=1.3;snd('net');snd('roar');P.big='GOAL!';P.bigC='#7fb0ff';P.bigK=0;P.netK=1;setPh('goal');if(Math.random()<.35)malv(rnd(DGOAL));updHud();save()}
 function over(){setPh('over');prompt('');const cn=Math.round(P.cleared*3*{e:1,m:1.5,h:2}[dk]);coins(cn);const rec=record('dash',P.score);
  setTimeout(()=>malv(P.cleared>=5?"That was proper footballing. I'm a bit annoyed how good you are.":"Out of attempts. Southampton are laughing. I can hear them from here.",true),300);
  setTimeout(()=>{if(G!==P)return;results({title:'Derby Dash',big:`Level ${P.cleared}`,sub:P.cleared?`You cleared ${P.cleared} level${P.cleared>1?'s':''}.`:'No levels cleared yet. Again!',
   rows:[['Score',P.score],['Highest level on '+DIFF[dk],ST.lvl[dk]||0],['Best score on '+DIFF[dk],ST.best.dash[dk]],['Coins earned','+'+cn]],record:rec})},1600)}
 function skill(){if(P.phase!=='play'||P.p.cd>0)return;const p=P.p;p.skT=.3;p.inv=.45;p.cd=1.8;ST.s.skills++;snd('skill');
  const j=joyV();const a=(j.x||j.y)?Math.atan2(j.y,j.x):p.ang;p.boost={x:Math.cos(a),y:Math.sin(a)};
  P.defs.forEach(df=>{const dd=Math.hypot(df.x-p.x,df.y-p.y);if(dd<75){df.fool=.8;const k=dd||1;df.lx=(p.x-df.x)/k;df.ly=(p.y-df.y)/k}})}
 function inBox(){return P.p.y<BOX.y&&P.p.x>BOX.x0&&P.p.x<BOX.x1}
 function aimStart(){if(P.phase!=='play')return;if(!inBox()){prompt('Get into the <b>penalty box</b> first. The SHOOT button lights up when you’re in.');return}P.aiming=true;P.aimT=0;$('bSht')&&$('bSht').classList.add('on')}
 function release(){$('bSht')&&$('bSht').classList.remove('on');if(!P.aiming||P.phase!=='play')return;P.aiming=false;const ax=200+29*Math.sin(P.aimT*d.aimW);
  P.shot={x:P.ball.x,y:P.ball.y,tx:ax,ty:-6,sp:400,t:0};const dx=ax-P.ball.x,dy=-6-P.ball.y,dd=Math.hypot(dx,dy);P.shot.vx=dx/dd*400;P.shot.vy=dy/dd*400;P.shot.kt=ax;snd('kick');setPh('shot')}
 function joyV(){let x=0,y=0;if(KEY.ArrowLeft||KEY.KeyA)x-=1;if(KEY.ArrowRight||KEY.KeyD)x+=1;if(KEY.ArrowUp||KEY.KeyW)y-=1;if(KEY.ArrowDown||KEY.KeyS)y+=1;
  if(P.joy&&P.joy.on){x=P.joy.vx;y=P.joy.vy}const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}return {x,y}}
 function setBtn(){const b=$('bSht');if(b)b.classList.toggle('dim',!(P.phase==='play'&&inBox()))}
 P.update=function(dt){P.t+=dt;P.bigK+=dt;P.cheer=Math.max(0,P.cheer-dt*.4);P.awayCheer=Math.max(0,P.awayCheer-dt*.4);P.netK=Math.max(0,P.netK-dt);
  const p=P.p;
  if(P.phase==='ready'){if(P.t>1.5){setPh('play');P.big=null}}
  if(P.phase==='play'){P.lvlT+=dt;const j=joyV();const spr=(P.sprint||KEY.ShiftLeft||KEY.ShiftRight)&&p.stam>.03&&(j.x||j.y);
   let spd=spr?180:118;if(P.aiming)spd*=.5;if(spr)p.stam=Math.max(0,p.stam-dt*.5);else p.stam=Math.min(1,p.stam+dt*.25);
   let tvx=j.x*spd,tvy=j.y*spd;if(p.skT>0){p.skT-=dt;tvx=p.boost.x*240;tvy=p.boost.y*240;P.trail.push({x:p.x,y:p.y,a:.5})}
   p.vx+=(tvx-p.vx)*Math.min(1,dt*12);p.vy+=(tvy-p.vy)*Math.min(1,dt*12);p.x=clamp(p.x+p.vx*dt,26,374);p.y=clamp(p.y+p.vy*dt,10,HALF+20);
   const sv=Math.hypot(p.vx,p.vy);if(sv>8){p.ang=Math.atan2(p.vy,p.vx);p.ph+=dt*sv*.12}p.inv=Math.max(0,p.inv-dt);p.cd=Math.max(0,p.cd-dt);
   if(P.aiming)P.aimT+=dt;
   if(P.timer&&P.lvlT>=P.timer){lose('time');return}
   if(inBox()&&!P.boxTold){P.boxTold=true;prompt('You’re in the box! <b>Hold SHOOT</b>, then let go when the marker is away from the keeper.')}
   if(P.lvl===1&&P.lvlT>.2&&!P.sawJoy&&!(j.x||j.y))prompt(`<b>${LV[1]}.</b> ${coarseT()} ${HINT[1]}`);if(j.x||j.y)P.sawJoy=true;
   defsUpdate(dt);setBtn();if(Math.floor(P.lvlT*4)!==Math.floor((P.lvlT-dt)*4))updHud()}
  if(P.phase==='shot'){const s=P.shot;s.x+=s.vx*dt;s.y+=s.vy*dt;s.t+=dt;if(s.t>d.kr){const st=d.kV*dt;P.kx+=clamp(s.kt-P.kx,-st,st)}defsUpdate(dt);
   if(s.y<=2){if(Math.abs(P.kx-s.x)<d.reach)lose('saved');else scored()}}
  if(P.phase==='play'){P.kx+=clamp(clamp(p.x,176,224)-P.kx,-55*dt,55*dt)}
  if(p){P.ball=P.phase==='shot'||P.phase==='goal'?(P.shot?{x:P.shot.x,y:Math.max(P.shot.y,-14)}:P.ball):{x:p.x+Math.cos(p.ang)*11,y:p.y+Math.sin(p.ang)*11+Math.sin(p.ph*1.3)*.8}}
  if(P.phase==='lost'&&P.t>1.5){if(P.att<=0)return over();build();setPh('ready');P.big=null;prompt(`Attempt ${4-P.att} of 3. <b>${LV[Math.min(P.lvl,6)]}.</b>`);updHud()}
  if(P.phase==='goal'&&P.t>1.9){P.lvl++;P.att=3;startLevel()}
  if(p){const want=clamp(p.y-400,-110,180);P.cam+=(want-P.cam)*Math.min(1,dt*6)}
  P.trail.forEach(t=>t.a-=dt*2);P.trail=P.trail.filter(t=>t.a>0)};
 function defsUpdate(dt){const p=P.p;const t=TT;
  for(const df of P.defs){df.run+=dt*8;
   if(df.fool>0){df.fool-=dt;df.x+=df.lx*60*dt*df.fool;df.y+=df.ly*60*dt*df.fool;continue}
   const ox=df.x,oy=df.y;
   if(df.type==='jockey'){const tx=clamp(p.x,df.hx-df.range,df.hx+df.range);df.x+=clamp(tx-df.x,-df.v*dt,df.v*dt);const ty=df.hy+(Math.abs(p.y-df.hy)<110?clamp(p.y-df.hy,-30,30):0);df.y+=clamp(ty-df.y,-df.v*.6*dt,df.v*.6*dt)}
   else if(df.type==='patrol'){df.ph+=dt*df.v/df.range;df.x=df.hx+df.range*Math.sin(df.ph);df.y=df.hy}
   else if(df.type==='wall'){df.x=df.hx+df.range*Math.sin(t*df.sp+df.ph);df.y=df.hy}
   else if(df.type==='chaser'){if(p.y<df.hy+260)df.active=true;if(df.active){const px=p.x+p.vx*.3,py=p.y+p.vy*.3;const want=Math.atan2(py-df.y,px-df.x);let da=((want-df.ang+Math.PI*3)%(Math.PI*2))-Math.PI;df.ang+=clamp(da,-3.2*dt,3.2*dt);df.x+=Math.cos(df.ang)*df.v*dt;df.y+=Math.sin(df.ang)*df.v*dt}}
   if(Math.hypot(df.x-ox,df.y-oy)>.3)df.face=Math.atan2(df.y-oy,df.x-ox);
   if(P.phase==='play'&&p.inv<=0&&Math.hypot(df.x-p.x,df.y-p.y)<d.tk){df.slide=1;return lose('tackle')}
   if(!df.beaten&&p.y<df.y-22&&P.phase==='play'){df.beaten=true;P.score+=15;ST.s.beaten++;floatT(df.x,df.y-P.cam-16,'+15','#f2c46b')}}}
 const coarseT=()=>matchMedia('(pointer: coarse)').matches?'Put your thumb in the <b>bottom-left</b> and slide to run.':'Use the <b>arrow keys</b> or <b>WASD</b> to run.';
 /* input: joystick on canvas */
 P.down=(pt,e)=>{if(P.joy&&P.joy.on)return;if(pt.x<270&&pt.y>200){P.joy={on:true,id:e.pointerId,bx:pt.x,by:pt.y,x:pt.x,y:pt.y,vx:0,vy:0}}};
 P.move=(pt,e)=>{const j=P.joy;if(!j||!j.on||e.pointerId!==j.id)return;j.x=pt.x;j.y=pt.y;let vx=(pt.x-j.bx)/42,vy=(pt.y-j.by)/42;const l=Math.hypot(vx,vy);if(l>1){vx/=l;vy/=l;j.bx=pt.x-vx*42;j.by=pt.y-vy*42}if(l<.12){vx=0;vy=0}j.vx=vx;j.vy=vy};
 P.up=(pt,e)=>{if(P.joy&&e.pointerId===P.joy.id)P.joy=null};
 P.key=(k,dn)=>{if(k==='Space'&&dn)skill();if(k==='KeyJ'){if(dn)aimStart();else release()}};
 /* draw */
 function sy(y){return y-P.cam}
 P.draw=function(c){const cam=P.cam;c.fillStyle='#24753a';c.fillRect(0,0,W,H);
  for(let y=Math.floor(cam/60)*60;y<cam+H;y+=60){c.fillStyle=(y/60)%2?'#2f8a3e':'#348f43';c.fillRect(20,y-cam,360,60)}
  c.fillStyle='#246f37';c.fillRect(0,0,20,H);c.fillRect(380,0,20,H);
  if(cam<-28){drawStands(c,0,sy(-112),W,84,TT,P.cheer,{away:[300,400],awayCheer:P.awayCheer,flags:[[60,sy(-108),'#1f4fa0'],[220,sy(-104),'#1f4fa0'],[340,sy(-108),'#d71920']]});drawBoards(c,sy(-28),12,TT)}
  c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2.5;c.strokeRect(20,sy(0),360,HALF);
  c.strokeRect(BOX.x0,sy(0),BOX.x1-BOX.x0,BOX.y);c.strokeRect(150,sy(0),100,50);c.beginPath();c.arc(200,sy(100),70,.6,Math.PI-.6);c.stroke();
  c.beginPath();c.arc(200,sy(HALF),70,Math.PI,0);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(200,sy(100),2.5,0,7);c.fill();c.beginPath();c.arc(200,sy(HALF),3,0,7);c.fill();
  /* goal */
  const ny=sy(-22);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(GP.x0,ny,64,22);c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=1;
  for(let x=GP.x0;x<=GP.x1;x+=6){c.beginPath();c.moveTo(x,ny+(P.netK?Math.sin(TT*40+x)*P.netK*3:0));c.lineTo(x,sy(0));c.stroke()}for(let y=-22;y<=0;y+=5.5){c.beginPath();c.moveTo(GP.x0,sy(y));c.lineTo(GP.x1,sy(y));c.stroke()}
  c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.moveTo(GP.x0,sy(0));c.lineTo(GP.x0,ny);c.lineTo(GP.x1,ny);c.lineTo(GP.x1,sy(0));c.stroke();
  /* aim marker */
  if(P.aiming){const ax=200+29*Math.sin(P.aimT*d.aimW);c.fillStyle='rgba(242,196,107,.35)';c.fillRect(GP.x0,sy(-4),64,6);c.fillStyle='#f2c46b';c.beginPath();c.moveTo(ax,sy(-2));c.lineTo(ax-6,sy(-12));c.lineTo(ax+6,sy(-12));c.fill();c.fillRect(ax-1.5,sy(-2),3,10)}
  /* keeper */
  drawTop(c,P.kx,sy(6),Math.PI/2,{shirt:'#f2d64b',skin:'#e8c0a0',hair:'#2a1a10',ph:TT*3,gk:true});
  P.trail.forEach(t=>{c.globalAlpha=t.a*.5;c.fillStyle='#7fb0ff';c.beginPath();c.arc(t.x,sy(t.y),8,0,7);c.fill();c.globalAlpha=1});
  for(const df of P.defs){const a=df.fool>0?df.face||Math.PI/2:df.type==='chaser'&&df.active?df.ang:Math.atan2(P.p.y-df.y,P.p.x-df.x);drawTop(c,df.x,sy(df.y),a,{shirt:'#d71920',stripes:true,skin:df.L.skin,hair:df.L.hair,ph:df.run,dizzy:df.fool>0})}
  const p=P.p;if(p){if(P.phase!=='lost'||Math.floor(P.t*8)%2){if(p.inv>0){c.strokeStyle='rgba(201,166,255,.8)';c.lineWidth=2;c.beginPath();c.arc(p.x,sy(p.y),15,0,7);c.stroke()}
    drawTop(c,p.x,sy(p.y),p.ang,{shirt:'#1f4fa0',skin:JOE.skin,hair:JOE.hair,ph:p.ph,me:true})}
   c.font='900 9px Nunito';c.textAlign='center';c.fillStyle='#fff';c.strokeStyle='#081430';c.lineWidth=3;c.strokeText(`${SHIRT} ${SHNUM}`,p.x,sy(p.y)-17);c.fillText(`${SHIRT} ${SHNUM}`,p.x,sy(p.y)-17)}
  if(P.ball){c.fillStyle='rgba(0,0,0,.25)';ell(c,P.ball.x+1.5,sy(P.ball.y)+2,4.5,2.5);drawBall(c,P.ball.x,sy(P.ball.y),4.6,TT*6)}
  /* stamina */
  if(p){c.fillStyle='rgba(8,20,48,.8)';rr(c,8,H-26,110,18,9);c.fill();c.fillStyle='#e0a93a';rr(c,12,H-22,102*p.stam,10,5);c.fill();c.fillStyle='#fff';c.font='900 9px Nunito';c.textAlign='left';c.fillText('STAMINA',16,H-14)}
  /* joystick */
  if(P.joy&&P.joy.on){c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=3;c.beginPath();c.arc(P.joy.bx,P.joy.by,42,0,7);c.stroke();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(P.joy.bx+P.joy.vx*42,P.joy.by+P.joy.vy*42,18,0,7);c.fill()}
  else if(P.lvl===1&&!P.sawJoy&&matchMedia('(pointer: coarse)').matches){const a=.35+Math.sin(TT*4)*.15;c.strokeStyle=`rgba(255,255,255,${a})`;c.lineWidth=3;c.beginPath();c.arc(100,470,42,0,7);c.stroke();c.fillStyle=`rgba(255,255,255,${a})`;c.font='900 12px Nunito';c.textAlign='center';c.fillText('slide here',100,474)}
  if(P.big)bigText(c,P.big,P.bigC,P.bigK,260);if(P.phase==='ready'&&P.big)subText(c,LV[Math.min(P.lvl,6)],315,'#fff',20);
  drawFloats(c,1/60);
  const b=$('bSkl');if(b&&p)b.querySelector('.cd').style.setProperty('--p',(p.cd/1.8*100)+'%')};
 function drawTop(c,x,y,ang,o){c.save();c.translate(x,y);c.scale(1.25,1.25);c.fillStyle='rgba(0,0,0,.22)';ell(c,1.5,2.5,10,7);c.rotate(ang+Math.PI/2);const sw=Math.sin(o.ph||0);
  c.fillStyle=o.gk?'#111':o.shirt==='#d71920'?'#111':'#f4f4f4';ell(c,-3.6,sw*4,2.6,3.6);ell(c,3.6,-sw*4,2.6,3.6);
  c.fillStyle=o.shirt;ell(c,0,0,9.5,5.8);if(o.stripes){c.save();c.beginPath();c.ellipse(0,0,9.5,5.8,0,0,7);c.clip();c.fillStyle='#f4f4f4';for(let k=-7;k<=7;k+=4.6)c.fillRect(k-1,-6,2,12);c.restore()}
  c.fillStyle=o.skin;c.beginPath();c.arc(-9.5,sw*2,2.3,0,7);c.arc(9.5,-sw*2,2.3,0,7);c.fill();
  c.beginPath();c.arc(0,.5,5,0,7);c.fill();c.fillStyle=o.hair;c.beginPath();c.arc(0,1.6,5.1,-.25,Math.PI+.25);c.fill();
  if(o.gk){c.fillStyle='#fff';c.beginPath();c.arc(-10.5,-2,2.6,0,7);c.arc(10.5,-2,2.6,0,7);c.fill()}
  c.restore();if(o.dizzy){c.fillStyle='#ffd34a';c.font='900 10px Nunito';c.textAlign='center';c.fillText('?!',x,y-14)}}
 /* buttons */
 $('ctl').innerHTML=`<button class="cb spr" id="bSpr" style="right:16px;bottom:112px" aria-label="Sprint, hold">SPRINT<small>hold</small></button><button class="cb skl" id="bSkl" style="right:100px;bottom:22px" aria-label="Skill move, tap"><span class="cd"></span><span style="position:relative">SKILL<small style="display:block">tap</small></span></button><button class="cb sht dim" id="bSht" style="right:10px;bottom:12px" aria-label="Shoot, hold then let go">SHOOT<small>hold, let go</small></button>`;
 const hold=(el,on,off)=>{el.addEventListener('pointerdown',e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(_){}ac();on()});['pointerup','pointercancel'].forEach(ev=>el.addEventListener(ev,e=>{e.preventDefault();off&&off()}))};
 hold($('bSpr'),()=>{P.sprint=true;$('bSpr').classList.add('on')},()=>{P.sprint=false;$('bSpr').classList.remove('on')});
 hold($('bSkl'),()=>{skill();$('bSkl').classList.add('on')},()=>$('bSkl').classList.remove('on'));
 hold($('bSht'),aimStart,release);
 P.cleanup=()=>{$('ctl').innerHTML=''};
 startLevel();
 return P}

GAMES.dash={make,how:{icon:'👟',title:'Derby Dash',
 about:'You start on the halfway line with the ball. Dribble past Southampton’s defenders and score past their keeper. Every level brings more defenders, smarter defenders or a different starting spot.',
 steps:[['🕹️','Move','Put your thumb anywhere in the bottom-left of the pitch and slide it. A joystick appears under your thumb, and you run in the direction you slide.','Arrow keys or WASD. You can also drag with the mouse.'],
  ['⚡','SPRINT','Hold the yellow SPRINT button to run faster. It uses your stamina (the yellow bar, bottom left), which refills when you stop sprinting.','Hold Shift.'],
  ['✨','SKILL','Tap the purple SKILL button for a quick burst of speed in the direction you’re running. For a moment defenders can’t tackle you, and anyone close falls for it and stumbles. It needs about two seconds to recharge.','Press Space.'],
  ['🥅','SHOOT','Only works inside the penalty box, and the green button lights up when you’re in. Hold it and a gold marker slides across the goal. Let go when the marker is away from the keeper.','Hold J, then let go.']],
 extra:['Rules and levels','<p class="note">If a defender touches you, you’re tackled and lose an attempt. A saved shot, or running out of time, also costs an attempt. You get three attempts per level. Lose all three and the run is over.</p><table class="pts"><tr><td>Level 1</td><td>Beat one defender</td></tr><tr><td>Level 2</td><td>Beat two moving defenders</td></tr><tr><td>Level 3</td><td>Beat three defenders</td></tr><tr><td>Level 4</td><td>Get through a defensive wall</td></tr><tr><td>Level 5</td><td>Score within 20 seconds</td></tr><tr><td>Level 6+</td><td>Random formations</td></tr></table>'],
 readExtra:'If a defender touches you, you lose an attempt. A saved shot or running out of time also costs an attempt. You get three attempts per level. Lose all three and the run is over. Level 1, beat one defender. Level 2, two moving defenders. Level 3, three defenders. Level 4, a defensive wall. Level 5, score within 20 seconds. Level 6 and up, random formations.',
 points:'<table class="pts"><tr><td>Goal</td><td>100 × the level number</td></tr><tr><td>Time bonus</td><td>5 for every second under 30</td></tr><tr><td>Each defender you get past</td><td>+15</td></tr></table><p>Coins: 3 for every level you clear (×1.5 on Medium, ×2 on Hard).</p>',
 diff:{e:'Slower defenders',m:'Normal',h:'Fast, sharp keeper'}}};
})();
