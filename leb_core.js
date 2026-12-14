/* ================= LEBANESE EXPRESS: CORE ================= */
const SHOP=(T.leb&&String(T.leb).trim())||'Lebanese Express';
$('shopName').textContent=SHOP;document.title=SHOP;
const INV0={chicken:70,lamb:70,beef:70,bread:30,dough:12,veg:160,sauce:900,cheese:40,toppings:160,chips:30,falafel:40,halloumi:24,rice:30,drinks:30,dessert:24};
const INVN={chicken:'Chicken',lamb:'Lamb',beef:'Beef',bread:'Bread',dough:'Pizza dough',veg:'Salad & veg',sauce:'Sauces',cheese:'Cheese',toppings:'Pizza toppings',chips:'Chips',falafel:'Falafel mix',halloumi:'Halloumi',rice:'Rice',drinks:'Drinks',dessert:'Desserts'};
const INVC={chicken:14,lamb:16,beef:16,bread:6,dough:7,veg:8,sauce:6,cheese:9,toppings:9,chips:5,falafel:6,halloumi:9,rice:4,drinks:7,dessert:9};
let L={day:1,tier:0,xp:0,ratings:[],inv:{...INV0},upg:[],decor:[],recipes:[],regulars:{},stats:{orders:0,perfect:0,revenue:0,lost:0,best:0},best:{},trophies:[],seen:{},mode:'competitive',ch:{}};
try{const s=JSON.parse(localStorage.getItem('jojoLeb')||'null');if(s)L={...L,...s,inv:{...INV0,...(s.inv||{})},stats:{...L.stats,...(s.stats||{})}}}catch(e){}
function save(){try{localStorage.setItem('jojoLeb',JSON.stringify(L));const t=JSON.parse(localStorage.getItem('jojoTown')||'{}');t.coins=coinsV;t.trophies=[...new Set([...(t.trophies||[]),...L.trophies])];localStorage.setItem('jojoTown',JSON.stringify(t))}catch(e){}}
function coins(n){coinsV=Math.max(0,Math.round(coinsV+n));$('coinN').textContent=coinsV;save();if(n>0)floatTxt('+'+Math.round(n))}
const lvl=()=>Math.min(40,1+Math.floor(L.xp/140));
const cosy=()=>L.mode==='cosy';
const has=u=>L.upg.includes(u);
const rating=()=>{const r=L.ratings.slice(-30);return r.length?r.reduce((a,b)=>a+b,0)/r.length:5};
const D=()=>cosy()?0:clamp((lvl()-1)/22,0,1);
const showNums=()=>cosy()||lvl()<5;
const tol=(base)=>base*(cosy()?1.6:clamp(1.2-D()*.6,.6,1.2));
function useInv(k,n=1){if((L.inv[k]||0)<n){outOf(k);return false}L.inv[k]-=n;return true}
let outT=0;function outOf(k){if(Date.now()-outT<4000)return;outT=Date.now();event2(`Out of ${INVN[k].toLowerCase()}!`,`You can call an emergency delivery now for ${INVC[k]*2} coins, or restock cheaper at the end of the day.`,[['Not now','lt'],[`Emergency delivery (${INVC[k]*2})`,'gd']],i=>{if(i){if(coinsV<INVC[k]*2){toast("You can't afford that. Shocking financial management.");return}coins(-INVC[k]*2);L.inv[k]=INV0[k];save();renderAll()}})}
function waste(n=1){if(SH)SH.waste+=n}

/* ================= MENU ================= */
const MENU={
 'Chicken shawarma':{k:'wrap',meat:['chicken'],p:7.5,t:0},
 'Lamb shawarma':{k:'wrap',meat:['lamb'],p:8.5,t:0},
 'Beef shawarma':{k:'wrap',meat:['beef'],p:8.5,t:0},
 'Mixed shawarma':{k:'wrap',meat:['chicken','lamb'],p:9,t:0},
 'Falafel wrap':{k:'wrap',prot:'falafel',p:6.5,t:0},
 'Halloumi wrap':{k:'wrap',prot:'halloumi',p:7,t:1},
 'Extra-large JoJo special':{k:'wrap',meat:['chicken','lamb','beef'],size:'XL',p:12.5,t:1},
 'Margherita':{k:'pizza',tops:[],p:9,t:0},
 'Pepperoni':{k:'pizza',tops:['pepperoni'],p:10.5,t:0},
 'Chicken shawarma pizza':{k:'pizza',tops:['chicken','onion','pepper'],p:12,t:1},
 'Spicy beef pizza':{k:'pizza',tops:['beef','chilli','onion'],p:12,t:1},
 'Vegetarian pizza':{k:'pizza',tops:['pepper','mushroom','olive','onion'],p:10.5,t:1},
 'Build your own pizza':{k:'pizza',byo:true,p:12,t:2},
 'Chicken and rice platter':{k:'platter',meat:['chicken'],p:11,t:1},
 'Mixed meat platter':{k:'platter',meat:['chicken','lamb','beef'],p:13.5,t:1},
 'Lebanese mixed grill':{k:'mgrill',p:15,t:2},
 'Regular chips':{k:'side',s:'chips',p:3,t:0},
 'Cheesy chips':{k:'side',s:'chips',tops:['cheese'],p:4,t:0},
 'Loaded shawarma fries':{k:'side',s:'chips',meat:['chicken'],tops:['cheese','garlic','chilli'],p:6.5,t:1},
 'Hummus and pita':{k:'side',s:'hummus',p:4.5,t:1},
 'Falafel':{k:'side',s:'falafel',p:4,t:0},
 'Garlic bread':{k:'side',s:'garlic bread',p:3.5,t:1},
 'Baklava':{k:'dessert',s:'baklava',p:3.5,t:1},
 'Chocolate cake':{k:'dessert',s:'cake',p:4,t:2},
 'Ice cream':{k:'dessert',s:'ice cream',p:3,t:2},
 'Ayran':{k:'drink',p:2,t:0},'Coca-Cola':{k:'drink',p:2,t:0},'Lemonade':{k:'drink',p:2,t:0}
};
const avail=k=>Object.entries(MENU).filter(([n,m])=>m.k===k&&m.t<=L.tier).map(([n])=>n);
const VEG={tomato:['Tomato','slices'],onion:['Onion','pinches'],lettuce:['Lettuce','pinches'],pickles:['Pickles','slices'],parsley:['Parsley','pinches'],chips:['Chips','handfuls'],cucumber:['Cucumber','slices'],turnip:['Pink turnip','slices']};
const SAU={garlic:'Garlic sauce',tahini:'Tahini',chilli:'Chilli sauce',ketchup:'Ketchup'};
const WD={chicken:{veg:{pickles:2,lettuce:2,chips:2},sauce:{garlic:20}},lamb:{veg:{tomato:2,onion:2,parsley:2,pickles:2},sauce:{tahini:20}},beef:{veg:{tomato:2,onion:2,parsley:2,pickles:2},sauce:{tahini:20}},falafel:{veg:{tomato:2,lettuce:2,pickles:2,turnip:2},sauce:{tahini:20}},halloumi:{veg:{tomato:2,lettuce:2,cucumber:2},sauce:{garlic:20}}};
const MEATN={chicken:'Chicken',lamb:'Lamb',beef:'Beef'};
const PSLICE={Regular:6,Large:9,XL:12};
const TOAST={none:'Not toasted',light:'Lightly toasted',toasted:'Toasted',crispy:'Extra crispy'};
const TOASTW={light:[22,42],toasted:[42,64],crispy:[64,82]};
const PTOP={pepperoni:'Pepperoni',chicken:'Shawarma chicken',beef:'Spicy beef',onion:'Red onion',pepper:'Green pepper',mushroom:'Mushroom',olive:'Black olive',chilli:'Jalapeño',sweetcorn:'Sweetcorn'};
const SIZES={10:'10"',12:'12"',14:'14"'};

/* ================= ITEM SPECS ================= */
let IID=0;
function nmods(extra=0){return clamp(RI(0,1+Math.floor(lvl()/4))+extra,0,7)}
function wrapSpec(name,mods,forcedSize){const m=MENU[name];const base=m.prot?WD[m.prot]:m.meat.length>1?{veg:{tomato:2,onion:2,lettuce:2,pickles:2,...(m.size?{chips:2}:{})},sauce:{garlic:20,tahini:m.size?0:20,...(m.size?{chilli:10}:{})}}:WD[m.meat[0]];
 const s={name,kind:'wrap',meat:m.meat?[...m.meat]:[],prot:m.prot||null,size:forcedSize||m.size||(lvl()>=2&&Math.random()<.35?'Large':'Regular'),bread:'Lebanese bread',veg:{...base.veg},sauce:Object.fromEntries(Object.entries(base.sauce).filter(([k,v])=>v)),toast:'toasted',said:[]};
 if(lvl()>=3&&Math.random()<.2){s.bread=rnd(['Saj bread','Tortilla wrap']);s.said.push('in '+s.bread.toLowerCase())}
 if(s.size!=='Regular'&&!m.size)s.said.unshift(s.size.toLowerCase());
 for(let i=0;i<mods;i++){const r=Math.random();const vk=Object.keys(VEG);
  if(r<.2){const k=rnd(Object.keys(s.veg));if(!k)continue;s.veg[k]=0;s.said.push('no '+VEG[k][0].toLowerCase())}
  else if(r<.35){const k=rnd(Object.keys(s.veg));if(!k)continue;s.veg[k]=4;s.said.push('extra '+VEG[k][0].toLowerCase())}
  else if(r<.45){const k=rnd(vk.filter(v=>!s.veg[v]));if(!k)continue;s.veg[k]=2;s.said.push(VEG[k][0].toLowerCase())}
  else if(r<.57){const k=rnd(['tomato','pickles','cucumber']);const n=RI(1,5);s.veg[k]=n;s.said.push(`${['zero','one','two','three','four','five'][n]} ${n>1?'slices':'slice'} of ${k==='pickles'?'pickle':k}`)}
  else if(r<.72){const k=rnd(Object.keys(s.sauce));if(!k)continue;s.sauce[k]=35;s.said.push('extra '+SAU[k].toLowerCase())}
  else if(r<.79){const k=rnd(Object.keys(s.sauce));if(!k)continue;s.sauce[k]=10;s.said.push('light on the '+SAU[k].toLowerCase())}
  else if(r<.86){const k=rnd(Object.keys(SAU).filter(x=>!s.sauce[x]));if(!k)continue;s.sauce[k]=20;s.said.push(SAU[k].toLowerCase())}
  else{const t=rnd(['none','light','crispy']);s.toast=t;s.said.push({none:'not toasted',light:'lightly toasted',crispy:'extra crispy'}[t])}}
 Object.keys(s.veg).forEach(k=>{if(!s.veg[k])delete s.veg[k]});s.noveg=Object.keys(VEG).filter(k=>!s.veg[k]);
 s.said=[...new Set(s.said)];return s}
