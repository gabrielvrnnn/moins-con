// usage : node geo.mjs monde.geojson dep.geojson countries.json > data/geo.json  (Natural Earth, IGN/france-geojson, mledoze/countries)
import fs from 'fs';const[,,W,D,C]=process.argv,J=f=>JSON.parse(fs.readFileSync(f));
const P=fs.readFileSync(new URL('pays.txt',import.meta.url),'utf8').trim().split('\n').map(l=>l.split('|')[0]);
const enc=(r,k)=>{let a=0,b=0;const o=[];r=r.slice(0,-1);for(const[x,y]of r){const X=Math.round(x*k),Y=Math.round(y*k);if(o.length&&X===a&&Y===b)continue;o.push(X-a,Y-b);a=X;b=Y}return o.length>=6?o.join(' '):''};
const rings=g=>g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];
const m={},pop={};
for(const f of J(W).features){const p=f.properties;let id=p.ISO_A2_EH;if(p.NAME==='Somaliland')id='SO';if(p.NAME==='N. Cyprus')id='CY';if(id==='-99'||id==='AQ'||!f.geometry)continue;
 if(P.includes(id)&&!pop[id]&&p.NAME!=='Somaliland'&&p.NAME!=='N. Cyprus'&&p.POP_EST>5)pop[id]=Math.round(p.POP_EST);
 for(const poly of rings(f.geometry)){let i=id;const[x,y]=poly[0][0];if(id==='FR'){if(x<-50&&x>-56&&y<8)i='GF';else if(!(x>-6&&x<11&&y>40))continue}
  if(id==='NL'&&x<-50||id==='AU'&&(y>-8.5||x>157||x<110)||id==='NO'&&y<50)continue;
  const s=poly.map(r=>enc(id==='RU'?r.map(([x,y])=>[x<0?x+360:x,y]):r,100)).filter(Boolean);if(s.length)(m[i]??=[]).push(...s)}}
const d={};for(const f of J(D).features)d[f.properties.code]=rings(f.geometry).flatMap(p=>p.map(r=>enc(r,1000))).filter(Boolean).join('|');
const c=J(C),a3=Object.fromEntries(c.map(x=>[x.cca3,x.cca2])),aire={},vois={};for(const x of c)if(P.includes(x.cca2)){aire[x.cca2]=x.area;vois[x.cca2]=x.borders.map(b=>a3[b]).filter(b=>P.includes(b))}
for(const a in vois)for(const b of vois[a])if(!vois[b].includes(a))console.error('voisin non réciproque',a,b);
console.error(P.filter(p=>!m[p]||!pop[p]||!aire[p]));
console.log(JSON.stringify({m:Object.fromEntries(Object.entries(m).map(([k,v])=>[k,v.join('|')])),d,pop,aire,vois}));
