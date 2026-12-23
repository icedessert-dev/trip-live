/* keeps the last good copy of this page on the phone, for when there is no signal */
const C='next-stop '+self.registration.scope;
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(C).then(c=>c.addAll(['./','app.json'])).catch(()=>{})); });
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{ const r=e.request, u=new URL(r.url); if(r.method!=='GET') return; const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname), own=u.origin===location.origin&&u.href.startsWith(self.registration.scope); if(!font&&!own) return;
 const key=own&&(r.mode==='navigate'||u.pathname.endsWith('/index.html'))?new Request('./'):r;
 e.respondWith((async()=>{ const c=await caches.open(C); if(font){ const h=await c.match(r); if(h) return h; const n=await fetch(r); if(n.ok) c.put(r,n.clone()); return n; }
  const net=fetch(r).then(n=>{ if(n.ok) c.put(key,n.clone()); return n; }); const old=await c.match(key); if(!old) return net; return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),6000))]); })()); });
