/* App shell + audio bundles you've used are cached so the app opens offline. */
const C='topik-v13',SHELL=['./','index.html','app.js','l3/l3.js','shell.js','shell.css','theme.css','ui.css','motion.css','motion.js','luxe.css','luxe.js','luxe2.css','luxe2.js','cloud.js','fx.js','icons.js','ui.js','ramp.js','rampdata.js','wordidx.js','pron.js','engage.js','rare.js','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL).catch(()=>{})));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const isAud=/\/aud_[^/]+\.js$/.test(u.pathname);
  e.respondWith(isAud?caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl))}return res}))
   :fetch(e.request).then(res=>{if(res.ok){const cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl))}return res}).catch(()=>caches.match(e.request)))});
