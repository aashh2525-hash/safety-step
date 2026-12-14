# الاستخدام: python3 release.py 2.1.0 [--mandatory] --ar "ملاحظات" --en "notes"
import argparse,json,re,datetime,pathlib
a=argparse.ArgumentParser();a.add_argument('version');a.add_argument('--mandatory',action='store_true');a.add_argument('--ar',default='');a.add_argument('--en',default='');a=a.parse_args()
num=lambda v:tuple(map(int,v.split('.')))
app=pathlib.Path(__file__).parent/'app';p=json.loads((app/'version.json').read_text(encoding='utf-8'))
if not re.fullmatch(r'\d+\.\d+\.\d+',a.version) or num(a.version)<=num(p['latest']): raise SystemExit('version must be higher than '+p['latest'])
for f,pat in (('update.js',r"(APP_VERSION=')[\d.]+"),('sw.js',r"(const V=')[\d.]+")):
    s=(app/f).read_text(encoding='utf-8');(app/f).write_text(re.sub(pat,r'\g<1>'+a.version,s,count=1),encoding='utf-8')
p.update(latest=a.version,released=str(datetime.date.today()),notes={'ar':a.ar,'en':a.en},mandatory=p['mandatory'] or a.mandatory)
if a.mandatory: p.update(minimum=a.version,mandatory=True)
(app/'version.json').write_text(json.dumps(p,ensure_ascii=False,indent=2),encoding='utf-8')
