/* ================= STATIONS: COUNTER, SHAWARMA, PREP, GRILL ================= */
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function mixC(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);t=clamp(t,0,1);return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`}
function cookCol(p,raw='#f0d8a8'){return p<40?mixC(raw,'#e8b860',p/40):p<75?mixC('#e8b860','#b8702a',(p-40)/35):mixC('#b8702a','#1e1410',(p-75)/25)}
function tkBtn(){const o=actT();return o?`<div class="row" style="margin-top:0"><button class="btn lt" id="tkV" style="flex:none;min-height:38px;padding:6px 12px;font-size:13px">View ticket #${o.id}</button></div>`:''}
function bindTk(){const b=$('tkV');if(b)b.onclick=()=>viewTicket(actT())}
function viewTicket(o){if(!o)return;let html=ticketHTML(o);if(!o.hidden&&o.c.type==='regular'&&o.usual&&!o.reminded)html=`<div class="ticketBig"><h3>#${o.id} · ${esc(o.c.name)} <span class="tag">Regular</span></h3><p style="font-size:17px">"My usual, please."</p><p class="meta">You're meant to remember. Asking again costs you the tip.</p></div><div class="row"><button class="btn lt" id="remind">Ask what their usual is</button></div>`;
 if(o.items.some(i=>i.spec.custom))html+=`<div class="row"><button class="btn lt" id="rcp">Check the recipe book</button></div>`;
 openOv(`Ticket #${o.id}`,html);if($('remind'))$('remind').onclick=()=>{o.reminded=true;o.noTip=true;toast(`"Honestly, ${['every single week','I come in here every day',"I'm hurt"][RI(0,2)]}…"`,o.c.name,o.c.look);viewTicket(o)};if($('rcp'))$('rcp').onclick=recipeBook}

