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
