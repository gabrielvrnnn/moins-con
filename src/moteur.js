/* ---------- savoir : ce que tu connais, ce que tu as raté ---------- */
let SU=store.get('su',{}),RT=store.get('rate',{}),XP=store.get('xp',0);
const TITRES=['Tout neuf','Curieux','Dégourdi','Éveillé','Sur la bonne voie','Pas si con','Presque malin','Malin','Très malin','Calé','Incollable du quartier','Terreur des quiz','Tête bien pleine','Professeur','Encyclopédie','Puits de science','Légende','Moins con que tout le monde'];
const palier=n=>Math.round(12*Math.pow(n-1,1.55)),niveau=()=>{let n=1;while(XP>=palier(n+1))n++;return n},titre=()=>TITRES[Math.min(niveau()-1,TITRES.length-1)];
const aRevoir=()=>Object.keys(RT).filter(k=>RT[k].d<=jour()&&Q(k));
// acquis = réussi SUR fois d'affilée ; une erreur (ou « j'ai deviné ») remet à zéro
const SUR=3,acquis=k=>(SU[k]||0)>=SUR,encours=k=>SU[k]>0&&SU[k]<SUR;let VUS=store.get('recents',[]);
const garde=()=>{store.set('su',SU);store.set('rate',RT);store.set('xp',XP);store.set('recents',VUS)};
function note_(k,ok){
  VUS=[k,...VUS.filter(x=>x!==k)].slice(0,40);
  if(ok){SU[k]=Math.min(9,(SU[k]||0)+1);XP++;const r=RT[k];if(r){if(acquis(k))delete RT[k];else if(r.d<=jour())r.d=jour()+SU[k]}}
  else{delete SU[k];RT[k]={n:0,d:jour()}}
  garde()}
const devine=k=>{delete SU[k];RT[k]={n:0,d:jour()};XP=Math.max(0,XP-1);garde()};
const record=(g,v)=>{const a=store.get('rec_'+g,0);if(v>a){store.set('rec_'+g,v);return true}return false},best=g=>store.get('rec_'+g,0);
/* ---------- questions ---------- */
const G={};
const Q=k=>{const i=k.indexOf(':'),g=G[k.slice(0,i)];return g&&g.q&&g.ids.includes(k.slice(i+1))};
const fais=k=>{const i=k.indexOf(':'),g=k.slice(0,i),q=G[g].q(k.slice(i+1));q.k=k;q.g=g;return q};
// une série mélange des ratés, des questions en cours, du nouveau, et de temps en temps un acquis pour vérifier
function tirage(g,n){const o=G[g],R_=[],E=[],N=[],A=[];
  for(const id of melange(o.ids)){const k=g+':'+id,rec=VUS.includes(k);if(rec)A.push([1,k]);else if(RT[k]&&RT[k].d<=jour())R_.push(k);else if(encours(k))E.push(k);else if(acquis(k))A.push([0,k]);else N.push([(o.niv?o.niv(id)*.6:0)+Math.random()*2,k])}
  N.sort((a,b)=>a[0]-b[0]);A.sort((a,b)=>a[0]-b[0]);const L=[];
  L.push(...R_.splice(0,Math.round(n*.3)),...E.splice(0,Math.round(n*.4)));if(n>=8&&A[0]&&!A[0][0])L.push(A.shift()[1]);
  L.push(...N.splice(0,Math.max(0,n-L.length)).map(x=>x[1]));for(const X of[E,R_,A.map(x=>x[1])])L.push(...X.splice(0,Math.max(0,n-L.length)));
  return melange(L)}
