const PREFIX='clinic-pages-original-'+self.registration.scope;
const CACHE=PREFIX+'-v7-unified';
const local=path=>new URL(path,self.registration.scope).href;
const SHELL=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png','./icons/favicon-32.png'].map(local);
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(url.pathname.startsWith('/local/'))return;if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;if(event.request.mode==='navigate'){event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(local('./'),copy)));}return response;}).catch(()=>caches.match(local('./'))));return;}if(SHELL.includes(url.href))event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)));});
self.addEventListener('notificationclick',event=>{event.notification.close();const view=event.notification.data?.view==='personal'?'personal':'today';event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(open=>{const page=open.find(client=>client.url.startsWith(self.registration.scope));if(page){page.postMessage({view});return page.focus();}return self.clients.openWindow(local('./?view='+view));}));});




