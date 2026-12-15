/* ================= JoJo's Town: Online square + live games ================= */
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const main=$('main');
const COLS=['#d9473a','#2f9a5a','#e2a92a','#2a5fc0','#8a4fd0','#c8467a','#2a9aa0','#a06a2a'];
const colOf=id=>COLS[[...String(id)].reduce((a,c)=>a+c.charCodeAt(0),0)%COLS.length];
const PAGES={index:'in the town',cafe:'in the café',lebanese:'at Lebanese Express',stadium:'at the stadium',library:'in the library',shelf:'reading the books',letters:'reading letters',gamenight:'at Game Night',online:'in the online square'};
const GLABEL={ludo:'Ludo',quiz:'Quiz Night',wml:'Who’s Most Likely To…'};
let PLAYERS={},PRES={},view='home',roomId=null,offRoom=null,room=null,tick=null;
const ME=()=>NET.me;
function setCoins(){$('coinN').textContent=NET.coins()}
addEventListener('jojo-coins',setCoins);setCoins();
$('back').onclick=()=>{if(view!=='home'){leaveRoom();return home()}location.href='index.html#back'};
function sfx(f1,f2,d=.15,v=.1){try{const A=window.__ac||(window.__ac=new (window.AudioContext||window.webkitAudioContext)());const n=A.currentTime,o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(f1,n);o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(A.destination);o.start(n);o.stop(n+d+.02)}catch(e){}}
const speak=t=>{try{if(window.VOX&&VOX.readAll())VOX.say(t,'Malvika')}catch(e){}};
const av=(id,name,on)=>`<span class="av${on?' on':''}" style="background:${colOf(id)}">${esc((name||'?')[0])}</span>`;
const online=id=>!!PRES[id]&&NET.now()-(PRES[id].ts||0)<1000*60*3;

/* ---------- waiting for connection ---------- */
main.innerHTML=`<div class="card"><h2>Connecting…</h2><p>Getting the online town ready.</p></div>`;
let booted=false;
function boot(){if(booted)return;booted=true;NET.on('players',p=>{PLAYERS=p||{};if(view==='home'){if(!$('people'))home();else{drawPeople();if(ME()&&ME().owner)drawAdmin()}}});NET.on('presence',p=>{PRES=p||{};if(view==='home')drawPeople()});
 const m=location.hash.match(/room=([\w-]+)/);if(m){joinRoom(m[1])}else home()}
addEventListener('jojo-online',boot);
addEventListener('hashchange',()=>{const m=location.hash.match(/room=([\w-]+)/);if(m&&booted&&m[1]!==roomId){if(roomId)leaveRoom();joinRoom(m[1])}});
setTimeout(()=>{if(booted)return;if(NET.ok)return boot();
 NET.ready.then(ok=>{if(booted)return;main.innerHTML=`<div class="card"><h2>You’re offline</h2><p>${!(window.JP&&JP.unlocked())?'Log in with your name and code first.':'The online town couldn’t be reached. Check your internet connection and try again.'}</p><div class="row"><button class="btn gr" onclick="location.reload()">Try again</button><button class="btn lt" onclick="location.href='index.html'">Back to town</button></div></div>`})},5000);

/* ================= HOME ================= */
let lbPeriod='week',lbGame='pen';
function home(){view='home';roomId=null;$('ttl').innerHTML=`Online<small>Logged in as ${esc(ME()?ME().name:'')}</small>`;
 main.innerHTML=`<div class="status"><span class="dot"></span><span id="stTxt"></span></div>
  <div class="card"><h2>🎮 Play together</h2><p>Each person plays on their own phone. Pick a game, invite people, and play live.</p>
   <div class="row"><button class="btn gr" data-new="ludo">🎲 Ludo</button><button class="btn gr" data-new="quiz">🧠 Quiz Night</button><button class="btn gr" data-new="wml">👀 Most Likely To…</button></div><div id="rooms"></div></div>
  <div class="card"><h2>👥 The town</h2><p>Send coins or a gift, or nudge someone to come and play.</p><div id="people"></div></div>
  <div class="card"><h2>🏆 Leaderboards</h2><div class="tabs" id="lbP">${[['day','Today'],['week','This week'],['month','This month'],['all','All time']].map(([k,l])=>`<button data-p="${k}" aria-pressed="${lbPeriod===k}">${l}</button>`).join('')}</div>
   <div class="tabs" id="lbG" style="margin-top:6px">${[['pen','⚽ Penalties'],['wall','🧤 Pompey Wall'],['dash','👟 Derby Dash'],['quiz','🧠 Quiz Night'],['ludo','🎲 Ludo wins'],['online','🌐 Online wins']].map(([k,l])=>`<button data-g="${k}" aria-pressed="${lbGame===k}">${l}</button>`).join('')}</div>
   <div class="lb" id="lb"><p>Loading…</p></div>
   <h3>Head to head</h3><div class="row" style="margin-top:0"><select id="h1"></select><select id="h2"></select></div><div class="lb" id="h2h"></div></div>
  <div class="card"><h2>📬 Your messages</h2><div id="log"></div></div>
  ${ME()&&ME().owner?`<div class="card"><h2>♛ Joseph’s controls</h2><p>Restart wipes someone’s progress online and they choose a new code. Remove takes them out of the town completely.</p><div id="admin"></div></div>`:''}`;
 main.querySelectorAll('[data-new]').forEach(b=>b.onclick=()=>newRoom(b.dataset.new));
 main.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{lbPeriod=b.dataset.p;main.querySelectorAll('[data-p]').forEach(x=>x.setAttribute('aria-pressed',x===b));boards()});
 main.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{lbGame=b.dataset.g;main.querySelectorAll('[data-g]').forEach(x=>x.setAttribute('aria-pressed',x===b));boards()});
 drawPeople();boards();drawLog();openRooms();if(ME()&&ME().owner)drawAdmin()}