const MELANGE=()=>Object.keys(G).filter(g=>G[g].q&&!G[g].seul);
function varie(n){const L=[];while(L.length<n)L.push(...melange(MELANGE()));const V={};return L.slice(0,n).map(g=>{V[g]=V[g]||tirage(g,5);return V[g].shift()})}
/* ---------- écran de jeu ---------- */
const hote=$('hote'),pied=$('pied');let P=null,fini=[],suite=null;
const nettoie=()=>{fini.forEach(f=>f());fini=[]},barre=(m,d)=>{$('info').innerHTML=m;$('tot').innerHTML=d||''};
const teint={mo:['#ffe9cf','#ffdcae'],pa:['#ffe3ec','#ffcfdf'],vi:['#c5eef0','#a9e4e6'],ar:['#e3d8ff','#d3c3ff'],vr:['#c4f0dc','#a5e3c8']};
function scene(cat){const c=teint[cat]||teint.vr;$('stage').style.background=`radial-gradient(circle at 20px 20px,${c[1]} 9px,transparent 9.5px) 0 0/80px 112px,radial-gradient(circle at 20px 20px,${c[1]} 9px,transparent 9.5px) 40px 56px/80px 112px,${c[0]}`}
function ecran(id){for(const s of['menu','perso','game','progres'])$(s).classList.toggle('on',s===id)}
const BRAVO=['Bien vu !','Exact !','Oui !','Bien joué !','Facile !','Pas mal !'],ZUT=['Raté !','Eh non !','Aïe !','Presque !','Dommage !'];
function savoir(ok,txt,cb,tag,k,sur){pied.innerHTML='';const n=k?Math.min(SUR,SU[k]||0):0,d=el_('div','savoir '+(ok?'ok':'ko'),`<b>${tag||pick(ok?BRAVO:ZUT)}</b><p>${txt||''}</p>${k?`<div class="pts">${[0,1,2].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')}<span>${n>=SUR?'Acquis !':ok?`${n} fois sur ${SUR}`:'On repart de zéro'}</span></div>`:''}<small>Touche pour continuer</small>`);
  if(k&&ok&&!sur){const b=el_('button','hasard','J’ai deviné');b.onclick=()=>{devine(k);tic();b.remove();d.querySelectorAll('.pts i').forEach(i=>i.className='');d.querySelector('.pts span').textContent='Pas compté, elle reviendra'};d.querySelector('.pts').append(b)}
  pied.append(d);let t=Date.now();
  suite=()=>{if(Date.now()-t<320)return;suite=null;pied.innerHTML='';cb()}}
$('stage').addEventListener('click',e=>{if(e.target.closest('.hasard'))return;if(suite&&!$('over').classList.contains('on')){const s=suite;s()}},true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&suite&&$('game').classList.contains('on')){e.preventDefault();suite()}});
// série de questions : liste de clés, puis bilan
function serie(o){
  ecran('game');$('over').className='';nettoie();suite=null;pied.innerHTML='';
  P={...o,i:0,pts:0,bons:0,ratees:[],recommence:()=>serie({...o,L:o.refait?o.refait():o.L})};
  const pas=()=>{if(P.i>=P.L.length)return bilan();const q=fais(P.L[P.i]),moi=P;scene(G[q.g].cat);if(!o.chrono)barre(`${P.i+1}<i>/${P.L.length}</i>`,o.nom||G[q.g].n);
    nettoie();hote.innerHTML='';hote.className='t-'+q.type;hote.scrollTop=0;
    REND[q.type](q,hote,(ok,r={})=>{if(P!==moi)return;nettoie();note_(q.k,ok);if(ok){P.bons++;good()}else{P.ratees.push(q);bad()}P.pts+=r.pts!=null?r.pts:ok?1:0;P.i++;
      if(o.pas)o.pas(q,ok,r);savoir(ok,r.fact!=null?r.fact:q.fact,()=>P===moi&&P.pas(),r.tag,q.k,q.type==='ecrit')})};
  P.pas=pas;pas()}
const phrase=r=>r>=1?'Sans faute !':r>=.8?'Très bien !':r>=.6?'Pas mal du tout':r>=.4?'Ça vient':'On retient et on revient';
function bilan(){
  const n=P.L.length,o=P;let rec='',score=o.pts;
  if(o.fin)rec=o.fin(o)||'';
  if(o.g&&!o.fin&&record(o.g,score))rec='Nouveau record !';
  fin({t:phrase(o.max?score/o.max:o.bons/n),gros:o.max?`${score}<i>/${o.max}</i>`:`${o.bons}<i>/${n}</i>`,txt:rec,ok:(o.max?score/o.max:o.bons/n)>=.6,liste:o.ratees.map(q=>q.bilan||'').filter(Boolean),re:o.recommence})}