/* ---------- COUNTER ---------- */
ST.counter={
 draw(c,t){const k=L.tier;
  // wall
  if(k===0||k===1){const tc=k?['#f1e4cc','#e8d6b6']:['#5f86ab','#557ba0'];for(let y=0;y<170;y+=20)for(let x=0;x<LW;x+=20){c.fillStyle=tc[((x+y)/20)%2];c.fillRect(x,y,19,19)}}
  else if(k===2){c.fillStyle='#e9dcc4';c.fillRect(0,0,LW,170);c.fillStyle='#9ad0ec';rr(c,236,18,108,92,8);c.fill();c.fillStyle='#6aa860';c.fillRect(236,84,108,26);c.fillStyle='#2f4f9a';c.beginPath();c.moveTo(250,64);c.lineTo(290,44);c.lineTo(330,64);c.fill();c.fillStyle='#555';c.fillRect(288,64,3,30);c.strokeStyle='#7a5a3a';c.lineWidth=5;c.strokeRect(236,18,108,92)}
  else{for(let y=0;y<170;y+=14)for(let x=-(y/14%2)*14;x<LW;x+=28){c.fillStyle=(x+y)%3?'#6a2a1a':'#5a2214';c.fillRect(x,y,27,13)}c.fillStyle='rgba(242,196,107,.25)';[60,180,300].forEach(x=>{c.beginPath();c.arc(x,40,40,0,7);c.fill()})}
  // menu board
  c.fillStyle='#2b2230';rr(c,70,12,220,50,8);c.fill();c.fillStyle='#ffe9c8';c.font='700 17px Fraunces';c.textAlign='center';c.fillText(SHOP.length>22?SHOP.slice(0,21)+'…':SHOP,180,36);c.font='800 9px Nunito';c.fillStyle='#f2c46b';c.fillText('SHAWARMA · PIZZA · GRILL · SINCE DAY 1',180,52);
  // decor
  if(L.decor.includes('lights')){for(let x=6;x<LW;x+=16){c.fillStyle=['#ffd76a','#ff8a8a','#8ad0ff'][(x/16|0)%3];c.globalAlpha=.6+.4*Math.sin(t*3+x);c.beginPath();c.arc(x,8+Math.sin(x/20)*3,3,0,7);c.fill()}c.globalAlpha=1}
  if(L.decor.includes('flag')){c.fillStyle='#1f4fa0';c.fillRect(8,20,52,32);c.fillStyle='#ffd76a';c.beginPath();c.arc(30,36,8,0,7);c.fill();c.fillStyle='#1f4fa0';c.beginPath();c.arc(33,34,7,0,7);c.fill();c.fillStyle='#ffd76a';c.font='12px serif';c.fillText('★',46,41)}
  if(L.decor.includes('neon')){c.shadowColor='#ff4fa8';c.shadowBlur=12;c.fillStyle='#ff9ad0';c.font='italic 700 22px Fraunces';c.fillText('JoJo',318,90);c.shadowBlur=0}
  if(L.decor.includes('plants')){c.fillStyle='#3f7a4f';for(let k2=0;k2<5;k2++){c.beginPath();c.ellipse(16+k2*6,72+k2*8,6,12,k2,0,7);c.fill()}}
  if(L.decor.includes('photo')){c.fillStyle='#fff';c.fillRect(300,104,40,48);c.save();c.beginPath();c.rect(304,108,32,36);c.clip();c.fillStyle='#efe1c4';c.fillRect(304,108,32,36);drawPerson(c,320,190,{...MALV,mood:'laugh'},1.5);c.restore()}
  if(L.decor.includes('bluebells')){c.fillStyle='#cfe3f0';c.fillRect(20,148,16,22);for(let k2=0;k2<6;k2++){c.fillStyle='#4a6ad8';c.beginPath();c.arc(22+k2*3,128+(k2%3)*6,3,0,7);c.fill()}c.strokeStyle='#3f7a4f';c.beginPath();c.moveTo(28,148);c.lineTo(26,128);c.stroke()}
  // spits glimpse
  ['#c8842a','#7a3a1a','#8a4a2a'].forEach((col,i)=>{const x=k===2?40+i*22:250+i*24;if(k===2&&i>0)return;c.fillStyle='#e07a3a';c.globalAlpha=.4+.2*Math.sin(t*4+i);c.fillRect(x+10,74,6,70);c.globalAlpha=1;c.fillStyle=col;c.beginPath();c.moveTo(x-8,76);c.lineTo(x+8,76);c.lineTo(x+4,140);c.lineTo(x-4,140);c.fill();c.fillStyle='#999';c.fillRect(x-1,66,2,84)});
  // customers
  if(SH){SH.q.slice(1,4).forEach((cu,i)=>{drawPerson(c,96-i*30,196,{...cu.look,mood:'happy'},1.5,0,false,false)});const cu=SH.q[0];if(cu){const bob=Math.sin(t*2)*1.5;drawPerson(c,190,236+bob,{...cu.look,mood:cosy()||now()-cu.t0<25*cu.pat?'happy':'cross'},3.1);if(cu.kids)cu.kids.forEach((kl,i)=>drawPerson(c,134+i*112,214,{...kl,mood:'laugh'},1.9))}}
  // counter
  c.fillStyle='#b9c1ca';c.fillRect(0,172,LW,78);c.fillStyle='#dfe4ea';c.fillRect(0,168,LW,10);c.fillStyle='#8f989f';for(let x=20;x<LW;x+=60)c.fillRect(x,186,34,4);
  c.fillStyle='#fff';rr(c,276,140,56,30,4);c.fill();c.fillStyle='#2b2230';c.font='900 9px Nunito';c.fillText('TILL',304,160);
  if(SH&&!SH.q.length&&!SH.over){c.fillStyle='rgba(43,34,48,.6)';c.font='700 14px Fraunces';c.fillText(SH.arrived<SH.plan?'Next customer on the way…':'Everyone has ordered',180,124)}
  c.textAlign='left'},
 down(x,y){if(SH&&SH.q[0]&&x>110&&x<270&&y>60&&y<180)takeOrder()},
 ctl(){if(!SH){hint('Opening up…');return}if(SH.over){hint('The shop is closed.');$('ctl').innerHTML=`<div class="row"><button class="btn gd" id="nd">Open for day ${L.day}</button></div>`;$('nd').onclick=()=>startDay();return}
  const cu=SH.q[0];
  if(!cu){const left=SH.plan-SH.arrived;hint(left?`${left} more customer${left>1?'s':''} expected today.`:'All of today\'s customers have ordered.',SH.tk.length?'Get cooking: your tickets are on the rail at the top.':'');$('ctl').innerHTML=SH.tk.length?`<div class="row"><button class="btn gd" id="toN">Go to ${STN[nextStationFor(actT()||SH.tk[0])]}</button></div>`:'';if($('toN'))$('toN').onclick=()=>{if(!actT())SH.act=SH.tk[0].id;go(nextStationFor(actT()))};return}
  hint(`${cu.name}${cu.type!=='normal'?' · '+CT[cu.type].n:''} is at the counter.`,SH.q.length>1?`${SH.q.length-1} more waiting behind.`:'');
  $('ctl').innerHTML=`<div class="row"><button class="btn gd" id="tko">Take the order</button></div>`;$('tko').onclick=takeOrder}
};
function takeOrder(){const cu=SH.q[0];if(!cu||SH.taking)return;SH.taking=true;
 const o=buildOrder(cu);if(cu.type==='regular'){if(L.regulars[cu.name]){o.items=L.regulars[cu.name].map(s=>mkItem(JSON.parse(JSON.stringify(s))));o.usual=true}else o.firstVisit=true}
 if(SH.ch&&SH.ch.garlic){o.items.forEach(i=>{if(i.spec.kind==='wrap'){const g=RI(12,40);i.spec.sauce={garlic:g};i.spec.said=[`exactly ${g} grams of garlic sauce`];i.spec.gramExact=true}})}
 const finish=()=>{SH.q.shift();o.t0=now();SH.tk.push(o);SH.act=o.id;SH.taking=false;sfx('pop');
  const words=orderText(o)+(o.firstVisit?" That's my usual, by the way. Remember it.":'');
  openOv(`Order #${o.id}`,`<div class="who"><canvas id="oC" width="132" height="176"></canvas><div class="bubble"><i>${esc(cu.name)}${cu.type!=='normal'?`<span class="tag">${CT[cu.type].n}</span>`:''}</i>${esc(words)}</div></div>${SH.ch&&SH.ch.mystery?`<div class="big" id="mys">5</div><div id="mysT">${ticketHTML(o)}</div>`:o.usual?'':ticketHTML(o)}<div class="row"><button class="btn gd" id="cook">Start cooking</button></div>`,()=>{go(nextStationFor(o))});
  portrait($('oC'),cu.look,'happy');if(cu.type==='malvika')speak(words);
  $('cook').onclick=closeOvl;
  if(SH.ch&&SH.ch.mystery){let n=5;const iv=setInterval(()=>{n--;if($('mys'))$('mys').textContent=n;if(n<=0){clearInterval(iv);o.hidden=true;if($('mysT'))$('mysT').innerHTML='<p style="text-align:center;color:#f0d8c0">Gone. Hope you were paying attention.</p>';renderRail()}},1000)}
  renderAll()};
 if(cu.type==='student'){const bud=RI(8,13);const pool=[];const mains=avail('wrap').concat(avail('pizza')).filter(n=>!n.includes('Build'));for(let k=0;k<24&&pool.length<4;k++){const m=rnd(mains),sd=Math.random()<.7?rnd(avail('side')):null,dr=Math.random()<.6?rnd(avail('drink')):null;const p=MENU[m].p+(sd?MENU[sd].p:0)+(dr?MENU[dr].p:0);const key=[m,sd,dr].join();if(!pool.some(x=>x.key===key||Math.abs(x.p-p)<.01))pool.push({key,m,sd,dr,p})}
  const ok=pool.filter(x=>x.p<=bud);if(!ok.length)pool.push({key:'cheap',m:'Falafel wrap',sd:null,dr:null,p:MENU['Falafel wrap'].p});const best=pool.filter(x=>x.p<=bud).sort((a,b)=>b.p-a.p)[0];
  openOv('A student',`<div class="who"><canvas id="oC" width="132" height="176"></canvas><div class="bubble"><i>${esc(cu.name)}<span class="tag">University student</span></i>I've got ${money(bud)} until my loan comes in. What's the biggest meal I can get?</div></div><div class="opts" style="grid-template-columns:1fr">${shuffle(pool).map((x,i)=>`<button data-k="${esc(x.key)}">${esc([x.m,x.sd,x.dr].filter(Boolean).join(' + '))}<small>${money(x.p)}</small></button>`).join('')}</div>`);portrait($('oC'),cu.look);
  $('ovB').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const x=pool.find(p=>p.key===b.dataset.k);if(x.p>bud){toast(`"That's ${money(x.p)}. I said ${money(bud)}!"`,cu.name,cu.look);sfx('bad');b.disabled=true;o.budgetMiss=(o.budgetMiss||0)+1;return}
   o.items=[mkItem(makeSpec(x.m,nmods())),...(x.sd?[mkItem(makeSpec(x.sd,0))]:[]),...(x.dr?[mkItem({name:x.dr,kind:'drink'})]:[])];o.pots=0;o.eat='out';o.budget=x===best?1:.6;o.items[0].sc.push({c:'acc',s:x===best&&!o.budgetMiss?1:.6,note:x===best?'':'That wasn\'t the biggest meal within budget.'});if(x===best)sfx('ok');finish()});return}
 if(cu.type==='tourist'){const [q,a]=rnd(TQ);openOv('A tourist',`<div class="who"><canvas id="oC" width="132" height="176"></canvas><div class="bubble"><i>${esc(cu.name)}<span class="tag">Tourist</span></i>First time trying Lebanese food! Quick question: ${esc(q)}</div></div><div class="opts" style="grid-template-columns:1fr">${shuffle(a).map(x=>`<button data-a="${esc(x)}">${esc(x)}</button>`).join('')}</div>`);portrait($('oC'),cu.look);
  $('ovB').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const ok=b.dataset.a===a[0];o.tq=ok;sfx(ok?'ok':'bad');toast(ok?rnd(['Oh, brilliant! Thank you!','Fascinating! Sahtein, as they say.']):`"Oh! I read it was ${a[0].toLowerCase()}…"`,cu.name,cu.look);setTimeout(finish,ok?300:900)});return}
 finish()}

