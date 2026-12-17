const V='perso-49';
const CORE=['./','index.html','medine.html','english.html','reprise.html','pro.html','savoir.html','assistant.html','entretien.html','priere.html','enfant.html','cap.html','famille.html','deutsch.html','foi.html','carriere.html','sante.html','projets.html','ecoute.html','lecteur.html','quiz.html','arene.html','finance.html','panne.html','histoires.html','conversation.html','chantier.html','offre.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png','perso.js','medine-tomes.json','recherche.json','figtree.woff','scheherazadenew.woff','scheherazadenew-2.woff'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(CORE.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^perso-/.test(x)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin||!u.pathname.startsWith(self.registration.scope.replace(self.location.origin,'')))return;if(/\/sw\.js$/.test(u.pathname))return;
 if(/\/audio\//.test(u.pathname)||/\/p-[a-z]{2}-\d+-[0-9a-f]{8}\.bin$/.test(u.pathname)||/\/index\.json$/.test(u.pathname)){const AC='audio-perso';if(/index\.json$/.test(u.pathname)){e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();caches.open(AC).then(x=>x.put(u.pathname,c)).catch(()=>{})}return res}).catch(()=>caches.open(AC).then(x=>x.match(u.pathname)).then(h=>h||Response.error())));return}
  const rg=r.headers.get('range');if(rg){e.respondWith(caches.open(AC).then(x=>x.match(u.pathname)).then(h=>{const m=/bytes=(\d+)-(\d*)/.exec(rg);if(!h||!m)return fetch(r);return h.blob().then(b=>{const a=+m[1],z=m[2]?Math.min(+m[2],b.size-1):b.size-1;if(a>z||a>=b.size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.size}});return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Range':'bytes '+a+'-'+z+'/'+b.size,'Content-Length':String(z-a+1),'Content-Type':'application/octet-stream'}})})}).catch(()=>fetch(r)));return}
  e.respondWith(caches.open(AC).then(x=>x.match(u.pathname).then(h=>h||fetch(r).then(res=>{if(res.ok&&res.status===200)x.put(u.pathname,res.clone()).catch(()=>{});return res}))));return}
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{
  if(hit)return hit;
  const net=fetch(r).then(res=>{if(res&&res.ok&&res.type==='basic')c.put(r,res.clone()).catch(()=>{});return res});
  return net.catch(()=>c.match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true}).then(h=>h||Response.error()))
 })));
});
