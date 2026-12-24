/* محول الوحدات (SAFETY STEP): يعمل محلياً دون إنترنت ودون أي واجهة خارجية.
   كل معامل هنا من تعريف دقيق للوحدة (SI أو الإمبراطوري/الأمريكي المعتمد). لا معاملات مخترعة.
   الاستعمال: H.units بعد تحميل hub.js. */
const UC=[
{id:'length',ar:'الطول',en:'Length',u:[
 ['mm','mm','مليمتر','Millimetre',1e-3,'millimeter millimetre ملم'],
 ['cm','cm','سنتيمتر','Centimetre',1e-2,'centimeter centimetre سم'],
 ['m','m','متر','Metre',1,'meter metre م'],
 ['km','km','كيلومتر','Kilometre',1e3,'kilometer كم'],
 ['in','in','بوصة','Inch',0.0254,'inch inches انش إنش بوصه بوصات'],
 ['ft','ft','قدم','Foot',0.3048,'feet foot قدم اقدام أقدام'],
 ['yd','yd','ياردة','Yard',0.9144,'yard yards ياردة ياردات'],
 ['mi','mi','ميل','Mile',1609.344,'mile miles ميل أميال'],
 ['nmi','nmi','ميل بحري','Nautical mile',1852,'nautical mile ميل بحري']]},
{id:'mass',ar:'الكتلة / الوزن',en:'Mass / weight',u:[
 ['g','g','جرام','Gram',1e-3,'gram جم غرام'],
 ['kg','kg','كيلوجرام','Kilogram',1,'kilogram kilo كجم كيلو كيلوغرام'],
 ['t','t','طن (متري)','Tonne (metric)',1e3,'tonne metric ton طن'],
 ['oz','oz','أوقية','Ounce',0.028349523125,'ounce ounces اوقية أوقية'],
 ['lb','lb','رطل (باوند)','Pound',0.45359237,'pound pounds lbs باوند رطل ارطال أرطال'],
 ['ston','short ton','طن قصير (2000 رطل)','Short ton (2000 lb)',907.18474,'short ton us ton طن قصير طن امريكي'],
 ['lton','long ton','طن طويل (2240 رطل)','Long ton (2240 lb)',1016.0469088,'long ton uk ton طن طويل طن بريطاني']]},
{id:'area',ar:'المساحة',en:'Area',u:[
 ['cm2','cm²','سنتيمتر مربع','Square centimetre',1e-4,'square centimeter سم2 سم مربع'],
 ['m2','m²','متر مربع','Square metre',1,'square meter م2 متر مربع'],
 ['ha','ha','هكتار','Hectare',1e4,'hectare هكتار'],
 ['km2','km²','كيلومتر مربع','Square kilometre',1e6,'square kilometer كم2 كيلومتر مربع'],
 ['in2','in²','بوصة مربعة','Square inch',6.4516e-4,'square inch بوصة مربعة'],
 ['ft2','ft²','قدم مربع','Square foot',0.09290304,'square foot square feet قدم مربع'],
 ['yd2','yd²','ياردة مربعة','Square yard',0.83612736,'square yard ياردة مربعة'],
 ['acre','acre','فدان إنجليزي (أكر)','Acre',4046.8564224,'acre اكر أكر فدان انجليزي'],
 ['fed','feddan','فدان مصري','Egyptian feddan',4200.833,'feddan fadan فدان مصري']]},
{id:'volume',ar:'الحجم',en:'Volume',u:[
 ['ml','mL','مليلتر','Millilitre',1e-3,'milliliter millilitre مل'],
 ['l','L','لتر','Litre',1,'liter litre لتر'],
 ['m3','m³','متر مكعب','Cubic metre',1e3,'cubic meter م3 متر مكعب'],
 ['in3','in³','بوصة مكعبة','Cubic inch',0.016387064,'cubic inch بوصة مكعبة'],
 ['ft3','ft³','قدم مكعب','Cubic foot',28.316846592,'cubic foot cubic feet قدم مكعب'],
 ['usgal','US gal','جالون أمريكي','US gallon',3.785411784,'gallon us gallon جالون امريكي'],
 ['impgal','imp gal','جالون إمبراطوري (بريطاني)','Imperial gallon',4.54609,'imperial gallon uk gallon جالون بريطاني جالون امبراطوري'],
 ['usfloz','US fl oz','أونصة سائلة أمريكية','US fluid ounce',0.0295735295625,'fluid ounce fl oz اونصة سائلة'],
 ['bbl','bbl','برميل نفط','Oil barrel',158.987294928,'barrel bbl oil barrel برميل نفط برميل']]},
{id:'pressure',ar:'الضغط',en:'Pressure',u:[
 ['pa','Pa','باسكال','Pascal',1,'pascal باسكال'],
 ['kpa','kPa','كيلوباسكال','Kilopascal',1e3,'kilopascal كيلو باسكال'],
 ['mpa','MPa','ميجاباسكال','Megapascal',1e6,'megapascal ميغاباسكال ميجا باسكال'],
 ['bar','bar','بار','Bar',1e5,'bar بار'],
 ['mbar','mbar','ميلي بار','Millibar',100,'millibar ميلي بار'],
 ['psi','psi','رطل/بوصة² (psi)','Pound-force per square inch',6894.757293168,'psi pound per square inch باوند بوصة مربعة'],
 ['atm','atm','ضغط جوي','Atmosphere',101325,'atmosphere atm ضغط جوي'],
 ['mmhg','mmHg / Torr','مليمتر زئبق (تور)','mmHg / Torr',133.322387415,'mmhg torr millimeter mercury زئبق تور'],
 ['inhg','inHg','بوصة زئبق','Inch of mercury',3386.389,'inhg inch mercury بوصة زئبق'],
 ['kgcm2','kg/cm²','كجم/سم²','Kilogram-force per cm²',98066.5,'kgf/cm2 kg per cm2 كيلوجرام على سنتيمتر مربع']]},
{id:'temperature',ar:'درجة الحرارة',en:'Temperature',neg:true,u:[
 ['c','°C','مئوية','Celsius',{to:x=>x,from:x=>x},'celsius centigrade مئوية سيلزيوس'],
 ['f','°F','فهرنهايت','Fahrenheit',{to:x=>(x-32)*5/9,from:x=>x*9/5+32},'fahrenheit فهرنهايت فهرنهيت'],
 ['k','K','كلفن','Kelvin',{to:x=>x-273.15,from:x=>x+273.15},'kelvin كلفن']]},
{id:'speed',ar:'السرعة',en:'Speed',u:[
 ['ms','m/s','متر/ثانية','Metre per second',1,'m/s meters per second متر في الثانية'],
 ['kmh','km/h','كم/ساعة','Kilometre per hour',1/3.6,'kph kmh km/h كيلومتر في الساعة'],
 ['mph','mph','ميل/ساعة','Mile per hour',0.44704,'mph miles per hour ميل في الساعة'],
 ['kn','knot','عقدة','Knot',1852/3600,'knot knots عقدة'],
 ['ftmin','ft/min','قدم/دقيقة','Foot per minute',0.00508,'fpm ft/min feet per minute قدم في الدقيقة سرعة الهواء']]},
{id:'flow',ar:'معدل التدفق',en:'Flow rate',u:[
 ['lmin','L/min','لتر/دقيقة','Litre per minute',1e-3/60,'lpm l/min liters per minute لتر في الدقيقة'],
 ['ls','L/s','لتر/ثانية','Litre per second',1e-3,'lps l/s لتر في الثانية'],
 ['m3h','m³/h','م³/ساعة','Cubic metre per hour',1/3600,'m3/h cmh cubic meters per hour متر مكعب في الساعة'],
 ['gpm','US gpm','جالون أمريكي/دقيقة','US gallon per minute',3.785411784e-3/60,'gpm gallons per minute جالون في الدقيقة'],
 ['cfm','cfm','قدم³/دقيقة (cfm)','Cubic foot per minute',0.028316846592/60,'cfm cubic feet per minute ventilation تهوية قدم مكعب في الدقيقة']]},
{id:'force',ar:'القوة',en:'Force',u:[
 ['n','N','نيوتن','Newton',1,'newton نيوتن'],
 ['kn2','kN','كيلونيوتن','Kilonewton',1e3,'kilonewton كيلو نيوتن'],
 ['kgf','kgf','كجم قوة','Kilogram-force',9.80665,'kgf kilogram force كيلوجرام قوة'],
 ['lbf','lbf','رطل قوة','Pound-force',4.4482216152605,'lbf pound force رطل قوة'],
 ['tf','tf','طن قوة','Tonne-force',9806.65,'tonne force tf طن قوة']]},
{id:'torque',ar:'العزم',en:'Torque',u:[
 ['nm','N·m','نيوتن·متر','Newton metre',1,'nm newton meter نيوتن متر'],
 ['kgfm','kgf·m','كجم قوة·متر','Kilogram-force metre',9.80665,'kgf m kilogram force meter'],
 ['lbfft','lbf·ft','رطل قوة·قدم','Pound-force foot',1.3558179483314004,'lbf ft pound foot torque'],
 ['lbfin','lbf·in','رطل قوة·بوصة','Pound-force inch',0.1129848290276167,'lbf in pound inch torque']]},
{id:'energy',ar:'الطاقة',en:'Energy',u:[
 ['j','J','جول','Joule',1,'joule جول'],
 ['kj','kJ','كيلوجول','Kilojoule',1e3,'kilojoule كيلو جول'],
 ['cal','cal','سعر حراري','Calorie (thermochemical)',4.184,'calorie سعر حراري'],
 ['kcal','kcal','كيلو سعر حراري','Kilocalorie',4184,'kilocalorie kcal كيلو سعر'],
 ['btu','BTU','وحدة حرارية بريطانية','BTU (IT)',1055.05585262,'btu british thermal unit وحدة حرارية'],
 ['kwh','kWh','كيلوواط·ساعة','Kilowatt-hour',3.6e6,'kwh kilowatt hour كيلو واط ساعة']]},
{id:'power',ar:'القدرة',en:'Power',u:[
 ['w','W','واط','Watt',1,'watt واط'],
 ['kw','kW','كيلوواط','Kilowatt',1e3,'kilowatt كيلو واط'],
 ['hp','hp (mech.)','حصان ميكانيكي','Horsepower (mechanical)',745.699872,'hp horsepower mechanical حصان ميكانيكي'],
 ['ps','PS (metric)','حصان متري','Metric horsepower (PS)',735.49875,'ps metric horsepower cv حصان متري']]},
{id:'angle',ar:'الزوايا والميول',en:'Angle and slope',neg:true,u:[
 ['deg','°','درجة','Degree',{to:x=>x,from:x=>x},'degree degrees درجة'],
 ['rad','rad','راديان','Radian',{to:x=>x*180/Math.PI,from:x=>x*Math.PI/180},'radian راديان'],
 ['grad','grad','جراد','Gradian',{to:x=>x*0.9,from:x=>x/0.9},'gradian gon جراد'],
 ['slope','% slope','ميل مئوي (%)','Slope (%)',{to:x=>Math.atan(x/100)*180/Math.PI,from:x=>Math.tan(x*Math.PI/180)*100},'slope percent grade ramp ميل مئوي منحدر سقالة'],
 ['ratio','1 : x','نسبة ميل 1:س','Ratio 1 : x',{to:x=>Math.atan(1/x)*180/Math.PI,from:x=>1/Math.tan(x*Math.PI/180)},'ratio 1:x slope ratio نسبة ميل']]},
{id:'time',ar:'الزمن',en:'Time',u:[
 ['s','s','ثانية','Second',1,'second sec ثانيه ثواني'],
 ['min','min','دقيقة','Minute',60,'minute دقيقه دقائق'],
 ['h','h','ساعة','Hour',3600,'hour hr ساعه ساعات'],
 ['d','day','يوم','Day',86400,'day days يوم ايام أيام'],
 ['wk','week','أسبوع','Week',604800,'week weeks اسبوع أسبوع']]},
{id:'light',ar:'الإضاءة',en:'Illuminance',u:[
 ['lux','lx','لوكس','Lux',1,'lux lx illuminance لوكس اضاءة إضاءة'],
 ['fc','fc','قدم-شمعة','Foot-candle',10.763910416709722,'foot candle footcandle fc قدم شمعة اضاءة']]},
{id:'density',ar:'الكثافة',en:'Density',u:[
 ['kgm3','kg/m³','كجم/م³','Kilogram per cubic metre',1,'kg/m3 kilogram per cubic meter كثافة كجم م3'],
 ['gcm3','g/cm³','جم/سم³','Gram per cubic centimetre',1000,'g/cm3 gram per cubic centimeter جم سم3 كثافة'],
 ['lbft3','lb/ft³','رطل/قدم³','Pound per cubic foot',16.018463373960138,'lb/ft3 pound per cubic foot رطل قدم مكعب'],
 ['lbgal','lb/US gal','رطل/جالون أمريكي','Pound per US gallon',119.82642731689663,'lb/gal pound per gallon رطل جالون']]},
{id:'conc',ar:'التركيز (كيميائي)',en:'Concentration (chemical)',special:'conc',kw:'ppm mg/m3 concentration تركيز جزء في المليون الوزن الجزيئي'},
{id:'noise',ar:'الضوضاء (تعليمي)',en:'Noise (educational)',special:'noise',kw:'noise db dba decibel hearing ضوضاء ديسيبل سمع'}
];
const UQUICK=[['length','ft','m'],['length','in','cm'],['mass','lb','kg'],['pressure','psi','bar'],['temperature','f','c']];
const UST=(()=>{let s=null;try{s=JSON.parse(localStorage.getItem('ss_ust')||'null')}catch(e){}return Object.assign({cat:'length',from:'ft',to:'m',val:'1',prec:6,sci:false},s||{})})();
const ustSave=()=>{try{localStorage.setItem('ss_ust',JSON.stringify({cat:UST.cat,from:UST.from,to:UST.to,prec:UST.prec}))}catch(e){}};
const urec=()=>{try{return JSON.parse(localStorage.getItem('ss_urec')||'[]')}catch(e){return []}};
// أرقام عربية وفاصلة عشرية وفاصل الآلاف: تُحوَّل إلى رقم قياسي
function uParse(raw){
  let s=String(raw||'').trim();if(!s)return NaN;
  s=s.replace(/[\u0660-\u0669]/g,d=>d.charCodeAt(0)-0x660).replace(/[\u06F0-\u06F9]/g,d=>d.charCodeAt(0)-0x6F0)
     .replace(/\u066B/g,'.').replace(/[\u066C\s]/g,'').replace(/[\u2212\u2013]/g,'-');
  if(s.includes(',')&&!s.includes('.'))s=s.replace(',','.');else s=s.replace(/,/g,'');
  return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)?parseFloat(s):NaN;
}
function uFmt(x,sig,sci){
  if(!isFinite(x))return '—';if(x===0)return '0';
  const a=Math.abs(x);
  if(sci||a>=1e9||a<1e-4)return x.toExponential(Math.max(sig-1,1)).replace(/\.?0+e/,'e');
  return String(Number(x.toPrecision(sig)));
}
function uConv(v,fu,tu){
  const base=typeof fu[4]==='object'?fu[4].to(v):v*fu[4];
  return {base,res:typeof tu[4]==='object'?tu[4].from(base):base/tu[4]};
}
const UF={c:'°C',f:'°F',k:'K'};
function uFactorLine(cat,fu,tu){
  const lin=typeof fu[4]!=='object'&&typeof tu[4]!=='object';
  if(lin)return `1 ${fu[1]} = ${uFmt(fu[4]/tu[4],12)} ${tu[1]}`;
  if(cat.id==='temperature'){
    const T={'c>f':'°F = °C × 9/5 + 32','f>c':'°C = (°F − 32) × 5/9','c>k':'K = °C + 273.15','k>c':'°C = K − 273.15','f>k':'K = (°F − 32) × 5/9 + 273.15','k>f':'°F = (K − 273.15) × 9/5 + 32','c>c':'°C = °C','f>f':'°F = °F','k>k':'K = K'};
    return T[fu[0]+'>'+tu[0]];
  }
  return P('الصيغة: تحويل عبر الدرجات (الميل % = tan(الزاوية) × 100، ونسبة 1:س = 1 / tan(الزاوية))','Formula: via degrees (slope % = tan(angle) × 100; ratio 1:x = 1 / tan(angle))');
}
function uCopy(txt,btn){
  const done=()=>{const o=btn.textContent;btn.textContent=P('تم النسخ','Copied');setTimeout(()=>btn.textContent=o,1400)};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,()=>{})}
  else{const t=el('textarea',{value:txt});document.body.append(t);t.select();try{document.execCommand('copy');done()}catch(e){}t.remove()}
}
function uFtIn(m){ // 5 ft 9 in
  let tot=m/0.0254,ft=Math.floor(tot/12+1e-9),inch=tot-ft*12;inch=Math.round(inch*10)/10;if(inch>=12){ft++;inch=0}
  return `${ft} ft ${inch} in`;
}
function uNoise(box){
  const a=el('input',{inputMode:'decimal',placeholder:'85',dir:'ltr'}),b=el('input',{inputMode:'decimal',placeholder:P('اتركه فارغاً لمصدر مساوٍ','leave empty for an equal source'),dir:'ltr'}),L=el('input',{inputMode:'decimal',placeholder:'92',dir:'ltr'});
  const o1=el('div',{className:'card'}),o2=el('div',{className:'card'});
  const hm=h=>{const m=Math.round(h*60);return m>=60?`${Math.floor(m/60)} h ${m%60} min`:`${m} min`};
  function draw(){
    const x=uParse(a.value),y=b.value.trim()===''?x:uParse(b.value);
    o1.replaceChildren(el('b',{},P('جمع مستويين (dB)','Adding two sound levels (dB)')));
    if(isNaN(x)||isNaN(y))o1.append(el('span',{className:'note'},P('أدخل رقماً صحيحاً.','Enter a valid number.')));
    else o1.append(el('span',{},'L = 10·log10(10^(L1/10) + 10^(L2/10)) = '),el('b',{dir:'ltr'},uFmt(10*Math.log10(Math.pow(10,x/10)+Math.pow(10,y/10)),6)+' dB'),el('small',{},P('مصدران متساويان يرفعان المستوى نحو 3 dB فقط، وليس الضعف.','Two equal sources raise the level by about 3 dB only, not double.')));
    const l=uParse(L.value);
    o2.replaceChildren(el('b',{},P('الزمن المسموح بحسب مستوى الضوضاء','Permissible exposure time by noise level')));
    if(isNaN(l))o2.append(el('span',{className:'note'},P('أدخل مستوى الضوضاء بالديسيبل (A).','Enter the noise level in dB(A).')));
    else{
      const t1=8/Math.pow(2,(l-90)/5),t2=8/Math.pow(2,(l-85)/3);
      o2.append(el('span',{},'OSHA (PEL 90 dB(A) / 8 h, 5 dB): ',el('b',{dir:'ltr'},hm(t1))),el('span',{},'NIOSH (REL 85 dB(A) / 8 h, 3 dB): ',el('b',{dir:'ltr'},hm(t2))));
    }
    o2.append(el('small',{},P('الديسيبل لوغاريتمي فلا يوجد تحويل خطي. القيم أعلاه توضيحية لمعدّل التبادل لدى الجهتين، وراجع اللائحة السارية في بلدك.','Decibels are logarithmic, so there is no linear conversion. The values above illustrate each body\'s exchange rate; check the regulation in force in your country.')));
  }
  [a,b,L].forEach(i=>i.addEventListener('input',draw));draw();
  box.append(el('p',{className:'note'},P('الضوضاء بالديسيبل لوغاريتمية، فلا تُحوَّل خطياً. هذه أداة تعليمية.','Noise in decibels is logarithmic, so it is not converted linearly. This is an educational tool.')),
    el('label',{className:'f'},P('المستوى الأول (dB)','First level (dB)'),a),el('label',{className:'f'},P('المستوى الثاني (dB)','Second level (dB)'),b),o1,
    el('label',{className:'f'},P('مستوى الضوضاء (dB(A)) لحساب الزمن','Noise level (dB(A)) for exposure time'),L),o2);
}
function uConc(box){
  const modes=[['ppm2mg','ppm → mg/m³',1],['mg2ppm','mg/m³ → ppm',1],['pc2ppm','% → ppm',0],['ppm2pc','ppm → %',0],['mgl2ppm',P('mg/L → ppm (ماء، تقريبي)','mg/L → ppm (water, approx.)'),0],['ppm2mgl',P('ppm → mg/L (ماء، تقريبي)','ppm → mg/L (water, approx.)'),0]];
  const ms=el('select',{},...modes.map(m=>el('option',{value:m[0]},m[1])));
  const v=el('input',{inputMode:'decimal',dir:'ltr',placeholder:'50'}),mw=el('input',{inputMode:'decimal',dir:'ltr',placeholder:P('مثال: 58.08','e.g. 58.08')}),vm=el('input',{inputMode:'decimal',dir:'ltr',value:'24.45'});
  const out=el('div',{className:'card'}),mwl=el('label',{className:'f'},P('الوزن الجزيئي (g/mol)','Molecular weight (g/mol)'),mw),vml=el('label',{className:'f'},P('الحجم المولي (L/mol)، الافتراضي عند 25°C و1 atm','Molar volume (L/mol), default at 25 °C and 1 atm'),vm);
  function draw(){
    const k=ms.value,needMw=modes.find(m=>m[0]===k)[2];mwl.hidden=vml.hidden=!needMw;
    const x=uParse(v.value),w=uParse(mw.value),V=uParse(vm.value);out.replaceChildren();
    if(isNaN(x)||x<0){out.append(el('span',{className:'note'},P('أدخل قيمة صفراً أو أكثر.','Enter a value of zero or more.')));return}
    if(needMw&&(isNaN(w)||w<=0||isNaN(V)||V<=0)){out.append(el('span',{className:'note'},P('أدخل الوزن الجزيئي والحجم المولي.','Enter the molecular weight and molar volume.')));return}
    let r,f;
    if(k==='ppm2mg'){r=x*w/V;f='mg/m³ = ppm × MW / Vm'}
    else if(k==='mg2ppm'){r=x*V/w;f='ppm = mg/m³ × Vm / MW'}
    else if(k==='pc2ppm'){r=x*1e4;f='1% = 10,000 ppm'}
    else if(k==='ppm2pc'){r=x/1e4;f='% = ppm / 10,000'}
    else{r=x;f=P('في الماء 1 mg/L ≈ 1 ppm (تقريبي)','In water 1 mg/L ≈ 1 ppm (approximate)')}
    const unit=({ppm2mg:'mg/m³',mg2ppm:'ppm',pc2ppm:'ppm',ppm2pc:'%',mgl2ppm:'ppm',ppm2mgl:'mg/L'})[k];
    out.append(el('b',{dir:'ltr'},uFmt(r,6)+' '+unit),el('small',{dir:'ltr'},f),el('small',{},P('تنبيه: التحويل بين ppm وmg/m³ يفترض غازاً عند 25°C وضغط 1 atm، ويتغير بتغير الحرارة والضغط. تحقق من القيمة في نشرة السلامة وحدود التعرض المعتمدة.','Note: converting between ppm and mg/m³ assumes a gas at 25 °C and 1 atm and changes with temperature and pressure. Verify against the SDS and the exposure limits in force.')));
  }
  [ms,v,mw,vm].forEach(i=>i.addEventListener('input',draw));
  box.append(el('label',{className:'f'},P('نوع التحويل','Conversion'),ms),el('label',{className:'f'},P('القيمة','Value'),v),mwl,vml,out);draw();
}
H.units=function(){
  if(view[1]){const p=String(view[1]).split(':');if(UC.find(c=>c.id===p[0])){UST.cat=p[0];const c=UC.find(x=>x.id===p[0]);if(c.u){UST.from=p[1]||c.u[0][0];UST.to=p[2]||c.u[1][0]}}}
  let cat=UC.find(c=>c.id===UST.cat)||UC[0];
  const i=lang==='ar'?0:1;
  const head=[back(['tools'],P('رجوع للأدوات','Back to tools')),el('h1',{},P('محول الوحدات','Unit converter')),
    el('p',{className:'note'},P('أداة تعمل داخل التطبيق دون إنترنت. تحقق من أي قيمة حرجة مقابل مواصفات مشروعك واللوائح السارية في بلدك.','This tool works inside the app without internet. Verify any critical value against your project specifications and the regulations in force in your country.'))];
  const catSel=el('select',{onchange:e=>{UST.cat=e.target.value;const c=UC.find(x=>x.id===UST.cat);if(c.u){UST.from=c.u[0][0];UST.to=c.u[Math.min(1,c.u.length-1)][0]}ustSave();render()}},...UC.map(c=>el('option',{value:c.id,selected:c.id===cat.id},c[lang])));
  const body=el('div',{});
  const sres=el('div',{className:'usres',id:'usres'}),sin=el('input',{id:'usearch',type:'search',autocomplete:'off',placeholder:P('ابحث عن وحدة: متر، psi، قدم، لتر، bar، فدان…','Find a unit: metre, psi, foot, litre, bar, acre…'),oninput:()=>{
    const q=norm(sin.value);sres.replaceChildren();if(!q)return;
    const hits=[];
    UC.forEach(c=>{if(c.u)c.u.forEach(u=>{if(norm([u[1],u[2],u[3],u[5],c.ar,c.en].join(' ')).includes(q))hits.push({c,u})});else if(norm([c.ar,c.en,c.kw].join(' ')).includes(q))hits.push({c})});
    if(!hits.length){sres.append(el('span',{className:'note',role:'status'},P('لا توجد وحدة بهذا الاسم. جرّب اسماً آخر أو الرمز.','No unit with this name. Try another name or the symbol.')));return}
    hits.slice(0,8).forEach(h=>sres.append(el('button',{type:'button',className:'alt',onclick:()=>{UST.cat=h.c.id;if(h.u){UST.from=h.u[0];const o=h.c.u.find(x=>x[0]!==h.u[0]);UST.to=o?o[0]:h.u[0]}ustSave();render()}},h.u?`${h.u[2+i]} (${h.u[1]}) — ${h.c[lang]}`:h.c[lang])));
  }});
  app.append(...head,el('label',{className:'f'},P('ابحث عن الوحدة','Search for a unit'),sin),sres,el('label',{className:'f'},P('الفئة','Category'),catSel),body);
  if(cat.special==='conc')return uConc(body);
  if(cat.special==='noise')return uNoise(body);
  const opt=(u,sel)=>el('option',{value:u[0],selected:sel},`${u[2+i]} (${u[1]})`);
  const fromSel=el('select',{},...cat.u.map(u=>opt(u,u[0]===UST.from))),toSel=el('select',{},...cat.u.map(u=>opt(u,u[0]===UST.to)));
  const inp=el('input',{inputMode:'decimal',dir:'ltr',value:UST.val,autocomplete:'off',placeholder:P('اكتب الرقم','Enter a number')});inp.setAttribute('aria-label',P('القيمة','Value'));
  const swap=el('button',{type:'button',className:'alt',title:P('عكس الاتجاه','Swap direction'),onclick:()=>{const t=fromSel.value;fromSel.value=toSel.value;toSel.value=t;calc()}},'⇄ '+P('عكس الاتجاه','Swap'));
  const out=el('div',{className:'card',id:'uout'}),prec=el('select',{},...[[6,P('6 أرقام معنوية','6 significant figures')],[10,P('10 أرقام معنوية','10 significant figures')],[15,P('دقة كاملة','Full precision')]].map(([v,l])=>el('option',{value:v,selected:UST.prec===v},l)));
  const sciBox=el('input',{type:'checkbox',checked:UST.sci}),sciL=el('label',{className:'f'},sciBox,' '+P('ترميز علمي','Scientific notation'));
  const chips=el('div',{className:'row'},...UQUICK.map(q=>{const c=UC.find(x=>x.id===q[0]),a=c.u.find(u=>u[0]===q[1]),b=c.u.find(u=>u[0]===q[2]);return el('button',{type:'button',className:'chip alt',onclick:()=>{UST.cat=q[0];UST.from=q[1];UST.to=q[2];ustSave();render()}},`${a[1]} ⇄ ${b[1]}`)}),el('button',{type:'button',className:'chip alt',onclick:()=>{UST.cat='noise';ustSave();render()}},'dB '+P('(ملاحظة)','(note)')));
  const fti=el('div',{className:'card'});
  if(cat.id==='length'){
    const f1=el('input',{inputMode:'decimal',dir:'ltr',placeholder:'5'}),f2=el('input',{inputMode:'decimal',dir:'ltr',placeholder:'9'}),r=el('b',{dir:'ltr'});
    const d=()=>{const a=uParse(f1.value||'0'),b=uParse(f2.value||'0');if(isNaN(a)||isNaN(b)||a<0||b<0)return r.textContent='—';const m=a*0.3048+b*0.0254;r.textContent=`${uFmt(m*100,6)} cm = ${uFmt(m,6)} m`};
    f1.oninput=f2.oninput=d;d();
    fti.append(el('b',{},P('قدم + بوصة ← سم / متر','Feet + inches → cm / m')),el('div',{className:'row'},el('label',{className:'f'},'ft',f1),el('label',{className:'f'},'in',f2)),r);
  }
  function calc(){
    UST.val=inp.value;UST.from=fromSel.value;UST.to=toSel.value;UST.prec=+prec.value;UST.sci=sciBox.checked;ustSave();
    const fu=cat.u.find(u=>u[0]===UST.from),tu=cat.u.find(u=>u[0]===UST.to),x=uParse(inp.value);
    out.replaceChildren();
    if(!inp.value.trim()){out.append(el('span',{className:'note',role:'alert'},P('اكتب رقماً للتحويل.','Enter a number to convert.')));return}
    if(isNaN(x)){out.append(el('span',{className:'note',role:'alert'},P('الإدخال غير صالح: اكتب رقماً فقط.','Invalid input: enter a number only.')));return}
    if(!cat.neg&&x<0){out.append(el('span',{className:'note',role:'alert'},P('هذه الكمية لا تقبل قيمة سالبة.','This quantity cannot be negative.')));return}
    const {base,res}=uConv(x,fu,tu);
    if(cat.id==='temperature'&&base<-273.15-1e-9){out.append(el('span',{className:'note',role:'alert'},P('أقل من الصفر المطلق (−273.15°C).','Below absolute zero (−273.15 °C).')));return}
    if(!isFinite(res)){out.append(el('span',{className:'note',role:'alert'},P('هذه القيمة غير معرّفة في هذا التحويل.','This value is undefined for this conversion.')));return}
    const txt=uFmt(res,UST.prec,UST.sci);
    const line=el('b',{id:'ures',dir:'ltr'},`${uFmt(x,15)} ${fu[1]} = ${txt} ${tu[1]}`);
    const cp=el('button',{type:'button',className:'alt',onclick:()=>uCopy(`${uFmt(x,15)} ${fu[1]} = ${txt} ${tu[1]}`,cp)},P('نسخ النتيجة','Copy result'));
    out.append(line,el('small',{id:'ufac',dir:'ltr'},uFactorLine(cat,fu,tu)),cp);
    if(cat.id==='length'&&tu[0]==='ft')out.append(el('small',{dir:'ltr'},'= '+uFtIn(res*0.3048)));
    try{const r=urec().filter(q=>!(q.c===cat.id&&q.f===fu[0]&&q.t===tu[0]&&q.v===inp.value));r.unshift({c:cat.id,f:fu[0],t:tu[0],v:inp.value,s:`${uFmt(x,6)} ${fu[1]} = ${uFmt(res,6)} ${tu[1]}`});localStorage.setItem('ss_urec',JSON.stringify(r.slice(0,8)))}catch(e){}
  }
  [inp,fromSel,toSel,prec,sciBox].forEach(c=>c.addEventListener('input',calc));
  body.append(chips,el('label',{className:'f'},P('القيمة','Value'),inp),el('div',{className:'uft'},el('label',{className:'f'},P('من','From'),fromSel),swap,el('label',{className:'f'},P('إلى','To'),toSel)),out,el('div',{className:'row'},el('label',{className:'f'},P('الدقة','Precision'),prec),sciL),fti);
  calc();
  const rec=urec();
  if(rec.length){
    const box=el('div',{className:'card'},el('b',{},P('آخر التحويلات على هذا الجهاز','Recent conversions on this device')));
    rec.forEach(q=>{if(!UC.find(c=>c.id===q.c))return;box.append(el('button',{type:'button',className:'alt',dir:'ltr',onclick:()=>{UST.cat=q.c;UST.from=q.f;UST.to=q.t;UST.val=q.v;ustSave();render()}},q.s))});
    body.append(box,el('button',{type:'button',className:'alt',onclick:()=>{try{localStorage.removeItem('ss_urec')}catch(e){}render()}},P('مسح السجل','Clear history')));
  }
};
// بيانات البحث: كل فئة تظهر في البحث بأسماء وحداتها العربية والإنجليزية
const UNITS_INDEX=UC.map(c=>({id:c.id,ar:'محول الوحدات: '+c.ar,en:'Unit converter: '+c.en,kw:(c.u?c.u.map(u=>u[1]+' '+u[2]+' '+u[3]+' '+u[5]).join(' '):c.kw)+' محول وحدات تحويل unit converter convert conversion'}));
