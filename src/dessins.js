/* repris de jeux-a-la-con et de la maquette */
const rc=(x,y,w,h,c,r=0,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${o}/>`;
const PEAU=[['#ffd9bd','#f0ad88'],['#ffc9a3','#ee9c78'],['#e6a06f','#c27a4b'],['#b9764a','#955633'],['#7a4a33','#5a3324']];
const TIF=[['#8e3b2e','#6a2627'],['#35264a','#211634'],['#f2b93b','#cf8a24'],['#6b4430','#4a2c22'],['#ff6fa8','#d2447f'],['#58c4c0','#2f938f'],['#e9e6f2','#b9b2cc'],['#2a2433','#16111d'],['#a9714a','#7f4f30'],['#de6a2c','#ad4719'],['#9a98a8','#737085']];
const COIF=['boucles','houppe','cote','ras','afro','crete','chauve','long','frange','carre','queue','couettes','chignon'],HUM=['rire','malin','dents','langue','bisou'],ACCS=['rien','casquette','bonnet','cowboy','casque','cache'],LUN=['rien','rondes','carrees','soleil'],BARB=['rien','courte','moustache','bouc','barbe'],DET=['rien','rousseur','grain','cils','boucles'];
const IRIS=['#2b1b3f','#8a4f28','#3f8f4f','#2f7fd6','#8d93a8'],TEE=[['#f2494f','#c42b42'],['#3b74f2','#2450bf'],['#58c25f','#358a3d'],['#ffc93c','#e09a1c'],['#8b5cf0','#5f35bd'],['#ff6fa8','#d2447f'],['#fff','#d9d2ea'],['#40325a','#2b1b3f']];
const PDEF=[{n:'Toi',h:'boucles',hc:0,sk:1,m:'rire',a:'rien',g:'rondes',b:'rien',d:'rien',y:0,t:0}];
// ta tête : celle choisie ici, sinon celle du joueur de gauche dans la version à deux
let JO;try{JO=store.get('moi',null)||(JSON.parse(localStorage.getItem('jad_joueurs'))||[])[0]}catch(e){}
JO=[(d=>{const j={...d,...(JO||{})};if(j.a==='lunettes'){j.g='rondes';j.a='rien'}if(j.a==='moustache'){j.b='moustache';j.a='rien'}for(const[k,L]of[['g',LUN],['b',BARB],['d',DET]])if(!L.includes(j[k]))j[k]=d[k];if(!IRIS[j.y])j.y=0;if(!TEE[j.t])j.t=0;if(!COIF.includes(j.h))j.h=d.h;if(!HUM.includes(j.m))j.m=d.m;if(!ACCS.includes(j.a))j.a='rien';j.hc=TIF[j.hc]?j.hc:d.hc;j.sk=PEAU[j.sk]?j.sk:d.sk;j.n=String(j.n||d.n).slice(0,10);return j})(PDEF[0])];

/* ---------- dessins vectoriels : chaque dessin tient dans un carré d'environ 200 unités centré sur 0,0 ---------- */
const COL=['#f2494f','#3b74f2'],COLD=['#c42b42','#2450bf'],PALE=['#ffc4c0','#c3d6ff'],INK='#2b1b3f';
let uid=0,iris=0;
const st=(w=7,c=INK)=>`stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const gr=(x,y,s,c,r=0,fx=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s*fx} ${s})">${c}</g>`;
// volume : la forme sombre, puis la même décalée vers la lumière et découpée dedans
const vol=(d,c,k,dx=-10,dy=-9,w=7)=>{const i='u'+uid++;return`<clipPath id="${i}"><path d="${d}"/></clipPath><path d="${d}" fill="${k}"/><g clip-path="url(#${i})"><path d="${d}" fill="${c}" transform="translate(${dx} ${dy})"/></g><path d="${d}" fill="none" ${st(w)}/>`};
const ov=(x,y,a,b)=>`M${x-a},${y}a${a},${b} 0 1 0 ${2*a},0a${a},${b} 0 1 0 ${-2*a},0Z`;
const oeil=(x,y,r,px=0,py=0,f=0)=>f?`<path d="M${x-r*.9},${y}Q${x},${y+r*.8} ${x+r*.9},${y}" fill="none" ${st(6)}/>`:`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.18}" fill="#fff" ${st(5)}/>${iris?`<circle cx="${x+px}" cy="${y+py}" r="${r*.66}" fill="${IRIS[iris]}"/>`:''}<circle cx="${x+px}" cy="${y+py}" r="${r*(iris?.36:.52)}" fill="${INK}"/><circle cx="${x+px-r*.2}" cy="${y+py-r*.22}" r="${r*.18}" fill="#fff"/>`;
const croix=(x,y)=>`<path d="M${x-13},${y-13}l26,26M${x+13},${y-13}l-26,26" ${st(9)}/>`;
const lg=(d,w=7,c=INK)=>`<path d="${d}" fill="none" ${st(w,c)}/>`;
const NOIR='#7a1f36',LANG='#ff7d86';
const BOUCHE={
  rire:`<path d="M-40,42Q0,56 42,38Q38,86 2,88Q-34,86 -40,42Z" fill="${NOIR}" ${st()}/><path d="M-32,46Q0,57 34,43L32,54Q0,65 -29,57Z" fill="#fff"/><path d="M-16,80Q4,60 24,79Q4,92 -16,80Z" fill="${LANG}"/>`,
  dents:`<rect x="-36" y="44" width="72" height="32" rx="13" fill="#fff" ${st()}/><path d="M-12,45V75M12,45V75M-35,60H35" stroke="${INK}" stroke-width="4"/>`,
  malin:lg('M-26,58Q10,74 38,44M33,38Q44,42 45,52'),
  langue:lg('M-32,48Q0,62 34,46')+`<path d="M-2,55V74Q12,90 25,72V52Z" fill="${LANG}" ${st()}/>`,
  bisou:`<path d="M-4,46Q22,44 14,58Q26,68 -4,74" fill="#f2697a" ${st()}/>`,
  triste:lg('M-28,72Q0,44 30,72'),
  peur:`<path d="M-34,72Q-30,44 0,44Q32,44 34,72Q20,62 10,72Q0,62 -10,72Q-20,62 -34,72Z" fill="${NOIR}" ${st()}/>`,
  ko:`<path d="M-30,62Q-18,48 -6,62T18,62T34,58" fill="none" ${st()}/>`,
  zip:lg('M-36,60H36')+lg('M-26,52V68M-13,52V68M0,52V68M13,52V68M26,52V68',5),
  oh:`<ellipse cy="62" rx="15" ry="18" fill="${NOIR}" ${st()}/>`};
