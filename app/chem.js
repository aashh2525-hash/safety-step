/* بحث السلامة الكيميائية: قاموس عربي من Safety Step + بطاقة حية من PubChem + روابط للأصل.
   هذا باحث معلومات سلامة وليس مخزن نشرات مصنّعين. لا نخزّن أي نشرة، ولا نعرض غياب GHS كأنه أمان.
   المصدر الحي: PubChem PUG-REST/PUG-View (NCBI/NLM)، مجاني بلا مفتاح، بحد لا يتجاوز 5 طلبات في الثانية. */

/* ---------- 1) قاموس عربي (بصياغتنا). a = أسماء وألقاب مفصولة بـ | ، amb = احتمالات (CAS) يختار منها المستخدم ---------- */
const CHEMD=[
 {a:'اسيتون|أسيتون|ازيتون|أزيتون',en:'Acetone',cas:'67-64-1'},
 {a:'بنزول|بنزين عطري|benzol',en:'Benzene',cas:'71-43-2'},
 {a:'تولوين|تولوان|طولوين',en:'Toluene',cas:'108-88-3'},
 {a:'زايلين|زيلين|زايلول|زيلول',en:'Xylene',cas:'1330-20-7'},
 {a:'ميثانول|كحول ميثيلي|كحول الخشب',en:'Methanol',cas:'67-56-1'},
 {a:'ايثانول|إيثانول|كحول ايثيلي|كحول إيثيلي',en:'Ethanol',cas:'64-17-5'},
 {a:'ايزوبروبانول|إيزوبروبانول|ايزوبروبيل|كحول ايزوبروبيلي|isopropyl alcohol|ipa',en:'Isopropanol',cas:'67-63-0'},
 {a:'حمض الهيدروكلوريك|حمض كلورالماء|روح الملح|هيدروكلوريك|حمض الملح',en:'Hydrochloric acid',cas:'7647-01-0'},
 {a:'حمض الكبريتيك|زيت الزاج|ماء البطارية|كبريتيك',en:'Sulfuric acid',cas:'7664-93-9'},
 {a:'حمض النيتريك|نيتريك|حمض الآزوت|حمض الازوت',en:'Nitric acid',cas:'7697-37-2'},
 {a:'حمض الفوسفوريك|فوسفوريك',en:'Phosphoric acid',cas:'7664-38-2'},
 {a:'حمض الخليك|حمض الاسيتيك|حمض الأسيتيك|خل مركز',en:'Acetic acid',cas:'64-19-7'},
 {a:'حمض الليمون|ملح الليمون|سيتريك',en:'Citric acid',cas:'77-92-9'},
 {a:'حمض الهيدروفلوريك|فلوريد الهيدروجين|هيدروفلوريك',en:'Hydrofluoric acid',cas:'7664-39-3'},
 {a:'هيدروكسيد الصوديوم|صودا كاوية|الصودا الكاوية|كوستك|سوديوم هيدروكسايد',en:'Sodium hydroxide',cas:'1310-73-2'},
 {a:'هيدروكسيد البوتاسيوم|بوتاس كاوي|بوتاسا',en:'Potassium hydroxide',cas:'1310-58-3'},
 {a:'امونيا|أمونيا|نشادر|النشادر|روح النشادر',en:'Ammonia',cas:'7664-41-7'},
 {a:'هيبوكلوريت الصوديوم|ماء جافيل|جافيل|كلوروكس|مبيض|ماء الكلور',en:'Sodium hypochlorite',cas:'7681-52-9'},
 {a:'غاز الكلور|كلورين',en:'Chlorine',cas:'7782-50-5'},
 {a:'هيبوكلوريت الكالسيوم|كلور بودرة|بودرة كلور|كلور حبوب',en:'Calcium hypochlorite',cas:'7778-54-3'},
 {a:'بيروكسيد الهيدروجين|ماء الأكسجين|ماء اكسجين|هيدروجين بيروكسايد',en:'Hydrogen peroxide',cas:'7722-84-1'},
 {a:'فورمالدهيد|فورمالين|فورمالدهايد',en:'Formaldehyde',cas:'50-00-0'},
 {a:'كبريتيد الهيدروجين|غاز الصرف|غاز البيض الفاسد|ايدروجين سلفايد|هيدروجين سلفايد',en:'Hydrogen sulfide',cas:'7783-06-4'},
 {a:'اول اكسيد الكربون|أول أكسيد الكربون|غاز العادم',en:'Carbon monoxide',cas:'630-08-0'},
 {a:'ثاني اكسيد الكربون|ثاني أكسيد الكربون|ثلج جاف',en:'Carbon dioxide',cas:'124-38-9'},
 {a:'ميثان|الغاز الطبيعي|غاز طبيعي|غاز المستنقعات',en:'Methane',cas:'74-82-8',note:['الغاز الطبيعي خليط أغلبه ميثان؛ نشرة مورّد الغاز هي المرجع.','Natural gas is a mixture that is mostly methane; the gas supplier SDS is the reference.']},
 {a:'بروبان',en:'Propane',cas:'74-98-6'},
 {a:'بيوتان|بوتان',en:'Butane',cas:'106-97-8'},
 {a:'غاز البوتاجاز|بوتاجاز|غاز مسال|غاز البترول المسال|غاز الطهي|lpg',en:'Liquefied petroleum gas (LPG)',cas:'68476-85-7',note:['LPG خليط يختلف تركيبه من مورّد لآخر.','LPG is a mixture whose composition differs between suppliers.']},
 {a:'اسيتيلين|أسيتيلين|غاز اللحام|غاز الاستيلين',en:'Acetylene',cas:'74-86-2'},
 {a:'هيدروجين|ايدروجين',en:'Hydrogen',cas:'1333-74-0'},
 {a:'اكسجين|أكسجين',en:'Oxygen',cas:'7782-44-7'},
 {a:'نيتروجين|ازوت|آزوت',en:'Nitrogen',cas:'7727-37-9'},
 {a:'ارجون|أرجون',en:'Argon',cas:'7440-37-1'},
 {a:'ستايرين|ستيرين',en:'Styrene',cas:'100-42-5'},
 {a:'اسيتات الايثيل|أسيتات الإيثيل|ايثيل اسيتات',en:'Ethyl acetate',cas:'141-78-6'},
 {a:'ميثيل ايثيل كيتون|ميك',en:'Methyl ethyl ketone',cas:'78-93-3'},
 {a:'هكسان',en:'n-Hexane',cas:'110-54-3'},
 {a:'سيكلوهكسان',en:'Cyclohexane',cas:'110-82-7'},
 {a:'ثنائي كلورو ميثان|ديكلوروميثان|ميثيلين كلورايد',en:'Dichloromethane',cas:'75-09-2'},
 {a:'ثلاثي كلورو الايثيلين|تراي كلورو ايثيلين',en:'Trichloroethylene',cas:'79-01-6'},
 {a:'بيركلورو ايثيلين|رباعي كلورو الإيثيلين',en:'Tetrachloroethylene',cas:'127-18-4'},
 {a:'رابع كلوريد الكربون',en:'Carbon tetrachloride',cas:'56-23-5'},
 {a:'كلوروفورم',en:'Chloroform',cas:'67-66-3'},
 {a:'فينول|حمض الكربوليك',en:'Phenol',cas:'108-95-2'},
 {a:'ايثيلين جلايكول|إيثيلين جليكول|مضاد التجمد|مضاد للتجمد',en:'Ethylene glycol',cas:'107-21-1'},
 {a:'بروبيلين جلايكول|بروبيلين جليكول',en:'Propylene glycol',cas:'57-55-6'},
 {a:'جلسرين|جليسرين',en:'Glycerol',cas:'56-81-5'},
 {a:'ديزل|سولار|وقود الديزل',en:'Diesel fuel',cas:'68334-30-5',note:['الديزل خليط هيدروكربونات؛ يتغير تركيبه بحسب المصدر.','Diesel is a hydrocarbon mixture; composition varies with the source.']},
 {a:'petrol|بترول السيارات|بنزين سيارات|بنزين 92|بنزين 95|بنزين 80|جازولين|وقود بنزين',en:'Gasoline',cas:'8006-61-9',note:['البنزين (وقود) خليط. ليس هو مادة البنزين الكيميائية Benzene.','Gasoline (fuel) is a mixture. It is not the chemical Benzene.']},
 {a:'كيروسين|كاز|جاز|الجاز',en:'Kerosene',cas:'8008-20-6'},
 {a:'جير حي|الجير الحي|اكسيد الكالسيوم|أكسيد الكالسيوم|كلس',en:'Calcium oxide (quicklime)',cas:'1305-78-8'},
 {a:'جير مطفي|جير مطفأ|هيدروكسيد الكالسيوم',en:'Calcium hydroxide (slaked lime)',cas:'1305-62-0'},
 {a:'كربونات الصوديوم|صودا اش|سودا اش',en:'Sodium carbonate',cas:'497-19-8'},
 {a:'بيكربونات الصوديوم|بيكنج صودا',en:'Sodium bicarbonate',cas:'144-55-8'},
 {a:'كلوريد الصوديوم|ملح الطعام',en:'Sodium chloride',cas:'7647-14-5'},
 {a:'سيليكا|غبار السيليكا|كوارتز|رمل السيليكا',en:'Silica (quartz)',cas:'14808-60-7'},
 {a:'اسمنت|أسمنت|اسمنت بورتلاندي',en:'Portland cement',cas:'65997-15-1'},
 {a:'رصاص',en:'Lead',cas:'7439-92-1'},
 {a:'زئبق',en:'Mercury',cas:'7439-97-6'},
 {a:'تولوين ثنائي الايزوسيانات',en:'Toluene diisocyanate',cas:'584-84-9'},
 {a:'ثنائي فينيل ميثان ثنائي الايزوسيانات',en:'Methylene diphenyl diisocyanate (MDI)',cas:'101-68-8'},
 {a:'اكريلونيتريل|أكريلونيتريل',en:'Acrylonitrile',cas:'107-13-1'},
 {a:'كلوريد الفينيل',en:'Vinyl chloride',cas:'75-01-4'},
 {a:'ثاني اكسيد النيتروجين|ثاني أكسيد النيتروجين',en:'Nitrogen dioxide',cas:'10102-44-0'},
 {a:'ثاني اكسيد الكبريت|ثاني أكسيد الكبريت',en:'Sulfur dioxide',cas:'7446-09-5'},
 {a:'اوزون|أوزون',en:'Ozone',cas:'10028-15-6'},
 {a:'جلوتارالدهيد',en:'Glutaraldehyde',cas:'111-30-8'},
 {a:'اكسيد الايثيلين|أكسيد الإيثيلين',en:'Ethylene oxide',cas:'75-21-8'},
 {a:'سيانيد الصوديوم',en:'Sodium cyanide',cas:'143-33-9'},
 {a:'نترات الامونيوم|نترات الأمونيوم',en:'Ammonium nitrate',cas:'6484-52-2'},
 {a:'يوريا',en:'Urea',cas:'57-13-6'},
 {a:'ثاني اكسيد التيتانيوم|ثاني أكسيد التيتانيوم',en:'Titanium dioxide',cas:'13463-67-7'},
 {a:'كريسوتيل',en:'Chrysotile asbestos',cas:'12001-29-5'},
 {a:'اموسيت|أموسيت',en:'Amosite asbestos',cas:'12172-73-5'},
 {a:'كروسيدوليت',en:'Crocidolite asbestos',cas:'12001-28-4'},
 {a:'فريون 134|r134a|غاز تبريد 134',en:'1,1,1,2-Tetrafluoroethane (R-134a)',cas:'811-97-2'},
 {a:'منجنيز',en:'Manganese',cas:'7439-96-5'}
];
/* ألقاب ملتبسة: لا نختار نيابة عن المستخدم */
const CHEMA=[
 {a:'ماء النار|مية نار|ميه نار',amb:['7647-01-0','7664-93-9','7697-37-2'],msg:['«ماء النار» اسم شعبي يُستعمل لأكثر من حمض حسب البلد والمهنة.','"Maa el-nar" is a colloquial name used for more than one acid depending on country and trade.']},
 {a:'حمض|حامض|اسيد|أسيد|acid|تيزاب|ماء التيزاب',amb:['7647-01-0','7664-93-9','7697-37-2','7664-38-2','64-19-7','7664-39-3'],msg:['كلمة «حمض» عامة. اختر الحمض المقصود.','"Acid" is generic. Choose the acid you mean.']},
 {a:'كلور',amb:['7782-50-5','7681-52-9','7778-54-3'],msg:['«كلور» قد يعني غاز الكلور أو ماء جافيل السائل أو كلور البودرة، وخطر كلٍّ منها مختلف.','"Chlorine" may mean the gas, liquid bleach or chlorine powder, each with a different hazard.']},
 {a:'بنزين',amb:['8006-61-9','71-43-2'],msg:['«بنزين» قد يكون وقود السيارات (خليط) أو مادة البنزين الكيميائية Benzene المسرطنة.','"Benzin" may be car fuel (a mixture) or the chemical Benzene, a carcinogen.']},
 {a:'كحول|سبرتو|سبيرتو|كحول طبي|كحول احمر|كحول أحمر',amb:['64-17-5','67-63-0','67-56-1'],msg:['«كحول» قد يكون إيثانول أو أيزوبروبانول أو ميثانول (السام). اقرأ ملصق المنتج.','"Alcohol" may be ethanol, isopropanol or methanol (toxic). Read the product label.']},
 {a:'جير',amb:['1305-78-8','1305-62-0'],msg:['الجير قد يكون حياً (أكسيد) أو مطفأ (هيدروكسيد).','Lime may be quicklime (oxide) or slaked lime (hydroxide).']},
 {a:'اسبستوس|أسبستوس|اميانت|أميانت',amb:['12001-29-5','12172-73-5','12001-28-4'],msg:['الأسبستوس مجموعة معادن لكل منها CAS. اختر النوع إن عرفته.','Asbestos is a group of minerals, each with its own CAS. Choose the type if you know it.']},
 {a:'ثنر|تنر|ثينر|تنر دهان|thinner',amb:['108-88-3','1330-20-7','67-64-1','141-78-6'],msg:['التنر خليط مذيبات يختلف من منتج لآخر. ابحث بمكوّناته أو اقرأ نشرة المنتج.','Thinner is a solvent mixture that differs by product. Search its components or read the product SDS.']},
 {a:'دهان|بوية|بويه|طلاء|بوية زيت|دوكو',amb:['108-88-3','1330-20-7','141-78-6','13463-67-7'],msg:['الدهان خليط. نشرة المنتج من المورّد هي المرجع، وهذه مكوّنات شائعة للبحث.','Paint is a mixture. The supplier product SDS is the reference; these are common components to look up.']},
 {a:'ايبوكسي|إيبوكسي|ايبوكسى',amb:['101-68-8','1330-20-7'],msg:['الإيبوكسي منتج من مكوّنين وراتنج مختلف؛ اطلب نشرة المنتج.','Epoxy is a two-part product with varying resins; get the product SDS.']},
 {a:'لحام|دخان اللحام|ابخرة اللحام',amb:['7439-96-5','7782-44-7'],msg:['دخان اللحام خليط أبخرة وغازات يعتمد على القضيب والمعدن. هذه مواد شائعة مرتبطة به.','Welding fume is a mix of fumes and gases depending on rod and metal. These are common related substances.']},
 {a:'فريون|غاز تبريد|غاز التكييف',amb:['811-97-2'],msg:['الفريون اسم عام لعدة غازات تبريد. اقرأ نوع الغاز على الأسطوانة.','"Freon" is a generic name for several refrigerant gases. Read the gas type on the cylinder.']}
];
const CASOK=s=>{const m=/^(\d{2,7})-(\d{2})-(\d)$/.exec(String(s).trim());if(!m)return false;const d=(m[1]+m[2]).split('').reverse();let t=0;d.forEach((x,i)=>t+=(i+1)*+x);return t%10===+m[3]};
let CHEMIDX=null;
const nrm2=t=>norm(t).split(/\s+/).map(w=>w.length>3&&w.startsWith('ال')?w.slice(2):w).join(' ');
function chemDict(raw){
  const q=nrm2(raw);if(!q)return{cands:[],groups:[]};
  CHEMIDX=CHEMIDX||{
    e:CHEMD.map(x=>({x,al:(x.a+'|'+x.en).split('|').map(nrm2).filter(Boolean)})),
    g:CHEMA.map(x=>({x,al:x.a.split('|').map(nrm2).filter(Boolean)}))};
  const score=al=>{let b=0;for(const a of al){if(a===q)return 3;if(q.length>=3&&a.length>=3&&(a.startsWith(q)||q.startsWith(a)))b=Math.max(b,2);else if(q.length>=3&&a.includes(q))b=Math.max(b,1)}return b};
  const cands=CHEMIDX.e.map(o=>({x:o.x,s:score(o.al)})).filter(o=>o.s).sort((a,b)=>b.s-a.s).slice(0,6).map(o=>o.x);
  const groups=CHEMIDX.g.map(o=>({x:o.x,s:score(o.al)})).filter(o=>o.s>=2).map(o=>o.x);
  return{cands,groups};
}
const chemByCas=c=>CHEMD.find(x=>x.cas===c);

