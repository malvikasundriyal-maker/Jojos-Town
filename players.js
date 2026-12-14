/* ================= JoJo's Town: who's playing? =================
   Up to MAX people can have their own saved game on this phone.
   Joseph is the owner. Everyone else is a guest with their own coins,
   look and progress. Saves live in localStorage on this device only. */
(function(){
const MAX=5, OWNER='Joseph', DBK='jojoPlayers';
const KEYS=['jojoTown','jojoCafe','jojoLeb','jojoTravel','jojoLibToured','jips-three-letters-v1','jojoStadium'];
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
function db(){let d=null;try{d=JSON.parse(ls.get(DBK)||'null')}catch(e){}if(!d||!d.list){d={active:OWNER,list:[{name:OWNER,owner:true,created:Date.now()}],data:{}};ls.set(DBK,JSON.stringify(d))}return d}
function put(d){ls.set(DBK,JSON.stringify(d))}
function snap(){const o={};KEYS.forEach(k=>{const v=ls.get(k);if(v!=null)o[k]=v});return o}
function load(o){KEYS.forEach(k=>{if(o&&o[k]!=null)ls.set(k,o[k]);else ls.del(k)})}
function ownerTown(d){const src=d.active===OWNER?ls.get('jojoTown'):(d.data[OWNER]||{}).jojoTown;let t={};try{t=JSON.parse(src||'{}')}catch(e){}['coins','look','met2','coinTour','last'].forEach(k=>delete t[k]);t.coins=20;return t}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const JP=window.JP={MAX,OWNER,
 name(){return db().active},
 guest(){return db().active!==OWNER},
 players(){return db().list},
 switchTo(name,hash='#play'){const d=db();if(name===d.active){return}d.data[d.active]=snap();load(d.data[name]||{});delete d.data[name];d.active=name;d.list.forEach(p=>{if(p.name===name)p.last=Date.now()});put(d);location.href='index.html'+hash;setTimeout(()=>location.reload(),50)},
 add(raw){const name=String(raw||'').trim().replace(/\s+/g,' ').slice(0,16);const d=db();if(!name)return 'Type a name first.';if(d.list.some(p=>p.name.toLowerCase()===name.toLowerCase()))return `${name} already has a seat.`;if(d.list.length>=MAX)return `The town is full: ${MAX} players max. Remove someone first.`;d.data[name]={jojoTown:JSON.stringify(ownerTown(d))};d.list.push({name,created:Date.now()});put(d);return ''},
 remove(name){const d=db();if(name===OWNER)return;if(d.active===name){load(d.data[OWNER]||{});delete d.data[OWNER];d.active=OWNER}delete d.data[name];d.list=d.list.filter(p=>p.name!==name);put(d)},
 restart(name){const d=db();const fresh=name===OWNER?{}:{jojoTown:JSON.stringify(ownerTown(d))};if(d.active===name){load(fresh)}else d.data[name]=fresh;put(d)},
 resetAll(){KEYS.forEach(ls.del);ls.del(DBK)},
 look(name){const d=db();const src=name===d.active?ls.get('jojoTown'):(d.data[name]||{}).jojoTown;try{return (JSON.parse(src||'{}')).look||null}catch(e){return null}},
 coins(name){const d=db();const src=name===d.active?ls.get('jojoTown'):(d.data[name]||{}).jojoTown;try{const c=JSON.parse(src||'{}').coins;return typeof c==='number'?c:20}catch(e){return 20}},
 /* the picker. onSame(): called when the person picks whoever is already active */
 show(onSame,opts={}){injectCSS();let el=document.getElementById('jpWho');if(!el){el=document.createElement('div');el.id='jpWho';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',"Who's playing?");document.body.appendChild(el)}
  let manage=false,arm='';
  const draw=(msg='')=>{const d=db();const list=d.list;
   el.innerHTML=`<div class="jpStars"></div><div class="jpCard">
    <div class="jpH"><b>Who's playing?</b><small>${list.length} of ${MAX} seats taken in this town</small></div>
    <div class="jpGrid">${list.map(p=>`<button class="jpP${p.name===d.active?' on':''}" data-p="${esc(p.name)}" aria-label="Play as ${esc(p.name)}"><canvas width="160" height="200"></canvas><b>${esc(p.name)}</b><small>${p.owner?'♛ Owner':'Guest'} · ${JP.coins(p.name)} coins</small>${manage&&!p.owner?`<span class="jpX" data-rm="${esc(p.name)}" role="button" aria-label="Remove ${esc(p.name)}">✕</span>`:''}</button>`).join('')}
     ${list.length<MAX?`<div class="jpNew"><label for="jpName">Someone new?</label><input id="jpName" maxlength="16" placeholder="Their name, e.g. Eddie" autocomplete="off"><button class="jpBtn gd" id="jpAdd">Add player</button></div>`:''}</div>
    <div class="jpMsg" role="status">${esc(msg)}</div>
    ${manage?`<div class="jpManage"><p>Restart wipes one person's coins, look and progress. Reset clears the whole town, every player, back to day one.</p><div class="jpRow">${list.map(p=>`<button class="jpBtn lt" data-rs="${esc(p.name)}">${arm==='rs:'+p.name?'Tap again to confirm':'Restart '+esc(p.name)}</button>`).join('')}</div><div class="jpRow"><button class="jpBtn red" id="jpReset">${arm==='all'?'Tap again: erase EVERYTHING':'Reset the whole town'}</button></div></div>`:''}
    <div class="jpRow"><button class="jpBtn lt" id="jpMan">${manage?'Done':'Manage players'}</button>${opts.closable?'<button class="jpBtn lt" id="jpClose">Back to town</button>':''}</div>
   </div>`;
   el.querySelectorAll('.jpP canvas').forEach((cv,k)=>{const p=list[k];const c=cv.getContext('2d');c.fillStyle=p.owner?'#f6e2b8':'#e8e0f4';c.fillRect(0,0,160,200);if(typeof drawPerson==='function'){const L=JP.look(p.name)||{skin:'#f4d6c4',hair:'#4a3020',hs:p.owner?'wavy':'short',top:p.owner?'puffer':'hoodie',topC:p.owner?'#17171c':'#8a8f98',legs:'jeans',shoes:'white',brows:true};try{drawPerson(c,80,196,{...L,mood:'happy'},3)}catch(e){}}else{c.fillStyle='#7a2f3a';c.font='700 64px Fraunces,serif';c.textAlign='center';c.fillText(p.name[0],80,120)}});
   el.querySelectorAll('[data-p]').forEach(b=>b.onclick=e=>{if(e.target.closest('[data-rm]'))return;const n=b.dataset.p;if(manage)return;if(n===db().active){el.remove();onSame&&onSame()}else{b.classList.add('on');JP.switchTo(n)}});
   el.querySelectorAll('[data-rm]').forEach(x=>x.onclick=e=>{e.stopPropagation();const n=x.dataset.rm;if(arm!=='rm:'+n){arm='rm:'+n;draw(`Tap ✕ again to remove ${n} and their saved game.`);return}const wasActive=db().active===n;JP.remove(n);arm='';if(wasActive){location.href='index.html';setTimeout(()=>location.reload(),50);return}draw(`${n} has left the town.`)});
   el.querySelectorAll('[data-rs]').forEach(x=>x.onclick=()=>{const n=x.dataset.rs;if(arm!=='rs:'+n){arm='rs:'+n;draw();return}const wasActive=db().active===n;JP.restart(n);arm='';if(wasActive){location.href='index.html';setTimeout(()=>location.reload(),50);return}draw(`${n} starts again from scratch.`)});
   const rs=el.querySelector('#jpReset');if(rs)rs.onclick=()=>{if(arm!=='all'){arm='all';draw();return}JP.resetAll();location.href='index.html';setTimeout(()=>location.reload(),50)};
   el.querySelector('#jpMan').onclick=()=>{manage=!manage;arm='';draw()};
   const cl=el.querySelector('#jpClose');if(cl)cl.onclick=()=>el.remove();
   const add=el.querySelector('#jpAdd');if(add){const inp=el.querySelector('#jpName');const go=()=>{const v=inp.value.trim();const err=JP.add(v);if(err){draw(err);return}JP.switchTo(db().list[db().list.length-1].name)};add.onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()}}};
  draw()}
};
function injectCSS(){if(document.getElementById('jpCSS'))return;const s=document.createElement('style');s.id='jpCSS';s.textContent=`
#jpWho{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:14px;background:radial-gradient(circle at 50% 20%,#3a2550,#140c1c 70%);overflow-y:auto}
#jpWho .jpStars{position:fixed;inset:0;pointer-events:none;background-image:radial-gradient(2px 2px at 20% 30%,#fff8,transparent),radial-gradient(2px 2px at 70% 15%,#fff6,transparent),radial-gradient(1.5px 1.5px at 40% 70%,#fff7,transparent),radial-gradient(2px 2px at 85% 60%,#fff5,transparent),radial-gradient(1.5px 1.5px at 10% 85%,#fff6,transparent)}
#jpWho .jpCard{position:relative;width:min(520px,100%);background:#fbf4e6;color:#2b2230;border-radius:24px;padding:18px 14px;box-shadow:0 20px 50px rgba(0,0,0,.5);margin:auto}
#jpWho .jpH{text-align:center;margin-bottom:10px}#jpWho .jpH b{display:block;font:700 28px Fraunces,serif;color:#7a2f3a}#jpWho .jpH small{font:800 13px Nunito,sans-serif;color:#8a7a6a}
#jpWho .jpGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
#jpWho .jpP{position:relative;border:0;border-radius:18px;background:#fff;padding:8px;display:flex;flex-direction:column;align-items:center;gap:2px;box-shadow:0 4px 0 #e6d6bd;cursor:pointer;font-family:Nunito,sans-serif;color:#2b2230}
#jpWho .jpP.on{outline:3px solid #f2c46b}#jpWho .jpP canvas{width:100px;height:125px;border-radius:12px}
#jpWho .jpP b{font:700 18px Fraunces,serif}#jpWho .jpP small{font:800 11.5px Nunito,sans-serif;color:#8a7a6a}
#jpWho .jpX{position:absolute;top:6px;right:6px;width:30px;height:30px;border-radius:50%;background:#c8463a;color:#fff;display:grid;place-items:center;font-weight:900}
#jpWho .jpNew{border:2px dashed #d8c6a8;border-radius:18px;padding:10px;display:flex;flex-direction:column;gap:6px;justify-content:center;font-family:Nunito,sans-serif}
#jpWho .jpNew label{font:700 16px Fraunces,serif;color:#7a2f3a;text-align:center}
#jpWho input{border:2px solid #e0cfb4;border-radius:12px;padding:10px;font:800 15px Nunito,sans-serif;width:100%;background:#fff;color:#2b2230}
#jpWho .jpBtn{border:0;border-radius:999px;padding:10px 14px;min-height:44px;font:900 14px Nunito,sans-serif;cursor:pointer}
#jpWho .jpBtn.gd{background:#f2c46b;color:#3a2550}#jpWho .jpBtn.lt{background:#efe4cf;color:#7a2f3a}#jpWho .jpBtn.red{background:#c8463a;color:#fff}
#jpWho .jpRow{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#jpWho .jpRow .jpBtn{flex:1;min-width:120px}
#jpWho .jpMsg{min-height:20px;text-align:center;font:800 13.5px Nunito,sans-serif;color:#7a2f3a;margin-top:8px}
#jpWho .jpManage{background:#f3e9d6;border-radius:14px;padding:10px;margin-top:8px;font:700 13px Nunito,sans-serif;color:#5a4a40}#jpWho .jpManage p{margin:0}`;document.head.appendChild(s)}
db();
})();
