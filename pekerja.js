/* Hanya aktif di browser pengelola yang masuk ke developer.html. Perubahan yang belum diterbitkan disimpan sebagai draf,
   lalu berkas ini menyajikan draf itu supaya halamannya terlihat persis seperti nanti. Pengunjung biasa tidak memakainya. */
const NAMA='mjp-draf';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin||u.searchParams.has('asli')||u.pathname.includes('/__dev/'))return;
  e.respondWith((async()=>{
    const r=await(await caches.open(NAMA)).match(u.origin+(u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname));
    if(!r)return fetch(q.mode==='navigate'?q.url:q,{cache:'no-cache',credentials:'same-origin'});
    const m=/^bytes=(\d+)-(\d*)$/.exec(q.headers.get('range')||'');if(!m)return r;   // musik diminta sepotong-sepotong
    const b=await r.blob(),a=+m[1],z=m[2]?Math.min(+m[2],b.size-1):b.size-1;
    return new Response(b.slice(a,z+1),{status:206,headers:{'content-type':r.headers.get('content-type'),'content-range':`bytes ${a}-${z}/${b.size}`,'content-length':z-a+1,'accept-ranges':'bytes'}});
  })());
});