function fin({t,gros,txt,ok,liste=[],re,rel='Encore'}){
  nettoie();suite=null;if(ok)good();
  boite_(`<div id="oe"><svg viewBox="-135 -200 270 320">${visage(JO[0],0,{m:ok?JO[0].m:'zip'})}</svg>${ok?`<svg viewBox="-110 -110 220 220">${OBJ.trophee()}</svg>`:''}</div><h2>${t}</h2><div class="gros">${gros}</div>${txt?`<p class="rec">${txt}</p>`:''}${liste.length?`<div class="rates"><b>À retenir</b>${liste.map(x=>`<span>${x}</span>`).join('')}</div>`:''}`,[['Menu',menu],[rel,re,1]])}
function boite_(h,B){const o=$('over');o.className='on';$('box').innerHTML=h;const r=el_('div','row');for(const[t,f,g]of B){const b=el_('button',g?'big3':'lien',t);b.onclick=e=>{e.stopPropagation();o.className='';f()};r.append(b)}$('box').append(r);o.scrollTop=0}
$('back').onclick=()=>{if($('over').classList.contains('on'))return;const t=P&&P.pause?P.pause():null;
  boite_('<h2>Pause</h2><p>'+(P&&P.g&&G[P.g]?G[P.g].r:'Souffle un coup.')+'</p>',[['Menu',menu],['Reprendre',()=>P&&P.reprend&&P.reprend(t),1]]);
  const s=el_('button','lien',sound?'Son : activé':'Son : coupé');s.onclick=e=>{e.stopPropagation();sound=!sound;store.set('sound',sound);s.textContent=sound?'Son : activé':'Son : coupé';tic()};$('box').append(s)};
/* ---------- types de questions ---------- */
const REND={};
const qcm=(vis,q,bon,faux,fact,o={})=>{const op=melange([[bon,1],...faux.map(f=>[f,0])]);return{type:'qcm',vis,q,op,fact,bilan:o.bilan||`${q} <b>${String(bon).replace(/<small>.*/,'')}</b>`,...o}};
function options(op,h,cb,cl=''){const d=el_('div','opts '+cl);op.forEach(([t,ok])=>{const b=el_('button','opt',t);b.onclick=()=>{if(d.fait)return;d.fait=1;[...d.children].forEach((c,i)=>{if(op[i][1])c.classList.add('bon')});if(!ok)b.classList.add('non');cb(!!ok,b)};d.append(b)});h.append(d);return d}
REND.qcm=(q,h,fini_)=>{
  if(q.vis){const v=el_('div','vis '+(q.vc||''),q.vis);h.append(v)}
  h.append(el_('div','quest'+(q.vis?'':' seule'),q.q));
  options(q.op,h,(ok)=>{if(q.apres)q.apres(h);fini_(ok)},q.oc||'')};
