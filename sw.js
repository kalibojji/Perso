const V='perso-hub-1';
const CORE=["./","index.html","manifest.json","icon-192.png","icon-512.png","apple-touch-icon.png","reprise/fonts/figtree-300-900.woff"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(CORE.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf('perso-hub-')===0&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;
 const sub=/\/(medine|english|reprise|pro|savoir)\//.test(u.pathname);
 if(sub&&!/\/(pro|savoir|english)\//.test(u.pathname))return;
 e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.open(V).then(c=>c.match(r).then(h=>h||(r.mode==='navigate'?c.match('index.html'):undefined)))));
});