/* ---------- EQUIPMENT (global processes) ---------- */
const MEATS=['chicken','lamb','beef'];
const SPIT={};let rot=0,lastEq=now();
const GR={slots:[]},PAN={it:null},OVEN={pz:null},FRY={b:[]};
function resetEquip(){MEATS.forEach(m=>{SPIT[m]=SPIT[m]||{sec:Array.from({length:8},()=>R(38,62)),heat:'low'}});GR.slots=Array(has('slot3')?3:2).fill(null);PAN.it=null;OVEN.pz=null;FRY.b=[];FX.length=0}
function clearEquipFor(o){GR.slots=GR.slots.map(s=>s&&o.items.includes(s.it)?null:s);if(PAN.it&&o.items.includes(PAN.it.it))PAN.it=null;if(OVEN.pz&&o.items.includes(OVEN.pz.it))OVEN.pz=null;FRY.b=FRY.b.filter(b=>!o.items.includes(b.it))}
function equipTick(){const t=now(),dt=Math.min(.5,t-lastEq);lastEq=t;rot=(rot+dt/5.5)%1;
 MEATS.forEach(m=>{const s=SPIT[m];const r=s.heat==='high'?4.4:1.1;s.sec=s.sec.map(v=>Math.min(100,v+r*dt*(1-v/118)))});
 GR.slots.forEach(s=>{if(!s)return;if(s.kind==='wrap'){s.p+=s.rate*dt;if(s.p>=90&&!s.smoked){s.smoked=true;if(CUR!=='grill')toast('Something is burning on the grill!','Kitchen')}}else s.sk.forEach(k=>{k[k.side]+=k.rate*dt;if(k[k.side]>=92&&!s.smoked){s.smoked=true;if(CUR!=='grill')toast('The skewers are burning!','Kitchen')}})});
 if(PAN.it){const p=PAN.it;p.v[p.side]+=p.rate*dt;if(p.v[p.side]>=92&&!p.smoked){p.smoked=true;if(CUR!=='shaw')toast(`The ${p.kind} is burning!`,'Kitchen')}}
 if(window.ovenTick)ovenTick(dt);if(window.fryTick)fryTick(dt);
 if(CUR==='grill'||CUR==='shaw'||CUR==='pizza'||CUR==='pack')liveCtl&&liveCtl()}
let liveCtl=null;
const FX=[];function fx(x,y,col,n=6){for(let k=0;k<n;k++)FX.push({x,y,vx:R(-30,30),vy:R(-40,10),col,t:0})}
function drawFX(c,dt){for(let k=FX.length-1;k>=0;k--){const f=FX[k];f.t+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=160*dt;if(f.t>1){FX.splice(k,1);continue}c.globalAlpha=1-f.t;c.fillStyle=f.col;c.fillRect(f.x,f.y,5,3);c.globalAlpha=1}}
let lastDraw=now();

