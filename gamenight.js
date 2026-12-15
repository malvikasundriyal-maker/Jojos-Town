/* ================= Game Night: pass-the-phone games ================= */
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ME=(window.JP&&JP.name())||'Joseph';
const main=$('main');
/* ---------- coins + records ---------- */
function town(){try{return JSON.parse(localStorage.getItem('jojoTown')||'{}')}catch(e){return {}}}
function coins(n){const t=town();t.coins=Math.max(0,Math.round((typeof t.coins==='number'?t.coins:20)+n));try{localStorage.setItem('jojoTown',JSON.stringify(t))}catch(e){}$('coinN').textContent=t.coins}
$('coinN').textContent=(t=>typeof t.coins==='number'?t.coins:20)(town());
let REC;try{REC=JSON.parse(localStorage.getItem('jojoGameNight')||'null')}catch(e){}
REC=Object.assign({ludo:{},quiz:{},wml:{},last:[]},REC||{});
const saveRec=()=>{try{localStorage.setItem('jojoGameNight',JSON.stringify(REC))}catch(e){}};
function speak(t){try{if(window.VOX)VOX.say(t,'Malvika')}catch(e){}}
function readAll(){try{return window.VOX&&VOX.readAll()}catch(e){return false}}
function sfx(f1,f2,d=.15,v=.1){try{const A=window.__ac||(window.__ac=new (window.AudioContext||window.webkitAudioContext)());const n=A.currentTime,o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(f1,n);o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(A.destination);o.start(n);o.stop(n+d+.02)}catch(e){}}
$('back').onclick=()=>{if(cur){if(cur.stop)cur.stop();cur=null;return hub()}try{speechSynthesis.cancel()}catch(e){}location.href='index.html#back'};
let cur=null;

/* ---------- people picker ---------- */
function people(){const set=[];const add=n=>{n=String(n||'').trim();if(n&&!set.some(x=>x.toLowerCase()===n.toLowerCase()))set.push(n)};
 add(ME);try{JP.players().forEach(p=>add(p.name))}catch(e){}try{JP.FAMILY.forEach(f=>add(f.full))}catch(e){}add('Joseph');add('Malvika');(REC.extra||[]).forEach(add);return set}
function picker(sel,min,max,onCh){const box=document.createElement('div');
 const draw=(msg='')=>{const all=people();box.innerHTML=`<div class="chips">${all.map(n=>`<button class="pc" data-n="${esc(n)}" aria-pressed="${sel.includes(n)}">${esc(n)}${n===ME?' <small>(you)</small>':''}</button>`).join('')}</div>
  <div class="addRow"><input id="pAdd" maxlength="20" placeholder="Someone else? Type a name"><button class="btn lt" id="pAddB">Add</button></div><div class="msg" role="status">${esc(msg||`${sel.length} picked · ${min===max?min:min+' to '+max} players`)}</div>`;
  box.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=b.dataset.n;const i=sel.indexOf(n);if(i>=0)sel.splice(i,1);else{if(sel.length>=max)return draw(`That’s the most for this game (${max}). Untick someone first.`);sel.push(n)}draw();onCh&&onCh()});
  const go=()=>{const v=box.querySelector('#pAdd').value.trim().slice(0,20);if(!v)return;REC.extra=[...new Set([...(REC.extra||[]),v])];saveRec();if(!sel.includes(v)&&sel.length<max)sel.push(v);draw();onCh&&onCh()};
  box.querySelector('#pAddB').onclick=go;box.querySelector('#pAdd').onkeydown=e=>{if(e.key==='Enter')go()}};
 draw();return box}

/* ---------- hub ---------- */
const GAMES={
 ludo:{i:'🎲',bg:'#fde2dc',n:'Ludo',s:'2 to 4 players · race your pieces home'},
 quiz:{i:'🧠',bg:'#e2ecfd',n:'Quiz Night',s:'1 to 6 players · 10 categories · gets harder'},
 wml:{i:'👀',bg:'#e9f6df',n:'Who’s Most Likely To…',s:'3 to 8 players · family edition'}};