function drawPeople(){const box=$('people');if(!box)return;const me=ME();const ids=Object.keys(PLAYERS).sort((a,b)=>(online(b)-online(a))||PLAYERS[a].name.localeCompare(PLAYERS[b].name));
 const n=Object.keys(PRES).filter(online).length;if($('stTxt'))$('stTxt').textContent=`${n} ${n===1?'person':'people'} online right now`;
 box.innerHTML=ids.map(id=>{const p=PLAYERS[id],on=online(id),isMe=me&&id===me.id;return `<div class="pl">${av(id,p.name,on)}<div class="nm">${esc(p.name)}${p.owner?' ♛':''}${isMe?' (you)':''}<small>${on?esc(PAGES[PRES[id].page]||'online'):p.last?'last seen '+ago(p.last):'not online yet'}</small></div>${isMe?'':`<button class="mini" data-c="${id}" aria-label="Send coins to ${esc(p.name)}">💰</button><button class="mini" data-gf="${id}" aria-label="Send a gift to ${esc(p.name)}">🎁</button><button class="mini" data-n="${id}" aria-label="Nudge ${esc(p.name)}">👋</button>`}</div>`}).join('')||'<p>Nobody else has joined yet.</p>';
 box.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>sendCoins(b.dataset.c));box.querySelectorAll('[data-gf]').forEach(b=>b.onclick=()=>sendGift(b.dataset.gf));box.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>nudge(b.dataset.n))}
function ago(t){const s=(NET.now()-t)/1000;if(s<90)return 'just now';if(s<3600)return Math.round(s/60)+' min ago';if(s<86400)return Math.round(s/3600)+' h ago';return Math.round(s/86400)+' days ago'}
function sheet(html,wire){const s=document.createElement('div');s.className='sheet';s.innerHTML=`<div class="card">${html}</div>`;document.body.appendChild(s);s.onclick=e=>{if(e.target===s)s.remove()};wire(s,()=>s.remove());return s}
function sendCoins(id){const p=PLAYERS[id];let amt=10;const bal=NET.coins();
 sheet(`<h2>💰 Send coins to ${esc(p.name)}</h2><p>You have ${bal} coins.</p><div class="seg">${[5,10,25,50].map(n=>`<button data-a="${n}" aria-pressed="${n===amt}">${n}</button>`).join('')}</div><h3>Add a message (optional)</h3><input id="cNote" maxlength="60" placeholder="e.g. For the shawarma!"><div class="msg" id="cm"></div><div class="row"><button class="btn lt" id="cx">Cancel</button><button class="btn gr" id="cs">Send</button></div>`,
 (s,close)=>{s.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{amt=+b.dataset.a;s.querySelectorAll('[data-a]').forEach(x=>x.setAttribute('aria-pressed',x===b))});s.querySelector('#cx').onclick=close;
  s.querySelector('#cs').onclick=()=>{if(NET.coins()<amt)return s.querySelector('#cm').textContent=`You only have ${NET.coins()} coins.`;NET.coins(-amt);NET.push('inbox/'+id,{type:'coins',amount:amt,from:ME().name,fromId:ME().id,note:s.querySelector('#cNote').value.trim().slice(0,60),ts:NET.now()});NET.pushSave();sfx(900,1400,.2);close();NET.toast('💰',`Sent ${amt} coins to ${p.name}.`,'',[],3500)}})}
const GCOST={rose:5,choc:5,coffee:5,pint:10,shawarma:10,cake:15,scarf:15,teddy:20};
function sendGift(id){const p=PLAYERS[id];let g='rose';
 sheet(`<h2>🎁 Send ${esc(p.name)} a gift</h2><p>Gifts cost coins. You have ${NET.coins()}.</p><div class="vote">${Object.entries(GCOST).map(([k,c])=>`<button data-g2="${k}" aria-pressed="${k===g}" style="${k===g?'background:#3a2550;color:#fff':''}">${NET.GIFTS[k]}<br><small>${c} coins</small></button>`).join('')}</div><h3>Add a message (optional)</h3><input id="gNote" maxlength="60" placeholder="e.g. Merry Christmas!"><div class="msg" id="gm"></div><div class="row"><button class="btn lt" id="gx">Cancel</button><button class="btn gr" id="gs">Send gift</button></div>`,
 (s,close)=>{s.querySelectorAll('[data-g2]').forEach(b=>b.onclick=()=>{g=b.dataset.g2;s.querySelectorAll('[data-g2]').forEach(x=>{const on=x===b;x.setAttribute('aria-pressed',on);x.style.background=on?'#3a2550':'';x.style.color=on?'#fff':''})});s.querySelector('#gx').onclick=close;
  s.querySelector('#gs').onclick=()=>{const c=GCOST[g];if(NET.coins()<c)return s.querySelector('#gm').textContent=`That costs ${c} coins and you have ${NET.coins()}.`;NET.coins(-c);NET.push('inbox/'+id,{type:'gift',gift:g,from:ME().name,fromId:ME().id,note:s.querySelector('#gNote').value.trim().slice(0,60),ts:NET.now()});NET.pushSave();sfx(700,1200,.25);close();NET.toast('🎁',`Sent ${p.name} ${NET.GIFTS[g]}.`,'',[],3500)}})}
const lastNudge={};
function nudge(id){const p=PLAYERS[id];if(lastNudge[id]&&Date.now()-lastNudge[id]<60000)return NET.toast('⏳',`You nudged ${p.name} a minute ago.`,'Give them a moment!',[],3500);
 sheet(`<h2>👋 Nudge ${esc(p.name)}</h2><p>${online(id)?`${esc(p.name)} is online now.`:`${esc(p.name)} isn’t online right now. They’ll see it next time they open the game, if it’s within 30 minutes.`}</p><h3>Come and play…</h3><div class="vote">${['Ludo','Quiz Night','Who’s Most Likely To','penalties','anything!'].map(g=>`<button data-ng="${esc(g)}">${esc(g)}</button>`).join('')}</div><div class="row"><button class="btn lt" id="nx">Cancel</button></div>`,
 (s,close)=>{s.querySelector('#nx').onclick=close;s.querySelectorAll('[data-ng]').forEach(b=>b.onclick=()=>{lastNudge[id]=Date.now();NET.push('inbox/'+id,{type:'nudge',game:b.dataset.ng==='anything!'?'':b.dataset.ng,from:ME().name,fromId:ME().id,ts:NET.now()});sfx(500,900,.15);close();NET.toast('👋',`Nudged ${p.name}.`,'',[],3000)})})}
function drawLog(){const box=$('log');if(!box)return;let L=[];try{L=JSON.parse(localStorage.getItem('jojoNetLog')||'[]')}catch(e){}
 box.innerHTML=L.length?`<div class="rec">${L.slice(0,12).map(m=>`<div><span>${m.type==='coins'?'💰':m.type==='gift'?'🎁':'👋'} ${esc(m.from)}${m.type==='coins'?` sent ${m.amount} coins`:m.type==='gift'?` sent ${esc(NET.GIFTS[m.gift]||'a gift')}`:' nudged you'}${m.note?` “${esc(m.note)}”`:''}</span><b>${ago(m.ts||m.at)}</b></div>`).join('')}</div>`:'<p>Nothing yet. When someone sends you coins, a gift or a nudge, it shows up here.</p>'}
