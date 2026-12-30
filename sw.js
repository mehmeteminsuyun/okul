/* Okul Asistanı: açılış sayfasını internetsiz de açar. .dat dosyalarını sayfa kendisi saklar. */
const D='okul-kabuk',L=['./','manifest.webmanifest','simge-192.png','simge-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(D).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||/\.dat$|surum\.json$/.test(u.pathname))return;
  const ad=q.mode==='navigate'?'./':q;
  e.respondWith((async()=>{const c=await caches.open(D),es=await c.match(ad),ag=fetch(q,q.mode==='navigate'?{cache:'no-cache'}:{}).then(r=>{if(r.ok)c.put(ad,r.clone());return r});
    if(!es)return ag;e.waitUntil(ag.catch(()=>{}));return Promise.race([ag.then(r=>r.ok?r:es),new Promise(r=>setTimeout(()=>r(es),3000))]).catch(()=>es)})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():self.clients.openWindow('./#top')))});