/* ---------- 2) نصوص H المعتادة بالعربية (ترجمة إرشادية؛ النص الرسمي الإنجليزي من المصدر) ---------- */
const HAR={H220:'غاز شديد الاشتعال جداً',H221:'غاز قابل للاشتعال',H222:'هباء شديد الاشتعال جداً',H223:'هباء قابل للاشتعال',H224:'سائل وبخار شديدا الاشتعال جداً',H225:'سائل وبخار شديدا الاشتعال',H226:'سائل وبخار قابلان للاشتعال',H228:'مادة صلبة قابلة للاشتعال',H229:'وعاء مضغوط: قد ينفجر عند التسخين',H270:'قد يسبب الحريق أو يزيده؛ مؤكسد',H271:'قد يسبب حريقاً أو انفجاراً؛ مؤكسد قوي',H272:'قد يزيد الحريق؛ مؤكسد',H280:'يحتوي غازاً مضغوطاً؛ قد ينفجر عند التسخين',H281:'يحتوي غازاً مبرداً؛ قد يسبب حروقاً أو إصابات تبريدية',H290:'قد يكون أكالاً للمعادن',H300:'مميت إذا ابتُلع',H301:'سام إذا ابتُلع',H302:'ضار إذا ابتُلع',H304:'قد يكون مميتاً إذا ابتُلع ودخل مجاري التنفس',H310:'مميت عند ملامسة الجلد',H311:'سام عند ملامسة الجلد',H312:'ضار عند ملامسة الجلد',H314:'يسبب حروقاً جلدية شديدة وتلفاً للعين',H315:'يسبب تهيج الجلد',H317:'قد يسبب تفاعلاً تحسسياً جلدياً',H318:'يسبب تلفاً خطيراً للعين',H319:'يسبب تهيجاً شديداً للعين',H330:'مميت إذا استُنشق',H331:'سام إذا استُنشق',H332:'ضار إذا استُنشق',H334:'قد يسبب أعراض حساسية أو ربو أو صعوبة تنفس عند الاستنشاق',H335:'قد يسبب تهيج الجهاز التنفسي',H336:'قد يسبب النعاس أو الدوار',H340:'قد يسبب تشوهات جينية',H341:'يشتبه في أنه يسبب تشوهات جينية',H350:'قد يسبب السرطان',H351:'يشتبه في أنه يسبب السرطان',H360:'قد يضر بالخصوبة أو بالجنين',H361:'يشتبه في أنه يضر بالخصوبة أو بالجنين',H362:'قد يضر الأطفال الرضع عبر الرضاعة',H370:'يسبب تلفاً للأعضاء',H371:'قد يسبب تلفاً للأعضاء',H372:'يسبب تلفاً للأعضاء عند التعرض المطول أو المتكرر',H373:'قد يسبب تلفاً للأعضاء عند التعرض المطول أو المتكرر',H400:'شديد السمية للحياة المائية',H410:'شديد السمية للحياة المائية مع تأثيرات طويلة الأمد',H411:'سام للحياة المائية مع تأثيرات طويلة الأمد',H412:'ضار للحياة المائية مع تأثيرات طويلة الأمد',H413:'قد يسبب تأثيرات ضارة طويلة الأمد للحياة المائية'};

