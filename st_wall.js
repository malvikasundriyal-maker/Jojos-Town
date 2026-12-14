/* ================= The Pompey Wall ================= */
(function(){
const g={L:40,R:360,TOP:185,GL:330,standB:150,box:575,six:48,spot:520,depth:18,pw:8};
const KS=1.75,K0={x:200,y:g.GL-52*KS};
const WD={e:{V:950,Rc:22,Rp:48,tf:1.2,ring:1,reb:.3},m:{V:820,Rc:18,Rp:42,tf:1,ring:.45,reb:.45},h:{V:720,Rc:15,Rp:37,tf:.86,ring:0,reb:.55}};
const ORIG=[{x:200,y:520},{x:120,y:476},{x:280,y:476},{x:200,y:452},{x:150,y:505},{x:250,y:505}];
const NAMES={drive:'Driven shot',low:'Low shot',chip:'Chip!',curl:'Curler',knuckle:'Knuckleball',power:'Rocket!'};
const LIFT={drive:24,low:4,chip:120,curl:28,knuckle:18,power:10};
const WCONC=["Were you looking at the ball or thinking about shawarma?","Gloves are for catching, not for decoration.","That's going on Southampton's highlights reel.","Even Baisey would've stopped that one. With her face.","Are you saving it for later?"];
const WCATCH=["Safe hands! Who knew?","Caught it. Show-off.","Okay, Fratton Fortress. I see you."];
const coarse=matchMedia('(pointer: coarse)').matches;

function make(dk){const d=WD[dk];
 const plan=[];for(let i=0;i<10;i++){let pool=['drive','low','drive','low'];if(i>=3)pool.push('curl','chip');if(i>=5)pool.push('knuckle','power','curl');plan.push({type:rnd(pool),quick:i>=6&&Math.random()<.3})}
 if(dk!=='e'&&!plan.slice(6).some(s=>s.quick))plan[7+Math.floor(Math.random()*3)].quick=true;
 const P={d,dk,plan,idx:0,K:{...K0},a:0,tgt:{...K0},gv:0,ball:{x:200,y:520,r:9,rot:0,gy:528},shot:null,phase:'',t:0,
  score:0,saves:0,catches:0,streak:0,best:0,conceded:0,reb:false,taker:{x:200,y:560,L:rnd(SAINT_LOOKS),run:false,ph:0,kick:0},cheer:0,awayCheer:0,net:0,big:null,bigK:0,last:null,mouse:!coarse,hold:0};
 const setPh=ph=>{P.phase=ph;P.t=0};
 function updHud(){hud(`<span class="h">Shot ${Math.min(10,P.idx+(P.phase==='done'?0:1))}/10</span><span class="h">⭐ ${P.score}</span><span class="h">🔥 ${P.streak}</span>`)}
 function newShot(rebound){const i=P.idx;const type=rebound?rnd(['drive','low','power']):P.plan[i].type;
  const o=rebound?{x:P.rb.x,y:P.rb.y}:rnd(ORIG);
  const minD=rebound?60:lerp(40,150,i/9);let tx,ty,k=0;
  do{tx=R(g.L+14,g.R-14);ty=type==='low'?R(g.GL-16,g.GL-6):type==='chip'?R(g.TOP+10,g.TOP+45):R(g.TOP+10,g.GL-8);k++}while(k<12&&Math.hypot(tx-P.K.x,ty-P.K.y)<minD);
  let T=(rebound?.5:lerp(1.25,.66,i/9))*d.tf;if(type==='chip')T*=1.45;if(type==='power')T*=.78;
  P.shot={sx:o.x,sy:o.y-6,tx,ty,T,u:0,type,c:type==='curl'?rnd([-1,1])*R(.6,1):0,kn:type==='knuckle'?1:0,lift:LIFT[type],reb:!!rebound};
  P.taker={x:o.x+(rebound?0:12),y:o.y+40,L:rebound?rnd(SAINT_LOOKS):P.taker.L,run:false,ph:0,kick:0};
  P.ball={x:o.x,y:o.y-6,r:9,rot:0,gy:o.y+2};
  if(!rebound&&(i===0||Math.random()<.5))P.taker.L=rnd(SAINT_LOOKS);
  setPh('run');P.runT=rebound?.35:P.plan[i]&&P.plan[i].quick?.25:.65;
  if(i===0&&!rebound)prompt(P.mouse?'<b>Move your mouse</b> to move your gloves. Be where the ball arrives!':'<b>Drag anywhere</b> on the screen to move your gloves. Be where the ball arrives!');
  else prompt(rebound?'<b>REBOUND!</b> Get across!':P.plan[i].quick?'<b>Quick shot!</b> Double trouble.':`Shot ${i+1}: <b>${NAMES[type]}</b>`);
  updHud()}
 function pos(s,u){const e=1-Math.pow(1-u,1.5);return {x:lerp(s.sx,s.tx,u)+s.c*30*Math.sin(Math.PI*u)+s.kn*Math.sin(u*4*Math.PI)*10*u*(1-u)*4,y:lerp(s.sy,s.ty,e)-s.lift*Math.sin(Math.PI*u),r:lerp(9,5.2,e),gy:lerp(s.sy+8,g.GL+2,e)}}
 function resolve(){const s=P.shot;const dd=Math.hypot(s.tx-P.K.x,s.ty-P.K.y);ST.s.faced++;
  const rc=d.Rc*(s.type==='knuckle'||s.type==='power'?.8:1);
  let res=dd<rc&&P.gv<550?'catch':dd<d.Rp?'parry':'goal';
  if(res!=='goal'){P.saves+=s.reb?0:1;P.saveAll=(P.saveAll||0)+1;ST.s.saves++;P.streak++;if(P.streak>P.best)P.best=P.streak;ST.s.bestStreak=Math.max(ST.s.bestStreak,P.streak);
   const pts=res==='catch'?20:10;P.score+=pts;if(res==='catch'){P.catches++;ST.s.catches++}
   floatT(s.tx,s.ty-30,res==='catch'?'CATCH! +20':'SAVE +10',res==='catch'?'#f2c46b':'#7fb0ff');
   if(P.streak%5===0){P.score+=50;setTimeout(()=>floatT(200,250,`${P.streak} IN A ROW! +50`,'#5fe08a'),350);award('wall_streak')}
   P.cheer=1;snd(res==='catch'?'catch':'glove');snd('roar');P.big=res==='catch'?'CAUGHT!':'SAVED!';P.bigC='#7fb0ff';P.bigK=0;
   if(res==='catch'){P.hold=1;if(Math.random()<.3)malv(rnd(WCATCH))}
   else{const goReb=!s.reb&&Math.random()<d.reb;P.dfl={vx:(s.tx-P.K.x)*5+R(-70,70)*(s.tx<200?-1:1),vy:goReb?200:150};
    if(goReb){P.rb={x:clamp(P.K.x+R(-90,90),110,290),y:R(400,440)};P.pendingReb=true}}
  }else{P.conceded++;P.streak=0;P.net=9;P.netX=s.tx;P.netY=s.ty;snd('net');snd('groan');P.awayCheer=1.1;P.big='GOAL';P.bigC='#ff8a8a';P.bigK=0;quip('wconc',WCONC,.6)}
  P.res=res;setPh('after');updHud();save()}
 function nextStep(){P.big=null;P.hold=0;P.dfl=null;
  if(P.pendingReb){P.pendingReb=false;newShot(true);return}
  if(!P.shot.reb)P.idx++;else P.idx++;
  if(P.idx>=10)return finish();newShot(false)}
 function finish(){setPh('done');prompt('');const gold=P.conceded===0;if(gold){P.score+=100;award('wall_gold')}if(dk==='h'&&P.saves>=8)award('wall_hard');
  const cn=Math.round(Math.floor(P.score/20)*{e:1,m:1.5,h:2}[dk])+(gold?10:0);coins(cn);const rec=record('wall',P.score);
  P.big=gold?'GOLDEN GLOVE':'FULL TIME';P.bigC=gold?'#f2c46b':'#fff';P.bigK=0;snd('whistle');
  setTimeout(()=>malv(gold?"Ten from ten. They should name a stand after you.":P.saves>=7?"Not bad, Wall. Not bad at all.":"Maybe stick to shawarma. Kidding. Mostly.",true),400);
  setTimeout(()=>{if(G!==P)return;results({title:gold?'🥇 Golden Glove!':'The Pompey Wall',big:`${P.saves}/10`,sub:gold?'Not a single goal. Fratton Park salutes you.':'Shots saved',
   rows:[['Catches',P.catches],['Longest save streak',P.best],['Goals conceded (incl. rebounds)',P.conceded],['Score',P.score],['Best on '+DIFF[dk],ST.best.wall[dk]],['Coins earned','+'+cn]],record:rec})},2200)}
 P.update=function(dt){P.t+=dt;P.bigK+=dt;P.cheer=Math.max(0,P.cheer-dt*.4);P.awayCheer=Math.max(0,P.awayCheer-dt*.4);P.net=Math.max(0,P.net-dt*18);
  const v=500*dt;if(KEY.ArrowLeft)P.tgt.x-=v;if(KEY.ArrowRight)P.tgt.x+=v;if(KEY.ArrowUp)P.tgt.y-=v;if(KEY.ArrowDown)P.tgt.y+=v;clampT();
  const ox=P.K.x,oy=P.K.y;if(P.phase!=='done'){const dx=P.tgt.x-P.K.x,dy=P.tgt.y-P.K.y,dd=Math.hypot(dx,dy),st=d.V*dt;if(dd<=st){P.K.x=P.tgt.x;P.K.y=P.tgt.y}else{P.K.x+=dx/dd*st;P.K.y+=dy/dd*st}}
  P.gv=P.gv*.7+Math.hypot(P.K.x-ox,P.K.y-oy)/Math.max(dt,.001)*.3;
  const lat=clamp((P.K.x-200)/120,-1,1)*.9;const amin=Math.acos(clamp((g.GL+3-P.K.y)/(52*KS),-1,1));const sg=Math.sign(P.K.x-200)||1;P.a+=(sg*Math.max(Math.abs(lat),amin)-P.a)*.4;
  if(P.phase==='run'){const k=Math.min(1,P.t/P.runT);P.taker.run=true;P.taker.ph+=dt*20;P.taker.y=P.shot.sy+46+(1-k)*14;P.taker.x=P.shot.sx+12-k*10;P.taker.kick=k>.7?(k-.7)*3.3:0;if(k>=1){setPh('fly');snd('kick');P.taker.run=false}}
  if(P.phase==='fly'){const s=P.shot;s.u=Math.min(1,P.t/s.T);const p=pos(s,s.u);Object.assign(P.ball,p);P.ball.rot+=.35;if(s.u>=1)resolve()}
  if(P.phase==='after'){P.taker.kick=Math.max(0,P.taker.kick-dt*3);
   if(P.res==='catch'){P.ball.x=P.K.x;P.ball.y=P.K.y-4;P.ball.r=6}
   else if(P.res==='parry'&&P.dfl){P.ball.x+=P.dfl.vx*dt;P.ball.y+=P.dfl.vy*dt;P.dfl.vy+=60*dt;P.ball.r=Math.min(9,P.ball.r+dt*5);P.ball.gy=P.ball.y+8;if(P.pendingReb&&P.ball.y>P.rb.y-10){P.ball.x=lerp(P.ball.x,P.rb.x,.2)}}
   else if(P.res==='goal'){P.ball.y=Math.min(P.ball.y+dt*20,g.GL-6);P.ball.r=Math.max(4,P.ball.r-dt*2)}
   const wait=P.pendingReb?.75:P.res==='goal'?1.4:1.15;const q=P.plan[P.idx+1]&&P.plan[P.idx+1].quick&&!P.shot.reb&&!P.pendingReb;if(P.t>(q?.45:wait))nextStep()}};
 function clampT(){P.tgt.x=clamp(P.tgt.x,g.L-10,g.R+10);P.tgt.y=clamp(P.tgt.y,g.TOP-15,g.GL-10)}
 P.down=(pt,e)=>{P.mouse=e.pointerType==='mouse';P.last=pt;if(P.mouse){P.tgt={x:pt.x,y:pt.y};clampT()}};
 P.move=(pt,e)=>{if(e.pointerType==='mouse'){P.mouse=true;P.tgt={x:pt.x,y:pt.y};clampT();return}if(!P.last)return;P.tgt.x+=(pt.x-P.last.x)*1.6;P.tgt.y+=(pt.y-P.last.y)*1.6;P.last=pt;clampT()};
 P.up=()=>{P.last=null};
 P.draw=function(c){drawFront(c,g,TT,{cheer:P.cheer,awayCheer:P.awayCheer,net:P.net,netX:P.netX,netY:P.netY});
  const s=P.shot;
  if(s&&P.phase==='fly'&&(d.ring>=1||s.u<d.ring)&&d.ring>0){const a=d.ring>=1?.8:Math.max(0,1-s.u/d.ring)*.8;c.strokeStyle=`rgba(255,215,90,${a})`;c.lineWidth=2.5;c.setLineDash([4,4]);c.beginPath();c.arc(s.tx,s.ty,14,0,7);c.stroke();c.setLineDash([])}
  const behind=P.res==='goal'&&P.phase==='after';
  if(behind)drawB(c);
  drawKeeper(c,P.K,P.a,GK_POMPEY(),KS,'#fff');
  /* glove target hint for touch */
  if(!behind)drawB(c);
  if(P.phase!=='done')drawBack(c,P.taker.x,P.taker.y,1.5,{...P.taker.L,team:'sai',run:P.taker.run,ph:P.taker.ph,kick:P.taker.kick,num:P.shot&&P.shot.reb?11:9});
  if(P.big)bigText(c,P.big,P.bigC,P.bigK,P.phase==='done'?300:420);
  drawFloats(c,1/60)};
 function drawB(c){if(!P.shot)return;c.fillStyle='rgba(0,0,0,.25)';ell(c,P.ball.x,P.ball.gy||P.ball.y+8,P.ball.r*1.1,P.ball.r*.4);drawBall(c,P.ball.x,P.ball.y,P.ball.r,P.ball.rot)}
 P.cleanup=()=>{};
 updHud();setPh('wait');setTimeout(()=>{if(G===P)newShot(false)},900);prompt(P.mouse?'Get ready. <b>Move your mouse</b> to move your gloves.':'Get ready. <b>Drag anywhere</b> to move your gloves.');
 return P}

GAMES.wall={make,how:{icon:'🧤',title:'The Pompey Wall',
 about:'This time you’re Portsmouth’s goalkeeper. Southampton take ten shots at you, one after another, and each one is a bit harder than the last. Keep them out.',
 steps:[['👆','Move your gloves','Drag anywhere on the screen and your gloves move with your finger. You don’t need to touch the gloves themselves, so your finger never hides the ball.','The gloves follow your mouse. You can also use the arrow keys.'],
  ['👀','Read the shot','Watch the taker and the ball. On Easy, a gold ring shows where the ball is going. On Medium it only shows for the first part of the shot. On Hard there’s no ring.'],
  ['🧤','Save it','Get your gloves to the spot where the ball arrives. Move far and fast and your keeper dives. Go high and he jumps. Go low and he gets down.'],
  ['✋','Catch it','If the ball lands right in the middle of your gloves while you’re not still diving, you catch it. Any other save is a parry, and the ball can bounce out for a Southampton rebound. Save that too!']],
 extra:['The shots','<p class="note">Driven shots, low shots, chips that drop under the bar, curlers that bend, wobbling knuckleballs and rockets. From shot 7 on there can be quick double shots, so be ready straight away.</p>'],
 readExtra:'Shots include driven shots, low shots, chips, curlers, knuckleballs and rockets. Later on, quick double shots come straight after each other.',
 points:'<table class="pts"><tr><td>Normal save (parry)</td><td>10</td></tr><tr><td>Catch the ball</td><td>20</td></tr><tr><td>Five saves in a row</td><td>+50 bonus</td></tr><tr><td>Save all ten shots and every rebound</td><td>Golden Glove 🥇 +100</td></tr></table><p>Coins: 1 coin for every 20 points (×1.5 on Medium, ×2 on Hard), plus 10 for a Golden Glove.</p>',
 diff:{e:'Ring shows the ball',m:'Faster shots',h:'No ring, rockets'}}};
})();
