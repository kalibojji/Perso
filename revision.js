(function(){
'use strict';
if(window.PersoRevision)return;
var K='perso.rev',DBN='perso-rev';

const W=[0.212,1.2931,2.3065,8.2956,6.4133,0.8334,3.0194,0.001,1.8722,0.1666,0.796,1.4835,0.0614,0.2629,1.6483,0.6014,1.8729,0.5425,0.0912,0.0658,0.1542];
const SMIN=0.001,SMAX=36500,RET=0.9,MAXI=365;
const r8=x=>Math.round(x*1e8)/1e8,cl=(v,a,b)=>Math.min(Math.max(v,a),b);
const DECAY=-W[20],FACTOR=r8(Math.exp(Math.log(0.9)/DECAY)-1);
function R(t,s){return r8(Math.pow(1+FACTOR*t/s,DECAY))}
function initS(g){return cl(W[g-1],SMIN,SMAX)}
function initD(g){return r8(W[4]-Math.exp((g-1)*W[5])+1)}
function nextD(d,g){const dd=-W[6]*(g-3),nd=d+r8(dd*(10-d)/9);return cl(r8(W[7]*initD(4)+(1-W[7])*nd),1,10)}
function recallS(d,s,r,g){const hp=g===2?W[15]:1,eb=g===4?W[16]:1;return r8(cl(s*(1+Math.exp(W[8])*(11-d)*Math.pow(s,-W[9])*(Math.exp((1-r)*W[10])-1)*hp*eb),SMIN,SMAX))}
function forgetS(d,s,r){return r8(cl(W[11]*Math.pow(d,-W[12])*(Math.pow(s+1,W[13])-1)*Math.exp((1-r)*W[14]),SMIN,SMAX))}
function shortS(s,g){const si=Math.pow(s,-W[19])*Math.exp(W[17]*(g-3+W[18]));return r8(cl(s*(g>=2?Math.max(si,1):si),SMIN,SMAX))}
function next(st,t,g){
 if(!st)return {d:cl(initD(g),1,10),s:initS(g)};
 const d=st.d,s=st.s,r=R(t,s);let ns;
 if(t===0)ns=shortS(s,g);
 else if(g===1){const f=forgetS(d,s,r);ns=cl(r8(s/Math.exp(W[17]*W[18])),SMIN,f)}
 else ns=recallS(d,s,r,g);
 return {d:nextD(d,g),s:ns};
}
function interval(s){return Math.min(MAXI,Math.max(1,Math.round(s/FACTOR*(Math.pow(RET,1/DECAY)-1))))}
function box(s){return s<1.5?1:s<4?2:s<10?3:s<25?4:s<60?5:6}
const LEG=[1,3,7,14,30,60];
function pd(x){const p=x.split('-').map(Number);return new Date(p[0],p[1]-1,p[2])}
function fmt(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function today(){return fmt(new Date())}
function add(n){const d=new Date();d.setDate(d.getDate()+n);return fmt(d)}
function days(a,b){return Math.round((pd(b)-pd(a))/864e5)}
function review(c,g,id){
 const td=today();
 if(!c.fs&&c.b>0){const iv=LEG[c.b-1]||1;c.fs={s:iv,d:5};if(!c.lr){const due=c.d||td;const l=pd(due);l.setDate(l.getDate()-iv);c.lr=fmt(l)}}
 const t=c.lr?Math.max(0,days(c.lr,td)):0;
 c.fs=next(c.fs||null,t,g);c.lr=td;c.r=(c.r||0)+1;
 if(g===1){c.b=0;c.d=td}else{const iv=interval(c.fs.s);c.d=add(iv);c.b=Math.max(1,box(c.fs.s))}
 if(id&&api.sink)try{api.sink(id,g)}catch(e){}
 return c;
}
function mature(c){return !!c&&((c.r||0)>=3||(c.b||0)>=3)}
function grade(c,ok,o){o=o||{};if(!ok)return 1;if(o.mcq)return mature(c)?0:2;if(o.hint||(o.ms||0)>8000)return 2;return o.easy?4:3}
function rate(c,ok,o,id){const g=grade(c,ok,o);if(!g)return c;return review(c,g,id)}
function sib(ids,cards,key){const seen={},out=[],tm=add(1);ids.forEach(k=>{const w=key(k);if(w===null||w===undefined){out.push(k);return}if(seen[w]){const c=cards[k];if(c)c.d=tm;return}seen[w]=1;out.push(k)});return out}
function retr(c){if(!c||!c.fs||!c.lr)return null;return R(Math.max(0,days(c.lr,today())),c.fs.s)}
var WDEF=W.slice();
function useW(w){for(var i=0;i<W.length;i++)W[i]=(w&&w.length===W.length?w:WDEF)[i]}
var MODS={medine:{n:'Arabe',h:'medine.html',c:'#12906f'},medineg:{n:'Arabe · règles',h:'medine.html',c:'#0b5d45'},english:{n:'Anglais',h:'english.html',c:'#3b78e0'},deutsch:{n:'Allemand',h:'deutsch.html',c:'#c8352b'},pro:{n:'CVC et électricité',h:'pro.html',c:'#e07a1f'},savoir:{n:'Savoir',h:'savoir.html',c:'#8d5fe6'},quiz:{n:'Culture générale',h:'quiz.html',c:'#d6336c'}};
var ST=null;
function charger(){if(ST)return ST;var o=null;try{o=JSON.parse(localStorage.getItem(K)||'null')}catch(e){o=null}if(!o||typeof o!=='object'||Array.isArray(o))o={};if(!o.c||typeof o.c!=='object')o.c={};if(!o.ob||typeof o.ob!=='object')o.ob={};if(!o.w||typeof o.w!=='object')o.w={};if(!o.j||typeof o.j!=='object')o.j={};o.v=1;ST=o;return o}
function sauver(){try{localStorage.setItem(K,JSON.stringify(ST));return true}catch(e){return false}}
window.addEventListener('storage',function(e){if(e.key===K)ST=null});
window.addEventListener('pageshow',function(){ST=null});
function cl1(c){return{fs:c.fs?{s:+c.fs.s,d:+c.fs.d}:null,lr:c.lr||null,d:c.d||today(),r:+c.r||0,b:+c.b||0}}
function modOf(gid){return String(gid).split(':')[0]}
function lidOf(gid){var i=String(gid).indexOf(':');return gid.slice(i+1)}
function jour(n,m){var o=charger(),t=today();o.j[t]=(o.j[t]||0)+(n||1);if(!o.jm||typeof o.jm!=='object')o.jm={};var x=o.jm[t]||(o.jm[t]={});x[m]=(x[m]||0)+(n||1);var ks=Object.keys(o.j).sort();if(ks.length>400)ks.slice(0,ks.length-400).forEach(function(k){delete o.j[k]});var km=Object.keys(o.jm).sort();if(km.length>400)km.slice(0,km.length-400).forEach(function(k){delete o.jm[k]})}
function noter(gid,g,opt){opt=opt||{};g=Math.max(1,Math.min(4,Math.round(+g||1)));var o=charger(),m=modOf(gid),c=o.c[gid],had=!!c;
 if(!c)c=o.c[gid]={fs:null,lr:null,d:today(),r:0,b:0,lap:0,h:'',c0:today()};
 var prev=c.r||0;
 if(opt.carte){var x=cl1(opt.carte);c.fs=x.fs;c.lr=x.lr;c.d=x.d;c.r=x.r;c.b=x.b}
 else{useW(o.w[m]);var tmp={fs:c.fs,lr:c.lr,d:c.d,r:c.r,b:c.b};review(tmp,g);useW(null);c.fs=tmp.fs;c.lr=tmp.lr;c.d=tmp.d;c.r=tmp.r;c.b=tmp.b;
  if(!opt.local&&(m==='medine'||m==='english')){(o.ob[m]=o.ob[m]||[]).push([lidOf(gid),g,today()]);if(o.ob[m].length>3000)o.ob[m].splice(0,o.ob[m].length-3000)}}
 if(g===1&&prev>0)c.lap=(c.lap||0)+1;
 c.h=((c.h||'')+g).slice(-16);c.t=Date.now();
 if(!opt.replay)jour(1,m);
 sauver();return c}
function versCarte(src){var c={fs:null,lr:null,d:today(),r:0,b:0,lap:0,h:'',c0:today()};if(!src)return c;
 if(src.fs||src.lr){var x=cl1(src);c.fs=x.fs;c.lr=x.lr;c.d=x.d;c.r=x.r;c.b=x.b;return c}
 var iv=+src.iv||0,due=src.d||src.n||today(),b=+src.b||0;
 if(b>0||iv>0){var s=Math.max(1,iv||[1,1,3,7,14,30,60][b]||1);c.fs={s:s,d:5};c.d=due;var l=pd(due);l.setDate(l.getDate()-Math.round(s));c.lr=fmt(l);c.r=b;c.b=Math.max(1,box(s))}else c.d=due;
 return c}
function synchro(m,opt){opt=opt||{};var o=charger(),n=0,ap=0;
 if(opt.poids!==undefined){if(opt.poids&&opt.poids.length===W.length)o.w[m]=opt.poids.slice();else delete o.w[m]}
 var ev=o.ob[m]||[];
 if(ev.length&&opt.appliquer){ev.forEach(function(e){var gid=m+':'+e[0],c=o.c[gid];if(!c)return;try{opt.appliquer(e[0],cl1(c),e[1],e[2]);ap++}catch(x){}});o.ob[m]=[]}
 var cs=opt.cartes||{};Object.keys(cs).forEach(function(lid){var gid=m+':'+lid;if(!o.c[gid]){o.c[gid]=versCarte(cs[lid]);n++}});
 if(n||ap||opt.poids!==undefined)sauver();return{nouvelles:n,appliquees:ap}}
function estDu(gid,defaut){var c=charger().c[gid];if(!c)return!!defaut;return c.d<=today()}
function niveau(c){if(!c||!c.fs||!c.r)return'nouveau';var s=c.fs.s;if((c.lap||0)>=3&&s<21)return'difficile';return s<3?'fragile':s<21?'en cours':s<90?'solide':'maîtrisé'}
function difficile(c){if(!c)return false;if((c.lap||0)>=3)return true;var h=(c.h||'').slice(-6);return h.length>=4&&(h.split('1').length-1)>=2}
function dus(f){var o=charger(),t=today(),a=[];Object.keys(o.c).forEach(function(gid){var c=o.c[gid];if(c.d<=t&&(!f||f(gid,c)))a.push(gid)});
 a.sort(function(x,y){var cx=o.c[x],cy=o.c[y],dx=difficile(cx)?0:1,dy=difficile(cy)?0:1;if(dx!==dy)return dx-dy;var rx=cx.fs&&cx.lr?R(Math.max(0,days(cx.lr,t)),cx.fs.s):0,ry=cy.fs&&cy.lr?R(Math.max(0,days(cy.lr,t)),cy.fs.s):0;return rx-ry});return a}
function stats(){var o=charger(),t=today(),r={tot:0,du:0,diff:0,retard:0,mods:{},niv:{}};Object.keys(o.c).forEach(function(gid){var c=o.c[gid],m=modOf(gid),x=r.mods[m]||(r.mods[m]={tot:0,du:0,diff:0,niv:{}}),nv=niveau(c);r.tot++;x.tot++;x.niv[nv]=(x.niv[nv]||0)+1;r.niv[nv]=(r.niv[nv]||0)+1;if(c.d<=t){r.du++;x.du++;if(c.d<t)r.retard++}if(difficile(c)){r.diff++;x.diff++}});return r}
function prevision(j){var o=charger(),out=[];for(var i=0;i<(j||7);i++)out.push(0);var t=today();Object.keys(o.c).forEach(function(gid){var k=days(t,o.c[gid].d);if(k<0)k=0;if(k<out.length)out[k]++});return out}
function apres(gid,g){var o=charger(),c=o.c[gid];if(!c)return null;useW(o.w[modOf(gid)]);var tmp={fs:c.fs,lr:c.lr,d:c.d,r:c.r,b:c.b};review(tmp,g);useW(null);return g===1?0:days(today(),tmp.d)}
function db(){return new Promise(function(ok,ko){try{var q=indexedDB.open(DBN,1);q.onupgradeneeded=function(){if(!q.result.objectStoreNames.contains('notion'))q.result.createObjectStore('notion',{keyPath:'id'})};q.onsuccess=function(){ok(q.result)};q.onerror=function(){ko(q.error)}}catch(e){ko(e)}})}
function inscrire(m,list){if(!list||!list.length)return Promise.resolve(0);return db().then(function(d){return new Promise(function(ok){var tx=d.transaction('notion','readwrite'),s=tx.objectStore('notion');list.forEach(function(x){if(x&&x.id!=null&&x.q)s.put({id:m+':'+x.id,m:m,q:String(x.q),a:String(x.a||''),lq:x.lq||'',la:x.la||'',lec:x.lec||'',ex:x.ex||''})});tx.oncomplete=function(){d.close();ok(list.length)};tx.onerror=function(){d.close();ok(0)}})}).catch(function(){return 0})}
function contenus(gids){return db().then(function(d){return new Promise(function(ok){var r={},tx=d.transaction('notion'),s=tx.objectStore('notion');gids.forEach(function(g){var q=s.get(g);q.onsuccess=function(){if(q.result)r[g]=q.result}});tx.oncomplete=function(){d.close();ok(r)};tx.onerror=function(){d.close();ok(r)}})}).catch(function(){return{}})}
function aujourdhui(){var o=charger();return(o.jm&&o.jm[today()])||{}}
window.PersoRevision={aujourdhui:aujourdhui,MODS:MODS,charger:function(){ST=null;return charger()},noter:noter,synchro:synchro,estDu:estDu,dus:dus,stats:stats,niveau:niveau,difficile:difficile,prevision:prevision,apres:apres,inscrire:inscrire,contenus:contenus,carte:function(g){return charger().c[g]||null},R:R,today:today,days:days,interval:interval};
})();
