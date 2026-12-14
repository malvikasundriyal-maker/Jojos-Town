/* ================= Penalty Shootout ================= */
(function(){
const g={L:70,R:330,TOP:200,GL:316,standB:168,box:560,six:42,spot:500,depth:16,pw:7};
const KS=1.5; /* keeper scale */
const K0={x:200,y:g.GL-52*KS};
const PD={e:{rd:.4,V:220,R:34,noise:30,err:3,habit:3,sT:.8,honest:.85,miss:.1,jV:400,jR:44},
          m:{rd:.34,V:250,R:37,noise:20,err:6,habit:2,sT:.66,honest:.7,miss:.07,jV:340,jR:40},
          h:{rd:.28,V:280,R:41,noise:12,err:9,habit:2,sT:.56,honest:.55,miss:.04,jV:300,jR:37}};
const KB={reader:['The Reader','reacts to the ball'],gambler:['The Gambler','picks a side as you kick'],big:['The Big Man','stays big in the middle'],dancer:['The Dancer','moves along his line'],scout:['The Scout','has studied your penalties']};
const ZX=[110,200,290],ZY=[226,290];
const zoneOf=(x,y)=>(x<157?0:x<243?1:2)+(y<258?0:3);
const zc=z=>({x:ZX[z%3],y:ZY[Math.floor(z/3)]});
const PMISS=[nm("It's a massive rectangular goal, {n}. How did you miss?"),"That ball is now orbiting Southampton.","Row Z would like a word.","The goal is the big white rectangle, babe.","Even Baisey would've hit the target."];
const PSAVED=["You passed it to him. Lovely gift.","Aim somewhere he isn't. Just a thought.","He didn't even break a sweat.",nm("The keeper says thank you, {n}.")];
const PGOAL=["Okay, that was actually class.","Top bins. I'm almost impressed.","Fine. That was good. Don't let it go to your head."];
const PCONC=["Not your fault. Mostly.","He smashed it. Nobody's saving that. Probably."];
const PSAVE=["WHAT A SAVE! Who are you?","Oh, you're a keeper now as well?"];

function make(dk){const d=PD[dk];
 const P={d,dk,kp:[],ks:[],phase:'',t:0,aim:{x:200,y:245},p:0,c:0,charging:false,drag:null,
  K:{...K0},a:0,tgt:null,beh:'reader',lastBeh:'',hz:[],ball:{x:200,y:g.spot-6,r:9,rot:0},shot:null,
  goals:0,top:0,curve:0,saves:0,sd:false,big:null,bigK:0,cheer:0,awayCheer:0,net:0,netX:200,netY:250,
  me:{x:166,y:578,ph:0,run:false,kick:0},taker:{x:200,y:g.spot+56,ph:0,run:false,kick:0,look:0,L:rnd(SAINT_LOOKS)},sk:null,jT:null,jDive:false,early:0,msg:'',done:false};
 const setPh=(ph)=>{P.phase=ph;P.t=0};
 const counts=()=>({a:P.kp.filter(x=>x).length,b:P.ks.filter(x=>x).length,na:P.kp.length,nb:P.ks.length});
 function decided(){const {a,b,na,nb}=counts();
  if(na<=5&&nb<=5&&!(na===5&&nb===5)){if(a+(5-na)<b)return 's';if(b+(5-nb)<a)return 'p';return null}
  if(na===nb){if(a>b)return 'p';if(b>a)return 's'}return null}
 function updHud(){const {a,b}=counts();const n=Math.max(5,P.kp.length,P.ks.length);
  const dots=(arr)=>Array.from({length:n},(_,i)=>i<arr.length?(arr[i]?'<span style="color:#5fe08a">●</span>':'<span style="color:#ff6b6b">✕</span>'):'<span style="opacity:.4">○</span>').join('');
  hud(`<div class="sb"><span class="p">POM</span> ${a}–${b} <span class="s">SOU</span></div><div class="dots"><div>${dots(P.kp)}</div><div>${dots(P.ks)}</div></div>`)}
 function next(){P.big=null;const dec=decided();if(dec)return finish(dec);
  if(P.kp.length===5&&P.ks.length===5&&!P.sd){P.sd=true;P.big='SUDDEN DEATH';P.bigC='#f2c46b';P.bigK=0;snd('whistle')}
  if(P.kp.length===P.ks.length)pomPrep();else saiPrep();updHud()}
 /* ---- Pompey kick ---- */
 function pomPrep(){const i=P.kp.length;let pool=['reader','gambler','big','dancer'];if(dk==='h')pool.push('scout');pool=pool.filter(x=>x!==P.lastBeh);
  P.beh=i===0?'reader':rnd(pool);P.lastBeh=P.beh;P.K={...K0};P.a=0;P.tgt=null;P.ball={x:200,y:g.spot-6,r:9,rot:0};P.shot=null;P.p=0;P.c=0;P.charging=false;
  P.me={x:166,y:578,ph:0,run:false,kick:0};P.aim={x:200,y:245};P.net=0;setPh('pre');
  prompt(`Your penalty${P.sd?' (sudden death)':` ${i+1} of 5`}. <b>Saints keeper: ${KB[P.beh][0]}</b>, ${KB[P.beh][1]}.`)}
 function aimPrompt(){prompt(P.kp.length===0&&!P.charging?'<b>① Drag in the goal</b> to aim. <b>② Press and hold the ball</b>, then let go in the green.':P.charging?'Let go in the <b>green</b>! Slide sideways to bend it.':'<b>Drag in the goal</b> to aim, then <b>hold the ball</b> for power.')}
 function shoot(){if(P.phase!=='charge')return;P.charging=false;const p=P.p,c=P.c;
  const err=d.err+Math.abs(c)*6+(p>.85?(p-.85)*60:0);
  let tx=P.aim.x+gauss()*err,ty=P.aim.y+gauss()*err*.7-(p>.85?(p-.85)*160:0);
  const T=.95-.5*Math.min(p,1);const zAim=zoneOf(P.aim.x,P.aim.y);
  /* keeper decision */
  let beh=P.beh,rd=d.rd,V=d.V,Rr=d.R,tgt;const pred={x:tx+c*65+gauss()*d.noise,y:ty+gauss()*d.noise*.6};
  const recent=P.hz.slice(-d.habit);const habit=recent.length===d.habit&&recent.every(z=>z===zAim);
  if(habit){tgt=zc(zAim);rd=.03;P.read=true}else{P.read=false;
   if(beh==='reader')tgt=pred;
   else if(beh==='big'){tgt=pred;V*=.55;Rr+=14}
   else if(beh==='dancer'){tgt=pred;rd+=.06}
   else if(beh==='gambler'){const w=[0,1,2,3,4,5].map(z=>1+P.hz.filter(x=>x===z).length*(dk==='h'?3:2));let r=Math.random()*w.reduce((a,b)=>a+b),z=0;while(r>w[z]){r-=w[z];z++}tgt=zc(z);tgt.x+=gauss()*10;rd=.02}
   else if(beh==='scout'){if(P.hz.length){const cnt=[0,0,0,0,0,0];P.hz.forEach(z=>cnt[z]++);const z=cnt.indexOf(Math.max(...cnt));tgt=zc(z);rd=.05}else tgt=pred}}
  tgt.x=clamp(tgt.x,g.L+18,g.R-18);tgt.y=clamp(tgt.y,g.TOP+20,g.GL-22);P.tgt=tgt;P.kV=V;P.kR=Rr;P.krd=rd;
  P.hz.push(zAim);
  P.shot={sx:200,sy:g.spot-6,tx,ty,T,c,p,u:0,lift:p<.4?14:34};setPh('run');P.me.run=true;prompt('')}
 /* ---- Saints kick ---- */
 function saiPrep(){P.K={...K0};P.a=0;P.tgt=null;P.ball={x:200,y:g.spot-6,r:9,rot:0};P.jDive=false;P.jT=null;P.net=0;P.early=0;P.switched=false;
  P.taker={x:216,y:g.spot+62,ph:0,run:false,kick:0,look:0,L:rnd(SAINT_LOOKS)};
  const corner=Math.random()<.65;let col=corner?(Math.random()<.5?0:2):rnd([0,1,2]),row=Math.random()<.45?0:1;
  let tx=ZX[col]+R(-22,22)+(col===0?-12:col===2?12:0),ty=ZY[row]+R(-14,14);
  if(Math.random()<d.miss){if(Math.random()<.5)tx=col===2?g.R+R(10,30):g.L-R(10,30);else ty=g.TOP-R(10,25)}
  const side=tx<170?-1:tx>230?1:0;P.tell=Math.random()<d.honest?side:(side?-side:rnd([-1,1]));
  P.sk={sx:200,sy:g.spot-6,tx,ty,T:d.sT*R(.9,1.1),u:0,lift:28,c:R(-.4,.4)};setPh('spre');
  prompt(P.ks.length===0?'<b>Southampton shoot.</b> You’re in goal. <b>Tap the goal</b> where you want to dive, before or after he kicks.':'<b>Southampton’s turn.</b> Tap the goal to dive.')}
 function dive(pt){if(P.jDive)return;if(!['spre','srun','sfly'].includes(P.phase))return;P.jDive=true;P.jT={x:clamp(pt.x,g.L+16,g.R-16),y:clamp(pt.y,g.TOP+20,g.GL-22)};
  if(P.phase!=='sfly'){P.early=(P.phase==='spre'?(1.1-P.t)+.6:.6-P.t)}snd('glove')}
 function finish(dec){const win=dec==='p';setPh('end');P.big=win?'POMPEY WIN!':'SAINTS WIN';P.bigC=win?'#7fb0ff':'#ff8a8a';P.bigK=0;prompt('');
  if(win){P.cheer=1.2;snd('roar')}else{P.awayCheer=1;snd('groan')}
  const {a,b}=counts();ST.s.shootPlayed++;if(win)ST.s.shootWon++;
  const score=Math.round(P.goals*100+P.top*50+P.curve*25+P.saves*120+(win?300:0)+(win&&P.sd?100:0));
  const cn=(win?{e:6,m:10,h:16}[dk]:0)+P.goals;coins(cn);
  if(win)award('pen_win');if(P.kp.slice(0,5).filter(x=>x).length===5)award('pen_five');if(P.top>=3)award('pen_top');if(win&&P.sd)award('pen_sd');if(win&&dk==='h')award('pen_hard');
  const rec=record('pen',score);save();
  setTimeout(()=>malv(win?rnd(["You beat Southampton! Your dad is going to be unbearable.","Pompey win! I'll allow one lap of honour."]):rnd(["Losing to Southampton. I need a minute.","Don't worry. I won't tell anyone. I'll tell everyone."]),true),500);
  setTimeout(()=>{if(G!==P)return;results({title:win?'Pompey win! ⚽':'Southampton win',big:`${a} – ${b}`,sub:win?(P.sd?'Won in sudden death. Nerves of steel.':'Play up Pompey!'):'So close. Again?',
   rows:[['Your penalties scored',`${P.goals} of ${P.kp.length}`],['Top-corner goals',P.top],['Curved goals',P.curve],['Southampton penalties saved',P.saves],['Score',score],['Best on '+DIFF[dk],ST.best.pen[dk]],['Coins earned',`+${cn}`]],record:rec})},2600)}
 /* ---- per-frame ---- */
 P.update=function(dt){P.t+=dt;P.bigK+=dt;P.cheer=Math.max(0,P.cheer-dt*.35);P.awayCheer=Math.max(0,P.awayCheer-dt*.35);P.net=Math.max(0,P.net-dt*20);
  const ph=P.phase;
  if(ph==='pre'){if(P.beh==='dancer')P.K.x=K0.x+40*Math.sin(TT*3.2);if(P.t>1.3){setPh('aim');aimPrompt()}}
  if(ph==='aim'||ph==='charge'){if(P.beh==='dancer')P.K.x=K0.x+40*Math.sin(TT*3.2);
   const v=170*dt;if(ph==='aim'){if(KEY.ArrowLeft)P.aim.x-=v;if(KEY.ArrowRight)P.aim.x+=v;if(KEY.ArrowUp)P.aim.y-=v;if(KEY.ArrowDown)P.aim.y+=v;clampAim()}
   if(ph==='charge'){P.p=Math.min(1.25,P.p+dt*1.2);if(KEY.ArrowLeft)P.c=clamp(P.c-dt*2,-1,1);if(KEY.ArrowRight)P.c=clamp(P.c+dt*2,-1,1);if(P.p>=1.25&&P.t>1.6)shoot()}}
  if(ph==='run'){const k=Math.min(1,P.t/.38);P.me.x=lerp(166,186,k);P.me.y=lerp(578,522,k);P.me.ph+=dt*22;P.me.kick=k>.75?(k-.75)*4:0;if(P.beh==='dancer')P.K.x=K0.x+40*Math.sin(TT*3.2);
   if(k>=1){setPh('fly');snd('kick');P.me.run=false;P.me.kick=1}}
  if(ph==='fly'){const s=P.shot;s.u=Math.min(1,P.t/s.T);
   if(P.t>P.krd){moveTo(P.K,P.tgt,P.kV*dt)}keeperAngle(P.K.x>200?1:-1);
   ballAt(s,s.u);if(s.u>=1)resolvePom()}
  if(ph==='after'){P.me.kick=Math.max(0,P.me.kick-dt*3);afterBall(dt);if(P.t>1.7)next()}
  if(ph==='spre'){const k=Math.min(1,P.t/1.1);P.taker.y=lerp(g.spot+62,g.spot+40,k);P.taker.look=P.t>.4?P.tell*Math.min(1,(P.t-.4)*3):0;if(P.jDive)moveTo(P.K,P.jT,d.jV*dt),keeperAngle(P.jT.x>200?1:-1);if(P.t>1.1){setPh('srun');P.taker.run=true}}
  if(ph==='srun'){const k=Math.min(1,P.t/.6);P.taker.x=lerp(216,202,k);P.taker.y=lerp(g.spot+40,g.spot+22,k);P.taker.ph+=dt*20;P.taker.kick=k>.7?(k-.7)*3.3:0;P.taker.look=P.tell*(1-k);
   if(P.jDive)moveTo(P.K,P.jT,d.jV*dt),keeperAngle(P.jT.x>200?1:-1);
   if(k>=1){if(dk==='h'&&P.jDive&&P.early>.25&&Math.random()<.5&&Math.abs(P.sk.tx-200)>40){P.sk.tx=400-P.sk.tx;P.switched=true}
    setPh('sfly');snd('kick');P.taker.run=false}}
  if(ph==='sfly'){const s=P.sk;s.u=Math.min(1,P.t/s.T);if(P.jDive){moveTo(P.K,P.jT,d.jV*dt);keeperAngle(P.jT.x>200?1:-1)}ballAt(s,s.u);if(s.u>=1)resolveSai()}
  if(ph==='safter'){afterBall(dt);if(P.t>1.7)next()}
 };
 function clampAim(){P.aim.x=clamp(P.aim.x,g.L-25,g.R+25);P.aim.y=clamp(P.aim.y,g.TOP-25,g.GL-4)}
 function moveTo(K,t,step){const dx=t.x-K.x,dy=t.y-K.y,dd=Math.hypot(dx,dy);if(dd<=step){K.x=t.x;K.y=t.y}else{K.x+=dx/dd*step;K.y+=dy/dd*step}}
 function keeperAngle(sg){const lat=clamp((P.K.x-200)/100,-1,1)*1.15;const amin=Math.acos(clamp((g.GL+3-P.K.y)/(52*KS),-1,1));const s=Math.sign(P.K.x-200)||sg||1;const want=s*Math.max(Math.abs(lat),amin);P.a+=(want-P.a)*.35}
 function ballAt(s,u){const e=1-Math.pow(1-u,1.6);P.ball.x=lerp(s.sx,s.tx,u)+s.c*22*Math.sin(Math.PI*u);P.ball.y=lerp(s.sy,s.ty,e)-s.lift*Math.sin(Math.PI*u);P.ball.r=lerp(9,4.6,e);P.ball.rot+=.4;P.ball.gy=lerp(s.sy+8,g.GL+2,e)}
 function outcome(tx,ty,K,R){const inX=tx>=g.L&&tx<=g.R;
  if((Math.abs(tx-g.L)<5||Math.abs(tx-g.R)<5)&&ty>g.TOP-5&&ty<g.GL)return 'post';if(inX&&Math.abs(ty-g.TOP)<5)return 'post';
  if(tx<g.L-5||tx>g.R+5)return 'wide';if(ty<g.TOP-5)return 'over';if(Math.hypot(tx-K.x,ty-K.y)<R)return 'saved';return 'goal'}
 function resolvePom(){const s=P.shot;const o=outcome(s.tx,s.ty,P.K,P.kR);const goal=o==='goal';P.kp.push(goal);ST.s.penTaken++;
  P.big={goal:'GOAL!',saved:'SAVED',post:'POST!',wide:'WIDE',over:'OVER!'}[o];P.bigC=goal?'#7fb0ff':'#ff8a8a';P.bigK=0;
  P.after={o,vx:0,vy:0};
  if(goal){P.goals++;ST.s.penScored++;const top=s.ty<g.TOP+38&&Math.abs(s.tx-200)>78;if(top){P.top++;floatT(s.tx,s.ty-24,'TOP BINS +50','#f2c46b')}if(Math.abs(s.c)>.4){P.curve++;floatT(s.tx,s.ty-44,'CURLER +25','#c9a6ff')}
   P.cheer=1.2;P.net=8;P.netX=s.tx;P.netY=s.ty;snd('net');snd('roar');
   const near=Math.hypot(s.tx-P.K.x,s.ty-P.K.y)<P.kR+10;prompt(near?'Just past his fingertips!':rnd(['GOAL! Fratton Park goes wild!','What a penalty!','Play up Pompey!']));if(Math.random()<.3)malv(rnd(PGOAL))}
  else{P.awayCheer=.9;snd(o==='post'?'post':'groan');
   if(o==='saved'){P.after.vx=(s.tx-P.K.x)*4+R(-80,80);P.after.vy=160;snd('glove');prompt(P.read?'<b>He’s seen that before!</b> You keep going there. Mix it up.':rnd(['Saved! He read it.','Denied.']));quip('psaved',PSAVED)}
   else{P.after.vx=o==='post'?(s.tx<200?60:-60):(s.tx-200)*.6;P.after.vy=o==='post'?140:-90;prompt(o==='post'?'CLANG! Off the woodwork.':o==='wide'?'Wide! Too close to the post.':'Over the bar. That was too much power.');quip('pmiss',PMISS,.7)}}
  setPh('after');updHud();save()}
 function resolveSai(){const s=P.sk;const o=outcome(s.tx,s.ty,P.K,d.jR);const goal=o==='goal';P.ks.push(goal);
  P.big={goal:'',saved:'SAVED!',post:'POST!',wide:'MISSED!',over:'MISSED!'}[o];P.bigC='#7fb0ff';P.bigK=0;P.after={o,vx:0,vy:0};
  if(goal){P.awayCheer=1.2;P.net=8;P.netX=s.tx;P.netY=s.ty;snd('net');snd('groan');prompt(P.switched?'<b>He saw you go early</b> and changed sides!':!P.jDive?'You didn’t dive! Tap the goal to dive.':'Southampton score.');if(Math.random()<.35)malv(rnd(PCONC))}
  else{P.cheer=1.2;snd('roar');if(o==='saved'){P.saves++;ST.s.penSaved++;P.after.vx=(s.tx-P.K.x)*4+R(-60,60);P.after.vy=160;snd('glove');floatT(s.tx,s.ty-20,'SAVE +120','#7fb0ff');prompt('WHAT A SAVE!');if(Math.random()<.5)malv(rnd(PSAVE))}
   else{P.after.vx=(s.tx-200)*.6;P.after.vy=-90;snd(o==='post'?'post':'whistle');prompt('He missed! The Fratton End loves you.')}}
  setPh('safter');updHud()}
 function afterBall(dt){const a=P.after;if(!a)return;if(a.o==='goal'){P.ball.y=Math.min(P.ball.y+dt*25,g.GL-6);P.ball.r=Math.max(3.8,P.ball.r-dt*2);return}
  P.ball.x+=a.vx*dt;P.ball.y+=a.vy*dt;a.vy+=a.o==='over'||a.o==='wide'?-30*dt:260*dt;P.ball.r=a.o==='over'||a.o==='wide'?Math.max(2,P.ball.r-dt*3):Math.min(9,P.ball.r+dt*4);P.ball.rot+=.3;P.ball.gy=Math.min(P.ball.gy+a.vy*dt*.6,H)}
 /* ---- input ---- */
 P.down=(pt)=>{if(['spre','srun','sfly'].includes(P.phase)){if(pt.y<g.GL+60)dive(pt);return}
  if(P.phase==='pre'){setPh('aim');aimPrompt()}
  if(P.phase!=='aim')return;
  if(pt.y<g.GL+48){P.drag='aim';P.aim={x:pt.x,y:pt.y};clampAim()}
  else if(pt.y>400){P.charging=true;P.cx0=pt.x;P.p=0;P.c=0;setPh('charge');aimPrompt()}};
 P.move=(pt)=>{if(P.drag==='aim'&&P.phase==='aim'){P.aim={x:pt.x,y:pt.y};clampAim()}if(P.phase==='charge'&&P.cx0!=null)P.c=clamp((pt.x-P.cx0)/90,-1,1)};
 P.up=()=>{if(P.drag==='aim'){P.drag=null;return}if(P.phase==='charge'&&P.cx0!=null){P.cx0=null;shoot()}};
 P.key=(k,dn)=>{if(k==='Space'){if(dn&&(P.phase==='aim'||P.phase==='pre')){P.charging=true;P.cx0=null;P.p=0;P.c=0;setPh('charge');aimPrompt()}else if(!dn&&P.phase==='charge')shoot()}
  if(dn&&['spre','srun','sfly'].includes(P.phase)){const m={ArrowLeft:{x:105,y:268},ArrowRight:{x:295,y:268},ArrowUp:{x:200,y:230},ArrowDown:{x:200,y:292}}[k];if(m)dive(m)}};
 /* ---- draw ---- */
 P.draw=function(c){const sai=['spre','srun','sfly','safter'].includes(P.phase)||(P.phase==='end'&&P.ks.length===P.kp.length&&P.lastSai);
  const st={cheer:P.cheer,awayCheer:P.awayCheer,net:P.net,netX:P.netX,netY:P.netY};drawFront(c,g,TT,st);
  const inSai=['spre','srun','sfly','safter'].includes(P.phase);
  const kL=inSai?GK_POMPEY():GK_SAINTS;
  const bBehind=P.ball.y<P.K.y+30&&P.ball.r<6.5;
  if(bBehind)drawBallS(c);
  drawKeeper(c,P.K,P.a,kL,KS,inSai?'#fff':'#f7f7f7');
  if(!bBehind)drawBallS(c);
  if(P.phase==='pre'||P.phase==='aim'||P.phase==='charge'){c.save();c.font='900 13px Nunito';c.textAlign='center';const tx='🧤 '+KB[P.beh][0]+': '+KB[P.beh][1];const w=c.measureText(tx).width+18;c.fillStyle='rgba(8,20,48,.82)';rr(c,200-w/2,g.TOP-36,w,22,11);c.fill();c.fillStyle='#ffd7d7';c.fillText(tx,200,g.TOP-21);c.restore()}
  if(P.phase==='aim'||P.phase==='charge'){
   const s={sx:200,sy:g.spot-6,tx:P.aim.x,ty:P.aim.y,c:P.c,lift:34};c.save();c.setLineDash([3,6]);c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2;c.beginPath();
   for(let u=0;u<=1.001;u+=.05){const e=1-Math.pow(1-u,1.6);const x=lerp(s.sx,s.tx,u)+s.c*22*Math.sin(Math.PI*u),y=lerp(s.sy,s.ty,e)-s.lift*Math.sin(Math.PI*u);u?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.restore();
   const x=P.aim.x,y=P.aim.y,pul=1+Math.sin(TT*6)*.08;c.strokeStyle='#f2c46b';c.lineWidth=3;c.beginPath();c.arc(x,y,12*pul,0,7);c.stroke();c.beginPath();c.moveTo(x-18,y);c.lineTo(x-6,y);c.moveTo(x+6,y);c.lineTo(x+18,y);c.moveTo(x,y-18);c.lineTo(x,y-6);c.moveTo(x,y+6);c.lineTo(x,y+18);c.stroke()}
  if(inSai||P.phase==='end'&&P.lastWasSai)drawBack(c,P.taker.x,P.taker.y,1.55,{...P.taker.L,team:'sai',run:P.taker.run,ph:P.taker.ph,kick:P.taker.kick,look:P.taker.look,num:9});
  else drawBack(c,P.me.x,P.me.y,1.62,{skin:JOE.skin,hair:JOE.hair,hs:JOE.hs,team:'pom',run:P.me.run,ph:P.me.ph,kick:P.me.kick,name:SHIRT,num:SHNUM});
  if(inSai&&P.jDive&&P.jT){c.strokeStyle='rgba(127,176,255,.8)';c.lineWidth=2;c.beginPath();c.arc(P.jT.x,P.jT.y,10,0,7);c.stroke()}
  if(P.phase==='aim'||P.phase==='charge')powerBar(c);
  if(P.big)bigText(c,P.big,P.bigC,P.bigK,P.big==='SUDDEN DEATH'?380:300);if(P.big&&P.bigK>1.4&&!['after','safter','end'].includes(P.phase))P.big=null;if(P.big==='SUDDEN DEATH'&&P.bigK>1.6)P.big=null;
  drawFloats(c,1/60)};
 function drawBallS(c){c.fillStyle='rgba(0,0,0,.25)';ell(c,P.ball.x,(P.ball.gy||P.ball.y+8),P.ball.r*1.1,P.ball.r*.4);drawBall(c,P.ball.x,P.ball.y,P.ball.r,P.ball.rot)}
 function powerBar(c){const x0=60,w=280,y=590,h=12;c.fillStyle='rgba(8,20,48,.85)';rr(c,x0-6,y-22,w+12,h+28,10);c.fill();
  const z=[[0,.35,'#7a8090'],[.35,.6,'#e8d27a'],[.6,.85,'#3fc06a'],[.85,1,'#f0a23a'],[1,1.25,'#e0453a']];const sc=w/1.25;
  z.forEach(([a,b,col])=>{c.fillStyle=col;c.fillRect(x0+a*sc,y-6,(b-a)*sc,h)});
  c.fillStyle='#fff';c.font='900 10px Nunito';c.textAlign='left';c.fillText('POWER',x0,y-10);c.textAlign='right';c.fillText(P.phase==='charge'?(P.p<.35?'too soft':P.p<.6?'okay':P.p<.85?'PERFECT':P.p<1?'risky':'way too much'):'hold the ball',x0+w,y-10);
  const mx=x0+Math.min(P.p,1.25)*sc;c.fillStyle='#fff';c.fillRect(mx-2,y-10,4,h+8);
  if(P.phase==='charge'&&Math.abs(P.c)>.05){c.textAlign='center';c.fillStyle='#c9a6ff';c.fillText(`curve ${P.c<0?'◀':'▶'} ${Math.round(Math.abs(P.c)*100)}%`,200,y-10)}}
 P.cleanup=()=>{};
 updHud();pomPrep();
 return P}

GAMES.pen={make,how:{icon:'⚽',title:'Penalty Shootout',
 about:'Portsmouth v Southampton at Fratton Park. Each team takes five penalties, one at a time. You take all of Pompey’s penalties and you go in goal for Southampton’s. If it’s level after five each, it’s sudden death: one kick each until one team scores and the other doesn’t.',
 steps:[['🎯','Aim','Drag your finger inside the goal. The gold target goes wherever you drag, anywhere in the goal.','Drag with the mouse, or use the arrow keys.'],
  ['💪','Power','Press and hold the ball. The power bar fills up, so let go when the marker is in the <b>green</b>. Too soft and the keeper gets there. Too much and it flies over the bar.','Hold the mouse button on the ball, or hold Space, then let go.'],
  ['🌀','Curve (if you want)','While you’re still holding the ball, slide your finger left or right. The dotted line shows the bend. Curved shots fool keepers who react to the ball, but they’re a little less accurate.','Move the mouse sideways while holding, or press ← → while holding Space.'],
  ['🧤','Southampton’s penalties','You’re in goal. Tap the spot in the goal where you want to dive. Tap before he kicks to guess, or after he kicks to react. Watch his head: he often glances where he’s going to shoot. On Hard, if you dive too early he may change his mind.','Click the goal, or press ← → ↑ ↓ to dive.']],
 extra:['The Saints keepers','<p class="note">The keeper changes every kick and his name shows above the goal before you shoot. <b>The Reader</b> reacts to the ball. <b>The Gambler</b> picks a side as you kick. <b>The Big Man</b> stays big in the middle. <b>The Dancer</b> moves along his line, so shoot where he isn’t. On Hard, <b>The Scout</b> has studied you. Every keeper remembers your favourite corner, so keep mixing it up.</p>'],
 readExtra:'The keeper changes every kick. The Reader reacts to the ball. The Gambler picks a side as you kick. The Big Man stays big in the middle. The Dancer moves along his line, so shoot where he isn\'t. Every keeper remembers your favourite corner, so keep mixing it up.',
 points:'<table class="pts"><tr><td>Goal</td><td>100</td></tr><tr><td>Goal in a top corner</td><td>+50</td></tr><tr><td>Goal with curve</td><td>+25</td></tr><tr><td>Southampton penalty saved</td><td>120</td></tr><tr><td>Win the shootout</td><td>+300</td></tr><tr><td>Win in sudden death</td><td>+100 more</td></tr></table><p>Coins: win for 6 on Easy, 10 on Medium, 16 on Hard, plus 1 coin for every goal you score.</p>',
 diff:{e:'Slow keepers',m:'Sharp keepers',h:'Keepers study you'}}};
})();