function drawAdmin(){const box=$('admin');if(!box)return;let arm='';const draw=()=>{const ids=Object.keys(PLAYERS).filter(id=>id!==ME().id);
 box.innerHTML=ids.length?ids.map(id=>`<div class="pl">${av(id,PLAYERS[id].name,online(id))}<div class="nm">${esc(PLAYERS[id].name)}</div><button class="mini" data-rs="${id}">${arm==='rs'+id?'Sure?':'🔄 Restart'}</button><button class="mini" data-rm="${id}" style="background:#f6d4cf">${arm==='rm'+id?'Sure?':'✕ Remove'}</button></div>`).join(''):'<p>No other players yet.</p>';
 box.querySelectorAll('[data-rs]').forEach(b=>b.onclick=()=>{const id=b.dataset.rs;if(arm!=='rs'+id){arm='rs'+id;return draw()}arm='';NET.update('players/'+id,{resetAt:NET.now(),pin:null});NET.remove('saves/'+id);NET.toast('🔄',`${PLAYERS[id].name} will start again and choose a new code.`,'',[],4000);draw()});
 box.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{const id=b.dataset.rm;if(arm!=='rm'+id){arm='rm'+id;return draw()}arm='';const n=PLAYERS[id].name;['players/','saves/','inbox/','presence/'].forEach(p=>NET.remove(p+id));NET.toast('👋',`${n} has been removed from the town.`,'',[],4000)})};draw()}
async function boards(){const box=$('lb');if(!box)return;const since={day:startOfDay(),week:NET.now()-7*864e5,month:NET.now()-30*864e5,all:0}[lbPeriod];
 let rows=[];if(lbGame==='online'){const R=await NET.get('results')||{};const c={};Object.values(R).filter(r=>r.ts>=since).forEach(r=>[].concat(r.winner||[]).forEach(w=>{c[w]=(c[w]||0)+1}));rows=Object.entries(c).map(([id,v])=>[PLAYERS[id]?PLAYERS[id].name:id,v,'wins'])}
 else{const S=await NET.get('scores/'+lbGame)||{};const best={};Object.values(S).filter(s=>s.ts>=since).forEach(s=>{if(lbGame==='ludo')best[s.id]=(best[s.id]||0)+1;else best[s.id]=Math.max(best[s.id]||0,s.score)});rows=Object.entries(best).map(([id,v])=>[PLAYERS[id]?PLAYERS[id].name:id,v,lbGame==='ludo'?'wins':'pts'])}
 rows.sort((a,b)=>b[1]-a[1]);if($('lb')!==box)return;
 box.innerHTML=rows.length?rows.slice(0,10).map(([n,v,u],k)=>`<div><span>${['🥇','🥈','🥉'][k]||k+1}</span>${esc(n)}<b>${v} ${u}</b></div>`).join(''):`<p>No scores ${lbPeriod==='all'?'yet':'in this period'}. Play a game to get on the board!</p>`;
 h2hSetup()}
function startOfDay(){const d=new Date(NET.now());d.setHours(0,0,0,0);return d.getTime()}
function h2hSetup(){const a=$('h1'),b=$('h2');if(!a||a.options.length)return h2h();const ids=Object.keys(PLAYERS);const opt=ids.map(id=>`<option value="${id}">${esc(PLAYERS[id].name)}</option>`).join('');a.innerHTML=opt;b.innerHTML=opt;if(ME())a.value=ME().id;b.value=ids.find(i=>i!==a.value)||'';a.onchange=b.onchange=h2h;h2h()}
async function h2h(){const a=$('h1').value,b=$('h2').value,box=$('h2h');if(!a||!b||a===b){box.innerHTML='<p>Pick two different people.</p>';return}
 const R=await NET.get('results')||{};let wa=0,wb=0,n=0;Object.values(R).forEach(r=>{if((r.ids||[]).includes(a)&&(r.ids||[]).includes(b)){n++;const w=[].concat(r.winner||[]);if(w.includes(a))wa++;if(w.includes(b))wb++}});
 box.innerHTML=n?`<div><span>🎮</span>Games together<b>${n}</b></div><div><span>${wa>=wb?'👑':''}</span>${esc(PLAYERS[a].name)}<b>${wa} wins</b></div><div><span>${wb>wa?'👑':''}</span>${esc(PLAYERS[b].name)}<b>${wb} wins</b></div>`:'<p>These two haven’t played an online game together yet.</p>'}
let roomsOff=null;
function openRooms(){if(roomsOff)roomsOff();roomsOff=NET.on('rooms',R=>{const box=$('rooms');if(!box||view!=='home')return;const me=ME();const list=Object.entries(R||{}).filter(([k,r])=>r.status==='lobby'&&NET.now()-r.created<1000*60*60&&(r.invited&&r.invited[me.id]||r.host===me.id));
 box.innerHTML=list.length?`<h3>Games waiting for you</h3>${list.map(([k,r])=>`<div class="pl"><span class="av" style="background:#3a2550">🎮</span><div class="nm">${esc(GLABEL[r.game])}<small>Started by ${esc(r.hostName)} · ${Object.keys(r.players||{}).length} joined</small></div><button class="mini" data-j="${k}">Join</button></div>`).join('')}`:'';
 box.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>joinRoom(b.dataset.j))})}

/* ================= ROOMS ================= */
const RULES={ludo:'Everyone plays on their own phone. Roll when it’s your turn (your colour shows under the board). A 6 gets a piece out; land on someone to send them home; ★ and start squares are safe; a 6 or a knock-out gives another roll; get all your pieces to the middle to win.',
 quiz:'Everyone gets the same question at the same time on their own phone, with 20 seconds to answer. Easy questions are worth 1 point, medium 2, hard 3, and the fastest right answer gets a bonus point. The questions get harder as you go.',
 wml:'A question appears on everyone’s phone, like “Who’s most likely to fall asleep during a film?”. Everyone votes in secret on their own phone, then the results appear for everyone.'};
