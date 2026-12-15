/* ================= JoJo's Town: who's playing? =================
   Up to MAX people can have their own saved game on this phone.
   Joseph is the owner. Everyone else is a guest with their own coins,
   look and progress. Saves live in localStorage on this device only. */
(function(){
const MAX=7, OWNER='Joseph', DBK='jojoPlayers';
const KEYS=['jojoTown','jojoCafe','jojoLeb','jojoTravel','jojoLibToured','jips-three-letters-v1','jojoStadium'];
/* Family in the "Someone new?" dropdown. full = the name shown (they can change it).
   hi = Malvika's first line to them. Edit the words between the quotes to change anything. */
const FAMILY=[
 {k:'Paul',full:'Paul Simpson',r:'Dad',hi:"Paul! Joseph's dad. I've heard a lot about you, mostly about Pompey. You'll love the stadium.",L:{skin:'#f1c6a8',hair:'#3a2a1a',hs:'short',top:'shirt',topC:'#5a6a8a',legs:'jeans',shoes:'black',brows:true}},
 {k:'Caroline',full:'Caroline Simpson',r:'Mum',hi:"Caroline! Joseph's mum. Thank you for raising someone so lovely. I'll take it from here. Kidding. Mostly.",L:{skin:'#f4d6c4',hair:'#d8b878',hs:'long',top:'jumper',topC:'#c8465e',legs:'black',shoes:'white'}},
 {k:'Ian',full:'Ian Forbes',r:'Grandad',hi:'Grandad Ian! What an honour. Joseph is so proud of you.',L:{skin:'#f1d0b8',hair:'#c8c8c8',hs:'short',top:'shirt',topC:'#1a2f5a',legs:'black',shoes:'black',hat:'navy',navy:true}},
 {k:'Sally',full:'Sally Forbes',r:'Granny',hi:'Granny Sally! Joseph is so lucky to have you. Make yourself at home.',L:{skin:'#f4d6c4',hair:'#eeeeee',hs:'bob',top:'jumper',topC:'#c8465e',legs:'black',shoes:'black'}},
 {k:'Peter',full:'Peter Simpson',r:'Grandpa',hi:"Grandpa Peter! Welcome. Don't worry, you can't break anything in here. I've checked.",L:{skin:'#f1d0b8',hair:'#cfcfcf',hs:'bald',top:'jumper',topC:'#3a5a4a',legs:'grey',shoes:'black',glasses:'square'}},
 {k:'Pauline',full:'Pauline Simpson',r:'Grandma',hi:"Grandma Pauline! Welcome. If Peter gets lost in here, I'll send him straight back to you.",L:{skin:'#f4d6c4',hair:'#e8e2d8',hs:'bun',top:'jumper',topC:'#8a6aa8',legs:'black',shoes:'black',glasses:'round'}},
 {k:'Nicola',full:'Nicola Gillam',r:'Auntie',hi:"Auntie Nicola! Welcome to Joseph's town. It's lovely to have you here.",L:{skin:'#f4d6c4',hair:'#8a5a2a',hs:'bob',top:'jumper',topC:'#2a8a8a',legs:'jeans',shoes:'white'}},
 {k:'Chris',full:'Chris Gillam',r:'Uncle',hi:'Uncle Chris! Welcome. Fancy a go at the penalties against Southampton?',L:{skin:'#e8c0a0',hair:'#2a1a10',hs:'short',top:'tee',topC:'#2b2b3a',legs:'jeans',shoes:'black',beard:'stubble'}},
 {k:'Ruben',full:'Ruben Gillam',r:'Cousin',hi:'Ruben! Welcome, cousin. The café games are waiting for you.',L:{skin:'#f4d6c4',hair:'#e0b060',hs:'curly',top:'tee',topC:'#f2e06b',legs:'jeans',shoes:'white'}},
 {k:'Esme',full:'Esme Gillam',r:'Cousin',hi:"Esme! Welcome, cousin. It's lovely to have you here.",L:{skin:'#f4d6c4',hair:'#d8b070',hs:'bun',top:'jumper',topC:'#f3f0ea',legs:'black',shoes:'white'}},
 {k:'George',full:'George Simpson',r:'Brother',hi:'George! The little brother. Try not to beat Joseph at everything, it upsets him.',L:{skin:'#f4d6c4',hair:'#d8b070',hs:'quiff',top:'hoodie',topC:'#2b2b3a',legs:'black',shoes:'white'}},
 {k:'Edward',full:'Edward Simpson',r:'Brother',hi:"Eddie! I'll read everything out loud for you, so you can just listen and tap. Easy.",L:{skin:'#f4d6c4',hair:'#7a5a3a',hs:'quiff',top:'hoodie',topC:'#9fb8d8',legs:'grey',shoes:'white'}}];
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
function db(){let d=null;try{d=JSON.parse(ls.get(DBK)||'null')}catch(e){}if(!d||!d.list){d={active:OWNER,list:[{name:OWNER,owner:true,created:Date.now()}],data:{}};ls.set(DBK,JSON.stringify(d))}return d}
function put(d){ls.set(DBK,JSON.stringify(d))}
function snap(){const o={};KEYS.forEach(k=>{const v=ls.get(k);if(v!=null)o[k]=v});return o}
function load(o){KEYS.forEach(k=>{if(o&&o[k]!=null)ls.set(k,o[k]);else ls.del(k)})}
function ownerTown(d){const src=d.active===OWNER?ls.get('jojoTown'):(d.data[OWNER]||{}).jojoTown;let t={};try{t=JSON.parse(src||'{}')}catch(e){}['coins','look','met2','coinTour','last'].forEach(k=>delete t[k]);t.coins=20;return t}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const famOf=n=>{const p=db().list.find(x=>x.name===n);const k=p&&p.fk;return k?FAMILY.find(f=>f.k===k):null};
function hsh(name,pin){let x=2166136261>>>0;const t='jojo|'+String(name).toLowerCase()+'|'+pin;for(let k=0;k<t.length;k++){x^=t.charCodeAt(k);x=Math.imul(x,16777619)>>>0}return x.toString(36)}
const ss={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}},del:k=>{try{sessionStorage.removeItem(k)}catch(e){}}};
const goHome=()=>{location.href='index.html';setTimeout(()=>location.reload(),50)};
const JP=window.JP={MAX,OWNER,
 name(){return db().active},
 guest(){return db().active!==OWNER},
 players(){return db().list},
 FAMILY,fam:famOf,
 call(name){return name||db().active},
 hasPin(name){const p=db().list.find(x=>x.name===name);return !!(p&&p.pin)},
 checkPin(name,pin){const p=db().list.find(x=>x.name===name);return !!(p&&p.pin&&p.pin===hsh(name,pin))},
 setPin(name,pin){const d=db();d.list.forEach(p=>{if(p.name===name){p.pin=pin?hsh(name,pin):undefined;if(pin&&p.online)p.newPin=true}});put(d)},
 pinHash(name){const p=db().list.find(x=>x.name===name);return p&&p.pin||null},hashOf:(name,pin)=>hsh(name,pin),
 seat(name){return db().list.find(x=>x.name===name)||null},
 patchSeat(name,o){const d=db();d.list.forEach(p=>{if(p.name===name)Object.assign(p,o)});put(d)},
 unlocked(){return ss.get('jpOk')===db().active},
 switchTo(name,hash='#play'){const d=db();ss.set('jpOk',name);if(name===d.active){return}d.data[d.active]=snap();load(d.data[name]||{});delete d.data[name];d.active=name;d.list.forEach(p=>{if(p.name===name)p.last=Date.now()});put(d);location.href='index.html'+hash;setTimeout(()=>location.reload(),50)},
 checkName(raw){const name=String(raw||'').trim().replace(/\s+/g,' ').slice(0,20);const d=db();if(!name)return ['','Type a name first.'];if(d.list.some(p=>p.name.toLowerCase()===name.toLowerCase()))return [name,`${name} already has a seat.`];if(d.list.length>=MAX)return [name,`The town is full: ${MAX} players max. Joseph can remove someone in Manage players.`];return [name,'']},
 add(raw,fk){const [name,err]=JP.checkName(raw);if(err)return err;const d=db();const t=ownerTown(d);const f=fk?FAMILY.find(x=>x.k===fk):null;if(f){t.look={skin:'#f4d6c4',eyes:'#4a3a2a',brows:true,glasses:'none',beard:'none',shoes:'white',hat:'none',...f.L};if(f.k==='Edward')t.readAll=true}d.data[name]={jojoTown:JSON.stringify(t)};d.list.push({name,created:Date.now(),fam:f?f.r:undefined,fk:f?f.k:undefined});put(d);return ''},
 remove(name){const d=db();if(name===OWNER)return;if(d.active===name){load(d.data[OWNER]||{});delete d.data[OWNER];d.active=OWNER;ss.del('jpOk')}delete d.data[name];d.list=d.list.filter(p=>p.name!==name);put(d)},
 restart(name,clearPin){const d=db();let fresh={};if(name!==OWNER){const t=ownerTown(d);const f=famOf(name);if(f){t.look={skin:'#f4d6c4',eyes:'#4a3a2a',brows:true,glasses:'none',beard:'none',shoes:'white',hat:'none',...f.L};if(f.k==='Edward')t.readAll=true}fresh={jojoTown:JSON.stringify(t)}}if(d.active===name){load(fresh)}else d.data[name]=fresh;if(clearPin)d.list.forEach(p=>{if(p.name===name)delete p.pin});put(d)},
 resetAll(){KEYS.forEach(ls.del);ls.del(DBK);ls.del('jojoGameNight');ss.del('jpOk')},
 look(name){const d=db();const src=name===d.active?ls.get('jojoTown'):(d.data[name]||{}).jojoTown;try{return (JSON.parse(src||'{}')).look||null}catch(e){return null}},
 coins(name){const d=db();const src=name===d.active?ls.get('jojoTown'):(d.data[name]||{}).jojoTown;try{const c=JSON.parse(src||'{}').coins;return typeof c==='number'?c:20}catch(e){return 20}},
 /* the picker. onSame(): called when the person unlocks whoever is already active */
 show(onSame,opts={}){injectCSS();let el=document.getElementById('jpWho');if(!el){el=document.createElement('div');el.id='jpWho';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',"Who's playing?");document.body.appendChild(el)}
  let pendFk='',manage=false,arm='',view='list',pv=null,code='',tmp='',fails={},lockUntil=0;
  const say=t=>{try{if(window.VOX&&VOX.readAll&&VOX.readAll())VOX.say(t,'Malvika')}catch(e){}};
  const avatar=(cv,name,owner)=>{const c=cv.getContext('2d');c.fillStyle=owner?'#f6e2b8':'#e8e0f4';c.fillRect(0,0,cv.width,cv.height);if(typeof drawPerson==='function'){const L=JP.look(name)||{skin:'#f4d6c4',hair:'#4a3020',hs:owner?'wavy':'short',top:owner?'puffer':'hoodie',topC:owner?'#17171c':'#8a8f98',legs:'jeans',shoes:'white',brows:true};try{drawPerson(c,cv.width/2,cv.height-4,{...L,mood:'happy'},cv.width/53)}catch(e){}}else{c.fillStyle='#7a2f3a';c.font=`700 ${cv.width*.4}px Fraunces,serif`;c.textAlign='center';c.fillText((name||'?')[0],cv.width/2,cv.height*.6)}};
  const done=name=>{ss.set('jpOk',name);if(name===db().active){try{window.dispatchEvent(new Event('jojo-unlocked'))}catch(e){};document.removeEventListener('keydown',keys);el.remove();onSame&&onSame()}else JP.switchTo(name)};
  /* pin pad: pv={name,mode:'enter'|'create'|'confirm'|'owner',isNew} */
  const pinView=(msg='')=>{const owner=pv.name===OWNER;const T={enter:[`Hi ${JP.call(pv.name)}!`,'Enter your 6-digit code.'],owner:['Joseph only 🔒','Only Joseph can manage players. Joseph, enter your code.'],online:[`Welcome back, ${pv.name}!`,'This name already has an account online. Enter its 6-digit code to play on this phone.'],create:[pv.isNew?`Welcome, ${JP.call(pv.name)}!`:`Hi ${JP.call(pv.name)}!`,'Choose a 6-digit code. You’ll need it every time you play, so pick one you’ll remember.'],confirm:['Type it again','Enter the same 6 digits again to confirm.']}[pv.mode];
   const lk=Date.now()<lockUntil;
   el.innerHTML=`<div class="jpStars"></div><div class="jpCard jpPinC"><canvas class="jpAv" width="120" height="150"></canvas><div class="jpH"><b>${esc(T[0])}</b><small>${esc(T[1])}</small></div>
    <div class="jpDots" aria-label="${code.length} of 6 digits entered">${[0,1,2,3,4,5].map(k=>`<i class="${k<code.length?'f':''}"></i>`).join('')}</div>
    <div class="jpMsg" role="status">${esc(lk?`Too many wrong tries. Wait ${Math.ceil((lockUntil-Date.now())/1000)} seconds.`:msg)}</div>
    <div class="jpPad">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<span></span>':`<button class="jpK" data-k="${k}" ${lk?'disabled':''} aria-label="${k==='⌫'?'Delete':k}">${k}</button>`).join('')}</div>
    <div class="jpRow">${pv.mode==='enter'?`<button class="jpBtn lt" id="jpForgot">Forgot your code?</button>`:''}<button class="jpBtn lt" id="jpBack">Back</button></div></div>`;
   avatar(el.querySelector('.jpAv'),pv.mode==='owner'?OWNER:pv.name,pv.mode==='owner'||owner);
   el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>press(b.dataset.k));
   el.querySelector('#jpBack').onclick=()=>{view='list';code='';tmp='';draw()};
   const f=el.querySelector('#jpForgot');if(f)f.onclick=()=>{view='forgot';arm='';code='';draw()};
   if(msg)say(msg)};
  const press=k=>{if(Date.now()<lockUntil)return;if(k==='⌫'){code=code.slice(0,-1);return pinView()}if(code.length>=6)return;code+=k;if(code.length<6)return pinView();setTimeout(submit,150);pinView()};
  const submit=()=>{const c=code;code='';
   if(pv.mode==='enter'||pv.mode==='owner'){const who=pv.mode==='owner'?OWNER:pv.name;if(JP.checkPin(who,c)){fails[who]=0;if(pv.mode==='owner'){manage=true;view='list';return draw('Manage mode is on.')}return done(who)}
    fails[who]=(fails[who]||0)+1;if(fails[who]>=5){fails[who]=0;lockUntil=Date.now()+30000;setTimeout(()=>{if(view==='pin')pinView()},30200)}el.querySelector('.jpDots')&&el.querySelector('.jpDots').classList.add('shake');return setTimeout(()=>pinView('That’s not the right code. Try again.'),350)}
   if(pv.mode==='online'){if(hsh(pv.name,c)!==pv.rec.pin){el.querySelector('.jpDots')&&el.querySelector('.jpDots').classList.add('shake');return setTimeout(()=>pinView('That\u2019s not the right code. Forgot it? Ask Joseph to restart you.'),350)}
    const err=JP.add(pv.name,pendFk||pv.rec.fk||'');if(err){view='list';return draw(err)}const d=db();d.list.forEach(p=>{if(p.name===pv.name){p.pin=pv.rec.pin;p.online=true;if(pv.rec.resetAt)p.resetSeen=pv.rec.resetAt;if(pv.save)p.syncTs=pv.save.ts}});if(pv.save&&pv.save.data)d.data[pv.name]=pv.save.data;put(d);return done(pv.name)}
   if(pv.mode==='create'){tmp=c;pv.mode='confirm';return pinView()}
   if(pv.mode==='confirm'){if(c!==tmp){tmp='';pv.mode='create';return pinView('The two codes didn’t match. Choose your code again.')}
    if(pv.isNew){const err=JP.add(pv.name,pendFk);if(err){view='list';return draw(err)}}JP.setPin(pv.name,c);tmp='';return done(pv.name)}};
  const keys=e=>{if(view!=='pin')return;if(/^[0-9]$/.test(e.key)){e.preventDefault();press(e.key)}else if(e.key==='Backspace'){e.preventDefault();press('⌫')}};
  document.addEventListener('keydown',keys);
  const forgotView=()=>{const owner=(pv.mode==='owner'?OWNER:pv.name)===OWNER;const name=owner?OWNER:pv.name;
   el.innerHTML=`<div class="jpStars"></div><div class="jpCard"><div class="jpH"><b>Forgot ${owner?'Joseph’s':'your'} code?</b></div>
    <div class="jpManage">${owner?`<p><b>Joseph, the only way back in is to reset the whole town.</b> Every player is removed and every game is erased, including yours. You’ll start again from day one and choose a new code.</p>`:`<p><b>${esc(name)}, you can start your own game again with a new code.</b> Your coins, look and progress will be wiped. Joseph’s game and everyone else’s stay exactly as they are.</p>`}</div>
    <div class="jpRow"><button class="jpBtn red" id="jpDoF">${arm==='f'?(owner?'Tap again: erase EVERYTHING':'Tap again to confirm'):(owner?'Reset the whole town':'Start my game again')}</button></div>
    <div class="jpRow"><button class="jpBtn lt" id="jpBack">Back</button></div></div>`;
   say(el.querySelector('.jpManage').textContent);
   el.querySelector('#jpBack').onclick=()=>{view='pin';arm='';pinView()};
   el.querySelector('#jpDoF').onclick=()=>{if(arm!=='f'){arm='f';return forgotView()}arm='';
    if(owner){JP.resetAll();try{localStorage.setItem('jojoWipeOnline','1')}catch(e){}goHome();return}
    JP.restart(name,true);pv={name,mode:'create'};view='pin';code='';pinView(`${name}’s game has been reset. Choose a new code.`)}};
  const openPin=(name,mode,isNew)=>{pv={name,mode,isNew};view='pin';code='';tmp='';pinView()};
  const draw=(msg='')=>{if(view==='pin')return pinView(msg);if(view==='forgot')return forgotView();
   const d=db();const list=d.list;
   el.innerHTML=`<div class="jpStars"></div><div class="jpCard">
    <div class="jpH"><b>Who's playing?</b><small>${list.length} of ${MAX} seats taken · tap your name and enter your code</small></div>
    <div class="jpGrid">${list.map(p=>`<button class="jpP${p.name===d.active?' on':''}" data-p="${esc(p.name)}" aria-label="Play as ${esc(p.name)}"><canvas width="160" height="200"></canvas><b>${esc(JP.call(p.name))}</b><small>${p.owner?'♛ Owner':esc(p.fam||'Guest')} · ${JP.coins(p.name)} coins${p.pin?' · 🔒':''}</small>${manage&&!p.owner?`<span class="jpX" data-rm="${esc(p.name)}" role="button" aria-label="Remove ${esc(p.name)}">✕</span>`:''}</button>`).join('')}
     ${list.length<MAX&&!manage?`<div class="jpNew"><label for="jpFam">Someone new?</label><select id="jpFam"><option value="">Who are you?</option>${FAMILY.filter(f=>!list.some(p=>p.fk===f.k)).map(f=>`<option value="${f.k}">${esc(f.full)}</option>`).join('')}<option value="__other">Someone else…</option></select><label class="jpSm hid" for="jpName" id="jpNL">Your name (change it if you like)</label><input id="jpName" maxlength="20" placeholder="Type your name" autocomplete="off" class="hid"><button class="jpBtn gd" id="jpAdd">Add player</button></div>`:''}</div>
    <div class="jpMsg" role="status">${esc(msg)}</div>
    ${manage?`<div class="jpManage"><p><b>♛ Joseph’s controls.</b> ✕ removes a player. Restart wipes one person’s coins, look and progress, and they choose a new code next time. Reset clears the whole town, every player, back to day one.</p><div class="jpRow">${list.map(p=>`<button class="jpBtn lt" data-rs="${esc(p.name)}">${arm==='rs:'+p.name?'Tap again to confirm':'Restart '+esc(p.name)}</button>`).join('')}</div><div class="jpRow"><button class="jpBtn red" id="jpReset">${arm==='all'?'Tap again: erase EVERYTHING':'Reset the whole town'}</button></div></div>`:''}
    <div class="jpRow"><button class="jpBtn lt" id="jpMan">${manage?'Done':'♛ Manage players'}</button>${opts.closable?'<button class="jpBtn lt" id="jpClose">Back to town</button>':''}</div>
   </div>`;
   el.querySelectorAll('.jpP canvas').forEach((cv,k)=>avatar(cv,list[k].name,list[k].owner));
   el.querySelectorAll('[data-p]').forEach(b=>b.onclick=e=>{if(e.target.closest('[data-rm]'))return;if(manage)return;const n=b.dataset.p;
    if(n===db().active&&JP.unlocked()){document.removeEventListener('keydown',keys);el.remove();onSame&&onSame();return}
    openPin(n,JP.hasPin(n)?'enter':'create',false)});
   el.querySelectorAll('[data-rm]').forEach(x=>x.onclick=e=>{e.stopPropagation();const n=x.dataset.rm;if(arm!=='rm:'+n){arm='rm:'+n;draw(`Tap ✕ again to remove ${n} and their saved game.`);return}const wasActive=db().active===n;JP.remove(n);arm='';if(wasActive){goHome();return}draw(`${n} has left the town.`)});
   el.querySelectorAll('[data-rs]').forEach(x=>x.onclick=()=>{const n=x.dataset.rs;if(arm!=='rs:'+n){arm='rs:'+n;draw();return}const wasActive=db().active===n;if(n===OWNER){JP.restart(n,false)}else JP.restart(n,true);arm='';if(wasActive&&n!==OWNER){ss.del('jpOk');goHome();return}if(wasActive){goHome();return}draw(n===OWNER?'Your game starts again from scratch. Your code stays the same.':`${n} starts again from scratch and will choose a new code.`)});
   const rs=el.querySelector('#jpReset');if(rs)rs.onclick=()=>{if(arm!=='all'){arm='all';draw();return}JP.resetAll();goHome()};
   el.querySelector('#jpMan').onclick=()=>{if(manage){manage=false;arm='';return draw()}
    if(db().active===OWNER&&JP.unlocked()){manage=true;arm='';return draw()}
    if(!JP.hasPin(OWNER))return draw('Joseph needs to set up his code first. Joseph, tap your name.');
    openPin(OWNER,'owner',false)};
   const cl=el.querySelector('#jpClose');if(cl)cl.onclick=()=>{document.removeEventListener('keydown',keys);el.remove()};
   const add=el.querySelector('#jpAdd');if(add){const inp=el.querySelector('#jpName'),sel=el.querySelector('#jpFam');sel.onchange=()=>{const f=FAMILY.find(x=>x.k===sel.value);inp.value=f?f.full:'';inp.classList.toggle('hid',!sel.value);el.querySelector('#jpNL').classList.toggle('hid',!sel.value);if(sel.value==='__other')inp.focus()};const go=()=>{if(!sel.value)return draw('Choose your name from the list first.');const fk=sel.value==='__other'?'':sel.value;const [name,err]=JP.checkName(inp.value);if(err){draw(err);return}pendFk=fk;const N=window.NET;if(N&&N.backend){draw('Checking\u2026');let fin=false;const fall=setTimeout(()=>{if(!fin){fin=true;openPin(name,'create',true)}},3000);
     N.get('players/'+N.idOf(name)).then(async rec=>{if(fin)return;fin=true;clearTimeout(fall);if(rec&&rec.pin){const save=await N.get('saves/'+N.idOf(name));pv={name,mode:'online',isNew:true,rec,save};view='pin';code='';pinView()}else openPin(name,'create',true)}).catch(()=>{if(!fin){fin=true;openPin(name,'create',true)}})}
    else openPin(name,'create',true)};add.onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()}}};
  draw()}
};
/* guard: nobody gets into a saved game without that player's code (once per visit) */
(function guard(){if(JP.unlocked())return;const home=/(^|\/)(index\.html)?$/.test(location.pathname);
 if(home){if(location.hash==='#back'||location.hash==='#play'){try{history.replaceState(null,'',location.pathname)}catch(e){}}}
 else location.replace('index.html')})();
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
#jpWho .hid{display:none}#jpWho .jpSm{font:800 12px Nunito,sans-serif!important;color:#8a7a6a!important;text-align:left!important}#jpWho select{border:2px solid #e0cfb4;border-radius:12px;padding:10px;font:800 15px Nunito,sans-serif;width:100%;background:#fff;color:#2b2230}
#jpWho input{border:2px solid #e0cfb4;border-radius:12px;padding:10px;font:800 15px Nunito,sans-serif;width:100%;background:#fff;color:#2b2230}
#jpWho .jpBtn{border:0;border-radius:999px;padding:10px 14px;min-height:44px;font:900 14px Nunito,sans-serif;cursor:pointer}
#jpWho .jpBtn.gd{background:#f2c46b;color:#3a2550}#jpWho .jpBtn.lt{background:#efe4cf;color:#7a2f3a}#jpWho .jpBtn.red{background:#c8463a;color:#fff}
#jpWho .jpRow{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#jpWho .jpRow .jpBtn{flex:1;min-width:120px}
#jpWho .jpMsg{min-height:20px;text-align:center;font:800 13.5px Nunito,sans-serif;color:#7a2f3a;margin-top:8px}
#jpWho .jpPinC{text-align:center;max-width:380px}#jpWho .jpAv{width:80px;height:100px;border-radius:16px;display:block;margin:0 auto 6px}
#jpWho .jpDots{display:flex;justify-content:center;gap:12px;margin:10px 0 2px}#jpWho .jpDots i{width:16px;height:16px;border-radius:50%;border:2.5px solid #7a2f3a}#jpWho .jpDots i.f{background:#7a2f3a}
#jpWho .jpDots.shake{animation:jpSh .35s}@keyframes jpSh{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
#jpWho .jpPad{display:grid;grid-template-columns:repeat(3,72px);gap:10px;justify-content:center;margin:8px 0}#jpWho .jpK{height:60px;border:0;border-radius:18px;background:#fff;box-shadow:0 3px 0 #e6d6bd;font:700 24px Fraunces,serif;color:#2b2230;cursor:pointer}#jpWho .jpK:active{transform:translateY(2px);box-shadow:0 1px 0 #e6d6bd}#jpWho .jpK:disabled{opacity:.4}
#jpWho .jpManage{background:#f3e9d6;border-radius:14px;padding:10px;margin-top:8px;font:700 13px Nunito,sans-serif;color:#5a4a40}#jpWho .jpManage p{margin:0}`;document.head.appendChild(s)}
db();
})();