const CHEV={
  houppe:c=>vol('M-101,-8C-116,-92 -78,-128 -30,-124C-22,-160 52,-168 72,-128C112,-112 112,-60 100,-8C94,-40 84,-56 62,-66C20,-54 -28,-58 -58,-74C-84,-62 -94,-40 -101,-8Z',...c),
  boucles:c=>vol('M-98,8C-134,2 -134,-42 -110,-54C-126,-92 -92,-122 -64,-112C-50,-148 -6,-146 6,-124C32,-150 74,-134 74,-106C110,-108 126,-72 106,-50C130,-34 124,6 98,8C96,-22 88,-46 66,-52C46,-42 30,-60 12,-56C-8,-42 -26,-60 -46,-54C-78,-52 -94,-28 -98,8Z',...c),
  chignon:c=>vol(ov(4,-142,42,36),...c)+vol('M-100,-4C-112,-88 -62,-128 0,-126C62,-128 112,-88 100,-4C90,-46 58,-78 14,-86C-8,-62 -70,-58 -100,-4Z',...c),
  long:c=>vol('M-104,20C-118,-88 -64,-130 0,-128C64,-130 118,-88 104,20C98,-34 76,-62 40,-70C10,-50 -58,-46 -84,-52C-96,-34 -100,-8 -104,20Z',...c),
  carre:c=>vol('M-106,-4C-116,-92 -62,-130 0,-130C62,-130 116,-92 106,-4L92,-6Q92,-34 84,-44Q0,-58 -84,-44Q-92,-34 -92,-6Z',...c),
  crete:c=>vol('M-34,-100C-52,-142 -34,-164 -22,-140C-20,-190 6,-196 10,-150C28,-186 52,-168 40,-132C56,-136 56,-112 36,-98Q0,-86 -34,-100Z',...c),
  couettes:c=>vol('M-100,-4C-112,-88 -62,-128 0,-126C62,-128 112,-88 100,-4C92,-44 62,-70 0,-92C-62,-70 -92,-44 -100,-4Z',...c),
  ras:c=>vol('M-97,-12C-106,-86 -58,-124 0,-124C58,-124 106,-86 97,-12L88,-16Q90,-50 70,-68Q0,-84 -70,-68Q-90,-50 -88,-16Z',...c),
  cote:c=>vol('M-100,-6C-116,-82 -86,-130 -34,-134C24,-154 108,-126 100,-6C96,-34 88,-52 76,-66C30,-56 -14,-66 -46,-92C-56,-66 -90,-48 -100,-6Z',...c),
  afro:c=>vol('M-100,6C-138,2 -158,-34 -136,-60C-156,-96 -124,-134 -92,-130C-82,-168 -34,-180 -6,-160C26,-184 78,-170 88,-132C126,-136 154,-96 134,-60C158,-34 138,2 100,6C100,-28 90,-50 72,-62Q0,-80 -72,-62C-90,-50 -100,-28 -100,6Z',...c),
  frange:c=>vol('M-104,20C-118,-88 -64,-130 0,-128C64,-130 118,-88 104,20C98,2 98,-20 92,-36Q48,-46 40,-38Q0,-50 -36,-38Q-52,-48 -92,-36C-98,-20 -98,2 -104,20Z',...c),
  queue:c=>vol('M-100,-4C-112,-88 -62,-128 0,-126C62,-128 112,-88 100,-4C90,-44 62,-72 20,-84C-20,-62 -74,-58 -100,-4Z',...c),
  chauve:()=>`<path d="M-44,-86Q-24,-98 -2,-98" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".5"/>`};
const DOS={
  frange:c=>DOS.long(c),
  queue:c=>vol('M56,-108C118,-168 176,-104 160,-24C156,22 138,58 118,66C126,22 116,-30 78,-62Z',...c),
  long:c=>vol('M-100,-40C-130,40 -128,110 -112,150Q-70,166 -50,130L50,130Q70,166 112,150C128,110 130,40 100,-40Z',c[1],c[1]),
  carre:c=>vol('M-104,-30C-124,30 -120,66 -112,84Q-70,96 -50,80L50,80Q70,96 112,84C120,66 124,30 104,-30Z',c[1],c[1]),
  couettes:c=>vol('M-86,-66C-150,-104 -172,-40 -146,8C-122,-6 -96,-24 -86,-66Z',...c)+vol('M86,-66C150,-104 172,-40 146,8C122,-6 96,-24 86,-66Z',...c)};
const JAU=['#ffc93c','#e09a1c'];
const ACC={rien:()=>'',
  lunettes:()=>`<g fill="#ffffff40" ${st()}><circle cx="-38" cy="-4" r="34"/><circle cx="38" cy="-4" r="34"/><path d="M-5,-8Q0,-14 5,-8M-72,-8L-92,-14M72,-8L92,-14" fill="none"/></g>`,
  casque:()=>lg('M-104,0C-108,-162 108,-162 104,0',25)+lg('M-104,0C-108,-162 108,-162 104,0',12,JAU[0])+vol('M-122,-26h26v64h-26q-14,-32 0,-64Z',...JAU,-4,-4)+vol('M122,-26h-26v64h26q14,-32 0,-64Z',...JAU,-4,-4),
  moustache:(c)=>vol('M0,34C-14,20 -40,22 -52,42C-58,50 -68,46 -68,38C-74,62 -44,70 0,46C44,70 74,62 68,38C68,46 58,50 52,42C40,22 14,20 0,34Z',c[0],c[1],-3,-3,5),
  bonnet:(c,p,t)=>vol(ov(0,-158,24,22),'#fff','#d9d2ea',-4,-4)+vol('M-102,-44C-104,-124 -56,-150 0,-150C56,-150 104,-124 102,-44Z',...t)+vol('M-108,-62Q0,-84 108,-62V-32Q0,-54 -108,-32Z','#fff','#d9d2ea',-3,-5),
  cache:()=>lg('M-90,-46L92,-24',8)+`<path d="M10,-32Q44,-42 66,-26Q66,26 38,30Q8,20 10,-32Z" fill="${INK}"/>`,
  carrees:()=>`<g fill="#ffffff40" ${st()}><rect x="-74" y="-32" width="66" height="54" rx="12"/><rect x="8" y="-32" width="66" height="54" rx="12"/><path d="M-8,-12Q0,-18 8,-12M-74,-14L-92,-18M74,-14L92,-18" fill="none"/></g>`,
  soleil:()=>`<g ${st()}><path d="M-78,-28H-8V-6Q-12,26 -44,24Q-76,24 -78,-28ZM78,-28H8V-6Q12,26 44,24Q76,24 78,-28Z" fill="#40325a"/><path d="M-8,-20H8M-78,-20L-92,-22M78,-20L92,-22" fill="none"/></g>`+lg('M-62,-14L-50,8M24,-14L36,8',6,'#8f7ab0'),
  casquette:(c,p,t)=>vol('M-102,-46C-106,-124 -56,-148 0,-148C56,-148 106,-124 102,-46Z',...t)+vol('M-104,-58Q-10,-86 100,-60Q150,-46 160,-22Q60,-50 -102,-34Z',t[1],t[1])+`<circle cy="-148" r="8" fill="${t[1]}" ${st(5)}/>`,
  cowboy:()=>vol('M-150,-76C-120,-52 -70,-62 -66,-70C-70,-150 -40,-176 -8,-156Q0,-150 8,-156C40,-176 70,-150 66,-70C70,-62 120,-52 150,-76C140,-30 70,-26 0,-26C-70,-26 -140,-30 -150,-76Z','#b8753c','#85502a')+`<path d="M-66,-80Q0,-62 66,-80V-62Q0,-44 -66,-62Z" fill="${INK}"/>`};
