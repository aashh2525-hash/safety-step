# اختبار شامل: زيارة، تسجيل، شهادة، لوحة إدارة، تحديث مباشر، Sheets، إلغاء، تحقق، فصل البيانات
import json,subprocess,urllib.request,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['node','test/server.mjs'],stdout=subprocess.PIPE,text=True);assert srv.stdout.readline().strip()=='ready'
B='http://localhost:8790'
def get(path,key=None):
    req=urllib.request.Request(B+path,headers={'x-admin-key':key} if key else {})
    try:
        r=urllib.request.urlopen(req);return r.status,json.loads(r.read() or b'null')
    except urllib.error.HTTPError as e:return e.code,None
try:
  with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    def new():
        c=b.new_context(service_workers='block',viewport={'width':390,'height':844},accept_downloads=True);pg=c.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
        c.route('**/*youtube.com/**',lambda r:r.abort());return c,pg
    ac=b.new_context(viewport={'width':1200,'height':900},accept_downloads=True);admin=ac.new_page();admin.on('pageerror',lambda e:errs.append(str(e)))
    admin.goto(B+'/admin.html');admin.fill('#pw','wrong-password');admin.click('#login button');admin.wait_for_selector('text=wrong password')
    print('wrong password rejected; no key:',get('/api/admin/data')[0])
    admin.fill('#pw','test-password');admin.click('#login button');admin.wait_for_selector('#dash:not([hidden])')
    card=lambda i:admin.locator('#cards b').nth(i).inner_text()
    print('empty:',[card(i) for i in range(8)])
    c1,a=new();a.goto(B);a.click('#intro button:has-text("ابدأ")');a.wait_for_timeout(800)
    c2,v=new();v.goto(B);v.wait_for_timeout(800)   # زائر لا يسجل
    a.fill('#n','Ali Hassan');a.fill('#p','0501234567');a.fill('#m','ali@example.com');a.click('text=دخول');print('without consent:',a.locator('.err').inner_text())
    a.check('#ok');a.click('text=دخول');a.wait_for_selector('.grid2');a.click('#bnav button:nth-child(2)');a.wait_for_selector('text=الكورسات')
    a.reload();a.wait_for_timeout(500)   # نفس الزيارة لا تتكرر
    a.evaluate("s=>{const x=JSON.parse(localStorage.session);x.seen-=31*60*1000;localStorage.session=JSON.stringify(x)}",0);a.reload();a.wait_for_timeout(800);a.click('#bnav button:nth-child(2)')  # عودة بعد 31 دقيقة
    a.click('text=السلامة الكهربائية');a.click('text=ابدأ الأسئلة')
    for i in range(10):
        q=a.locator('.card h1').inner_text()
        ans=a.evaluate("q=>{for(const c of COURSES)for(const x of c.qa)if(x[0]===q)return x[1][x[2]]}",q)
        a.locator('.card button',has_text=ans).first.click()
    a.wait_for_selector('button:has-text("تحميل الشهادة"):not([disabled])')
    cert=a.evaluate("JSON.parse(localStorage.certs).elec");serial=cert['serial'];print('issued',serial,cert['status'])
    with a.expect_download() as d:a.click('text=تحميل الشهادة')
    print('download',d.value.suggested_filename)
    a.click('text=رجوع');a.click('text=السلامة الكهربائية');a.click('button:has-text("الشهادة")');a.wait_for_timeout(500)
    admin.wait_for_selector(f'#certs >> text={serial}',timeout=20000)   # بدون إعادة تحميل
    print('live cards [people,visits,today,7d,month,registered,notRegistered,returning]:',[card(i) for i in range(8)])
    print('cert row:',admin.locator('#certs tr').nth(1).inner_text().replace('\t',' | '))
    admin.screenshot(path='/tmp/admin.png',full_page=True)
    for q,n in ((serial,1),('0501234567',1),('ali hassan',1),('Electrical',1),('nobody',0)):
        admin.fill('#q',q);assert admin.locator('#certs button').count()==n,q
    admin.fill('#q','');admin.fill('#to','2000-01-01');assert admin.locator('#certs button').count()==0;admin.fill('#to','');print('search and date filter ok')
    if admin.evaluate('!!window.XLSX'):
        with admin.expect_download() as d:admin.click('#xc')
        print('excel',d.value.suggested_filename)
    else: print('excel library not reachable from this workspace')
    tabs=get('/__tabs')[1];print('sheets:',{k:len(x)-1 for k,x in tabs.items()});print(' cert sheet row:',tabs['Certificates'][1][1:8])
    admin.click('#sync');admin.wait_for_selector('text=تمت مزامنة');print('after full resync (no duplicates):',{k:len(x)-1 for k,x in get('/__tabs')[1].items()})
    vp=c1.new_page();vp.goto(f'{B}/verify.html?serial={serial}&view=certificate');vp.wait_for_selector('canvas');print('verify:',vp.locator('#out p').first.inner_text())
    admin.on('dialog',lambda x:x.accept());admin.click('#certs button:has-text("إلغاء")');admin.wait_for_selector('#certs >> text=Revoked')
    vp.reload();vp.wait_for_selector('#out p');print('after revoke:',vp.locator('#out p').first.inner_text(),'| sheet status:',get('/__tabs')[1]['Certificates'][1][7])
    a.reload();a.click('text=السلامة الكهربائية');a.click('button:has-text("الشهادة")');a.wait_for_selector('text=هذه الشهادة ملغاة');print('app shows revoked; download disabled:',a.locator('text=تحميل الشهادة').is_disabled())
    print('public verify hides phone:','phone' not in get('/api/verify?serial='+serial)[1])
    get('/__context?v=deploy-preview') if False else urllib.request.urlopen(B+'/__context?v=deploy-preview')
    s=get('/api/admin/data','test-password')[1];print('preview data separate:',s['env'],s['stats']['totalVisits'],len(s['certificates']))
    print('page errors:',errs)
finally:
    srv.terminate()
