/* cartes : Natural Earth (domaine public), départements IGN / france-geojson */
const NOM={},PAYS={},LP=C.pays.map(([id,nom,cap,co,niv,f],i)=>(PAYS[id]={id,nom,cap,co,niv:+niv,f,i,t:maj(nom.replace(/^(les? |la |l’)/,'')),pop:GEO.pop[id],aire:GEO.aire[id]}));
const dansPays=p=>{const n=p.nom;return/^(les) /.test(n)?'des '+n.slice(4):/^le /.test(n)?'du '+n.slice(3):/^(la |l’)/.test(n)?'de '+n:/^[AEIOUYÉÎ]/.test(n)?'d’'+n:'de '+n};
const depuis=(src,k)=>{const o={};for(const id in src)Object.defineProperty(o,id,{configurable:true,enumerable:true,get(){let v=src[id].split('|').map(r=>{const a=r.split(' '),p=[];let x=0,y=0;for(let i=0;i<a.length;i+=2)p.push([(x+=+a[i])/k,(y+=+a[i+1])/k]);return p});Object.defineProperty(o,id,{value:v,enumerable:true});return v}});return o};
const MONDE=depuis(GEO.m,100),DEPS=depuis(GEO.d,1000);
const boite=r=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const[x,y]of r){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>d)d=y}return[a,b,c,d]};
const surf=r=>{let s=0;for(let i=0,j=r.length-1;i<r.length;j=i++)s+=(r[j][0]-r[i][0])*(r[j][1]+r[i][1]);return Math.abs(s/2)};
// morceaux qui comptent : le plus grand, et les îles proches
function coeur(src,id){const L=src[id].map(r=>({r,s:surf(r),b:boite(r)})).sort((a,b)=>b.s-a.s),g=L[0],T=Math.max(g.b[2]-g.b[0],g.b[3]-g.b[1]);
  return L.filter(o=>o.s>g.s*.004&&Math.abs((o.b[0]+o.b[2]-g.b[0]-g.b[2])/2)<T*1.15+1&&Math.abs((o.b[1]+o.b[3]-g.b[1]-g.b[3])/2)<T*1.15+1).map(o=>o.r)}
