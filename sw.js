const V='perso-27';
const CORE=['./','index.html','medine.html','english.html','reprise.html','pro.html','savoir.html','assistant.html','entretien.html','priere.html','enfant.html','cap.html','famille.html','deutsch.html','foi.html','carriere.html','sante.html','projets.html','ecoute.html','quiz.html','arene.html','finance.html','panne.html','histoires.html','conversation.html','chantier.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(CORE.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^perso-/.test(x)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin||!u.pathname.startsWith(self.registration.scope.replace(self.location.origin,'')))return;
 const fromCache=()=>caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?c.match('index.html'):undefined)));
 const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res});
 e.respondWith(new Promise(ok=>{let done=false;const t=setTimeout(()=>fromCache().then(h=>{if(h&&!done){done=true;ok(h)}}),3500);net.then(res=>{if(!done){done=true;clearTimeout(t);ok(res)}}).catch(()=>{clearTimeout(t);fromCache().then(h=>{if(!done){done=true;ok(h||Response.error())}})})}));
});