/* ---------- 3) بطاقات GHS التسع (رسم توضيحي مبسّط من عندنا، والرمز الرسمي على نشرة المورّد) ---------- */
const GHS=[
 ['GHS01','القنبلة المنفجرة','Exploding bomb','متفجرات، مواد ذاتية التفاعل، بيروكسيدات عضوية.','Explosives, self-reactive substances, organic peroxides.','ابعدها عن الحرارة والصدم والاحتكاك، وخزّنها حسب النشرة.','Keep away from heat, shock and friction; store as the SDS says.','<circle cx="50" cy="56" r="13"/><path d="M50 30v-8M50 82v8M24 56h-8M84 56h-8M32 38l-6-6M68 38l6-6M32 74l-6 6M68 74l6 6" stroke="#111" stroke-width="5" stroke-linecap="round"/>'],
 ['GHS02','اللهب','Flame','غازات وسوائل وأجسام صلبة قابلة للاشتعال، مواد ذاتية التسخين، مواد تُطلق غازاً قابلاً للاشتعال مع الماء.','Flammable gases, liquids and solids; self-heating substances; substances emitting flammable gas with water.','ابعدها عن مصادر الإشعال والشرر، واربط التأريض عند النقل.','Keep away from ignition sources and sparks; bond and earth when transferring.','<path d="M50 24c4 14 20 22 20 40a20 20 0 0 1-40 0c0-10 6-14 8-22 6 4 8 8 8 14 4-8 6-18 4-32z"/>'],
 ['GHS03','اللهب فوق دائرة','Flame over circle','مواد مؤكسدة: تساعد على الاشتعال أو تزيده.','Oxidisers: cause or intensify fire.','لا تخزّنها مع المواد القابلة للاشتعال أو العضوية.','Do not store with flammable or organic materials.','<path d="M50 20c3 10 14 16 14 28a14 14 0 0 1-28 0c0-7 4-10 6-15 4 3 6 6 6 10 3-6 4-13 2-23z"/><circle cx="50" cy="72" r="11" fill="none" stroke="#111" stroke-width="5"/>'],
 ['GHS04','أسطوانة الغاز','Gas cylinder','غازات مضغوطة أو مسالة أو مبرّدة.','Gases under pressure: compressed, liquefied or refrigerated.','ثبّت الأسطوانة واقفة، واحمها من الحرارة والسقوط، وانقلها بغطائها.','Secure cylinders upright, protect from heat and falling, move with the valve cap on.','<rect x="38" y="42" width="24" height="44" rx="11"/><rect x="45" y="28" width="10" height="16"/><rect x="41" y="24" width="18" height="6" rx="2"/>'],
 ['GHS05','التآكل','Corrosion','أحماض وقواعد تحرق الجلد وتتلف العين، ومواد تأكل المعادن.','Acids and bases burning skin and damaging eyes; metal-corrosive substances.','نظارة واقية وقفازات مناسبة، وغسل فوري بالماء عند التلامس، ولا تصبّ الماء على الحمض المركّز.','Eye protection and suitable gloves; rinse at once with water on contact; never pour water into concentrated acid.','<path d="M28 34h14l-7 14zM58 34h14l-7 14z"/><path d="M26 66h48M30 74h40" stroke="#111" stroke-width="6" stroke-linecap="round" fill="none"/>'],
 ['GHS06','جمجمة وعظمتان','Skull and crossbones','سمية حادة قاتلة أو سامة عن طريق الفم أو الجلد أو الاستنشاق.','Acutely toxic: fatal or toxic by swallowing, skin contact or inhalation.','لا تلمسها ولا تستنشقها. استعمل تهوية وحماية تنفس وقفازات حسب النشرة.','Do not touch or inhale. Use ventilation, respiratory protection and gloves per the SDS.','<circle cx="50" cy="44" r="14"/><path d="M30 70l40 16M70 70L30 86" stroke="#111" stroke-width="7" stroke-linecap="round" fill="none"/>'],
 ['GHS07','علامة التعجب','Exclamation mark','مهيّج للجلد والعين، مسبب حساسية جلدية، ضار عند الابتلاع أو الاستنشاق، يسبب النعاس، خطر على طبقة الأوزون.','Skin and eye irritant, skin sensitiser, harmful if swallowed or inhaled, narcotic effects, ozone hazard.','استعمل مهمات وقاية مناسبة، وتجنب لمس العين والجلد.','Wear suitable PPE and avoid contact with eyes and skin.','<rect x="45" y="28" width="10" height="34" rx="3"/><circle cx="50" cy="74" r="6"/>'],
 ['GHS08','خطر صحي','Health hazard','مسرطن، مطفّر، سام للتكاثر، حساسية تنفسية، سمية عضو مستهدف، خطر استنشاق.','Carcinogen, mutagen, reproductive toxicant, respiratory sensitiser, target-organ toxicity, aspiration hazard.','اطلب النشرة قبل الاستخدام، واحصل على تعليمات خاصة، وقلّل التعرض لأدنى حد.','Read the SDS before use, get special instructions and keep exposure as low as possible.','<circle cx="50" cy="32" r="8"/><path d="M50 44l-14 4-6 22 10 2 4-12 4 20h4l4-20 4 12 10-2-6-22z"/>'],
 ['GHS09','البيئة','Environment','خطر على الحياة المائية: حاد أو طويل الأمد.','Hazardous to the aquatic environment, acute or long term.','امنع وصولها إلى المصارف والتربة والمياه، وتخلّص منها كنفاية خطرة.','Keep out of drains, soil and water; dispose of as hazardous waste.','<path d="M32 78V56M32 56l-8-10M32 62l10-12M32 70l-8-8" stroke="#111" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M52 62c8-14 24-14 30 0-6 14-22 14-30 0z"/><path d="M52 62l-8-8v16z"/>']
];
function ghsIcon(code,sz){
  const g=GHS.find(x=>x[0]===code),s=sz||64,d=document.createElement('span');
  d.innerHTML=`<svg role="img" aria-label="${code}" width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M50 4L96 50 50 96 4 50z" fill="#fff" stroke="#C0102B" stroke-width="7" stroke-linejoin="round"/><g fill="#111">${g?g[7]:''}</g></svg>`;
  return d.firstChild;
}

