const V='perso-31';
const CORE=['./','index.html','medine.html','english.html','reprise.html','pro.html','savoir.html','assistant.html','entretien.html','priere.html','enfant.html','cap.html','famille.html','deutsch.html','foi.html','carriere.html','sante.html','projets.html','ecoute.html','quiz.html','arene.html','finance.html','panne.html','histoires.html','conversation.html','chantier.html','offre.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(CORE.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^perso-/.test(x)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin||!u.pathname.startsWith(self.registration.scope.replace(self.location.origin,'')))return;if(/\/sw\.js$/.test(u.pathname))return;
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&res.ok&&res.type==='basic')c.put(r,res.clone()).catch(()=>{});return res});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}
  return net.catch(()=>c.match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true}).then(h=>h||Response.error()))
 })));
});
