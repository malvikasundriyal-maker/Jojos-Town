/* ================= JoJo's Town voices =================
   Everyone who talks gets a voice: men get a male voice, women a female voice,
   each with their own pitch so the family sound different.
   VOX.say(text, who)  -> speaks as that character
   Speech bubbles (.bubble with <i>Name</i>) are read aloud automatically.
   "Read everything aloud" (per player) also reads pop-ups and hints. */

/* ---- make speech reliable on phones ----
   iPhones only allow speech after a tap, Chrome sometimes drops a line said straight after cancel(),
   and long lines get cut off. Patch speechSynthesis once for every page. */
(function(){try{const ss=window.speechSynthesis;if(!ss||ss.__jojo)return;ss.__jojo=true;
 const oSpeak=ss.speak.bind(ss),oCancel=ss.cancel.bind(ss);let last=0;const keep=[];
 ss.cancel=function(){last=Date.now();try{oCancel()}catch(e){}};
 let heard=false,warned=false;
 function banner(){if(warned||heard)return;warned=true;try{if(sessionStorage.getItem('voxWarned'))return;sessionStorage.setItem('voxWarned','1')}catch(e){}
  const b=document.createElement('div');b.id='voxBan';b.setAttribute('role','status');
  b.style.cssText='position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translateX(-50%);z-index:300;width:min(460px,calc(100% - 20px));background:#fbf4e6;color:#2b2230;border-radius:18px;padding:12px 14px;box-shadow:0 10px 26px rgba(0,0,0,.45);font:700 14px/1.35 Nunito,system-ui,sans-serif';
  const voices=(()=>{try{return ss.getVoices().length}catch(e){return 0}})();
  b.innerHTML='<b style="display:block;font:700 16px Georgia,serif;color:#7a2f3a">🔇 Can\'t hear Malvika?</b>'+(voices?'This browser is blocking her voice. Tap the button to try again. Still nothing? Turn the volume up, switch off silent mode, or open the link in Safari or Chrome.':'This browser has no voices installed, so she can only type here. Open the link in Safari (iPhone) or Chrome (Android) to hear her.')+'<div style="display:flex;gap:8px;margin-top:8px"><button id="voxTry" style="flex:1;border:0;border-radius:999px;background:#7a2f3a;color:#fff;font:900 14px Nunito,sans-serif;padding:10px;min-height:42px">🔊 Tap to try again</button><button id="voxNo" style="border:0;border-radius:999px;background:#efe4cf;color:#7a2f3a;font:900 14px Nunito,sans-serif;padding:10px 14px">Close</button></div>';
  document.body.appendChild(b);
  b.querySelector('#voxNo').onclick=()=>b.remove();
  b.querySelector('#voxTry').onclick=()=>{try{oCancel();ss.resume();const u=new SpeechSynthesisUtterance("Hello, my dearest. Can you hear me now?");u.lang='en-GB';u.pitch=1.15;u.onstart=()=>{heard=true;b.remove()};oSpeak(u);setTimeout(()=>{if(!heard)b.querySelector('#voxTry').textContent='Still blocked here. Try Safari or Chrome'},2500)}catch(e){}}}
 ss.speak=function(u){keep.push(u);if(keep.length>20)keep.shift();try{ss.resume()}catch(e){}
  if(u&&u.text&&u.text.trim()&&u.volume!==0){try{u.addEventListener('start',()=>{heard=true;const b=document.getElementById('voxBan');if(b)b.remove()})}catch(e){}
   setTimeout(()=>{if(!heard&&document.visibilityState==='visible'&&document.body)banner()},3500)}
  const d=Date.now()-last<120?120:0;setTimeout(()=>{try{oSpeak(u)}catch(e){}},d)};
 let unlocked=false;const unlock=()=>{if(unlocked)return;unlocked=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;oSpeak(u);ss.getVoices()}catch(e){}};
 ['pointerdown','touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,unlock,{capture:true,passive:true}));
 setInterval(()=>{try{if(ss.speaking&&ss.paused)ss.resume()}catch(e){}},1000);
}catch(e){}})();
(function(){
const FEMALE=new Set(['malvika','caroline','sally','pauline','nikola','nicola','esme','mum','granny','grandma','auntie','priya','aisha','megan','jas','zara','sophie','hannah','ellie','rosie','chloe','leah','niamh','mrs','nana','anna','liz','hamsini','kitchen']);
const MALE=new Set(['paul','ian','peter','chris','edward','eddie','george','ruben','joseph','jojo','dad','grandad','grandpa','uncle','dave','big','tom','callum','liam','ollie','kwame','ben','mo','femi','jack','harvey','arjun','kev','dr','sam','staff','daniel','kevin','jackson']);
const FEM=/female|woman|serena|kate|martha|libby|sonia|hazel|susan|mia|fiona|moira|tessa|karen|samantha|victoria|allison|ava|zira|aria|jenny|emma|amy|stephanie|catherine|shelley|sandy|flo|grandma|nicky|joanna|kendra|kimberly|salli|ivy|amelie/i;
const MALEV=/\bmale\b|daniel|arthur|george|ryan|oliver|thomas|guy|david|mark|fred|alex|rishi|aaron|gordon|lee|james|reed|rocko|eddy|grandpa|ralph|albert|bruce|junior|brian|matthew|joey|justin|russell|william/i;
let vF=null,vM=null;
function pick(){try{const all=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));const gb=v=>/en[-_]GB/i.test(v.lang);
  const f=all.filter(v=>FEM.test(v.name)&&!MALEV.test(v.name)),m=all.filter(v=>MALEV.test(v.name)&&!FEM.test(v.name));
  vF=f.find(gb)||f[0]||all.find(gb)||all[0]||null;vM=m.find(gb)||m[0]||all.find(v=>v!==vF&&gb(v))||vF}catch(e){}}