function newRoom(game){view='new';let opts={ludo:{toks:4,bots:true},quiz:{cat:'mix',n:9},wml:{n:6}}[game];const sel=new Set();
 const draw=()=>{const ids=Object.keys(PLAYERS).filter(id=>id!==ME().id);$('ttl').innerHTML=`${GLABEL[game]}<small>Online game</small>`;
  main.innerHTML=`<div class="card"><h2>${{ludo:'🎲',quiz:'🧠',wml:'👀'}[game]} ${GLABEL[game]}</h2><p>${RULES[game]}</p>
   ${game==='ludo'?`<h3>Pieces each</h3><div class="seg"><button data-o="toks:2" aria-pressed="${opts.toks===2}">2 (quick)</button><button data-o="toks:4" aria-pressed="${opts.toks===4}">4 (classic)</button></div><h3>Empty seats</h3><div class="seg"><button data-o="bots:1" aria-pressed="${opts.bots}">Computer players</button><button data-o="bots:0" aria-pressed="${!opts.bots}">Leave empty</button></div>`:''}
   ${game==='quiz'?`<h3>Category</h3><div class="cats">${Object.entries(QCATS).map(([k,v])=>`<button data-o="cat:${k}" aria-pressed="${opts.cat===k}">${v.i} ${v.n}</button>`).join('')}</div><h3>Questions</h3><div class="seg">${[6,9,12].map(n=>`<button data-o="n:${n}" aria-pressed="${opts.n===n}">${n}</button>`).join('')}</div>`:''}
   ${game==='wml'?`<h3>Questions</h3><div class="seg">${[4,6,10].map(n=>`<button data-o="n:${n}" aria-pressed="${opts.n===n}">${n}</button>`).join('')}</div>`:''}
   <h3>Invite (up to ${game==='ludo'?3:game==='quiz'?5:7})</h3>${ids.length?ids.map(id=>`<label class="pl" style="cursor:pointer">${av(id,PLAYERS[id].name,online(id))}<span class="nm">${esc(PLAYERS[id].name)}<small>${online(id)?'online now':'offline'}</small></span><input type="checkbox" data-i="${id}" ${sel.has(id)?'checked':''} style="width:24px;height:24px"></label>`).join(''):'<p>Nobody else has joined the town yet.</p>'}
   <div class="msg" id="nm"></div><div class="row"><button class="btn lt" id="nb">Back</button><button class="btn gr" id="ng">Send invites</button></div></div>`;
  main.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const [k,v]=b.dataset.o.split(':');opts[k]=k==='cat'?v:k==='bots'?v==='1':+v;draw()});
  main.querySelectorAll('[data-i]').forEach(c=>c.onchange=()=>{const max=game==='ludo'?3:game==='quiz'?5:7;if(c.checked){if(sel.size>=max){c.checked=false;return $('nm').textContent=`That’s the most for this game.`}sel.add(c.dataset.i)}else sel.delete(c.dataset.i)});
  $('nb').onclick=home;
  $('ng').onclick=()=>{if(!sel.size)return $('nm').textContent='Invite at least one person.';const me=ME();const rid=NET.push('rooms',{game,opts,host:me.id,hostName:me.name,status:'lobby',created:NET.now(),players:{[me.id]:{name:me.name}},invited:Object.fromEntries([...sel].map(i=>[i,PLAYERS[i].name]))});
   sel.forEach(i=>NET.push('inbox/'+i,{type:'invite',game:GLABEL[game],room:rid,from:me.name,fromId:me.id,ts:NET.now()}));joinRoom(rid)}};draw()}
function joinRoom(rid){view='room';roomId=rid;history.replaceState(null,'','#room='+rid);const me=ME();
 NET.get('rooms/'+rid).then(r=>{if(!r){main.innerHTML=`<div class="card"><h2>That game has finished</h2><p>It may have ended or been cancelled.</p><div class="row"><button class="btn gr" id="hb">Back</button></div></div>`;$('hb').onclick=home;return}
  if(r.status==='lobby'&&!(r.players||{})[me.id])NET.set(`rooms/${rid}/players/${me.id}`,{name:me.name});
  NET.onDisc(`rooms/${rid}/gone/${me.id}`,true);NET.remove(`rooms/${rid}/gone/${me.id}`);
  if(offRoom)offRoom();offRoom=NET.on('rooms/'+rid,r=>{room=r;if(view==='room')renderRoom()})})}
function leaveRoom(){if(!roomId)return;const me=ME();if(room&&room.status==='lobby'){if(room.host===me.id)NET.update('rooms/'+roomId,{status:'closed'});else NET.remove(`rooms/${roomId}/players/${me.id}`)}else NET.set(`rooms/${roomId}/gone/${me.id}`,true);if(offRoom)offRoom();offRoom=null;roomId=null;clearInterval(tick);history.replaceState(null,'',location.pathname)}
function renderRoom(){const r=room,me=ME();if(!r)return;$('ttl').innerHTML=`${GLABEL[r.game]}<small>Online with ${Object.values(r.players||{}).map(p=>esc(p.name)).join(', ')}</small>`;
 if(r.status==='closed'){clearInterval(tick);main.innerHTML=`<div class="card"><h2>Game cancelled</h2><p>${esc(r.hostName)} closed this game.</p><div class="row"><button class="btn gr" id="hb">Back</button></div></div>`;$('hb').onclick=()=>{leaveRoom();home()};return}
 if(r.status==='lobby')return lobby(r);if(!r.state||!r.ids)return;({ludo:ludo,quiz:quiz,wml:wml})[r.game](r)}
function lobby(r){const me=ME(),host=r.host===me.id;const P=r.players||{},inv=r.invited||{},dec=r.declined||{};const min=r.game==='wml'?3:2;const n=Object.keys(P).length+(r.game==='ludo'&&r.opts.bots?4-Object.keys(P).length:0);
 main.innerHTML=`<div class="card"><h2>${{ludo:'🎲',quiz:'🧠',wml:'👀'}[r.game]} ${GLABEL[r.game]}</h2><p>${RULES[r.game]}</p><h3>Who’s here</h3>
  ${Object.entries(P).map(([id,p])=>`<div class="pl">${av(id,p.name,true)}<div class="nm">${esc(p.name)}${id===r.host?' <small>started this game</small>':''}</div>✅</div>`).join('')}
  ${Object.entries(inv).filter(([id])=>!P[id]).map(([id,n])=>`<div class="pl">${av(id,n,online(id))}<div class="nm">${esc(n)}<small>${dec[id]?'said no thanks':online(id)?'invited, waiting…':'invited (offline)'}</small></div>${dec[id]?'🙅':'⏳'}</div>`).join('')}
  <div class="msg">${host?(n>=min?'Start when everyone’s here.':`This game needs at least ${min} players.`):`Waiting for ${esc(r.hostName)} to start…`}</div>
  <div class="row"><button class="btn lt" id="rl">${host?'Cancel game':'Leave'}</button>${host?`<button class="btn gr" id="rs" ${n>=min?'':'disabled'}>Start</button>`:''}</div></div>`;
 $('rl').onclick=()=>{leaveRoom();home()};if(host&&$('rs'))$('rs').onclick=()=>startGame(r)}