/* ---------- 4) عميل PubChem: مباشر من المتصفح مع ترتيب زمني، ثم وسيط /api/chem عند الحظر أو CORS ---------- */
let PC_LAST=0,PC_Q=Promise.resolve();
const pcPace=fn=>{const r=PC_Q.then(async()=>{const w=Math.max(0,PC_LAST+250-Date.now());if(w)await new Promise(x=>setTimeout(x,w));PC_LAST=Date.now();return fn()});PC_Q=r.catch(()=>{});return r};
async function pcRaw(url){
  const ac=new AbortController(),t=setTimeout(()=>ac.abort(),20000);
  try{const r=await fetch(url,{signal:ac.signal,headers:{Accept:'application/json'}});
    if(r.status===404)throw{nf:true};
    if(r.status===429||r.status>=500)throw{busy:true,status:r.status};
    if(!r.ok)throw{status:r.status};
    return await r.json();
  }catch(e){if(e&&(e.nf||e.busy||e.status))throw e;throw{net:true}}finally{clearTimeout(t)}
}
function pcGet(path,view){
  return pcPace(async()=>{
    const base='https://pubchem.ncbi.nlm.nih.gov/rest/',direct=base+path+(view?'?heading=GHS+Classification':'');
    const prox='/api/chem?p='+encodeURIComponent(path)+(view?'&h=ghs':'');
    let viaProxy=false;try{viaProxy=sessionStorage.getItem('ss_chem_mode')==='proxy'}catch(e){}
    if(!viaProxy){
      try{return await pcRaw(direct)}catch(e){if(!e.net)throw e;if(navigator.onLine===false)throw e;try{sessionStorage.setItem('ss_chem_mode','proxy')}catch(_){}}
    }
    return await pcRaw(prox);
  });
}
const CCK='ss_chemcache';
const cacheGet=k=>{try{return(JSON.parse(localStorage.getItem(CCK))||{})[k]}catch(e){return null}};
const cachePut=(k,v)=>{try{const o=JSON.parse(localStorage.getItem(CCK))||{};o[k]=v;const ks=Object.keys(o);if(ks.length>30)delete o[ks[0]];localStorage.setItem(CCK,JSON.stringify(o))}catch(e){}};
function walk(n,fn){if(!n||typeof n!=='object')return;if(Array.isArray(n)){n.forEach(x=>walk(x,fn));return}fn(n);Object.keys(n).forEach(k=>{if(typeof n[k]==='object')walk(n[k],fn)})}
function parseGhs(rec){
  const pics=[],hs={},ps=new Set();let signal=null,found=false;
  walk(rec,n=>{
    if(!n.Name||!n.Value)return;const sw=n.Value.StringWithMarkup||[];
    if(/^Pictogram/i.test(n.Name)){sw.forEach(s=>(s.Markup||[]).forEach(m=>{const c=/GHS0[1-9]/.exec(m.URL||'');if(c&&!pics.includes(c[0])){pics.push(c[0]);found=true}}))}
    else if(/^Signal/i.test(n.Name)){const s=(sw[0]&&sw[0].String||'').trim();if(s&&(!signal||/danger/i.test(s)))signal=s;if(s)found=true}
    else if(/Hazard Statements/i.test(n.Name)){sw.forEach(s=>{const m=/^(H\d{3}[A-Za-z]*(?:\+H\d{3})*)\s*(?:\((\d+(?:\.\d+)?)%\))?\s*:?\s*(.*)$/.exec((s.String||'').trim());if(m){const o=hs[m[1]]||{code:m[1],pct:0,text:m[3]};o.pct=Math.max(o.pct,+m[2]||0);if(!o.text)o.text=m[3];hs[m[1]]=o;found=true}})}
    else if(/Precautionary Statement/i.test(n.Name)){sw.forEach(s=>((s.String||'').match(/P\d{3}(?:\+P\d{3})*/g)||[]).forEach(c=>ps.add(c)))}
  });
  if(!found)return null;
  return{pics:pics.sort(),signal,h:Object.values(hs).sort((a,b)=>a.code.localeCompare(b.code)),p:[...ps].sort()};
}
async function pcLookup(ident){
  const enc=encodeURIComponent(ident);
  const idj=await pcGet(`pug/compound/name/${enc}/cids/JSON`);
  const cids=(idj.IdentifierList&&idj.IdentifierList.CID)||[];
  if(!cids.length||!cids[0])throw{nf:true};
  const cid=cids[0];
  const [pr,sy]=await Promise.all([
    pcGet(`pug/compound/cid/${cid}/property/Title,MolecularFormula,MolecularWeight,IUPACName/JSON`).catch(e=>{if(e.nf)return null;throw e}),
    pcGet(`pug/compound/cid/${cid}/synonyms/JSON`).catch(e=>{if(e.nf)return null;throw e})]);
  let ghs=null,ghsErr=false;
  try{const v=await pcGet(`pug_view/data/compound/${cid}/JSON`,true);ghs=parseGhs(v.Record||v)}catch(e){if(e.nf)ghs=null;else ghsErr=true}
  const p=(pr&&pr.PropertyTable&&pr.PropertyTable.Properties&&pr.PropertyTable.Properties[0])||{};
  const syn=((sy&&sy.InformationList&&sy.InformationList.Information&&sy.InformationList.Information[0]&&sy.InformationList.Information[0].Synonym)||[]);
  return{cid,multi:cids.length>1,title:p.Title||ident,formula:p.MolecularFormula||'',mw:p.MolecularWeight||'',iupac:p.IUPACName||'',cas:syn.filter(x=>/^\d{2,7}-\d{2}-\d$/.test(x)&&CASOK(x)).slice(0,4),syn:syn.filter(x=>!/^\d{2,7}-\d{2}-\d$/.test(x)).slice(0,8),ghs,ghsErr,at:new Date().toISOString().slice(0,10),q:ident};
}

