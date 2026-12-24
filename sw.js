const cache='babelink-0.9.78';
const logo='./BabelInk-Narrative-Engine.png';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cache);
 await c.addAll(['./','./index.html','./app.js?v=0.9.78','./review-worker.js?v=0.9.78','./recuperacao.html','./manifest.webmanifest','./icon.png']);
 await c.add(logo).catch(()=>{});
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('babelink-')&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==self.location.origin)return;
 if(url.href===new URL(logo,self.location.href).href){
  e.respondWith((async()=>{
   const hit=await caches.open(cache).then(c=>c.match(e.request)).catch(()=>null);
   return hit||fetch(e.request);
  })());
  return;
 }
 e.respondWith(fetch(e.request).catch(async()=>{const c=await caches.open(cache);return (await c.match(e.request))||(e.request.mode==='navigate'?await c.match('./index.html'):undefined)||Response.error();}));
});
