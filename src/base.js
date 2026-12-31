'use strict';
// Polices intégrées : Lilita One et Nunito (licence SIL Open Font License 1.1)
const $=id=>document.getElementById(id),mem={};
// préfixe « mc_ » : les autres jeux du site utilisent « jalc_ » et « jad_ » sur la même origine
const store={
  get(k,d){try{let v=localStorage.getItem('mc_'+k);if(v===null&&k==='moi'){v=localStorage.getItem('jalc_moi');if(v!==null){v=JSON.parse(v);if(v&&v.a==='rien')v.a='lunettes';return v}}return v===null?(k in mem?mem[k]:d):JSON.parse(v)}catch(e){return k in mem?mem[k]:d}},
  set(k,v){mem[k]=v;try{localStorage.setItem('mc_'+k,JSON.stringify(v))}catch(e){}}
};
const R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const melange=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const maj=s=>s[0].toUpperCase()+s.slice(1),nf=n=>String(n).replace('.',',').replace(/^(\d+)/,x=>x.length>4?x.replace(/\B(?=(\d{3})+$)/g,'\u202f'):x);
const an=y=>y<0?-y+' av. J.-C.':String(y),jour=(d=new Date)=>Math.floor((d-d.getTimezoneOffset()*6e4)/864e5);
const el_=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
let sound=store.get('sound',false),ac=null;
const audio=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac};
function beep(f,d=.08,type='square',to=f,v=.08,quand=0){
  if(!sound&&type!=='piano')return;
  try{const a=audio(),o=a.createOscillator(),g=a.createGain(),t=a.currentTime+quand;
    o.type=type==='piano'?'triangle':type;o.frequency.setValueAtTime(f,t);if(to!==f)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+d);
    o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02);return o}catch(e){}
}
const good=()=>{beep(520,.09);beep(780,.14,'square',780,.08,.09)},bad=()=>beep(220,.3,'sawtooth',70),tic=()=>beep(500,.05,'sine');