/* ---------- 5) روابط الأصل: PubChem مباشر بالـCID، والباقي بحث محصور بنطاق المصدر عن رقم CAS ---------- */
function srcButtons(d,cas){
  const q=encodeURIComponent(cas||d.q||d.title),box=el('div',{className:'srcs'});
  const gs=(label,site,kind)=>el('a',{className:'alt btnlnk',href:'https://www.google.com/search?q='+encodeURIComponent('site:'+site+' '+(cas||d.title)),target:'_blank',rel:'noopener noreferrer',dir:'ltr'},label);
  box.append(el('b',{},P('الأصل الرسمي','Original sources')));
  if(d.cid)box.append(el('a',{className:'alt btnlnk',href:'https://pubchem.ncbi.nlm.nih.gov/compound/'+d.cid,target:'_blank',rel:'noopener noreferrer',dir:'ltr'},P('PubChem: صفحة هذه المادة (مباشر)','PubChem: this substance page (direct)')));
  box.append(
    gs(P('NIOSH Pocket Guide: بحث في المصدر','NIOSH Pocket Guide: search at source'),'cdc.gov/niosh/npg'),
    gs(P('OSHA: بحث في المصدر','OSHA: search at source'),'osha.gov'),
    gs(P('ECHA CHEM: بحث في المصدر (تصنيف أوروبي)','ECHA CHEM: search at source (EU classification)'),'chem.echa.europa.eu'),
    gs(P('CAMEO Chemicals: بحث في المصدر (طوارئ)','CAMEO Chemicals: search at source (emergency)'),'cameochemicals.noaa.gov'),
    gs(P('GESTIS: بحث في المصدر','GESTIS: search at source'),'gestis-database.dguv.de'),
    gs(P('ICSC: بطاقات السلامة الكيميائية الدولية','ICSC: international chemical safety cards'),'chemicalsafety.ilo.org'),
    el('a',{className:'alt btnlnk',href:'https://www.google.com/search?q='+encodeURIComponent((cas||d.title)+' safety data sheet SDS'),target:'_blank',rel:'noopener noreferrer',dir:'ltr'},P('بحث عن نشرة المصنّع SDS (غير موثّق)','Find the manufacturer SDS (not verified)')),
    el('small',{},P('«بحث في المصدر» يفتح نتائج محصورة بموقع الجهة عن هذه المادة، وليس رابطاً مباشراً لصفحة محددة. نتائج البحث الخارجي غير موثّقة داخل التطبيق. نشرة المنتج الذي تستعمله يحصل عليها المورّد.','"Search at source" opens results limited to that authority\'s site for this substance; it is not a direct deep link. External search results are not verified in the app. Your exact product SDS comes from its supplier.')));
  return box;
}

