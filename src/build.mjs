// node src/build.mjs : assemble index.html et sw.js. Monter VERSION à chaque mise en ligne.
import fs from 'fs';const VERSION=2;
const d=new URL('./',import.meta.url),o=new URL('../',import.meta.url),f=n=>fs.readFileSync(new URL(n,d),'utf8'),L=t=>t.trim().split('\n').map(l=>l.split('|'));
const C={pays:L(f('pays.txt')),tab:L(f('tableaux.txt')),dep:f('dep.txt').trim().split(';').map(l=>l.trim().split('|'))};
C.villes=f('villes.txt').trim().split('\n').map(l=>{const[k,v]=l.split(':');return[k,v.split(',')]});C.ress=JSON.parse(f('data/ressemble.json'));
for(const n of[1,2,3])for(const s of f(`contenu${n}.txt`).split(/^## /m).slice(1)){const i=s.indexOf('\n');C[s.slice(0,i).trim()]=L(s.slice(i))}
const N={vf:3,louche:5,betes:7,ciel:6,elem:4,mot:5,expr:6,qui:9,evt:3,oeuvre:3,roi:4,notes:5,comp:4,asc:7,peins:4,pays:6,tab:8,dep:3};
for(const k in N){const vu={};for(const r of C[k]){if(r.length!==N[k])throw Error(k+' : '+r.length+' champs : '+r.join('|'));const id=r[k==='asc'||k==='roi'||k==='comp'||k==='oeuvre'||k==='evt'?1:k==='elem'?2:0];if(vu[id]&&k!=='comp')throw Error('doublon '+k+' '+id);vu[id]=1}}
for(const k in N)for(const r of C[k])for(let i=0;i<r.length;i++)r[i]=r[i].replace(/« /g,'«\u00a0').replace(/ ([»?!:%;])/g,'\u00a0$1');
const js=`const C=${JSON.stringify(C)},GEO=${f('data/geo.json').trim()};\n`+['dessins','cartes','moteur','jeux','menu'].map(n=>f(n+'.js')).join('\n').replaceAll('Version VERSION','Version '+VERSION);
const html=f('page.html').replace('/*CSS*/',()=>f('polices.css')+f('style.css')).replace('/*JS*/',()=>(f('base.js')+js).replaceAll('</script','<\\/script'));
fs.writeFileSync(new URL('index.html',o),html);
const img=fs.readdirSync(new URL('img/',o)).filter(x=>x.endsWith('.webp')).map(x=>'img/'+x);for(const t of C.tab)if(!img.includes(`img/${t[0]}.webp`))throw Error('image '+t[0]);
fs.writeFileSync(new URL('sw.js',o),`const C='moinscon-v${VERSION}',F=${JSON.stringify(['./','index.html','manifest.webmanifest','icon.png',...img])};
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>/^moinscon-v\\d+$/.test(n)&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request).catch(err=>{if(e.request.mode==='navigate')return caches.open(C).then(c=>c.match('index.html'));throw err})))});
`);
fs.writeFileSync(new URL('manifest.webmanifest',o),JSON.stringify({name:'Moins con',short_name:'Moins con',start_url:'./',scope:'./',display:'standalone',background_color:'#4fd0b5',theme_color:'#2b1b3f',icons:[{src:'icon.png',sizes:'512x512',type:'image/png'}]}));
console.log('index.html',(html.length/1024|0)+' Ko, version',VERSION);