// la dernière marche : écrire la réponse soi-même
const net=s=>s.toLowerCase().replace(/œ/g,'oe').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim().replace(/^(les?|la|l|the) /,'').replace(/\bst\b/g,'saint').replace(/\bste\b/g,'sainte').replace(/ /g,'');
const ecart=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
const juste=(r,bons,autres)=>{const x=net(r);if(!x)return false;const B=bons.map(net);if(B.includes(x))return true;if(autres.some(a=>net(a)===x))return false;return B.some(b=>ecart(x,b)<=(b.length>=13?3:b.length>=8?2:b.length>=5?1:0))};
REND.ecrit=(q,h,fini_)=>{
  if(q.vis)h.append(el_('div','vis '+(q.vc||''),q.vis));h.append(el_('div','quest'+(q.vis?'':' seule'),q.q));
  const i=el_('input','saisie');i.placeholder='Écris ta réponse';for(const[a,v]of[['autocomplete','off'],['autocorrect','off'],['autocapitalize','words'],['spellcheck','false'],['enterkeyhint','done'],['aria-label','Ta réponse']])i.setAttribute(a,v);
  const d=el_('div','opts'),a=el_('button','opt','Je sais pas'),b=el_('button','opt jaune','Valider');d.append(a,b);h.append(i,d);let f=0;
  const rep=v=>{if(f)return;f=1;const ok=v!==null&&juste(v,q.bons,q.autres);i.blur();i.disabled=true;i.classList.add(ok?'bon':'non');if(ok)i.value=q.bons[0];d.remove();scrollTo(0,0);fini_(ok)};
  a.onclick=()=>rep(null);b.onclick=()=>i.value.trim()?rep(i.value):i.focus();i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&i.value.trim())rep(i.value)};if(matchMedia('(hover:hover)').matches)i.focus()};
