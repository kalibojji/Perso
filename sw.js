const V='perso-44';
const CORE=['./','index.html','medine.html','english.html','reprise.html','pro.html','savoir.html','assistant.html','entretien.html','priere.html','enfant.html','cap.html','famille.html','deutsch.html','foi.html','carriere.html','sante.html','projets.html','ecoute.html','quiz.html','arene.html','finance.html','panne.html','histoires.html','conversation.html','chantier.html','offre.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png','core/sauvegarde.js','core/garde.js','core/base.js','core/ia.js','core/fx.js','core/revision.js','core/revision-ui.js','core/accueil.js','core/tableau.js','core/oral.js','core/data/medine-tomes.json','core/polices/figtree.woff','core/polices/scheherazadenew.woff','core/polices/scheherazadenew-2.woff'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(CORE.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^perso-/.test(x)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin||!u.pathname.startsWith(self.registration.scope.replace(self.location.origin,'')))return;if(/\/sw\.js$/.test(u.pathname))return;
 if(/\/audio\//.test(u.pathname)||/\/p-[a-z]{2}-\d+-[0-9a-f]{8}\.bin$/.test(u.pathname)||/\/index\.json$/.test(u.pathname)){const AC='audio-perso';if(/index\.json$/.test(u.pathname)){e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();caches.open(AC).then(x=>x.put(u.pathname,c)).catch(()=>{})}return res}).catch(()=>caches.open(AC).then(x=>x.match(u.pathname)).then(h=>h||Response.error())));return}
  e.respondWith(caches.open(AC).then(x=>x.match(u.pathname).then(h=>h||fetch(r).then(res=>{if(res.ok&&res.status===200)x.put(u.pathname,res.clone()).catch(()=>{});return res}))));return}
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&res.ok&&res.type==='basic')c.put(r,res.clone()).catch(()=>{});return res});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}
  return net.catch(()=>c.match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true}).then(h=>h||Response.error()))
 })));
});
