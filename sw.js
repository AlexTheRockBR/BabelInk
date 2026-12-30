const version='0.10.8',cache='babelink-'+version;
const scripts=new Map([['app.js','sha256-EGGcC4RJvV7qi4WriAcyk1fK2KpB4hjieiFv2ZuDnVI='],['review-worker.js','sha256-i7CeJmk6WszjXqfwKEMNCHwD7w3eODtk0foak/IopTA=']]);
const brand=['brand/NE-022-horizontal-dark.svg', 'brand/NE-022-horizontal-light.svg', 'brand/ShinarInk-Abertura-NE022.mp4', 'brand/ShinarInk-compact-dark.svg', 'brand/ShinarInk-compact-light.svg', 'brand/ShinarInk-master-dark.svg', 'brand/ShinarInk-master-light.svg'];
const home=new URL('./',self.location.href);
const index=new URL('index.html',home);
const shell=new URL('index.html?v='+version,home);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cache);
 const page=await fetch(shell.href,{cache:'no-store'});
 const html=await page.clone().text();
 const marker='src="app.js?v='+version+'" integrity="'+scripts.get('app.js')+'"';
 if(!page.ok||!html.includes(marker))throw Error('Publicação incompleta');
 const verified=await Promise.all([...scripts].map(async([file,integrity])=>{
  const url=new URL(file+'?v='+version,home).href;
  const response=await fetch(url,{cache:'no-store',integrity});
  if(!response.ok)throw Error('Código indisponível');
  return [url,response];
 }));
 await c.addAll(['./recuperacao.html','./manifest.webmanifest','./icon.png'].map(path=>new Request(new URL(path,home),{cache:'reload'})));
 for(const [url,response] of verified)await c.put(url,response);
 await c.put(index.href,page);
 await Promise.all(brand.map(path=>c.add(new Request(new URL(path,home),{cache:'reload'})).catch(()=>{})));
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
 for(const [file,integrity] of scripts){
  if(url.href===new URL(file+'?v='+version,home).href){
   e.respondWith(caches.open(cache).then(c=>c.match(url.href)).catch(()=>null)
    .then(hit=>hit||fetch(url.href,{cache:'no-store',integrity})));
   return;
  }
 }
 if(brand.some(path=>url.href===new URL(path,home).href)&&!e.request.headers.has('Range')){
  e.respondWith(caches.open(cache).then(c=>c.match(e.request)).catch(()=>null).then(hit=>hit||fetch(e.request)));return;
 }
 e.respondWith(fetch(e.request).catch(async()=>{const c=await caches.open(cache);return (await c.match(e.request))||Response.error();}));
});
