/* ============ CAFÉ SCENE ============ */
const W=2400,H=1000;
const SEATS=[1290,1365,1440,1515,1590,1665];
let present=[];
function pickPresent(){const must=['Paul','Caroline'];const rest=shuffle(NAMES.filter(n=>!must.includes(n)));present=shuffle([...must,...rest.slice(0,4)]);const b=bdayToday();if(b&&FAM[b]&&!present.includes(b))present[0]=b}
const has=d=>C.decor.includes(d);
function bottles(x,y,w,n,seed){let s='';for(let k=0;k<n;k++){const bx=x+k*(w/n),c=['#2f6b43','#7a1c2c','#c8a040','#3a5a8a','#5a3a20','#e8e0c8'][(k+seed)%6],h=46+((k*7+seed)%3)*8;s+=`<rect x="${bx}" y="${y-h}" width="${w/n-6}" height="${h}" rx="5" fill="${c}"/><rect x="${bx+(w/n-6)/2-3}" y="${y-h-14}" width="6" height="16" fill="${c}"/><rect x="${bx+2}" y="${y-h+14}" width="${w/n-10}" height="14" fill="#f3ead8" opacity=".8"/>`}return s}
function vines(x0,x1){let s='';for(let x=x0;x<x1;x+=46){const l=30+((x*7)%5)*14;s+=`<path d="M${x} 40 q${(x%3)*6-6} ${l/2} ${(x%5)-2} ${l}" stroke="#5f8a4a" stroke-width="3" fill="none"/>`;for(let k=0;k<4;k++)s+=`<ellipse cx="${x+((k%2)?6:-6)}" cy="${48+k*(l/4)}" rx="8" ry="5" fill="${k%2?'#7aa55a':'#6a9a4e'}" transform="rotate(${k%2?30:-30} ${x} ${48+k*(l/4)})"/>`}return s}
function hotRect(id,x,y,w,h,label){return `<rect class="hl" x="${x}" y="${y}" width="${w}" height="${h}" rx="16"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`}
function sceneSVG(){
 const photos=[['2023/01-family.jpg',-4],['2022/08-medals.jpg',3],['2023/04-parents-feb.jpg',-2],['2022/05-brothers-table.jpg',4],['2024/05-ruben-esme.jpg',-3],['2022/00-march-grandparents.jpg',2]];
 return `<svg id="sv" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMinYMid meet" role="img" aria-label="${esc(CAFE)}: bar, dessert station, family table, telly by the fireplace, photo wall and games corner">
<defs>
 <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8b89a"/><stop offset="1" stop-color="#93a685"/></linearGradient>
 <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4a2a"/><stop offset="1" stop-color="#5a3420"/></linearGradient>
 <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8703f"/><stop offset="1" stop-color="#7a4f2c"/></linearGradient>
 <radialGradient id="glow"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient>
 <radialGradient id="fire"><stop offset="0" stop-color="#ffe08a"/><stop offset=".5" stop-color="#ff8a3a"/><stop offset="1" stop-color="#c8321e" stop-opacity="0"/></radialGradient>
 <pattern id="tartan" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#3a5a9a"/><rect width="12" height="24" fill="#5a7ab8" opacity=".6"/><rect width="24" height="12" fill="#5a7ab8" opacity=".5"/><path d="M0 6h24M6 0v24" stroke="#e8d8b0" stroke-width="1.5" opacity=".7"/></pattern>
 <linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a5a"/><stop offset="1" stop-color="#7a6aa8"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#wl)"/>
${Array.from({length:60},(_,k)=>`<rect x="${k*40}" y="0" width="2" height="560" fill="#fff" opacity=".07"/>`).join('')}
<rect y="540" width="${W}" height="170" fill="url(#wd)"/>${Array.from({length:30},(_,k)=>`<rect x="${k*80+10}" y="556" width="60" height="136" rx="4" fill="none" stroke="#3a2214" stroke-width="3" opacity=".5"/>`).join('')}
<rect y="700" width="${W}" height="300" fill="url(#fl)"/>${Array.from({length:30},(_,k)=>`<path d="M${k*82} 700 L${k*82-60} 1000" stroke="rgba(0,0,0,.12)" stroke-width="3"/>`).join('')}
<rect y="0" width="${W}" height="40" fill="#5a3420"/>${[200,700,1200,1700,2200].map(x=>`<rect x="${x-14}" y="0" width="28" height="120" fill="#4a2a18"/><path d="M${x-150} 40 L${x} 110 L${x+150} 40" fill="none" stroke="#4a2a18" stroke-width="20"/>`).join('')}
${vines(0,W)}
${has('lights')?Array.from({length:48},(_,k)=>`<circle class="tw" style="animation-delay:${(k%5)*.3}s" cx="${k*50+20}" cy="${66+Math.sin(k*.9)*10}" r="5" fill="${['#ffd76a','#ff8a8a','#8ad0ff','#fff2b0'][k%4]}"/>`).join(''):''}
${[330,800,1360,1900].map(x=>`<g class="sway"><line x1="${x}" y1="40" x2="${x}" y2="130" stroke="#2a1a10" stroke-width="3"/><circle cx="${x}" cy="190" r="140" fill="url(#glow)"/><path d="M${x-36} 130 h72 l16 42 h-104z" fill="#2f4a3a"/><circle cx="${x}" cy="176" r="14" fill="#ffe08a"/></g>`).join('')}

<!-- window -->
<g><path d="M30 560 V250 a110 110 0 0 1 220 0 V560z" fill="#4a2a18"/><path d="M46 548 V254 a94 94 0 0 1 188 0 V548z" fill="url(#win)"/>
 ${Array.from({length:12},(_,k)=>`<circle class="tw" style="animation-delay:${k*.2}s" cx="${60+(k*37)%170}" cy="${200+(k*53)%150}" r="2.5" fill="#fff"/>`).join('')}
 <path d="M46 480 l30 -40 v-30 l16 -10 v40 l26 -24 l20 40 v-60 h14 v-20 l6 -20 l6 20 v20 h14 v80 l26 -30 l20 30 v74 h-178z" fill="#2a2240"/>
 <path d="M140 250 V548 M46 400 H234" stroke="#4a2a18" stroke-width="10"/>
 <rect x="20" y="556" width="240" height="18" rx="4" fill="#5a3420"/>${[50,110,170,220].map((x,k)=>`<circle cx="${x}" cy="548" r="14" fill="${['#e87aa0','#f2c46b','#f0a0c0','#ff8a8a'][k]}"/><circle cx="${x+10}" cy="540" r="10" fill="#7aa55a"/>`).join('')}</g>

<!-- chalkboard -->
<g transform="rotate(-2 345 330)"><rect x="268" y="200" width="160" height="270" rx="8" fill="#6b4024"/><rect x="280" y="212" width="136" height="246" fill="#2a332c"/>
 <text x="348" y="248" text-anchor="middle" font-family="Caveat" font-size="26" fill="#f3ead8">Today's Specials</text>
 ${['Pints & Ales','Wine list','Hot chocolates','Cakes & sweets','Family favourites'].map((t,k)=>`<text x="292" y="${290+k*34}" font-family="Caveat" font-size="22" fill="#e8dcc0">· ${t}</text>`).join('')}</g>

<!-- BAR -->
<g class="hot" data-z="bar" tabindex="0" role="button" aria-label="Bar counter">
 ${hotRect('bar',440,200,580,520)}
 <rect x="460" y="210" width="680" height="320" fill="#4a2a18"/>${[290,390,480].map(y=>`<rect x="460" y="${y}" width="680" height="10" fill="#7a4a2a"/>`).join('')}
 ${bottles(476,290,300,8,1)}${bottles(800,290,320,8,3)}${bottles(476,390,240,6,2)}${bottles(890,390,230,6,5)}${bottles(476,480,200,5,4)}
 <g>${[0,1,2,3,4,5].map(k=>`<rect x="${740+k*22}" y="${440}" width="16" height="38" rx="3" fill="#dfe8f0" opacity=".8"/>`).join('')}</g>
 <rect x="440" y="540" width="720" height="24" rx="6" fill="#8a5a34"/><rect x="448" y="564" width="704" height="146" fill="#6b4024"/>${[0,1,2,3,4,5].map(k=>`<rect x="${466+k*114}" y="580" width="96" height="114" rx="6" fill="none" stroke="#4a2a18" stroke-width="4"/>`).join('')}
 ${[620,670,720,770].map((x,k)=>`<rect x="${x}" y="470" width="14" height="72" fill="#c8a040"/><rect x="${x-8}" y="430" width="30" height="44" rx="8" fill="${['#d8b040','#b8462e','#2a2a2a','#3f6b4f'][k]}"/><circle cx="${x+7}" cy="452" r="7" fill="#fff6d6"/>`).join('')}
 <g><rect x="830" y="448" width="150" height="94" rx="10" fill="#c8ccd0"/><rect x="842" y="458" width="126" height="22" rx="4" fill="#3a3a3a"/>${[860,920].map(x=>`<rect x="${x}" y="484" width="30" height="16" fill="#555"/><rect x="${x+5}" y="510" width="20" height="26" rx="3" fill="#fff"/>`).join('')}<circle cx="960" cy="470" r="6" fill="#7cdc8c"/>${[0,1,2,3].map(k=>`<rect x="${840+k*34}" y="430" width="26" height="18" rx="4" fill="#fff"/>`).join('')}</g>
 ${has('scarf')?`<path d="M480 540 q100 40 200 0 l-10 70 h-14 l4 -50 q-80 30 -160 0 l4 50 h-14z" fill="#1f4fa0"/><path d="M480 548 q100 40 200 0" stroke="#fff" stroke-width="6" fill="none"/>`:''}
 ${[520,640,760,880].map(x=>`<g><rect x="${x-26}" y="640" width="52" height="16" rx="8" fill="#9a2e34"/><path d="M${x-18} 656 l-8 110 M${x+18} 656 l8 110 M${x-20} 720 h40" stroke="#4a2a18" stroke-width="6"/></g>`).join('')}
</g>
<g class="hot" data-z="dessert" tabindex="0" role="button" aria-label="Dessert station">
 ${hotRect('d',1000,400,170,320)}
 <path d="M1010 540 a70 76 0 0 1 140 0z" fill="#dfeef6" opacity=".7" stroke="#fff" stroke-width="3"/><rect x="1016" y="536" width="128" height="8" rx="3" fill="#c8a060"/>
 <rect x="1040" y="494" width="80" height="42" rx="4" fill="#f6dcc8"/><rect x="1040" y="510" width="80" height="8" fill="#c84a5a"/>${[1050,1070,1090,1110].map(x=>`<circle cx="${x}" cy="490" r="6" fill="#e0384d"/>`).join('')}
 <text x="1080" y="430" text-anchor="middle" font-family="Caveat" font-size="26" fill="#3a2214">Desserts</text>
</g>
<!-- sign -->
<g><rect x="520" y="70" width="560" height="120" rx="20" fill="#24432f" stroke="#e8c46a" stroke-width="6"/>
 <text x="800" y="128" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="${Math.min(44,Math.floor(900/Math.max(14,CAFE.length)))}" fill="#f6e3b0">${esc(CAFE.replace(/ & Bar$/,''))}</text>
 <text x="800" y="170" text-anchor="middle" font-family="Fraunces,serif" font-style="italic" font-size="26" fill="#e8c46a">Café &amp; Bar</text>
 <path d="M560 160 q20 -26 40 0 q-20 -8 -40 0M1040 160 q-20 -26 -40 0 q20 -8 40 0" fill="#9ab07a"/></g>
${has('jukebox')?`<g class="hot" data-z="jukebox" role="button" aria-label="Jukebox"><path d="M1180 700 V600 a40 40 0 0 1 80 0 V700z" fill="#9a2e34" stroke="#e8c46a" stroke-width="4"/><rect x="1192" y="620" width="56" height="40" rx="6" fill="#ffd76a" class="tw"/><rect x="1196" y="670" width="48" height="20" fill="#3a2214"/></g>`:''}

<!-- PHOTO WALL -->
<g class="hot" data-z="photos" tabindex="0" role="button" aria-label="Family photo wall">
 ${hotRect('p',1190,180,300,330)}
 ${photos.map(([p,r],k)=>{const x=1205+(k%3)*96,y=196+Math.floor(k/3)*150;return `<g transform="rotate(${r} ${x+42} ${y+60})"><rect x="${x}" y="${y}" width="86" height="120" fill="#c8a060"/><rect x="${x+6}" y="${y+6}" width="74" height="108" fill="#fff"/><image href="${p}" x="${x+9}" y="${y+9}" width="68" height="84" preserveAspectRatio="xMidYMid slice"/></g>`}).join('')}
 <text x="1340" y="500" text-anchor="middle" font-family="Caveat" font-size="26" fill="#3a2214">The family</text>
</g>
<!-- banner + shirt -->
<g><path d="M1510 170 h120 v220 l-60 -30 l-60 30z" fill="#1f4fa0"/><text x="1570" y="210" text-anchor="middle" font-family="Anton" font-size="24" fill="#fff">POMPEY</text>
 <circle cx="1570" cy="280" r="34" fill="#fff"/><path d="M1584 260 a26 26 0 1 0 0 40 a20 20 0 1 1 0 -40z" fill="#f2c46b"/><path d="M1568 268 l4 10 l11 1 l-8 7 l3 11 l-10 -6 l-10 6 l3 -11 l-8 -7 l11 -1z" fill="#f2c46b"/></g>
<g><rect x="1650" y="210" width="140" height="180" fill="#3a2214"/><rect x="1660" y="220" width="120" height="160" fill="#e8dcc8"/><path d="M1680 240 l20 -10 h40 l20 10 l14 30 l-18 8 v90 h-72 v-90 l-18 -8z" fill="#1f4fa0"/><text x="1720" y="290" text-anchor="middle" font-family="Anton" font-size="14" fill="#fff">SIMPSON</text><text x="1720" y="340" text-anchor="middle" font-family="Anton" font-size="44" fill="#fff">21</text></g>

<!-- TV + FIREPLACE -->
<g class="hot" data-z="tv" tabindex="0" role="button" aria-label="The telly: football trivia and match day">
 ${hotRect('t',1820,220,270,500)}
 <rect x="1830" y="230" width="250" height="150" rx="8" fill="#111"/><rect x="1840" y="240" width="230" height="130" fill="#2f8a3e"/>${[0,1,2,3,4].map(k=>`<rect x="${1840+k*46}" y="240" width="23" height="130" fill="#2a7d38"/>`).join('')}<rect x="1940" y="290" width="30" height="30" fill="none" stroke="#fff" stroke-width="2"/>
 ${[0,1,2,3,4,5].map(k=>`<circle r="5" fill="${k%2?'#d71920':'#1f4fa0'}"><animate attributeName="cx" values="${1860+k*30};${1900+k*25};${1860+k*30}" dur="${3+k*.7}s" repeatCount="indefinite"/><animate attributeName="cy" values="${260+k*16};${330-k*10};${260+k*16}" dur="${2.6+k*.5}s" repeatCount="indefinite"/></circle>`).join('')}
 <circle r="3" fill="#fff"><animate attributeName="cx" values="1880;2020;1940;1880" dur="4s" repeatCount="indefinite"/><animate attributeName="cy" values="300;270;350;300" dur="4s" repeatCount="indefinite"/></circle>
 <rect x="1810" y="440" width="290" height="24" rx="4" fill="#7a4a2a"/><rect x="1824" y="464" width="262" height="250" fill="#8a7a6a"/>${Array.from({length:12},(_,k)=>`<rect x="${1824+(k%4)*66}" y="${464+Math.floor(k/4)*84}" width="62" height="80" fill="none" stroke="#6a5a4a" stroke-width="3"/>`).join('')}
 <path d="M1880 714 V570 a75 75 0 0 1 150 0 V714z" fill="#1a120c"/><ellipse cx="1955" cy="690" rx="70" ry="44" fill="url(#fire)"/>
 <path class="fl1" d="M1920 700 q-10 -50 20 -90 q0 40 20 50 q10 -40 30 -60 q10 50 -10 100z" fill="#ff8a3a"/><path class="fl2" d="M1940 702 q-4 -30 14 -54 q4 24 14 30 q8 -20 16 -30 q4 30 -8 54z" fill="#ffd76a"/>
 <rect x="1900" y="700" width="110" height="14" rx="5" fill="#5a3420"/>
 ${has('tree')?`<g><path d="M1790 714 l-46 0 l46 -140 l46 140z" fill="#2f6b45"/><path d="M1790 600 l-34 60 h68z" fill="#3a7a52"/>${[0,1,2,3,4,5,6].map(k=>`<circle class="tw" style="animation-delay:${k*.2}s" cx="${1766+(k*13)%50}" cy="${620+(k*17)%86}" r="5" fill="${['#ff5a5a','#ffd25a','#5ad2ff'][k%3]}"/>`).join('')}<path d="M1790 566 l5 10 l11 1 l-8 7 l3 11 l-11 -6 l-10 6 l3 -11 l-8 -7 l11 -1z" fill="#f2c46b"/></g>`:''}
 ${has('stockings')?[1880,1950,2020].map((x,k)=>`<path d="M${x} 464 v30 l-14 12 a8 8 0 0 0 10 12 l20 -16 v-38z" fill="${['#c8323a','#2f6b45','#1f4fa0'][k]}"/><rect x="${x-4}" y="462" width="24" height="10" fill="#fff"/>`).join(''):''}
</g>
<!-- armchair -->
<g><path d="M2100 800 v-110 q0 -40 40 -40 h60 q40 0 40 40 v110z" fill="#8a2a30"/><rect x="2090" y="730" width="170" height="60" rx="20" fill="#9a3238"/><rect x="2080" y="700" width="34" height="100" rx="14" fill="#7a2228"/><rect x="2236" y="700" width="34" height="100" rx="14" fill="#7a2228"/><path d="M2130 690 h80 v70 h-80z" fill="url(#tartan)" transform="rotate(-8 2170 720)"/>
 ${has('cat')?`<g class="bob"><ellipse cx="2170" cy="722" rx="30" ry="18" fill="#fff"/><circle cx="2196" cy="708" r="14" fill="#fff"/><path d="M2186 698 l2 -10 l6 8M2200 696 l4 -10 l4 10" fill="#fff" stroke="#fff"/><circle cx="2150" cy="716" r="9" fill="#111"/><path d="M2142 728 q-20 6 -14 -10" stroke="#111" stroke-width="6" fill="none"/><text x="2170" y="680" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="20" fill="#fff">Baisey</text></g>`:''}</g>

<!-- GAMES CORNER -->
<g class="hot" data-z="games" tabindex="0" role="button" aria-label="Games corner">
 ${hotRect('g',2120,180,280,540)}
 <circle cx="2260" cy="300" r="96" fill="#3a2214"/><circle cx="2260" cy="300" r="84" fill="#111"/>${Array.from({length:20},(_,k)=>{const a1=(k*18-9-90)*Math.PI/180,a2=((k+1)*18-9-90)*Math.PI/180;return `<path d="M2260 300 L${2260+80*Math.cos(a1)} ${300+80*Math.sin(a1)} A80 80 0 0 1 ${2260+80*Math.cos(a2)} ${300+80*Math.sin(a2)}z" fill="${k%2?'#f3e6c8':'#1a1a1a'}"/>`}).join('')}
 <circle cx="2260" cy="300" r="52" fill="none" stroke="#2f7a4f" stroke-width="7" stroke-dasharray="10 10"/><circle cx="2260" cy="300" r="78" fill="none" stroke="#c8323a" stroke-width="7" stroke-dasharray="10 10"/><circle cx="2260" cy="300" r="10" fill="#c8323a"/>
 <path d="M2300 280 l40 -26 M2240 330 l-30 30" stroke="#c8a040" stroke-width="5"/>
 <rect x="2140" y="440" width="250" height="14" fill="#7a4a2a"/>${['CHESS','QUIZ','CONNECT 4','DOMINOES'].map((t,k)=>`<rect x="${2146+k*60}" y="${400}" width="54" height="40" rx="3" fill="${['#3a3a3a','#c8323a','#1f4fa0','#e8d8b0'][k]}"/><text x="${2173+k*60}" y="${425}" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="9" fill="${k===3?'#3a2214':'#fff'}">${t}</text>`).join('')}
 ${has('trophy')?`<g><path d="M2340 380 h40 v-8 q-2 -28 -20 -34 q-18 6 -20 34z" fill="#e8b840"/><rect x="2350" y="380" width="20" height="16" fill="#c8a040"/></g>`:''}
 <rect x="2140" y="780" width="250" height="130" rx="14" fill="#5a3420"/><rect x="2154" y="792" width="222" height="104" rx="8" fill="#2f7a4f"/>${[[2156,794],[2265,790],[2374,794],[2156,894],[2265,898],[2374,894]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#111"/>`).join('')}
 ${[[2310,830,'#c8323a'],[2324,838,'#f2c46b'],[2324,822,'#c8323a'],[2338,846,'#f2c46b'],[2338,830,'#111'],[2338,814,'#f2c46b'],[2200,846,'#fff']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`).join('')}
 <path d="M2180 870 L2120 960" stroke="#c8a060" stroke-width="6"/>
 <text x="2265" y="560" text-anchor="middle" font-family="Caveat" font-size="30" fill="#f3ead8">Games corner</text>
</g>

<!-- FAMILY TABLE -->
<g class="hot" data-z="table" aria-hidden="true">${hotRect('f',1220,640,520,280)}</g>
<ellipse cx="1480" cy="880" rx="300" ry="70" fill="#8a2a30" opacity=".85"/><ellipse cx="1480" cy="880" rx="270" ry="56" fill="none" stroke="#e8c46a" stroke-width="4" opacity=".7"/>
${SEATS.map(x=>`<path d="M${x-26} 790 v-80 q0 -14 14 -14 h24 q14 0 14 14 v80" fill="#5a3420"/>`).join('')}
<g id="famG"></g>
<ellipse cx="1478" cy="796" rx="250" ry="32" fill="#8a5a34"/><path d="M1228 796 v20 a250 32 0 0 0 500 0 v-20" fill="#6b4024"/>
<g id="tableTop">${[1330,1420,1520,1610].map((x,k)=>`<g><rect x="${x-12}" y="770" width="24" height="26" rx="3" fill="${['#e0a33a','#7a1c2c','#f6ecd8','#3a1e10'][k]}" opacity=".9"/></g>`).join('')}<rect x="1466" y="762" width="24" height="30" fill="#f3ead8"/><path d="M1478 762 q-6 -14 0 -20 q6 6 0 20" fill="#ffd76a" class="fl1"/></g>
${SEATS.map((x,k)=>k%2?'':`<path d="M${x-30} 930 v-90 q0 -14 14 -14 h32 q14 0 14 14 v90" fill="#6b4024" opacity=".9"/>`).join('')}
<!-- plants -->
${[[300,700],[1150,980],[2060,980]].map(([x,y])=>`<g><path d="M${x-26} ${y} h52 l-6 -44 h-40z" fill="#c8a080"/>${[0,1,2,3,4].map(k=>`<path d="M${x} ${y-44} q${-36+k*18} -40 ${-28+k*14} -80" stroke="#4f8a45" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}</g>`).join('')}
${has('plants')?[[600,980],[1780,980]].map(([x,y])=>`<g><path d="M${x-22} ${y} h44 l-6 -40 h-32z" fill="#3f6b4f"/><circle cx="${x}" cy="${y-60}" r="30" fill="#6a9a4e"/><circle cx="${x-12}" cy="${y-70}" r="8" fill="#f0a0c0"/><circle cx="${x+14}" cy="${y-56}" r="8" fill="#ffd76a"/></g>`).join(''):''}
${has('bunting')?(()=>{let s='';for(let k=0;k<40;k++){const x=k*60+20,y=150+Math.sin(k*.5)*14;s+=`<path d="M${x-22} ${y} h44 l-22 40z" fill="${k%2?'#1f4fa0':'#fff'}"/>`}return s})():''}
<g id="jailG"></g>
<g id="bubG"></g>
<g id="malvG"></g>
<g id="joeG"><image id="joeI" width="140" height="230"/><text id="joeN" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="20" fill="#fff" stroke="#000" stroke-width="4" paint-order="stroke">JoJo</text></g>
</svg>`}
$('room').innerHTML=sceneSVG();

/* family at the table */
function drawFamily(){$('famG').innerHTML=present.map((n,k)=>{const x=SEATS[k];const m=FAM[n].mood||'happy';return `<g class="hot bob" data-p="${n}" style="animation-delay:${-k*.4}s" role="button" tabindex="0" aria-label="Talk to ${n}"><image href="${spr(FAM[n].L,m)}" x="${x-62}" y="620" width="124" height="204"/><text x="${x}" y="612" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="17" fill="#fff" stroke="#3a2214" stroke-width="4" paint-order="stroke">${esc(n)}</text></g>`}).join('')}

/* Joseph walking */
const JY=770;let jx=1100,jt=1100,jcb=null,jph=0,jflip=false;
const FR={};function jFrame(ph,fl){const k=ph+'|'+fl;return FR[k]||(FR[k]=spr(JOE,'happy',ph,fl))}
function placeJoe(){const ph=jx===jt?0:[.8,2.4,4,5.6][Math.floor(jph)%4];$('joeI').setAttribute('href',jFrame(ph,jflip));$('joeI').setAttribute('x',jx-70);$('joeI').setAttribute('y',JY);$('joeN').setAttribute('x',jx);$('joeN').setAttribute('y',JY+4)}
function walkTo(x,cb){jt=clamp(x,80,W-80);jcb=cb||null;jflip=jt<jx;if(Math.abs(jt-jx)<8){jx=jt;placeJoe();const f=jcb;jcb=null;f&&f()}}
let lastT=performance.now();
function loop(t){const dt=Math.min(.05,(t-lastT)/1000);lastT=t;
 if(jx!==jt){const d=jt-jx,s=still?1e4:520*dt;if(Math.abs(d)<=s){jx=jt;placeJoe();const f=jcb;jcb=null;f&&setTimeout(f,120)}else{jx+=Math.sign(d)*s;jph+=dt*8;placeJoe();follow()}}
 malvStep(dt);requestAnimationFrame(loop)}
function scale(){const s=$('sv');return s.getBoundingClientRect().height/H}
function follow(){const r=$('room'),sc=scale(),px=jx*sc;if(px<r.scrollLeft+r.clientWidth*.2||px>r.scrollLeft+r.clientWidth*.8)r.scrollLeft=px-r.clientWidth/2}
function centerX(x){const r=$('room');r.scrollTo({left:x*scale()-r.clientWidth/2,behavior:still?'auto':'smooth'})}
const ZX={bar:760,dessert:1080,table:1480,games:2260,tv:1955,photos:1340,jukebox:1220};
function go(z){if(z==='board')return openBoard();if(z==='shop')return openShop();centerX(ZX[z]||jx);walkTo(ZX[z]||jx,()=>zone(z))}
function zone(z){if(z==='bar')openStation(null,'bar');else if(z==='dessert')openStation(null,'dessert');else if(z==='table')openTable();else if(z==='games')openGames();else if(z==='tv')openTV();else if(z==='photos')openPhotos();else if(z==='jukebox'){music(!musOn);toast(musOn?'Jukebox on. Your dad has requested "Play Up Pompey" four times.':'Peace and quiet.')}}
$('room').addEventListener('click',e=>{const p=e.target.closest('[data-p]');if(p){const n=p.dataset.p;walkTo(SEATS[present.indexOf(n)],()=>talkTo(n));return}const m=e.target.closest('#malvG');if(m){mq('idle');return}const h=e.target.closest('[data-z]');if(h){go(h.dataset.z);return}
 const sv=$('sv').getBoundingClientRect();const x=(e.clientX-sv.left)/scale();walkTo(x)});
$('room').addEventListener('keydown',e=>{if(e.key!=='Enter')return;const p=e.target.closest('[data-p]');if(p)return talkTo(p.dataset.p);const h=e.target.closest('[data-z]');if(h)go(h.dataset.z)});
$('dock').addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(b)go(b.dataset.z)});
$('toTown').onclick=()=>{location.href='index.html#back'};
function refreshScene(){drawFamily();renderHud()}

/* ambient chatter */
const AMB={Paul:["Come on, Pompey…","Who's buying the next round?"],Caroline:["Has anyone eaten?","Joseph, sit down for a minute."],Ian:["In the Navy we'd call that a calm sea.","Lovely fire, this."],Sally:["Tennis next summer, Joseph!","Oh, isn't this nice."],Peter:["Chess later, Joseph?","Pauline, have you seen my glasses?"],Pauline:["Peter, they're on your head.","Is there cake?"],Nikola:["We should do this every week.","Chris, put your phone away."],Chris:["Pub quiz at eight!","Pompey scored? No way."],Edward:["GTA 6 is unreal, honestly.","Pool. Me and you. Now."],George:["Just one pint…","I'm basically eighteen."],Ruben:["Bet I know more Pompey facts than you.","Table football?"],Esme:["Can my hot chocolate have glitter?","Connect Four, anyone?"]};
let bubT;function chatter(){if(document.hidden||!present.length)return;const k=RI(0,present.length-1),n=present[k],t=rnd(AMB[n]);const x=SEATS[k];const w=Math.max(150,t.length*10.5);$('bubG').innerHTML=`<g class="sbub"><rect x="${x-w/2}" y="550" width="${w}" height="40" rx="18"/><path d="M${x-8} 588 l8 14 l8 -14z" fill="#fff"/><text x="${x}" y="577" text-anchor="middle">${esc(t)}</text></g>`;clearTimeout(bubT);bubT=setTimeout(()=>$('bubG').innerHTML='',3600)}
setInterval(chatter,6500);

/* Malvika visits */
let mv={x:-120,t:-120,on:false,stay:0};
function malvStep(dt){if(!mv.on)return;if(mv.x!==mv.t){const d=mv.t-mv.x,s=300*dt;mv.x=Math.abs(d)<=s?mv.t:mv.x+Math.sign(d)*s;drawMalv()}else if(mv.t<0){mv.on=false;$('malvG').innerHTML=''}}
function drawMalv(){$('malvG').innerHTML=`<g class="hot" role="button" aria-label="Malvika"><image href="${spr(MALV,'happy',mv.x!==mv.t?((performance.now()/120|0)%4+1)*1.4:0,mv.t<mv.x)}" x="${mv.x-70}" y="${JY-10}" width="140" height="230"/><text x="${mv.x}" y="${JY-6}" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="20" fill="#ffd0e0" stroke="#000" stroke-width="4" paint-order="stroke">Malvika</text></g>`}
function malvVisit(){if(mv.on||document.querySelector('.ov:not(.off)'))return;mv={x:-120,t:R(360,700),on:true};drawMalv();setTimeout(()=>{if(mv.on){toast(rnd(MQ.idle),'quiet')}},2600);setTimeout(()=>{mv.t=-140},20000)}
setInterval(malvVisit,75000);

/* kids' jail */
let jail=null;
function toJail(n){jail={n,t:10};const draw=()=>{if(!jail){$('jailG').innerHTML='';return}$('jailG').innerHTML=`<g><rect x="300" y="740" width="150" height="200" rx="10" fill="#2b2b33" stroke="#888" stroke-width="6"/><image href="${spr(FAM[n].L,'sad')}" x="305" y="738" width="140" height="210"/>${[0,1,2,3,4,5].map(k=>`<rect x="${312+k*24}" y="744" width="7" height="192" fill="#aab"/>`).join('')}<rect x="300" y="900" width="150" height="40" fill="rgba(0,0,0,.7)"/><text x="375" y="928" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="18" fill="#fff">KIDS' JAIL ${jail.t}s</text></g>`};draw();const i=setInterval(()=>{if(!jail){clearInterval(i);return}jail.t--;if(jail.t<=0){jail=null;clearInterval(i);toast(`${n} is out of kids' jail. Lemonade only from now on.`,'quiet')}draw()},1000)}

/* ============ CONVERSATIONS ============ */
const CONV={
 Paul:[["What do you reckon Portsmouth's chances are this season?",[["Top half, easy.","That's my boy. Same seats on Sunday?","laugh",1],["Mid-table if we're lucky.","A realist. Your grandad would say the same. Still going Sunday though.","happy",1],["Who are Portsmouth?","…I'm going to pretend you didn't say that.","cross",-1]]],
  ["Sunday. Fratton Park. You, me, a pie and a pint. You in?",[["Always.","Good lad. I'll drive, you buy the pies.","laugh",2],["Can we sit somewhere warmer?","Warm? It's Fratton, son. That's the whole experience.","laugh",1],["I might be busy.","Busy? Busy with WHAT?","shock",0]]],
  ["Fancy a game of darts? Loser buys the next round.",[["You're on.","*darts","laugh",1],["Not tonight, Dad.","Scared, are we?","laugh",0],["Only if you go easy on me.","I never go easy. You know that.","laugh",1]]]],
 Caroline:[["Anyway, darling, how have you been feeling lately?",[["Honestly? A bit tired.","Then rest, love. You don't have to carry everything on your own. I'm always here.","sad",2],["Fine, Mum.","You always say that. I'll ask again later. And I'll keep asking.","happy",0],["Better now I'm here.","Oh, come here. That's the nicest thing you've said all year.","laugh",2]]],
  ["Have you actually eaten anything proper today, Joseph?",[["Does a shawarma count?","It counts as something. Barely.","laugh",0],["Yes, Mum.","Hmm. I'll believe it when I see it.","happy",1],["Not really.","Right. Proper dinner. No arguments.","cross",1]]],
  ["Make my hot chocolate look nice, won't you? Presentation matters.",[["I'll make it a work of art.","*order:hotchoc","happy",1],["It tastes the same either way.","Spoken exactly like your father.","cross",0],["Dessert Showdown instead?","*showdown","laugh",1]]]],
 Ian:[["You know, back when I was in the Navy...",[["Tell me the storm story again.","Waves taller than this building, lad. We held course all night. Never forgot it.","happy",2],["What did you miss most at sea?","Your grandmother. And a proper cup of tea. In that order. Usually.","laugh",2],["Grandad, you've told me this one.","And I'll tell it again. That's what grandads are for.","laugh",1]]],
  ["Fancy a game of Battleships? I warn you, I've had practice.",[["Anchors aweigh.","*battle","laugh",1],["You'll destroy me.","Probably. Come on anyway.","laugh",1],["Red wine first?","*order:wine","happy",1]]]],
 Sally:[["Tell me what you've been up to lately, darling.",[["Work, mostly. And Malvika.","Good. Both important. Don't forget to rest.","happy",1],["Not much, honestly.","Not much is fine too, you know. Life isn't a race.","happy",1],["Practising for our tennis tournament.","Oh, are you? I've been practising my volleys. Prepare yourself.","laugh",2]]],
  ["Same tennis tournament next summer, you and me?",[["Wouldn't miss it.","Good. That's a date, then.","laugh",2],["Only if you let me win.","I have never let anyone win in my life, darling.","laugh",1],["Memory game first?","*memory","happy",1]]]],
 Peter:[["Come and have a game of dominoes when you're finished. Or chess, if you're brave.",[["Chess. Let's go.","*chess","laugh",1],["Dominoes, then.","*dominoes","happy",1],["Later, I promise.","I'll hold you to that.","happy",1]]],
  ["Pauline says I'm terrible at technology. I've got a smartphone now.",[["Proud of you, Grandpa.","Thank you. Now, how do I turn it on?","laugh",2],["What's on it?","Mostly photos of you lot. And one of my thumb.","laugh",1],["Want me to set it up?","Would you? You're a good lad.","happy",2]]]],
 Pauline:[["Have you been keeping yourself busy?",[["Very.","Not too busy for your grandparents, I hope.","happy",1],["Trying to.","That's all any of us can do, love.","happy",1],["Busy making your dessert.","*order:dessert","laugh",1]]],
  ["Is that a dessert menu? Don't tell Peter.",[["Your secret's safe.","Good boy. Something with cream, please.","laugh",2],["PETER!","Joseph Simpson!","shock",0],["Memory game for it?","*memory","laugh",1]]]],
 Nikola:[["When are we all getting together again?",[["Christmas, surely.","Good. I'm holding everyone to it.","happy",2],["This is us together.","Fair point. Isn't it lovely?","laugh",1],["When you host.","Cheeky. But fine.","laugh",1]]],
  ["Coffee, please. Strong. Chris is driving me mad.",[["Coming right up.","*order:coffee","happy",1],["What's he done now?","He's been explaining offside to me. For an hour.","laugh",1],["Wine might help more.","*order:wine","laugh",1]]]],
 Chris:[["Fancy joining the pub quiz later?",[["Go on then.","*quiz","laugh",1],["Only if I'm captain.","Absolutely not. But you can be vice-captain.","laugh",1],["Darts first.","*darts","happy",1]]],
  ["Pint of whatever's good, mate.",[["Leave it with me.","*order:beer","happy",1],["The stout's good.","Go on then. Pour it properly, mind.","happy",1],["Coffee instead?","At this hour? Go on then.","laugh",0]]]],
 Edward:[["Have you played GTA 6 yet? I haven't slept. At all.",[["Not yet, no spoilers!","Fine. But the first mission? Insane.","laugh",1],["You need to sleep, mate.","Sleep is for people who've finished the main story.","laugh",1],["Bet I'd be better at it.","Bet you wouldn't. Pool table. Now.","cross",0]]],
  ["Bet you can't beat me at pool.",[["Rack 'em up.","*pool","laugh",1],["Noughts and crosses instead.","*ttt","laugh",1],["Not tonight.","Bottler.","laugh",0]]]],
 George:[["Come on, just one pint. Mum doesn't need to know.",[["Nice try. Milkshake?","*order:shake","cross",1],["Show me your ID then.","…I left it at home. In my other trousers.","shock",0],["Mum! George is—","SHH! Okay, okay!","shock",1]]],
  ["Connect Four. I've been practising. You're going down.",[["Bring it.","*c4","laugh",1],["You've said that before.","This time is different. Probably.","laugh",1],["After I've served everyone.","Bottler.","cross",0]]]],
 Ruben:[["Let's settle who's better at football.",[["Table football. Now.","*foos","laugh",1],["Pompey trivia.","*trivia","laugh",1],["You, obviously.","…That's not as fun. Say it with more pain.","laugh",0]]],
  ["Cola please, cuz. Lots of ice.",[["On it.","*order:soft","happy",1],["Beer?","Go on then. A pint.","laugh",1],["What's new?","Not much. Thinking about university. Scary.","sad",2]]]],
 Esme:[["Can you make my hot chocolate look pretty?",[["The prettiest in Hampshire.","*order:hotchoc","laugh",2],["It's a drink, not art.","Everything is art, Joseph.","cross",0],["Dessert Showdown?","*showdown","laugh",1]]],
  ["Will you take a photo of me for my story?",[["Of course.","Wait, wait, let me fix my hair. Okay, go!","laugh",2],["After this order.","Fine. But you promised.","happy",1],["Only if you beat me at memory.","*memory","laugh",1]]]]
};
let tkN=null,tkI=0;
function talkTo(n){tkN=n;tkI=(C.bonds['_'+n]||0)%CONV[n].length;C.bonds['_'+n]=(C.bonds['_'+n]||0)+1;openOv('talk');showConv()}
function hearts(n){const b=clamp(C.bonds[n]||0,0,10);return '♥'.repeat(Math.ceil(b/2))+'♡'.repeat(5-Math.ceil(b/2))}
function showConv(){const n=tkN,[line,ch]=CONV[n][tkI];$('tkT').textContent=`${n} · ${FAM[n].r}`;$('tkB').textContent=hearts(n);portrait($('tkC'),FAM[n].L,'happy');$('tkW').textContent=n;$('tkL').textContent=line;
 $('tkCh').innerHTML=shuffle(ch.map((c,i)=>[c,i])).map(([c,i])=>`<button data-i="${i}">${esc(c[0])}</button>`).join('');
 $('tkCh').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const c=ch[+b.dataset.i];C.bonds[n]=clamp((C.bonds[n]||0)+c[3],0,10);save();if(c[1].startsWith('*'))return act(n,c[1].slice(1));portrait($('tkC'),FAM[n].L,c[2]);FAM[n].mood=c[2];$('tkL').textContent=c[1];$('tkB').textContent=hearts(n);sfx(c[3]>0?'ok':'pop');
  $('tkCh').innerHTML=`<button data-a="more">Keep chatting</button><button data-a="bye">See you in a bit</button>`;$('tkCh').querySelector('[data-a=more]').onclick=()=>{tkI=(tkI+1)%CONV[n].length;showConv()};$('tkCh').querySelector('[data-a=bye]').onclick=closeOv})}
function act(n,a){if(a.startsWith('order:'))return openStation(n,'bar',a.slice(6));const map={darts:['darts',n],battle:['battle',n],chess:['chess',n],dominoes:['dominoes',n],pool:['pool',n],ttt:['ttt',n],c4:['c4',n],foos:['foos',n],trivia:['trivia',n],quiz:['quiz',n],memory:['memory',n],showdown:['showdown',n]};const g=map[a];if(g)startGame(g[0],g[1])}
function openTable(){openOv('gm');$('gmT').textContent='The family table';$('gmS').textContent='';$('gmB').innerHTML=`<p style="margin:4px 0 8px;color:#e8d8c0">Who do you want to sit with?</p><div class="cards">${present.map(n=>`<button class="card" data-n="${n}"><canvas width="80" height="80" style="width:56px;height:56px;border-radius:50%" data-f="${n}"></canvas><b>${esc(n)}</b><small>${esc(FAM[n].r)}</small><em>${hearts(n)}</em></button>`).join('')}</div>`;
 $('gmB').querySelectorAll('[data-f]').forEach(c=>face(c,FAM[c.dataset.f].L,'happy'));$('gmB').querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>talkTo(b.dataset.n))}

/* ============ PROFILES + BIRTHDAYS ============ */
const BDAY={Edward:[5,6],Joseph:[11,9],George:[11,23]};
function bdayToday(){const d=new Date();for(const[n,[m,dd]]of Object.entries(BDAY))if(d.getMonth()+1===m&&d.getDate()===dd)return n;return null}
function daysTo(m,d){const now=new Date();now.setHours(0,0,0,0);let t=new Date(now.getFullYear(),m-1,d);if(t<now)t=new Date(now.getFullYear()+1,m-1,d);return Math.round((t-now)/864e5)}
const PROF={
 Joseph:{r:'You',fav:'Shawarma from Lebanese Express',mem:'Pompey through and through. Birthday 9 November.',ph:'2024/13-eating.jpg',age:21},
 Paul:{fav:'Pint of lager, crisps',mem:'Sundays at Fratton Park, same seats, same pies.',ph:'2022/06-dad-eddie.jpg'},
 Caroline:{fav:'Hot chocolate with extra marshmallows',mem:'Always asks if you\'ve eaten. Always means it.',ph:'2024/09-mum-granny.jpg'},
 Ian:{fav:'A glass of red',mem:'Royal Navy officer. Medals and navy jacket, November 2022.',ph:'2022/08-medals.jpg'},
 Sally:{fav:'Red wine or a proper cup of tea',mem:'Your tennis tournament partner.',ph:'2023/21-kingston.jpg'},
 Peter:{fav:'Red wine, black coffee',mem:'Opened your 2022 memory book with a selfie.',ph:'2022/00-march-grandparents.jpg'},
 Pauline:{fav:'Red wine and anything with cream',mem:'Secret dessert enthusiast.',ph:'2022/00-march-grandparents.jpg'},
 Nikola:{fav:'Strong coffee',mem:'Mum\'s sister. Always planning the next get-together.',ph:'2023/01-family.jpg'},
 Chris:{fav:'A pint of whatever\'s good',mem:'Pub quiz regular.',ph:'2023/01-family.jpg'},
 Edward:{fav:'Cola, pub snacks',mem:'GTA 6 addict. Birthday 6 May.',ph:'2022/05-brothers-table.jpg'},
 George:{fav:'Milkshake. (Not a pint.)',mem:'Superhero in training. Birthday 23 November.',ph:'2023/12-george.jpg'},
 Ruben:{fav:'Cola with lots of ice',mem:'The giant tennis racket, June 2024.',ph:'2024/10-ruben-racket.jpg'},
 Esme:{fav:'The prettiest hot chocolate',mem:'Madrid with the grandparents, October 2024.',ph:'2024/14-madrid.jpg'}
};
function openPhotos(){openOv('gm');$('gmT').textContent='The family photo wall';$('gmS').textContent='';const all=['Joseph',...NAMES];
 $('gmB').innerHTML=`<div class="cards">${all.map(n=>`<button class="card" data-n="${n}"><canvas width="80" height="80" style="width:56px;height:56px;border-radius:50%" data-f="${n}"></canvas><b>${esc(n)}</b><small>${esc(n==='Joseph'?'You':FAM[n].r)}</small>${BDAY[n]?`<em>Birthday in ${daysTo(...BDAY[n])} days</em>`:''}</button>`).join('')}</div>`;
 $('gmB').querySelectorAll('[data-f]').forEach(c=>face(c,c.dataset.f==='Joseph'?JOE:FAM[c.dataset.f].L,'happy'));
 $('gmB').querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>profile(b.dataset.n))}
function profile(n){const p=PROF[n],f=FAM[n];const bd=BDAY[n];$('gmB').innerHTML=`<button class="pill" id="pBack">‹ All family</button><div class="panel" style="text-align:center"><canvas id="pC" width="180" height="240" style="width:120px;height:160px"></canvas><h3 style="margin:4px 0;font:700 24px Fraunces,serif;color:var(--gold)">${esc(n)} ${esc(SURN[n]||'Simpson')}</h3><div>${esc(n==='Joseph'?'You':f.r)}${(f?f.age:p.age)?` · age ${f?f.age:p.age}`:''}</div>${bd?`<div style="color:#f2c46b;font-weight:900">Birthday: ${bd[1]} ${['','January','February','March','April','May','June','July','August','September','October','November','December'][bd[0]]} · in ${daysTo(...bd)} days</div>`:''}${n!=='Joseph'?`<div style="font-size:22px;color:#ff8aa0;margin:4px 0">${hearts(n)}</div>`:''}</div>
 <div class="panel"><div class="sect">FAVOURITE ORDER</div>${esc(p.fav)}<div class="sect">A MEMORY</div>${esc(p.mem)}<img src="${p.ph}" alt="" style="width:100%;border-radius:12px;margin-top:10px;max-height:260px;object-fit:cover"></div>${n!=='Joseph'?`<div class="row"><button class="btn" id="pTalk">Talk to ${esc(n)}</button><button class="btn gd" id="pServe">Serve ${esc(n)}</button></div>`:''}`;
 portrait($('pC'),n==='Joseph'?JOE:f.L,'laugh');$('pBack').onclick=openPhotos;if(n!=='Joseph'){$('pTalk').onclick=()=>talkTo(n);$('pServe').onclick=()=>openStation(n,'bar')}}

/* ============ SHOP + LEADERBOARD ============ */
const DECOR=[['scarf','Pompey scarf on the bar',20],['lights','Fairy lights',25],['bunting','Pompey bunting',15],['plants','Flower pots',15],['tree','Christmas tree',30],['stockings','Stockings on the fireplace',20],['jukebox','Jukebox',40],['cat','Baisey on the armchair',35],['trophy','Darts trophy (win 3 darts games)',0]];
function openShop(){openOv('gm');$('gmT').textContent='Decor shop';$('gmS').textContent=coinsV+' coins';$('gmB').innerHTML=`<p style="color:#e8d8c0;margin:4px 0">Coins from Lebanese Express and the café pay for these.</p>`+DECOR.map(([id,n,p])=>`<div class="panel" style="display:flex;align-items:center;gap:10px"><div style="flex:1"><b>${esc(n)}</b></div>${has(id)?'<em style="color:#7cdc8c;font-style:normal;font-weight:900">Owned</em>':id==='trophy'?`<small>${C.wins.darts||0}/3 wins</small>`:`<button class="btn gd" data-b="${id}" ${coinsV<p?'disabled':''}>${p} coins</button>`}</div>`).join('');
 $('gmB').querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const it=DECOR.find(d=>d[0]===b.dataset.b);if(coinsV<it[2])return;coins(-it[2]);C.decor.push(it[0]);save();$('room').innerHTML=sceneSVG();drawFamily();placeJoe();sfx('coin');if(coinsV===0)toast("And this is why I'm concerned about your financial decisions.");openShop()})}
const LB={darts:['Darts (fewest darts to finish 301)',{Paul:24,Ian:27,Ruben:30,Chris:33,Edward:36,George:45},false],pool:['Pool (wins in a row)',{Edward:6,Ruben:4,Paul:3,Chris:3,George:1},true],quiz:['Pub quiz (best score /10)',{Chris:9,Ian:8,Sally:8,Ruben:7,Paul:6,Esme:6,George:4},true],trivia:['Pompey trivia (best /10)',{Paul:9,Ruben:8,Chris:7,Edward:6,George:5},true],memory:['Memory Master (fewest moves)',{Sally:14,Pauline:16,Esme:18,Caroline:19,George:24},false],c4:['Connect Four (wins vs George)',{Esme:5,Ruben:4,Edward:3},true],foos:['Table football (goal difference)',{Ruben:4,Edward:3,George:2,Paul:2},true],orders:['Café (perfect orders)',{Caroline:25,Ian:18,Paul:15},true]};
function openBoard(){openOv('gm');$('gmT').textContent='The Simpson Family Championship';$('gmS').textContent=title();
 const val=g=>g==='c4'?(C.wins.c4||0):g==='orders'?C.perfect:g==='pool'?(C.best.poolStreak||0):C.best[g];
 $('gmB').innerHTML=Object.entries(LB).map(([g,[name,rows,hi]])=>{const me=val(g);const list=Object.entries(rows).map(([n,v])=>[n,v]);if(me!=null&&me!==undefined)list.push(['Joseph',me]);list.sort((a,b)=>hi?b[1]-a[1]:a[1]-b[1]);return `<div class="panel"><div class="sect" style="margin-top:0">${esc(name.toUpperCase())}</div>${list.map(([n,v],i)=>`<div style="display:flex;gap:8px;padding:3px 0;${n==='Joseph'?'color:#f2c46b;font-weight:900':''}"><span style="width:24px">${i+1}</span><span style="flex:1">${esc(n)}</span><b>${v}</b></div>`).join('')}${me==null?'<small style="color:#c8b8a0">Play to get on the board.</small>':''}</div>`}).join('')}

/* ============ RANDOM EVENTS ============ */
function maybeEvent(){if(Math.random()>.28)return false;const evs=[
 ()=>event2('Pompey just scored!','The whole pub is on its feet. Your dad wants a round.',[['Pour the round','gd']],()=>openStation('Paul','bar','beer')),
 ()=>event2("Mum's inspection",'Caroline is judging the next dessert. Double coins if it\'s perfect.',[['Challenge accepted','gd']],()=>{ST_BONUS=2;openStation('Caroline','dessert')}),
 ()=>event2("George has an ID","It says he's 18. It's drawn in biro.",[['Let him order','gd']],()=>openStation('George','bar','beer!')),
 ()=>event2("Grandad's Navy story",'Ian tells the one about the storm off Gibraltar. Everyone pretends it\'s their first time hearing it.',[['Listen (+3 coins)','gd']],()=>{coins(3);C.bonds.Ian=clamp((C.bonds.Ian||0)+1,0,10);save()}),
 ()=>event2('Power cut!','Candles only. No readouts on your equipment for the next order.',[['Serve by candlelight','gd']],()=>{NOREAD=true;openStation(null,'bar')})];rnd(evs)();return true}
let ST_BONUS=1,NOREAD=false;
