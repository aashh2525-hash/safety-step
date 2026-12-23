// نظام التحديث الإجباري. رقم الإصدار يتغير بواسطة release.py
const APP_VERSION='3.10.0';
(()=>{
  // الصفحة الرئيسية قد تُرسم قبل تحميل هذا الملف: نكمل رقم الإصدار في الشريط
  const vn=document.getElementById('verno');if(vn&&!/\d/.test(vn.textContent))vn.textContent+=APP_VERSION;
  const tag=document.createElement('small');
  tag.textContent='v'+APP_VERSION;tag.id='appver';tag.style.cssText='display:block;text-align:center;opacity:.8;padding:12px 12px 84px';
  document.body.append(tag);
  if(!/^https?:$/.test(location.protocol))return;
  const TXT={
    ar:{title:'يوجد تحديث جديد',body:'صدرت نسخة جديدة من التطبيق. حدّث للمتابعة. بياناتك وتسجيلك ولغتك وشهاداتك محفوظة.',cur:'نسختك الحالية: ',nxt:'النسخة الجديدة: ',go:'حدّث الآن',busy:'جاري تحميل النسخة الجديدة…',fail:'تعذر التحديث. تأكد من الإنترنت وحاول مرة أخرى.',opt:'تحديث جديد متاح'},
    en:{title:'A new update is available',body:'A new version of the app is available. Update to continue. Your data, registration, language and certificates are kept.',cur:'Your version: ',nxt:'New version: ',go:'Update now',busy:'Downloading the new version…',fail:'Update failed. Check your connection and try again.',opt:'A new update is available'}};
  const L=()=>TXT[document.documentElement.lang==='en'?'en':'ar'];
  const num=v=>/^\d+\.\d+\.\d+$/.test(v);
  const cmp=(a,b)=>{const x=a.split('.'),y=b.split('.');for(let i=0;i<3;i++)if(x[i]-y[i])return x[i]-y[i];return 0};
  const valid=p=>p&&num(p.latest)&&num(p.minimum)&&cmp(p.minimum,p.latest)<=0;
  const sw='serviceWorker'in navigator?navigator.serviceWorker:null;
  const register=()=>sw.register('sw.js',{updateViaCache:'none'});
  async function apply(button,msg){
    button.disabled=true;msg.textContent=L().busy;
    try{
      if(!sw){location.reload();return}
      const reg=await register();
      await reg.update();
      const next=reg.installing||reg.waiting;
      if(!next){location.reload();return}
      // لا نعيد التحميل إلا بعد اكتمال تنزيل كل ملفات النسخة الجديدة
      await new Promise((ok,no)=>{
        const see=()=>{if(next.state==='redundant')no();else if(next.state!=='installing')ok()};
        next.addEventListener('statechange',see);see();
      });
      if(next.state==='activated'){location.reload();return}
      sw.addEventListener('controllerchange',()=>location.reload(),{once:true});
      next.postMessage('SKIP');
    }catch(e){button.disabled=false;msg.textContent=L().fail}
  }
  function show(policy,forced){
    const id=forced?'update':'update-opt';
    if(document.getElementById(id))return;
    const lang=document.documentElement.lang==='en'?'en':'ar';
    const box=document.createElement('div'),msg=document.createElement('p'),button=document.createElement('button');
    box.id=id;button.textContent=L().go;button.onclick=()=>apply(button,msg);
    if(forced){
      const title=document.createElement('h1'),body=document.createElement('p'),notes=document.createElement('p');
      const vers=document.createElement('p');vers.id='updver';vers.style.fontWeight='700';vers.dir='ltr';vers.textContent=L().cur+APP_VERSION+'  →  '+L().nxt+policy.latest;
      title.textContent=L().title;body.textContent=L().body;notes.textContent=policy.notes?.[lang]||'';
      box.setAttribute('role','alertdialog');
      box.style.cssText='position:fixed;inset:0;z-index:99;background:#FAF7F8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:24px;text-align:center';
      box.append(title,body,vers,notes,button,msg);
      document.getElementById('intro')?.remove();
      for(const e of document.body.children)e.inert=true;
    }else{
      msg.textContent=L().opt;
      box.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:90;background:#fff;border-top:3px solid #96284D;display:flex;gap:12px;align-items:center;justify-content:center;padding:8px';
      box.append(msg,button);
    }
    document.body.append(box);
    if(forced)button.focus();
  }
  async function check(){
    let policy=null;
    try{
      const r=await fetch('version.json',{cache:'no-store'});
      const p=r.ok&&await r.json();
      if(valid(p)){policy=p;try{localStorage.setItem('policy',JSON.stringify(p))}catch(e){}}
    }catch(e){}
    if(!policy)try{policy=JSON.parse(localStorage.getItem('policy'))}catch(e){}
    if(!valid(policy))return;
    if(policy.mandatory&&cmp(APP_VERSION,policy.minimum)<0)show(policy,true);
    else if(cmp(APP_VERSION,policy.latest)<0)show(policy,false);
  }
  if(sw)register().catch(()=>{});
  check();
  setInterval(check,5*60*1000);
  addEventListener('online',check);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
})();