const laea=(L0,P0)=>{const k=Math.PI/180,s0=Math.sin(P0*k),c0=Math.cos(P0*k);return([l,p])=>{const L=(l-L0)*k,s=Math.sin(p*k),c=Math.cos(p*k),q=1+s0*s+c0*c*Math.cos(L);if(q<.35)return null;const f=Math.sqrt(2/q)/k;return[f*c*Math.sin(L),-f*(c0*s-s0*c*Math.cos(L))]}};
const chemin=R_=>R_.map(r=>'M'+r.map(p=>p[0].toFixed(2)+' '+p[1].toFixed(2)).join('L')+'Z').join('');
const CX={E:[16,53,44],A:[18,2,80],S:[88,32,96],N:[-96,34,80],L:[-60,-22,78],O:[152,-22,74]};
// carte cliquable. o : centre, span (degrés visibles sur le petit côté), W, H, coul(id), choix(id,x,y), noms{id:texte}
function carteSVG(src,o){
  const pr=laea(o.c[0],o.c[1]),k=o.span/Math.min(o.W,o.H),vw=o.W*k,vh=o.H*k,F={};
  for(const id in src){const L=[];for(const r of src[id]){const q=[];let ko=0;for(const p of r){const z=pr(p);if(!z){ko=1;break}q.push(z)}if(ko)continue;const b=boite(q);if(b[2]<-vw/2||b[0]>vw/2||b[3]<-vh/2||b[1]>vh/2)continue;q.b=b;L.push(q)}if(L.length)F[id]=L}
  const pt=id=>{const g=[...F[id]].sort((a,b)=>surf(b)-surf(a))[0],B=[Math.max(g.b[0],-vw/2),Math.max(g.b[1],-vh/2),Math.min(g.b[2],vw/2),Math.min(g.b[3],vh/2)];return[(B[0]+B[2])/2,(B[1]+B[3])/2]};
  const svg=el_('div','carte',`<svg viewBox="${-vw/2} ${-vh/2} ${vw} ${vh}" width="100%" height="100%" preserveAspectRatio="none">${Object.keys(F).map(id=>`<path data-id="${id}" d="${chemin(F[id])}" fill="${o.coul(id)}" fill-rule="evenodd" stroke="${INK}" stroke-width="${o.trait||2.2}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`).join('')}<g class="sur"></g></svg>`);
  const A={div:svg,k,F,pt,peint(id,c){const e=svg.querySelector(`[data-id="${id}"]`);if(e)e.setAttribute('fill',c)},
    nom(id,t,c='#fff'){const poses=this.poses=this.poses||[];if(!F[id])return;const[x,y]=pt(id),w=(t.length*8+18)*k,h=26*k,X=clamp(x,-vw/2+w/2+4*k,vw/2-w/2-4*k),Y=clamp(y,-vh/2+h,vh/2-h);if(poses.some(q=>Math.abs(q[0]-X)<(q[2]+w)/2&&Math.abs(q[1]-Y)<h*1.05))return;poses.push([X,Y,w]);svg.querySelector('.sur').insertAdjacentHTML('beforeend',`<g><rect x="${X-w/2}" y="${Y-h/2}" width="${w}" height="${h}" rx="${11*k}" fill="${c}" stroke="${INK}" stroke-width="${3*k}"/><text x="${X}" y="${Y+5.5*k}" font-size="${15*k}" text-anchor="middle" fill="${INK}">${t}</text></g>`)},
    pin(id){if(!F[id])return;const[x,y]=pt(id);svg.querySelector('.sur').insertAdjacentHTML('beforeend',`<g transform="translate(${x} ${y-26*k}) scale(${.27*k})">${pin()}</g>`)},
    ou(X,Y){const x=X*k-vw/2,y=Y*k-vh/2;let best=null,bd=(24*k)**2;for(const id in F){let dans=0;for(const r of F[id]){for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])dans^=1;const d=(a[0]-x)**2+(a[1]-y)**2;if(d<bd&&(!o.ok||o.ok(id))){bd=d;best=id}}}if(dans)return id}return best}};
  if(o.choix)svg.onclick=e=>{const b=svg.getBoundingClientRect(),id=A.ou((e.clientX-b.left)*o.W/b.width,(e.clientY-b.top)*o.H/b.height);if(id)o.choix(id)};
  return A}
const centre=(src,id)=>{const b=boite(coeur(src,id).flat());return[(b[0]+b[2])/2,(b[1]+b[3])/2,Math.max((b[2]-b[0])*Math.cos((b[1]+b[3])/2*Math.PI/180),b[3]-b[1])]};
const silhouette=(src,id,c=INK,o='')=>{const R_=coeur(src,id),b=boite(R_.flat()),pr=laea((b[0]+b[2])/2,(b[1]+b[3])/2),P=R_.map(r=>r.map(pr).filter(Boolean)),B=boite(P.flat()),m=Math.max(B[2]-B[0],B[3]-B[1])*.05;return`<svg viewBox="${B[0]-m} ${B[1]-m} ${B[2]-B[0]+2*m} ${B[3]-B[1]+2*m}" ${o}><path d="${chemin(P)}" fill="${c}" stroke="${c==INK?'#fff':INK}" stroke-width="4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`};
const TERRE=['#fff4e4','#ffe9b0','#ffdcc2'],teinte=id=>TERRE[(id.charCodeAt(0)*7+id.charCodeAt(1)*3)%3];
const drapeau=(id,c='')=>{const i=PAYS[id].i;return`<span class="drap ${c}" style="background-position:${i%14/13*100}% ${(i/14|0)/14*100}%"></span>`};