function hub(){cur=null;$('ttl').innerHTML='Game Night<small>Pass the phone. Everyone plays.</small>';window.scrollTo(0,0);
 const top=(o,f)=>Object.entries(o).sort((a,b)=>f(b[1])-f(a[1])).slice(0,5);
 const lw=top(REC.ludo,v=>v),qb=top(REC.quiz,v=>v.best||0),wm=top(REC.wml,v=>v);
 main.innerHTML=`<div class="hero"><b>GAME NIGHT</b><span>One phone, everyone together. Hand it round and play.</span></div>
  ${Object.entries(GAMES).map(([k,g])=>`<button class="gcard" data-g="${k}"><i style="background:${g.bg}">${g.i}</i><div><b>${g.n}</b><small>${g.s}</small></div><span>›</span></button>`).join('')}
  <div class="card"><h2>🏆 Game Night records</h2>
   <h3>Ludo wins</h3><div class="rec">${lw.length?lw.map(([n,v])=>`<div><span>${esc(n)}</span><b>${v} ${v===1?'win':'wins'}</b></div>`).join(''):'<p>No winners yet.</p>'}</div>
   <h3>Quiz Night best scores</h3><div class="rec">${qb.length?qb.map(([n,v])=>`<div><span>${esc(n)}</span><b>${v.best} pts</b></div>`).join(''):'<p>No quizzes yet.</p>'}</div>
   <h3>Most “most likely” titles</h3><div class="rec">${wm.length?wm.map(([n,v])=>`<div><span>${esc(n)}</span><b>${v} ${v===1?'title':'titles'}</b></div>`).join(''):'<p>Nobody’s been named yet.</p>'}</div></div>`;
 main.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>rules(b.dataset.g))}

/* ---------- rules cards ---------- */
const RULES={
 ludo:{about:'Everyone races their pieces once round the board and into their home. First to get all their pieces home wins. One phone: pass it to whoever’s turn it is.',
  steps:[['🎲','Roll','Tap the dice when it’s your turn. The name and colour of whose go it is show under the board.'],
   ['🚪','Get out of your base','You need a <b>6</b> to move a piece out of your corner onto its start square.'],
   ['👆','Move','Tap the piece you want to move. Pieces that can move have a glowing ring. If only one piece can move, it moves by itself.'],
   ['💥','Knock people home','Land exactly on someone else’s piece and it goes back to their base. Squares with a ★ and the coloured start squares are safe: nobody can be knocked off them.'],
   ['🔁','Extra goes','Rolling a 6 or knocking someone home gives you another roll. Three 6s in a row and you lose your turn.'],
   ['🏠','Finish','Go all the way round, then up your own coloured lane to the middle. You need the exact number to land in the middle.']],
  points:'The winner gets a Ludo win on the records. If you win as the player who’s logged in, you also get 10 coins.'},
 quiz:{about:'A pub quiz on one phone. Everyone answers their own questions in turn, and the questions get harder as the quiz goes on. Playing alone? Get them right and the quiz makes itself harder. Get one wrong and it eases off.',
  steps:[['🗂️','Pick a category','British general knowledge, football, geography, history, science, politics, food and drinks, the Beatles, current affairs, or Mixed madness for everything.'],
   ['📱','Pass the phone','The screen says whose question it is. Hand the phone over and they tap “I’m ready”.'],
   ['⏱️','Answer in 20 seconds','Tap one of the four answers before the bar runs out. Tap 🔊 to hear the question read out.'],
   ['📈','Harder as you go','Easy questions are worth 1 point, medium 2 and hard 3. The highest score at the end wins.']],
  points:'Your best score goes on the records. The logged-in player gets 1 coin for every point they score.'},
 wml:{about:'The family edition. A question comes up, like “Who’s most likely to fall asleep during a film?”, and everyone secretly votes for someone in the room. Then the results are revealed.',
  steps:[['👥','Pick who’s playing','Three to eight people.'],
   ['🤫','Vote in secret','Pass the phone round. Each person taps “I’m ready”, votes for someone (yourself included), and hands it on. Nobody sees anyone else’s vote.'],
   ['📊','The big reveal','When everyone has voted, the results appear. Whoever gets the most votes wins that title.'],
   ['🏅','Titles','At the end you see everyone’s titles. They go on the records.']],
  points:'The logged-in player gets 3 coins for playing a full game.'}};
function rules(g){const r=RULES[g],G=GAMES[g];window.scrollTo(0,0);$('ttl').innerHTML=`${G.n}<small>Game Night</small>`;
 main.innerHTML=`<div class="card"><h2>${G.i} ${G.n}</h2><p style="font-weight:700;color:#4a3a5a">${r.about}</p><h3>How to play</h3><ol class="steps">${r.steps.map(s=>`<li><i>${s[0]}</i><div><b>${s[1]}</b>${s[2]}</div></li>`).join('')}</ol>
  <h3>Points</h3><p>${r.points}</p><div class="row"><button class="btn lt" id="rRead">🔊 Read me the rules</button><button class="btn lt" id="rBack">Back</button><button class="btn gr" id="rGo">Set up the game</button></div></div>`;
 const txt=`${G.n}. ${r.about} `+r.steps.map((s,i)=>`Step ${i+1}. ${s[1]}. ${s[2].replace(/<[^>]+>/g,'')}`).join(' ');
 $('rRead').onclick=()=>speak(txt);$('rBack').onclick=hub;$('rGo').onclick=()=>{try{speechSynthesis.cancel()}catch(e){}({ludo:ludoSetup,quiz:quizSetup,wml:wmlSetup})[g]()};
 cur={stop(){}};if(readAll())setTimeout(()=>speak(txt),300)}