REND.vf=(q,h,fini_)=>{
  const c=el_('div','vfc',`<div class="vfh">${q.vis}</div><p>${q.q}</p><small>Glisse à gauche ou à droite</small>`),z=el_('div','vfz');z.append(c);h.append(z);
  const d=el_('div','opts'),bs=[['Faux',0],['Vrai',1]].map(([t,v])=>{const b=el_('button','opt '+(v?'vert':'rouge'),t);b.onclick=()=>rep(v);d.append(b);return b});h.append(d);
  let x0=null,dx=0,f=0;const rep=v=>{if(f)return;f=1;const ok=!!v===q.v;c.style.transition='transform .25s';c.style.transform=`rotate(${v?5:-5}deg)`;c.classList.add(ok?'bon':'non');c.querySelector('small').textContent=q.v?'C’est vrai':'C’est faux';bs[+!q.v].style.opacity=.3;fini_(ok)};
  c.onpointerdown=e=>{if(f)return;x0=e.clientX;dx=0;c.style.transition='';try{c.setPointerCapture(e.pointerId)}catch(_){}};
  c.onpointermove=e=>{if(x0===null||f)return;dx=e.clientX-x0;c.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`};
  c.onpointerup=c.onpointercancel=()=>{if(x0===null||f)return;x0=null;if(Math.abs(dx)>70)rep(dx>0?1:0);else{c.style.transition='transform .2s';c.style.transform=''}}};
REND.carte=(q,h,fini_)=>{
  h.append(el_('div','etiq',q.q));const z=el_('div','cz');h.append(z);const W=z.clientWidth,H=z.clientHeight;let f=0;
  const A=carteSVG(q.src,{...q.vue,W,H,coul:q.coul||teinte,ok:q.ok,trait:q.trait,choix:id=>{if(f||(q.ok&&!q.ok(id)))return;f=1;const ok=id===q.id;if(!ok){A.peint(id,'#ff8a80');A.nom(id,q.nom(id),'#ffd5d0')}A.peint(q.id,'#58c25f');A.pin(q.id);if(!ok&&A.F[q.id])A.nom(q.id,q.nom(q.id),'#d6f5cf');fini_(ok)}});z.append(A.div)};
REND.louche=(q,h,fini_)=>{
  h.append(el_('div','vis petit',q.vis),el_('div','quest',q.q));
  const z=el_('div','jauge',`<div class="bulle"></div><div class="rail"><i></i></div><div class="pouce"></div><span>${q.an?q.min:nf(q.min)}</span><span>${q.an?q.max:nf(q.max)}</span>`),b=el_('button','big3 val','Je valide');h.append(z,b);
  const E=q.max-q.min,pas=q.an||E<=600?1:E<=2000?5:Math.pow(10,Math.floor(Math.log10(E/300)));let v=q.min+E/2,f=0;const u=q.u?' '+q.u:'';
  const pct=x=>clamp((x-q.min)/E,0,1)*100,met=()=>{v=clamp(Math.round(v/pas)*pas,q.min,q.max);z.querySelector('.bulle').textContent=(q.an?v:nf(v))+u;for(const c of['.bulle','.pouce'])z.querySelector(c).style.left=pct(v)+'%';z.querySelector('i').style.width=pct(v)+'%';
    const B=z.querySelector('.bulle'),r=B.offsetWidth/2,w=z.clientWidth,x=pct(v)/100*w;B.style.marginLeft=(x-r<0?r-x:x+r>w?w-x-r:0)+'px'};met();
  const bouge=e=>{if(f)return;const r=z.getBoundingClientRect();v=q.min+E*clamp((e.clientX-r.left)/r.width,0,1);met()};
  z.onpointerdown=e=>{try{z.setPointerCapture(e.pointerId)}catch(_){}bouge(e)};z.onpointermove=e=>e.buttons&&bouge(e);
  b.onclick=()=>{if(f)return;f=1;b.remove();const ec=Math.abs(v-q.r)/E,pts=Math.round(100*Math.max(0,1-ec*3.2)),r=el_('div','vraie',(q.an?q.r:nf(q.r))+u);z.append(r);r.style.left=pct(q.r)+'%';const w=z.clientWidth,x=pct(q.r)/100*w,m=r.offsetWidth/2;r.style.marginLeft=(x-m<0?m-x:x+m>w?w-x-m:0)+'px';
    fini_(pts>=70,{pts,tag:(pts===100?'Pile poil !':pts>=85?'Tout près !':pts>=70?'Pas loin !':pts>=40?'Bof…':'Aïe !')+' +'+pts})}};
REND.qui=(q,h,fini_)=>{
  h.append(el_('div','vis rond',`<svg viewBox="-120 -120 240 240"><clipPath id="qr"><circle r="109"/></clipPath><circle r="112" fill="#ffc93c" ${st(6)}/><g clip-path="url(#qr)"><g class="ombre">${gr(0,14,.72,visage({h:q.h,hc:1,sk:1,m:'malin',a:'rien'},0,{corps:1}))}</g></g><text y="42" font-size="86" text-anchor="middle" fill="#fff" stroke="${INK}" stroke-width="18" paint-order="stroke" stroke-linejoin="round">?</text></svg>`));
  const l=el_('div','indices'),plus=el_('button','plus');let n=0;h.append(l);const ajoute=()=>{l.insertBefore(el_('div','ind',`<b>${n+1}</b><span>${q.ind[n]}</span>`),plus);n++;plus.textContent=n<4?'Indice suivant : -1 point':'';plus.style.display=n<4?'':'none';barre(`${5-n} pt${n<4?'s':''}`,P.max?`${P.pts} / ${P.max}`:"")};l.append(plus);plus.onclick=()=>{tic();ajoute()};ajoute();
  options(q.op,h,ok=>{plus.remove();h.querySelector('text').remove();h.querySelector('.ombre').classList.add('vu');fini_(ok,{pts:ok?5-n:0,fact:`<strong>${q.nom}.</strong> ${q.fact}`})})};
REND.peins=(q,h,fini_)=>{
  const coul={...q.z.map(()=>null)},svg=()=>flagSVG(q.f,q.z.map((_,i)=>coul[i]?TEINTES[coul[i]]:'#fff4e4'),1);let c=null;
  const v=el_('div','vis peins');h.append(el_('div','quest',q.q),v);const p=el_('div','pots'),b=el_('button','big3 val','C’est ça !');b.disabled=true;
  const pal=melange([...new Set([...q.z,...melange(Object.keys(TEINTES)).slice(0,6)])]).slice(0,99);const garde=[...new Set([...q.z,...pal])].slice(0,6);
  const refl=()=>{v.innerHTML=svg();b.disabled=q.z.some((_,i)=>!coul[i])};
  melange(garde).forEach(k=>{const e=el_('button','pot');e.style.background=TEINTES[k];e.setAttribute('aria-label',NOMT[k]);e.onclick=()=>{tic();c=k;[...p.children].forEach(x=>x.classList.toggle('on',x===e))};p.append(e)});p.children[0].click();
  let f=0;v.onclick=e=>{if(f)return;const i=e.target.dataset&&e.target.dataset.i;if(i==null)return;coul[i]=c;tic();refl()};h.append(p,el_('div','aide','Choisis un pot, puis touche une zone'),b);refl();
  b.onclick=()=>{if(b.disabled||f)return;f=1;const ok=q.z.every((x,i)=>x===coul[i]);p.remove();b.remove();h.querySelector('.aide').textContent=ok?'':'Le vrai est à droite';if(!ok)v.innerHTML=`<div>${svg()}</div><div>${flagSVG(q.f,q.z.map(x=>TEINTES[x]))}</div>`;v.classList.toggle('deux',!ok);fini_(ok)}};
const TEINTES={R:'#e0323c',B:'#2747a8',b:'#58b5ec',W:'#ffffff',V:'#1f9a55',J:'#ffd23f',N:'#2b2530',O:'#ff8f33'},NOMT={R:'rouge',B:'bleu',b:'bleu ciel',W:'blanc',V:'vert',J:'jaune',N:'noir',O:'orange'};
function flagSVG([,s,pr],c){const W=300,H=200,z=(d,i)=>`<path data-i="${i}" d="${d}" fill="${c[i]}" stroke="#2b1b3f" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 5"/>`;let o='';const rr=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h${-w}Z`,cr=(x,y,e)=>`M0 ${y-e}H${x-e}V0H${x+e}V${y-e}H300V${y+e}H${x+e}V200H${x-e}V${y+e}H0Z`;
  if(s==='v'||s==='h'){const p=pr.split(',').map(Number),t=p.reduce((a,b)=>a+b);let a=0;p.forEach((n,i)=>{o+=s==='v'?z(rr(a/t*W,0,n/t*W,H),i):z(rr(0,a/t*H,W,n/t*H),i);a+=n})}
  else if(s==='rond')o=z(rr(0,0,W,H),0)+z(ov(150,100,60,60),1);else if(s==='croix')o=z(rr(0,0,W,H),0)+z(cr(108,100,20),1);else if(s==='croix3')o=z(rr(0,0,W,H),0)+z(cr(108,100,27),1)+z(cr(108,100,13),2);else o=z(rr(0,0,W,H),0)+z('M125 40H175V75H210V125H175V160H125V125H90V75H125Z',1);
  return`<svg viewBox="-5 -5 310 210"><defs></defs>${o}<rect width="300" height="200" rx="10" fill="none" stroke="${INK}" stroke-width="7" pointer-events="none"/></svg>`}
REND.corps=(q,h,fini_)=>{h.append(el_('div','etiq',q.q));const v=el_('div','vis corps',corpsSVG(q.os));h.append(v);let f=0;const t=(id,c)=>v.querySelectorAll(`[data-c="${id}"] .c`).forEach(e=>e.setAttribute('fill',c));
  v.onclick=e=>{const g=e.target.closest&&e.target.closest('[data-c]');if(!g||f)return;f=1;const id=g.dataset.c,ok=id===q.id;if(!ok)t(id,'#ff8a80');t(q.id,'#58c25f');v.querySelectorAll(`[data-c="${q.id}"]`).forEach(e=>e.classList.add('vu'));fini_(ok,{fact:(ok?'':`Tu as touché ${CORPS[id].le}.<br>`)+q.fact})}};
REND.planete=(q,h,fini_)=>{h.append(el_('div','etiq',q.q));const v=el_('div','vis cosmos',cosmos());h.append(v);let f=0;v.onclick=e=>{const g=e.target.closest&&e.target.closest('[data-p]');if(!g||f)return;f=1;v.firstChild.classList.add('noms');const ok=g.dataset.p===q.id;v.querySelector(`[data-p="${q.id}"] .halo`).setAttribute('stroke','#7ff08a');if(!ok)g.querySelector('.halo').setAttribute('stroke','#ff6b6b');fini_(ok)}};