function pizzaSpec(name,mods){const m=MENU[name];const size=rnd(lvl()<3?[12]:[10,12,14]);const n={10:6,12:8,14:10}[size];
 const s={name,kind:'pizza',size,sauce:'normal',cheese:'normal',tops:{},base:'normal',slices:8,said:[]};
 let tops=m.byo?shuffle(Object.keys(PTOP)).slice(0,RI(2,3)):m.tops;tops.forEach(t=>s.tops[t]={n:t==='pepperoni'?n+2:n,half:'all'});
 if(m.byo)s.said.push('with '+join(tops.map(t=>PTOP[t].toLowerCase())));
 if(size!==12)s.said.unshift(`a ${size}-inch`);
 for(let i=0;i<mods;i++){const r=Math.random();
  if(r<.25&&tops.length){const t=rnd(tops);const h=rnd(['left','right']);s.tops[t]={n:Math.ceil(s.tops[t].n/2),half:h};s.said.push(`${PTOP[t].toLowerCase()} only on the ${h} half`)}
  else if(r<.4){s.cheese='edges';s.said.push('extra cheese around the edges')}
  else if(r<.5){s.cheese='extra';s.said.push('extra cheese')}
  else if(r<.62){s.sauce='none';s.said.push('no tomato sauce')}
  else if(r<.8){s.slices=rnd([6,8,10]);s.said.push(`${['','','','','','','six','','eight','','ten'][s.slices]} evenly cut slices`)}
  else{s.base='crispy';s.said.push('a crispy base without burning the cheese')}}
 s.said=[...new Set(s.said)];return s}
function platterSpec(name,mods){const m=MENU[name];const s={name,kind:'platter',meat:[...m.meat],slices:m.meat.length>1?12:8,rice:2,veg:{lettuce:2,tomato:2,cucumber:2,pickles:2},sauce:{garlic:20},said:[]};
 for(let i=0;i<mods;i++){const r=Math.random();if(r<.3){s.rice=3;s.said.push('extra rice')}else if(r<.55){const k=rnd(Object.keys(s.veg));delete s.veg[k];s.said.push('no '+VEG[k][0].toLowerCase())}else if(r<.8){s.sauce.garlic=35;s.said.push('extra garlic sauce')}else{s.sauce.chilli=20;s.said.push('chilli sauce')}}
 s.noveg=Object.keys(VEG).filter(k=>!s.veg[k]);s.said=[...new Set(s.said)];return s}
function mgrillSpec(name,mods){const s={name,kind:'mgrill',sk:{chicken:'well done',lamb:'medium',beef:'medium'},rice:2,veg:{lettuce:2,tomato:2,onion:2},sauce:{garlic:20},said:[]};if(mods&&Math.random()<.6){const k=rnd(['lamb','beef']);s.sk[k]=rnd(['medium-rare','well done']);s.said.push(`${k} ${s.sk[k]}`)}s.noveg=Object.keys(VEG).filter(k=>!s.veg[k]);return s}
const SKW={'medium-rare':[35,52],medium:[50,66],'well done':[64,80]};
function sideSpec(name,mods){const m=MENU[name];const s={name,kind:'side',s:m.s,tops:[...(m.tops||[])],meat:m.meat?[...m.meat]:[],said:[]};if(m.s==='chips'){s.cook='normal';if(mods&&Math.random()<.3){s.cook='crispy';s.said.push('extra crispy')}}if(m.s==='hummus'){s.pita=4;s.paprika=Math.random()<.7}if(m.s==='falafel')s.n=5;return s}
function dessertSpec(name){const m=MENU[name];const s={name,kind:'dessert',s:m.s};if(m.s==='baklava')s.n=rnd([3,4]);if(m.s==='ice cream'){s.fl=rnd(['Vanilla','Chocolate','Pistachio','Strawberry']);s.n=rnd([1,2,3])}return s}
function mkItem(spec){const pipe={wrap:['shaw','prep','grill','pack'],platter:['shaw','prep','pack'],mgrill:['grill','prep','pack'],pizza:['pizza','pack'],side:spec.meat&&spec.meat.length?['shaw','pack']:['pack'],dessert:['pack'],drink:['pack']}[spec.kind];return {id:++IID,spec,pipe,st:0,b:{},sc:[],done:false,burnt:false}}
function makeSpec(name,mods){const k=MENU[name]?MENU[name].k:'wrap';if(k==='wrap')return wrapSpec(name,mods);if(k==='pizza')return pizzaSpec(name,mods);if(k==='platter')return platterSpec(name,mods);if(k==='mgrill')return mgrillSpec(name,mods);if(k==='side')return sideSpec(name,mods);if(k==='dessert')return dessertSpec(name);return {name,kind:'drink'}}
function customSpec(r){const s=JSON.parse(JSON.stringify(r.spec));s.name=r.name;s.custom=true;s.said=[];return s}

/* ================= CUSTOMERS ================= */
const FIRST=['Dave','Priya','Tom','Aisha','Callum','Megan','Jas','Liam','Zara','Ollie','Sophie','Kwame','Hannah','Ben','Ellie','Mo','Rosie','Femi','Jack','Chloe','Harvey','Leah','Arjun','Niamh'];
const SK=['#f4d6c4','#f1c6a8','#e8c0a0','#d9a27e','#c08a64','#8a5a3c','#6b4430'];
const HC=['#1a1a1a','#3a2a1a','#7a5a3a','#c99a4a','#d8b878','#a83a1a','#cfcfcf'];
function look(o={}){return {skin:rnd(SK),hair:rnd(HC),hs:rnd(['short','long','quiff','bob','curly','bun','buzz','wavy']),top:rnd(['hoodie','tee','jumper','shirt','puffer']),topC:rnd(['#c8465e','#2a8a8a','#3f6b4f','#6a4a9a','#d98a2a','#3a5a8a','#8a8f98']),legs:rnd(['jeans','black','grey']),shoes:rnd(['white','black']),...o}}
const CT={
 normal:{n:'Customer',pat:1,tipM:1},
 fan:{n:'Football fan',pat:.6,tipM:.8,lk:()=>look({top:'pompey',topC:'#1f4fa0',hat:Math.random()<.5?'beanie':'none'}),hi:["Kick-off's in twenty minutes, mate. Quick as you can!","Play up Pompey! I need this fast.","Big game tonight. Don't make me miss the first half."]},
 critic:{n:'Food critic',pat:1.2,tipM:2.2,lk:()=>look({top:'shirt',topC:'#2b2b3a',glasses:'round',hair:'#cfcfcf',hs:'short'}),hi:["I write the food column for the local paper. Don't mind me.","I'll be watching every step. Every. Step."]},
 regular:{n:'Regular',pat:1.1,tipM:1.3},
 student:{n:'University student',pat:1,tipM:.3,lk:()=>look({top:'hoodie',hat:rnd(['cap','beanie','none'])})},
 tourist:{n:'Tourist',pat:1.3,tipM:1.4,lk:()=>look({top:'tee',topC:rnd(['#f2e06b','#e8a6b8','#7fb0ff']),hat:'cap'})},
 picky:{n:'Picky customer',pat:.9,tipM:1,lk:()=>look({top:'jumper'}),hi:["Okay. I'm quite particular, so listen carefully.","Sorry, I'm a bit fussy. Ready?"]},
 family:{n:'Family',pat:1.1,tipM:1.1},
 malvika:{n:'Malvika',pat:.9,tipM:0,lk:()=>({...MALV})}
};
const REGS=[['Big Dave',{skin:'#f1c6a8',hair:'#3a2a1a',hs:'buzz',top:'puffer',topC:'#2b2b3a',legs:'jeans',shoes:'black',beard:'stubble'}],['Mrs Okafor',{skin:'#6b4430',hair:'#1a1a1a',hs:'bun',top:'jumper',topC:'#c8465e',legs:'black',shoes:'black',glasses:'round'}],['Kev from the dockyard',{skin:'#e8c0a0',hair:'#7a5a3a',hs:'short',top:'hoodie',topC:'#d98a2a',legs:'grey',shoes:'black',hat:'beanie'}],['Nana Rose',{skin:'#f4d6c4',hair:'#eeeeee',hs:'bob',top:'jumper',topC:'#8a6aa8',legs:'black',shoes:'black'}],['Dr Patel',{skin:'#c08a64',hair:'#1a1a1a',hs:'short',top:'shirt',topC:'#3a5a8a',legs:'black',shoes:'black',glasses:'square'}]];
const TQ=[["What's ayran?",["A salty yoghurt drink","A lemon cordial","A spiced tea"]],["What's toum?",["A whipped garlic sauce","A chickpea dip","A pickled turnip"]],["What's tahini made from?",["Sesame seeds","Chickpeas","Pine nuts"]],["What's falafel made from?",["Chickpeas or fava beans","Minced lamb","Potato"]],["How is shawarma cooked?",["On a slowly turning vertical spit","Deep-fried","Boiled in stock"]],["What's baklava?",["Filo pastry with nuts and syrup","A semolina cake","A rice pudding"]],["What's za'atar?",["A herb and sesame spice mix","A grape leaf","A type of bread"]],["What's tabbouleh mostly made of?",["Parsley, bulgur and tomato","Rice and lentils","Aubergine"]],["Where does halloumi come from?",["Cyprus","Morocco","Greece's islands only"]],["What does 'sahtein' mean?",["Enjoy your meal","Thank you","Good morning"]],["What's kibbeh?",["Bulgur and minced meat, often seen as Lebanon's national dish","A sweet pastry","A mint drink"]],["What colour are Lebanese pickled turnips?",["Bright pink","Yellow","Green"]]];
const TALK={ok:["Lovely, thanks!","Spot on.","That looks amazing.","Cheers, mate!","Perfect, thank you!"],meh:["It's… fine.","Not quite what I asked for.","Hmm. Okay."],bad:["This isn't what I ordered.","Are you new here?","I'm not paying for that."],burnt:["Is this… charcoal?","Mate, it's burnt."]};
const MALV_L={hi:["And please use your brain this time.","Write it down if you have to.","I'm watching you, Mr Simpson."],ok:["Wait… you actually listened to me?","Fine. That was perfect. Don't make it weird."],bad:["Wow. You're really bad at this, huh?","I'm telling your mum."],burnt:["Are you making dinner or cremating it?"],out:["Shift over. I'll pretend I'm impressed.","Another day, another near-disaster."]};