const CRANE='M-92,-18C-94,-92 -50,-112 0,-112C50,-112 94,-92 92,-18C90,62 52,106 0,106C-52,106 -90,62 -92,-18Z';
// o : profil ; m : humeur ; l : regard (-1, 0, 1) ; f : yeux fermés
function visage(o,p,{m=o.m,l=0,f=0,corps=0,chap=''}={}){
  const s=PEAU[o.sk],h=TIF[o.hc],px=l*8,pe=m==='peur',a=chap?'rien':o.a||'rien',b=o.b||'rien',t=o.t==null?[COL[p],COLD[p]]:TEE[o.t],dt=o.d;iris=o.y||0;
  const yeux=m==='ko'?croix(-37,-4)+croix(37,-4):pe?oeil(-37,-6,25,px,0,f)+oeil(37,-6,25,px,0,f):oeil(-37,-4,22,px,m==='triste'?6:0,f)+oeil(37,-4,22,px,m==='triste'?6:0,f);
  const so=m==='triste'||pe?'M-64,-36Q-40,-54 -18,-58M64,-36Q40,-54 18,-58':m==='dents'||m==='zip'?'M-64,-52L-18,-38M64,-52L18,-38':'M-62,-42Q-38,-56 -16,-46M16,-46Q38,-56 62,-42';
  return(DOS[o.h]&&!0?DOS[o.h](h):'')+(corps?vol('M-150,250C-152,150 -84,118 0,118C84,118 152,150 150,250Z',...t):'')+(corps?vol('M-34,84V122Q0,150 34,122V84Z',s[1],s[1]):'')
    +vol(ov(-94,8,19,24),...s)+vol(ov(94,8,19,24),...s)+vol(CRANE,...s)
    +`<ellipse cx="-60" cy="38" rx="17" ry="11" fill="#ff5f6d" opacity=".32"/><ellipse cx="60" cy="38" rx="17" ry="11" fill="#ff5f6d" opacity=".32"/>`
    +(dt==='rousseur'?`<g fill="${s[1]}">${[[-70,30],[-56,24],[-42,32],[-58,42],[70,30],[56,24],[42,32],[58,42]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="4.5"/>`).join('')}</g>`:dt==='grain'?`<circle cx="52" cy="50" r="5" fill="${INK}"/>`:'')
    +(b==='courte'?`<path d="M-90,14C-84,72 -52,104 0,104C52,104 84,72 90,14C78,34 66,40 46,36Q0,26 -46,36C-66,40 -78,34 -90,14Z" fill="${h[1]}" opacity=".38"/>`:b==='barbe'?vol('M-94,-4C-98,84 -56,130 0,130C56,130 98,84 94,-4C86,26 72,36 50,34Q22,24 0,36Q-22,24 -50,34C-72,36 -86,26 -94,-4Z',...h)+`<ellipse cx="2" cy="65" rx="${m==='rire'?36:44}" ry="22" fill="${s[0]}"/>`:b==='bouc'?vol('M-26,94Q0,86 28,94Q28,128 0,132Q-26,128 -26,94Z',...h,-4,-4,6):'')
    +yeux+(dt==='cils'?lg('M-60,-20L-72,-30M-52,-27L-60,-39M60,-20L72,-30M52,-27L60,-39',6):'')+lg(so,10,h[1])+lg('M-3,14Q14,24 2,31',6)+BOUCHE[m]
    +(b==='moustache'||b==='bouc'?ACC.moustache(h):'')+(dt==='boucles'?[-98,98].map(x=>`<circle cx="${x}" cy="42" r="9" fill="#ffc93c" ${st(5)}/>`).join(''):'')
    +(a==='bonnet'||a==='casquette'||a==='cowboy'||chap?'':CHEV[o.h](h))+(o.g&&o.g!=='rien'?ACC[o.g==='rondes'?'lunettes':o.g]():'')+(chap?ACC[chap]():ACC[a](h,p,t))
    +(pe?`<path d="M82,-70q16,24 0,30q-16,-6 0,-30Z" fill="#7fd0ff" ${st(4)}/>`:'');
}

/* animaux : une tête paramétrable, plus quelques variantes pour piéger l'œil */
const BLANC=['#fff','#d9d2ea'],ROSE='#ff9fb0';
const ANI={
  chat:{c:['#ffae4a','#de7e25'],o:'pointu',i:ROSE,mu:'#fff0d8',x:lg('M0,-108V-78M-24,-104L-18,-80M24,-104L18,-80',9,'#c9681b')+lg('M-112,26L-70,32M-108,50L-70,46M112,26L70,32M108,50L70,46',5)},
  chien:{c:['#c98a55','#9b6236'],o:'bas',ok:['#7c4a2c','#5a331f'],mu:'#ffe9cf',x:`<ellipse cx="38" cy="-8" rx="38" ry="42" fill="#8f5a36" opacity=".75"/>`},
  souris:{c:['#b9b6cc','#8d89a8'],o:'grand',i:ROSE,mu:'#e7e4f2',n:ROSE},
  ours:{c:['#a56a3f','#7b4a2a'],o:'rond',i:'#e0a878',mu:'#f0cfa4'},
  panda:{c:BLANC,o:'rond',ok:['#40325a','#2b1b3f'],i:'#40325a',x:'<g fill="#40325a"><ellipse cx="-42" cy="0" rx="34" ry="40" transform="rotate(20 -42 0)"/><ellipse cx="42" cy="0" rx="34" ry="40" transform="rotate(-20 42 0)"/></g>'},
  renard:{c:['#ff8240','#d9561f'],o:'pointu',i:'#40325a',mu:'#fff',x:'<path d="M-90,10Q-40,14 -14,48Q-30,92 -60,74Q-90,50 -90,10ZM90,10Q40,14 14,48Q30,92 60,74Q90,50 90,10Z" fill="#fff"/>'},
  lapin:{c:['#f4ecff','#cbbce6'],o:'long',i:ROSE,mu:'#fff',n:ROSE,d:1},
  cochon:{c:['#ffa9b8','#ea7d93'],o:'pli',g:1},
  grenouille:{c:['#7fd45c','#46a348'],o:'',y:1,mu:''},
  poule:{c:BLANC,o:'',b:1,x0:vol('M-34,-94C-58,-134 -26,-152 -14,-128C-10,-164 26,-160 20,-126C40,-146 62,-120 36,-92Z','#f2494f','#c42b42')},
  pingouin:{c:['#4a4a7c','#2f2f5a'],o:'',b:1,x:'<path d="M0,-26C-22,-66 -78,-52 -76,2C-76,58 -40,88 0,90C40,88 76,58 76,2C78,-52 22,-66 0,-26Z" fill="#fff"/>'},
  lion:{c:['#ffc65a','#e09a2c'],o:'rond',i:'#e0a050',mu:'#fff0d0',x0:vol([...Array(14)].map((_,i)=>{const a=i/14*6.283,b=(i+.5)/14*6.283;return(i?'L':'M')+(Math.cos(a)*112).toFixed()+','+(Math.sin(a)*112).toFixed()+'Q'+(Math.cos(b)*160).toFixed()+','+(Math.sin(b)*160).toFixed()+' '+(Math.cos(b+.224)*112).toFixed()+','+(Math.sin(b+.224)*112).toFixed()}).join('')+'Z','#c8642a','#95441a')},
  vache:{c:BLANC,o:'cote',i:ROSE,g:1,gc:['#ffc4b8','#e8998d'],x0:vol('M-52,-90Q-92,-104 -78,-146Q-56,-124 -28,-108ZM52,-90Q92,-104 78,-146Q56,-124 28,-108Z','#f3e2c0','#cdb486',-3,-3),x:'<path d="M14,-108Q86,-108 88,-26Q70,36 34,20Q4,-20 14,-108Z" fill="#54426e"/>'},
  singe:{c:['#9b6242','#70422b'],o:'cote',i:'#f2c49a',x:'<path d="M0,-52C-30,-86 -78,-50 -66,-4C-90,60 -40,94 0,94C40,94 90,60 66,-4C78,-50 30,-86 0,-52Z" fill="#f7cfa6"/>'}};
const OREI={pointu:'M-88,-40L-92,-134Q-46,-122 -22,-94Z',rond:ov(-68,-88,36,34),grand:ov(-86,-82,56,54),long:'M-62,-86C-96,-170 -70,-206 -44,-196C-18,-186 -14,-120 -18,-90Z',bas:'M-74,-76C-134,-84 -138,20 -108,44C-84,40 -74,0 -66,-40Z',pli:'M-86,-46C-104,-116 -76,-128 -22,-96L-52,-62Z',cote:'M-84,-30C-138,-62 -154,-6 -90,16Z'};
function animal(k,v=''){
  iris=0;
  const a=ANI[k],c=a.c,ok=a.ok||c,f=v==='fache',e=a.y?-66:-10,ex=a.y?46:38,oo=a.o?[1,-1].map(s=>`<g transform="scale(${s} 1)">${vol(OREI[a.o],...ok)}${a.i&&a.o!=='pli'?`<g transform="translate(${{pointu:-25,rond:-28,grand:-34,long:-20,cote:-34}[a.o]} ${{pointu:-46,rond:-36,grand:-32,long:-70,cote:-3}[a.o]}) scale(${a.o==='pointu'||a.o==='cote'?.62:.58})"><path d="${OREI[a.o]}" fill="${a.i}"/></g>`:''}</g>`).join(''):'';
  const T=a.y?'M-104,16C-108,-46 -60,-62 0,-62C60,-62 108,-46 104,16C102,72 58,92 0,92C-58,92 -102,72 -104,16Z':'M-98,-6C-100,-80 -56,-108 0,-108C56,-108 100,-80 98,-6C96,62 54,96 0,96C-54,96 -96,62 -98,-6Z';
  let b='';
  if(a.b)b=vol('M-24,18Q0,2 24,18Q14,52 0,58Q-14,52 -24,18Z','#ffb02e','#dd7d17',-3,-3)+lg('M-22,22Q0,34 22,22',5)+(v==='langue'?`<path d="M-8,54V78Q4,90 14,76V48Z" fill="${LANG}" ${st(6)}/>`:'');
  else if(a.g)b=vol(ov(0,44,46,32),...(a.gc||['#ff8fa5','#d9647d']))+`<ellipse cx="-15" cy="42" rx="7" ry="11" fill="${INK}"/><ellipse cx="15" cy="42" rx="7" ry="11" fill="${INK}"/>`+(v==='langue'?`<path d="M-10,74V96Q2,108 14,94V72Z" fill="${LANG}" ${st(6)}/>`:'');
  else{const m=v==='langue'?`<path d="M-6,62V82Q6,96 18,80V60Z" fill="${LANG}" ${st(6)}/>`:'';
    b=(a.mu?`<ellipse cy="46" rx="42" ry="32" fill="${a.mu}"/>`:'')+(a.y?lg('M-62,26Q0,70 62,26')+m:`<path d="M-15,24Q0,16 15,24Q10,38 0,40Q-10,38 -15,24Z" fill="${a.n||INK}" ${st(5)}/>`+lg(f?'M-22,66Q0,48 22,66':'M0,40V50M-26,50Q-12,66 0,50Q12,66 26,50',6)+(a.d?`<path d="M-11,60h22v18h-22Z" fill="#fff" ${st(4)}/>`:'')+m)}
  const yy=[-ex,ex].map((X,i)=>(a.y?vol(ov(X,e,34,33),...c):'')+oeil(X,e,22,0,0,v==='clin'&&i)).join('');
  return(a.x0||'')+oo+vol(T,...c)+(a.x||'')+yy+b+(f?lg(`M${-ex-26},${e-42}L${-ex+22},${e-22}M${ex+26},${e-42}L${ex-22},${e-22}`,11):'')
    +(v==='lunettes'?`<g transform="translate(0 ${e+4})">${ACC.lunettes()}</g>`:'')+(v==='moustache'?gr(0,a.y?0:4,.9,ACC.moustache(TIF[1])):'');
}
const PATATE='M-100,20C-122,-44 -78,-104 -16,-98C22,-96 40,-84 72,-72C118,-54 126,8 98,42C70,78 22,72 -14,74C-58,78 -86,62 -100,20Z';
const taches='<g fill="#a86f35"><ellipse cx="-34" cy="-76" rx="8" ry="5"/><ellipse cx="34" cy="-66" rx="7" ry="4"/><ellipse cx="78" cy="22" rx="8" ry="5"/><ellipse cx="-74" cy="26" rx="7" ry="5"/><ellipse cx="58" cy="50" rx="6" ry="4"/></g>';
const etoile=(n,a,b,j=0)=>{let d='';for(let i=0;i<n*2;i++){const r=i%2?b:a*(1-(i%4?j:0)),t=i*Math.PI/n-1.57;d+=(i?'L':'M')+(Math.cos(t)*r).toFixed(1)+','+(Math.sin(t)*r).toFixed(1)}return d+'Z'};
const OBJ={
  pain:()=>vol(ov(0,0,94,88),'#f0b45c','#c77f33')+lg('M-50,-30Q-10,-60 26,-40M-55,16Q0,-24 60,-4M-26,54Q14,24 54,40',17,'#fbdc9a'),
  pasteque:()=>gr(0,-22,1.3,vol('M-72,-30H72A72,72 0 0 1 -72,-30Z','#49b558','#2b8443')+'<path d="M-61,-26H61A61,61 0 0 1 -61,-26Z" fill="#fbf3c6"/><path d="M-52,-26H52A52,52 0 0 1 -52,-26Z" fill="#ff5a62"/><g fill="#2b1b3f"><ellipse cx="-27" cy="-11" rx="4" ry="7"/><ellipse cy="-9" rx="4" ry="7"/><ellipse cx="27" cy="-11" rx="4" ry="7"/><ellipse cx="-13" cy="10" rx="4" ry="7"/><ellipse cx="14" cy="10" rx="4" ry="7"/></g>'),
  pizza:()=>vol('M-88,-52Q0,-96 88,-52L6,96Q0,102 -6,96Z','#ffd15c','#eba22f')+vol('M-94,-48C-106,-70 -92,-84 -74,-86Q0,-114 74,-86C92,-84 106,-70 94,-48Q0,-90 -94,-48Z','#d98b45','#a9602a')+[[-34,-34,19],[34,-32,19],[2,14,18],[-4,-56,0],[8,60,12]].map(q=>q[2]?vol(ov(...q,q[2]),'#e8503f','#b8352c',-3,-3,5):'').join('')+'<path d="M-12,-20q10,-10 14,2M40,4q-10,-6 -12,6" stroke="#4fae5c" stroke-width="8" fill="none" stroke-linecap="round"/>'+oeil(-16,-8,0,0,0),
  brocoli:()=>vol('M-24,10L-32,84Q0,102 32,84L24,10Z','#b7dd7a','#86b34c')+vol('M-86,16C-120,-14 -92,-58 -62,-54C-58,-98 -8,-106 8,-76C40,-104 84,-76 74,-42C112,-34 108,20 70,22C50,40 -60,42 -86,16Z','#4fae5c','#2f7f43')+lg('M-54,-20q14,-14 24,2M10,-40q16,-10 22,6M34,-2q14,-10 22,4',6,'#2f7f43'),
  tarte:()=>vol('M-92,16L72,-52Q96,-20 92,16V54H-92Z','#ffd98c','#e8ad4c')+vol('M-92,-2L72,-70Q98,-34 92,-2Q80,18 60,2Q44,20 24,2Q6,22 -14,2Q-34,20 -52,2Q-70,18 -92,-2Z','#c22b5e','#8f1a45')+vol(ov(34,-52,20,19),'#f2494f','#c42b42',-3,-3,5),
  fromage:()=>vol('M-94,2L60,-66Q92,-40 94,2V60H-94Z','#ffd23f','#e6a51f')+vol('M-94,2L60,-66Q92,-40 94,2Z','#ffe682','#ffe682')+'<g fill="#d9930f"><ellipse cx="-44" cy="32" rx="16" ry="13"/><ellipse cx="22" cy="40" rx="11" ry="9"/><ellipse cx="62" cy="24" rx="15" ry="13"/><ellipse cx="34" cy="-22" rx="14" ry="8"/></g>',
  donut:()=>vol(ov(0,4,96,88),'#e8ad5f','#b97a33')+vol('M-92,-4C-92,-66 -44,-86 0,-86C44,-86 92,-66 92,-4C84,30 66,4 50,26C34,46 14,20 -8,34C-30,48 -44,16 -62,24C-80,30 -90,16 -92,-4Z','#ff8fc0','#e0649b')+`<ellipse rx="26" ry="22" fill="#ffc93c" ${st()}/>`+lg('M-56,-30l12,-10M-20,-60l14,4M34,-54l10,10M62,-14l4,-14M-60,4l10,6',8,'#fff'),
  chaussette:()=>vol('M-44,-92H36V6C36,20 88,24 88,58Q86,90 40,88C-20,88 -52,70 -48,24Z','#8b5cf0','#5f35bd')+vol('M-52,-98H44V-62H-52Z',...BLANC,-4,-4)+lg('M-46,-26H36M-46,8H34',11,'#ffc93c')+`<path d="M44,60q14,-4 24,4" fill="none" ${st(6)}/>`,
  carotte:()=>vol('M-10,-54C-40,-110 -10,-112 0,-78C4,-122 40,-116 24,-66C54,-96 66,-66 32,-44Z','#5fbf4c','#358a3d')+vol('M-46,-40C-40,-66 46,-66 52,-38C50,10 24,72 2,100C-20,72 -46,10 -46,-40Z','#ff9240','#db6420')+lg('M-34,-14h28M12,10h26M-20,40h20',7,'#db6420'),
  ananas:()=>vol('M-8,-46C-54,-66 -46,-104 -22,-84C-24,-122 24,-122 22,-84C46,-104 54,-66 8,-46Z','#5fbf4c','#358a3d')+vol(ov(0,28,58,70),'#ffc93c','#dc9420')+lg('M-46,-6L36,80M-8,-36L54,34M46,-6L-36,80M8,-36L-54,34',5,'#c07d17'),
  toilettes:()=>vol('M-56,-96H56V-12H-56Z',...BLANC)+vol('M-34,30H34L42,96H-42Z',...BLANC)+vol('M-78,-14H78C80,34 44,52 0,52C-44,52 -80,34 -78,-14Z',...BLANC)+vol(ov(0,-14,82,17),'#ff9fb0','#e07489',-3,-3)+`<circle cx="34" cy="-70" r="8" fill="#ffc93c" ${st(5)}/>`,
  cloche:()=>vol('M-104,62H104Q100,86 70,86H-70Q-100,86 -104,62Z','#cfd6e3','#939db5')+vol('M-92,58C-92,-30 -48,-66 0,-66C48,-66 92,-30 92,58Z','#e9edf4','#aab4c9',-14,-8)+vol(ov(0,-78,17,15),'#ffc93c','#dc9420',-3,-3)+lg('M-62,20C-58,-14 -44,-32 -24,-40',11,'#fff'),
  frite:()=>vol('M-16,-96H16V96H-16Z','#ffd23f','#e6a51f',-6,0),
  cactus:()=>vol('M-30,98V-60C-30,-104 30,-104 30,-60V98Z','#58b368','#357f4a')+vol('M-30,20H-52C-88,20 -88,-14 -86,-44C-82,-66 -56,-64 -56,-42V-12H-30Z','#58b368','#357f4a')+vol('M30,44H52C90,44 88,0 86,-24C82,-46 56,-44 56,-22V12H30Z','#58b368','#357f4a')+lg('M-10,-60v14M12,-30v14M-8,10v14M12,46v14',6,'#d8f0c0')+vol(ov(2,-96,19,14),'#ff6fa8','#d2447f',-3,-3,5),
  chariot:()=>lg('M-100,-70H-72L-48,42H66',12)+vol('M-70,-52H92L74,22H-54Z','#cfd6e3','#939db5')+lg('M-30,-50L-18,20M4,-50L8,20M40,-50L36,20M72,-50L62,20M-62,-16H84',5)+vol(ov(-30,72,18,18),INK,INK)+vol(ov(54,72,18,18),INK,INK)+vol('M-50,-54L-40,-96H-4L0,-54Z','#f2494f','#c42b42')+vol('M12,-54V-88H56V-54Z','#ffc93c','#dc9420'),
  pistolet:()=>vol('M-96,-34H54L70,-20V8H20L4,70H-44L-34,8H-96Z','#5fe08a','#2fae5c')+vol('M54,-28H100V-4H54Z','#ffc93c','#dc9420',-3,-3)+vol('M-70,-36C-70,-74 10,-74 10,-36Z','#7fd0ff','#3f9fd8')+lg('M22,12q16,14 6,30'),
  goutte:()=>vol('M96,0C40,-40 -14,-46 -48,-34C-88,-20 -88,20 -48,34C-14,46 40,40 96,0Z','#8fdcff','#3f9fe0')+lg('M-52,-10q10,-12 26,-12',9,'#fff'),
  flamme:()=>vol('M-6,98C-70,92 -84,34 -50,-8C-44,14 -30,18 -24,8C-34,-44 0,-76 14,-100C16,-60 74,-34 66,34C62,78 34,98 -6,98Z','#ff8a2b','#e2431e')+'<path d="M0,86C-36,80 -36,40 -8,12C-4,30 8,28 12,16C40,44 38,82 0,86Z" fill="#ffe066"/>',
  boum:()=>`<path d="${etoile(12,100,60,.2)}" fill="#f2494f" ${st(8)}/><path d="${etoile(12,74,44,.2)}" fill="#ff9b2e"/><path d="${etoile(10,46,28,.2)}" fill="#fff3b0"/>`,
  bim:()=>`<path d="${etoile(11,100,66,.12)}" fill="#fff" ${st(8)}/>`,
  splash:()=>[...Array(9)].map((_,i)=>gr(Math.cos(i*.698)*66,Math.sin(i*.698)*66,.26,OBJ.goutte(),i*40)).join(''),
  bol:()=>vol(ov(0,0,100,100),'#fff','#d9d2ea')+vol(ov(0,4,74,74),'#8a4b2c','#6a3620')+lg('M-34,-14Q0,-40 36,-18',13,'#c98a5a'),
  trophee:()=>lg('M-52,-66C-112,-72 -96,8 -40,10M52,-66C112,-72 96,8 40,10',20)+lg('M-52,-66C-112,-72 -96,8 -40,10M52,-66C112,-72 96,8 40,10',9,'#ffc93c')+vol('M-60,-90H60C62,-10 40,30 0,32C-40,30 -62,-10 -60,-90Z',...JAU)+vol('M-14,30H14L18,66H-18Z',...JAU,-3,-3)+vol('M-46,64H46V94H-46Z','#8b5cf0','#5f35bd',-4,-4)+`<path d="${etoile(5,28,12)}" transform="translate(0 -36)" fill="#fff"/>`,
  annuler:()=>lg('M-50,-20H30Q74,-20 74,24Q74,66 30,66H-20M-50,-20L-14,-58M-50,-20L-14,18',22),
  gomme:()=>gr(0,0,1,vol('M-92,-34H92V44H-92Z','#ff8fa6','#dc5f7a')+vol('M-92,-34H-20V44H-92Z',...BLANC,-4,-4),-20),
  oeil:()=>`<path d="M-96,0Q0,-92 96,0Q0,92 -96,0Z" fill="#fff" ${st(10)}/><circle r="34" fill="#3b74f2" ${st(8)}/><circle r="14" fill="${INK}"/><circle cx="-12" cy="-14" r="9" fill="#fff"/>`};
/* ---------- dessins propres aux jeux solo ---------- */
PEAU.push(['#b9dc7c','#86ad4c']); // teint du passager malade, pas proposé au joueur
const fonce=c=>'#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*.7).toString(16).padStart(2,'0')).join('');
const VERT=['#5fbf4c','#358a3d'],mieux=(k,d)=>({...{h:'houppe',hc:0,sk:1,m:'malin',a:'rien'},...d,...(k||{})});
const feuille=(X,Y,r)=>gr(X,Y,1,vol('M0,0C10,-34 44,-40 62,-26C52,2 24,12 0,0Z',...VERT,-3,-3,6),r);
const boule=(c,d)=>vol(ov(0,0,96,96),c,d||fonce(c),-12,-12);
const mine=(y,m='rire',e=34)=>oeil(-e,y,17)+oeil(e,y,17)+gr(0,y-14,.62,BOUCHE[m])+`<ellipse cx="${-e-24}" cy="${y+26}" rx="12" ry="8" fill="#ff3f5f" opacity=".3"/><ellipse cx="${e+24}" cy="${y+26}" rx="12" ry="8" fill="#ff3f5f" opacity=".3"/>`;
const decoupe=(s)=>{const i='u'+uid++;return`<clipPath id="${i}"><circle r="93"/></clipPath><g clip-path="url(#${i})">${s}</g><circle r="96" fill="none" ${st(7)}/>`};
const FRUIT=[
  ()=>lg('M4,-90Q14,-118 40,-126',10)+boule('#ff4f5e')+mine(6,'malin'),
  ()=>boule('#ff6b7d')+'<g fill="#ffe08a">'+[[-60,-34],[60,-34],[-72,30],[72,30],[-34,72],[34,72],[0,-52]].map(q=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="5" ry="8"/>`).join('')+'</g>'+vol('M0,-66L-34,-60L-26,-88L-52,-108L-16,-106L0,-130L16,-106L52,-108L26,-88L34,-60Z',...VERT,-3,-3,6)+mine(6,'oh'),
  ()=>lg('M0,-88V-124',11)+boule('#a06bf0')+decoupe('<g fill="#fff" opacity=".16">'+[[-52,-52],[0,-66],[52,-52],[-74,2],[74,2],[-50,58],[0,74],[50,58]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="25"/>`).join('')+'</g>')+mine(2,'langue'),
  ()=>boule('#ff9f2e')+'<g fill="#d9741c">'+[[-60,-46],[-20,-72],[48,-60],[74,-6],[-76,20],[-40,70],[36,74]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="4"/>`).join('')+'</g>'+feuille(4,-88,0)+mine(4,'rire'),
  ()=>lg('M0,-78Q-4,-108 14,-126',11)+boule('#f2494f')+feuille(8,-92,8)+mine(4,'dents'),
  ()=>lg('M0,-86Q6,-112 -10,-128',11)+boule('#c6e04f')+'<g fill="#93ab2f">'+[[-52,-54],[56,-44],[70,24],[-68,34],[8,78]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="5"/>`).join('')+'</g>'+mine(4,'malin'),
  ()=>boule('#ffab8f')+decoupe('<path d="M10,-100C50,-60 40,-20 26,0C70,-10 100,-40 100,-100Z" fill="#ff7f77" opacity=".6"/>')+lg('M4,-94C28,-74 30,-56 24,-42',6,'#d9655a')+feuille(0,-88,-10)+mine(10,'bisou'),
  ()=>boule('#ffb52e')+decoupe('<path d="M-100,-100H40C-30,-60 -60,10 -50,100H-100Z" fill="#ff7a4f" opacity=".55"/>')+feuille(0,-90,4)+mine(6,'rire'),
  ()=>vol('M-10,-80C-60,-94 -58,-138 -26,-118C-26,-150 26,-150 26,-118C58,-138 60,-94 10,-80Z',...VERT,-4,-4)+boule('#ffcf3a')+decoupe(lg('M-110,-30L30,110M-80,-80L80,80M-30,-110L110,30M110,-30L-30,110M80,-80L-80,80M30,-110L-110,30',5,'#dd9a1c'))+mine(4,'dents'),
  ()=>boule('#b5e08a')+decoupe(lg('M0,-100V100M-34,-96Q-62,0 -34,96M34,-96Q62,0 34,96M-70,-80Q-104,0 -70,80M70,-80Q104,0 70,80',8,'#8abf5e'))+mine(4,'malin'),
  ()=>boule('#58c25f')+decoupe('<g fill="none" stroke="#2b8443" stroke-width="17" stroke-linejoin="round"><path d="M-62,-90L-78,-50L-60,-14L-80,26L-60,66L-70,100M0,-100L-14,-64L10,-40M0,100L12,72M62,-90L78,-50L60,-14L80,26L60,66L70,100"/></g>')+mine(6,'rire',36)];
const COEUR='M0,86C-112,12 -100,-78 -46,-78C-18,-78 0,-54 0,-40C0,-54 18,-78 46,-78C100,-78 112,12 0,86Z';
Object.assign(OBJ,{
  coeur:()=>vol(COEUR,'#ff5a66','#c42b42')+lg('M-66,-34Q-62,-54 -44,-56',11,'#fff'),
  coeurv:()=>`<path d="${COEUR}" fill="#2b1b3f" opacity=".35"/>`,
  valise:()=>lg('M-34,-54V-88H34V-54',24)+lg('M-34,-54V-88H34V-54',11,'#ffc93c')+vol('M-78,-58H78Q94,-58 94,-42V66Q94,82 78,82H-78Q-94,82 -94,66V-42Q-94,-58 -78,-58Z','#3f9fb8','#26728a')+lg('M-50,-56V80M50,-56V80',11)+lg('M-50,-52V76M50,-52V76',5,'#ffc93c')+gr(0,14,.26,OBJ.coeur()),
  bretzel:()=>{const d='M-56,72C-20,52 30,2 38,-36C48,-84 100,-60 92,-10C84,50 40,76 0,76C-40,76 -84,50 -92,-10C-100,-60 -48,-84 -38,-36C-30,2 20,52 56,72';return lg(d,40)+lg(d,26,'#d98b45')+'<g fill="#fff">'+[[-84,-14],[-62,44],[84,-14],[62,44],[-50,-56],[50,-56],[0,78],[0,22]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="6"/>`).join('')+'</g>'},
  pq:()=>vol('M-78,-54V50C-78,98 50,98 50,50V-54Z',...BLANC)+vol('M22,-30H98V98H50Q22,94 22,60Z',...BLANC,-4,-4)+lg('M34,30H88',5,'#cbbce6')+vol(ov(-14,-54,64,30),'#fff','#eae4f5',-3,-3)+`<ellipse cx="-14" cy="-54" rx="22" ry="11" fill="#c98a55" ${st(6)}/>`+oeil(-46,16,13)+oeil(-10,16,13)+lg('M-40,42Q-28,54 -16,42',6),
  cafe:()=>lg('M-30,-104q-14,16 0,30M6,-108q-14,16 0,30M40,-104q-14,16 0,30',9,'#fff')+lg('M52,-20C100,-26 100,50 46,46',26)+lg('M52,-20C100,-26 100,50 46,46',12,'#fff')+vol('M-74,-46H66L54,76Q50,92 34,92H-42Q-58,92 -62,76Z',...BLANC)+vol(ov(-4,-46,70,18),'#7a4528','#5a3019',-3,-3)+oeil(-28,18,15)+oeil(20,18,15)+lg('M-18,48Q-4,62 12,48',7),
  bombe:()=>lg('M34,-52Q50,-92 82,-84',11)+lg('M34,-52Q50,-92 82,-84',5,'#e0a878')+`<path d="${etoile(8,30,13)}" transform="translate(86 -86)" fill="#ffc93c" ${st(5)}/>`+vol(ov(-8,18,80,78),'#5a4a7c','#33254f')+vol('M8,-70L52,-50L40,-28L-2,-46Z','#8d89a8','#5f5b7c',-3,-3)+oeil(-38,14,18)+oeil(16,14,18)+lg('M-66,-16L-24,0M44,-16L4,0',11)+lg('M-34,58Q-10,40 14,58',8),
  tomate:()=>vol(ov(0,12,92,80),'#ff5a4f','#c8332f')+vol('M0,-30L-26,-38L-58,-24L-46,-56L-66,-74L-22,-72L0,-100L22,-72L66,-74L46,-56L58,-24L26,-38Z',...VERT,-3,-3,6)+lg('M-66,10Q-62,-6 -52,-14',9,'#fff'),
  aubergine:()=>vol('M22,-56C74,-24 96,34 60,74C26,108 -56,102 -78,58C-94,20 -48,-22 -18,-58Z','#8b5cf0','#5f35bd')+vol('M26,-34Q4,-46 -28,-28Q-34,-62 -8,-76L-14,-104L14,-106L18,-80Q42,-64 26,-34Z',...VERT,-3,-3)+lg('M-50,40Q-46,16 -28,0',10,'#fff'),
  mais:()=>vol('M0,-104C46,-96 52,20 36,76H-36C-52,20 -46,-96 0,-104Z','#ffd23f','#e6a51f')+lg('M-18,-88V66M18,-88V66M-42,-50H42M-46,-14H46M-46,22H46',5,'#d9930f')+vol('M-6,98C-60,96 -92,40 -66,-28C-40,0 -18,40 -6,98ZM6,98C60,96 92,40 66,-28C40,0 18,40 6,98Z',...VERT),
  tubercule:()=>vol(PATATE,'#e2b46c','#b67e3f',-10,-12)+taches+mine(-8,'rire',32),
  oeuf:()=>vol('M0,-100C52,-100 86,-20 86,24C86,72 48,98 0,98C-48,98 -86,72 -86,24C-86,-20 -52,-100 0,-100Z','#fff8e8','#e3cba0')+oeil(-28,16,18,0,0,1)+oeil(28,16,18,0,0,1)+lg('M-12,48Q0,58 12,48',7)+'<ellipse cx="-34" cy="-46" rx="12" ry="20" transform="rotate(25 -34 -46)" fill="#fff"/>',
  slip:()=>vol('M-96,-52H96L88,6C52,12 36,36 30,72H-30C-36,36 -52,12 -88,6Z',...BLANC)+vol('M-98,-62H98V-36H-98Z','#f2494f','#c42b42',-3,-4)+gr(0,8,.2,OBJ.coeur()),
  banane:()=>vol('M-74,-84C-66,20 4,62 92,30Q104,40 96,54C30,112 -92,72 -98,-72Q-92,-92 -74,-84Z','#ffd94a','#e0a320')+lg('M-86,-80V-98',14)+lg('M-78,-44C-62,20 -10,58 60,54',5,'#c98f16'),
  os:()=>vol('M-58,-24C-104,-66 -128,0 -88,8C-122,26 -88,82 -52,38H52C88,82 122,26 88,8C128,0 104,-66 58,-24Z','#fff8e8','#d9c9a6'),
  baguette:()=>gr(0,0,1,vol('M-96,-26H96Q112,0 96,26H-96Q-112,0 -96,-26Z','#e8a64f','#b8752a')+lg('M-66,-14l18,26M-26,-14l18,26M14,-14l18,26M54,-14l18,26',9,'#ffe0a3'),-35),
  serpent:()=>lg('M-88,62C-40,100 -20,20 20,40C70,66 90,20 50,-6C20,-24 -30,-16 -30,-52',44)+lg('M-88,62C-40,100 -20,20 20,40C70,66 90,20 50,-6C20,-24 -30,-16 -30,-52',30,'#5fbf4c')+lg('M-30,-60L-66,-70L-80,-84M-66,-70L-84,-62',6,'#f2494f')+vol(ov(-20,-62,42,30),...VERT)+oeil(-32,-74,12)+oeil(-2,-74,12),
  etoileb:()=>vol(etoile(5,104,54),'#ffd23f','#e6a51f')+oeil(-20,-4,15)+oeil(20,-4,15)+gr(0,-4,.5,BOUCHE.rire),
  fleche:()=>vol('M-96,-32H4V-86L102,0L4,86V32H-96Z','#ffc93c','#e09a1c'),
  stop:()=>`<circle r="92" fill="#fff" ${st(8)}/><circle r="74" fill="none" stroke="#f2494f" stroke-width="26"/><path d="M-50,-50L50,50" stroke="#f2494f" stroke-width="26"/><circle r="60" fill="none" ${st(5)}/>`,
  attention:()=>vol('M0,-92L100,82H-100Z','#ffc93c','#e09a1c')+lg('M0,-34V26',17)+lg('M0,56V57',19),
  soda:()=>lg('M10,-60L30,-116H62',20)+lg('M10,-60L30,-116H62',9,'#f2494f')+vol('M-58,-56H58L42,96H-42Z','#8fdcff','#3f9fe0')+vol('M-68,-70H68V-42H-68Z',...BLANC,-3,-4)+oeil(-20,8,14)+oeil(20,8,14)+lg('M-12,36Q0,48 12,36',7),
  billes:()=>[[-40,30],[40,30],[0,-40]].map(q=>gr(q[0],q[1],.46,OBJ.pain())).join(''),
  grille:()=>vol('M-46,-30V-92Q-46,-108 -30,-108H30Q46,-108 46,-92V-30Z','#f0b45c','#c77f33')+vol('M-92,-40H92Q100,-40 100,-26V74H-100V-26Q-100,-40 -92,-40Z','#ff7a8a','#c42b52')+oeil(-30,14,16)+oeil(30,14,16)+gr(0,0,.6,BOUCHE.rire),
  main:()=>vol('M-46,98C-62,62 -94,34 -100,10C-100,-12 -74,-12 -58,10L-48,22V-64C-48,-90 -18,-90 -18,-64V-78C-16,-106 18,-106 20,-78V-68C24,-92 54,-90 54,-64V-40C60,-60 86,-56 84,-32C86,24 76,64 58,98Z',...PEAU[JO[0].sk])+lg('M-18,-60V-6M20,-66V-6M54,-52V2',7),
  volant:()=>`<circle r="80" fill="none" ${st(38)}/><circle r="80" fill="none" stroke="#8b5cf0" stroke-width="23"/>`+lg('M-72,6H72M0,10V72',27)+lg('M-68,6H68M0,10V68',13,'#8b5cf0')+vol(ov(0,4,27,25),'#ffc93c','#e09a1c',-3,-3)+oeil(-9,1,7)+oeil(9,1,7),
  nuage:()=>gr(0,10,1.05,`<path d="M-70,20C-104,20 -100,-22 -64,-20C-60,-58 -8,-62 6,-34C30,-54 68,-34 62,-10C94,-10 92,20 66,20Z" fill="#fff"/>`),
  assiette:()=>vol('M-122,-8H122Q104,30 50,32H-50Q-104,30 -122,-8Z',...BLANC),
  note:()=>lg('M-30,50V-70L50,-88V30',13)+vol(ov(-50,54,24,18),INK,INK)+vol(ov(30,34,24,18),INK,INK),
  couronne:()=>vol('M-78,60L-96,-40L-44,2L0,-66L44,2L96,-40L78,60Z',...JAU)+`<circle cy="32" r="12" fill="#f2494f" ${st(5)}/>`,
  douanierc:()=>animal('cochon','clin')+gr(0,-96,.95,vol('M-84,14C-96,-54 96,-54 84,14Q0,-12 -84,14Z','#3b74f2','#2450bf')+vol('M-86,12Q0,-16 86,12Q60,38 0,34Q-60,38 -86,12Z',INK,INK)+gr(0,-16,.2,`<path d="${etoile(5,100,48)}" fill="#ffc93c" ${st(20)}/>`)),
  chef:()=>animal('pingouin','fache')+gr(0,-92,.95,vol('M-84,14C-96,-54 96,-54 84,14Q0,-12 -84,14Z','#fff','#d9d2ea')+vol('M-86,12Q0,-16 86,12Q60,38 0,34Q-60,38 -86,12Z',INK,INK)+gr(0,-16,.2,`<path d="${etoile(5,100,48)}" fill="#ffc93c" ${st(20)}/>`)),
  saucissonne:()=>vol(ov(0,0,96,96),'#f2644f','#b8352c')+mine(-6,'rire',36),
  rouleau:()=>vol('M-88,-92H88Q100,-92 100,-78V78Q100,92 88,92H-88Q-100,92 -100,78V-78Q-100,-92 -88,-92Z',...BLANC)+lg('M-100,62H100',5,'#cbbce6')+mine(-14,'oh',40)
});
const T=(s,x,y,z,c=INK,a='middle',n=0)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}" class="${n?'n':''}">${s}</text>`;
const TO=(s,x,y,z,c='#fff')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="middle" stroke="${INK}" stroke-width="${z/4.2}" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
const clip=(x,y,w,h,r,s)=>{const i='k'+uid++;return`<clipPath id="${i}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><g clip-path="url(#${i})">${s}</g>`};
const V=(k,x,y,z,f='')=>gr(x,y,z/200,animal(k,f));
const ban=(x,y,w,h,B,v=0)=>{const t=B.reduce((a,b)=>a+b[1],0);let p=0;return clip(x,y,w,h,w/22,B.map(([c,n])=>{const q=p/t;p+=n;return v?rc(x+q*w,y,n/t*w+1,h,c):rc(x,y+q*h,w,n/t*h+1,c)}).join(''))+rc(x,y,w,h,'none',w/22,st(Math.max(3,w/55)))};
const pieuvre=()=>vol('M-60,30C-110,40 -118,84 -92,92C-70,96 -74,66 -50,58C-60,92 -50,108 -34,104C-18,100 -26,78 -12,66Q0,60 12,66C26,78 18,100 34,104C50,108 60,92 50,58C74,66 70,96 92,92C118,84 110,40 60,30C90,-20 66,-100 0,-100C-66,-100 -90,-20 -60,30Z','#ff7fae','#d84d84')+oeil(-28,-14,20)+oeil(28,-14,20)+gr(0,-18,.6,BOUCHE.rire)+'<g fill="#d84d84"><circle cx="-34" cy="-70" r="7"/><circle cx="-12" cy="-82" r="5"/><circle cx="36" cy="-66" r="8"/></g>';
const crane=()=>vol('M-88,-10C-92,-72 -48,-102 0,-102C48,-102 92,-72 88,-10C86,20 66,34 52,40V74Q50,92 32,92H-32Q-50,92 -52,74V40C-66,34 -86,20 -88,-10Z','#fff8e8','#dccba8')+`<g fill="${INK}"><ellipse cx="-36" cy="0" rx="25" ry="27"/><ellipse cx="36" cy="0" rx="25" ry="27"/><path d="M0,22L-11,44H11Z"/></g><circle cx="-28" cy="-6" r="7" fill="#fff"/><circle cx="44" cy="-6" r="7" fill="#fff"/>`+lg('M-24,66V90M0,66V90M24,66V90',6);
const pyra=()=>vol('M-100,90V58H-76V26H-52V-6H-30V-38H30V-6H52V26H76V58H100V90Z','#f0b45c','#c2803a')+vol('M-24,-38V-78H24V-38Z','#f2494f','#b8303f',-4,-4)+vol('M-18,90L-12,-38H12L18,90Z','#ffd98c','#dba655',-3,-3,6)+`<path d="M-8,-38V-60H8V-38Z" fill="${INK}"/>`+lg('M-16,66H16M-15,42H15M-14,18H14M-13,-6H13',5,'#b8752a');
const oxf=()=>vol('M-96,90V-10H-36V90ZM96,90V-10H36V90Z','#ead9b4','#bda377')+vol('M-96,-10L-66,-40L-36,-10ZM96,-10L66,-40L36,-10Z','#7a86c9','#525c9c')+vol('M-38,90V-58H38V90Z','#fff0cf','#d3b987')+vol('M-44,-56L0,-118L44,-56Z','#7a86c9','#525c9c')+`<circle cy="-28" r="17" fill="#fff" ${st(6)}/>`+lg('M0,-38V-28L7,-23',5)+`<path d="M-17,90V44Q0,22 17,44V90Z" fill="${INK}"/><g fill="${INK}"><rect x="-75" y="14" width="18" height="30" rx="8"/><rect x="57" y="14" width="18" height="30" rx="8"/></g>`;
const planete=()=>vol(ov(0,0,66,66),'#ffb35c','#d97a2e')+lg('M-56,-22Q0,-6 58,-26M-62,14Q0,30 60,10',8,'#e08a3a')+lg('M-62,20C-120,50 -96,66 0,36C100,4 124,-34 60,-26',18)+lg('M-62,20C-120,50 -96,66 0,36C100,4 124,-34 60,-26',8,'#ffe6a3');
const globe=()=>vol(ov(0,0,92,92),'#5aa9ff','#2f6fd0')+decoupe('<path d="M-70,-70C-20,-96 0,-60 -20,-36C-8,-20 -40,0 -34,30C-40,70 -70,40 -72,4C-96,-10 -100,-50 -70,-70ZM20,-60C60,-90 110,-50 96,-10C80,0 80,40 56,56C36,60 40,20 24,6C0,0 0,-40 20,-60Z" fill="#7fd45c"/>');
const cadre=(x,y,w,h,s)=>rc(x,y,w,h,'#e0a63a',5,st(4))+clip(x+8,y+8,w-16,h-16,3,s)+rc(x+8,y+8,w-16,h-16,'none',3,st(3));
const note=(c)=>vol('M-30,60V-70L60,-90V40','none','none')+lg('M-30,60V-66L58,-86V40',16)+lg('M-30,-60L58,-80',26)+vol(ov(-52,62,28,22),c,fonce(c))+vol(ov(36,44,28,22),c,fonce(c));
const pin=()=>vol('M0,96C-20,50 -66,20 -66,-30C-66,-70 -36,-98 0,-98C36,-98 66,-70 66,-30C66,20 20,50 0,96Z','#f2494f','#b8303f')+`<circle cy="-32" r="25" fill="#fff" ${st(6)}/>`;
const eiffel=()=>vol('M-8,-100H8L16,-30L30,20L58,92H26Q0,40 -26,92H-58L-30,20L-16,-30Z','#b98cff','#7f52d6')+lg('M-22,-14H22M-36,24H36',10);
const livres=()=>{let s=rc(0,0,390,262,'#6a4a8f');const c=['#f2494f','#ffc93c','#3b74f2','#58c25f','#ff8fc0','#8fd0ff','#ff9240'];for(let e=0;e<4;e++){let X=4,i=e*3;while(X<386){const w=15+(i*7)%12,h=40+(i*11)%16,y=62+e*70;s+=rc(X,y-h,w,h,c[(i*5+e)%7],3,st(3))+rc(X+3,y-h+9,w-6,4,'#ffffff80');X+=w+(i%6==5?14:1);i++}s+=rc(-5,62+e*70,400,9,'#a56a3f',0,st(3))}return s+rc(0,0,390,262,'#dff7f0',0,'opacity=".28"')};
