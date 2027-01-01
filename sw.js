/* Okul Asistanı: açılış sayfasını internetsiz de açar. .dat dosyalarını sayfa kendisi saklar. */
const D='okul-kabuk',L=['./','manifest.webmanifest','simge-192.png','simge-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(D).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||/\.dat$|surum\.json$/.test(u.pathname))return;
  const ad=q.mode==='navigate'?'./':q;
  e.respondWith((async()=>{const c=await caches.open(D),es=await c.match(ad),ag=fetch(q,q.mode==='navigate'?{cache:'no-cache'}:{}).then(r=>{if(r.ok)c.put(ad,r.clone());return r});
    if(!es)return ag;e.waitUntil(ag.catch(()=>{}));return Promise.race([ag.then(r=>r.ok?r:es),new Promise(r=>setTimeout(()=>r(es),3000))]).catch(()=>es)})())});
self.addEventListener('notificationclick',e=>{const g=/^oa-surum/.test(e.notification.tag||'');e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():self.clients.openWindow(g?'./#veri':'./#top')))});
/* program kapalıyken yeni sürüme bakar; aynı sürümü bir kez haber verir */
async function surumBak(){const c=await caches.open('okul-dat'),r=await c.match('durum.json');if(!r)return;const d=await r.json(),y=await fetch('surum.json?t='+Date.now(),{cache:'no-store'});if(!y.ok)return;const v=await y.json();
  if(!d.surum||v.surum===d.surum||v.surum===d.bil)return;if((await self.clients.matchAll({type:'window'})).some(x=>x.visibilityState==='visible'))return;
  await self.registration.showNotification('🔄 Okul Asistanı '+v.surum+' hazır',{body:(v.ne&&v.ne[0]?v.ne[0]+' ':'')+'Güncellemek için dokunun.',tag:'oa-surum',icon:'simge-192.png',badge:'simge-192.png',vibrate:[200,100,200]});
  await c.put('durum.json',new Response(JSON.stringify(Object.assign(d,{bil:v.surum}))))}
self.addEventListener('periodicsync',e=>{if(e.tag==='oa-surum')e.waitUntil(surumBak())});