function pickType(){if(SH.ch&&SH.ch.only)return SH.ch.only;const w=[['normal',5]];if(L.day>=1)w.push(['fan',L.day>=2?2:1]);if(L.day>=2)w.push(['critic',1],['regular',2],['picky',1.5]);w.push(['student',1],['tourist',1.2]);if(L.tier>=1)w.push(['family',1.3]);if(L.day>=2&&!SH.malvSeen)w.push(['malvika',.9]);const tot=w.reduce((a,b)=>a+b[1],0);let r=Math.random()*tot;for(const [k,v] of w){if((r-=v)<0)return k}return 'normal'}
function newCustomer(){const type=pickType();const c={id:Math.random().toString(36).slice(2,7),type,name:rnd(FIRST),look:CT[type].lk?CT[type].lk():look(),t0:now(),pat:CT[type].pat};
 if(type==='regular'){const [nm,lk]=rnd(REGS);c.name=nm;c.look={...lk};}
 if(type==='malvika'){c.name='Malvika';SH.malvSeen=true}
 if(type==='family'){c.name='The '+rnd(['Hendersons','Ahmeds','Clarkes','Nowaks','Bakers','Osei family']).replace(/^The The /,'The ');c.kids=[look({hs:'bun'}),look({hs:'quiff'})]}
 return c}
function buildOrder(c){const lv=lvl();const items=[];const ext=c.type==='picky'?3:c.type==='malvika'?4:c.type==='critic'?1:0;const mains=c.type==='family'?RI(3,4):1;
 const mainPool=()=>{const p=[...avail('wrap'),...avail('wrap'),...avail('pizza'),...avail('platter'),...avail('mgrill')];if(L.recipes.length&&Math.random()<.25)return 'R:'+rnd(L.recipes).name;return rnd(p)};
 for(let i=0;i<mains;i++){let n=c.type==='malvika'?'Chicken shawarma':c.type==='fan'&&Math.random()<.5?rnd(['Chicken shawarma','Mixed shawarma','Pepperoni']):mainPool();if(SH.ch&&SH.ch.main)n=rnd(SH.ch.main);
  if(n.startsWith('R:')){const r=L.recipes.find(x=>x.name===n.slice(2));items.push(mkItem(customSpec(r)))}else items.push(mkItem(makeSpec(n,nmods(ext))))}
 if(c.type==='malvika'){const s=items[0].spec;s.veg={tomato:3,lettuce:2,chips:2};s.sauce={garlic:35};s.toast=rnd(['light','crispy']);if(lv>=4)s.sauce.chilli=10;s.noveg=Object.keys(VEG).filter(k=>!s.veg[k]);s.said=['extra garlic','no pickles','three slices of tomato',TOAST[s.toast].toLowerCase(),...(s.sauce.chilli?['a little chilli sauce']:[])]}
 const sideP=c.type==='family'?.9:c.type==='fan'?.7:.55;if(!(SH.ch&&SH.ch.noExtras)){if(Math.random()<sideP)items.push(mkItem(makeSpec(rnd(avail('side')),nmods())));if(c.type==='family'&&Math.random()<.6)items.push(mkItem(makeSpec(rnd(avail('side')),0)));
 const dn=c.type==='family'?RI(2,4):Math.random()<.65?1:0;for(let i=0;i<dn;i++)items.push(mkItem({name:rnd(avail('drink')),kind:'drink'}));
 if(L.tier>=1&&Math.random()<(c.type==='family'?.6:.2))items.push(mkItem(makeSpec(rnd(avail('dessert')),0)))}
 return {id:++SH.tn,c,items,eat:L.tier>=1&&c.type!=='fan'&&Math.random()<.45?'in':'out',pots:Math.random()<.25?RI(1,2):0,t0:now(),hidden:false,taken:false}}
function sayItem(s){if(s.custom)return `a ${s.name}`;const base=s.kind==='drink'?s.name:s.kind==='side'||s.kind==='dessert'?s.name.toLowerCase():s.name.toLowerCase();let t=s.kind==='drink'?`a ${s.name}`:s.kind==='pizza'?`${s.said[0]&&s.said[0].startsWith('a ')?s.said[0]+' '+base.replace(/^a /,''):`a ${base}`}`:s.kind==='wrap'&&s.size!=='Regular'&&!s.name.includes('Extra')?`a ${s.size.toLowerCase()} ${base}`:/^[aeiou]/.test(base)?`an ${base}`:/s$/.test(base)&&s.kind==='side'&&base!=='hummus and pita'?`some ${base}`:`a ${base}`;const rest=s.said?s.said.filter(x=>!x.startsWith('a ')&&x!==s.size.toLowerCase?.()):[];return t+(rest.length?', '+rest.join(', '):'')}
function orderText(o){const c=o.c;const mains=o.items.filter(i=>!['side','drink','dessert'].includes(i.spec.kind));const extras=o.items.filter(i=>['side','drink','dessert'].includes(i.spec.kind));
 if(c.type==='regular'&&L.regulars[c.name]&&!o.firstVisit)return 'My usual, please.';
 if(c.type==='malvika')return `Chicken shawarma, ${o.items[0].spec.said.join(', ')}. ${rnd(MALV_L.hi)}`;
 let t=(c.type==='family'?'Right, for all of us: ':'Can I have ')+join(mains.map(i=>sayItem(i.spec)));if(extras.length)t+=`, with ${join(extras.map(i=>sayItem(i.spec)))}`;if(o.pots)t+=`, and ${o.pots===1?'a':'two'} extra garlic pot${o.pots>1?'s':''}`;t+=o.eat==='in'?'. Eating in.':'. To take away, please.';if(c.type==='fan')t=rnd(CT.fan.hi)+' '+t;if(c.type==='critic')t+=' '+rnd(CT.critic.hi);if(c.type==='picky')t=rnd(CT.picky.hi)+' '+t;return t.replace('Can I have a','Can I have a')}

/* ================= SHIFT ================= */
const now=()=>performance.now()/1000;
let SH=null,CUR='counter';
function startDay(ch){const plan=ch?ch.plan:Math.min(14,4+L.day);SH={plan,arrived:0,done:0,lost:0,q:[],tk:[],act:null,tn:0,t0:now(),rev:0,tips:0,perfect:0,waste:0,scores:[],ch:ch||null,nextArr:now()+1.2,malvSeen:false,streak:0,log:[],burnt:0,over:false};
 if(ch&&ch.timer)SH.deadline=now()+ch.timer;
 resetEquip();renderAll();go('counter');
 const t=tier();toast(ch?ch.intro:L.day===1?`Day one. ${SHOP} is open. Try not to burn it down.`:rnd([`Day ${L.day}. Doors are open, chef.`,"Open for business. Customers incoming.",`Day ${L.day}. Your spits are already turning.`]))}