/* ---------- SHAWARMA ---------- */
const SPX={chicken:70,lamb:180,beef:290};
const RAW={chicken:'#f0c8b0',lamb:'#d89090',beef:'#c87a7a'};
const GOLD=()=>has('knife')?[40,85]:[45,80];
let shCur=null,knife=null,trim=false;
function shItem(){const its=itemsAt('shaw');if(shCur&&its.includes(shCur))return shCur;shCur=its[0]||null;return shCur}
function needMeat(i){const s=i.spec;if(s.kind==='side')return Object.fromEntries(s.meat.map(m=>[m,4]));const tot=s.kind==='platter'?s.slices:PSLICE[s.size];const ms=[...new Set(s.meat)];const w=s.meat.length;const out={};ms.forEach(m=>out[m]=Math.round(tot*s.meat.filter(x=>x===m).length/w));return out}
ST.shaw={
 enter(){knife=null},
 draw(c,t){const dt=Math.min(.05,t-(this.lt||t));this.lt=t;
  c.fillStyle='#8a9aa8';c.fillRect(0,0,LW,LH);for(let y=0;y<200;y+=18)for(let x=0;x<LW;x+=18){c.fillStyle=((x+y)/18)%2?'#7b8d9c':'#86989f';c.fillRect(x,y,17,17)}
  const i=shItem();const prot=i&&i.spec.prot;
  if(prot){drawPan(c,t);}else MEATS.forEach(m=>{const x=SPX[m],s=SPIT[m];
   c.fillStyle='#3a3a40';rr(c,x+30,40,14,150,4);c.fill();const glow=s.heat==='high'?.8:.35;c.fillStyle=`rgba(255,${s.heat==='high'?110:160},40,${glow*(0.75+.25*Math.sin(t*9+x))})`;c.fillRect(x+32,46,10,138);
   c.fillStyle='#bbb';c.fillRect(x-1,22,3,180);
   const front=Math.floor(rot*8)%8;const vis=[(front+7)%8,front,(front+1)%8];const top=36,bot=190;
   [[vis[0],-1],[vis[2],1],[vis[1],0]].forEach(([si,side])=>{const v=s.sec[si];const col=cookCol(v,RAW[m]);c.fillStyle=col;c.beginPath();if(side===0){c.moveTo(x-22,top);c.lineTo(x+22,top);c.lineTo(x+13,bot);c.lineTo(x-13,bot)}else{const sx=side*1;c.moveTo(x+sx*22,top);c.lineTo(x+sx*30,top+6);c.lineTo(x+sx*18,bot-4);c.lineTo(x+sx*13,bot)}c.closePath();c.fill()});
   c.strokeStyle='rgba(0,0,0,.12)';for(let y=top+10;y<bot;y+=12){c.beginPath();c.moveTo(x-20+(y-top)*.05,y+Math.sin(rot*30+y)*1.5);c.lineTo(x+20-(y-top)*.05,y);c.stroke()}
   const fv=s.sec[front];if(has('spitT')||showNums()){c.fillStyle=fv>=GOLD()[0]&&fv<=GOLD()[1]?'#2f7a4f':fv>GOLD()[1]?'#a8323a':'#8a6a2a';rr(c,x-20,4,40,16,8);c.fill();c.fillStyle='#fff';c.font='900 10px Nunito';c.textAlign='center';c.fillText(Math.round(fv)+'%',x,15)}
   c.fillStyle='#fff';c.font='900 11px Nunito';c.textAlign='center';c.fillText(MEATN[m],x,208);
   if(fv>85){c.fillStyle='rgba(80,80,80,.4)';c.beginPath();c.arc(x+Math.sin(t*3)*6,30-((t*30)%30),8,0,7);c.fill()}});
  // tray
  c.fillStyle='#d8dde2';rr(c,8,216,344,30,8);c.fill();
  if(i){const need=needMeat(i);const got=i.b.slices||{};c.textAlign='left';c.fillStyle='#2b2230';c.font='900 11px Nunito';let tx=16;Object.keys(need).forEach(m=>{const g=got[m]||0;c.fillText(`${MEATN[m]} ${g}/${showNums()||cosy()?need[m]:'?'}`,tx,235);tx+=100});for(let k=0;k<Math.min(20,Object.values(got).reduce((a,b)=>a+b,0));k++){c.fillStyle='#a8642a';c.fillRect(250+(k%10)*9,222+Math.floor(k/10)*10,7,4)}}
  if(knife){c.strokeStyle='#e8ecef';c.lineWidth=4;c.beginPath();c.moveTo(knife.x-14,knife.y-6);c.lineTo(knife.x+14,knife.y+6);c.stroke();c.fillStyle='#5a3420';c.fillRect(knife.x+12,knife.y+3,10,6);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.beginPath();c.moveTo(knife.x0,knife.y0);c.lineTo(knife.x,knife.y);c.stroke()}
  drawFX(c,dt);c.textAlign='left'},
 down(x,y){const i=shItem();if(!i||i.spec.prot)return;const m=MEATS.find(k=>Math.abs(x-SPX[k])<40&&y>20&&y<200);if(!m)return;knife={m,x0:x,y0:y,x,y,t0:now()}},
 move(x,y){if(knife){knife.x=x;knife.y=y}},
 up(x,y){if(!knife)return;const k=knife;knife=null;const i=shItem();if(!i)return;const dy=y-k.y0;if(dy<70||Math.abs(x-k.x0)>50){if(dy>20)hint('Longer strokes: drag the knife all the way down the spit.');return}
  const s=SPIT[k.m];const front=Math.floor(rot*8)%8;const v=s.sec[front];if(!useInv(k.m))return;
  const q=inWin(v,GOLD(),14);s.sec[front]=12;fx(SPX[k.m],150,cookCol(v,RAW[k.m]),8);sfx('click');
  if(trim){waste();hint('Trimmed into the bin.');return}
  i.b.slices=i.b.slices||{};i.b.slices[k.m]=(i.b.slices[k.m]||0)+1;i.b.q=i.b.q||[];i.b.q.push(q);if(v>92){i.b.burnt=(i.b.burnt||0)+1}if(v<30)i.b.raw=(i.b.raw||0)+1;
  if(now()-k.t0<.12)i.b.shred=(i.b.shred||0)+1;
  if(v<30)hint('That slice was still raw!',`Wait for the outside to turn golden.`);else if(v>92)hint('That one was burnt.','Turn the heat down, or trim it into the bin.');else hint(q>=1?'Perfect slice.':'Not quite golden.');
  critic(i,v<30?'Raw meat. Noted.':v>92?'Charred. Interesting choice.':'Hm.')},
 ctl(){const i=shItem();if(!i){noItem('shaw');liveCtl=null;return}
  const pick=itemPicker('shaw',i);
  if(i.spec.prot){panCtl(i,pick);return}
  const need=needMeat(i);
  hint(`#${actT().id}: ${i.spec.name}`,`Slice ${join(Object.entries(need).map(([m,n])=>`${showNums()||cosy()?n+' ':''}${MEATN[m].toLowerCase()}`))}. Drag the knife down the front of the spit when it's golden.`);
  $('ctl').innerHTML=tkBtn()+pick+`<div class="opts">${MEATS.map(m=>`<button data-h="${m}" aria-pressed="${SPIT[m].heat==='high'}">${MEATN[m]} heat<small>${SPIT[m].heat==='high'?'HIGH':'low'}</small></button>`).join('')}</div><div class="row"><button class="btn ${trim?'gd':'lt'}" id="trim">${trim?'Knife: trimming to bin':'Knife: into the order'}</button><button class="btn gr" id="shd">Portion done →</button></div>`;
  bindTk();$('ctl').querySelectorAll('[data-it]').forEach(b=>b.onclick=()=>{shCur=actT().items.find(x=>x.id===+b.dataset.it);render()});
  $('ctl').querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const s=SPIT[b.dataset.h];s.heat=s.heat==='high'?'low':'high';render()});
  $('trim').onclick=()=>{trim=!trim;render()};
  $('shd').onclick=()=>{const got=i.b.slices||{};if(!Object.values(got).reduce((a,b)=>a+b,0)){hint('You haven\'t sliced anything yet.');return}
   let por=1,acc=1;const tl=cosy()?2:D()>.5?0:1;Object.entries(need).forEach(([m,n])=>{por=Math.min(por,near(got[m]||0,n,tl))});Object.keys(got).forEach(m=>{if(!need[m])acc=Math.min(acc,.3)});
   const q=i.b.q.reduce((a,b)=>a+b,0)/i.b.q.length;sc(i,'por',por,`Meat: ${Object.entries(need).map(([m,n])=>`${got[m]||0}/${n} ${MEATN[m].toLowerCase()}`).join(', ')}.`);if(acc<1)sc(i,'acc',acc,'Wrong meat.');
   sc(i,'tmp',q*(i.b.raw?.4:1),i.b.raw?'Some of the meat was raw.':i.b.burnt?'Some slices were burnt.':'Not every slice was golden.');if(i.b.shred)sc(i,'pre',.7,'Shredded meat: slow down your knife.');if(i.b.burnt)i.burnt=true;
   if(i.spec.kind!=='wrap')i.hot=now();shCur=null;advance(i);go(i.pipe[i.st]==='pack'?'pack':'prep')};
  liveCtl=null}
};
/* falafel fryer / halloumi plancha */
function drawPan(c,t){const p=PAN.it;c.fillStyle='#4a4a50';rr(c,60,60,240,130,16);c.fill();c.fillStyle=p&&p.kind==='falafel'?'#d8a83a':'#2a2a2a';rr(c,74,74,212,102,12);c.fill();
 if(p){const n=p.kind==='falafel'?4:3;for(let k=0;k<n;k++){const v=p.v[p.kind==='halloumi'?p.side:'a'];const x=110+k*(p.kind==='falafel'?46:62);if(p.kind==='falafel'){c.fillStyle=cookCol(v,'#9a8a4a');c.beginPath();c.arc(x,124+Math.sin(t*6+k)*2,15,0,7);c.fill()}else{c.fillStyle=cookCol(v,'#f6f0d8');rr(c,x-24,108,48,30,6);c.fill();if(p.side==='b'&&p.v.a>30){c.strokeStyle='rgba(60,30,10,.6)';c.lineWidth=3;for(let l=0;l<3;l++){c.beginPath();c.moveTo(x-18+l*12,110);c.lineTo(x-24+l*12,136);c.stroke()}}}}
  if(Object.values(p.v).some(v=>v>85)){c.fillStyle='rgba(90,90,90,.4)';c.beginPath();c.arc(180,60-((t*40)%40),14,0,7);c.fill()}}
 c.fillStyle='#fff';c.font='900 12px Nunito';c.textAlign='center';c.fillText(p?(p.kind==='falafel'?'Falafel fryer':'Halloumi plancha'):'Fryer & plancha',180,52)}
