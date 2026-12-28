// Net nélküli működés: friss oldalt kér, de ha 3 másodpercen belül nem jön meg, a mentett változatot adja.
const C='tuzijatek-kosar';
const friss=async()=>{const r=await fetch('./',{cache:'no-cache'});if(!r.ok)throw 0;await (await caches.open(C)).put('./',r.clone());return r};
self.addEventListener('install',e=>e.waitUntil(friss().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!='navigate')return;
 const net=friss();e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const m=await caches.match('./');if(!m)return net;
  return Promise.race([net.catch(()=>m),new Promise(r=>setTimeout(()=>r(m),3000))])})())});