const tier=()=>TIERS[L.tier];
const TIERS=[{n:'The Takeaway',d:'Small kitchen and basic equipment.',cost:0,max:1},{n:'Local Favourite',d:'Indoor seating and an expanded menu: platters, halloumi, the JoJo special, loaded fries, hummus, garlic bread and baklava.',cost:250,rate:3.6,day:3,max:2},{n:'The Town Favourite',d:'Outdoor seating and an upgraded kitchen: mixed grill, build-your-own pizza, cake and ice cream. A third grill slot.',cost:700,rate:4,day:6,max:3},{n:"JoJo's Shawarma Empire",d:'Premium interior, a member of staff who handles drinks and desserts, and advanced equipment.',cost:1600,rate:4.3,day:10,max:4}];
function maxConc(){return Math.max(1,Math.min(tier().max+(lvl()>=12?1:0),5))}
function expTime(o){return o.items.reduce((a,i)=>a+({wrap:80,pizza:110,platter:70,mgrill:95,side:28,drink:4,dessert:14}[i.spec.kind]||20),0)*(o.c.type==='fan'?.75:1)*(1.15-D()*.3)}
function tick(){if(!SH||SH.over)return;const t=now();
 // arrivals
 const active=SH.q.length+SH.tk.length;const rush=SH.ch&&SH.ch.rush;
 if(SH.arrived<SH.plan&&active<(rush?3:maxConc())&&t>=SH.nextArr){const c=newCustomer();SH.q.push(c);SH.arrived++;SH.nextArr=t+(cosy()?R(10,18):R(6,14)*(rush?.4:1));sfx('ding');renderRail();if(CUR==='counter')render()}
 // patience
 if(!cosy()){SH.q.slice().forEach(c=>{if(t-c.t0>45*c.pat){SH.q=SH.q.filter(x=>x!==c);leave(c,'got bored of waiting and walked out')}});
  SH.tk.slice().forEach(o=>{if(t-o.t0>expTime(o)*2.6){leaveOrder(o)}})}
 if(SH.deadline&&t>=SH.deadline){endChallenge(false,'Time\'s up.');return}
 equipTick();
 // end
 if(SH.arrived>=SH.plan&&!SH.q.length&&!SH.tk.length&&!SH.over)endDay();
 renderRailBars();renderClock()}
function leave(c,why){SH.lost++;L.stats.lost++;L.ratings.push(1);save();toast(`${c.name} ${why}.`,c.name,c.look);sfx('bad');renderAll()}
function leaveOrder(o){SH.tk=SH.tk.filter(x=>x!==o);clearEquipFor(o);if(SH.act===o.id)SH.act=SH.tk[0]?SH.tk[0].id:null;leave(o.c,'gave up and left without their food');if(SH.ch&&SH.ch.strict)endChallenge(false,`${o.c.name} walked out.`)}
function renderClock(){const p=SH?Math.min(1,(SH.done+SH.lost)/SH.plan):0;const m=11*60+Math.round(p*600+((now()-(SH?SH.t0:now()))/6)%10);const hh=Math.floor(m/60),mm=m%60;$('dayChip').textContent=SH&&SH.deadline?`⏱ ${Math.max(0,Math.ceil(SH.deadline-now()))}s`:`Day ${L.day} · ${hh>12?hh-12:hh}:${String(mm).padStart(2,'0')}${hh>=12?'pm':'am'}`;$('rateChip').textContent='★ '+rating().toFixed(1)}

/* ================= RAIL / TABS ================= */
const ICONS={counter:'<path d="M3 20V10l9-6 9 6v10h-6v-6H9v6z"/>',shaw:'<path d="M11 2h2v3h-2zM8 5h8l-1 14H9zM11 19h2v3h-2z"/>',prep:'<path d="M3 15c3-6 15-6 18 0-3 4-15 4-18 0z"/>',grill:'<path d="M3 8h18v3H3zm0 5h18v3H3zM6 4h2v3H6zm10 0h2v3h-2z"/>',pizza:'<path d="M12 2 2 20h20zm0 6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-3 6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm6 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/>',pack:'<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2h-2V6a1 1 0 0 0-2 0v2z"/>'};
const STN={counter:'Counter',shaw:'Shawarma',prep:'Prep',grill:'Grill',pizza:'Pizza',pack:'Packing'};
function badge(st){if(!SH)return 0;if(st==='counter')return SH.q.length;let n=0;SH.tk.forEach(o=>o.items.forEach(i=>{if(i.pipe[i.st]===st&&!i.done&&!(st==='pack'&&i.packed))n++}));return n}
function renderTabs(){$('tabs').innerHTML=Object.keys(STN).map(k=>{const b=badge(k);return `<button data-s="${k}" aria-current="${CUR===k}"><svg viewBox="0 0 24 24" fill="currentColor">${ICONS[k]}</svg>${STN[k]}${b?`<em>${b}</em>`:''}</button>`}).join('');$('tabs').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>go(b.dataset.s))}
function tkSummary(o){const m=o.items.filter(i=>!['drink'].includes(i.spec.kind));return m.map(i=>i.spec.custom?i.spec.name:i.spec.name.replace(' shawarma',' shaw.').replace('Extra-large JoJo special','XL JoJo')).join(' + ')}
function renderRail(){if(!SH){$('rail').innerHTML='';return}const r=$('rail');if(!SH.tk.length){r.innerHTML=`<div class="tk empty">${SH.q.length?`${SH.q.length} waiting at the counter`:'No orders yet'}</div>`;return}
 r.innerHTML=SH.tk.map(o=>`<button class="tk ${SH.act===o.id?'on':''}" data-t="${o.id}" aria-label="Ticket ${o.id}"><b>#${o.id} ${esc(o.c.name.split(' ')[0])}${o.c.type!=='normal'?' · '+({fan:'⚽',critic:'✎',regular:'★',student:'🎓',tourist:'✈',picky:'!',family:'×'+o.items.filter(i=>!['side','drink','dessert'].includes(i.spec.kind)).length,malvika:'♥'}[o.c.type]||''):''}</b>${o.hidden?'??? (memorised)':esc(tkSummary(o))}<span class="pb"><i style="width:100%"></i></span></button>`).join('');
 r.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{SH.act=+b.dataset.t;renderRail();if(CUR==='counter'||CUR==='pack')render();else render();showTicket(SH.tk.find(o=>o.id===SH.act),true)})}
function renderRailBars(){if(!SH)return;SH.tk.forEach(o=>{const b=$('rail').querySelector(`[data-t="${o.id}"] .pb i`);if(b)b.style.width=cosy()?'100%':clamp(100-(now()-o.t0)/(expTime(o)*2.6)*100,0,100)+'%'})}
function renderAll(){renderTabs();renderRail();renderClock();$('coinN').textContent=coinsV;render()}
const actT=()=>SH&&SH.tk.find(o=>o.id===SH.act);

/* ticket detail */
function specLines(s,full){const out=[];const vl=v=>Object.entries(v).map(([k,n])=>`${VEG[k][0]} ×${n}`);
 if(s.custom&&!full)return ['Your own recipe. Check the recipe book if you forget.'];
 if(s.kind==='wrap'){out.push(`${s.size} · ${s.bread}`);out.push(s.meat.length?s.meat.map(m=>MEATN[m]).join(' + ')+` (${PSLICE[s.size]} slices${s.meat.length>1?', shared evenly':''})`:s.prot==='falafel'?'Falafel ×4':'Halloumi ×3 slices');out.push(...vl(s.veg));(s.noveg||[]).filter(k=>WD[s.prot||s.meat[0]]&&WD[s.prot||s.meat[0]].veg[k]).forEach(k=>out.push('NO '+VEG[k][0].toLowerCase()));Object.entries(s.sauce).forEach(([k,g])=>out.push(`${SAU[k]}: ${g>=35?'extra':g<=10?'light':'normal'}`));out.push(TOAST[s.toast])}
 if(s.kind==='pizza'){out.push(`${s.size}-inch`);out.push(s.sauce==='none'?'NO tomato sauce':'Tomato sauce');out.push({normal:'Mozzarella',extra:'Extra cheese',edges:'Extra cheese around the edges'}[s.cheese]);Object.entries(s.tops).forEach(([k,t])=>out.push(`${PTOP[k]} ×${t.n}${t.half!=='all'?` (${t.half} half only)`:''}`));out.push(s.base==='crispy'?'Crispy base, cheese not burnt':'Normal bake');out.push(`${s.slices} even slices`)}
 if(s.kind==='platter'){out.push(s.meat.map(m=>MEATN[m]).join(' + ')+` (${s.slices} slices${s.meat.length>1?', shared evenly':''})`);out.push(`Rice ×${s.rice} scoops`);out.push(...vl(s.veg));Object.entries(s.sauce).forEach(([k,g])=>out.push(`${SAU[k]}: ${g>=35?'extra':'normal'}`))}
 if(s.kind==='mgrill'){Object.entries(s.sk).forEach(([k,d])=>out.push(`${MEATN[k]} skewer: ${d}`));out.push(`Rice ×${s.rice}`);out.push(...vl(s.veg));out.push('Garlic sauce: normal')}
 if(s.kind==='side'){if(s.s==='chips')out.push(s.cook==='crispy'?'Extra crispy':'Golden');s.meat.forEach(m=>out.push(`${MEATN[m]} ×4 slices`));s.tops.forEach(t=>out.push({cheese:'Cheese',garlic:'Garlic sauce',chilli:'Chilli sauce'}[t]));if(s.s==='hummus'){out.push(`Pita ×${s.pita}`);out.push('Olive oil drizzle');if(s.paprika)out.push('Paprika')}if(s.s==='falafel')out.push(`${s.n} falafel`)}
 if(s.kind==='dessert'){if(s.n)out.push(`×${s.n}${s.fl?' '+s.fl:''}`)}
 return out}
