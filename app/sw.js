const V='3.11.0';
const C='safety-step-'+V;
const F=['./','index.html','data.js','tips.js','refs.js','hub.js','units.js','env2.js','std.js','chem.js','hub.css','refs2.js','sds.js','certdraw.js','update.js','about.html','privacy.html','cert.jpg','intro.mp4','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png','manifest.webmanifest','social/youtube.svg','social/facebook.svg','social/instagram.svg','social/tiktok.svg','social/linkedin.svg'];
// التثبيت ينجح فقط لو نزلت كل الملفات من الشبكة وكانت من نفس الإصدار
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(C);
  await Promise.all(F.map(async u=>{
    const r=await fetch(u,{cache:'reload'});
    if(!r.ok)throw new Error(u);
    if(u==='update.js'&&!(await r.clone().text()).includes(`APP_VERSION='${V}'`))throw new Error('version mismatch');
    await c.put(u,r);
  }));
})()));
self.addEventListener('message',e=>{if(e.data==='SKIP')self.skipWaiting()});
// يحذف ملفات الإصدارات القديمة فقط، ولا يلمس بيانات المستخدم
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('safety-step-')&&k!==C)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json')||u.pathname.includes('/videos/')||u.pathname.startsWith('/api/')||/(admin|verify)(\.html)?$/.test(u.pathname))return;
  e.respondWith(caches.open(C).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)));
});