function panCtl(i,pick){const kind=i.spec.prot;const p=PAN.it&&PAN.it.it===i?PAN.it:null;
 hint(`#${actT().id}: ${i.spec.name}`,kind==='falafel'?'Fry four falafel until deep golden.':'Grill three slices of halloumi: golden on one side, flip, golden on the other.');
 const W=[48,78];const meterH=(v)=>`<div class="meter">${showNums()?`<div class="band" style="left:${W[0]}%;width:${W[1]-W[0]}%"></div>`:''}<div class="mf" style="width:${clamp(v,0,100)}%"></div></div>`;
 if(!p){$('ctl').innerHTML=tkBtn()+pick+`<div class="row"><button class="btn gd" id="pst" ${PAN.it?'disabled':''}>${PAN.it?'The pan is busy':kind==='falafel'?'Drop 4 falafel in':'Lay 3 halloumi slices down'}</button></div>`;bindTk();
  $('ctl').querySelectorAll('[data-it]').forEach(b=>b.onclick=()=>{shCur=actT().items.find(x=>x.id===+b.dataset.it);render()});
  if(!PAN.it)$('pst').onclick=()=>{if(!useInv(kind))return;PAN.it={it:i,kind,v:{a:0,b:0},side:'a',rate:R(3.4,4.4)*(cosy()?.8:1)};sfx('pop');render()};liveCtl=null;return}
 const draw=()=>{$('ctl').innerHTML=tkBtn()+(kind==='halloumi'?`<div class="lab"><span>Side 1</span></div>${meterH(p.v.a)}<div class="lab"><span>Side 2</span></div>${meterH(p.v.b)}`:meterH(p.v.a))+`<div class="row">${kind==='halloumi'&&p.side==='a'?'<button class="btn gd" id="flip">Flip</button>':''}<button class="btn gr" id="pout">Take ${kind==='falafel'?'them':'it'} out</button></div>`;bindTk();
  if($('flip'))$('flip').onclick=()=>{p.side='b';sfx('pop');draw()};
  $('pout').onclick=()=>{const vals=kind==='falafel'?[p.v.a]:[p.v.a,p.v.b];const s=vals.reduce((a,v)=>a+inWin(v,W,15),0)/vals.length;if(Math.max(...vals)>92){i.burnt=true}sc(i,'tmp',s,s>=1?'':Math.max(...vals)>92?`Burnt ${kind}.`:Math.min(...vals)<W[0]?`Undercooked ${kind}.`:`Overcooked ${kind}.`);if(kind==='halloumi'&&p.side==='a')sc(i,'pre',.4,'Only one side of the halloumi was cooked.');PAN.it=null;i.b.slices={};shCur=null;advance(i);go('prep')}};
 draw();liveCtl=()=>{const ms=$('ctl').querySelectorAll('.mf');if(kind==='halloumi'){if(ms[0])ms[0].style.width=clamp(p.v.a,0,100)+'%';if(ms[1])ms[1].style.width=clamp(p.v.b,0,100)+'%'}else if(ms[0])ms[0].style.width=clamp(p.v.a,0,100)+'%'}}