/* ================= LUDO ================= */
const LC=[{n:'Red',c:'#d9473a',l:'#f7cdc6'},{n:'Green',c:'#2f9a5a',l:'#c6ead3'},{n:'Yellow',c:'#e2a92a',l:'#f8e6ad'},{n:'Blue',c:'#2a5fc0',l:'#c6d6f4'}];
const PATH=(()=>{const p=[];for(let x=1;x<=5;x++)p.push([x,6]);for(let y=5;y>=0;y--)p.push([6,y]);p.push([7,0]);p.push([8,0]);for(let y=1;y<=5;y++)p.push([8,y]);for(let x=9;x<=14;x++)p.push([x,6]);p.push([14,7]);p.push([14,8]);for(let x=13;x>=9;x--)p.push([x,8]);for(let y=9;y<=14;y++)p.push([8,y]);p.push([7,14]);p.push([6,14]);for(let y=13;y>=9;y--)p.push([6,y]);for(let x=5;x>=0;x--)p.push([x,8]);p.push([0,7]);p.push([0,6]);return p})();
const START=[0,13,26,39],SAFE=new Set([0,8,13,21,26,34,39,47]);
const HOME=[[1,2,3,4,5].map(x=>[x,7]),[1,2,3,4,5].map(y=>[7,y]),[13,12,11,10,9].map(x=>[x,7]),[13,12,11,10,9].map(y=>[7,y])];
const BASE=[[1,1],[10,1],[10,10],[1,10]];
let ludoSel=null,ludoBots=true,ludoToks=4;
function ludoSetup(){ludoSel=ludoSel||[ME];window.scrollTo(0,0);
 main.innerHTML=`<div class="card"><h2>🎲 Ludo: who’s playing?</h2><p>Pick 1 to 4 people. Everyone shares this phone.</p><div id="pk"></div>
  <h3>Empty seats</h3><div class="seg"><button data-b="1" aria-pressed="${ludoBots}">Fill with computer players</button><button data-b="0" aria-pressed="${!ludoBots}">Leave empty</button></div>
  <h3>Pieces each</h3><div class="seg"><button data-t="2" aria-pressed="${ludoToks===2}">2 (quick game)</button><button data-t="4" aria-pressed="${ludoToks===4}">4 (classic)</button></div>
  <div class="msg" id="lm"></div><div class="row"><button class="btn lt" id="lb">Rules</button><button class="btn gr" id="lg">Start Ludo</button></div></div>`;
 $('pk').appendChild(picker(ludoSel,1,4));
 main.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{ludoBots=b.dataset.b==='1';ludoSetup()});
 main.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{ludoToks=+b.dataset.t;ludoSetup()});
 $('lb').onclick=()=>rules('ludo');
 $('lg').onclick=()=>{const humans=ludoSel.length;const total=ludoBots?4:humans;if(total<2)return $('lm').textContent='Ludo needs at least 2 players. Pick someone else, or fill empty seats with computer players.';ludoPlay(total)}}
