(function(){try{var V='perso-52',L=localStorage,now=Date.now(),lv=L.getItem('perso.core.v'),lt=+L.getItem('perso.core.snapT')||0,why=lv!==V?(lv?'maj':'premiere'):(now-lt>72e6?'auto':null);if(!why||!window.indexedDB)return;
var EX=/^(perso\.pin|perso\.ai|perso\.errlog|perso\.voix\.manque|perso\.core\..*|qt1:.*|jz1:.*|fltm:.*)$/,d={},n=0,c=0,h=2166136261,ks=[];
for(var i=0;i<L.length;i++){var k=L.key(i);if(!EX.test(k))ks.push(k)}ks.sort();
for(var j=0;j<ks.length;j++){var k2=ks[j],v=L.getItem(k2);if(v==null)continue;d[k2]=v;n++;c+=k2.length+v.length;var t=k2+'\u0000'+v+'\u0001';for(var m=0;m<t.length;m++){h^=t.charCodeAt(m);h=Math.imul(h,16777619)}}
var hx=(h>>>0).toString(16);
function done(){try{L.setItem('perso.core.v',V);L.setItem('perso.core.snapT',String(now));L.setItem('perso.core.snapH',hx)}catch(e){}}
if(!n||(why==='auto'&&L.getItem('perso.core.snapH')===hx)){done();return}
var rq=indexedDB.open('perso-core',1);rq.onupgradeneeded=function(){var db=rq.result;if(!db.objectStoreNames.contains('snap'))db.createObjectStore('snap',{keyPath:'id'})};
rq.onsuccess=function(){var db=rq.result;try{var tx=db.transaction('snap','readwrite'),st=tx.objectStore('snap');st.put({id:now,t:new Date(now).toISOString(),raison:why,de:lv||'',v:V,n:n,car:c,h:hx,page:location.pathname.split('/').pop()||'index.html',ls:d});
var cu=st.openCursor(null,'prev'),cnt={},keep={auto:7,maj:5,premiere:1,'avant-restauration':3,manuel:5};cu.onsuccess=function(){var r=cu.result;if(!r)return;var x=r.value.raison;cnt[x]=(cnt[x]||0)+1;if(cnt[x]>(keep[x]||3))r.delete();r.continue()};
tx.oncomplete=function(){done();db.close()};tx.onerror=function(){db.close()}}catch(e){db.close()}};}catch(e){}})();
;
(function(){if(window.__pe)return;window.__pe=1;function log(m){try{var a=JSON.parse(localStorage.getItem('perso.errlog')||'[]');if(!Array.isArray(a))a=[];a.push({t:(function(d){function p(n){return(n<10?'0':'')+n}return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes())})(new Date()),p:location.pathname.split('/').pop()||'index.html',m:String(m).slice(0,300)});localStorage.setItem('perso.errlog',JSON.stringify(a.slice(-30)))}catch(e){}}var shown=false;function banner(){if(shown)return;shown=true;setTimeout(function(){try{var d=document.createElement('div');d.setAttribute('role','alert');d.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(88px + env(safe-area-inset-bottom));z-index:99999;background:#1f2937;color:#fff;border-radius:14px;padding:12px 14px;font:14px -apple-system,system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.3);display:flex;gap:10px;align-items:center';d.innerHTML='<span style="flex:1">Un souci est survenu. Il est noté dans le journal des erreurs (Accueil, Réglages).</span><button type="button" style="background:#fff;color:#111;border:0;border-radius:10px;padding:8px 12px;font-weight:700">Recharger</button><button type="button" aria-label="Fermer" style="background:none;color:#fff;border:0;font-size:20px;padding:4px 6px">×</button>';var b=d.querySelectorAll('button');b[0].onclick=function(){location.reload()};b[1].onclick=function(){d.remove()};document.body.appendChild(d)}catch(e){}},60)}window.__perr=function(m){log(m)};window.addEventListener('error',function(e){if(e&&e.target&&e.target!==window&&e.target.tagName)return;if(/^Script error\.?$|ResizeObserver/i.test(String(e&&e.message||'')))return;log((e.message||'erreur')+(e.lineno?' (ligne '+e.lineno+')':''));banner()},true);window.addEventListener('unhandledrejection',function(e){var r=e&&e.reason;var m=String(r&&r.message||r||'');if(/abort|NotAllowed|interrupted|play\(\)|Load failed|Failed to fetch|NetworkError|share|cancel/i.test(m))return;log('promesse : '+m)})})();(function(){var ss=window.speechSynthesis;if(!ss||ss.__perso||!window.SpeechSynthesisUtterance)return;ss.__perso=1;
var V=[],keep=[],Q=[],qt=null,lastC=0,unl=false,warned=false;
function nl(x){return String(x||'').toLowerCase().replace(/_/g,'-')}
function base(x){return nl(x).split('-')[0]}
function load(){try{var v=ss.getVoices();if(v&&v.length)V=v}catch(e){}return V}
load();try{ss.addEventListener('voiceschanged',load)}catch(e){}
var n=0,iv=setInterval(function(){load();if(V.length||++n>40)clearInterval(iv)},250);
function P(){try{var p=JSON.parse(localStorage.getItem('perso.voix')||'{}');return p&&typeof p==='object'?p:{}}catch(e){return{}}}
var GOOD={ar:/majed|maged|tarik|laila|mariam|hamed|zariyah|naayf|hoda|salma|google/i,en:/daniel|serena|kate|arthur|samantha|google/i,de:/anna|helena|markus|petra|yannick|google/i,fr:/thomas|audrey|amélie|amelie|google/i};
var JUNK=/eloquence|novelty|bubbles|bad news|bells|boing|cellos|trinoids|whisper|zarvox|albert|jester|organ|superstar|wobble|good news|bahh|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley/i;
function qual(v){var s=(v.name||'')+' '+(v.voiceURI||'');if(/premium/i.test(s))return 2;if(/enhanced|amélior|verbessert|mejorad|natural|neural|siri/i.test(s))return 1;return 0}
function sc(v,l,g){var s=qual(v)*10;if(nl(v.lang)===l)s+=4;if(base(l)==='fr'&&!/^fr-(fr|be|ch)/.test(nl(v.lang)))s-=12;if(g&&g.test(v.name))s+=3;if(v.localService)s+=1;if(/compact/i.test(v.voiceURI||''))s-=1;if(JUNK.test(v.name))s-=30;return s}
function cands(lang){var l=nl(lang),b=base(lang),g=GOOD[b];return load().filter(function(v){return base(v.lang)===b}).sort(function(a,c){return sc(c,l,g)-sc(a,l,g)})}
function pick(lang){var c=cands(lang);if(!c.length)return null;var w=(P().sys||{})[base(lang)];if(w){for(var i=0;i<c.length;i++)if(c[i].voiceURI===w||c[i].name===w)return c[i]}return c[0]}
window.persoVoice=pick;
window.persoHasVoice=function(lang){var v=load();if(!v.length)return null;var b=base(lang);return v.some(function(x){return base(x.lang)===b})};
function warn(lang){if(warned)return;warned=true;var nm=base(lang)==='ar'?'arabe':base(lang)==='de'?'allemande':base(lang)==='en'?'anglaise':'pour cette langue';toastV('<b>Aucune voix '+nm+' sur ce téléphone.</b><br>Sur iPhone : ouvre Réglages, tape « Voix » dans la recherche, ouvre « Voix », choisis la langue puis télécharge une voix « améliorée ». Ferme et rouvre ensuite l’appli.')}
function toastV(h){try{var d=document.createElement('div');d.setAttribute('role','status');d.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:3000;background:#14201e;color:#fff;border-radius:16px;padding:14px 16px;font:14.5px/1.45 Figtree,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.3)';d.innerHTML=h;d.onclick=function(){d.remove()};document.body.appendChild(d);setTimeout(function(){try{d.remove()}catch(e){}},9000)}catch(e){}}
var oS=ss.speak.bind(ss),oC=ss.cancel.bind(ss);
function prep(u){try{if(u&&u.voice){var bv=pick(u.voice.lang);if(bv&&bv!==u.voice&&((P().sys||{})[base(u.voice.lang)]||qual(bv)>qual(u.voice))){u.voice=bv;u.lang=bv.lang}}if(u&&!u.voice){var lg=u.lang||document.documentElement.lang||'fr-FR',v=pick(lg);if(v){u.voice=v;u.lang=v.lang}else if(load().length&&String(u.text||'').trim())warn(lg)}}catch(e){}keep.push(u);if(keep.length>80)keep.shift()}
function go(u){try{if(ss.paused)ss.resume()}catch(e){}try{oS(u)}catch(e){}}
function flush(){qt=null;var q=Q;Q=[];q.forEach(go)}
function sysSpeak(u){prep(u);var d=Date.now()-lastC;if(qt||d<160){Q.push(u);if(!qt)qt=setTimeout(flush,Math.max(20,160-d))}else go(u)}
var AV=['Kore','Charon','Puck','Aoede','Orus','Leda','Fenrir','Zephyr','Schedar','Sulafat'];
var MODELS=['gemini-3.8-flash-tts','gemini-3.8-flash-lite-tts','gemini-3.1-flash-tts-preview','gemini-2.5-flash-preview-tts','gemini-2.5-pro-preview-tts'];
var AU=null,AQ=[],playing=null,gen=0,aiOff=false,mem={},dbp=null;
var PK={st:'',pr:null,i:null,packs:[],info:null,mem:{},url:{}},PKB='audio/';
function pkKey(t,b){var s=String(t);try{s=s.normalize('NFC')}catch(e){}if(b==='ar'){s=s.replace(/\(.*?\)/g,'').replace(/ـ/g,'').replace(/(^|[\s،؟.!])ال([اٱ])[َُِ]/g,'$1الِ$2')}s=s.split('...').join(' ').replace(/[…\/]/g,' ').replace(/[.,;:!?،؛؟«»"'’‘“”()\[\]{}\-–—*_]/g,' ').toLowerCase().replace(/\s+/g,' ').trim();return b+'|'+s}
function fnv(s){var b;try{b=new TextEncoder().encode(s)}catch(e){b=[]}var h=0x811c9dc5;for(var i=0;i<b.length;i++){h=Math.imul(h^b[i],16777619)>>>0}return('0000000'+h.toString(16)).slice(-8)}
function pkLoad(){if(PK.pr)return PK.pr;PK.st='loading';var gj=function(u){return fetch(u,{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})};PK.pr=gj('audio/index.json').then(function(j){if(j&&j.packs){PKB='audio/';return j}return gj('index.json').then(function(k){if(k&&k.packs){PKB='';return k}return null})}).then(function(j){if(j&&j.i&&j.packs&&j.packs.length){PK.i=j.i;PK.packs=j.packs;PK.info=j;PK.st='ok'}else PK.st='none'}).catch(function(){PK.st='none'});return PK.pr}
function pkPack(n){if(!PK.mem[n]){PK.mem[n]=fetch(PKB+PK.packs[n]).then(function(r){if(!r.ok)throw new Error('pack '+r.status);return r.blob()});PK.mem[n].catch(function(){delete PK.mem[n]})}return PK.mem[n]}
function pkPart(e){var n=e[0],a=e[1],l=e[2];if(PK.mem[n])return PK.mem[n].then(function(bl){return bl.slice(a,a+l,'audio/mpeg')});return fetch(PKB+PK.packs[n],{headers:{Range:'bytes='+a+'-'+(a+l-1)}}).then(function(r){if(r.status===206)return r.blob().then(function(b){if(b.size!==l)throw new Error('plage');return new Blob([b],{type:'audio/mpeg'})});if(r.ok){var p=r.blob();PK.mem[n]=p;p.catch(function(){delete PK.mem[n]});return p.then(function(bl){return bl.slice(a,a+l,'audio/mpeg')})}throw new Error('pack '+r.status)})}
function pkWarm(n){return fetch(PKB+PK.packs[n]).then(function(r){if(!r.ok)throw new Error('pack '+r.status);if(r.body&&r.body.getReader){var rd=r.body.getReader();var go=function(){return rd.read().then(function(x){if(!x.done)return go()})};return go()}return r.blob().then(function(){})})}
function pkMiss(t,b){if(t.length>1500||/(conversation|offre|entretien|assistant|carriere)\.html/.test(location.pathname))return;try{var m=JSON.parse(localStorage.getItem('perso.voix.manque')||'{}');if(!m||typeof m!=='object'||Array.isArray(m))m={};var o=m[b]&&typeof m[b]==='object'?m[b]:{};if(o[t])return;if(Object.keys(o).length>=3000)return;o[t]=1;m[b]=o;localStorage.setItem('perso.voix.manque',JSON.stringify(m))}catch(e){}}
function pkUrl(t,b){return pkLoad().then(function(){if(PK.st!=='ok')return null;var h=fnv(pkKey(t,b)),e=PK.i[h];if(!e){pkMiss(t,b);return null}if(PK.url[h])return PK.url[h];return pkPart(e).then(function(bl){var u=URL.createObjectURL(bl);PK.url[h]=u;return u})}).catch(function(){return null})}
function resolveSrc(it){return pkUrl(it.t,it.b).then(function(u){if(u){it.src='pack';return u}if(it.ai){it.src='ai';return synth(it.t,it.b,it.r)}return null})}
function aiKey(){try{var c=JSON.parse(localStorage.getItem('perso.ai')||'null');return c&&c.key&&c.prov!=='anthropic'?c.key:null}catch(e){return null}}
function aiOn(b){if(aiOff)return false;var p=P();return!!(p.ai&&p.ai[b]&&aiKey())}
function voiceOf(b){var p=P();return(p.av&&p.av[b])||(b==='ar'?'Charon':'Kore')}
function db(){if(dbp)return dbp;dbp=new Promise(function(ok){try{var q=indexedDB.open('perso-tts',1);q.onupgradeneeded=function(){q.result.createObjectStore('a')};q.onsuccess=function(){ok(q.result)};q.onerror=function(){ok(null)}}catch(e){ok(null)}});return dbp}
function dget(k){return db().then(function(d){if(!d)return null;return new Promise(function(ok){try{var r=d.transaction('a').objectStore('a').get(k);r.onsuccess=function(){ok(r.result||null)};r.onerror=function(){ok(null)}}catch(e){ok(null)}})})}
function dput(k,v){db().then(function(d){if(!d)return;try{d.transaction('a','readwrite').objectStore('a').put(v,k)}catch(e){}})}
function b2u(b64){var s=atob(b64),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a}
function wav(pcm,rate){var h=new DataView(new ArrayBuffer(44)),w=function(o,t){for(var i=0;i<t.length;i++)h.setUint8(o+i,t.charCodeAt(i))};w(0,'RIFF');h.setUint32(4,36+pcm.length,true);w(8,'WAVE');w(12,'fmt ');h.setUint32(16,16,true);h.setUint16(20,1,true);h.setUint16(22,1,true);h.setUint32(24,rate,true);h.setUint32(28,rate*2,true);h.setUint16(32,2,true);h.setUint16(34,16,true);w(36,'data');h.setUint32(40,pcm.length,true);return new Blob([h.buffer,pcm],{type:'audio/wav'})}
function findAudio(o){var r=null;(function f(x){if(r||!x||typeof x!=='object')return;if(Array.isArray(x)){x.forEach(f);return}var d=x.inlineData||x.inline_data;if(d&&d.data){r={d:d.data,m:d.mimeType||d.mime_type||''};return}if((x.type==='audio'||/audio/.test(x.mime_type||x.mimeType||''))&&typeof x.data==='string'){r={d:x.data,m:x.mime_type||x.mimeType||'audio/wav'};return}Object.keys(x).forEach(function(k){f(x[k])})})(o);return r}
function toBlob(a){var bytes=b2u(a.d),m=String(a.m||'').toLowerCase();if(/wav/.test(m)||(bytes[0]===82&&bytes[1]===73&&bytes[2]===70&&bytes[3]===70))return new Blob([bytes],{type:'audio/wav'});if(/mpeg|mp3/.test(m))return new Blob([bytes],{type:'audio/mpeg'});var rt=parseInt((m.match(/rate=(\d+)/)||[])[1]||'24000',10);return wav(bytes,rt)}
async function req(model,key,text,voice,style,legacy){var url,body;if(!legacy){url='https://generativelanguage.googleapis.com/v1beta/interactions';body={model:model,input:[{type:'user_input',content:[{type:'text',text:text,annotations:[{type:'speech_metadata',style:style}]}]}],response_format:{type:'audio'},generation_config:{speech_config:[{voice:voice}]}}}else{url='https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent';body={contents:[{parts:[{text:'Say '+style+': '+text}]}],generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:voice}}}}}}
var ac=new AbortController(),to=setTimeout(function(){ac.abort()},25000);try{var r=await fetch(url,{method:'POST',signal:ac.signal,headers:{'content-type':'application/json','x-goog-api-key':key},body:JSON.stringify(body)});var j=await r.json().catch(function(){return{}});return{ok:r.ok,st:r.status,j:j}}finally{clearTimeout(to)}}
async function synth(text,b,rate){var key=aiKey();if(!key)throw new Error('Aucune clé Gemini');var voice=voiceOf(b),style=rate&&rate<.85?'clearly and slowly, like a patient language teacher':'clearly, at a natural pace, like a language teacher';var k=voice+'|'+(rate&&rate<.85?'s':'n')+'|'+text;if(mem[k])return mem[k];var hit=await dget(k);if(hit){mem[k]=URL.createObjectURL(hit);return mem[k]}
var p=P(),list=(p.m?[p.m]:[]).concat(MODELS.filter(function(x){return x!==p.m})),last='';
for(var i=0;i<list.length;i++){for(var lg=0;lg<2;lg++){var r;try{r=await req(list[i],key,text,voice,style,lg===1)}catch(e){last='Pas de connexion';throw new Error(last)}
if(r.ok){var a=findAudio(r.j);if(a){var bl=toBlob(a);dput(k,bl);if(p.m!==list[i]){var q=P();q.m=list[i];try{localStorage.setItem('perso.voix',JSON.stringify(q))}catch(e){}}mem[k]=URL.createObjectURL(bl);return mem[k]}last='Réponse sans audio'}
else{var msg=(r.j&&r.j.error&&r.j.error.message)||('Erreur '+r.st);last=msg;if(r.st===429){var e=new Error('Quota de la voix IA atteint pour aujourd’hui');e.q=1;throw e}if(r.st===401||r.st===403||/API key/i.test(msg))throw new Error('Clé Gemini refusée');}}}
throw new Error(last||'Voix IA indisponible')}
function fire(u,t){try{u.dispatchEvent(new Event(t))}catch(e){try{u['on'+t]&&u['on'+t]({})}catch(x){}}}
function au(){if(!AU){AU=new Audio();AU.preload='auto';try{AU.setAttribute('playsinline','')}catch(e){}}return AU}
function pre(){for(var i=0;i<Math.min(2,AQ.length);i++){var it=AQ[i];if(!it.t)continue;if(!it.p){it.p=resolveSrc(it);it.p.catch(function(){})}}}
function nextA(){var g=gen;if(!AQ.length){playing=null;return}var it=AQ.shift();playing=it;if(!it.t){fall(it,g);return}if(!it.p)it.p=resolveSrc(it);pre();
it.p.then(function(url){if(g!==gen)return;if(!url){fall(it,g);return}var a=au();var fin=false,wd=setTimeout(function(){if(!fin&&g===gen&&a.onended)a.onended()},15000+it.t.length*200);a.onended=function(){if(fin||g!==gen)return;fin=true;clearTimeout(wd);fire(it.u,'end');nextA()};a.onerror=function(){if(g!==gen)return;fall(it,g)};a.src=url;var pr0=it.r&&it.r<.8?.85:1;try{a.defaultPlaybackRate=pr0;a.playbackRate=pr0;a.preservesPitch=true}catch(e){}fire(it.u,'start');var pr=a.play();if(pr&&pr.catch)pr.catch(function(){if(g===gen)fall(it,g)})}).catch(function(e){if(g!==gen)return;if(e&&e.q&&!aiOff){aiOff=true;toastV('<b>Voix IA : quota atteint.</b><br>La voix du téléphone prend le relais jusqu’à demain.')}fall(it,g)})}
function fall(it,g){var u=it.u,done=false;var h=function(){if(done)return;done=true;if(g===gen)nextA()};if(u.addEventListener){try{u.addEventListener('end',h);u.addEventListener('error',h)}catch(e){}}else{var oe=u.onend,or=u.onerror;u.onend=function(x){try{oe&&oe.call(u,x)}catch(e){}h()};u.onerror=function(x){try{or&&or.call(u,x)}catch(e){}h()}}setTimeout(h,4000+String(u.text||'').length*150/(u.rate||1));sysSpeak(u)}
ss.cancel=function(){lastC=Date.now();Q=[];if(qt){clearTimeout(qt);qt=null}gen++;AQ=[];playing=null;if(AU){try{AU.onended=null;AU.onerror=null;AU.pause()}catch(e){}}try{oC()}catch(e){}};
ss.speak=function(u){var t=String(u&&u.text||'').trim(),b=base(u&&u.lang||document.documentElement.lang||'fr');var A=t&&t.length<=600&&aiOn(b);var Pk=t&&PK.st!=='none';if(A||Pk||playing||AQ.length){keep.push(u);if(keep.length>80)keep.shift();AQ.push({u:u,t:t,b:b,r:u.rate||1,ai:A});pre();if(!playing)nextA();return}sysSpeak(u)};
function unlock(){if(unl)return;unl=true;try{var u=new SpeechSynthesisUtterance(' ');u.volume=0;keep.push(u);oS(u)}catch(e){}try{var a=au();a.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';var p=a.play();if(p&&p.catch)p.catch(function(){})}catch(e){}}
['touchend','click','keydown'].forEach(function(t){document.addEventListener(t,unlock,{capture:true,once:true,passive:true})});
document.addEventListener('visibilitychange',function(){if(!document.hidden){try{if(ss.paused)ss.resume()}catch(e){}}});
try{if(document.readyState!=='loading')pkLoad();else document.addEventListener('DOMContentLoaded',function(){pkLoad()})}catch(e){}
window.persoVoices={pack:function(){return pkLoad().then(function(){var m={};try{m=JSON.parse(localStorage.getItem('perso.voix.manque')||'{}')||{}}catch(e){}var nm=0;Object.keys(m).forEach(function(k){nm+=Object.keys(m[k]||{}).length});return{st:PK.st,info:PK.info?{date:PK.info.date,n:PK.info.n,voix:PK.info.voix,sz:PK.info.sz,np:PK.packs.length}:null,manque:nm,manqueData:m}})},packHere:async function(){await pkLoad();if(PK.st!=='ok')return{ok:0,total:0,mo:0};var c=null;try{c=await caches.open('audio-perso')}catch(e){}var ok=0,mo=0;for(var n=0;n<PK.packs.length;n++){var hit=false;try{hit=c&&!!(await c.match(new URL(PKB+PK.packs[n],location.href).pathname))}catch(e){}if(hit)ok++;else mo+=(PK.info&&PK.info.sz&&PK.info.sz[n])||0}return{ok:ok,total:PK.packs.length,mo:Math.round(mo/1e6)}},packAll:async function(cb){await pkLoad();if(PK.st!=='ok')return{ok:0,total:0};var c=null;try{c=await caches.open('audio-perso')}catch(e){}var ok=0,T=PK.packs.length;for(var n=0;n<T;n++){var hit=false;try{hit=c&&!!(await c.match(new URL(PKB+PK.packs[n],location.href).pathname))}catch(e){}if(!hit){for(var k=0;k<3&&!hit;k++){try{await pkWarm(n);hit=true}catch(e){await new Promise(function(r){setTimeout(r,1500*(k+1))})}}}if(hit)ok++;if(cb)cb(n+1,T,ok)}return{ok:ok,total:T}},manqueClear:function(){try{localStorage.removeItem('perso.voix.manque')}catch(e){}},list:function(lang){return cands(lang).map(function(v){return{name:v.name,uri:v.voiceURI,lang:v.lang,q:qual(v)}})},current:function(lang){var v=pick(lang);return v?{name:v.name,uri:v.voiceURI,q:qual(v)}:null},ai:AV,aiReady:function(){return!!aiKey()},prefs:P,set:function(p){try{localStorage.setItem('perso.voix',JSON.stringify(p))}catch(e){}aiOff=false},test:async function(lang,text,ai){var b=base(lang);if(ai){var url=await synth(text,b,1);var a=au();a.src=url;await a.play();return true}ss.cancel();return new Promise(function(ok){var u=new SpeechSynthesisUtterance(text),st=false;u.lang=lang;u.rate=b==='ar'?.85:1;try{u.addEventListener('start',function(){st=true;ok('ok')});u.addEventListener('error',function(e){if(!st)ok('err:'+((e&&e.error)||''))})}catch(e){}setTimeout(function(){if(!st)ok('timeout')},3000);sysSpeak(u)})}};
})();
(function(){try{var sw=navigator.serviceWorker;if(!sw||!sw.controller)return;var done=false;sw.addEventListener('controllerchange',function(){if(done||!document.body)return;done=true;var d=document.createElement('div');d.setAttribute('role','status');d.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:2147483001;background:#0d6b62;color:#fff;border-radius:14px;padding:12px 14px;display:flex;gap:10px;align-items:center;font:600 15px/1.3 -apple-system,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25)';d.innerHTML='<span style="flex:1">Nouvelle version de Perso installée.</span><button type="button" style="border:0;border-radius:10px;padding:9px 14px;font:700 15px -apple-system,system-ui,sans-serif;background:#fff;color:#0d6b62">Recharger</button><button type="button" aria-label="Fermer" style="border:0;background:none;color:#fff;font-size:20px;padding:4px 6px">×</button>';var b=d.querySelectorAll('button');b[0].onclick=function(){location.reload()};b[1].onclick=function(){d.remove()};document.body.appendChild(d)})}catch(e){}})();
;
(function(){if(window.claude&&window.claude.use)return;
function cfg(){try{return JSON.parse(localStorage.getItem('perso.ai')||'null')}catch(e){return null}}
function b64(b){return new Promise(function(ok,ko){var r=new FileReader();r.onload=function(){ok(String(r.result).split(',')[1])};r.onerror=ko;r.readAsDataURL(b)})}
async function gcall(m,key,contents,signal){var ac=new AbortController(),to=setTimeout(function(){ac.abort()},60000);if(signal)signal.addEventListener('abort',function(){ac.abort()});try{for(var k=0;k<2;k++){var res=await gfetch(m,key,contents,ac.signal);if((res.status===503||res.status===500)&&k===0){await new Promise(function(o){setTimeout(o,2000)});continue}return res}}catch(e){if(e&&e.name==='AbortError')throw err(signal&&signal.aborted?'Annulé':'L\'IA met trop de temps à répondre. Réessaie.','timeout');throw err('Pas de connexion internet. Vérifie ton réseau et réessaie.','offline')}finally{clearTimeout(to)}}
async function gfetch(m,key,contents,signal){var r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(m)+':generateContent?key='+encodeURIComponent(key),{method:'POST',signal:signal,headers:{'content-type':'application/json'},body:JSON.stringify({contents:contents})});var j=await r.json().catch(function(){return{}});return{ok:r.ok,status:r.status,j:j}}
async function gmodels(key){try{var r=await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200&key='+encodeURIComponent(key));var j=await r.json();var v=function(n){var m=n.match(/gemini-(\d+(?:\.\d+)?)-flash/);return m?parseFloat(m[1]):0};return(j.models||[]).filter(function(x){return(x.supportedGenerationMethods||[]).indexOf('generateContent')>=0&&/gemini-[\d.]+-flash(-lite)?$/.test(x.name)}).map(function(x){return x.name.replace('models/','')}).sort(function(a,b){var la=/lite/.test(a)?1:0,lb=/lite/.test(b)?1:0;return la-lb||v(b)-v(a)})}catch(e){return[]}}
async function gem(c,contents,opts){var tried={},list=[c.model||c.auto||'gemini-3.5-flash'],last=null,fetched=false;
for(var i=0;i<list.length&&i<8;i++){var m=list[i];if(tried[m])continue;tried[m]=1;var r=await gcall(m,c.key,contents,opts.signal);
if(r.ok){if(m!==(c.model||c.auto)){c.model='';c.auto=m;try{localStorage.setItem('perso.ai',JSON.stringify(c))}catch(e){}}var cd=(r.j.candidates||[])[0];return cd&&cd.content&&cd.content.parts?cd.content.parts.map(function(p){return p.text||''}).join(''):''}
var msg=(r.j.error&&r.j.error.message)||('Erreur '+r.status);last=err(fr(r.status,msg),r.status===429?'rate_limited':'error');
if(r.status===400&&/API key/i.test(msg))throw last;if(r.status===401||r.status===403&&!/model/i.test(msg))throw last;
if(!fetched){fetched=true;(await gmodels(c.key)).forEach(function(x){list.push(x)})}}
throw last||err('Aucun modèle Gemini disponible','error')}
function fr(st,m){if(st===429)return'Limite gratuite de Gemini atteinte. Attends une minute et réessaie.';if((st===400||st===401||st===403)&&/API key|permission|API_KEY/i.test(m))return'Clé API refusée : vérifie-la dans Réglages, sur l\'accueil.';if(st===503||st===500)return'Gemini est surchargé en ce moment. Réessaie dans un instant.';if(/location|region/i.test(m))return'Gemini n\'est pas disponible depuis ce réseau.';return m}
function err(m,c){var e=new Error(m);e.code=c;return e}
function jr(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function qget(){try{var q=JSON.parse(localStorage.getItem('perso.ia.q')||'null');if(q&&q.d===jr())return q}catch(e){}return{d:jr(),n:0,ok:0,lim:0,pause:0}}
function qset(q){try{localStorage.setItem('perso.ia.q',JSON.stringify(q))}catch(e){}}
async function call(input,opts){var q=qget();if(q.pause&&q.pause>Date.now()){var s=Math.ceil((q.pause-Date.now())/1000);throw err('Limite gratuite de l\'IA atteinte : réessaie dans '+s+' s. Les exercices sans IA restent disponibles.','rate_limited')}if(typeof navigator!=='undefined'&&navigator.onLine===false)throw err('Pas de connexion : l\'IA est indisponible hors ligne. Les exercices sans IA restent disponibles.','offline');q.n++;qset(q);try{var r=await call0(input,opts);q=qget();q.ok++;qset(q);return r}catch(e){q=qget();if(e&&e.code==='rate_limited'){q.lim++;q.pause=Date.now()+Math.min(600000,60000*q.lim)}qset(q);throw e}}
async function call0(input,opts){opts=opts||{};var c=cfg();if(!c||!c.key)throw err('Aucune clé IA','not_granted');
var msgs=typeof input==='string'?[{role:'user',content:input}]:input,imgs=[];for(var b of (opts.images||[]))imgs.push({mt:b.type||'image/jpeg',d:await b64(b)});
var text='',r,j;
if(c.prov==='anthropic'){var m=msgs.map(function(x,i){return{role:x.role,content:(i===msgs.length-1&&imgs.length)?imgs.map(function(g){return{type:'image',source:{type:'base64',media_type:g.mt,data:g.d}}}).concat([{type:'text',text:String(x.content)}]):String(x.content)}});
try{r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal:opts.signal,headers:{'x-api-key':c.key,'anthropic-version':'2023-06-01','content-type':'application/json','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:c.model||'claude-sonnet-5-5',max_tokens:2000,messages:m})})}catch(e){throw err('Pas de connexion internet. Vérifie ton réseau et réessaie.','offline')}
j=await r.json();if(!r.ok)throw err((j.error&&j.error.message)||('Erreur '+r.status),r.status===429?'rate_limited':'error');text=(j.content||[]).map(function(x){return x.text||''}).join('')}
else{var contents=msgs.map(function(x,i){return{role:x.role==='assistant'?'model':'user',parts:(i===msgs.length-1?imgs.map(function(g){return{inline_data:{mime_type:g.mt,data:g.d}}}):[]).concat([{text:String(x.content)}])}});
text=await gem(c,contents,opts)}
if(opts.onText)try{opts.onText({text:text,delta:text})}catch(e){}
return{text:text,truncated:false}}
function parse(t){t=String(t).replace(/```(?:json)?/g,'');var a=t.search(/[\[{]/),z=Math.max(t.lastIndexOf('}'),t.lastIndexOf(']'));return JSON.parse(t.slice(a,z+1))}
var sample=function(i,o){return call(i,o)};sample.json=async function(i,o){return parse((await call(i,o)).text)};sample.limits=async function(){return{images:true}};
window.PersoIA={etat:function(){var c=cfg(),q=qget();return{cle:!!(c&&c.key),prov:c&&c.prov||'gemini',enLigne:navigator.onLine!==false,pause:q.pause>Date.now()?q.pause:0,appels:q.n,reussis:q.ok,limites:q.lim}}};
window.claude={use:async function(n){var c=cfg();return n==='sample'&&c&&c.key?sample:null}};})();
;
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
;
(function(){
'use strict';
if(window.PersoOral)return;
function dispo(){return!!(window.SpeechRecognition||window.webkitSpeechRecognition)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function norm(t,lang){var s=String(t||'').toLowerCase();if(/^ar/.test(lang))s=s.replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g,'').replace(/[آأإٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');s=s.replace(/[.,!?;:«»"“”()\[\]،؟؛…—–-]/g,' ').replace(/['’]/g,"'");return s.split(/\s+/).filter(Boolean)}
function lcs(a,b){var n=a.length,m=b.length,d=[];for(var i=0;i<=n;i++){d.push(new Array(m+1).fill(0))}for(i=n-1;i>=0;i--)for(var j=m-1;j>=0;j--)d[i][j]=a[i]===b[j]?d[i+1][j+1]+1:Math.max(d[i+1][j],d[i][j+1]);var ok=new Array(n).fill(false);i=0;j=0;while(i<n&&j<m){if(a[i]===b[j]){ok[i]=true;i++;j++}else if(d[i+1][j]>=d[i][j+1])i++;else j++}return ok}
function comparer(cible,dits,lang){var c=norm(cible,lang),best=null;(dits||[]).forEach(function(d){var ok=lcs(c,norm(d,lang)),sc=c.length?ok.filter(Boolean).length/c.length:0;if(!best||sc>best.score)best={score:sc,ok:ok,dit:d}});if(!best)best={score:0,ok:c.map(function(){return false}),dit:''};var orig=String(cible).split(/\s+/).filter(Boolean);best.mots=orig.map(function(w,i){return{w:w,ok:!!best.ok[i]}});return best}
function ecouter(lang){return new Promise(function(ok,ko){var R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){ko({code:'unsupported'});return}var r;try{r=new R()}catch(e){ko({code:'unsupported'});return}r.lang=lang;r.interimResults=false;r.maxAlternatives=5;r.continuous=false;var fini=false,alts=[];r.onresult=function(e){var x=e.results[e.results.length-1];for(var i=0;i<x.length;i++)alts.push(x[i].transcript)};r.onerror=function(e){if(fini)return;fini=true;ko({code:e&&e.error||'error'})};r.onend=function(){if(fini)return;fini=true;alts.length?ok(alts):ko({code:'no-speech'})};try{r.start()}catch(e){fini=true;ko({code:'start'})}setTimeout(function(){if(!fini)try{r.stop()}catch(e){}},12000)})}
var MSG={unsupported:'La reconnaissance vocale n\'est pas disponible dans ce navigateur. Sur iPhone : Réglages, puis Général, puis Clavier, puis « Activer la dictée ».','not-allowed':'Micro refusé. Autorise le micro pour ce site dans les réglages du navigateur.','no-speech':'Je n\'ai rien entendu. Appuie, puis parle tout de suite.','network':'La reconnaissance vocale demande une connexion internet.'};
function verifier(cible,lang,el){if(!el)return Promise.resolve(null);el.innerHTML='<p class="note" style="margin:8px 0 0">🎙️ Parle maintenant…</p>';return ecouter(lang).then(function(alts){var r=comparer(cible,alts,lang),pc=Math.round(r.score*100),ar=/^ar/.test(lang);el.innerHTML='<div style="margin-top:8px;padding:10px 12px;border-radius:12px;background:var(--line,rgba(0,0,0,.06))"><div'+(ar?' dir="rtl" lang="ar" style="font-size:24px;line-height:1.6"':' style="font-size:17px;line-height:1.5"')+'>'+r.mots.map(function(m){return'<span style="color:'+(m.ok?'#1f8a4c':'#c0392b')+';'+(m.ok?'':'text-decoration:underline')+'">'+esc(m.w)+'</span>'}).join(' ')+'</div><p class="note" style="margin:6px 0 0"><b>'+pc+' %</b> des mots reconnus'+(pc>=85?' : très bien.':pc>=60?' : presque, réécoute les mots en rouge.':' : réécoute le modèle puis réessaie.')+'</p><p class="note" style="margin:4px 0 0">Entendu : « '+esc(r.dit)+' »</p><p class="note" style="margin:4px 0 0;font-size:12px">La reconnaissance vocale peut se tromper, surtout en arabe : c\'est une aide, pas une note.</p></div>';return r},function(e){el.innerHTML='<p class="note" style="margin:8px 0 0;color:#c0392b">'+esc(MSG[e&&e.code]||'Reconnaissance interrompue. Réessaie.')+'</p>';return null})}
window.PersoOral={dispo:dispo,ecouter:ecouter,comparer:comparer,verifier:verifier,norm:norm};
})();
;
(function(){var cv=null,g=null,P=[],raf=0,C=['#12906f','#4cc3b4','#e0a21f','#3b78e0','#d4688c'];
function rm(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}}
function burst(n,x,y,ang,spr,vel){for(var i=0;i<n;i++){var a=(ang+(Math.random()-.5)*spr)*Math.PI/180,v=vel*(.55+Math.random()*.6);P.push({x:x,y:y,vx:Math.cos(a)*v,vy:-Math.sin(a)*v,s:5+Math.random()*5,r:Math.random()*6.28,vr:(Math.random()-.5)*.35,c:C[i%C.length],l:0})}}
function tick(){var W=innerWidth,H=innerHeight;g.clearRect(0,0,W,H);P=P.filter(function(p){return p.l<160&&p.y<H+30});P.forEach(function(p){p.l++;p.vx*=.985;p.vy=p.vy*.985+.32;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;g.save();g.globalAlpha=p.l>120?Math.max(0,(160-p.l)/40):1;g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);g.restore()});if(P.length)raf=requestAnimationFrame(tick);else{cv.remove();cv=null;g=null;raf=0}}
function start(){if(!cv){var d=window.devicePixelRatio||1;cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000';cv.width=innerWidth*d;cv.height=innerHeight*d;document.body.appendChild(cv);g=cv.getContext('2d');g.scale(d,d)}if(!raf)raf=requestAnimationFrame(tick)}
window.persoFx={confetti:function(o){if(rm()||!document.body)return;try{var big=o&&o.big,W=innerWidth,H=innerHeight;burst(big?150:80,W/2,H*.7,90,big?100:70,big?17:14);start();if(big)setTimeout(function(){burst(80,0,H*.75,60,60,16);burst(80,W,H*.75,120,60,16);start()},250)}catch(e){}}};})();