/* ---------- PREP ---------- */
const BINS=Object.keys(VEG);const VC={tomato:'#d8402e',onion:'#c890c8',lettuce:'#6ab84a',pickles:'#9ab040',parsley:'#2f8a3a',chips:'#f2c46b',cucumber:'#8ad08a',turnip:'#e85a9a'};
let prCur=null,drag=null,fold=null;
function prItem(){const its=itemsAt('prep');if(prCur&&its.includes(prCur))return prCur;prCur=its[0]||null;return prCur}
const BREAD={x:180,y:150,rx:{Regular:92,Large:108,XL:124},ry:{Regular:44,Large:50,XL:56}};
function onBread(i,x,y){const s=i.b.size||'Regular';return ((x-BREAD.x)/BREAD.rx[s])**2+((y-BREAD.y)/BREAD.ry[s])**2<=1}
function drawVeg(c,k,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=VC[k];if(k==='tomato'){c.beginPath();c.arc(0,0,7,0,7);c.fill();c.fillStyle='#f6c8b0';c.beginPath();c.arc(0,0,4,0,7);c.fill()}else if(k==='onion'){c.strokeStyle=VC[k];c.lineWidth=2;c.beginPath();c.arc(0,0,6,0,7);c.stroke();c.beginPath();c.arc(-4,3,5,0,7);c.stroke()}else if(k==='chips'){for(let n=0;n<3;n++)c.fillRect(-7+n*5,-6+n,3,13)}else if(k==='cucumber'||k==='pickles'){c.beginPath();c.ellipse(0,0,7,5,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.ellipse(0,0,4,2.5,0,0,7);c.fill()}else if(k==='turnip'){c.fillRect(-6,-3,12,6)}else{for(let n=0;n<4;n++){c.beginPath();c.ellipse(-4+n*3,-2+(n%2)*4,4,3,n,0,7);c.fill()}}c.restore()}
ST.prep={
 draw(c,t){const i=prItem();c.fillStyle='#d8c8b0';c.fillRect(0,0,LW,LH);c.fillStyle='#c9cfd6';c.fillRect(0,0,LW,52);
  BINS.forEach((k,n)=>{const x=6+n*44.2;c.fillStyle='#8f989f';rr(c,x,6,40,40,5);c.fill();c.fillStyle='#e8ecef';rr(c,x+2,8,36,36,4);c.fill();for(let p=0;p<5;p++)drawVeg(c,k,x+10+(p%3)*10,18+Math.floor(p/3)*12,.75);c.fillStyle='#2b2230';c.font='900 7.5px Nunito';c.textAlign='center';c.fillText(VEG[k][0].toUpperCase(),x+20,51)});
  c.fillStyle='#a8784a';rr(c,20,82,320,150,14);c.fill();
  if(!i){c.textAlign='left';return}
  const sz=i.b.size||'Regular';const plate=i.spec.kind!=='wrap';
  if(plate){c.fillStyle='#fff';c.beginPath();c.ellipse(180,152,120,64,0,0,7);c.fill();c.strokeStyle='#ddd';c.lineWidth=3;c.stroke();for(let r=0;r<(i.b.rice||0);r++){c.fillStyle='#f4ecd0';c.beginPath();c.ellipse(130+r*18,140+(r%2)*10,24,16,0,0,7);c.fill()}}
  else if(i.b.bread){const col={'Lebanese bread':'#f2dcb0','Saj bread':'#ead2a0','Tortilla wrap':'#f4e2c0'}[i.b.bread];
   if(fold&&fold.done>=3){c.fillStyle=col;rr(c,110,120,140,56,26);c.fill();c.strokeStyle='rgba(120,80,40,.3)';c.lineWidth=2;for(let l=0;l<4;l++){c.beginPath();c.moveTo(130+l*28,124);c.lineTo(122+l*28,172);c.stroke()}if(i.b.tear){c.fillStyle='#7a3a1a';c.beginPath();c.ellipse(196,150,16,8,0,0,7);c.fill();c.fillStyle='#fff';c.font='900 11px Nunito';c.textAlign='center';c.fillText('IT SPLIT',180,196)}c.textAlign='left';return}
   c.fillStyle=col;c.beginPath();c.ellipse(BREAD.x,BREAD.y,BREAD.rx[sz],BREAD.ry[sz],0,0,7);c.fill();c.fillStyle='rgba(180,120,60,.25)';for(let k=0;k<14;k++){c.beginPath();c.arc(110+(k*37)%140,120+(k*23)%60,3,0,7);c.fill()}}
  // meat
  const ms=i.b.slices||{};let n=0;Object.entries(ms).forEach(([m,v])=>{for(let k=0;k<v;k++,n++){c.fillStyle={chicken:'#c8842a',lamb:'#7a3a1a',beef:'#8a4a2a'}[m];c.save();c.translate(130+(n*29)%110,140+(n*17)%26);c.rotate(n);c.fillRect(-8,-3,16,6);c.restore()}});
  if(i.spec.prot){for(let k=0;k<(i.spec.prot==='falafel'?4:3);k++){c.fillStyle=i.spec.prot==='falafel'?'#9a6a2a':'#f2e2b0';c.beginPath();c.arc(140+k*26,150,10,0,7);c.fill()}}
  if(i.b.sk){Object.keys(i.b.sk).forEach((m,k)=>{c.fillStyle='#999';c.fillRect(150,128+k*14,110,2);for(let p=0;p<4;p++){c.fillStyle=cookCol(i.b.sk[m],'#d89090');c.fillRect(158+p*24,123+k*14,18,12)}})}
  (i.b.pcs||[]).forEach(p=>drawVeg(c,p.k,p.x,p.y));
  Object.entries(i.b.sau||{}).forEach(([k,g],si)=>{c.strokeStyle={garlic:'#fffaf0',tahini:'#d8c090',chilli:'#c8321e',ketchup:'#b8101e'}[k];c.lineWidth=clamp(1+g/9,1,6);c.beginPath();for(let x=-80;x<=80;x+=4){const y=150+Math.sin((x+si*20)/9)*(14-si*3);x===-80?c.moveTo(180+x,y):c.lineTo(180+x,y)}c.stroke()});
  if(fold&&!plate){c.fillStyle='rgba(43,34,48,.75)';c.font='900 12px Nunito';c.textAlign='center';c.fillText(['Swipe the LEFT side in →','← Swipe the RIGHT side in','Swipe UP to roll ↑'][fold.done]||'',180,236);
   if(fold.done>=1){c.fillStyle='#ecd4a6';c.beginPath();c.ellipse(BREAD.x-BREAD.rx[sz]*.55,BREAD.y,BREAD.rx[sz]*.42,BREAD.ry[sz]*.95,0,0,7);c.fill()}if(fold.done>=2){c.fillStyle='#e6cc9c';c.beginPath();c.ellipse(BREAD.x+BREAD.rx[sz]*.55,BREAD.y,BREAD.rx[sz]*.42,BREAD.ry[sz]*.95,0,0,7);c.fill()}}
  if(drag){drawVeg(c,drag.k,drag.x,drag.y,1.3)}
  c.textAlign='left'},
 down(x,y){const i=prItem();if(!i||(!i.b.bread&&i.spec.kind==='wrap'))return;if(fold){fold.s=[x,y];return}
  if(y<52){const k=BINS[Math.floor((x-6)/44.2)];if(k&&i.b.phase==='fill'){if(!useInv('veg'))return;drag={k,x,y,src:'bin'}}return}
  const pcs=i.b.pcs||[];const j=pcs.findIndex(p=>Math.hypot(p.x-x,p.y-y)<10);if(j>=0&&i.b.phase==='fill'){const p=pcs.splice(j,1)[0];drag={k:p.k,x,y,src:'bread'}}},
 move(x,y){if(drag){drag.x=x;drag.y=y}},
 up(x,y){const i=prItem();if(fold&&fold.s){const [sx,sy]=fold.s;fold.s=null;const dx=x-sx,dy=y-sy;let g=null;if(dx>50&&Math.abs(dy)<45&&sx<180)g=0;else if(dx<-50&&Math.abs(dy)<45&&sx>180)g=1;else if(dy<-45&&Math.abs(dx)<70)g=2;if(g===null)return;fold.seq.push(g);sfx('pop');if(g!==fold.done)fold.bad=true;fold.done=Math.min(3,Math.max(fold.done,g)+1);if(g===2){fold.done=3;finishFold(i)}render();return}
  if(!drag||!i)return;const d=drag;drag=null;const isPlate=i.spec.kind!=='wrap';const onIt=isPlate?((x-180)/120)**2+((y-152)/64)**2<=1:onBread(i,x,y);
  if(onIt){i.b.pcs=i.b.pcs||[];i.b.pcs.push({k:d.k,x,y});sfx('click')}else{waste();fx(x,y,VC[d.k],5);if(d.src==='bin')hint('Dropped on the floor. That\'s waste.')}render()},
 ctl(){const i=prItem();liveCtl=null;if(!i){noItem('prep');return}const pick=itemPicker('prep',i);const o=actT();const s=i.spec;i.b.phase=i.b.phase||(s.kind==='wrap'?'bread':'rice');
  const bind=()=>{bindTk();$('ctl').querySelectorAll('[data-it]').forEach(b=>b.onclick=()=>{prCur=o.items.find(x=>x.id===+b.dataset.it);fold=null;render()})};
  if(i.b.phase==='bread'){hint(`#${o.id}: ${s.custom?s.name:s.name}`,'Choose the bread and the size.');$('ctl').innerHTML=tkBtn()+pick+`<div class="sect">BREAD</div><div class="opts">${['Lebanese bread','Saj bread','Tortilla wrap'].map(b=>`<button data-b="${b}" aria-pressed="${i.b.bread===b}">${b}</button>`).join('')}</div><div class="sect">SIZE</div><div class="opts">${['Regular','Large','XL'].map(z=>`<button data-z="${z}" aria-pressed="${i.b.size===z}">${z}</button>`).join('')}</div><div class="row"><button class="btn gr" id="bOk" ${i.b.bread&&i.b.size?'':'disabled'}>Lay it out →</button></div>`;bind();
   $('ctl').querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{i.b.bread=b.dataset.b;if(!i.b.size)i.b.size='Regular';render()});$('ctl').querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{i.b.size=b.dataset.z;if(!i.b.bread)i.b.bread='Lebanese bread';render()});
   $('bOk').onclick=()=>{if(!useInv('bread'))return;const ok=(i.b.bread===s.bread)+(i.b.size===s.size);sc(i,'acc',ok===2?1:ok?.5:0,`${i.b.bread===s.bread?'':`Wrong bread (${i.b.bread}). `}${i.b.size===s.size?'':`Wrong size (${i.b.size}).`}`);i.b.phase='fill';render()};return}
  if(i.b.phase==='rice'){hint(`#${o.id}: ${s.name}`,'Scoop the rice onto the plate.');$('ctl').innerHTML=tkBtn()+pick+`<div class="cnt"><div><span>Rice scoops</span><button id="rm" aria-label="Less rice">−</button><b>${i.b.rice||0}</b><button id="rp" aria-label="More rice">+</button></div></div><div class="row"><button class="btn gr" id="rOk">Next: salad & sauce →</button></div>`;bind();
   $('rm').onclick=()=>{i.b.rice=Math.max(0,(i.b.rice||0)-1);waste();render()};$('rp').onclick=()=>{if(!useInv('rice'))return;i.b.rice=(i.b.rice||0)+1;render()};$('rOk').onclick=()=>{sc(i,'por',near(i.b.rice||0,s.rice,0),`Rice: ${i.b.rice||0} scoops, wanted ${s.rice}.`);i.b.phase='fill';render()};return}
  if(i.b.phase==='fill'){const g=i.b.sau||{};const scale=(has('scale')||showNums())&&!(s.gramExact);
   hint(`#${o.id}: ${s.custom?s.name:s.name}`,'Drag fillings from the bins onto the '+(s.kind==='wrap'?'bread':'plate')+'. Hold a bottle to add sauce.');
   $('ctl').innerHTML=tkBtn()+pick+`<div class="opts">${Object.keys(SAU).map(k=>`<button class="holdb" data-s="${k}">${SAU[k]}<small>${scale?(g[k]||0).toFixed(0)+' g':(g[k]?'■'.repeat(Math.min(6,Math.ceil(g[k]/7))):'hold to squeeze')}</small></button>`).join('')}</div><div class="row"><button class="btn lt" id="undo">Undo last filling</button><button class="btn gr" id="fOk">${s.kind==='wrap'?'Fold it →':'Plate done →'}</button></div>`;bind();
   $('ctl').querySelectorAll('[data-s]').forEach(b=>{let iv=null;const k=b.dataset.s;const st=e=>{e.preventDefault();if(iv)return;b.classList.add('on');iv=setInterval(()=>{if(!useInv('sauce',1))return stop();i.b.sau=i.b.sau||{};i.b.sau[k]=(i.b.sau[k]||0)+R(.9,1.3);const sm=b.querySelector('small');if(sm)sm.textContent=scale?i.b.sau[k].toFixed(0)+' g':'■'.repeat(Math.min(6,Math.ceil(i.b.sau[k]/7)))},100)};const stop=()=>{clearInterval(iv);iv=null;b.classList.remove('on')};b.addEventListener('pointerdown',st);['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,stop))});
   $('undo').onclick=()=>{if((i.b.pcs||[]).length){i.b.pcs.pop();waste();render()}};
   $('fOk').onclick=()=>{scoreFill(i);if(s.kind==='wrap'){i.b.phase='fold';fold={done:0,seq:[],bad:false};render()}else{i.b.phase='done';if(s.kind==='mgrill'||s.kind==='platter')i.hot=i.hot||now();prCur=null;advance(i);go('pack')}};return}
  if(i.b.phase==='fold'){if(!fold)fold={done:0,seq:[],bad:false};hint('Fold it: left side in, right side in, then roll it up.','Swipe on the wrap.');$('ctl').innerHTML=tkBtn()+pick;bind()}}
};
function scoreFill(i){const s=i.spec,cnt={};(i.b.pcs||[]).forEach(p=>cnt[p.k]=(cnt[p.k]||0)+1);const tl=cosy()?1:0;let acc=1,por=[],notes=[];
 Object.keys(VEG).forEach(k=>{const want=s.veg[k]||0,got=cnt[k]||0;if(!want&&got){acc=Math.min(acc,.35);notes.push(`${VEG[k][0]} wasn't wanted`)}else if(want){por.push(near(got,want,tl));if(got!==want)notes.push(`${VEG[k][0]} ${got}/${want}`)}});
 const g=i.b.sau||{};const st=s.gramExact?3:tol(5);Object.keys(SAU).forEach(k=>{const want=s.sauce[k]||0,got=g[k]||0;if(!want&&got>3){acc=Math.min(acc,.4);notes.push(`${SAU[k]} wasn't wanted`)}else if(want){por.push(near(got,want,st));if(Math.abs(got-want)>st)notes.push(`${SAU[k]} ${got.toFixed(0)} g, wanted ${want} g`)}});
 i.b.garlicG=g.garlic||0;
 sc(i,'acc',acc,notes.filter(n=>/wasn't/.test(n)).join('; '));sc(i,'por',por.length?por.reduce((a,b)=>a+b,0)/por.length:1,notes.filter(n=>!/wasn't/.test(n)).join('; '));
 const xs=(i.b.pcs||[]).map(p=>p.x);if(xs.length>3){const m=xs.reduce((a,b)=>a+b,0)/xs.length;const sd=Math.sqrt(xs.reduce((a,b)=>a+(b-m)**2,0)/xs.length);sc(i,'pre',sd>22?1:.7,sd>22?'':'Fillings all clumped in one spot.')}
 critic(i,acc<1?'They did not ask for that.':por.length&&notes.length?'The portions are… approximate.':'Neat.')}
function finishFold(i){const s=i.spec;const cap={Regular:16,Large:22,XL:30}[i.b.size||'Regular']+({'Saj bread':4,'Tortilla wrap':-2}[i.b.bread]||0);const fill=Object.values(i.b.slices||{}).reduce((a,b)=>a+b,0)+(i.spec.prot?3:0)+(i.b.pcs||[]).length+Object.values(i.b.sau||{}).reduce((a,b)=>a+b,0)/15;
 if(fill>cap){i.b.tear=true;sc(i,'pre',.15,'Overfilled: the wrap split open.');sfx('bad')}else sc(i,'pre',fold.bad?.6:1,fold.bad?'Folded in the wrong order. It\'s falling apart.':'');
 setTimeout(()=>{fold=null;i.b.phase='done';prCur=null;advance(i);go('grill')},600)}

/* ---------- GRILL ---------- */
function grItems(){return itemsAt('grill')}
ST.grill={
 draw(c,t){c.fillStyle='#5a4a44';c.fillRect(0,0,LW,LH);c.fillStyle='#3a302c';c.fillRect(0,200,LW,50);const n=GR.slots.length;const w=(LW-20)/n;
  GR.slots.forEach((s,k)=>{const x=10+k*w;c.fillStyle='#2a2a2e';rr(c,x+4,40,w-8,150,12);c.fill();c.fillStyle='#4a4a50';rr(c,x+10,50,w-20,130,8);c.fill();c.strokeStyle='#6a6a70';c.lineWidth=2;for(let l=0;l<7;l++){c.beginPath();c.moveTo(x+14,62+l*17);c.lineTo(x+w-14,62+l*17);c.stroke()}
   c.fillStyle='#fff';c.font='900 11px Nunito';c.textAlign='center';c.fillText(`Slot ${k+1}`,x+w/2,32);
   if(!s)return;const o=SH&&SH.tk.find(q=>q.items.includes(s.it));
   if(s.kind==='wrap'){c.fillStyle=cookCol(s.p,'#f2dcb0');rr(c,x+w/2-50,96,100,42,20);c.fill();c.strokeStyle='rgba(40,20,10,.55)';c.lineWidth=3;for(let l=0;l<4;l++){c.beginPath();c.moveTo(x+w/2-36+l*22,100);c.lineTo(x+w/2-42+l*22,134);c.stroke()}if(has('grillT')||showNums()){c.fillStyle='#fff';c.fillText(Math.round(s.p)+'%',x+w/2,160)}}
   else s.sk.forEach((sk,j)=>{c.fillStyle='#bbb';c.fillRect(x+16,80+j*30,w-32,3);for(let p=0;p<4;p++){c.fillStyle=cookCol(sk[sk.side],'#d89090');rr(c,x+22+p*(w-44)/4,72+j*30,(w-44)/4-4,18,5);c.fill()}c.fillStyle='#fff';c.font='800 9px Nunito';c.fillText(MEATN[sk.m],x+w/2,104+j*30)});
   if(o){c.fillStyle='#f2c46b';c.font='900 11px Nunito';c.fillText(`#${o.id}`,x+w/2,184)}
   const hot=s.kind==='wrap'?s.p>85:s.sk.some(k=>k[k.side]>88);if(hot){c.fillStyle='rgba(120,120,120,.45)';for(let p=0;p<3;p++){c.beginPath();c.arc(x+w/2+p*14-14,70-((t*40+p*20)%50),10,0,7);c.fill()}}});
  c.textAlign='left'},
 ctl(){const its=grItems();const o=actT();
  let html=tkBtn();if(its.length){const i=its[0];const free=GR.slots.findIndex(s=>!s);
   if(i.spec.kind==='mgrill'){html+=`<div class="box"><b>#${o.id} ${esc(i.spec.name)}</b><br><small>${Object.entries(i.spec.sk).map(([m,d])=>`${MEATN[m]}: ${d}`).join(' · ')}</small><div class="row"><button class="btn gd" id="gOn" ${free<0?'disabled':''}>${free<0?'No free slot':'Put the skewers on'}</button></div></div>`}
   else html+=`<div class="box"><b>#${o.id} ${esc(i.spec.custom?i.spec.name:i.spec.name)}</b> · ${esc(TOAST[i.spec.toast])}<div class="row"><button class="btn gd" id="gOn" ${free<0?'disabled':''}>${free<0?'No free slot':'Put it on the grill'}</button><button class="btn lt" id="gSkip">Don't toast it →</button></div></div>`}
  const W=[[22,42],[42,64],[64,82]];
  html+=GR.slots.map((s,k)=>{if(!s)return '';const oo=SH.tk.find(q=>q.items.includes(s.it));if(s.kind==='wrap')return `<div class="box"><div class="lab"><span>Slot ${k+1} · #${oo?oo.id:'?'} ${esc(s.it.spec.name)}</span><span>${esc(TOAST[s.it.spec.toast])}</span></div><div class="meter">${showNums()?`<div class="band" style="left:${(TOASTW[s.it.spec.toast]||[0,0])[0]}%;width:${((TOASTW[s.it.spec.toast]||[0,0])[1]-(TOASTW[s.it.spec.toast]||[0,0])[0])}%"></div>`:''}<div class="mf" data-g="${k}" style="width:${clamp(s.p,0,100)}%"></div></div><div class="row" style="margin-top:2px"><button class="btn gr" data-off="${k}">Take it off</button></div></div>`;
   return `<div class="box"><div class="lab"><span>Slot ${k+1} · #${oo?oo.id:'?'} mixed grill</span></div>${s.sk.map((sk,j)=>`<div class="lab"><span>${MEATN[sk.m]} (${s.it.spec.sk[sk.m]}) · side ${sk.side==='a'?1:2}</span></div><div class="meter">${showNums()?`<div class="band" style="left:${SKW[s.it.spec.sk[sk.m]][0]}%;width:${SKW[s.it.spec.sk[sk.m]][1]-SKW[s.it.spec.sk[sk.m]][0]}%"></div>`:''}<div class="mf" data-sk="${k}-${j}" style="width:${clamp(sk[sk.side],0,100)}%"></div></div>${sk.side==='a'?`<button class="btn lt" data-fl="${k}-${j}" style="min-height:36px;padding:6px 12px">Flip ${MEATN[sk.m].toLowerCase()}</button>`:''}`).join('')}<div class="row"><button class="btn gr" data-off="${k}">Take the skewers off</button></div></div>`}).join('');
  if(!its.length&&!GR.slots.some(Boolean)){noItem('grill');liveCtl=null;return}
  hint(its.length?'Grill it, then take it off at the right moment.':'Keep an eye on the grill.',has('grillT')||showNums()?'':'No thermometer: judge it by colour.');
  $('ctl').innerHTML=html+otherTickets('grill');bindTk();bindOther('grill');
  if($('gOn'))$('gOn').onclick=()=>{const i=its[0];const k=GR.slots.findIndex(s=>!s);if(k<0)return;i.busy=true;if(i.spec.kind==='mgrill'){if(!useInv('lamb',2)||!useInv('chicken',2)||!useInv('beef',2))return;GR.slots[k]={kind:'sk',it:i,sk:Object.keys(i.spec.sk).map(m=>({m,a:0,b:0,side:'a',rate:R(3.2,4.4)}))}}else GR.slots[k]={kind:'wrap',it:i,p:0,rate:R(2.8,3.6)*(cosy()?.8:1)};sfx('pop');render()};
  if($('gSkip'))$('gSkip').onclick=()=>{const i=its[0];sc(i,'acc',i.spec.toast==='none'?1:.4,i.spec.toast==='none'?'':`They wanted it ${TOAST[i.spec.toast].toLowerCase()}.`);i.hot=now();advance(i);render()};
  $('ctl').querySelectorAll('[data-fl]').forEach(b=>b.onclick=()=>{const [k,j]=b.dataset.fl.split('-').map(Number);const s=GR.slots[k];if(s)s.sk[j].side='b';sfx('pop');render()});
  $('ctl').querySelectorAll('[data-off]').forEach(b=>b.onclick=()=>{const k=+b.dataset.off;const s=GR.slots[k];if(!s)return;const i=s.it;GR.slots[k]=null;
   if(s.kind==='wrap'){const w=TOASTW[i.spec.toast];if(!w){sc(i,'acc',.4,"They didn't want it toasted.")}else{const q=inWin(s.p,w,14);sc(i,'pre',q,s.p>88?'Burnt on the grill.':s.p<w[0]?'Not toasted enough.':s.p>w[1]?'Toasted too much.':'')}if(s.p>88){i.burnt=true;waste()}}
   else{const qs=s.sk.map(sk=>{const w=SKW[i.spec.sk[sk.m]];return (inWin(sk.a,w,14)+inWin(sk.b,w,14))/2});const q=qs.reduce((a,b)=>a+b,0)/qs.length;sc(i,'tmp',q,s.sk.some(sk=>Math.max(sk.a,sk.b)>90)?'Burnt skewers.':s.sk.some(sk=>sk.b<10)?'Some skewers were never flipped.':'Skewers not cooked how they asked.');if(s.sk.some(sk=>Math.max(sk.a,sk.b)>90))i.burnt=true;i.b.sk=Object.fromEntries(s.sk.map(sk=>[sk.m,(sk.a+sk.b)/2]))}
   i.hot=now();advance(i);sfx('ok');critic(i,i.burnt?'Burnt. I\'ll be mentioning that.':'Nice colour.');render()});
  liveCtl=()=>{GR.slots.forEach((s,k)=>{if(!s)return;if(s.kind==='wrap'){const m=$('ctl').querySelector(`[data-g="${k}"]`);if(m)m.style.width=clamp(s.p,0,100)+'%'}else s.sk.forEach((sk,j)=>{const m=$('ctl').querySelector(`[data-sk="${k}-${j}"]`);if(m)m.style.width=clamp(sk[sk.side],0,100)+'%'})})}}
};