function ticketHTML(o){if(o.hidden)return `<div class="ticketBig"><h3>#${o.id} · ${esc(o.c.name)}</h3><p>This one was memorised. Good luck.</p></div>`;
 return `<div class="ticketBig"><h3>#${o.id} · ${esc(o.c.name)}${o.c.type!=='normal'?`<span class="tag">${CT[o.c.type].n}</span>`:''}</h3><div class="meta">${o.eat==='in'?'Eat in':'Takeaway'}${o.pots?` · ${o.pots} extra garlic pot${o.pots>1?'s':''}`:''}</div>${o.items.map(i=>`<div style="margin-top:6px"><b>${esc(i.spec.name)}</b> <small style="color:#8a6a5a">${i.done?'✓ ready':STN[i.pipe[i.st]]}</small><ul>${specLines(i.spec).map(l=>`<li class="${/^NO /.test(l)?'no':''}">${esc(l)}</li>`).join('')}</ul></div>`).join('')}</div>`}
function showTicket(o,brief){if(!o)return;if(brief&&cosy()===false&&lvl()>=8)return;}

/* ================= STAGE FRAMEWORK ================= */
const cv=$('cv'),cx=cv.getContext('2d');const LW=360,LH=250;
function sizeCv(){const w=cv.clientWidth||360;const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*dpr);cv.height=Math.round(w*LH/LW*dpr);cx.setTransform(cv.width/LW,0,0,cv.height/LH,0,0)}
addEventListener('resize',sizeCv);
const ST={};let ptr=null;
function pos(e){const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*LW,(e.clientY-r.top)/r.height*LH]}
cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);ptr=pos(e);ac();const s=ST[CUR];s&&s.down&&s.down(...ptr,e)});
cv.addEventListener('pointermove',e=>{if(!ptr)return;const p=pos(e);const s=ST[CUR];s&&s.move&&s.move(...p,e);ptr=p});
['pointerup','pointercancel'].forEach(ev=>cv.addEventListener(ev,e=>{if(!ptr)return;const p=pos(e);ptr=null;const s=ST[CUR];s&&s.up&&s.up(...p,e)}));
function go(s){CUR=s;const st=ST[s];st&&st.enter&&st.enter();renderTabs();render()}
function render(){const st=ST[CUR];if(!st)return;$('hint').innerHTML='';$('ctl').innerHTML='';st.ctl&&st.ctl()}
function hint(t,sub){$('hint').innerHTML=esc(t)+(sub?`<small>${esc(sub)}</small>`:'')}
function frame(t){const st=ST[CUR];cx.save();cx.clearRect(0,0,LW,LH);try{st&&st.draw&&st.draw(cx,t/1000)}catch(err){console.error(err)}cx.restore();requestAnimationFrame(frame)}
/* current item for a station on the active ticket */
function itemsAt(st,o){o=o||actT();if(!o)return [];return o.items.filter(i=>i.pipe[i.st]===st&&!i.done&&!i.busy)}
function advance(i){i.st++;i.busy=false;if(i.st>=i.pipe.length)i.done=true;renderTabs();renderRail()}
function nextStationFor(o){for(const i of o.items){const s=i.pipe[i.st];if(s&&s!=='pack'&&!i.busy)return s}return 'pack'}
function noItem(st){const o=actT();if(!o){hint(SH&&SH.q.length?'Someone is waiting at the counter.':'No active ticket.','Take an order at the counter first.');$('ctl').innerHTML=`<div class="row"><button class="btn gd" id="toC">Go to the counter</button></div>`;$('toC').onclick=()=>go('counter');return}
 const nx=nextStationFor(o);hint(`Nothing for this station on ticket #${o.id}.`,`Next stop: ${STN[nx]}.`);$('ctl').innerHTML=`<div class="row"><button class="btn gd" id="toN">Go to ${STN[nx]}</button></div>`+otherTickets(st);$('toN').onclick=()=>go(nx);bindOther(st)}
function otherTickets(st){const others=SH?SH.tk.filter(o=>o.id!==SH.act&&itemsAt(st,o).length):[];return others.length?`<div class="sect">OTHER TICKETS NEEDING ${STN[st].toUpperCase()}</div><div class="opts">${others.map(o=>`<button data-o="${o.id}">#${o.id} ${esc(o.c.name)}<small>${esc(itemsAt(st,o).map(i=>i.spec.name).join(', '))}</small></button>`).join('')}</div>`:''}
function bindOther(st){$('ctl').querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{SH.act=+b.dataset.o;renderRail();render()})}
function itemPicker(st,cur){const its=itemsAt(st);if(its.length<2)return '';return `<div class="opts" style="margin-bottom:6px">${its.map(i=>`<button data-it="${i.id}" aria-pressed="${cur&&cur.id===i.id}">${esc(i.spec.name)}</button>`).join('')}</div>`}
/* scoring */
function sc(i,c,s,note){i.sc.push({c,s:clamp(s,0,1),note:note||''})}
function near(v,t,tl){return Math.abs(v-t)<=tl?1:clamp(1-(Math.abs(v-t)-tl)/(tl*2+1),0,1)}
function inWin(v,[a,b],soft=12){return v>=a&&v<=b?1:clamp(1-Math.min(Math.abs(v-a),Math.abs(v-b))/soft,0,1)}
function critic(i,line){const o=SH.tk.find(x=>x.items.includes(i));if(o&&o.c.type==='critic'&&Math.random()<.7)toast(line,o.c.name,o.c.look)}

/* ================= SERVE & JUDGE ================= */
const CAT={acc:'Accuracy',por:'Portions',tmp:'Temperature',pre:'Presentation',spd:'Speed'};
function judge(o){const t=now();const cats={acc:[],por:[],tmp:[],pre:[]};const notes=[];
 o.items.forEach(i=>{if(!i.done&&i.pipe[i.st]!=='pack'){cats.acc.push(0);notes.push(`${i.spec.name} was never finished.`);return}
  i.sc.forEach(x=>{cats[x.c].push(x.s);if(x.s<.85&&x.note)notes.push(`${i.spec.name}: ${x.note}`)});
  if(i.hot){const age=t-i.hot;const s=age<35?1:clamp(1-(age-35)/120,.25,1);cats.tmp.push(s);if(s<.8)notes.push(`${i.spec.name} went cold waiting (${Math.round(age)}s).`)}});
 const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:1;const res={};Object.keys(cats).forEach(k=>res[k]=avg(cats[k]));
 const el=t-o.t0,ex=expTime(o);res.spd=cosy()?1:el<=ex?1:clamp(1-(el-ex)/(ex*1.4),0,1);if(res.spd<.8)notes.push(`It took ${Math.round(el)} seconds.`);
 const W=cosy()?{acc:.35,por:.25,tmp:.15,pre:.25}:{acc:.3,por:.2,tmp:.15,pre:.15,spd:.2};let tot=Object.entries(W).reduce((a,[k,w])=>a+w*res[k],0);
 if(o.c.type==='critic')tot=Math.pow(tot,1.5);if(o.c.type==='malvika')tot=Math.pow(tot,1.3);if(Math.min(res.acc,res.por)<.3)tot=Math.min(tot,.45);if(o.items.some(i=>i.burnt)){res.tmp=Math.min(res.tmp,.3);tot=Math.min(tot,.6)}
 return {res,tot:clamp(tot,0,1),notes,burnt:o.items.some(i=>i.burnt)}}
function serve(o){const J=judge(o);const price=o.items.reduce((a,i)=>a+(i.spec.custom?recipePrice(i.spec.name):(MENU[i.spec.name]||{p:2}).p),0)+o.pots*.5;
 const ct=CT[o.c.type];const tip=J.tot>=.9?price*.25*ct.tipM:J.tot>=.75?price*.12*ct.tipM:J.tot>=.6?price*.04*ct.tipM:0;const pays=J.tot>=.35;
 const rev=pays?price+tip:0;const coinsE=pays?Math.round(price*J.tot*.9+tip):0;
 SH.tk=SH.tk.filter(x=>x!==o);clearEquipFor(o);SH.done++;SH.rev+=rev;SH.tips+=pays?tip:0;SH.scores.push(J.tot);const perfect=J.tot>=.9;if(perfect){SH.perfect++;L.stats.perfect++}
 L.stats.orders++;L.stats.revenue+=rev;L.ratings.push(1+4*J.tot);L.xp+=Math.round(8+J.tot*22);o.items.forEach(i=>{if(i.spec.custom){const r=L.recipes.find(x=>x.name===i.spec.name);if(r)r.orders=(r.orders||0)+1}});
 if(o.c.type==='regular'&&!L.regulars[o.c.name]){L.regulars[o.c.name]=o.items.map(i=>i.spec)}
 SH.streak=perfect?SH.streak+1:0;L.best.streak=Math.max(L.best.streak||0,SH.streak);
 if(SH.act===o.id)SH.act=SH.tk[0]?SH.tk[0].id:null;coins(coinsE);save();
 // reaction
 const typ=J.burnt?'burnt':J.tot>=.8?'ok':J.tot>=.55?'meh':'bad';let line;
 if(o.c.type==='malvika')line=rnd(MALV_L[typ==='meh'?'bad':typ]);else if(o.c.type==='critic')line=J.tot>=.9?'Five stars. I may have to write about this place.':J.tot>=.7?'Competent. Three and a half stars.':'One star. And I am being generous.';else line=rnd(TALK[typ]);
 sfx(J.tot>=.75?'coin':'bad');
 showResult(o,J,line,price,tip,coinsE,pays);
 if(SH.ch)checkChallenge(o,J);
 renderAll()}
