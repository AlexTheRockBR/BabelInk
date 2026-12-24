const version='0.9.79',cache='babelink-'+version;
const logo='./BabelInk-Narrative-Engine.png';
const home=new URL('./',self.location.href);
const index=new URL('index.html',home);
const shell=new URL('index.html?v='+version,home);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cache);
 const page=await fetch(shell.href,{cache:'no-store'});
 if(!page.ok||!(await page.clone().text()).includes('src="app.js?v='+version+'"'))throw Error('Publicação incompleta');
 await c.addAll(['./app.js?v='+version,'./review-worker.js?v='+version,'./recuperacao.html','./manifest.webmanifest','./icon.png'].map(path=>new Request(new URL(path,home),{cache:'reload'})));
 await c.put(index.href,page);
 await c.add(logo).catch(()=>{});
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>/^babelink-\d+\.\d+\.\d+$/.test(k)&&k!==cache).map(k=>caches.delete(k)));
})()));
async function openHome(request,url){
 const local=await caches.open(cache).then(c=>c.match(index.href)).catch(()=>null);
 // An explicit version can be newer than the currently active worker.
 if(local&&(!url.search||url.search===shell.search))return local;
 try{
  const response=await fetch(url.search?request:shell.href,{cache:'no-store'});
  return response.ok||!local?response:local;
 }catch(error){if(local)return local;throw error;}
}
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==self.location.origin)return;
 if(e.request.mode==='navigate'&&(url.pathname===home.pathname||url.pathname===index.pathname)){
  e.respondWith(openHome(e.request,url));return;
 }
 if(url.href===new URL(logo,self.location.href).href){
  e.respondWith(caches.open(cache).then(c=>c.match(e.request)).catch(()=>null).then(hit=>hit||fetch(e.request)));return;
 }
 e.respondWith(fetch(e.request).catch(async()=>{const c=await caches.open(cache);return (await c.match(e.request))||Response.error();}));
});