function startGame(r){const ids=Object.keys(r.players||{});const names=Object.fromEntries(ids.map(id=>[id,r.players[id].name]));let state;
 if(r.game==='ludo'){const humans=shuffle(ids);const total=r.opts.bots?4:humans.length;const colours=total===2?[0,2]:total===3?[0,1,2]:[0,1,2,3];const bots=['Computer Ringo','Computer Paul','Computer George'];let b=0;
  state={seats:colours.map((col,i)=>({col,id:humans[i]||null,name:humans[i]?names[humans[i]]:bots[b++],toks:Array(r.opts.toks).fill(-1)})),turn:0,dice:0,phase:'roll',sixes:0,msg:'',v:1}}
 if(r.game==='quiz'){const pool=QS.map((q,i)=>[q,i]).filter(([q])=>r.opts.cat==='mix'||q.c===r.opts.cat);const n=Math.min(r.opts.n,pool.length);const per=Math.ceil(n/3);let qs=[];[1,2,3].forEach(d=>qs.push(...shuffle(pool.filter(([q])=>q.d===d)).slice(0,per).map(x=>x[1])));qs=qs.slice(0,n);
  state={qs,i:0,phase:'q',t0:NET.now()}}
 if(r.game==='wml')state={qs:shuffle(WML.map((_,i)=>i)).slice(0,r.opts.n),r:0,phase:'vote'};
 NET.update('rooms/'+roomId,{status:'play',ids,names,state,started:NET.now()})}
function finish(r,winner,scores){NET.update('rooms/'+roomId,{status:'done',winner:[].concat(winner)});NET.push('results',{game:r.game,ids:r.ids,names:r.names,winner:[].concat(winner),scores:scores||null,ts:NET.now()})}
const isWin=r=>[].concat(r.winner||[]).includes(ME().id);
function reward(r){const k='jojoRew'+roomId;if(sessionStorage.getItem(k))return false;sessionStorage.setItem(k,'1');const won=isWin(r);NET.coins(won?15:5);if(won&&r.game==='ludo')NET.score('ludo',1,{online:true});NET.pushSave();return true}
function endCard(title,line,extra=''){return `<div class="card"><h2>${title}</h2>${extra}<div class="say"><i>💬</i><span>${esc(line)}</span></div><p>${'' }</p><div class="row"><button class="btn lt" id="eh">Back to the square</button></div></div>`}

/* ---------- live LUDO ---------- */
const LC=[{n:'Red',c:'#d9473a',l:'#f7cdc6'},{n:'Green',c:'#2f9a5a',l:'#c6ead3'},{n:'Yellow',c:'#e2a92a',l:'#f8e6ad'},{n:'Blue',c:'#2a5fc0',l:'#c6d6f4'}];
const PATH=(()=>{const p=[];for(let x=1;x<=5;x++)p.push([x,6]);for(let y=5;y>=0;y--)p.push([6,y]);p.push([7,0]);p.push([8,0]);for(let y=1;y<=5;y++)p.push([8,y]);for(let x=9;x<=14;x++)p.push([x,6]);p.push([14,7]);p.push([14,8]);for(let x=13;x>=9;x--)p.push([x,8]);for(let y=9;y<=14;y++)p.push([8,y]);p.push([7,14]);p.push([6,14]);for(let y=13;y>=9;y--)p.push([6,y]);for(let x=5;x>=0;x--)p.push([x,8]);p.push([0,7]);p.push([0,6]);return p})();
const START=[0,13,26,39],SAFE=new Set([0,8,13,21,26,34,39,47]);
const HOME=[[1,2,3,4,5].map(x=>[x,7]),[1,2,3,4,5].map(y=>[7,y]),[13,12,11,10,9].map(x=>[x,7]),[13,12,11,10,9].map(y=>[7,y])];
const BASE=[[1,1],[10,1],[10,10],[1,10]];
const absOf=(s,rp)=>(START[s.col]+rp)%52;
const legal=(s,d)=>s.toks.map((rp,k)=>((rp<0&&d===6)||(rp>=0&&rp+d<=56))?k:-1).filter(k=>k>=0);
let lraf=null,lmov=[];
function ludo(r){const st=r.state,me=ME();const s=st.seats[st.turn];const myTurn=s.id===me.id;const host=r.host===me.id;
 if(r.status==='done'){cancelAnimationFrame(lraf);reward(r);const won=isWin(r);const w=st.seats.find(x=>x.toks.every(t=>t===56));
  main.innerHTML=endCard(`🏆 ${esc(w?w.name:'?')} wins Ludo!`,won?'You won! 15 coins. Gloating is allowed.':w&&!w.id?'The computer won. Awkward for everyone.':'Unlucky! 5 coins for playing. Rematch?');$('eh').onclick=()=>{leaveRoom();home()};return}
 if(!$('lcv')){main.innerHTML=`<div id="lwrap"><canvas id="lcv" width="600" height="600" aria-label="Ludo board"></canvas></div><div class="turn"><div class="who" id="lwho"></div><button id="dice" aria-label="Roll the dice"><canvas id="dcv" width="144" height="144"></canvas></button></div><div class="row"><button class="btn lt" id="lx">Leave game</button></div>`;
  $('lx').onclick=()=>{leaveRoom();home()};$('dice').onclick=()=>roll();$('lcv').onclick=e=>tapBoard(e);drawLudo()}
 const L=LC[s.col];lmov=st.phase==='move'&&myTurn?st.movable||[]:[];
 $('lwho').innerHTML=`<span style="color:${L.c}">● ${esc(s.name)}</span>${myTurn?' (you!)':''}<small>${esc(st.msg||(myTurn?(st.phase==='roll'?'Your turn: tap the dice.':'Tap a piece with a glowing ring.'):!s.id?'Computer is thinking…':`Waiting for ${s.name}…`))}</small>`;
 $('dice').disabled=!(myTurn&&st.phase==='roll');
 const gone=r.gone||{};if(s.id&&gone[s.id]&&host&&st.phase!=='skip'){const ns=JSON.parse(JSON.stringify(st));ns.seats[ns.turn].id=null;ns.seats[ns.turn].name+=' (left, computer plays)';ns.msg='';writeL(ns);return}
 if(!s.id&&host&&st.phase==='roll'&&!ludo.busy){ludo.busy=true;setTimeout(()=>{ludo.busy=false;roll(true)},800)}
 if(!s.id&&host&&st.phase==='move'&&!ludo.busy){ludo.busy=true;setTimeout(()=>{ludo.busy=false;move(botPick(st),true)},700)}
 if(myTurn&&st.phase==='move'&&(st.movable||[]).length&&new Set(st.movable.map(k=>s.toks[k])).size===1&&!ludo.busy){ludo.busy=true;setTimeout(()=>{ludo.busy=false;move(st.movable[0])},400)}
 if(myTurn&&st.phase==='roll'&&st.v!==ludo.saidV){ludo.saidV=st.v;sfx(600,900,.1);speak('Your turn')}}