/* ---------- 6) رسم البطاقة ---------- */
const CHEM_DISC=()=>el('p',{className:'note',role:'note'},P('هذه معلومات عامة عن المادة النقية، وليست نشرة بيانات سلامة المصنّع. نشرة المنتج الذي بين يديك تأتي من المورّد وهي المرجع. وغياب تصنيف GHS لا يعني أن المادة آمنة.','This is general information about the pure substance, not a manufacturer safety data sheet. The SDS of your product comes from the supplier and is the reference. A missing GHS classification does not mean the substance is safe.'));
function renderCard(d,cas,note,stale){
  const i=lang==='ar'?0:1,c=el('div',{className:'card chemlive',id:'chemlive'});
  c.append(el('h2',{dir:'auto'},d.title));
  if(stale)c.append(el('p',{className:'note',role:'status'},P('أنت غير متصل بالإنترنت. هذه نسخة محفوظة من تاريخ ','You are offline. This is a saved copy from ')+d.at+P('. حدّثها عند عودة الاتصال.','. Refresh it when you are back online.')));
  if(note)c.append(el('p',{className:'note'},note[i]));
  const row=(k,v)=>v?el('div',{},el('b',{},k+': '),el('bdi',{dir:'ltr'},v)):'';
  c.append(row('CAS',(d.cas&&d.cas.length?d.cas.join(' · '):(cas||''))),row(P('الصيغة','Formula'),d.formula),row(P('الكتلة المولية','Molecular weight'),d.mw),row('IUPAC',d.iupac),row(P('مرادفات','Synonyms'),d.syn.join(' · ')));
  if(d.multi)c.append(el('p',{className:'note'},P('تطابقت عدة مواد مع هذا الاسم. تحقق من الصيغة ورقم CAS قبل الاعتماد.','Several substances matched this name. Check the formula and CAS before relying on it.')));
  c.append(el('h3',{},P('التصنيف والأخطار (GHS)','Classification and hazards (GHS)')));
  const g=d.ghs;
  if(!g){
    c.append(el('p',{role:'status',style:'font-weight:700'},d.ghsErr?P('تعذر جلب التصنيف الآن. أعد المحاولة. هذا لا يعني أن المادة آمنة.','Could not load the classification now. Retry. This does not mean the substance is safe.'):P('لم يُعثر على تصنيف GHS لهذه المادة في مصادر PubChem. هذا لا يعني أنها آمنة؛ راجع نشرة المورّد.','No GHS classification was found for this substance in PubChem sources. This does not mean it is safe; check the supplier SDS.')));
  }else{
    if(g.signal)c.append(el('p',{},el('b',{},P('كلمة التنبيه: ','Signal word: ')),(/danger/i.test(g.signal)?P('خطر','Danger'):/warning/i.test(g.signal)?P('تحذير','Warning'):g.signal)+' ('+g.signal+')'));
    if(g.pics.length){const pr=el('div',{className:'ghsrow'});g.pics.forEach(code=>{const x=GHS.find(y=>y[0]===code);pr.append(el('div',{className:'ghsone'},ghsIcon(code,56),el('small',{},code+' · '+(x?x[1+i]:''))))});c.append(pr,el('small',{},P('رموز توضيحية مبسّطة من Safety Step؛ الرمز الرسمي على نشرة المورّد والملصق. الرموز مجمّعة من مصادر مختلفة.','Simplified illustrations by Safety Step; the official symbol is on the supplier SDS and label. Symbols are merged from different sources.')))}
    if(g.h.length){c.append(el('b',{},P('عبارات الخطر (H):','Hazard statements (H):')));const ul=el('ul',{className:'pts'});g.h.forEach(h=>ul.append(el('li',{},el('bdi',{dir:'ltr'},h.code+(h.pct?` (${h.pct}%)`:'')+': '),lang==='ar'&&HAR[h.code]?HAR[h.code]+' — ':'',el('bdi',{dir:'ltr'},h.text))));c.append(ul);
      if(lang==='ar')c.append(el('small',{},P('الصياغة العربية إرشادية وتحتاج مراجعة مختص؛ النص الإنجليزي من المصدر هو المرجع، والنسبة تعني اتفاق المصادر.','The Arabic wording is indicative and needs expert review; the English source text is the reference, and the percentage is source agreement.')))}
    if(g.p.length)c.append(el('p',{},el('b',{},P('رموز عبارات الاحتياط (P): ','Precautionary statement codes (P): ')),el('bdi',{dir:'ltr'},g.p.join(', '))),el('small',{},P('نصوص P الكاملة في نشرة المورّد أو صفحة PubChem.','Full P statement text is in the supplier SDS or the PubChem page.')));
  }
  c.append(el('small',{},P('المصدر: PubChem (NCBI/NLM) · تاريخ الاسترجاع: ','Source: PubChem (NCBI/NLM) · retrieved: ')+d.at+P(' · تُعرض مؤقتاً مع نسب المصدر ولا نخزّن نشرات المصنّعين.',' · shown transiently with source attribution; we do not store manufacturer SDS.')),CHEM_DISC(),srcButtons(d,cas),
    el('button',{className:'alt noprint',onclick:()=>print()},P('طباعة البطاقة','Print card')));
  return c;
}
function notFoundBox(q){
  const i=lang==='ar'?0:1;
  return el('div',{className:'card',id:'chemlive',role:'status'},el('b',{},P('لم نجد هذه المادة','We could not find this substance')),
    el('p',{},P('جرّب الاسم الإنجليزي أو رقم CAS، أو اكتب الاسم الكيميائي بدل الشعبي. لا يوجد في التطبيق معلومات موثقة عن «','Try the English name or the CAS number, or the chemical name instead of the colloquial one. The app has no verified information about "')+q+P('».','".')),
    el('b',{},P('بحث عام (غير موثّق داخل التطبيق):','General search (not verified in the app):')),
    el('a',{className:'alt btnlnk',href:'https://pubchem.ncbi.nlm.nih.gov/#query='+encodeURIComponent(q),target:'_blank',rel:'noopener noreferrer',dir:'ltr'},P('PubChem: بحث بهذا الاسم','PubChem: search this name')),
    el('a',{className:'alt btnlnk',href:'https://www.google.com/search?q='+encodeURIComponent(q+' safety data sheet SDS'),target:'_blank',rel:'noopener noreferrer',dir:'ltr'},P('بحث عن SDS (نتائج غير موثّقة)','SDS search (unverified results)')),
    el('span',{className:'badge'},P('غير موثّق','Not verified')),CHEM_DISC());
}
function stateBox(kind,retry){
  const m={busy:[P('الخدمة مشغولة الآن (PubChem حدّت الطلبات). انتظر لحظات ثم أعد المحاولة.','The service is busy (PubChem limited requests). Wait a moment and retry.'),'busy'],
    off:[P('لا يوجد اتصال بالإنترنت، ولا توجد نسخة محفوظة لهذه المادة. اتصل بالشبكة وأعد المحاولة. يمكنك الاطلاع على المواد الـ15 المضافة في التطبيق دون إنترنت.','No internet connection and no saved copy of this substance. Connect and retry. The 15 chemicals added in the app work offline.'),'off'],
    err:[P('تعذر الوصول إلى مصدر المعلومات. أعد المحاولة بعد قليل.','Could not reach the information source. Please try again shortly.'),'err']}[kind];
  const b=el('div',{className:'card',id:'chemlive',role:'status'},el('b',{},m[0]));
  if(retry)b.append(el('button',{className:'alt',onclick:retry},P('إعادة المحاولة','Retry')));
  return b;
}
let LOOKSEQ=0;
async function liveLookup(ident,box,label,note){
  const seq=++LOOKSEQ,key=norm(ident);
  box.replaceChildren(el('p',{className:'note',role:'status','aria-live':'polite',id:'chemlive'},P('جارٍ جلب معلومات «','Fetching information for "')+(label||ident)+P('» من PubChem…','" from PubChem…')));
  const casv=/^\d{2,7}-\d{2}-\d$/.test(ident.trim())?ident.trim():((chemDict(ident).cands[0]||{}).cas);
  try{
    const d=await pcLookup(ident.trim());if(seq!==LOOKSEQ)return;
    cachePut(key,d);box.replaceChildren(renderCard(d,casv,note));
  }catch(e){
    if(seq!==LOOKSEQ)return;
    if(e&&e.nf){box.replaceChildren(notFoundBox(label||ident))}
    else{
      const cd=cacheGet(key);
      if(cd&&e&&e.net)box.replaceChildren(renderCard(cd,casv,note,true));
      else box.replaceChildren(stateBox(e&&e.busy?'busy':(e&&e.net?'off':'err'),()=>liveLookup(ident,box,label,note)));
    }
  }
}
/* واجهة بحث عامة تُستدعى من شاشة SDS */
function chemFinder(raw,box){
  const i=lang==='ar'?0:1,qv=(raw||'').trim(),out=el('div',{});
  if(!qv)return out;
  const isCas=/^\d{2,7}-\d{2}-\d$/.test(qv);
  if(/^[\d-]+$/.test(qv)&&qv.includes('-')&&!isCas){out.append(el('p',{className:'note',role:'alert'},P('رقم CAS غير مكتمل أو غير صحيح. الصيغة مثل 67-64-1.','The CAS number is incomplete or invalid. The format is like 67-64-1.')));return out}
  if(isCas&&!CASOK(qv)){out.append(el('p',{className:'note',role:'alert'},P('رقم CAS هذا غير صحيح (رقم التحقق لا يطابق). تأكد من كتابته.','This CAS number is invalid (the check digit does not match). Please check it.')));return out}
  const D=chemDict(qv);
  D.groups.forEach(g=>{
    out.append(el('div',{className:'card'},el('b',{},P('هل تقصد؟ اختر المادة','Which one do you mean? Choose')),el('p',{},g.msg[i]),
      ...g.amb.map(c=>{const e=chemByCas(c);return e?el('button',{className:'alt',onclick:()=>liveLookup(c,box,e.en,e.note)},el('b',{dir:'auto'},e.en),el('br'),el('small',{},e.a.split('|')[0]+' · CAS '+c)):null}).filter(Boolean)));
  });
  if(D.cands.length&&!D.groups.length){
    out.append(el('div',{className:'card'},el('b',{},P('مواد مطابقة في قاموس Safety Step','Matches in the Safety Step dictionary')),
      ...D.cands.map(e=>el('button',{className:'alt',onclick:()=>liveLookup(e.cas,box,e.en,e.note)},el('b',{dir:'auto'},e.en),el('br'),el('small',{},e.a.split('|')[0]+' · CAS '+e.cas)))));
  }
  out.append(el('button',{id:'chemgo',onclick:()=>liveLookup(qv,box,qv)},P('عرض معلومات هذه المادة من PubChem: «','Show information for this substance from PubChem: "')+qv+'»'));
  return out;
}
/* أقسام الـ16 وبطاقات GHS وقوائم الفحص */
const SEC16=[
 ['التعريف','Identification','اسم المنتج والمورّد ورقم الطوارئ والاستخدام الموصى به.','Product name, supplier, emergency number and recommended use.','تأكد أن الاسم يطابق العبوة وأن رقم الطوارئ يعمل.','Check the name matches the container and the emergency number works.'],
 ['تعريف الأخطار','Hazard(s) identification','التصنيف وكلمة التنبيه والرموز وعبارات الخطر والاحتياط.','Classification, signal word, pictograms, hazard and precautionary statements.','اقرأه أولاً؛ هو ملخص خطر المنتج.','Read this first; it summarises the product hazard.'],
 ['التركيب والمكونات','Composition / information on ingredients','المكونات الخطرة وتراكيزها أو نطاقاتها وأرقام CAS.','Hazardous ingredients, their concentrations or ranges, and CAS numbers.','استعمل CAS للبحث عن المكوّن في هذا التطبيق.','Use CAS to look the ingredient up in this app.'],
 ['الإسعافات الأولية','First-aid measures','ماذا تفعل عند ملامسة الجلد أو العين أو الاستنشاق أو الابتلاع.','What to do after skin or eye contact, inhalation or swallowing.','اعرف مكان محطة غسل العين قبل بدء العمل.','Know where the eyewash station is before starting.'],
 ['مكافحة الحريق','Fire-fighting measures','وسائل الإطفاء المناسبة والممنوعة، وأخطار النواتج، وتوصيات رجال الإطفاء.','Suitable and unsuitable extinguishing media, combustion hazards, firefighter advice.','لا تستعمل الماء حيث يمنعه القسم.','Do not use water where this section prohibits it.'],
 ['إجراءات التسرب العرضي','Accidental release measures','الاحتياطات الشخصية والاحتواء والتنظيف.','Personal precautions, containment and clean-up.','جهّز المواد الماصة والمهمات قبل أن يحدث تسرب.','Prepare absorbents and PPE before a spill happens.'],
 ['المناولة والتخزين','Handling and storage','احتياطات المناولة الآمنة وشروط التخزين وعدم التوافق.','Safe handling precautions, storage conditions and incompatibilities.','لا تخزّن المواد غير المتوافقة معاً.','Never store incompatible materials together.'],
 ['ضوابط التعرض والوقاية الشخصية','Exposure controls / personal protection','حدود التعرض والضوابط الهندسية ومهمات الوقاية الموصى بها.','Exposure limits, engineering controls and recommended PPE.','حدود التعرض تختلف بين الجهات والدول؛ اعتمد ما يسري عليك.','Exposure limits differ between authorities and countries; use what applies to you.'],
 ['الخواص الفيزيائية والكيميائية','Physical and chemical properties','الحالة والمظهر ونقطة الوميض والغليان والكثافة والـpH وغيرها.','State, appearance, flash point, boiling point, density, pH and others.','نقطة الوميض المنخفضة تعني خطر اشتعال عند حرارة الغرفة.','A low flash point means an ignition hazard at room temperature.'],
 ['الثبات والتفاعلية','Stability and reactivity','الظروف والمواد التي يجب تجنبها ونواتج التحلل الخطرة.','Conditions and materials to avoid and hazardous decomposition products.','يحدد ما لا يجوز خلطه بها.','It tells you what must not be mixed with it.'],
 ['المعلومات السمية','Toxicological information','طرق التعرض والتأثيرات الصحية الحادة والمزمنة.','Routes of exposure and acute and chronic health effects.','يشرح أعراض التعرض لتتعرف عليها مبكراً.','It explains exposure symptoms so you can recognise them early.'],
 ['المعلومات البيئية','Ecological information','السمية للحياة المائية والثبات في البيئة.','Aquatic toxicity and persistence in the environment.','مهم لقرار التصريف والتخلص. وقد لا يكون إلزامياً في كل نظام.','Important for discharge and disposal decisions; may not be mandatory under every system.'],
 ['اعتبارات التخلص','Disposal considerations','طرق التخلص الآمن من المادة والعبوات الملوثة.','Safe disposal methods for the substance and contaminated packaging.','لا تصرف المواد الكيميائية في المجاري إلا إذا سمح بذلك صراحة.','Do not discharge chemicals to drains unless explicitly allowed.'],
 ['معلومات النقل','Transport information','رقم UN والاسم الشحني وصنف الخطر ومجموعة التعبئة.','UN number, shipping name, hazard class and packing group.','يلزم عند الشحن والنقل بين المواقع.','Needed for shipping and transport between sites.'],
 ['المعلومات التنظيمية','Regulatory information','الأنظمة واللوائح الخاصة بالمادة في بلد الإعداد.','Regulations specific to the substance in the country of preparation.','قد لا تغطي أنظمة بلدك؛ تحقق محلياً.','It may not cover your country; verify locally.'],
 ['معلومات أخرى','Other information','تاريخ الإعداد والمراجعة والمراجع وإخلاء المسؤولية.','Preparation and revision dates, references and disclaimers.','انتبه لتاريخ المراجعة: النشرة القديمة قد لا تعكس التصنيف الحالي.','Watch the revision date: an old SDS may not reflect the current classification.']
];
H.sds16=function(){
  const i=lang==='ar'?0:1;
  app.append(back(['sds'],P('رجوع لـ SDS','Back to SDS')),el('h1',{},P('أقسام نشرة بيانات السلامة الستة عشر','The 16 sections of a safety data sheet')),
    el('p',{className:'note'},P('الترتيب الموحّد المتفق عليه في النظام المنسق عالمياً (GHS). هذا دليل قراءة بصياغتنا، وليس نشرة مصنّع.','The standard order agreed in the Globally Harmonized System (GHS). A reading guide in our own words, not a manufacturer SDS.')));
  SEC16.forEach((s,n)=>app.append(el('div',{className:'card',id:'sec'+(n+1)},el('b',{},`${n+1}. ${s[i]}`),el('p',{},s[2+i]),el('small',{},P('نصيحة: ','Tip: ')+s[4+i]))));
  app.append(el('button',{className:'alt noprint',onclick:()=>go('ghs9')},P('بطاقات رموز GHS التسعة','The nine GHS pictogram cards')),el('button',{className:'alt noprint',onclick:()=>go('chemchk')},P('قوائم فحص كيميائية','Chemical checklists')));
};
H.ghs9=function(){
  const i=lang==='ar'?0:1;
  app.append(back(['sds'],P('رجوع لـ SDS','Back to SDS')),el('h1',{},P('رموز GHS التسعة','The nine GHS pictograms')),
    el('p',{className:'note'},P('رسوم توضيحية مبسّطة من Safety Step لتعلّم المعنى. الرمز الرسمي موجود على الملصق ونشرة المورّد.','Simplified illustrations by Safety Step for learning the meaning. The official symbol is on the label and supplier SDS.')));
  GHS.forEach(g=>app.append(el('div',{className:'card ghscard',id:g[0]},el('div',{className:'ghsrow'},ghsIcon(g[0],72),el('div',{},el('b',{},g[0]+' · '+g[1+i]),el('p',{},g[3+i]))),el('small',{},P('ماذا تفعل: ','What to do: ')+g[5+i]))));
};
const CHK=[
 ['recv','استلام المواد الكيميائية','Receiving chemicals',['العبوة سليمة بلا تسرب أو تشوه','الملصق مقروء ويطابق المنتج المطلوب','نشرة بيانات السلامة (SDS) مستلمة أو متاحة','المادة محفوظة في مكان استلام مخصص وليس في الممر','وزن/كمية العبوات تطابق مستند التسليم','المواد غير المتوافقة لم تُفرّغ معاً'],['Containers intact, no leaks or distortion','Label legible and matches the ordered product','SDS received or available','Material placed in a designated receiving area, not a walkway','Quantity matches the delivery note','Incompatible materials were not unloaded together']],
 ['store','التخزين','Storage',['منطقة التخزين مظللة ومهوّاة وبعيدة عن الحرارة','الأحماض بعيدة عن القواعد والمؤكسدات بعيدة عن القابلة للاشتعال','حاوية احتواء ثانوية تحت السوائل الخطرة','لافتات وملصقات واضحة على الرفوف والعبوات','إطفاء حريق مناسب ومحطة غسل عين قريبة','لا تخزين على الأرض أو فوق مستوى الكتف للمواد الخطرة'],['Storage area shaded, ventilated, away from heat','Acids apart from bases; oxidisers apart from flammables','Secondary containment under hazardous liquids','Clear signs and labels on shelves and containers','Suitable extinguisher and eyewash nearby','No floor storage or above shoulder height for hazardous items']],
 ['handle','المناولة والتحويل','Handling and decanting',['قرأت نشرة المادة قبل الاستخدام','مهمات الوقاية المطلوبة متوفرة وبحالة جيدة','العبوة الصغيرة المحوَّل إليها موسومة بالاسم والخطر','التهوية أو الشفط الموضعي يعمل','استعمل قمعاً أو مضخة وأتممت التأريض للسوائل القابلة للاشتعال','لا أطعمة ولا مشروبات في منطقة العمل'],['Read the SDS before use','Required PPE available and in good condition','Decanted container labelled with name and hazard','Ventilation or local exhaust is working','Funnel or pump used and bonding done for flammable liquids','No food or drink in the work area']],
 ['label','التوسيم','Labelling',['اسم المادة مكتوب بوضوح','رمز الخطر وكلمة التنبيه ظاهران','تاريخ الفتح أو التحضير مكتوب عند الحاجة','لا عبوات مشروبات أو أوعية بدون ملصق','الملصق محمي من التلف والبلل','الملصقات الأصلية لم تُزل ولم تُغطَّ'],['Substance name clearly written','Hazard pictogram and signal word visible','Open or preparation date written where needed','No drink bottles or unlabelled containers','Label protected from damage and moisture','Original labels not removed or covered']],
 ['spill','جاهزية التسرب والطوارئ','Spill and emergency readiness',['عدة تسرب مناسبة لنوع المواد قريبة ومكتملة','الجميع يعرف نقطة التجمع ومخرج الطوارئ','رقم الطوارئ وجهات الإبلاغ معلّقة','محطة غسل العين تعمل وتُفحص دورياً','مسؤول واضح لإعطاء الأمر عند التسرب','سجل تدريب العاملين على الاستجابة محدّث'],['Spill kit suited to the materials is nearby and complete','Everyone knows the assembly point and emergency exit','Emergency number and reporting contacts are posted','Eyewash station works and is checked regularly','A clear person to give orders in a spill','Staff response training record is up to date']]
];
H.chemchk=function(){
  const i=lang==='ar'?0:1,S=load('chemchk',{});
  app.append(back(['sds'],P('رجوع لـ SDS','Back to SDS')),el('h1',{},P('قوائم فحص كيميائية','Chemical checklists')),
    el('p',{className:'note'},P('قوائم عامة من إعداد Safety Step للتوعية. عدّلها حسب إجراءات جهتك.','General awareness checklists by Safety Step. Adapt them to your organisation procedures.')));
  CHK.forEach(c=>{
    const card=el('div',{className:'card',id:'chk-'+c[0]}),cnt=el('small',{});
    const upd=()=>{const n=c[3].filter((_,k)=>S[c[0]+k]).length;cnt.textContent=P(`المنجز ${n} من ${c[3].length}`,`Done ${n} of ${c[3].length}`)};
    card.append(el('b',{},c[1+i]));
    c[3+i].forEach((t,k)=>card.append(el('label',{className:'chk'},el('input',{type:'checkbox',checked:!!S[c[0]+k],onchange:e=>{S[c[0]+k]=e.target.checked;save('chemchk',S);upd()}}),' '+t)));
    card.append(cnt);upd();app.append(card);
  });
  app.append(el('button',{className:'noprint',onclick:()=>print()},P('طباعة القوائم','Print the checklists')));
};
