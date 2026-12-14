/* ================= PIZZA STATION ================= */
const PZ={x:180,y:126,R:{10:64,12:78,14:92},crust:9,G:30,S:210};
let pzCur=null,pzTop='pepperoni',cutL=null,shelf='middle';
function pzItem(){const its=itemsAt('pizza');if(pzCur&&its.includes(pzCur))return pzCur;pzCur=its.find(i=>!(OVEN.pz&&OVEN.pz.it===i))||its[0]||null;return pzCur}
function grid(){return Array.from({length:PZ.G*PZ.G},()=>0)}
function cellXY(k){const cs=PZ.S/PZ.G;return [PZ.x-PZ.S/2+(k%PZ.G+.5)*cs,PZ.y-PZ.S/2+(Math.floor(k/PZ.G)+.5)*cs]}
function paint(g,x,y,br,amt){const cs=PZ.S/PZ.G;for(let k=0;k<g.length;k++){const [cx2,cy2]=cellXY(k);if(Math.hypot(cx2-x,cy2-y)<br)g[k]=Math.min(3,g[k]+amt)}}
function covStats(i,g,inner0,inner1){const r=i.b.r||30;let tot=0,cov=0,dsum=0,spill=0,ps=0;for(let k=0;k<g.length;k++){const [x,y]=cellXY(k);const d=Math.hypot(x-PZ.x,y-PZ.y);if(g[k]>0&&d>r-3){spill++}if(g[k]>0)ps++;const f=d/(r-PZ.crust);if(f>=inner0&&f<=inner1){tot++;if(g[k]>=.5)cov++;dsum+=g[k]}}return {cov:tot?cov/tot:0,den:tot?dsum/tot:0,spill:ps?spill/ps:0}}
ST.pizza={
 draw(c,t){c.fillStyle='#e8d6bc';c.fillRect(0,0,LW,LH);c.fillStyle='#b07a4e';c.beginPath();c.arc(PZ.x,PZ.y,112,0,7);c.fill();c.fillStyle='#8a5a34';c.fillRect(PZ.x-14,232,28,18);
  // oven glimpse
  const ov=OVEN.pz;c.fillStyle='#5a3a2a';rr(c,6,6,70,54,10);c.fill();c.fillStyle=ov?`rgba(255,${120+Math.sin(t*8)*30},40,.9)`:'#2a1a12';rr(c,14,18,54,34,14);c.fill();c.fillStyle='#fff';c.font='900 9px Nunito';c.textAlign='center';c.fillText(ov?'BAKING':'OVEN',41,14);
  const i=pzItem();if(!i){c.textAlign='left';return}const b=i.b;
  if(b.ph==='bake'||b.ph==='cut'||b.ph==='size'&&!b.r){if(b.ph==='size'){c.fillStyle='#f2e6cc';c.beginPath();c.arc(PZ.x,PZ.y,28,0,7);c.fill()}}
  const r=b.r||0;if(!r&&b.ph!=='size'){c.textAlign='left';return}
  if(b.ph==='stretch'&&showNums()){c.setLineDash([5,5]);c.strokeStyle='rgba(43,34,48,.45)';c.lineWidth=2;c.beginPath();c.arc(PZ.x,PZ.y,PZ.R[b.size],0,7);c.stroke();c.setLineDash([])}
  if(r){const bk=b.bake||{base:0,cheese:0};c.fillStyle=cookCol(bk.base*.9,'#f2e2c0');c.beginPath();c.arc(PZ.x,PZ.y,r,0,7);c.fill();c.fillStyle=cookCol(bk.base*.7,'#f6ead0');c.beginPath();c.arc(PZ.x,PZ.y,r-PZ.crust,0,7);c.fill();
   const cs=PZ.S/PZ.G;c.save();c.beginPath();c.arc(PZ.x,PZ.y,r+2,0,7);c.clip();
   (b.sauce||[]).forEach((v,k)=>{if(v<=0)return;const [x,y]=cellXY(k);c.fillStyle=`rgba(${190-v*10},40,30,${Math.min(.95,.35+v*.25)})`;c.beginPath();c.arc(x,y,cs*.78,0,7);c.fill()});
   (b.cheese||[]).forEach((v,k)=>{if(v<=0)return;const [x,y]=cellXY(k);c.fillStyle=bk.cheese>86?`rgba(70,40,20,${Math.min(.9,.3+v*.25)})`:bk.cheese>60?`rgba(230,170,70,${Math.min(.95,.3+v*.25)})`:`rgba(250,236,170,${Math.min(.95,.3+v*.25)})`;c.beginPath();c.arc(x,y,cs*.62,0,7);c.fill()});
   c.restore();
   (b.tops||[]).forEach(p=>drawTop(c,p.k,p.x,p.y,bk.cheese));
   if(b.tear){c.fillStyle='#b07a4e';c.beginPath();c.ellipse(PZ.x+r*.35,PZ.y-r*.2,10,6,.5,0,7);c.fill()}
   (b.cuts||[]).forEach(a=>{c.strokeStyle='rgba(60,30,10,.7)';c.lineWidth=2;c.beginPath();c.moveTo(PZ.x-Math.cos(a)*r,PZ.y-Math.sin(a)*r);c.lineTo(PZ.x+Math.cos(a)*r,PZ.y+Math.sin(a)*r);c.stroke()});
   if(cutL){c.strokeStyle='#fff';c.lineWidth=2;c.setLineDash([4,3]);c.beginPath();c.moveTo(cutL[0],cutL[1]);c.lineTo(cutL[2],cutL[3]);c.stroke();c.setLineDash([])}
   if(b.ph==='tops'&&showNums()){c.strokeStyle='rgba(43,34,48,.25)';c.setLineDash([3,4]);c.beginPath();c.moveTo(PZ.x,PZ.y-r);c.lineTo(PZ.x,PZ.y+r);c.stroke();c.setLineDash([]);c.fillStyle='rgba(43,34,48,.55)';c.font='900 10px Nunito';c.fillText('LEFT',PZ.x-r-22,PZ.y);c.fillText('RIGHT',PZ.x+r+24,PZ.y)}}
  c.textAlign='left'},
 down(x,y){const i=pzItem();if(!i)return;const b=i.b;this.p0=[x,y];this.d0=Math.hypot(x-PZ.x,y-PZ.y);
  if(b.ph==='sauce'||b.ph==='cheese')this.move(x,y);
  if(b.ph==='cut')cutL=[x,y,x,y]},
 move(x,y){const i=pzItem();if(!i)return;const b=i.b;
  if(b.ph==='stretch'){const d=Math.hypot(x-PZ.x,y-PZ.y);if(d>this.d0)b.r=Math.min(112,(b.r||30)+(d-this.d0)*.35);this.d0=d;if(b.r>PZ.R[b.size]*1.12&&!b.tear){b.tear=true;sfx('bad');hint('You tore a hole in it.','Too far.')}}
  if(b.ph==='sauce'){if(b.noS!==false){}paint(b.sauce,x,y,14,.22)}
  if(b.ph==='cheese'){paint(b.cheese,x,y,12,.2);if(Math.random()<.2)useInv('cheese',.05)}
  if(b.ph==='cut'&&cutL){cutL[2]=x;cutL[3]=y}},
 up(x,y){const i=pzItem();if(!i)return;const b=i.b;
  if(b.ph==='tops'){const [x0,y0]=this.p0;if(Math.hypot(x-x0,y-y0)>10)return;const r=b.r-PZ.crust;if(Math.hypot(x-PZ.x,y-PZ.y)>r){return}const j=b.tops.findIndex(p=>p.k===pzTop&&Math.hypot(p.x-x,p.y-y)<9);if(j>=0){b.tops.splice(j,1);waste();render();return}if(!useInv('toppings'))return;b.tops.push({k:pzTop,x,y});sfx('click');render()}
  if(b.ph==='cut'&&cutL){const [x1,y1,x2,y2]=cutL;cutL=null;const len=Math.hypot(x2-x1,y2-y1);if(len<b.r)return;const dist=Math.abs((y2-y1)*PZ.x-(x2-x1)*PZ.y+x2*y1-y2*x1)/len;if(dist>14){b.offcut=(b.offcut||0)+1;hint('That cut missed the centre.','Slices will be uneven.');sfx('bad')}let a=Math.atan2(y2-y1,x2-x1);a=((a%Math.PI)+Math.PI)%Math.PI;b.cuts.push(a);sfx('click');render()}},
 ctl(){const i=pzItem();liveCtl=null;if(!i&&!OVEN.pz){noItem('pizza');return}
  const o=actT();const ovHTML=OVEN.pz?ovenBox():'';
  if(!i||OVEN.pz&&OVEN.pz.it===i){hint('Pizza in the oven.','Take it out at the right moment.');$('ctl').innerHTML=tkBtn()+ovHTML+otherTickets('pizza');bindTk();bindOven();bindOther('pizza');return}
  const s=i.spec,b=i.b;b.ph=b.ph||'size';const pick=itemPicker('pizza',i);
  const bind=()=>{bindTk();bindOven();$('ctl').querySelectorAll('[data-it]').forEach(x=>x.onclick=()=>{pzCur=o.items.find(q=>q.id===+x.dataset.it);render()})};
  const nxt=(lbl,id='pNx')=>`<div class="row"><button class="btn gr" id="${id}">${lbl}</button></div>`;
  if(b.ph==='size'){hint(`#${o.id}: ${s.name}`,'Pick a dough ball for the size they asked for.');$('ctl').innerHTML=tkBtn()+pick+`<div class="opts">${[10,12,14].map(z=>`<button data-z="${z}">${z}-inch dough</button>`).join('')}</div>`+ovHTML;bind();
   $('ctl').querySelectorAll('[data-z]').forEach(x=>x.onclick=()=>{if(!useInv('dough'))return;b.size=+x.dataset.z;b.r=30;b.sauce=grid();b.cheese=grid();b.tops=[];b.cuts=[];sc(i,'acc',b.size===s.size?1:.3,b.size===s.size?'':`Wrong size: ${b.size}" instead of ${s.size}".`);b.ph='stretch';render()});return}
  if(b.ph==='stretch'){hint('Stretch the dough.','Drag outwards from the middle. Too far and it tears.');$('ctl').innerHTML=tkBtn()+nxt('Next: sauce →')+ovHTML;bind();
   $('pNx').onclick=()=>{const tg=PZ.R[b.size];const q=b.tear?.2:near(b.r,tg,tol(5));sc(i,'pre',q,b.tear?'The base had a hole in it.':b.r<tg?'The base was too small and thick.':q<1?'The base was stretched too thin.':'');b.ph='sauce';render()};return}
  if(b.ph==='sauce'){hint('Spread the tomato sauce.','Paint it on with your finger. Keep it off the crust.');$('ctl').innerHTML=tkBtn()+`<div class="row"><button class="btn lt" id="pClr">Scrape it off</button><button class="btn gr" id="pNx">Next: cheese →</button></div>`+ovHTML;bind();
   $('pClr').onclick=()=>{b.sauce=grid();waste();render()};
   $('pNx').onclick=()=>{const st=covStats(i,b.sauce,0,1);if(s.sauce==='none'){sc(i,'acc',st.cov>.05?.2:1,st.cov>.05?'They asked for no tomato sauce.':'')}else{sc(i,'pre',clamp((st.cov-.5)/.35,0,1)*(st.spill>.12?.7:1),st.cov<.85?`Sauce only covered ${Math.round(st.cov*100)}%.`:st.spill>.12?'Sauce all over the crust.':'')}useInv('sauce',30);b.ph='cheese';render()};return}
  if(b.ph==='cheese'){hint('Add the cheese.',s.cheese==='edges'?'Extra around the edges: go over the outer ring twice.':s.cheese==='extra'?'Extra cheese: go over everything twice.':'Spread it evenly.');$('ctl').innerHTML=tkBtn()+nxt('Next: toppings →')+ovHTML;bind();
   $('pNx').onclick=()=>{const all=covStats(i,b.cheese,0,1),ring=covStats(i,b.cheese,.66,1),mid=covStats(i,b.cheese,0,.6);let q=clamp((all.cov-.5)/.35,0,1),n='';if(s.cheese==='edges'){q=Math.min(q,clamp(ring.den/1.5,0,1));if(ring.den<1.5)n='Not enough extra cheese around the edges.'}else if(s.cheese==='extra'){q=Math.min(q,clamp(all.den/1.5,0,1));if(all.den<1.5)n='That isn\'t extra cheese.'}else if(all.den>1.6){q=Math.min(q,.7);n='Way too much cheese.'}if(all.cov<.85)n=`Cheese only covered ${Math.round(all.cov*100)}%.`;sc(i,'por',q,n);b.ph='tops';pzTop=Object.keys(s.tops)[0]||'pepperoni';render()};return}
  if(b.ph==='tops'){const cnt={};b.tops.forEach(p=>cnt[p.k]=(cnt[p.k]||0)+1);hint('Place the toppings.','Pick a topping, then tap the pizza. Tap a piece again to remove it.');
   $('ctl').innerHTML=tkBtn()+`<div class="opts">${Object.keys(PTOP).map(k=>`<button data-t="${k}" aria-pressed="${pzTop===k}">${PTOP[k]}<small>${cnt[k]||0} on</small></button>`).join('')}</div>`+nxt('Into the oven →','pNx')+ovHTML;bind();
   $('ctl').querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{pzTop=x.dataset.t;render()});
   $('pNx').onclick=()=>{if(OVEN.pz){hint('The oven is busy.','Take the other pizza out first.');return}scoreTops(i);b.ph='bake';render()};return}
  if(b.ph==='bake'){hint('Choose the shelf, then bake.',s.base==='crispy'?'Crispy base without burning the cheese… think about where the heat comes from.':'Golden base, melted cheese.');
   $('ctl').innerHTML=tkBtn()+`<div class="opts">${['top','middle','bottom'].map(k=>`<button data-sh="${k}" aria-pressed="${shelf===k}">${cap(k)} shelf<small>${{top:'cheese browns faster',middle:'even',bottom:'base crisps faster'}[k]}</small></button>`).join('')}</div><div class="row"><button class="btn gd" id="pIn" ${OVEN.pz?'disabled':''}>${OVEN.pz?'Oven busy':'Put it in'}</button></div>`+ovHTML;bind();
   $('ctl').querySelectorAll('[data-sh]').forEach(x=>x.onclick=()=>{shelf=x.dataset.sh;render()});
   $('pIn').onclick=()=>{if(OVEN.pz)return;const f=has('stone')?1.15:1;const m={top:[.8,1.3],middle:[1,1],bottom:[1.35,.75]}[shelf];OVEN.pz={it:i,base:0,cheese:0,rb:2.9*m[0]*f*R(.92,1.08),rc:2.9*m[1]*f*R(.92,1.08)};b.bake=OVEN.pz;i.busy=true;sfx('pop');render()};return}
  if(b.ph==='cut'){hint(`Cut it into ${showNums()||cosy()?s.slices+' ':''}even slices.`,'Swipe straight across, through the middle.');$('ctl').innerHTML=tkBtn()+`<div class="row"><button class="btn lt" id="pUn">Undo cut</button><button class="btn gr" id="pNx">Done cutting →</button></div>`+ovHTML;bind();
   $('pUn').onclick=()=>{b.cuts.pop();render()};$('pNx').onclick=()=>{const n=b.cuts.length*2;const a=[...b.cuts].sort((x,y)=>x-y);let err=0;if(a.length>1){const ideal=Math.PI/a.length;for(let k=0;k<a.length;k++){const g=(k<a.length-1?a[k+1]:a[0]+Math.PI)-a[k];err=Math.max(err,Math.abs(g-ideal)/ideal)}}
    sc(i,'acc',n===s.slices?1:.4,n===s.slices?'':`${n} slices instead of ${s.slices}.`);sc(i,'pre',clamp(1-err*1.4-(b.offcut||0)*.2,0,1),err>.25||(b.offcut||0)?'The slices were uneven.':'');b.ph='done';pzCur=null;advance(i);go('pack')};return}}
};
function drawTop(c,k,x,y,ch){c.save();c.translate(x,y);if(k==='pepperoni'){c.fillStyle=ch>80?'#6a1a10':'#b8302a';c.beginPath();c.arc(0,0,6,0,7);c.fill();c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.arc(-2,-2,1.5,0,7);c.fill()}else if(k==='olive'){c.fillStyle='#222';c.beginPath();c.arc(0,0,4,0,7);c.fill();c.fillStyle='#e8d6bc';c.beginPath();c.arc(0,0,1.6,0,7);c.fill()}else if(k==='mushroom'){c.fillStyle='#e8dcc8';c.beginPath();c.arc(0,-1,5,Math.PI,0);c.fill();c.fillRect(-1.5,-1,3,5)}else if(k==='onion'){c.strokeStyle='#a85aa8';c.lineWidth=1.6;c.beginPath();c.arc(0,0,5,.3,4);c.stroke()}else if(k==='pepper'){c.strokeStyle='#3a9a3a';c.lineWidth=2.4;c.beginPath();c.arc(0,0,5,0,5);c.stroke()}else if(k==='chilli'){c.fillStyle='#4aa83a';c.beginPath();c.arc(0,0,4,0,7);c.fill();c.fillStyle='#e8f0c0';c.beginPath();c.arc(0,0,1.5,0,7);c.fill()}else if(k==='sweetcorn'){c.fillStyle='#f2d040';c.fillRect(-2,-2,4,4)}else{c.fillStyle=k==='chicken'?'#c8842a':'#6a3a1a';c.fillRect(-5,-3,10,6)}c.restore()}
function scoreTops(i){const s=i.spec,b=i.b;const cnt={};b.tops.forEach(p=>cnt[p.k]=(cnt[p.k]||0)+1);let acc=1,por=[],pre=[],notes=[];const tl=cosy()?2:D()>.5?1:2;
 Object.keys(cnt).forEach(k=>{if(!s.tops[k]){acc=Math.min(acc,.35);notes.push(`${PTOP[k]} wasn't on the order`)}});
 Object.entries(s.tops).forEach(([k,t])=>{const ps=b.tops.filter(p=>p.k===k);por.push(near(ps.length,t.n,tl));if(Math.abs(ps.length-t.n)>tl)notes.push(`${PTOP[k]}: ${ps.length}, wanted ${t.n}`);
  if(t.half!=='all'){const wrong=ps.filter(p=>t.half==='left'?p.x>PZ.x:p.x<PZ.x).length;if(wrong){acc=Math.min(acc,.4);notes.push(`${PTOP[k]} went on the wrong half`)}const up=ps.filter(p=>p.y<PZ.y).length;pre.push(ps.length?1-Math.abs(up-ps.length/2)/ps.length:1)}
  else if(ps.length>=4){const q=[0,0,0,0];ps.forEach(p=>q[(p.x>PZ.x?1:0)+(p.y>PZ.y?2:0)]++);const mn=Math.min(...q),ex=ps.length/4;pre.push(clamp(mn/(ex*.5),0,1));if(mn<ex*.5)notes.push(`${PTOP[k]} bunched up on one side`)}});
 sc(i,'acc',acc,notes.filter(n=>/wasn't|wrong half/.test(n)).join('; '));if(por.length)sc(i,'por',por.reduce((a,b)=>a+b,0)/por.length,notes.filter(n=>/wanted/.test(n)).join('; '));if(pre.length)sc(i,'pre',pre.reduce((a,b)=>a+b,0)/pre.length,notes.filter(n=>/bunched/.test(n)).join('; '))}
window.ovenTick=dt=>{const p=OVEN.pz;if(!p)return;p.base+=p.rb*dt;p.cheese+=p.rc*dt;if((p.base>90||p.cheese>90)&&!p.smoked){p.smoked=true;if(CUR!=='pizza')toast('Something smells burnt in the pizza oven!','Kitchen')}};
function ovenBox(){const p=OVEN.pz;if(!p)return '';const s=p.it.spec;const o=SH.tk.find(q=>q.items.includes(p.it));const bw=s.base==='crispy'?[70,86]:[48,72],cw=[45,82];const w=has('stone')?4:0;const band=(a)=>showNums()?`<div class="band" style="left:${a[0]-w}%;width:${a[1]-a[0]+2*w}%"></div>`:'';
 return `<div class="box"><div class="lab"><span>Oven · #${o?o.id:'?'} ${esc(s.name)}</span></div><div class="lab"><span>Base</span></div><div class="meter">${band(bw)}<div class="mf" id="ovB2" style="width:${clamp(p.base,0,100)}%"></div></div><div class="lab"><span>Cheese</span></div><div class="meter">${band(cw)}<div class="mf" id="ovC2" style="width:${clamp(p.cheese,0,100)}%"></div></div><div class="row"><button class="btn gr" id="ovOut">Take it out</button></div></div>`}
function bindOven(){if(!$('ovOut'))return;liveCtl=()=>{const p=OVEN.pz;if(!p)return;if($('ovB2'))$('ovB2').style.width=clamp(p.base,0,100)+'%';if($('ovC2'))$('ovC2').style.width=clamp(p.cheese,0,100)+'%'};
 $('ovOut').onclick=()=>{const p=OVEN.pz;if(!p)return;const i=p.it,s=i.spec;OVEN.pz=null;i.busy=false;const w=has('stone')?4:0;const bw=s.base==='crispy'?[70-w,86+w]:[48-w,72+w],cw=[45-w,82+w];const qb=inWin(p.base,bw,12),qc=inWin(p.cheese,cw,12);
  sc(i,'tmp',(qb+qc)/2,p.cheese>88?'The cheese was burnt.':p.base>90?'The base was burnt.':p.base<bw[0]?(s.base==='crispy'?'The base wasn\'t crispy.':'The base was undercooked.'):p.cheese<cw[0]?'The cheese hadn\'t melted.':qb<1?'The base was overdone.':'');
  if(p.cheese>88||p.base>92){i.burnt=true;critic(i,'Burnt. I\'m writing that down.')}i.hot=now();i.b.ph='cut';pzCur=i;sfx('ok');render()}}