function writeL(ns){ns.v=(room.state.v||0)+1;NET.set(`rooms/${roomId}/state`,ns)}
function roll(bot){const st=room.state,me=ME();const s=st.seats[st.turn];if(st.phase!=='roll')return;if(!bot&&s.id!==me.id)return;if(bot&&(s.id||room.host!==me.id))return;
 const ns=JSON.parse(JSON.stringify(st));const d=1+Math.floor(Math.random()*6);ns.dice=d;ns.sixes=d===6?(ns.sixes||0)+1:0;sfx(500,800,.1);
 const S=ns.seats[ns.turn];if(ns.sixes===3){ns.msg=`${S.name} rolled three 6s: turn over.`;return nextTurn(ns,false)}
 const mv=legal(S,d);if(!mv.length){ns.msg=`${S.name} rolled a ${d}: no moves.`;return nextTurn(ns,false)}
 ns.phase='move';ns.movable=mv;ns.msg=`${S.name} rolled a ${d}.`;writeL(ns)}
function nextTurn(ns,extra){ns.movable=null;if(!extra){ns.sixes=0;ns.turn=(ns.turn+1)%ns.seats.length}ns.phase='roll';writeL(ns)}
function botPick(st){const s=st.seats[st.turn],d=st.dice;let best=st.movable[0],bs=-1e9;for(const k of st.movable){const rp=s.toks[k];const to=rp<0?0:rp+d;let sc=to*.5;if(to===56)sc+=100;if(rp<0)sc+=60;if(to<=50){const a=absOf(s,to);if(SAFE.has(a))sc+=15;for(const o of st.seats)if(o!==s)for(const x of o.toks)if(x>=0&&x<=50&&absOf(o,x)===a&&!SAFE.has(a))sc+=80}if(sc>bs){bs=sc;best=k}}return best}
function move(k,bot){const st=room.state,me=ME();const s=st.seats[st.turn];if(st.phase!=='move'||!(st.movable||[]).includes(k))return;if(!bot&&s.id!==me.id)return;
 const ns=JSON.parse(JSON.stringify(st));const S=ns.seats[ns.turn];const from=S.toks[k];const to=from<0?0:from+ns.dice;S.toks[k]=to;let cap=false;
 if(to<=50){const a=absOf(S,to);if(!SAFE.has(a))ns.seats.forEach(o=>{if(o!==S)o.toks.forEach((x,j)=>{if(x>=0&&x<=50&&absOf(o,x)===a){o.toks[j]=-1;cap=true;ns.msg=`${S.name} knocked ${o.name} back to base!`}})})}
 if(to===56)ns.msg=`${S.name} got a piece home!`;sfx(cap?200:700,cap?80:900,.15);
 if(S.toks.every(x=>x===56)){ns.phase='over';ns.movable=null;writeL(ns);finish(room,S.id||'bot');return}
 nextTurn(ns,(ns.dice===6&&ns.sixes<3)||cap)}