function ludoPlay(total){window.scrollTo(0,0);
 const colours=total===2?[0,2]:total===3?[0,1,2]:[0,1,2,3];const humans=shuffle(ludoSel);
 const bots=['Computer Ringo','Computer Paul','Computer George'];let bi=0;
 const seats=colours.map((col,i)=>({col,name:humans[i]||bots[bi++],bot:!humans[i],toks:Array(ludoToks).fill(-1)}));
 let turn=0,dice=0,phase='roll',sixes=0,movable=[],anim=null,winner=null,msg='',rolling=0;
 main.innerHTML=`<div id="lwrap"><canvas id="lcv" width="600" height="600" aria-label="Ludo board"></canvas></div>
  <div class="turn"><div class="who" id="lwho"></div><button id="dice" aria-label="Roll the dice"><canvas id="dcv" width="144" height="144"></canvas></button></div>
  <div class="row"><button class="btn lt" id="lq">Rules</button><button class="btn lt" id="lx">End game</button></div>`;
 const cv=$('lcv'),c=cv.getContext('2d'),dc=$('dcv').getContext('2d');let raf;
 const S=40;
 const abs=(s,rp)=>(START[s.col]+rp)%52;
 const cell=(s,rp,k)=>{if(rp<0){const b=BASE[s.col];return [b[0]+1+(k%2)*2,b[1]+1+Math.floor(k/2)*2]}if(rp<=50)return PATH[abs(s,rp)].map(v=>v+.5);if(rp<=55)return HOME[s.col][rp-51].map(v=>v+.5);return [7.5+[-.5,0,.5,0][s.col],7.5+[0,-.5,0,.5][s.col]]};
 const legal=(s,d)=>s.toks.map((rp,k)=>((rp<0&&d===6)||(rp>=0&&rp+d<=56))?k:-1).filter(k=>k>=0);
 function who(){const s=seats[turn],L=LC[s.col];$('lwho').innerHTML=winner?`<span style="color:${LC[winner.col].c}">🏆 ${esc(winner.name)} wins!</span><small>Tap End game to finish.</small>`:`<span style="color:${L.c}">● ${esc(s.name)}</span>’s turn (${L.n})<small>${esc(msg||(s.bot?'Thinking…':phase==='roll'?'Tap the dice to roll.':'Tap a piece with a glowing ring.'))}</small>`;$('dice').disabled=!!winner||phase!=='roll'||s.bot}
 function next(extra){movable=[];if(extra){phase='roll';msg='Extra roll!';who();botGo();return}sixes=0;turn=(turn+1)%seats.length;phase='roll';msg='';who();botGo()}
 function roll(){if(phase!=='roll'||winner)return;const s=seats[turn];phase='rolling';rolling=10;msg='';sfx(300,600,.08,.05);
  const tick=()=>{dice=1+Math.floor(Math.random()*6);rolling--;if(rolling>0)return setTimeout(tick,55);afterRoll()};tick()}
 function afterRoll(){const s=seats[turn];sfx(500,800,.1);if(dice===6)sixes++;else sixes=0;
  if(sixes===3){msg='Three 6s in a row! Turn over.';phase='wait';who();return setTimeout(()=>next(false),1100)}
  movable=legal(s,dice);if(!movable.length){msg=dice===6?'No piece can move.':'No moves. You need a 6 to get out.';phase='wait';who();return setTimeout(()=>next(false),1100)}
  phase='move';who();if(s.bot)return setTimeout(()=>move(botPick(s)),650);if(movable.length===1||new Set(movable.map(k=>s.toks[k])).size===1)setTimeout(()=>move(movable[0]),350)}
 function botPick(s){let best=movable[0],bs=-1e9;for(const k of movable){const rp=s.toks[k];const to=rp<0?0:rp+dice;let sc=to*.5;if(to===56)sc+=100;if(rp<0)sc+=60;
   if(to<=50){const a=abs(s,to);if(SAFE.has(a))sc+=15;for(const o of seats)if(o!==s)for(const r of o.toks)if(r>=0&&r<=50&&abs(o,r)===a&&!SAFE.has(a))sc+=80}
   if(rp>=0&&rp<=50&&!SAFE.has(abs(s,rp)))sc+=10;if(sc>bs){bs=sc;best=k}}return best}
 function move(k){if(phase!=='move'||!movable.includes(k))return;const s=seats[turn];phase='anim';movable=[];
  const from=s.toks[k],to=from<0?0:from+dice;let step=from<0?0:from+1;
  const hop=()=>{s.toks[k]=step;sfx(700,900,.04,.04);if(step<to){step++;return setTimeout(hop,110)}land(s,k)};
  if(from<0){s.toks[k]=0;sfx(400,900,.12);setTimeout(()=>land(s,k),150)}else setTimeout(hop,60)}
 function land(s,k){const rp=s.toks[k];let cap=false;
  if(rp<=50){const a=abs(s,rp);if(!SAFE.has(a))for(const o of seats)if(o!==s)o.toks.forEach((r,j)=>{if(r>=0&&r<=50&&abs(o,r)===a){o.toks[j]=-1;cap=true}})}
  if(cap){msg=`Knocked ${'someone'} back to base! Extra roll.`;sfx(200,80,.25,.15)}
  if(rp===56){sfx(600,1200,.3,.1);msg='Piece home!'}
  if(s.toks.every(r=>r===56)){winner=s;phase='done';who();return finish(s)}
  next((dice===6&&sixes<3)||cap)}
 function botGo(){const s=seats[turn];if(s.bot&&phase==='roll'&&!winner)setTimeout(roll,700)}
 function finish(s){if(!s.bot){REC.ludo[s.name]=(REC.ludo[s.name]||0)+1;saveRec()}if(s.name===ME){coins(10);window.NET&&NET.score('ludo',1)}sfx(500,1000,.4,.12);
  const line=s.bot?'The computer won. Embarrassing for all of you.':s.name===ME?`${s.name} wins! 10 coins. Try not to gloat. Actually, gloat.`:`${s.name} wins! Everyone else, rematch?`;
  setTimeout(()=>{main.insertAdjacentHTML('beforeend',`<div class="card" id="lres"><h2>🏆 ${esc(s.name)} wins Ludo!</h2><div class="say"><i>💬</i><span>${esc(line)}</span></div><div class="row"><button class="btn lt" id="lh">Game Night</button><button class="btn gr" id="la">Rematch</button></div></div>`);
   $('lh').onclick=()=>{stop();hub()};$('la').onclick=()=>{stop();ludoPlay(total)};$('lres').scrollIntoView({behavior:'smooth'});if(readAll())speak(`${s.name} wins Ludo! ${line}`)},500)}
 function draw(){c.clearRect(0,0,600,600);c.fillStyle='#fffaf0';c.fillRect(0,0,600,600);
  LC.forEach((L,i)=>{const [bx,by]=[[0,0],[9,0],[9,9],[0,9]][i];c.fillStyle=L.c;c.fillRect(bx*S,by*S,6*S,6*S);c.fillStyle='#fff';rr(c,(bx+1)*S-10,(by+1)*S-10,4*S+20,4*S+20,18);c.fill();
   for(let k=0;k<4;k++){c.fillStyle=L.l;c.beginPath();c.arc((BASE[i][0]+1+(k%2)*2)*S,(BASE[i][1]+1+Math.floor(k/2)*2)*S,15,0,7);c.fill()}});
  c.lineWidth=1.5;c.strokeStyle='#c9b9a0';
  PATH.forEach(([x,y],i)=>{const st=START.indexOf(i);c.fillStyle=st>=0?LC[st].c:'#fff';c.fillRect(x*S,y*S,S,S);c.strokeRect(x*S,y*S,S,S);if(SAFE.has(i)&&st<0){c.fillStyle='#c9b9a0';c.font='22px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('★',x*S+S/2,y*S+S/2+1)}});
  HOME.forEach((h,i)=>h.forEach(([x,y])=>{c.fillStyle=LC[i].c;c.fillRect(x*S,y*S,S,S);c.strokeRect(x*S,y*S,S,S)}));
  const C=[7.5*S,7.5*S];[[6,6,9,6],[9,6,9,9],[9,9,6,9],[6,9,6,6]].forEach((t,i)=>{c.fillStyle=LC[[1,2,3,0][i]].c;c.beginPath();c.moveTo(t[0]*S,t[1]*S);c.lineTo(t[2]*S,t[3]*S);c.lineTo(C[0],C[1]);c.closePath();c.fill()});
  /* tokens */
  const occ={};const t=performance.now()/1000;
  seats.forEach((s,si)=>s.toks.forEach((rp,k)=>{const p=cell(s,rp,k);const key=p.join(',');occ[key]=(occ[key]||0)+1;const n=occ[key]-1;const off=rp>=0&&rp<56?n*6:0;
   const x=p[0]*S+off,y=p[1]*S-off;const mv=si===turn&&phase==='move'&&movable.includes(k)&&!s.bot;
   if(mv){c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(x,y,19+Math.sin(t*6)*3,0,7);c.stroke();c.strokeStyle=LC[s.col].c;c.lineWidth=2;c.stroke()}
   c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(x+2,y+4,13,8,0,0,7);c.fill();c.fillStyle=LC[s.col].c;c.beginPath();c.arc(x,y,13,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.stroke();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(x-4,y-4,4,0,7);c.fill()}));
  /* dice */
  dc.clearRect(0,0,144,144);dc.fillStyle=phase==='roll'&&!seats[turn].bot&&!winner?LC[seats[turn].col].l:'#fff';rr(dc,8,8,128,128,26);dc.fill();
  const pips={1:[[2,2]],2:[[1,1],[3,3]],3:[[1,1],[2,2],[3,3]],4:[[1,1],[3,1],[1,3],[3,3]],5:[[1,1],[3,1],[2,2],[1,3],[3,3]],6:[[1,1],[3,1],[1,2],[3,2],[1,3],[3,3]]}[dice||6];
  dc.fillStyle=dice?'#2b2230':'#cbbfae';pips.forEach(([a,b])=>{dc.beginPath();dc.arc(a*36,b*36,11,0,7);dc.fill()});
  raf=requestAnimationFrame(draw)}
 function rr(c,x,y,w,h,r){c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)}
 cv.onclick=e=>{const s=seats[turn];if(phase!=='move'||s.bot)return;const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*600,y=(e.clientY-r.top)/r.height*600;
  let best=-1,bd=30;movable.forEach(k=>{const p=cell(s,s.toks[k],k);const d=Math.hypot(p[0]*S-x,p[1]*S-y);if(d<bd){bd=d;best=k}});if(best>=0)move(best)};
 $('dice').onclick=roll;$('lq').onclick=()=>{stop();rules('ludo')};$('lx').onclick=()=>{stop();hub()};
 function stop(){cancelAnimationFrame(raf);phase='done'}
 cur={stop};$('ttl').innerHTML=`Ludo<small>${seats.map(s=>esc(s.name)).join(' · ')}</small>`;
 who();draw();botGo()}

/* ================= QUIZ NIGHT ================= */
let qSel=null,qCat='mix',qEach=5;
function quizSetup(){qSel=qSel||[ME];window.scrollTo(0,0);
 main.innerHTML=`<div class="card"><h2>🧠 Quiz Night: who’s playing?</h2><p>Pick 1 to 6 people.</p><div id="pk"></div>
  <h3>Category</h3><div class="cats">${Object.entries(QCATS).map(([k,v])=>`<button data-c="${k}" aria-pressed="${qCat===k}">${v.i} ${v.n}</button>`).join('')}</div>
  <h3>Questions each</h3><div class="seg">${[3,5,8].map(n=>`<button data-q="${n}" aria-pressed="${qEach===n}">${n}</button>`).join('')}</div>
  <div class="msg" id="qm"></div><div class="row"><button class="btn lt" id="qb">Rules</button><button class="btn gr" id="qg">Start the quiz</button></div></div>`;
 $('pk').appendChild(picker(qSel,1,6));
 main.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{qCat=b.dataset.c;main.querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 main.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{qEach=+b.dataset.q;main.querySelectorAll('[data-q]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 $('qb').onclick=()=>rules('quiz');$('qg').onclick=()=>{if(!qSel.length)return $('qm').textContent='Pick at least one player.';quizPlay()}}
function quizPlay(){const P=[...qSel];const pool=QS.filter(q=>qCat==='mix'||q.c===qCat);const used=new Set();
 const per=Math.max(1,Math.min(qEach,Math.floor(pool.length/P.length)));const total=per*P.length;
 const sc=Object.fromEntries(P.map(n=>[n,0])),right=Object.fromEntries(P.map(n=>[n,0]));let i=0,solo=P.length===1,lvl=1,streak=0,timer=null;
 $('ttl').innerHTML=`Quiz Night<small>${QCATS[qCat].i} ${esc(QCATS[qCat].n)}</small>`;
 const diffFor=k=>solo?lvl:(k<total/3?1:k<total*2/3?2:3);
 const pick=d=>{let c=pool.filter(q=>!used.has(q)&&q.d===d);if(!c.length)c=pool.filter(q=>!used.has(q));const q=rnd(c);used.add(q);return q};
 function pass(){clearInterval(timer);if(i>=total)return end();const n=P[i%P.length];window.scrollTo(0,0);
  if(P.length===1)return ask();main.innerHTML=`<div class="card pass">Pass the phone to<b>${esc(n)}</b><p>Question ${Math.floor(i/P.length)+1} of ${per}</p><div class="row"><button class="btn gr" id="go">I’m ${esc(n)}, I’m ready</button></div></div>${board()}`;
  $('go').onclick=ask;if(readAll())speak(`Pass the phone to ${n}.`)}
 function board(){return `<div class="card"><h3 style="margin-top:0">Scores</h3><div class="score">${Object.entries(sc).sort((a,b)=>b[1]-a[1]).map(([n,v])=>`<div><span>${esc(n)}</span><span>${v}</span></div>`).join('')}</div></div>`}
 function ask(){const n=P[i%P.length];const d=diffFor(i);const q=pick(d);const opts=shuffle([q.a,...q.w]);const DC={1:['Easy','#2f8a5a'],2:['Medium','#e0a93a'],3:['Hard','#c8463a']}[q.d];
  main.innerHTML=`<div class="card"><div class="qhead"><span>${esc(n)} · Q${Math.floor(i/P.length)+1}/${per}</span><span class="badge" style="background:${DC[1]}">${DC[0]} · ${q.d} pt${q.d>1?'s':''}</span></div>
   <div class="q">${esc(q.q)}</div><div class="opts">${opts.map((o,k)=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>
   <div class="tbar"><i id="tb" style="width:100%"></i></div><div class="row"><button class="btn lt" id="qr">🔊 Read it out</button></div><div class="msg" id="qmsg"></div></div>`;
  const readQ=()=>speak(`${q.q} ${opts.map((o,k)=>`${'ABCD'[k]}: ${o}.`).join(' ')}`);$('qr').onclick=readQ;if(readAll())readQ();
  let left=20,done=false;const t0=Date.now();
  const answer=k=>{if(done)return;done=true;clearInterval(timer);const ok=k>=0&&opts[k]===q.a;
   main.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(opts[j]===q.a)b.classList.add('ok');else if(j===k)b.classList.add('no')});
   if(ok){sc[n]+=q.d;right[n]++;sfx(600,1000,.2);if(solo){streak++;if(streak>=2&&lvl<3){lvl++;streak=0}}}else{sfx(300,120,.3);if(solo){streak=0;if(lvl>1)lvl--}}
   const m=ok?rnd(['Correct!','Spot on!','Get in!']):k<0?`Time’s up! It was ${q.a}.`:`Not quite. It was ${q.a}.`;$('qmsg').textContent=m+(solo&&ok&&lvl>d?' Next one’s harder.':'');if(readAll())speak(m);
   i++;main.querySelector('.card').insertAdjacentHTML('beforeend',`<div class="row"><button class="btn gr" id="nx">${i>=total?'See the results':P.length>1?'Next player':'Next question'}</button></div>`);$('nx').onclick=pass};
  main.querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(+b.dataset.k));
  timer=setInterval(()=>{left=20-(Date.now()-t0)/1000;$('tb').style.width=Math.max(0,left/20*100)+'%';if(left<=0)answer(-1)},200)}
 function end(){clearInterval(timer);const ranked=Object.entries(sc).sort((a,b)=>b[1]-a[1]);const top=ranked[0][1];const winners=ranked.filter(r=>r[1]===top).map(r=>r[0]);
  P.forEach(n=>{const r=REC.quiz[n]||{best:0,played:0};r.played++;r.best=Math.max(r.best,sc[n]);REC.quiz[n]=r});saveRec();if(P.includes(ME)&&sc[ME])coins(sc[ME]);if(P.includes(ME)&&window.NET)NET.score('quiz',sc[ME]);
  const line=P.length===1?(right[ME===P[0]?ME:P[0]]>=per*.8?'Okay, genius. Who knew?':right[P[0]]>=per/2?'Respectable. I’ll allow it.':'Maybe stick to the penalties.'):`${winners.join(' and ')} ${winners.length>1?'are':'is'} the quiz champion${winners.length>1?'s':''}. Everyone else: shameful.`;
  window.scrollTo(0,0);main.innerHTML=`<div class="card"><h2>🏆 ${P.length===1?`${esc(P[0])}: ${top} points`:`${esc(winners.join(' & '))} win${winners.length>1?'':'s'}!`}</h2>
   <div class="score">${ranked.map(([n,v],k)=>`<div><span>${['🥇','🥈','🥉'][k]||'·'} ${esc(n)}</span><span>${v} pts · ${right[n]}/${per} right</span></div>`).join('')}</div>
   <div class="say"><i>💬</i><span>${esc(line)}</span></div>${P.includes(ME)&&sc[ME]?`<p>${esc(ME)} earned ${sc[ME]} coins.</p>`:''}
   <div class="row"><button class="btn lt" id="qh">Game Night</button><button class="btn lt" id="qs">Change category</button><button class="btn gr" id="qa">Play again</button></div></div>`;
  $('qh').onclick=hub;$('qs').onclick=quizSetup;$('qa').onclick=quizPlay;if(readAll())speak(main.querySelector('h2').textContent+'. '+line)}
 cur={stop(){clearInterval(timer)}};pass()}

/* ================= WHO'S MOST LIKELY TO ================= */
const WML=['fall asleep during a film','burn the toast','be late to their own birthday','cry at an advert','eat the last biscuit and deny it','get lost with sat-nav switched on','start singing at the dinner table','win an argument about football','forget where they parked','spend an hour choosing on Netflix','take 200 photos on holiday','talk to the dog like it’s a person','fall over on a perfectly flat floor','say “five more minutes” and mean an hour','order the same thing every time','laugh at their own joke before finishing it','lose their phone while holding it','become famous','survive a zombie apocalypse','win a gold medal at napping','turn up overdressed','start a dance-off at a family party','check the football score at a wedding','eat dessert before dinner','forget someone’s name mid-sentence','give the best hugs','plan the next family holiday','be first in the queue for the sales','send a voice note longer than five minutes','text “on my way” while still in bed','cheat at board games','fall asleep at a party','win a cooking contest','adopt five dogs','become Prime Minister','get the TV remote first','say “I told you so”','go to bed earliest on Christmas Eve'];
let wSel=null,wRounds=6;
function wmlSetup(){wSel=wSel||[ME];window.scrollTo(0,0);
 main.innerHTML=`<div class="card"><h2>👀 Who’s Most Likely To…</h2><p>Pick 3 to 8 people.</p><div id="pk"></div>
  <h3>Questions</h3><div class="seg">${[4,6,10].map(n=>`<button data-r="${n}" aria-pressed="${wRounds===n}">${n}</button>`).join('')}</div>
  <div class="msg" id="wm"></div><div class="row"><button class="btn lt" id="wb">Rules</button><button class="btn gr" id="wg">Start</button></div></div>`;
 $('pk').appendChild(picker(wSel,1,8));
 main.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{wRounds=+b.dataset.r;main.querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 $('wb').onclick=()=>rules('wml');$('wg').onclick=()=>{if(wSel.length<3)return $('wm').textContent='This one needs at least 3 people.';wmlPlay()}}
function wmlPlay(){const P=[...wSel];const qs=shuffle(WML).slice(0,wRounds);let r=0,v=0,votes={};const titles=Object.fromEntries(P.map(n=>[n,[]]));
 $('ttl').innerHTML=`Who’s Most Likely To…<small>${P.length} players</small>`;
 function prompt(){votes={};v=0;window.scrollTo(0,0);const q=`Who’s most likely to ${qs[r]}?`;
  main.innerHTML=`<div class="card pass"><p>Question ${r+1} of ${qs.length}</p><b style="font-size:24px">${esc(q)}</b><p>Everyone votes in secret. Start with ${esc(P[0])}.</p><div class="row"><button class="btn gr" id="go">Start voting</button></div></div>`;
  $('go').onclick=passTo;speak(q)}
 function passTo(){window.scrollTo(0,0);const n=P[v];main.innerHTML=`<div class="card pass">Pass the phone to<b>${esc(n)}</b><p>No peeking, everyone else.</p><div class="row"><button class="btn gr" id="go">I’m ${esc(n)}, I’m ready</button></div></div>`;$('go').onclick=vote;if(readAll())speak(`Pass the phone to ${n}.`)}
 function vote(){const n=P[v];const q=`Who’s most likely to ${qs[r]}?`;
  main.innerHTML=`<div class="card"><p style="font-weight:900;color:#6a3f8a">${esc(n)}, vote in secret:</p><div class="q">${esc(q)}</div><div class="vote">${P.map(x=>`<button data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`;
  if(readAll())speak(q);
  main.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{votes[b.dataset.v]=(votes[b.dataset.v]||0)+1;sfx(500,700,.08);v++;if(v<P.length)passTo();else reveal()})}
 function reveal(){window.scrollTo(0,0);const q=`Who’s most likely to ${qs[r]}?`;const max=Math.max(...Object.values(votes));const w=Object.keys(votes).filter(k=>votes[k]===max);
  w.forEach(n=>{titles[n].push(qs[r]);REC.wml[n]=(REC.wml[n]||0)+1});saveRec();sfx(500,1000,.3,.1);
  main.innerHTML=`<div class="card"><p style="font-weight:900;color:#6a3f8a">The results are in…</p><div class="q">${esc(q)}</div>
   <div class="bars">${P.map(n=>[n,votes[n]||0]).sort((a,b)=>b[1]-a[1]).map(([n,c])=>`<div class="bar"><i style="width:${c/P.length*100}%"></i><span>${w.includes(n)?'👑 ':''}${esc(n)}</span><span>${c} vote${c===1?'':'s'}</span></div>`).join('')}</div>
   <div class="say"><i>💬</i><span>${esc(w.length>1?`A tie! ${w.join(' and ')} share it.`:`It’s ${w[0]}. Nobody’s surprised.`)}</span></div>
   <div class="row"><button class="btn gr" id="nx">${r+1<qs.length?'Next question':'See everyone’s titles'}</button></div></div>`;
  speak(w.length>1?`A tie between ${w.join(' and ')}!`:`${w[0]} is most likely to ${qs[r]}!`);
  $('nx').onclick=()=>{r++;if(r<qs.length)prompt();else end()}}
 function end(){if(P.includes(ME))coins(3);window.scrollTo(0,0);
  main.innerHTML=`<div class="card"><h2>🏅 The titles</h2><div class="rec">${P.map(n=>`<div><span>${esc(n)}</span><b style="text-align:right">${titles[n].length?titles[n].map(t=>'most likely to '+esc(t)).join('<br>'):'Innocent. Apparently.'}</b></div>`).join('')}</div>
   <div class="row"><button class="btn lt" id="wh">Game Night</button><button class="btn gr" id="wa">Play again</button></div></div>`;
  $('wh').onclick=hub;$('wa').onclick=wmlPlay}
 cur={stop(){}};prompt()}

/* boot */
const hm=location.hash.match(/#(ludo|quiz|wml)/);if(hm)rules(hm[1]);else hub();
