/* ================= JoJo's Town: online =================
   Connects every page to the shared Firebase database: accounts that work on any phone,
   who's online, coins / gifts / nudges / invites, saved progress, scores and live games.
   Everything still works offline; online features simply wait until a connection exists. */
(function(){
const FB_CONFIG={apiKey:"AIzaSyAZ2TYEpGWG29RGIFFFiL-MEjVcU5iTvq4",authDomain:"jojos-town.firebaseapp.com",
 databaseURL:"https://jojos-town-default-rtdb.europe-west1.firebasedatabase.app",projectId:"jojos-town",
 storageBucket:"jojos-town.firebasestorage.app",messagingSenderId:"354126507654",appId:"1:354126507654:web:fb0e4166a618bfb9ee2b07"};
const SDK='https://www.gstatic.com/firebasejs/10.14.1/';
const idOf=n=>String(n||'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'player';
const DEV=(()=>{try{let d=localStorage.getItem('jojoDev');if(!d){d=Math.random().toString(36).slice(2,10);localStorage.setItem('jojoDev',d)}return d}catch(e){return 'x'}})();
let backend=null,readyRes,offset=0,connected=false;const connCbs=[];
const NET=window.NET={ok:false,ready:new Promise(r=>readyRes=r),idOf,dev:DEV,
 now:()=>Date.now()+offset,
 get:p=>backend?backend.get(p):Promise.resolve(null),
 set:(p,v)=>backend&&backend.set(p,v),update:(p,v)=>backend&&backend.update(p,v),remove:p=>backend&&backend.set(p,null),
 push(p,v){const k=(NET.now().toString(36)+Math.random().toString(36).slice(2,8));NET.set(p+'/'+k,v);return k},
 on:(p,cb)=>backend?backend.on(p,cb):()=>{},onDisc:(p,v)=>backend&&backend.onDisc(p,v),
 onConnect(cb){connCbs.push(cb);if(connected)cb()},connected:()=>connected,me:null};
const setConn=v=>{connected=v;if(v)connCbs.forEach(f=>{try{f()}catch(e){console.error(e)}})};

/* --- test backend (only with ?mock=ws://... in the address, for local testing) --- */
function mockBackend(url){let ws,q=[],n=0;const cbs={};const ods=[];
 const send=m=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify(m));else q.push(m)};
 const open=()=>{ws=new WebSocket(url);ws.onopen=()=>{q.splice(0).forEach(m=>ws.send(JSON.stringify(m)));Object.entries(cbs).forEach(([id,c])=>ws.send(JSON.stringify({op:'sub',id,p:c.p})));ods.forEach(o=>ws.send(JSON.stringify({op:'od',p:o[0],v:o[1]})));setConn(true)};
  ws.onmessage=e=>{const x=JSON.parse(e.data);if(x.op==='val'&&cbs[x.id])cbs[x.id].f(x.v)};ws.onclose=()=>{setConn(false);setTimeout(open,800)}};
 open();
 return {get:p=>new Promise(res=>{const id='g'+(++n);cbs[id]={p,f:v=>{delete cbs[id];send({op:'unsub',id});res(v)}};send({op:'sub',id,p})}),
  set:(p,v)=>send({op:'set',p,v:v===undefined?null:v}),update:(p,v)=>send({op:'update',p,v}),
  on(p,f){const id='s'+(++n);cbs[id]={p,f};send({op:'sub',id,p});return ()=>{delete cbs[id];send({op:'unsub',id})}},
  onDisc(p,v){ods.push([p,v]);send({op:'od',p,v})}}}
/* --- real Firebase --- */
function load(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
async function fbBackend(){await load(SDK+'firebase-app-compat.js');await Promise.all([load(SDK+'firebase-auth-compat.js'),load(SDK+'firebase-database-compat.js')]);
 const app=firebase.initializeApp(FB_CONFIG);await firebase.auth().signInAnonymously();const db=firebase.database();
 db.ref('.info/serverTimeOffset').on('value',s=>offset=s.val()||0);
 db.ref('.info/connected').on('value',s=>setConn(!!s.val()));
 const clean=v=>v===undefined?null:JSON.parse(JSON.stringify(v));
 return {get:p=>db.ref(p).once('value').then(s=>s.val()),set:(p,v)=>db.ref(p).set(clean(v)),update:(p,v)=>db.ref(p).update(clean(v)),
  on(p,f){const r=db.ref(p),h=s=>f(s.val());r.on('value',h);return ()=>r.off('value',h)},
  onDisc(p,v){const r=db.ref(p).onDisconnect();return v==null?r.remove():r.set(clean(v))}}}

/* --- toasts --- */
function css(){if(document.getElementById('netCSS'))return;const s=document.createElement('style');s.id='netCSS';s.textContent=`
#netT{position:fixed;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);z-index:400;display:grid;gap:8px;width:min(94vw,420px);pointer-events:none}
.netT{pointer-events:auto;display:flex;gap:10px;align-items:center;background:#fbf4e6;color:#2b2230;border-radius:18px;padding:10px 12px;box-shadow:0 8px 30px rgba(0,0,0,.45);font:800 14.5px/1.3 Nunito,system-ui,sans-serif;animation:netIn .35s}
.netT i{font-style:normal;font-size:28px}.netT div{flex:1}.netT small{display:block;font-weight:700;color:#6a5a7a;font-size:12.5px}
.netT button{border:0;border-radius:999px;padding:9px 12px;font:900 13px Nunito,sans-serif;background:#7a2f3a;color:#fff;cursor:pointer}.netT button.lt{background:#ece2d0;color:#7a2f3a}
@keyframes netIn{from{transform:translateY(-20px);opacity:0}}
#netB{position:fixed;left:10px;bottom:calc(max(10px,env(safe-area-inset-bottom)) + 62px);z-index:150;display:flex;align-items:center;gap:6px;background:rgba(20,10,30,.8);color:#fff;border:0;border-radius:999px;padding:8px 12px;font:900 13px Nunito,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}
#netB b{width:9px;height:9px;border-radius:50%;background:#888}#netB.on b{background:#4fd27a;box-shadow:0 0 8px #4fd27a}`;document.head.appendChild(s)}
NET.toast=function(icon,text,sub,btns=[],ms=7000){css();let box=document.getElementById('netT');if(!box){box=document.createElement('div');box.id='netT';box.setAttribute('role','status');document.body.appendChild(box)}
 const t=document.createElement('div');t.className='netT';t.innerHTML=`<i>${icon}</i><div>${esc(text)}${sub?`<small>${esc(sub)}</small>`:''}</div>`;
 btns.forEach(([l,f,lt])=>{const b=document.createElement('button');b.textContent=l;if(lt)b.className='lt';b.onclick=()=>{t.remove();f&&f()};t.appendChild(b)});
 box.appendChild(t);if(ms)setTimeout(()=>t.remove(),ms);try{if(window.VOX&&VOX.readAll())VOX.say(text+(sub?'. '+sub:''),'Malvika')}catch(e){}return t};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* --- coins on this phone --- */
NET.coins=function(n){try{const t=JSON.parse(localStorage.getItem('jojoTown')||'{}');if(n){t.coins=Math.max(0,Math.round((typeof t.coins==='number'?t.coins:20)+n));localStorage.setItem('jojoTown',JSON.stringify(t));document.querySelectorAll('#coinN,#coins,.coinN').forEach(e=>{if(/^\d+$/.test(e.textContent.trim()))e.textContent=t.coins});window.dispatchEvent(new CustomEvent('jojo-coins',{detail:t.coins}))}return typeof t.coins==='number'?t.coins:20}catch(e){return 0}};
NET.score=(game,score,extra={})=>{if(!NET.me||!NET.ok)return;NET.push('scores/'+game,{id:NET.me.id,name:NET.me.name,score:Math.round(score)||0,ts:NET.now(),...extra})};
const GIFTS={rose:'🌹 a rose',choc:'🍫 some chocolate',shawarma:'🥙 a shawarma',scarf:'🧣 a Pompey scarf',teddy:'🧸 a teddy',coffee:'☕ a coffee',pint:'🍺 a pint',cake:'🎂 a cake'};
NET.GIFTS=GIFTS;

/* --- the logged-in player --- */
const KEYS=['jojoTown','jojoCafe','jojoLeb','jojoTravel','jojoLibToured','jips-three-letters-v1','jojoStadium'];
function snapshot(){const o={};KEYS.forEach(k=>{try{const v=localStorage.getItem(k);if(v!=null)o[k]=v}catch(e){}});return o}
function apply(o){KEYS.forEach(k=>{try{if(o&&o[k]!=null)localStorage.setItem(k,o[k]);else localStorage.removeItem(k)}catch(e){}})}
let pushT=null;
function pushSave(){if(!NET.me)return;const ts=NET.now();NET.set('saves/'+NET.me.id,{ts,dev:DEV,data:snapshot()});JP.patchSeat(NET.me.name,{syncTs:ts})}
NET.pushSave=pushSave;
async function start(){if(!window.JP||!JP.unlocked())return;const name=JP.name(),id=idOf(name),seat=JP.seat(name)||{};
 const rec=await NET.get('players/'+id);
 let wipe=false;try{wipe=localStorage.getItem('jojoWipeOnline')==='1'}catch(e){}
 if(wipe&&name===JP.OWNER){/* Joseph forgot his code: the whole online town resets too */
  try{localStorage.removeItem('jojoWipeOnline')}catch(e){}['players','saves','inbox','presence','rooms','scores','results'].forEach(p=>NET.remove(p));JP.patchSeat(name,{newPin:false,online:false});return setTimeout(start,800)}
 if(!rec){if(seat.online){/* removed by Joseph */const was=name;JP.remove(name);NET.toast('👋',`${was} was removed from the town by Joseph.`,'Ask Joseph if you think this is a mistake.',[],9000);setTimeout(()=>{location.href='index.html'},2500);return}
  NET.set('players/'+id,{name,pin:JP.pinHash(name)||null,fk:seat.fk||null,owner:name===JP.OWNER,created:NET.now(),last:NET.now()});JP.patchSeat(name,{online:true})}
 else{if(rec.resetAt&&(!seat.resetSeen||seat.resetSeen<rec.resetAt)&&seat.online){JP.patchSeat(name,{resetSeen:rec.resetAt});JP.restart(name,true);try{sessionStorage.removeItem('jpOk')}catch(e){}NET.toast('🔄','Joseph restarted your game.','Choose a new code to carry on.',[],9000);setTimeout(()=>{location.href='index.html'},2500);return}
  if(!seat.online&&rec.resetAt)JP.patchSeat(name,{resetSeen:rec.resetAt});
  if(seat.newPin||!rec.pin){NET.update('players/'+id,{pin:JP.pinHash(name)});NET.remove('saves/'+id);JP.patchSeat(name,{newPin:false,online:true,syncTs:0})}
  else if(rec.pin&&rec.pin!==JP.pinHash(name)){NET.toast('⚠️',`Another phone already uses the name ${name}.`,'This phone stays offline for this player. Ask Joseph to sort it out.',[],12000);return}
  else JP.patchSeat(name,{online:true});
  NET.update('players/'+id,{last:NET.now(),name})}
 NET.me={id,name,owner:name===JP.OWNER};NET.ok=true;
 /* progress follows you: newer save from another phone? */
 const sv=await NET.get('saves/'+id);const mine=JP.seat(name)||{};
 if(sv&&sv.dev!==DEV&&sv.ts>(mine.syncTs||0)&&!sessionStorage.getItem('jojoPulled')){sessionStorage.setItem('jojoPulled','1');apply(sv.data);JP.patchSeat(name,{syncTs:sv.ts});NET.toast('☁️','Your progress from your other phone is here.','',[],5000);setTimeout(()=>location.reload(),900);return}
 pushSave();clearInterval(pushT);pushT=setInterval(pushSave,45000);addEventListener('pagehide',pushSave);document.addEventListener('visibilitychange',()=>{if(document.hidden)pushSave()});
 /* presence */
 const page=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
 NET.onConnect(()=>{NET.onDisc('presence/'+id,null);NET.set('presence/'+id,{name,page,ts:NET.now(),dev:DEV})});
 setInterval(()=>NET.update('presence/'+id,{ts:NET.now()}),60000);
 /* watched by Joseph */
 NET.on('players/'+id,r=>{if(r===null&&NET.ok&&NET.me){NET.ok=false;const was=name;NET.remove('presence/'+id);JP.remove(name);NET.toast('👋',`${was} was removed from the town by Joseph.`,'',[],9000);setTimeout(()=>{location.href='index.html'},2500)}
  else if(r&&r.resetAt&&!((JP.seat(name)||{}).resetSeen>=r.resetAt)){JP.patchSeat(name,{resetSeen:r.resetAt});JP.restart(name,true);try{sessionStorage.removeItem('jpOk')}catch(e){}NET.toast('🔄','Joseph restarted your game.','Choose a new code to carry on.',[],9000);setTimeout(()=>{location.href='index.html'},2500)}});
 /* inbox */
 const seen=new Set();
 NET.on('inbox/'+id,box=>{if(!box)return;Object.entries(box).sort((a,b)=>(a[1].ts||0)-(b[1].ts||0)).forEach(([k,m])=>{if(seen.has(k))return;seen.add(k);handle(k,m)})});
 badge();window.dispatchEvent(new Event('jojo-online'))}
function handle(k,m){const id=NET.me.id;const done=()=>NET.remove('inbox/'+id+'/'+k);const stale=NET.now()-(m.ts||0)>1000*60*30;
 if(m.type==='coins'){NET.coins(m.amount);done();logRecv(m);NET.toast('💰',`${m.from} sent you ${m.amount} coins!`,m.note||'',[['Thanks!',null]])}
 else if(m.type==='gift'){done();logRecv(m);try{const t=JSON.parse(localStorage.getItem('jojoTown')||'{}');(t.gifts=t.gifts||[]).push({g:m.gift,from:m.from,ts:m.ts});localStorage.setItem('jojoTown',JSON.stringify(t))}catch(e){}NET.toast('🎁',`${m.from} sent you ${GIFTS[m.gift]||'a gift'}!`,m.note||'',[['Aww',null]])}
 else if(m.type==='nudge'){done();if(stale)return;logRecv(m);NET.toast('👋',`${m.from} nudged you!`,m.game?`Come and play ${m.game} with me!`:'Come and play with me!',[['Go online',()=>location.href='online.html'],['Later',null,1]],12000)}
 else if(m.type==='invite'){done();if(stale)return;NET.toast('🎮',`${m.from} invited you to play ${m.game}!`,'Tap Join to play together.',[['Join',()=>location.href='online.html#room='+m.room],['No thanks',()=>NET.set('rooms/'+m.room+'/declined/'+id,true),1]],30000)}}
function logRecv(m){try{const t=JSON.parse(localStorage.getItem('jojoNetLog')||'[]');t.unshift({...m,at:Date.now()});localStorage.setItem('jojoNetLog',JSON.stringify(t.slice(0,30)))}catch(e){}}
function badge(){if(document.getElementById('netB')||/online\.html$/.test(location.pathname)||document.body.dataset.nonet)return;css();const b=document.createElement('button');b.id='netB';b.setAttribute('aria-label','Online: who is playing');b.innerHTML='<b></b><span>Online</span>';b.onclick=()=>location.href='online.html';document.body.appendChild(b);
 const off=NET.on('presence',p=>{const n=p?Object.keys(p).length:0;b.classList.toggle('on',connected);b.querySelector('span').textContent=connected?`${n} online`:'Offline'});
 const vis=()=>{const busy=document.body.classList.contains('noChat')||document.querySelector('#open:not(.hidden),#doors:not(.hidden),#jpWho,#talk:not(.off),#guide:not(.off),#how:not(.hidden),#ov:not(.hidden),#mcSheet.on,.ev:not(.hidden)');b.style.display=busy?'none':'';b.classList.toggle('on',connected)};vis();setInterval(vis,700)}

/* --- boot --- */
(async()=>{try{const m=location.search.match(/mock=([^&]+)/)||(sessionStorage.getItem('jojoMock')?[0,sessionStorage.getItem('jojoMock')]:null);
 if(m){sessionStorage.setItem('jojoMock',decodeURIComponent(m[1]));backend=mockBackend(decodeURIComponent(m[1]))}else backend=await fbBackend()}
 catch(e){console.warn('Online features unavailable:',e);readyRes(false);return}
 readyRes(true);NET.backend=true;
 let started=false;const go=()=>{if(started||!(window.JP&&JP.unlocked()))return;started=true;start().catch(e=>console.error(e))};addEventListener('jojo-unlocked',go);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
})();