function showResult(o,J,line,price,tip,coinsE,pays){const col=s=>s>=.85?'#7cbc6a':s>=.6?'#f2c46b':'#e05a4a';
 openOv(`Order #${o.id} served`,`<div class="who"><canvas id="rC" width="132" height="176"></canvas><div class="bubble"><i>${esc(o.c.name)}</i>${esc(line)}</div></div>
 <div class="res"><div class="big" style="color:${col(J.tot)}">${Math.round(J.tot*100)}%</div><div style="text-align:center;font-size:24px;letter-spacing:4px;color:#e0a93a">${'★'.repeat(Math.max(1,Math.round(1+4*J.tot)))}${'☆'.repeat(5-Math.max(1,Math.round(1+4*J.tot)))}</div>
 ${Object.keys(CAT).filter(k=>!(cosy()&&k==='spd')).map(k=>`<div class="cat"><span>${CAT[k]}</span><div class="bar"><i style="width:${Math.round(J.res[k]*100)}%;background:${col(J.res[k])}"></i></div><b>${Math.round(J.res[k]*100)}</b></div>`).join('')}
 ${J.notes.length?`<ul>${J.notes.slice(0,6).map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:''}
 <p style="margin:10px 0 0;font-weight:900">${pays?`Paid ${money(price)}${tip>0?` + ${money(tip)} tip`:''} · +${coinsE} coins`:'They refused to pay.'}</p></div>
 <div class="row"><button class="btn gd" id="rOk">Back to work</button></div>`);
 portrait($('rC'),o.c.look,J.tot>=.8?'laugh':J.tot>=.55?'happy':'cross');$('rOk').onclick=closeOvl;
 if(o.c.type==='malvika')speak(line);else if(J.burnt&&Math.random()<.6)setTimeout(()=>toast(rnd(MALV_L.burnt)),900);else if(J.tot<.5&&Math.random()<.5)setTimeout(()=>toast(rnd(["Wow. You're really bad at this, huh?","Good thing you're the owner. Nobody else would hire you.","Your customers are being very polite about this."])),900);else if(J.tot>=.95&&Math.random()<.35)setTimeout(()=>toast(rnd(["Okay, chef. Calm down.","Fine. That was decent.","Don't let it go to your head."])),900)}

/* ================= OVERLAY / OFFICE ================= */
let ovBack=null;
function openOv(t,html,back){$('ovT').textContent=t;$('ovB').innerHTML=html;$('ov').classList.remove('off');ovBack=back||null;$('ov').querySelector('.ob').scrollTop=0}
function closeOvl(){$('ov').classList.add('off');if(ovBack){const f=ovBack;ovBack=null;f()}else render()}
$('ovX').onclick=()=>{if(SH&&SH.over){office();return}closeOvl()};
$('toTown').onclick=()=>{location.href='index.html#back'};
$('menuB').onclick=()=>office();
function office(){const live=SH&&!SH.over;openOv('Owner\'s office',`<div class="cards">
 <button class="card" data-a="menu"><b>Recipe book</b><small>The full menu and how every dish is made.</small></button>
 <button class="card" data-a="lab"><b>Recipe lab</b><small>Invent your own shawarma and put it on the menu.</small><em>${L.recipes.length} creation${L.recipes.length===1?'':'s'}</em></button>
 <button class="card" data-a="stock"><b>Stock room</b><small>Ingredient levels and restocking.</small></button>
 <button class="card" data-a="upg"><b>Upgrades</b><small>Grow from a takeaway into an empire.</small><em>${esc(tier().n)}</em></button>
 <button class="card" data-a="ch"><b>Challenges</b><small>Shawarma Master, Football Rush, Michelin Malvika…</small><em>${Object.keys(L.ch).filter(k=>L.ch[k].won).length}/8 won</em></button>
 <button class="card" data-a="mode"><b>${cosy()?'Cosy Mode':'Competitive Mode'}</b><small>${cosy()?'No timers or impatient customers. Tap to switch.':'Timers, patience and strict judging. Tap to switch.'}</small></button>
 </div>${live?`<div class="box"><b>Today</b><br>${SH.done} served · ${SH.lost} lost · ${money(SH.rev)} taken · ${SH.plan-SH.arrived} still to come</div>`:''}`);
 $('ovB').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>({menu:recipeBook,lab:recipeLab,stock:()=>stockRoom(),upg:upgrades,ch:challenges,mode:()=>{L.mode=cosy()?'competitive':'cosy';save();office();toast(cosy()?'Cosy mode. Very you.':'Competitive. Brave.')}})[b.dataset.a]())}
function recipeBook(){const sect=(t,k)=>{const n=avail(k);return n.length?`<div class="sect">${t}</div>`+n.map(x=>`<div class="ticketBig" style="margin-bottom:6px"><h3>${esc(x)} <span style="float:right;font:900 13px Nunito;color:#5a4f48">${money(MENU[x].p)}</span></h3><ul>${specLines(makeSpec(x,0),true).map(l=>`<li>${esc(l)}</li>`).join('')}</ul></div>`).join(''):''};
 const locked=Object.entries(MENU).filter(([n,m])=>m.t>L.tier).map(([n])=>n);
 openOv('Recipe book',`<p style="margin:0 0 6px;color:#f0d8c0">Standard portions: veg ×2, "extra" ×4, "light" ×1. Sauce 20 g, extra 35 g, light 10 g. Slices: regular 6, large 9, XL 12.</p>${sect('SHAWARMA & WRAPS','wrap')}${sect('PIZZA','pizza')}${sect('PLATTERS','platter')}${sect('GRILL','mgrill')}${sect('SIDES','side')}${sect('DESSERTS','dessert')}${sect('DRINKS','drink')}
 ${L.recipes.length?`<div class="sect">JOSEPH'S CREATIONS</div>`+L.recipes.map(r=>`<div class="ticketBig" style="margin-bottom:6px"><h3>${esc(r.name)} <span style="float:right;font:900 13px Nunito;color:#5a4f48">${money(recipePrice(r.name))}</span></h3><div class="meta">Ordered ${r.orders||0} times</div><ul>${specLines(customSpec(r),true).map(l=>`<li>${esc(l)}</li>`).join('')}</ul></div>`).join(''):''}
 ${locked.length?`<div class="sect">LOCKED UNTIL YOU UPGRADE</div><p style="color:#e8c8b0;margin:0">${esc(locked.join(', '))}</p>`:''}`,office)}

/* ---------- recipe lab ---------- */
function recipePrice(n){const r=L.recipes.find(x=>x.name===n);if(!r)return 8;const s=r.spec;let p=5+s.meat.length*1.6+(s.size==='Large'?1.5:s.size==='XL'?3.5:0)+Object.keys(s.veg).length*.2+Object.keys(s.sauce).length*.2;return Math.round(p*(1+Math.min(.6,(r.orders||0)*.05))*2)/2}
function recipeLab(){const d={name:'',size:'Large',bread:'Lebanese bread',meat:{chicken:1,lamb:0,beef:0},veg:{tomato:0,onion:0,lettuce:0,pickles:0,parsley:0,chips:0,cucumber:0,turnip:0},sauce:{garlic:2,tahini:0,chilli:0,ketchup:0},toast:'toasted'};
 const lv=['none','light','normal','extra'],gv=[0,10,20,35];
 const draw=()=>{openOv('Recipe lab',`<p style="margin:0;color:#f0d8c0">Invent a shawarma. It goes on the menu for good, customers will start ordering it by name, and the more popular it gets, the more it pays. You'll have to remember how you made it.</p>
 <div class="sect">NAME</div><input class="name" id="rn" maxlength="28" placeholder="The Pompey Special" value="${esc(d.name)}"><div class="row"><button class="btn lt" id="sg1">The Pompey Special</button><button class="btn lt" id="sg2">The Malvika Special</button></div>
 <div class="sect">BREAD & SIZE</div><div class="opts">${['Lebanese bread','Saj bread','Tortilla wrap'].map(b=>`<button data-b="${b}" aria-pressed="${d.bread===b}">${b}</button>`).join('')}</div><div class="opts" style="margin-top:6px">${['Regular','Large','XL'].map(b=>`<button data-z="${b}" aria-pressed="${d.size===b}">${b}</button>`).join('')}</div>
 <div class="sect">MEAT (tap to cycle none / single / double)</div><div class="opts">${Object.keys(MEATN).map(m=>`<button data-m="${m}" aria-pressed="${d.meat[m]>0}">${MEATN[m]}<small>${['none','single','double'][d.meat[m]]}</small></button>`).join('')}</div>
 <div class="sect">FILLINGS</div><div class="cnt">${Object.keys(VEG).map(k=>`<div><span>${VEG[k][0]}</span><button data-vm="${k}" aria-label="Less ${VEG[k][0]}">−</button><b>${d.veg[k]}</b><button data-vp="${k}" aria-label="More ${VEG[k][0]}">+</button></div>`).join('')}</div>
 <div class="sect">SAUCES (tap to cycle)</div><div class="opts">${Object.keys(SAU).map(k=>`<button data-s="${k}" aria-pressed="${d.sauce[k]>0}">${SAU[k]}<small>${lv[d.sauce[k]]}</small></button>`).join('')}</div>
 <div class="sect">TOAST</div><div class="opts">${Object.keys(TOAST).map(k=>`<button data-t="${k}" aria-pressed="${d.toast===k}">${TOAST[k]}</button>`).join('')}</div>
 <div class="row"><button class="btn gd" id="rs">Add it to the menu</button></div>
 ${L.recipes.length?`<div class="sect">YOUR CREATIONS</div>${L.recipes.map((r,i)=>`<div class="box" style="display:flex;align-items:center;gap:8px"><span style="flex:1"><b>${esc(r.name)}</b><br><small>${money(recipePrice(r.name))} · ordered ${r.orders||0} times</small></span><button class="btn lt" data-del="${i}" style="flex:none;min-width:0">Remove</button></div>`).join('')}`:''}`,office);
  const nm=$('rn');nm.oninput=()=>d.name=nm.value;$('sg1').onclick=()=>{Object.assign(d,{name:'The Pompey Special',size:'Large',meat:{chicken:2,lamb:1,beef:0},veg:{...d.veg,chips:3,pickles:2,onion:0,tomato:0,lettuce:0},sauce:{garlic:3,tahini:0,chilli:0,ketchup:0},toast:'toasted'});draw()};
  $('sg2').onclick=()=>{Object.assign(d,{name:'The Malvika Special',size:'Regular',bread:'Saj bread',meat:{chicken:1,lamb:0,beef:0},veg:{tomato:3,onion:0,lettuce:2,pickles:0,parsley:2,chips:2,cucumber:0,turnip:1},sauce:{garlic:3,tahini:0,chilli:1,ketchup:0},toast:'crispy'});draw()};
  const q=s=>$('ovB').querySelectorAll(s);
  q('[data-b]').forEach(b=>b.onclick=()=>{d.bread=b.dataset.b;draw()});q('[data-z]').forEach(b=>b.onclick=()=>{d.size=b.dataset.z;draw()});q('[data-m]').forEach(b=>b.onclick=()=>{d.meat[b.dataset.m]=(d.meat[b.dataset.m]+1)%3;draw()});
  q('[data-vm]').forEach(b=>b.onclick=()=>{d.veg[b.dataset.vm]=Math.max(0,d.veg[b.dataset.vm]-1);draw()});q('[data-vp]').forEach(b=>b.onclick=()=>{d.veg[b.dataset.vp]=Math.min(6,d.veg[b.dataset.vp]+1);draw()});
  q('[data-s]').forEach(b=>b.onclick=()=>{d.sauce[b.dataset.s]=(d.sauce[b.dataset.s]+1)%4;draw()});q('[data-t]').forEach(b=>b.onclick=()=>{d.toast=b.dataset.t;draw()});
  q('[data-del]').forEach(b=>b.onclick=()=>{L.recipes.splice(+b.dataset.del,1);save();draw()});
  $('rs').onclick=()=>{const n=d.name.trim();if(!n){toast('It needs a name. Even I know that.');return}if(MENU[n]||L.recipes.some(r=>r.name.toLowerCase()===n.toLowerCase())){toast('That name is taken. Be original.');return}
   const meat=[];Object.entries(d.meat).forEach(([m,v])=>{for(let k=0;k<v;k++)meat.push(m)});if(!meat.length){toast('A shawarma with no meat. Bold. Pick a meat.');return}
   const spec={kind:'wrap',meat,prot:null,size:d.size,bread:d.bread,veg:Object.fromEntries(Object.entries(d.veg).filter(([k,v])=>v)),sauce:Object.fromEntries(Object.entries(d.sauce).filter(([k,v])=>v).map(([k,v])=>[k,gv[v]])),toast:d.toast,said:[]};spec.noveg=[];
   L.recipes.push({name:n,spec,orders:0});save();event2('On the menu!',`${n} is now on the ${SHOP} menu at ${money(recipePrice(n))}. Customers will start asking for it by name.`,[['Brilliant','gd']],()=>recipeLab());if(/malvika/i.test(n))setTimeout(()=>toast("A shawarma named after me? I'm… fine. I'm fine."),400)}};draw()}

/* ---------- stock ---------- */
function stockRoom(after){openOv('Stock room',`<div class="inv"><h4>Ingredient inventory</h4>${Object.keys(INV0).map(k=>{const p=Math.round(L.inv[k]/INV0[k]*100);const low=p<30;return `<div class="it"><span>${INVN[k]}</span><em class="${low?'low':''}">${low?'Low stock':p+'%'}</em><button data-r="${k}" ${p>=100?'disabled':''}>Restock · ${Math.ceil(INVC[k]*(1-L.inv[k]/INV0[k]))||0}</button><div class="bar"><i class="${low?'low':''}" style="width:${p}%"></i></div></div>`}).join('')}</div>
 <div class="row"><button class="btn gd" id="rAll">Restock everything · ${restockAll(true)} coins</button></div><p style="color:#e8c8b0;font-size:13px">Costs come out of your Jojo Coins. Wasted and burnt food still uses stock.</p>`,after||office);
 $('ovB').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const k=b.dataset.r;const c=Math.ceil(INVC[k]*(1-L.inv[k]/INV0[k]));if(coinsV<c){toast('Not enough coins. Sell more shawarma.');return}coins(-c);L.inv[k]=INV0[k];save();stockRoom(after)});
 $('rAll').onclick=()=>{const c=restockAll(true);if(coinsV<c){toast('Not enough coins for everything.');return}coins(-c);Object.keys(INV0).forEach(k=>L.inv[k]=INV0[k]);save();stockRoom(after)}}
function restockAll(q){return Object.keys(INV0).reduce((a,k)=>a+Math.ceil(INVC[k]*(1-L.inv[k]/INV0[k])),0)}

/* ---------- upgrades ---------- */
const EQUIP=[['knife','Sharp carving knife','A wider golden window when slicing from the spits.',60],['spitT','Spit thermometers','Shows exactly how cooked each spit is.',80],['scale','Sauce scale','Shows sauce weight in grams.',90],['grillT','Grill thermometer','Shows how toasted each wrap is.',90],['stone','Stone-baked pizza oven','Wider baking windows and bakes faster.',150],['timer','Fryer timer','Shows how golden the chips are.',70],['slot3','Third grill slot','Toast three things at once.',140]];
const DECOR=[['flag','Pompey flag','A Portsmouth flag above the counter.',40],['lights','Fairy lights','Warm lights along the shelves.',35],['neon','JoJo neon sign','A glowing pink neon sign.',80],['plants','Plants','Hanging greenery.',30],['photo','Malvika\'s photo','A framed photo by the till. She insisted.',25],['bluebells','Bluebells','A little vase of his favourite flowers.',30]];
function tierArt(k){const bg=['#e9d6c0','#f3d9c0','#2f5a6a','#3a1a10'][k];return `<svg viewBox="0 0 320 120"><rect width="320" height="120" fill="${bg}"/>${k===0?`<rect x="20" y="60" width="280" height="40" fill="#c9cfd6"/><rect x="40" y="30" width="20" height="40" rx="6" fill="#c8842a"/><rect x="70" y="30" width="20" height="40" rx="6" fill="#8a4a2a"/><rect x="200" y="40" width="80" height="20" fill="#fff"/>`:k===1?`<rect x="0" y="80" width="320" height="40" fill="#b07a4e"/>${[40,140,240].map(x=>`<rect x="${x}" y="70" width="60" height="8" fill="#6b4024"/><rect x="${x+8}" y="78" width="6" height="26" fill="#6b4024"/><rect x="${x+46}" y="78" width="6" height="26" fill="#6b4024"/>`).join('')}<rect x="20" y="10" width="280" height="40" fill="#fff6e8"/>`:k===2?`<rect x="0" y="80" width="320" height="40" fill="#c8a878"/>${[50,170].map(x=>`<path d="M${x} 40 l50 -24 l50 24z" fill="#2f4f9a"/><rect x="${x+48}" y="40" width="4" height="44" fill="#555"/><rect x="${x+20}" y="84" width="60" height="6" fill="#fff"/>`).join('')}${[30,120,210,290].map(x=>`<circle cx="${x}" cy="14" r="5" fill="#ffd76a"/>`).join('')}`:`<rect x="0" y="80" width="320" height="40" fill="#5a2a14"/>${[40,110,180,250].map(x=>`<path d="M${x+10} 30 q10 -30 20 0" fill="#ff8a3a"/><rect x="${x}" y="30" width="40" height="40" rx="6" fill="#8a3a1a"/>`).join('')}<rect x="10" y="6" width="300" height="10" fill="#f2c46b"/>`}</svg>`}
function upgrades(){const nx=TIERS[L.tier+1];openOv('Upgrades',`${TIERS.map((t,k)=>`<div class="tier">${tierArt(k)}<div><b>Level ${k+1}: ${esc(t.n)}</b><p>${esc(t.d)}</p>${k<=L.tier?'<em style="font-weight:900;color:#2f7a4f">✓ Yours</em>':k===L.tier+1?`<button class="btn gd" id="tUp">Upgrade · ${t.cost} coins</button><p style="font-size:12.5px;margin-top:6px">Needs a ${t.rate.toFixed(1)}★ rating (you have ${rating().toFixed(1)}) and ${t.day} days of trading (you've done ${L.day-1}).</p>`:'<em style="font-weight:900;color:#8a6a5a">Locked</em>'}</div></div>`).join('')}
 <div class="sect">KITCHEN EQUIPMENT</div><div class="cards">${EQUIP.map(([k,n,d,c])=>`<button class="card ${has(k)?'':''}" data-e="${k}" ${has(k)?'disabled':''}><b>${n}</b><small>${d}</small><em>${has(k)?'✓ Installed':c+' coins'}</em></button>`).join('')}</div>
 <div class="sect">DECOR</div><div class="cards">${DECOR.map(([k,n,d,c])=>`<button class="card" data-d="${k}" ${L.decor.includes(k)?'disabled':''}><b>${n}</b><small>${d}</small><em>${L.decor.includes(k)?'✓ Up':c+' coins'}</em></button>`).join('')}</div>`,office);
 if($('tUp'))$('tUp').onclick=()=>{if(rating()<nx.rate){toast(`Your rating is ${rating().toFixed(1)}. Customers need to like you more first.`);return}if(L.day-1<nx.day){toast(`Trade for ${nx.day} days first. Patience, mogul.`);return}if(coinsV<nx.cost){toast('Not enough coins. Sell more shawarma.');return}coins(-nx.cost);L.tier++;save();event2(`Welcome to ${nx.n}`,nx.d,[['Amazing','gd']],()=>upgrades());setTimeout(()=>toast(L.tier===3?'An empire. I should have charged you rent.':'Look at you, expanding. Very entrepreneurial.'),400)};
 $('ovB').querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const e=EQUIP.find(x=>x[0]===b.dataset.e);if(coinsV<e[3]){toast('Not enough coins.');return}coins(-e[3]);L.upg.push(e[0]);save();upgrades()});
 $('ovB').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const e=DECOR.find(x=>x[0]===b.dataset.d);if(coinsV<e[3]){toast('Not enough coins.');return}coins(-e[3]);L.decor.push(e[0]);save();upgrades();if(e[0]==='photo')toast('Excellent choice. Best decoration in the shop.')})}

/* ---------- challenges ---------- */
const CH=[
 {id:'master',n:'Shawarma Master',d:'Ten perfect shawarma orders in a row. One mistake ends it.',plan:10,main:['Chicken shawarma','Lamb shawarma','Beef shawarma','Mixed shawarma'],noExtras:true,need:'streak',reward:120},
 {id:'pizza',n:'Pizza Perfection',d:'Five pizzas without a mistake (90% or better each).',plan:5,main:['Margherita','Pepperoni','Vegetarian pizza','Chicken shawarma pizza'],noExtras:true,need:'streak',reward:100},
 {id:'rush',n:'Football Rush',d:'Serve fifteen football fans before kick-off. Ten minutes on the clock.',plan:15,only:'fan',rush:true,timer:600,need:'all',reward:150},
 {id:'mystery',n:'Mystery Order',d:'Each order disappears after five seconds. Memorise it. Five orders, 75% or better each.',plan:5,mystery:true,noExtras:true,need:'min75',reward:100},
 {id:'garlic',n:'The Garlic Challenge',d:'Five wraps with exact garlic sauce in grams. No scale, no readout. Within 3 g each.',plan:5,garlic:true,main:['Chicken shawarma'],noExtras:true,need:'garlic',reward:90},
 {id:'speed',n:'Speed Chef',d:'As many meals as possible in three minutes. Anything under 60% doesn\'t count.',plan:99,timer:180,need:'speed',reward:0,main:['Chicken shawarma','Falafel wrap','Pepperoni'],noExtras:true},
 {id:'zero',n:'Zero Waste',d:'A full six-order shift without wasting a single ingredient.',plan:6,need:'zero',reward:110},
 {id:'michelin',n:'Michelin Malvika',d:'Five extremely picky orders from Malvika. 85% or better on every one.',plan:5,only:'malvika',need:'min85',reward:200}];
function challenges(){openOv('Challenges',`<p style="margin:0;color:#f0d8c0">Challenges use your stock and count towards your rating. Winning one earns a trophy for the library.</p><div class="cards">${CH.map(c=>{const r=L.ch[c.id]||{};return `<button class="card" data-c="${c.id}"><b>${c.n}</b><small>${c.d}</small><em>${r.won?'🏆 Won':''}${c.id==='speed'&&r.best?` Best: ${r.best} meals`:''}${!r.won&&!r.best?(r.tries?`${r.tries} attempt${r.tries>1?'s':''}`:'Not tried'):''}</em></button>`}).join('')}</div>`,office);
 $('ovB').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=CH.find(x=>x.id===b.dataset.c);if(SH&&!SH.over&&(SH.tk.length||SH.q.length)){event2('Finish today first?','Starting a challenge ends the current shift. Customers still waiting will leave.',[['Cancel','lt'],['Start anyway','gd']],i=>{if(i)begin(c)});return}begin(c)})}
function begin(c){L.ch[c.id]=L.ch[c.id]||{};L.ch[c.id].tries=(L.ch[c.id].tries||0)+1;save();$('ov').classList.add('off');ovBack=null;startDay({...c,intro:{master:'Ten perfect in a row. No pressure. Lots of pressure.',pizza:'Five flawless pizzas. Even the cutting counts.',rush:"Kick-off in ten minutes. Fifteen hungry Pompey fans. Go.",mystery:'Five seconds to memorise each order. I believe in you. Mostly.',garlic:'Exact grams of garlic. You will smell of it for a week.',speed:'Three minutes. As many meals as you can. Go, go, go.',zero:'Zero waste. Every tomato counts.',michelin:'Five orders from me. I will be extremely difficult. On purpose.'}[c.id]})}
function checkChallenge(o,J){const c=SH.ch;if(!c)return;
 if(c.need==='streak'&&J.tot<.9)return endChallenge(false,`Order #${o.id} scored ${Math.round(J.tot*100)}%.`);
 if(c.need==='min75'&&J.tot<.75)return endChallenge(false,`Order #${o.id} scored ${Math.round(J.tot*100)}%.`);
 if(c.need==='min85'&&J.tot<.85)return endChallenge(false,`Malvika gave you ${Math.round(J.tot*100)}%. She is not impressed.`);
 if(c.need==='garlic'){const g=o.items[0].b.garlicG||0,tg=o.items[0].spec.sauce.garlic;if(Math.abs(g-tg)>3)return endChallenge(false,`You put ${g.toFixed(1)} g of garlic sauce on. They asked for ${tg} g.`)}
 if(c.need==='zero'&&SH.waste>0)return endChallenge(false,'Something went in the bin.');
 if(c.need==='speed'){if(J.tot>=.6)SH.speedN=(SH.speedN||0)+1;return}
 if(SH.done>=c.plan)endChallenge(true)}
function endChallenge(won,why){const c=SH.ch;SH.over=true;resetEquip();let msg=why||'';
 if(c.need==='speed'){const n=SH.speedN||0;const r=L.ch[c.id];const best=Math.max(r.best||0,n);r.best=best;if(n>=6&&!r.won){r.won=true;won=true}msg=`${n} meals in three minutes.${n>=6?' Trophy earned!':' Six earns the trophy.'} Your best: ${best}.`;coins(n*4)}
 if(won&&c.need!=='speed'){L.ch[c.id].won=true;coins(c.reward);msg=`Trophy earned and ${c.reward} coins.`}
 if(won&&!L.trophies.includes(c.n))L.trophies.push(c.n);save();
 SH.tk=[];SH.q=[];renderAll();
 event2(won?`${c.n}: complete!`:`${c.n}: failed`,msg,[['Office','lt'],['Back to normal service','gd']],i=>{if(i)startDay();else office()});
 setTimeout(()=>toast(won?rnd(["Okay, that was actually impressive.","Fine. You're good at this. Don't tell anyone I said so."]):rnd(["Wow. You're really bad at this, huh?","So close. Not really, but so close."])),600)}

/* ---------- end of day ---------- */
function endDay(){SH.over=true;resetEquip();if(SH.ch){if(SH.ch.need==='speed')return endChallenge(false);return endChallenge(SH.done>=SH.ch.plan&&SH.lost===0, SH.lost?`${SH.lost} customer${SH.lost>1?'s':''} walked out.`:'')}
 const avg=SH.scores.length?SH.scores.reduce((a,b)=>a+b,0)/SH.scores.length:0;L.day++;L.stats.best=Math.max(L.stats.best,SH.rev);save();
 openOv(`End of day ${L.day-1}`,`<div class="stats"><div><small>Today's revenue</small><b>${money(SH.rev)}</b></div><div><small>Customer rating</small><b>${(1+4*avg).toFixed(1)} / 5</b></div><div><small>Orders completed</small><b>${SH.done}</b></div><div><small>Perfect orders</small><b>${SH.perfect}</b></div><div><small>Tips</small><b>${money(SH.tips)}</b></div><div><small>Walked out</small><b>${SH.lost}</b></div><div><small>Wasted ingredients</small><b>${SH.waste}</b></div><div><small>Best day ever</small><b>${money(L.stats.best)}</b></div></div>
 <div class="row"><button class="btn lt" id="eS">Stock room</button><button class="btn lt" id="eU">Upgrades</button></div><div class="row"><button class="btn lt" id="eO">Office</button><button class="btn gd" id="eN">Open for day ${L.day}</button></div>`,()=>{});
 $('eS').onclick=()=>stockRoom(endDayBack);$('eU').onclick=upgrades;$('eO').onclick=office;$('eN').onclick=()=>{$('ov').classList.add('off');ovBack=null;startDay()};
 const low=Object.keys(INV0).filter(k=>L.inv[k]/INV0[k]<.3);setTimeout(()=>toast(low.length?`You're low on ${join(low.map(k=>INVN[k].toLowerCase()))}. Restock before you open.`:rnd(MALV_L.out)),700)}
function endDayBack(){office()}

/* ================= BOOT ================= */
renderClock();$('coinN').textContent=coinsV;