function tapBoard(e){const st=room&&room.state;if(!st||!lmov.length)return;const s=st.seats[st.turn];const cv=$('lcv');const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*600,y=(e.clientY-r.top)/r.height*600;let best=-1,bd=32;lmov.forEach(k=>{const p=cellL(s,s.toks[k],k);const d=Math.hypot(p[0]*40-x,p[1]*40-y);if(d<bd){bd=d;best=k}});if(best>=0)move(best)}
function cellL(s,rp,k){if(rp<0){const b=BASE[s.col];return [b[0]+1+(k%2)*2,b[1]+1+Math.floor(k/2)*2]}if(rp<=50)return PATH[absOf(s,rp)].map(v=>v+.5);if(rp<=55)return HOME[s.col][rp-51].map(v=>v+.5);return [7.5+[-.5,0,.5,0][s.col],7.5+[0,-.5,0,.5][s.col]]}
function drawLudo(){const cv=$('lcv');if(!cv||!room||!room.state||!room.state.seats){lraf=null;return}const c=cv.getContext('2d'),S=40,st=room.state;c.fillStyle='#fffaf0';c.fillRect(0,0,600,600);
 const rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)};
 LC.forEach((L,i)=>{const [bx,by]=[[0,0],[9,0],[9,9],[0,9]][i];c.fillStyle=L.c;c.fillRect(bx*S,by*S,6*S,6*S);c.fillStyle='#fff';rr((bx+1)*S-10,(by+1)*S-10,4*S+20,4*S+20,18);c.fill();for(let k=0;k<4;k++){c.fillStyle=L.l;c.beginPath();c.arc((BASE[i][0]+1+(k%2)*2)*S,(BASE[i][1]+1+Math.floor(k/2)*2)*S,15,0,7);c.fill()}
  const seat=st.seats.find(s=>s.col===i);if(seat){c.fillStyle='#fff';c.font='900 15px Nunito,sans-serif';c.textAlign='center';c.fillText(seat.name.slice(0,16),(bx+3)*S,(by+5.75)*S)}});
 c.lineWidth=1.5;c.strokeStyle='#c9b9a0';PATH.forEach(([x,y],i)=>{const sI=START.indexOf(i);c.fillStyle=sI>=0?LC[sI].c:'#fff';c.fillRect(x*S,y*S,S,S);c.strokeRect(x*S,y*S,S,S);if(SAFE.has(i)&&sI<0){c.fillStyle='#c9b9a0';c.font='22px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('★',x*S+S/2,y*S+S/2+1);c.textBaseline='alphabetic'}});
 HOME.forEach((h,i)=>h.forEach(([x,y])=>{c.fillStyle=LC[i].c;c.fillRect(x*S,y*S,S,S);c.strokeRect(x*S,y*S,S,S)}));
 [[6,6,9,6],[9,6,9,9],[9,9,6,9],[6,9,6,6]].forEach((t,i)=>{c.fillStyle=LC[[1,2,3,0][i]].c;c.beginPath();c.moveTo(t[0]*S,t[1]*S);c.lineTo(t[2]*S,t[3]*S);c.lineTo(7.5*S,7.5*S);c.closePath();c.fill()});
 const occ={},t=performance.now()/1000;st.seats.forEach((s,si)=>s.toks.forEach((rp,k)=>{const p=cellL(s,rp,k);const key=p.join(',');occ[key]=(occ[key]||0)+1;const off=rp>=0&&rp<56?(occ[key]-1)*6:0;const x=p[0]*S+off,y=p[1]*S-off;
  if(si===st.turn&&lmov.includes(k)){c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(x,y,19+Math.sin(t*6)*3,0,7);c.stroke();c.strokeStyle=LC[s.col].c;c.lineWidth=2;c.stroke()}
  c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(x+2,y+4,13,8,0,0,7);c.fill();c.fillStyle=LC[s.col].c;c.beginPath();c.arc(x,y,13,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.stroke()}));
 const dc=$('dcv')&&$('dcv').getContext('2d');if(dc){const my=st.seats[st.turn].id===ME().id&&st.phase==='roll';dc.clearRect(0,0,144,144);dc.fillStyle=my?LC[st.seats[st.turn].col].l:'#fff';dc.beginPath();dc.roundRect?dc.roundRect(8,8,128,128,26):dc.rect(8,8,128,128);dc.fill();
  const pips={1:[[2,2]],2:[[1,1],[3,3]],3:[[1,1],[2,2],[3,3]],4:[[1,1],[3,1],[1,3],[3,3]],5:[[1,1],[3,1],[2,2],[1,3],[3,3]],6:[[1,1],[3,1],[1,2],[3,2],[1,3],[3,3]]}[st.dice||6];dc.fillStyle=st.dice?'#2b2230':'#cbbfae';pips.forEach(([a,b])=>{dc.beginPath();dc.arc(a*36,b*36,11,0,7);dc.fill()})}
 lraf=requestAnimationFrame(drawLudo)}

/* ---------- live QUIZ ---------- */
let qShown=-1,qOpts=[];
function quiz(r){const st=r.state,me=ME(),host=r.host===me.id;const ids=r.ids||[];const ans=r.ans||{};
 const score=()=>{const sc=Object.fromEntries(ids.map(i=>[i,0]));for(let i=0;i<=st.i&&i<st.qs.length;i++){if(i===st.i&&st.phase==='q')break;const q=QS[st.qs[i]];const a=ans[i]||{};let fast=null,ft=1e12;Object.entries(a).forEach(([id,x])=>{if(x.k===q.a){sc[id]=(sc[id]||0)+q.d;if(x.ms<ft){ft=x.ms;fast=id}}});if(fast)sc[fast]++}return sc};
 const sb=sc=>`<div class="score">${Object.entries(sc).sort((a,b)=>b[1]-a[1]).map(([id,v],k)=>`<div><span>${['🥇','🥈','🥉'][k]||'·'} ${esc(r.names[id])}${id===me.id?' (you)':''}</span><span>${v}</span></div>`).join('')}</div>`;
 clearInterval(tick);
 if(r.status==='done'){const first=reward(r),won=isWin(r);const sc=score();main.innerHTML=endCard(`🏆 ${[].concat(r.winner).map(w=>esc(r.names[w])).join(' & ')} win${[].concat(r.winner).length>1?'':'s'} Quiz Night!`,won?'Quiz champion! 15 coins.':'Good effort! 5 coins for playing.',sb(sc));$('eh').onclick=()=>{leaveRoom();home()};
  if(first)NET.score('quiz',sc[me.id]||0,{online:true});return}
 const q=QS[st.qs[st.i]];const DC={1:['Easy','#2f8a5a'],2:['Medium','#e0a93a'],3:['Hard','#c8463a']}[q.d];
 if(qShown!==st.i){qShown=st.i;qOpts=shuffle([q.a,...q.w]);speak(q.q)}
 const mine=(ans[st.i]||{})[me.id];const nAns=Object.keys(ans[st.i]||{}).length;
 main.innerHTML=`<div class="card"><div class="qhead"><span>Question ${st.i+1} of ${st.qs.length}</span><span class="badge" style="background:${DC[1]}">${DC[0]} · ${q.d} pt${q.d>1?'s':''}</span></div><div class="q">${esc(q.q)}</div>
  <div class="opts">${qOpts.map((o,k)=>{let cls='';if(st.phase==='reveal'){if(o===q.a)cls='ok';else if(mine&&mine.k===o)cls='no'}else if(mine&&mine.k===o)cls='ok" style="background:#3a2550;border-color:#3a2550;color:#fff';return `<button class="opt ${cls}" data-k="${k}" ${mine||st.phase!=='q'?'disabled':''}>${esc(o)}</button>`}).join('')}</div>
  ${st.phase==='q'?`<div class="tbar"><i id="tb" style="width:100%"></i></div><div class="msg">${mine?`Answer locked in. ${nAns} of ${ids.length} answered…`:`${nAns} of ${ids.length} answered`}</div>`:`<div class="msg">${mine&&mine.k===q.a?'You got it! ✅':`The answer was ${esc(q.a)}.`}</div>`}</div>
  <div class="card"><h3 style="margin-top:0">Scores</h3>${sb(score())}<div class="row"><button class="btn lt" id="lx">Leave game</button></div></div>`;
 $('lx').onclick=()=>{leaveRoom();home()};
 main.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(mine||st.phase!=='q')return;NET.set(`rooms/${roomId}/ans/${st.i}/${me.id}`,{k:qOpts[+b.dataset.k],ms:NET.now()-st.t0});sfx(600,800,.08)});
 if(st.phase==='q')tick=setInterval(()=>{const left=20-(NET.now()-st.t0)/1000;const tb=$('tb');if(tb)tb.style.width=Math.max(0,left/20*100)+'%';if(host){const present=ids.filter(i=>!(r.gone||{})[i]);if(left<=0||present.every(i=>(ans[st.i]||{})[i])){clearInterval(tick);NET.update(`rooms/${roomId}/state`,{phase:'reveal',tR:NET.now()})}}},250);
 if(st.phase==='reveal'&&host)tick=setTimeout(()=>{if(st.i+1<st.qs.length)NET.update(`rooms/${roomId}/state`,{i:st.i+1,phase:'q',t0:NET.now()});else{const fs=(()=>{const s0=Object.fromEntries(ids.map(i=>[i,0]));st.qs.forEach((qi,i)=>{const qq=QS[qi];let fast=null,ft=1e12;Object.entries(ans[i]||{}).forEach(([id,x])=>{if(x.k===qq.a){s0[id]+=qq.d;if(x.ms<ft){ft=x.ms;fast=id}}});if(fast)s0[fast]++});return s0})();const top=Math.max(...Object.values(fs));finish(r,Object.keys(fs).filter(i=>fs[i]===top),fs)}},4200)}

/* ---------- live WHO'S MOST LIKELY TO ---------- */
const WML=['fall asleep during a film','burn the toast','be late to their own birthday','cry at an advert','eat the last biscuit and deny it','get lost with sat-nav switched on','start singing at the dinner table','win an argument about football','forget where they parked','spend an hour choosing on Netflix','take 200 photos on holiday','talk to the dog like it’s a person','fall over on a perfectly flat floor','say “five more minutes” and mean an hour','order the same thing every time','laugh at their own joke before finishing it','lose their phone while holding it','become famous','survive a zombie apocalypse','win a gold medal at napping','turn up overdressed','start a dance-off at a family party','check the football score at a wedding','eat dessert before dinner','forget someone’s name mid-sentence','give the best hugs','plan the next family holiday','be first in the queue for the sales','send a voice note longer than five minutes','text “on my way” while still in bed','cheat at board games','fall asleep at a party','win a cooking contest','adopt five dogs','become Prime Minister','get the TV remote first','say “I told you so”','go to bed earliest on Christmas Eve'];
let wSaid=-1;
function wml(r){const st=r.state,me=ME(),host=r.host===me.id;const ids=r.ids||[];const V=(r.votes||{})[st.r]||{};const q=`Who’s most likely to ${WML[st.qs[st.r]]}?`;
 if(r.status==='done'){reward(r);const titles={};ids.forEach(i=>titles[i]=[]);Object.entries(r.votes||{}).forEach(([ri,vs])=>{const c={};Object.values(vs).forEach(t=>c[t]=(c[t]||0)+1);const m=Math.max(...Object.values(c));Object.keys(c).filter(k=>c[k]===m).forEach(k=>titles[k]&&titles[k].push(WML[st.qs[ri]]))});
  main.innerHTML=endCard('🏅 The titles','Thanks for playing! 5 coins each, 15 for whoever collected the most titles.',`<div class="rec">${ids.map(i=>`<div><span>${esc(r.names[i])}</span><b style="text-align:right">${titles[i].length?titles[i].map(t=>'most likely to '+esc(t)).join('<br>'):'Innocent. Apparently.'}</b></div>`).join('')}</div>`);$('eh').onclick=()=>{leaveRoom();home()};return}
 if(wSaid!==st.r+st.phase){wSaid=st.r+st.phase;speak(st.phase==='vote'?q:'')}
 if(st.phase==='vote'){const mine=V[me.id];const n=Object.keys(V).length;
  main.innerHTML=`<div class="card"><p style="font-weight:900;color:#6a3f8a">Question ${st.r+1} of ${st.qs.length} · vote in secret</p><div class="q">${esc(q)}</div><div class="vote">${ids.map(i=>`<button data-v="${i}" ${mine?'disabled':''} style="${mine===i?'background:#3a2550;color:#fff':''}">${esc(r.names[i])}</button>`).join('')}</div><div class="msg">${mine?`Vote locked in. ${n} of ${ids.length} have voted…`:`${n} of ${ids.length} have voted`}</div><div class="row"><button class="btn lt" id="lx">Leave game</button></div></div>`;
  main.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{NET.set(`rooms/${roomId}/votes/${st.r}/${me.id}`,b.dataset.v);sfx(500,700,.08)});
  if(host&&ids.filter(i=>!(r.gone||{})[i]).every(i=>V[i]))NET.update(`rooms/${roomId}/state`,{phase:'reveal'})}
 else{const c={};Object.values(V).forEach(t=>c[t]=(c[t]||0)+1);const m=Math.max(0,...Object.values(c));const w=Object.keys(c).filter(k=>c[k]===m);
  main.innerHTML=`<div class="card"><p style="font-weight:900;color:#6a3f8a">The results are in…</p><div class="q">${esc(q)}</div><div class="bars">${ids.map(i=>[i,c[i]||0]).sort((a,b)=>b[1]-a[1]).map(([i,n])=>`<div class="bar"><i style="width:${n/ids.length*100}%"></i><span>${w.includes(i)?'👑 ':''}${esc(r.names[i])}</span><span>${n} vote${n===1?'':'s'}</span></div>`).join('')}</div>
   <div class="say"><i>💬</i><span>${esc(w.length>1?`A tie! ${w.map(i=>r.names[i]).join(' and ')} share it.`:`It’s ${r.names[w[0]]}. Nobody’s surprised.`)}</span></div>
   <div class="row">${host?`<button class="btn gr" id="nx">${st.r+1<st.qs.length?'Next question':'See everyone’s titles'}</button>`:`<p>Waiting for ${esc(r.hostName)} to carry on…</p>`}<button class="btn lt" id="lx">Leave game</button></div></div>`;
  if(host)$('nx').onclick=()=>{if(st.r+1<st.qs.length)NET.update(`rooms/${roomId}/state`,{r:st.r+1,phase:'vote'});else{const tc={};Object.entries(r.votes||{}).forEach(([ri,vs])=>{const cc={};Object.values(vs).forEach(t=>cc[t]=(cc[t]||0)+1);const mm=Math.max(...Object.values(cc));Object.keys(cc).filter(k=>cc[k]===mm).forEach(k=>tc[k]=(tc[k]||0)+1)});const top=Math.max(0,...Object.values(tc));finish(r,Object.keys(tc).filter(k=>tc[k]===top),tc)}}}
 $('lx').onclick=()=>{leaveRoom();home()}}
