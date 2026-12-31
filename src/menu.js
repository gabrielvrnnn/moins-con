/* ---------- vignettes ---------- */
const etq=(x,y,w,h,c,s,z=16,r=8)=>rc(x,y,w,h,c,r,st(3.5))+T(s,x+w/2,y+h/2+z*.36,z);
const petitPays=(id,x,y,w,c,o='')=>{const s=silhouette(MONDE,id,c),vb=/viewBox="([^"]+)"/.exec(s)[1],p=/<path.*?\/>/.exec(s)[0];return`<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="${vb}" ${o}>${p}</svg>`};
const VG={
 drap:()=>rc(0,0,171,112,'#a5e3c8')+`<g transform="rotate(-8 60 54)">${ban(18,26,78,52,[['#2450bf',1],['#fff',1],['#f2494f',1]],1)}</g><g transform="rotate(9 118 60)">${ban(78,38,78,52,[['#fff',1]])}<circle cx="117" cy="64" r="15" fill="#d9263a"/></g>`,
 cap:()=>rc(0,0,171,112,'#ffd6e4')+rc(0,90,171,30,'#ff9fc0')+gr(62,50,.46,eiffel())+gr(122,54,.4,pin()),
 carte:()=>rc(0,0,171,112,'#8fd0ff')+petitPays('BR',28,8,84,'#7fd45c')+petitPays('AR',44,58,60,'#ffc93c')+gr(124,56,.38,pin(),10),
 sil:()=>rc(0,0,171,112,'#ffd98a')+petitPays('IT',42,8,92,INK)+TO('?',126,72,44),
 voyage:()=>rc(0,0,171,112,'#bfe3f5')+lg('M26,84C50,20 76,96 100,52S140,30 146,34',5,'#fff')+`<path d="M26,84C50,20 76,96 100,52S140,30 146,34" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="3 11" stroke-linecap="round"/>`+`<circle cx="26" cy="84" r="10" fill="#ffc93c" ${st(4)}/>`+gr(146,24,.26,pin())+gr(80,60,.34,OBJ.valise()),
 dep:()=>rc(0,0,171,112,'#d6cbff')+petitPays('FR',10,10,92,'#fff4e4')+etq(100,28,52,30,'#fff','33',22)+etq(100,66,52,30,'#ffc93c','2A',22),
 peins:()=>rc(0,0,171,112,'#ffe3a8')+ban(24,24,92,62,[['#1f9a55',1],['#fff4e4',1],['#e0323c',1]],1)+`<g transform="rotate(38 122 56)">${rc(116,2,13,56,'#c98a55',5,st(4))}${rc(112,54,21,14,'#cfd6e3',2,st(4))}<path d="M112 68h21q2 20 -10 28q-13 -8 -11 -28Z" fill="#e0323c" ${st(4)}/></g>`,
 frise:()=>rc(0,0,171,112,'#ffcf9e')+lg('M12,56H159',9)+[[34,'476','#ff8a80'],[86,'800','#fff'],[138,'1789','#8fd0ff']].map(([X,t,c],i)=>etq(X-22,i%2?18:62,44,30,c,t)+`<circle cx="${X}" cy="56" r="6" fill="#ffc93c" ${st(3.5)}/>`).join(''),
 vieux:()=>rc(0,0,171,112,'#ffe3a8')+gr(46,60,.4,pyra())+gr(126,60,.4,oxf()),
 qui:()=>rc(0,0,171,112,'#8b5cf0')+`<g style="filter:brightness(0)" opacity=".85">${gr(85,66,.4,visage({h:'chignon',hc:0,sk:1,m:'rire',a:'rien'},0,{corps:1}))}</g>`+TO('?',86,82,50,'#ffc93c'),
 roi:()=>rc(0,0,171,112,'#ff9fb0')+gr(85,58,.5,vol('M-96,60V-44L-48,4L0,-76L48,4L96,-44V60Z','#ffc93c','#e09a1c')+vol('M-96,60H96V84H-96Z','#ffe066','#e09a1c',-4,-4)+['-96,-50','0,-84','96,-50'].map(p=>`<circle cx="${p.split(',')[0]}" cy="${p.split(',')[1]}" r="13" fill="#f2494f" ${st(6)}/>`).join('')+`<circle cx="0" cy="34" r="13" fill="#3b74f2" ${st(6)}/>`),
 corps:()=>rc(0,0,171,112,'#a9e4e6')+gr(60,56,.44,crane())+gr(126,60,.36,OBJ.os(),-35),
 ciel:()=>rc(0,0,171,112,'#352a6b')+[[20,20],[150,24],[36,88],[140,90],[104,14]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="2.6" fill="#fff"/>`).join('')+gr(86,56,.5,planete()),
 elem:()=>rc(0,0,171,112,'#b9ecb0')+[[18,'Au','#ffc93c','79'],[66,'Fe','#ff9a8a','26'],[114,'He','#8fd0ff','2']].map(([x,s,c,n],i)=>`<g transform="rotate(${[-5,3,-3][i]} ${x+20} 56)">${rc(x,32,42,48,c,7,st(4))}${T(s,x+21,68,23)}${T(n,x+13,46,10)}</g>`).join(''),
 betes:()=>rc(0,0,171,112,'#ffd98a')+gr(56,62,.4,animal('renard','lunettes'))+gr(122,60,.38,pieuvre()),
 tab:()=>rc(0,0,171,112,'#e8c9f5')+cadre(48,8,76,94,rc(40,0,100,110,'#7fae8a')+gr(86,64,.36,visage({h:'long',hc:1,sk:1,m:'malin',a:'rien'},1,{corps:1}))),
 notes:()=>rc(0,0,171,112,'#ffb8c9')+gr(58,58,.42,note('#8b5cf0'))+gr(122,52,.34,note('#ffc93c'),10),
 paires:()=>rc(0,0,171,112,'#c9b6ff')+lg('M66,34L106,78M66,78L106,34',5)+[[14,20,'#ffd98a'],[14,64,'#8fd0ff'],[104,20,'#8fd0ff'],[104,64,'#ffd98a']].map(q=>rc(q[0],q[1],54,28,q[2],9,st(4))+rc(q[0]+10,q[1]+11,34,6,INK,3)).join(''),
 mot:()=>rc(0,0,171,112,'#fff0cf')+['M','O','T'].map((l,i)=>`<g transform="rotate(${[-6,3,8][i]} ${40+i*46} 56)">${etq(20+i*46,34,40,44,['#ff8a80','#ffc93c','#8fd0ff'][i],l,28,9)}</g>`).join(''),
 expr:()=>rc(0,0,171,112,'#a5e3c8')+`<path d="M22 20H118Q128 20 128 32V60Q128 72 118 72H66L46 90V72H32Q22 72 22 60V32Q22 20 32 20Z" fill="#fff" ${st(4)}/>`+gr(75,46,.18,animal('chat'))+T('…',104,54,28)+gr(140,82,.26,animal('lapin')),
 vf:()=>rc(0,0,171,112,'#c9b6ff')+`<g transform="rotate(-9 60 56)">${rc(28,20,58,74,'#58c25f',10,st(4))}${lg('M44,58L54,70L72,44',10,'#fff')}</g><g transform="rotate(9 114 56)">${rc(86,20,58,74,'#f2494f',10,st(4))}${lg('M102,44L128,70M128,44L102,70',10,'#fff')}</g>`,
 louche:()=>rc(0,0,171,112,'#c5eef0')+rc(18,58,136,14,'#fff',7,st(4))+rc(18,58,82,14,'#8b5cf0',7,st(4))+`<circle cx="100" cy="65" r="15" fill="#ffc93c" ${st(4)}/>`+etq(72,14,56,30,INK,'')+T('206 ?',100,35,19,'#fff'),
 plus:()=>rc(0,0,171,112,'#ffd0b0')+gr(48,56,.5,vol('M0,-80L70,0H28V80H-28V0H-70Z','#58c25f','#358a3d'))+gr(122,56,.5,vol('M0,80L70,0H28V-80H-28V0H-70Z','#f2494f','#b8303f')),
 asc:()=>rc(0,0,171,112,'#7cc8f5')+vol('M10,112L70,26L96,62L112,42L164,112Z','#8b5cf0','#5f35bd',-8,-4,4)+`<path d="M70 26L54 49L66 46L74 54L84 46Z" fill="#fff" ${st(3)}/>`+lg('M70,26V6',4)+`<path d="M71 5L92 11L71 18Z" fill="#f2494f" ${st(3)}/>`};
const vig=id=>`<svg viewBox="0 0 171 108">${VG[id]()}</svg>`;
/* ---------- menu ---------- */
const connus=g=>G[g].ids?G[g].ids.filter(i=>acquis(g+':'+i)).length:0,vus_=g=>G[g].ids.some(i=>SU[g+':'+i]||RT[g+':'+i]),COLL=['drap','cap','carte','sil','dep','peins','roi','corps','ciel','elem','betes','tab','notes','mot','expr'];
const pastille=g=>COLL.includes(g)?(vus_(g)?connus(g)+'/'+G[g].ids.length:''):best(g)?String(best(g)):'';
const theme=cat=>{let a=0,e=0,b=0;for(const g of RAY.find(r=>r[0]===cat)[3])if(G[g].ids){a+=connus(g);e+=G[g].ids.filter(i=>encours(g+':'+i)).length;b+=G[g].ids.length}return{a,e,b}};
const duJour=()=>{const j=store.get('jour',{});return j},serieJ=()=>{const j=duJour();return j.d>=jour()-1?j.s||0:0};
let cartes=null;
function menu(){
  nettoie();suite=null;P=null;ecran('menu');$('over').className='';
  $('hero').innerHTML=`<svg viewBox="0 0 390 262" preserveAspectRatio="xMidYMax slice">${livres()}${gr(48,206,.59,animal('renard','lunettes'))}${gr(342,206,.59,animal('pingouin','lunettes'))}${gr(195,160,.74,visage(JO[0],0,{corps:1}))}</svg>`;
  $('n0').textContent=JO[0].n;$('mod').textContent=`Niveau ${niveau()} : ${titre().toLowerCase()}`;
  const j=duJour(),fait=j.d===jour(),b=$('defi');b.className=fait?'fait':'';
  b.innerHTML=vig('qui')+`<span><small>Les 10 du jour</small><b>${fait?j.p+'/10':'Un peu de tout'}</b><em>${fait?'Reviens demain':'2 minutes par jour'}</em></span><span class="fl"><svg viewBox="-100 -110 200 220"${serieJ()?'':' style="filter:grayscale(1);opacity:.45"'}>${OBJ.flamme()}</svg><b>${serieJ()}</b></span>`;
  const n=aRevoir().length;$('rat').innerHTML='Mes ratés'+(n?`<i>${n>99?'99+':n}</i>`:'');
  if(!cartes){cartes={};for(const[,t,d,L]of RAY){const c=el_('div','cards');$('ray').append(el_('h3','',t+'<small>'+d+'</small>'),c);for(const g of L){const e=el_('button','card',vig(g)+'<b>'+G[g].n+'</b>');e.onclick=()=>ouvre(g);cartes[g]=e;c.append(e)}}}
  for(const g in cartes){const e=cartes[g],t=pastille(g);let i=e.querySelector('i');if(!i){i=el_('i');e.append(i)}i.textContent=t;i.style.display=t?'':'none'}
  $('snd').textContent=sound?'Son : activé':'Son : coupé'}
function ouvre(g){tic();const v=store.get('vus',{});if(v[g])return G[g].lance();
  ecran('game');nettoie();suite=null;hote.innerHTML='';pied.innerHTML='';P=null;scene(G[g].cat);barre(G[g].n);v[g]=1;store.set('vus',v);
  boite_(`<div id="oe">${vig(g).replace('<svg','<svg class="vi"')}</div><h2>${G[g].n}</h2><p>${G[g].r}</p>`,[['Menu',menu],['C’est parti',()=>G[g].lance(),1]])}
$('defi').onclick=()=>{const d=jour(),j=duJour();if(j.d===d)return melangeTout();tic();
  serie({nom:'10 du jour',L:varie(10),fin(o){const s=serieJ()+1;store.set('jour',{d,p:o.bons,s});return s>1?`${s} jours d’affilée !`:'Reviens demain pour garder la flamme.'},refait:()=>varie(10)});P.recommence=melangeTout};
const melangeTout=()=>{tic();serie({nom:'Mélange',L:varie(10),refait:()=>varie(10)})};
$('rnd').onclick=melangeTout;
$('rat').onclick=ratés;$('mod').onclick=progres;
function ratés(){tic();const L=melange(aRevoir()).slice(0,10);if(!L.length){ecran('game');P=null;hote.innerHTML='';pied.innerHTML='';scene('vr');barre('Mes ratés');const n=Object.keys(RT).length;
    return boite_(`<div id="oe"><svg viewBox="-110 -110 220 220">${OBJ.trophee()}</svg></div><h2>Rien à revoir</h2><p>${n?`${n} question${n>1?'s':''} reviendr${n>1?'ont':'a'} dans un jour ou deux, pour vérifier que tu n’as pas oublié.`:'Tout ce que tu rates arrive ici, et y reste jusqu’à ce que tu le saches.'}</p>`,[['Menu',menu],['Mélange tout',melangeTout,1]])}
  serie({nom:'Mes ratés',L,fin:()=>{const n=aRevoir().length;return n?`Encore ${n} à revoir.`:'Tout est revu !'}});P.recommence=ratés}
/* ---------- progrès ---------- */
function progres(){tic();ecran('progres');const n=niveau(),a=palier(n),b=palier(n+1),CO={mo:'#58c25f',pa:'#ff9240',vi:'#3b74f2',ar:'#ff6fa8',vr:'#8b5cf0'},r=aRevoir();
  $('pg').innerHTML=`<div class="ph"><h2>NIVEAU ${n}</h2><svg viewBox="-160 -195 320 325">${visage({...JO[0],m:'malin'},0,{corps:1})}</svg><span class="px p0">${titre()}</span></div><div class="pc"><p>${XP} bonne${XP>1?'s':''} réponse${XP>1?'s':''} en tout. Encore ${b-XP} pour le niveau ${n+1}.</p><div class="jg"><b>Vers le niveau ${n+1}</b><em>${Math.floor((XP-a)/(b-a)*100)} %</em><div><i style="width:${(XP-a)/(b-a)*100}%;background:#ffc93c"></i></div></div><p class="regle">Une question est acquise quand tu la réussis 3 fois d’affilée. Une erreur, et on repart de zéro.</p>${RAY.map(x=>{const t=theme(x[0]);return`<div class="jg"><b>${x[1]}</b><em>${t.a} acquise${t.a>1?'s':''} sur ${t.b}</em><div><i style="width:${t.a/t.b*100}%;background:${CO[x[0]]}"></i><i class="ec" style="width:${t.e/t.b*100}%;background:${CO[x[0]]}"></i></div>${t.e?`<small>${t.e} en cours</small>`:''}</div>`}).join('')}<div class="arev"><b>À revoir : ${r.length}</b>${r.slice(0,4).map(k=>{const q=fais(k);return q.bilan?`<span>${q.bilan}</span>`:''}).join('')||'<span>Rien pour l’instant.</span>'}</div></div>`;$('progres').scrollTop=0}
$('pgm').onclick=menu;$('pgr').onclick=ratés;
/* ---------- ta tête ---------- */
function perso(){ecran('perso');$('perso').scrollTop=0;$('nom0').value=JO[0].n;majPerso()}
let ong=0;
const FR={boucles:'bouclés',houppe:'houppe',cote:'mèche',ras:'courts',afro:'afro',crete:'crête',chauve:'sans',long:'longs',frange:'frange',carre:'carré',queue:'queue de cheval',couettes:'couettes',chignon:'chignon'};
function majPerso(){
  const o=JO[0],box=$('choix');$('t0').innerHTML=`<svg viewBox="-160 -200 320 330" preserveAspectRatio="xMidYMax meet">${visage(o,0,{corps:1})}</svg>`;box.innerHTML='';
  const on=el_('div','ongs');['Cheveux','Visage','Style'].forEach((t,i)=>{const b=el_('button',i===ong?'on':'',t);b.onclick=()=>{ong=i;tic();majPerso();$('perso').scrollTop=0};on.append(b)});box.append(on);
  const rang=(t,f,L,pal)=>{const d=el_('div','rang');for(const v of L){const b=el_('button',(pal?'pt':'vg')+(o[f]===v?' on':''));b.setAttribute('aria-label',t+' '+(FR[v]||v));if(pal)b.style.background=[].concat(pal[v])[0];else b.innerHTML=`<svg viewBox="-160 -190 320 330">${visage({...o,[f]:v},0,{corps:1})}</svg>`;
      b.onclick=()=>{o[f]=v;majPerso();tic()};d.append(b)}box.append(el_('h3','',t),d)},n=L=>[...L.keys()];
  if(ong===0){rang('Couleur','hc',n(TIF),TIF);rang('Coiffure','h',COIF)}
  else if(ong===1){rang('Peau','sk',[0,1,2,3,4],PEAU);rang('Yeux','y',n(IRIS),IRIS);rang('Barbe','b',BARB);rang('Petits plus','d',DET)}
  else{rang('Tee-shirt','t',n(TEE),TEE);rang('Lunettes','g',LUN);rang('Sur la tête','a',ACCS);rang('Expression','m',HUM)}}
$('hero').onclick=$('n0').onclick=$('tt').onclick=()=>{tic();perso()};
$('nom0').onfocus=()=>$('nom0').select();$('nom0').oninput=()=>JO[0].n=$('nom0').value.trim().slice(0,10);$('nom0').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
$('pif').onclick=()=>{{const x=L=>Math.random()*L.length|0,r=L=>Math.random()<.5?'rien':pick(L);Object.assign(JO[0],{h:pick(COIF),m:pick(HUM),a:r(ACCS),g:r(LUN),b:r(BARB),d:r(DET),y:x(IRIS),t:x(TEE),hc:x(TIF),sk:x([0,1,2,3,4])})};majPerso();tic()};
$('pret').onclick=()=>{JO[0].n=JO[0].n||'Toi';store.set('moi',JO[0]);store.set('tete',1);menu();good()};
$('snd').onclick=()=>{sound=!sound;store.set('sound',sound);$('snd').textContent=sound?'Son : activé':'Son : coupé';good()};
const jr=jour();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&$('menu').classList.contains('on')&&jour()!==jr)menu()});
menu();if(!store.get('tete',0))perso();
/* ---------- hors ligne ---------- */
if('serviceWorker'in navigator&&/^http/.test(location.protocol)){navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{$('off').textContent='Prêt hors ligne. Version VERSION'}).catch(()=>{$('off').textContent='Version VERSION'})}else $('off').textContent='Version VERSION';
