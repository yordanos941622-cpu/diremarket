/* DireGebeya service worker. Build: 1797803381 */
const V='dg-1797803381',IMG='dg-img-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['./']).catch(()=>{})))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V&&k!==IMG)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
async function trim(c,max){const k=await c.keys();if(k.length>max)for(const r of k.slice(0,k.length-max))await c.delete(r)}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(r.mode==='navigate'&&u.origin===location.origin){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(k=>k.put('./',c));return x}).catch(()=>caches.match('./')));return}
 if(r.destination==='image'&&/\/storage\/v1\/object\/public\//.test(u.pathname)){e.respondWith(caches.open(IMG).then(async c=>{const hit=await c.match(r);if(hit)return hit;const x=await fetch(r);if(x.ok||x.type==='opaque'){c.put(r,x.clone());trim(c,300)}return x}));return}
 if(u.origin===location.origin&&/\.(js|css|png|webmanifest)$/.test(u.pathname)){e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r),net=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>hit);return hit||net}))}});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={title:'DireGebeya',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'DireGebeya',{body:d.body||'',tag:d.tag,data:{url:self.registration.scope+(/message/i.test(d.title||'')?'#messages':'')}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||self.registration.scope;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{const w=l.find(c=>c.url.startsWith(self.registration.scope));if(w){await w.focus();return w.navigate?w.navigate(url):null}return self.clients.openWindow(url)}))});