try{pick();speechSynthesis.addEventListener('voiceschanged',pick)}catch(e){}
function town(){try{return JSON.parse(localStorage.getItem('jojoTown')||'{}')}catch(e){return {}}}
function hash(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h}
const VOX=window.VOX={
 enabled(){return town().voice!==false},
 readAll(){return !!town().readAll},
 setReadAll(v){try{const t=town();t.readAll=!!v;localStorage.setItem('jojoTown',JSON.stringify(t))}catch(e){}},
 gender(who){const w=String(who||'').toLowerCase().trim();if(!w)return 'f';const first=w.replace(/^the /,'').split(/[\s·,]+/)[0];if(FEMALE.has(first))return 'f';if(MALE.has(first))return 'm';return hash(first)%2?'m':'f'},
 say(text,who='Malvika',opts={}){if(!VOX.enabled()||!text)return;try{if(!vF&&!vM)pick();const g=opts.g||VOX.gender(who);const u=new SpeechSynthesisUtterance(String(text).replace(/[*_#•]/g,'').replace(/£/g,' pounds ').replace(/\s+/g,' ').trim());
  const v=g==='m'?vM:vF;if(v){u.voice=v;u.lang=v.lang}else u.lang='en-GB';
  const k=String(who||'').toLowerCase();const h=hash(k);
  let pitch=g==='m'?0.85:1.12,rate=0.98;
  if(k==='malvika'){pitch=1.15;rate=.97}else{pitch+=((h%7)-3)*0.035;rate+=((h>>3)%5-2)*0.02}
  if(/grand|ian|peter|sally|pauline|nana/.test(k))rate-=.06;
  if(/george|esme|edward|eddie|ruben/.test(k))pitch+=.05;
  if(g==='m'&&v&&v===vF)pitch=Math.min(pitch,.7); /* only a female voice on this phone: drop it lower */
  u.pitch=Math.max(.5,Math.min(1.6,pitch));u.rate=Math.max(.8,Math.min(1.15,rate));
  if(opts.queue!==true)speechSynthesis.cancel();
  const parts=u.text.length>180?u.text.match(/[^.!?]+[.!?]*\s*/g):[u.text];
  parts.forEach((p,k)=>{const x=k?new SpeechSynthesisUtterance(p):u;if(k){x.voice=u.voice;x.lang=u.lang;x.pitch=u.pitch;x.rate=u.rate}else x.text=p;if(k===parts.length-1&&opts.onend)x.onend=opts.onend;speechSynthesis.speak(x)})}catch(e){}},
 stop(){try{speechSynthesis.cancel()}catch(e){}}
};
/* ---- speech bubble narrator ---- */
const seen=new WeakMap();let tmr=null,pending=null;
function bubbleText(b){const i=b.querySelector('i');const who=i?(i.childNodes[0]?i.childNodes[0].textContent:i.textContent).trim():'';let t='';b.childNodes.forEach(n=>{if(n!==i)t+=n.textContent+' '});return {who,t:t.trim()}}
function visible(el){return !!(el.offsetParent||el.getClientRects().length)&&getComputedStyle(el).visibility!=='hidden'}
function scan(){document.querySelectorAll('.bubble').forEach(b=>{if(b.closest('#mcSheet'))return;const {who,t}=bubbleText(b);const key=who+'|'+t;if(!t||seen.get(b)===key)return;seen.set(b,key);if(visible(b))pending={who:who||'Narrator',t}});
 if(VOX.readAll()){const ev=document.querySelector('#ev:not(.hidden) .card');if(ev&&visible(ev)){const key=ev.textContent;if(seen.get(ev)!==key){seen.set(ev,key);const b=ev.querySelector('b'),p=ev.querySelector('p');pending={who:'Malvika',t:((b?b.textContent+'. ':'')+(p?p.textContent:''))}}}
  const h=document.getElementById('hint');if(h&&visible(h)&&h.textContent.trim()){const key=h.textContent;if(seen.get(h)!==key){seen.set(h,key);if(!pending)pending={who:'Malvika',t:h.textContent}}}}
 if(pending){const p=pending;pending=null;VOX.say(p.t,p.who)}}
function start(){new MutationObserver(()=>{clearTimeout(tmr);tmr=setTimeout(scan,260)}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']})}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
