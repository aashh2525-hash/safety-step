// الرئيسية الجديدة + مركز المعرفة: البيئة، SDS، الأدوات، البحث الموحد، الإعدادات
// ملاحظة: المحتوى هنا تعليمي بصياغتنا. لا نسخ لنصوص معايير أو نماذج جهات أخرى، ولا أرقام بنود أو تواريخ غير موثقة.
const H={};
const P=(a,e)=>lang==='ar'?a:e;
const norm=s=>String(s==null?'':s).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim();
const ic=d=>{const s=document.createElement('span');s.innerHTML='<svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';s.style.display='flex';return s};
const IC={
  conv:'<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  home:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
  train:'<path d="M3 7l9-4 9 4-9 4z"/><path d="M7 9.5V15c0 1.5 2.2 3 5 3s5-1.5 5-3V9.5"/>',
  search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
  cert:'<circle cx="12" cy="9" r="5"/><path d="M9 13.5L8 21l4-2 4 2-1-7.5"/>',
  std:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h5"/>',
  env:'<path d="M5 19c0-8 5-13 15-14 0 10-5 15-13 15"/><path d="M5 19c2-5 5-8 9-10"/>',
  sds:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/><path d="M8 15h8"/>',
  tools:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
  tip:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>'
};
const back=(to,label)=>{const b=el('button',{className:'alt noprint',onclick:()=>go(...to)},label||P('رجوع','Back'));return b};
const tag=(cls,txt)=>el('span',{className:'badge '+cls},txt);
const link=(href,txt)=>{const a=el('a',{href,target:'_blank',rel:'noopener noreferrer',className:'lnk',dir:'ltr'},txt);return a};

/* ---------- بيانات المراجع: النوع والرقم مشتقان من البيانات الموجودة ---------- */
const RT={reg:['متطلب تنظيمي','Regulatory requirement'],guide:['إرشاد رسمي','Official guidance'],std:['معيار دولي (مدفوع: رابط ومعلومات فقط)','International standard (paid: link and info only)'],edu:['مرجع تعليمي (صفحة تعريفية)','Educational reference (introductory page)']};
const RTS={reg:['تنظيمي','Regulatory'],guide:['إرشاد','Guidance'],std:['معيار دولي','Standard'],edu:['تعليمي','Educational']};
function rtype(r){
  if(r.type)return r.type;
  const u=r.url;
  if(r.org==='ISO')return 'std';
  if(r.org==='NEBOSH')return 'edu';
  if(/laws-regs\/regulations/.test(u)||/manshurat/.test(u)||/hrsd\.gov\.sa\/care/.test(u))return 'reg';
  return 'guide';
}
function rnum(r){
  if(r.no)return r.no;
  let m=r.url.match(/standardnumber\/(\d+)\/([\d.]+)/);if(m)return '29 CFR '+m[2];
  m=r.en.match(/OSHA \d{4}/);if(m)return m[0];
  m=r.en.match(/ISO \d+:\d{4}/);if(m)return m[0];
  m=r.en.match(/Law No\. \d+ of \d{4}/);if(m)return m[0];
  return '';
}
const TOPIC_NAME={fire:['الحريق','Fire'],electrical:['الكهرباء','Electrical'],height:['العمل على ارتفاعات والسقالات','Work at height and scaffolding'],health:['الصحة المهنية','Occupational health'],lifting:['الرفع','Lifting'],emergency:['الطوارئ','Emergency'],general:['عام','General'],excavation:['الحفريات','Excavation'],confined:['الأماكن المغلقة','Confined spaces'],hotwork:['الأعمال الساخنة واللحام','Hot work and welding'],ppe:['معدات الوقاية والحماية التنفسية','PPE and respiratory protection'],machine:['وقايات الآلات','Machine guarding'],noise:['الضوضاء','Noise'],chemical:['السلامة الكيميائية','Chemical safety'],risk:['تقييم المخاطر','Risk assessment'],loto:['عزل الطاقة (LOTO)','Energy isolation (LOTO)']};

/* ---------- البيئة: 3 مواضيع كاملة في هذا الإصدار ---------- */
const TOPICS=[
{id:'mgmt',ar:'الإدارة البيئية (ISO 14001)',en:'Environmental management (ISO 14001)',
 d:['الإدارة البيئية أسلوب منظم تتحكم به المنظمة في أثر أنشطتها على البيئة وتحسّنه باستمرار. المعيار الدولي ISO 14001 يصف نظام إدارة بيئية يقوم على دورة: خطّط، نفّذ، افحص، حسّن.','Environmental management is an organised way for an organisation to control and keep improving the effect of its activities on the environment. The international standard ISO 14001 describes a management system built on the cycle: plan, do, check, act.'],
 why:['يقلل المخالفات والغرامات والتوقف، ويخفض الهدر والتكاليف، ويحمي المجتمع المحيط بالموقع.','It reduces violations, fines and stoppages, cuts waste and cost, and protects the community around the site.'],
 risks:[['عدم تحديد الجوانب البيئية للأنشطة (غبار، ضوضاء، مخلفات، وقود، مياه).','Environmental aspects of activities not identified (dust, noise, waste, fuel, water).'],['العمل بدون تصريح أو مخالفة شروطه.','Working without a permit, or breaking its conditions.'],['سجلات ناقصة تعجز عن إثبات الالتزام.','Incomplete records that cannot prove compliance.'],['مسؤوليات غير واضحة وتدريب غير كافٍ.','Unclear responsibilities and too little training.']],
 ctl:[['سياسة بيئية معلنة ومفهومة للعاملين.','A policy the workforce can see and understand.'],['سجل للجوانب والتأثيرات البيئية يُراجَع عند تغيّر العمل.','A register of aspects and impacts, reviewed when the work changes.'],['قائمة بالالتزامات القانونية والتصاريح المنطبقة وتاريخ تجديدها.','A list of applicable legal duties and permits, with renewal dates.'],['أهداف وبرامج قابلة للقياس ومسؤول عن كل برنامج.','Measurable objectives and programmes, each with an owner.'],['رقابة تشغيلية وتدريب ورصد وقياس.','Operational controls, training, monitoring and measurement.'],['تدقيق داخلي ومراجعة إدارية وإجراءات تصحيحية موثقة.','Internal audit, management review and documented corrective actions.']],
 ex:[['موقع إنشاءات: سجل الجوانب يشمل غبار الحفر، ضوضاء المعدات، الديزل، ومياه الغسيل، مع مسؤول عن كل بند.','Construction site: the aspects register covers excavation dust, plant noise, diesel and wash water, each with an owner.'],['تتبع تاريخ انتهاء تصريح التخلص من المخلفات قبل موعده بوقت كافٍ.','Tracking a waste-disposal permit expiry well before it falls due.']],
 resp:[['تحديث سجل الجوانب والالتزامات.','Keep the aspects and obligations registers up to date.'],['التفتيش الدوري وتوثيق الملاحظات ومتابعة إغلاقها.','Inspect regularly, record findings and follow them to closure.'],['إبلاغ الإدارة فوراً بأي حادث بيئي أو مخالفة.','Report any environmental incident or breach to management at once.']],
 chk:[['هل السياسة البيئية معلنة؟','Is the environmental policy displayed?'],['هل سجل الجوانب والتأثيرات محدّث؟','Is the aspects and impacts register current?'],['هل التصاريح سارية ومعروف موعد تجديدها؟','Are permits valid with renewal dates known?'],['هل يوجد مسؤول لكل هدف بيئي؟','Does each objective have an owner?'],['هل الإجراءات التصحيحية مفتوحة أو مغلقة بتاريخ؟','Are corrective actions open or closed, with dates?']],
 refs:[['وزارة البيئة والمياه والزراعة (MEWA)','Ministry of Environment, Water and Agriculture (MEWA)','https://www.mewa.gov.sa']],
 forms:[],chems:[]},
{id:'waste',ar:'إدارة المخلفات',en:'Waste management',
 d:['إدارة المخلفات هي التحكم في المخلفات منذ نشأتها وحتى التخلص النهائي منها بطريقة آمنة وقانونية. الأفضلية: امنع، قلّل، أعد الاستخدام، أعد التدوير، ثم تخلّص.','Waste management means controlling waste from the moment it is produced until its final, safe and lawful disposal. Order of preference: prevent, reduce, reuse, recycle, then dispose.'],
 why:['المخلفات الخطرة قد تسبب حرائق وتلوث تربة ومياه وإصابات، والتخلص غير القانوني يعرّض المنظمة للمساءلة.','Hazardous waste can cause fires, soil and water pollution and injuries, and unlawful disposal exposes the organisation to liability.'],
 risks:[['خلط مخلفات خطرة بعادية فيصبح الكل خطراً.','Mixing hazardous and ordinary waste makes all of it hazardous.'],['تخزين في عبوات غير مناسبة أو بدون ملصقات.','Storage in unsuitable or unlabelled containers.'],['تسرب إلى مصارف أو تربة.','Leaks to drains or soil.'],['التسليم لناقل أو منشأة غير مرخصة.','Handing waste to an unlicensed carrier or facility.'],['حرق المخلفات أو رميها عشوائياً.','Burning or dumping waste.']],
 ctl:[['الفرز من المصدر بحاويات مميزة وواضحة.','Segregate at source in distinct, clearly marked bins.'],['عبوات متوافقة ومغلقة وعليها اسم المادة وتاريخ البدء بالتجميع.','Compatible, closed containers labelled with the material and start date.'],['حاويات احتواء ثانوي وبعيداً عن المصارف وعن الشمس والحرارة.','Secondary containment, away from drains, sun and heat.'],['التعامل مع ناقلين ومنشآت مرخصة فقط، والاحتفاظ بمستندات التسليم.','Use licensed carriers and facilities only, and keep handover records.'],['سجل مخلفات يوضح النوع والكمية والتاريخ والجهة المستلمة.','A waste register: type, quantity, date and receiving party.'],['ممنوع الحرق والدفن العشوائي والتصريف في المصارف.','No burning, uncontrolled burying or draining.']],
 ex:[['موقع إنشاءات: حاويات منفصلة للخشب والحديد والخرسانة والمخلفات الخطرة (زيوت، بويات، مذيبات)، ومنطقة مغطاة للخطرة.','Construction site: separate skips for timber, steel, concrete and hazardous waste (oils, paints, solvents), with a covered hazardous area.'],['عبوات المواد الكيميائية الفارغة تُعامل كمخلفات خطرة ما لم تُنظّف بإجراء معتمد.','Empty chemical containers are treated as hazardous waste unless cleaned by an approved method.']],
 resp:[['تحديد أنواع المخلفات وتصنيفها.','Identify and classify the waste streams.'],['التأكد من ترخيص الناقل والمنشأة قبل أول تسليم.','Check carrier and facility licences before the first handover.'],['مراجعة سجل المخلفات والمخزن شهرياً على الأقل.','Review the register and storage area at least monthly.']],
 chk:[['هل الحاويات مميزة ومغلقة؟','Are bins distinct and closed?'],['هل الملصقات واضحة وتحمل التاريخ؟','Are labels clear and dated?'],['هل يوجد احتواء ثانوي؟','Is there secondary containment?'],['هل الناقل والمنشأة مرخصان؟','Are the carrier and facility licensed?'],['هل السجل مكتمل ومحدّث؟','Is the register complete and current?']],
 refs:[['US EPA: قانون المحافظة على الموارد واستردادها (RCRA)','US EPA: Resource Conservation and Recovery Act (RCRA)','https://www.epa.gov/rcra'],['وزارة البيئة والمياه والزراعة (MEWA)','Ministry of Environment, Water and Agriculture (MEWA)','https://www.mewa.gov.sa']],
 forms:[],chems:['acetone','sulfuric','hypochlorite']},
{id:'spill',ar:'التسربات والطوارئ البيئية',en:'Environmental emergency and spill response',
 d:['التسرب هو انسكاب مادة (كيميائية أو زيت أو وقود) خارج الاحتواء المقصود. الاستجابة تتبع ترتيباً ثابتاً: سلامة الأشخاص، تنبيه، إيقاف المصدر إن كان آمناً، احتواء، تنظيف، إبلاغ.','A spill is a material (chemical, oil or fuel) escaping its intended containment. Response follows a fixed order: people first, raise the alarm, stop the source if safe, contain, clean up, report.'],
 why:['ثوانٍ قليلة في الاحتواء تمنع وصول المادة إلى المصارف والتربة والمياه، وتحمي العاملين من التعرض والحريق.','A few seconds spent containing a spill stop it reaching drains, soil and water, and protect workers from exposure and fire.'],
 risks:[['وصول المادة إلى مصرف أو مجرى مائي أو تربة.','The material reaching a drain, watercourse or soil.'],['تعرض العاملين لأبخرة أو ملامسة.','Workers exposed to vapour or contact.'],['حريق أو انفجار عند وجود مواد قابلة للاشتعال.','Fire or explosion with flammable materials.'],['اختلاط مواد غير متوافقة أثناء التنظيف.','Incompatible materials mixing during clean-up.']],
 ctl:[['قبل العمل: اعرف المادة وراجع نشرة بيانات السلامة (SDS) من المصنّع.','Before work: know the material and read the manufacturer SDS.'],['تخزين وتحميل وتفريغ داخل احتواء ثانوي أو صواني تنقيط.','Store, load and unload inside secondary containment or drip trays.'],['طقم تسرب مناسب للمادة قريب من الموقع، وعاملون مدربون عليه.','A spill kit suited to the material near the work, and trained people.'],['إجراء تزويد المعدات بالوقود بوجود مراقب وبعيداً عن المصارف.','Refuelling with an observer and away from drains.'],['تمرين طوارئ بيئي دوري وتوثيق الدروس.','Regular environmental emergency drills, with lessons recorded.']],
 ex:[['تسرب ديزل أثناء تعبئة مولد: إيقاف التعبئة، سد المصرف القريب، وضع مادة ماصة، جمع المادة الملوثة في عبوة مغلقة كمخلفات خطرة، ثم الإبلاغ.','Diesel spill while filling a generator: stop filling, block the nearby drain, apply absorbent, collect contaminated material in a closed container as hazardous waste, then report.']],
 resp:[['وجود خطة استجابة مكتوبة وأطقم تسرب مكتملة.','Keep a written response plan and stocked spill kits.'],['التحقيق في كل تسرب وتوثيق السبب والإجراء التصحيحي.','Investigate every spill; record the cause and corrective action.'],['الإبلاغ للجهة المختصة عند اشتراط ذلك في التصريح أو النظام.','Notify the competent authority where the permit or regulation requires it.']],
 chk:[['هل يعرف العاملون موقع طقم التسرب ومن يتصلون به؟','Do workers know where the spill kit is and who to call?'],['هل الطقم مكتمل وصالح للمادة؟','Is the kit complete and suitable for the material?'],['هل المصارف القريبة محمية أو معلومة؟','Are nearby drains protected or identified?'],['هل أُجري تمرين خلال آخر 12 شهراً؟','Has a drill been held in the last 12 months?']],
 refs:[['US EPA: الاستجابة للطوارئ','US EPA: Emergency response','https://www.epa.gov/emergency-response'],['كتيب OSHA 3088: التخطيط لطوارئ مكان العمل والإخلاء','OSHA 3088: Planning for workplace emergencies and evacuations','https://www.osha.gov/sites/default/files/publications/OSHA3088.pdf']],
 forms:[],chems:['acetone','sulfuric','hypochlorite']}
];

/* ---------- SDS والسلامة الكيميائية: ملخصات بصياغتنا، ليست نشرات مصنّعين ---------- */
const CHEMS=[
{id:'acetone',ar:'الأسيتون',en:'Acetone',cas:'67-64-1',syn:'اسيتون propanone dimethyl ketone بروبانون',
 cls:['سائل شديد الاشتعال (H225)، تهيج شديد للعين (H319)، قد يسبب نعاساً أو دواراً (H336)','Highly flammable liquid (H225), serious eye irritation (H319), may cause drowsiness or dizziness (H336)'],
 haz:['سائل وأبخرة شديدة الاشتعال، والأبخرة أثقل من الهواء وقد تنتقل لمصدر اشتعال بعيد. تهيّج العين، وتسبب نعاساً. تكرار ملامسة الجلد يجفّفه.','Highly flammable liquid and vapour; vapour is heavier than air and can travel to a distant ignition source. Irritates the eyes and causes drowsiness. Repeated skin contact dries the skin.'],
 ppe:['نظارات واقية من الرذاذ، وقفازات مقاومة للأسيتون وفق جدول مقاومة صانع القفاز (النتريل لا يناسب الملامسة الطويلة)، وتهوية جيدة.','Splash goggles, gloves rated for acetone per the glove maker chart (nitrile is not suitable for long contact), and good ventilation.'],
 fa:['العين: اشطف بالماء عدة دقائق مع إزالة العدسات. الاستنشاق: انقل لهواء نقي. الجلد: اغسل بالماء والصابون. البلع: اشطف الفم ولا تحرّض على القيء، واطلب مساعدة طبية.','Eyes: rinse with water for several minutes, removing contact lenses. Inhaled: move to fresh air. Skin: wash with soap and water. Swallowed: rinse mouth, do not induce vomiting, get medical help.'],
 fire:['استخدم رغوة مقاومة للكحول أو مسحوقاً جافاً أو ثاني أكسيد الكربون، وبرّد العبوات برذاذ الماء من مسافة آمنة.','Use alcohol-resistant foam, dry powder or CO2; cool containers with water spray from a safe distance.'],
 rel:['أزل مصادر الاشتعال وهوِّ المكان، واستخدم أدوات لا تُحدث شرراً، وامتص بمادة خاملة، وامنع وصوله للمصارف.','Remove ignition sources, ventilate, use spark-free tools, absorb with inert material and keep it out of drains.'],
 hs:['خزّنه في مكان بارد جيد التهوية بعيداً عن الحرارة والشرر والمؤكسدات، وبعبوات مغلقة، مع وصلات تأريض أثناء النقل بين العبوات.','Store cool and well ventilated, away from heat, sparks and oxidisers, in closed containers, with bonding and earthing during transfers.'],
 env:['يتبخر بسرعة ويضيف مركبات عضوية متطايرة للهواء. لا يُصرَّف في المصارف، وتُعامل المخلفات الملوثة به كمخلفات خطرة.','It evaporates quickly and adds volatile organic compounds to the air. Do not drain it; treat contaminated waste as hazardous.'],
 pc:'https://pubchem.ncbi.nlm.nih.gov/compound/Acetone'},
{id:'sulfuric',ar:'حمض الكبريتيك',en:'Sulfuric acid',cas:'7664-93-9',syn:'sulphuric acid كبريتيك oil of vitriol',
 cls:['يسبب حروقاً جلدية شديدة وتلفاً للعين (H314)، وقد يكون أكّالاً للمعادن (H290). التصنيف يختلف حسب التركيز','Causes severe skin burns and eye damage (H314); may be corrosive to metals (H290). Classification depends on concentration'],
 haz:['أكّال للجلد والعين والمجاري التنفسية. يتفاعل مع المعادن فيُنتج هيدروجيناً قابلاً للاشتعال. التخفيف يولّد حرارة شديدة.','Corrosive to skin, eyes and airways. Reacts with metals giving off flammable hydrogen. Dilution generates strong heat.'],
 ppe:['واقي وجه مع نظارات محكمة، وقفازات ومئزر وحذاء مقاومة للأحماض.','Face shield with sealed goggles, and acid-resistant gloves, apron and boots.'],
 fa:['اشطف الجلد والعين فوراً بكميات كبيرة من الماء لمدة طويلة (راجع النشرة الأصلية للمدة)، وانزع الملابس الملوثة، واطلب مساعدة طبية عاجلة. لا تحرّض على القيء عند البلع.','Flush skin and eyes at once with plenty of water for a prolonged time (see the original SDS for the time), remove contaminated clothing and get urgent medical help. Do not induce vomiting if swallowed.'],
 fire:['غير قابل للاشتعال، لكنه يشجع الحريق مع بعض المواد ويُنتج هيدروجين مع المعادن. اختر وسيلة الإطفاء المناسبة للمحيط، وتجنب تيار الماء المباشر على الحمض المركز.','Not flammable, but can aid fire with some materials and gives hydrogen with metals. Choose extinguishing media suited to the surroundings; avoid a direct water jet onto concentrated acid.'],
 rel:['أخلِ المنطقة، واحتوِ التسرب، وامتصه بمادة خاملة. لا تعادله إلا إذا كنت مدرباً وبمادة مناسبة. امنع وصوله للمصارف.','Evacuate the area, contain and absorb with inert material. Neutralise only if trained and with a suitable agent. Keep it out of drains.'],
 hs:['خزّنه في عبوات مقاومة للأحماض داخل احتواء ثانوي، بعيداً عن القواعد والمعادن والمواد العضوية والمؤكسدات. عند التخفيف أضف الحمض إلى الماء ببطء، وليس العكس.','Store in acid-resistant containers with secondary containment, away from bases, metals, organics and oxidisers. When diluting, add the acid to water slowly, never the reverse.'],
 env:['يغيّر حموضة الماء فيضر بالكائنات المائية. لا يُصرَّف، وتُعامل المخلفات الملوثة كمخلفات خطرة.','It changes water pH and harms aquatic life. Do not discharge it; treat contaminated waste as hazardous.'],
 pc:'https://pubchem.ncbi.nlm.nih.gov/compound/Sulfuric-acid'},
{id:'hypochlorite',ar:'هيبوكلوريت الصوديوم (مبيض)',en:'Sodium hypochlorite (bleach)',cas:'7681-52-9',syn:'كلور مبيض bleach javel chlorine',
 cls:['يسبب حروقاً جلدية شديدة وتلفاً للعين (H314)، وشديد السمية للكائنات المائية (H400). التصنيف يختلف حسب التركيز والمنتج','Causes severe skin burns and eye damage (H314); very toxic to aquatic life (H400). Classification depends on concentration and product'],
 haz:['يحرق الجلد والعين. عند خلطه بالأحماض يُطلق غاز الكلور السام، ومع الأمونيا يُكوّن غازات سامة. يفقد قوته مع الوقت والحرارة.','Burns skin and eyes. Mixed with acids it releases toxic chlorine gas, and with ammonia it forms toxic gases. It loses strength with time and heat.'],
 ppe:['نظارات محكمة أو واقي وجه، وقفازات ومئزر مقاومة للكيماويات، وتهوية جيدة.','Sealed goggles or face shield, chemical-resistant gloves and apron, and good ventilation.'],
 fa:['اشطف العين والجلد فوراً بالماء بكثرة، وانزع الملابس الملوثة. عند استنشاق الغاز انقل المصاب لهواء نقي، واطلب مساعدة طبية.','Flush eyes and skin at once with plenty of water and remove contaminated clothing. If gas is inhaled, move to fresh air and get medical help.'],
 fire:['غير قابل للاشتعال لكنه يتحلل بالحرارة مطلقاً كلوراً وأكسجيناً. برّد العبوات بالماء من مسافة آمنة، ويحتاج رجال الإطفاء لجهاز تنفس.','Not flammable but decomposes with heat releasing chlorine and oxygen. Cool containers with water from a safe distance; firefighters need breathing apparatus.'],
 rel:['احتوِ التسرب وامتصه بمادة خاملة وهوِّ المكان. لا تخلطه بأحماض أو أمونيا أو منظفات أخرى. امنع وصوله للمصارف.','Contain and absorb with inert material and ventilate. Never mix with acids, ammonia or other cleaners. Keep it out of drains.'],
 hs:['خزّنه بارداً بعيداً عن الشمس والأحماض والأمونيا والمواد العضوية، في عبوات بسدادات تسمح بتنفيس الغاز المتولد.','Store cool, away from sunlight, acids, ammonia and organics, in containers with vented caps for the gas that forms.'],
 env:['شديد السمية للكائنات المائية. لا يُصرَّف في المصارف أو الأودية، ويُتخلص منه عبر جهة مرخصة.','Very toxic to aquatic organisms. Do not pour into drains or watercourses; dispose of it through a licensed party.'],
 pc:'https://pubchem.ncbi.nlm.nih.gov/compound/Sodium-hypochlorite'}
];
// ملفات SDS داخل التطبيق: تُضاف هنا فقط بعد التحقق من المطابقة والحق في إعادة التوزيع:
// {chem:'acetone', file:'sds/acetone.pdf', type:'mfr'|'supplier', mfr:'اسم الشركة', rev:'تاريخ المراجعة من الملف'}
const SDSFILES=[];
CHEMS.push(...CHEMS2);
CHEMS.forEach(c=>Object.assign(c,SRCTAB[c.id]||{}));
const SDS_REVIEWED='2026-12-19';

/* ---------- نماذج Safety Step الإرشادية ---------- */
const FORMS=[
{id:'ra',no:'SS-RA-01',ver:'1.0',ar:'تقييم المخاطر',en:'Risk assessment',kw:'risk assessment hazard تقييم مخاطر خطر',
 d:['جدول لتحديد الخطر، ومن قد يتأذى، واحتمال الحدوث وشدة الضرر، وإجراءات التحكم والمسؤول.','A table to record the hazard, who may be harmed, likelihood and severity, controls and the responsible person.']},
{id:'jsa',no:'SS-JSA-01',ver:'1.0',ar:'تحليل سلامة العمل (JSA / JHA)',en:'Job safety analysis (JSA / JHA)',kw:'jsa jha job hazard job safety analysis تحليل سلامه العمل',
 d:['تقسيم المهمة إلى خطوات، وتحديد أخطار كل خطوة وإجراءات التحكم والمسؤول.','Break a job into steps, then record the hazards, controls and responsible person for each.']}
];
const BANDS=[[4,['منخفض','Low'],'#2E7D4F'],[9,['متوسط','Medium'],'#8A5E00'],[16,['مرتفع','High'],'#B3401C'],[25,['حرج','Critical'],'#A3001E']];
const band=s=>BANDS.find(b=>s<=b[0])||BANDS[3];
const LKL=[['نادر جداً','Rare'],['غير محتمل','Unlikely'],['ممكن','Possible'],['محتمل','Likely'],['شبه مؤكد','Almost certain']];
const SVL=[['طفيف: إسعاف أولي أو ضرر محدود جداً','Minor: first aid or very limited damage'],['بسيط: إصابة محدودة','Slight: minor injury'],['متوسط: إصابة تسبب غياباً عن العمل','Moderate: injury causing lost time'],['خطير: إصابة جسيمة أو عجز جزئي','Serious: major injury or partial disability'],['كارثي: وفاة أو عجز كلي أو ضرر جسيم','Catastrophic: death, total disability or major damage']];
const RACT=[['خطر منخفض: استمر على الضوابط الحالية وراقبها.','Low risk: keep the current controls and monitor them.'],['خطر متوسط: أضف ضوابط معقولة وراقب التنفيذ.','Medium risk: add reasonable controls and monitor.'],['خطر مرتفع: لا تبدأ قبل إضافة ضوابط واعتماد المشرف.','High risk: do not start until more controls are added and the supervisor approves.'],['خطر حرج: لا تبدأ العمل. صعّد للإدارة فوراً.','Critical risk: do not start work. Escalate to management now.']];
const bandIx=sc=>BANDS.findIndex(b=>sc<=b[0]);
function riskBox(l,sv){
  const i=lang==='ar'?0:1,sc=l*sv,ix=bandIx(sc),b=BANDS[ix];
  const d=el('div',{className:'riskbox',role:'status'});
  d.style.cssText=`border:3px solid ${b[2]};border-radius:12px;padding:12px;text-align:center`;
  d.append(el('div',{className:'rbn',style:`font-size:34px;font-weight:700;color:${b[2]}`},String(sc)),el('div',{style:`font-weight:700;color:${b[2]}`},`${P('مستوى الخطر','Risk level')}: ${b[1][i]}`),el('div',{},`${P('الاحتمال','Likelihood')} ${l} × ${P('الشدة','Severity')} ${sv}`),el('small',{},RACT[ix][i]));
  return d;
}
function riskMatrix(pts){ // pts: [[l,s,label]] تظهر داخل الخانات
  const t=el('table',{className:'rmx'});
  for(let sv=5;sv>=1;sv--){
    const tr=el('tr',{},el('th',{},String(sv)));
    for(let l=1;l<=5;l++){const sc=l*sv,b=BANDS[bandIx(sc)],td=el('td',{},String(sc));td.style.background=b[2];const hit=(pts||[]).filter(q=>q[0]===l&&q[1]===sv);if(hit.length){td.style.outline='4px solid #000';td.style.outlineOffset='-4px';td.textContent=sc+' ◀ '+hit.map(q=>q[2]).join(',')}tr.append(td)}
    t.append(tr);
  }
  const f=el('tr',{},el('th',{}));for(let l=1;l<=5;l++)f.append(el('th',{},String(l)));t.append(f);
  return el('div',{},t,el('small',{},P('الصفوف: الشدة (5 الأعلى). الأعمدة: الاحتمال (5 الأعلى).','Rows: severity (5 highest). Columns: likelihood (5 highest).')));
}
H.riskcalc=function(){
  const i=lang==='ar'?0:1,S=load('rc_state',{l:3,s:3});
  const out=el('div',{});
  const mk=(k,arr,label)=>el('label',{className:'f'},label,el('select',{id:'rc_'+k,onchange:e=>{S[k]=+e.target.value;save('rc_state',S);draw()}},...arr.map((x,n)=>el('option',{value:n+1,selected:S[k]===n+1},`${n+1} — ${x[i]}`))));
  function draw(){out.replaceChildren(riskBox(S.l,S.s),riskMatrix([[S.l,S.s,'✓']]),el('p',{className:'note'},P('المقياس إرشادي من Safety Step: 1-4 منخفض، 5-9 متوسط، 10-16 مرتفع، 17-25 حرج. حدّده حسب إجراء جهتك.','Guidance scale from Safety Step: 1-4 low, 5-9 medium, 10-16 high, 17-25 critical. Set it according to your organisation procedure.')))}
  app.append(back(['tools'],P('رجوع للأدوات','Back to tools')),el('h1',{},P('حاسبة درجة الخطر','Risk score calculator')),
    el('p',{className:'note'},P('اختر الاحتمال والشدة وستظهر الدرجة والمستوى واللون فوراً. يمكن طباعة الصفحة.','Pick likelihood and severity and the score, level and colour appear at once. You can print this page.')),
    mk('l',LKL,P('احتمال الحدوث','Likelihood')),mk('s',SVL,P('شدة الضرر','Severity')),out,
    el('button',{className:'noprint',onclick:()=>print()},P('طباعة النتيجة / حفظ PDF','Print result / save as PDF')));
  draw();
};

/* ---------- البحث الموحد ---------- */
const SYN=[
 ['scaffold','scaffolding','سقال','سقالات','سقاله','fall protection','fall','height','work at height','ارتفاع','ارتفاعات','سقوط'],
 ['excavation','trench','trenching','حفر','حفريات','خنادق','خندق'],
 ['confined space','confined','فراغات','محصور','اماكن مغلقه','permit to work','permit','تصريح'],
 ['lockout','tagout','loto','hazardous energy','عزل','قفل','طاقه'],
 ['electric','electrical','كهرب','كهرباء','صعق'],
 ['lifting','crane','cranes','sling','rigging','forklift','رفع','رافعه','رافعات','شوكيه'],
 ['fire','extinguisher','sprinkler','حريق','اطفاء','طفايه','طفايات','مكافحه'],
 ['hot work','welding','cutting','brazing','لحام','قطع','اعمال ساخنه'],
 ['ppe','protective equipment','respirator','respiratory','mask','وقايه شخصيه','قناع','كمامه','تنفس','حماية تنفسيه'],
 ['machine guarding','machine','guard','machinery','وقايه الات','حواجز','الات','ماكينات'],
 ['noise','hearing','ضوضاء','ضجيج','سمع'],
 ['emergency','evacuation','طوارئ','اخلاء'],
 ['spill','chemical spill','تسرب','انسكاب','انسكابات','absorb'],
 ['waste','نفايات','مخلفات','recycle','تدوير'],
 ['environment','environmental','بيئه','بيئي','14001'],
 ['risk','hazard','jsa','jha','risk assessment','مخاطر','خطر','تقييم'],
 ['chemical','sds','msds','hazcom','كيماو','كيميائي','نشره','مواد كيميائيه']
].map(g=>g.map(norm));
const AR_RE=/[\u0600-\u06FF]/;
const stripAl=w=>w.replace(/^ال(?=.{3,})/,'');
function synTerms(q){
  const out=new Set(),toks=q.split(' ').filter(Boolean).map(stripAl);
  for(const g of SYN)if(g.some(x=>x.length>=3&&(q.includes(x)||toks.some(t=>t.length>=3&&(t===x||(t.length>=4&&x.includes(t)))))))g.forEach(x=>out.add(x));
  return [...out];
}
function lev(a,b,m){
  if(Math.abs(a.length-b.length)>m)return m+1;
  let prev=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
    const cur=[i];let best=i;
    for(let j=1;j<=b.length;j++){cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));if(cur[j]<best)best=cur[j]}
    if(best>m)return m+1;prev=cur;
  }
  return prev[b.length];
}
let VOC=null;
function correctQ(q){
  if(!VOC){IDX=IDX||buildIdx();VOC=new Set();IDX.forEach(it=>it.hn.split(' ').forEach(w=>{if(w.length>=4)VOC.add(w)}))}
  let ch=false;
  const out=q.split(' ').map(w=>{
    if(w.length<3||/\d/.test(w)||VOC.has(w)||VOC.has(stripAl(w))||SYN.some(g=>g.includes(w)))return w;
    const m=w.length>=8?2:1;let best=null,bd=m+1;
    for(const v of VOC){if(Math.abs(v.length-w.length)>m)continue;const d=lev(w,v,m);if(d<bd){bd=d;best=v}}
    if(best){ch=true;return best}return w;
  });
  return ch?out.join(' '):null;
}
// ترتيب بمستويات: تطابق كلمة كاملة في العنوان > عبارة في العنوان > عبارة في النص > مرادف > كل الكلمات > بعض الكلمات
function rankItems(items,q){
  const qt=q.split(' ').filter(w=>w.length>=(AR_RE.test(w)?3:4)).map(stripAl),ph=stripAl(q),syn=synTerms(q),res=[];
  for(const it of items){
    let sc=0;
    if((' '+it.tn+' ').includes(' '+q+' '))sc=5;
    else if(it.tn.includes(q)||it.tn.includes(ph))sc=4;
    else if(it.hn.includes(q)||it.hn.includes(ph))sc=3;
    else if(syn.some(x=>it.tn.includes(x)))sc=3.4;
    else if(syn.some(x=>it.hn.includes(x)))sc=3;
    else if(qt.length>1&&qt.every(w=>it.hn.includes(w)))sc=2;
    else if(qt.some(w=>it.hn.includes(w)))sc=1;
    if(sc)res.push([it,sc]);
  }
  const top=res.reduce((m,x)=>Math.max(m,x[1]),0),min=top>=3?3:1;
  return res.filter(x=>x[1]>=min).sort((a,b)=>b[1]-a[1]||a[0].tn.length-b[0].tn.length);
}
function rankWithFix(items,raw){
  const q=norm(raw);if(!q)return {list:[],fixed:null};
  let r=rankItems(items,q);
  const c=correctQ(q);
  if(c&&c!==q){const r2=rankItems(items,c);if(r2.length&&(r.length<3||r2[0][1]>r[0][1]))return {list:r2.map(x=>x[0]),fixed:c}}
  return {list:r.map(x=>x[0]),fixed:null};
}
let IDX=null;
function buildIdx(){
  const I=[];
  const add=(kind,ar,en,sua,sue,act,hay,extra)=>I.push({kind,ar,en,sua,sue,act,tn:norm(ar+' '+en),hn:norm(hay+' '+ar+' '+en),extra});
  const ob=o=>REF_ORGS[o]||[o,o];
  COURSES.forEach(c=>add('course',c.ar,c.en,c.videos+' فيديو',c.videos+' videos',['course',c.id],[c.id,c.sub,c.desc].join(' ')));
  Object.entries(TITLES).forEach(([id,v])=>add('video',v[0],v[0],'فيديو على قناة يوتيوب','YouTube channel video',['_ext','https://youtu.be/'+id],''));
  REFS.forEach((r,i)=>add('ref',r.ar,r.en,ob(r.org)[0]+(r.ver==='search'?' · رابط بحث':''),ob(r.org)[1]+(r.ver==='search'?' · search link':''),['ref',i],[r.sa,r.se,r.org,r.topic,r.kw||'',r.no||''].join(' '),rtype(r)));
  TOPICS.forEach(x=>add('topic',x.ar,x.en,'مركز البيئة','Environment hub',['topic',x.id],x.d.join(' ')+' '+x.ctl.map(a=>a.join(' ')).join(' ')+' '+(x.kw||'')));
  if(typeof ENV_KPIS!=='undefined')add('topic','مؤشرات الأداء البيئي (15 مؤشراً)','Environmental KPIs (15 indicators)','مركز البيئة','Environment hub',['kpis'],'kpi kpis environmental performance indicators waste water diesel electricity ghg spill training مؤشرات الأداء البيئي مؤشر قياس نفايات مياه ديزل كهرباء انبعاثات');
  CHEMS.forEach(x=>add('chem',x.ar,x.en,'CAS '+x.cas,'CAS '+x.cas,['chem',x.id],[x.cas,x.syn].join(' ')));
  FORMS.forEach(x=>add('form',x.ar,x.en,'نموذج إرشادي','Guidance template',['form',x.id],x.kw));
  add('tool','حاسبة درجة الخطر','Risk score calculator','أداة','Tool',['riskcalc'],'risk score calculator likelihood severity matrix حاسبة درجة الخطر احتمال شدة مصفوفة المخاطر تقييم');
  (typeof UNITS_INDEX!=='undefined'?UNITS_INDEX:[]).forEach(x=>add('tool',x.ar,x.en,'أداة','Tool',['units',x.id],x.kw));
  TIPS.forEach(x=>add('tip',x[0],x[2],'معلومة الأسبوع','Tip of the week',['aware'],x.slice(0,4).join(' ')));
  return I;
}
function searchAll(raw){
  IDX=IDX||buildIdx();
  const r=rankWithFix(IDX,raw);
  return r.list.map(it=>({...it,fuzzy:!!r.fixed,fixed:r.fixed}));
}
const KIND={course:['كورس','Course'],video:['فيديو','Video'],ref:['مرجع','Reference'],topic:['بيئة','Environment'],chem:['SDS','SDS'],form:['نموذج','Form'],tool:['أداة','Tool'],tip:['توعية','Awareness']};
function openAct(a){if(a[0]==='_ext')open(a[1],'_blank','noopener');else go(...a)}
function resultCard(r){
  const ar=lang==='ar';
  const b=el('button',{className:'alt',onclick:()=>openAct(r.act)});
  b.style.cssText='display:flex;flex-direction:column;gap:2px';
  const top=el('span',{});top.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap';
  top.append(tag('',KIND[r.kind][ar?0:1]));
  if(r.extra)top.append(tag(r.extra,RTS[r.extra][ar?0:1]));
  b.append(top,el('b',{dir:'auto'},ar?r.ar:r.en),el('small',{},ar?r.sua:r.sue));
  return b;
}
function officialLinks(q){
  const g=s=>'https://www.google.com/search?q='+encodeURIComponent('site:'+s+' '+q);
  return [['OSHA',g('osha.gov')],['UK HSE',g('hse.gov.uk')],['ISO',g('iso.org')],['NFPA',g('nfpa.org')],['ANSI / ASSP',g('webstore.ansi.org')],['ASME',g('asme.org')],['BSI',g('knowledge.bsigroup.com')],['ILO',g('ilo.org')],
   [P('جهات سعودية (HRSD / SASO / MEWA)','Saudi bodies (HRSD / SASO / MEWA)'),'https://www.google.com/search?q='+encodeURIComponent(q+' site:hrsd.gov.sa OR site:saso.gov.sa OR site:mewa.gov.sa')]];
}
function officialBlock(q,open_){
  const d=el('details',{className:'card'},el('summary',{},P('ابحث في المصادر الرسمية (النتائج لم يتم التحقق منها بعد)','Search official sources (results not verified yet)')));
  if(open_)d.open=true;
  officialLinks(q).forEach(([n,u])=>d.append(link(u,n)));
  d.append(el('small',{},P('هذه روابط بحث في مواقع الجهات الرسمية، وما يظهر فيها لم تراجعه Safety Step.','These are search links into the official bodies sites; Safety Step has not reviewed what they return.')));
  return d;
}
const POP=['Scaffolding','Excavation','Confined space','Work at height','LOTO','Hot work','Electrical safety','Acetone','Chlorine','Spill'];
/* البحث الصوتي: يتبع لغة التطبيق الحالية (عربي ar-SA / إنجليزي en-US) ويستخدم خدمة التعرف على الكلام في المتصفح (مجانية). يُخفى الزر إن لم يدعمها المتصفح. */
const SR_=window.SpeechRecognition||window.webkitSpeechRecognition;
let __rec=null;
function voiceLang(){return lang==='ar'?'ar-SA':'en-US'}
function micWrap(input){
  const w=el('div',{className:'sbox'});
  Object.defineProperty(w,'value',{get:()=>input.value,set:v=>{input.value=v}});
  w.append(input);
  if(!SR_)return w;
  const st=el('small',{className:'micst',role:'status','aria-live':'polite'});
  const sug=el('div',{className:'vsug',id:'vsug'});
  // اقتراحات بعد الصوت: صيغ سمعها المتصفح + نتائج موجودة فعلاً في التطبيق، والمستخدم يختار
  function showSug(alts,cur){
    sug.replaceChildren();if(!cur)return;
    sug.append(el('b',{},P('اختر ما تقصده:','Choose what you mean:')));
    if(alts.length>1){const row=el('div',{className:'row'});alts.forEach(a=>row.append(el('button',{type:'button',className:'chip'+(a===cur?'':' alt'),onclick:()=>{input.value=a;input.dispatchEvent(new Event('input',{bubbles:true}));showSug(alts,a)}},a)));sug.append(row)}
    const hits=searchAll(cur).slice(0,6);
    if(!hits.length)sug.append(el('small',{},P('لا يوجد في التطبيق ما يطابق هذه الكلمة. جرّب نطقاً آخر أو اكتبها.','Nothing in the app matches this word. Try saying it differently or type it.')));
    hits.forEach(x=>sug.append(resultCard(x)));
  }
  const b=el('button',{type:'button',className:'mic alt',id:'micbtn'});b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC.mic+'</svg>';
  const lab=()=>{b.setAttribute('aria-label',P('بحث صوتي','Voice search'));b.title=P('بحث صوتي','Voice search')};lab();
  const done=()=>{__rec=null;b.classList.remove('on');};
  b.onclick=()=>{
    if(__rec){try{__rec.stop()}catch(e){}return}
    let r;try{r=new SR_()}catch(e){st.textContent=P('البحث الصوتي غير متاح في هذا المتصفح.','Voice search is not available in this browser.');return}
    r.lang=voiceLang();r.interimResults=false;r.maxAlternatives=5;r.continuous=false;
    r.onresult=e=>{const alts=[];if(e.results[0])for(let k=0;k<e.results[0].length;k++){const a=(e.results[0][k].transcript||'').trim();if(a&&!alts.includes(a))alts.push(a)}const tx=alts[0]||'';if(tx){input.value=tx;input.dispatchEvent(new Event('input',{bubbles:true}));st.textContent=P('سمعت: ','Heard: ')+tx;showSug(alts,tx)}else st.textContent=P('لم أسمع شيئاً. حاول مرة أخرى.','Nothing heard. Try again.')};
    r.onerror=e=>{st.textContent=e.error==='not-allowed'||e.error==='service-not-allowed'?P('اسمح للمتصفح باستخدام الميكروفون ثم أعد المحاولة.','Allow the browser to use the microphone, then try again.'):e.error==='no-speech'?P('لم أسمع شيئاً. حاول مرة أخرى.','Nothing heard. Try again.'):P('تعذر البحث الصوتي الآن.','Voice search is unavailable right now.');done()};
    r.onend=done;
    try{r.start();__rec=r;b.classList.add('on');st.textContent=P('تحدث الآن بالعربية…','Speak now in English…')}catch(e){st.textContent=P('تعذر تشغيل الميكروفون.','Could not start the microphone.');done()}
  };
  input.addEventListener('input',()=>{if(input.value.trim()!==(sug.dataset.cur||'')&&!__rec)sug.replaceChildren()});
  w.append(b,st,sug);return w;
}
function searchBox(key,ph,onchange){
  const i=el('input',{type:'search',placeholder:ph,value:window[key]||'',enterKeyHint:'search',autocomplete:'off',oninput:e=>{window[key]=e.target.value;onchange()}});
  return micWrap(i);
}
H.search=function(){
  let kind='all';
  const box=searchBox('__q',P('ابحث: كورس، معيار، مادة كيميائية، نموذج...','Search courses, standards, chemicals, forms...'),draw);
  const chips=el('div',{className:'row'}),list=el('div',{});list.style.cssText='display:flex;flex-direction:column;gap:8px';
  function draw(){
    const qv=(window.__q||'').trim(),all=searchAll(qv),ks=['all',...Object.keys(KIND)];
    chips.replaceChildren(...ks.map(k=>{const n=k==='all'?P('الكل','All'):KIND[k][lang==='ar'?0:1];return el('button',{className:'chip'+(kind===k?'':' alt'),onclick:()=>{kind=k;draw()}},n)}));
    list.replaceChildren();
    const r=all.filter(x=>kind==='all'||x.kind===kind);
    if(!qv){
      list.append(el('p',{className:'note'},P('اكتب كلمة بالعربية أو الإنجليزية، ويُتحمَّل الخطأ الإملائي البسيط. جرّب:','Type a word in Arabic or English; small typos are tolerated. Try:')));
      const row=el('div',{className:'row'});POP.forEach(w=>row.append(el('button',{className:'chip alt',onclick:()=>{window.__q=w;box.value=w;draw()}},w)));list.append(row);return;
    }
    if(r.length&&r[0].fixed)list.append(el('p',{className:'note'},P('هل تقصد: ','Did you mean: ')+r[0].fixed));
    if(!r.length){
      list.append(el('p',{className:'note'},P('لا توجد نتيجة داخل التطبيق لهذه الكلمة بعد. جرّب كلمة أخرى، أو ابحث مباشرة في المصادر الرسمية أدناه (لم يتم التحقق من نتائجها).','Nothing in the app for this word yet. Try another word, or search the official sources below (their results are not verified).')));
    }else r.slice(0,50).forEach(x=>list.append(resultCard(x)));
    list.append(officialBlock(qv,!r.length));
  }
  app.append(el('h1',{},P('البحث','Search')),box,chips,list);draw();
};

/* ---------- تثبيت التطبيق ---------- */
let __ip=null,__fb=false;
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const curView=()=>typeof view==='undefined'?null:(typeof user!=='undefined'&&(!user||!user.consent)||view[0]==='register'?null:view[0]);
const safeBar=()=>{try{H.instBar(curView())}catch(e){}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();__ip=e;safeBar()});
addEventListener('appinstalled',()=>{__ip=null;try{save('noinst',Date.now()+3650*864e5)}catch(e){}safeBar()});
// المتصفحات التي لا ترسل حدث التثبيت: بعد 3 ثوانٍ نعرض تعليمات التثبيت اليدوي
setTimeout(()=>{__fb=true;safeBar()},3000);
/* شريط التثبيت: يظهر فوق كل الشاشات عند فتح التطبيق (هاتف وكمبيوتر). "لاحقًا" تخفيه 7 أيام، ويختفي بعد التثبيت. */
H.instBar=function(cur){
  let b=document.getElementById('install');
  const intro=document.getElementById('intro');
  const show=!isStandalone()&&load('noinst',0)<=Date.now()&&cur!=='quiz'&&!intro&&(__ip||isIOS()||__fb);
  if(!show){if(b)b.remove();return}
  if(!b){b=el('div',{id:'install',role:'region'});document.body.append(b)}
  b.className='instbar'+(cur===null?' nonav':'');
  b.setAttribute('aria-label',P('تثبيت التطبيق','Install the app'));
  const txt=__ip?P('ثبّت تطبيق Safety Step ليفتح من شاشتك مثل أي تطبيق.','Install Safety Step so it opens from your screen like any app.'):isIOS()?P('لتثبيت التطبيق في Safari: اضغط زر المشاركة ثم "إضافة إلى الشاشة الرئيسية".','To install in Safari: tap the Share button, then "Add to Home Screen".'):P('لتثبيت التطبيق: من قائمة المتصفح اختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية". وعلى الكمبيوتر ابحث عن أيقونة التثبيت في شريط العنوان.','To install: from the browser menu choose "Install app" or "Add to Home Screen". On a computer, look for the install icon in the address bar.');
  const later=el('button',{className:'alt',onclick:()=>{save('noinst',Date.now()+7*864e5);b.remove()}},P('لاحقًا','Later'));
  const kids=[el('b',{},P('ثبّت تطبيق Safety Step','Install the Safety Step app')),el('span',{},txt)];
  if(__ip)kids.push(el('button',{id:'instnow',onclick:async()=>{const e=__ip;__ip=null;try{await e.prompt();await e.userChoice}catch(x){}H.instBar(curView())}},P('تثبيت التطبيق','Install app')));
  kids.push(later);b.replaceChildren(...kids);
};
H.install=()=>null;

/* ---------- الصفحة الرئيسية ---------- */
H.home=function(){
  const f=el('form',{onsubmit:e=>{e.preventDefault();window.__q=q.value;go('search')}});
  const q=el('input',{type:'search',placeholder:P('ابحث في كل التطبيق','Search the whole app'),enterKeyHint:'search',autocomplete:'off'});
  f.append(micWrap(q));app.append(f);
  const ver=typeof APP_VERSION!=='undefined'?APP_VERSION:'';
  app.prepend(el('div',{className:'card verstrip',id:'verstrip'},el('b',{id:'verno'},P('✓ تعمل على الإصدار ','✓ Running version ')+ver),el('small',{},P(`الجديد: ${REFS.length} مرجع معايير لخمسة أنظمة (أمريكي وبريطاني وأوروبي ودولي وسعودي) في ${STD_TOPICS.length} موضوعاً · بحث SDS لأي مادة بالعربي أو الإنجليزي أو CAS · حاسبة الخطر · محول الوحدات`,`New: ${REFS.length} standards references across five systems (US, UK, EU, international, Saudi) in ${STD_TOPICS.length} topics · SDS search for any substance by Arabic or English name or CAS · risk calculator · unit converter`))));
  const last=load('last',null),lc=last&&COURSES.find(x=>x.id===last.c);
  if(lc){
    const b=el('button',{onclick:()=>go('course',lc.id)},P('أكمل من حيث توقفت: ','Resume: ')+lc[lang]);
    app.append(b);
  }
  const goVoice=()=>{window.__q='';go('search');const m=document.getElementById('micbtn');if(m)m.click()};
  const S=[['training',IC.train,['تدريب وكورسات','Training & courses'],['فيديوهات واختبارات وشهادات','Videos, quizzes, certificates'],['training']],
    ['std',IC.std,['معايير السلامة والبحث','HSE standards & search'],[REFS.length+' مرجعاً: أمريكي وبريطاني وأوروبي ودولي وسعودي',REFS.length+' references: US, UK, EU, international, Saudi'],['refs']],
    ['sds',IC.sds,['SDS والسلامة الكيميائية','SDS & chemical safety'],['ملخصات مواد ومصادر النشرات','Chemical summaries and SDS sources'],['sds']],
    ['units',IC.conv,['محول الوحدات','Unit converter'],[`${typeof UC!=='undefined'?UC.length:18} فئة وبحث عن أي وحدة`,`${typeof UC!=='undefined'?UC.length:18} categories and unit search`],['units']],
    ['voice',IC.mic,['بحث صوتي','Voice search'],['تكلّم بالعربية أو الإنجليزية','Speak in Arabic or English'],null],
    ['env',IC.env,['البيئة والاستدامة','Environment & sustainability'],['مواضيع ومؤشرات أداء بيئي','Topics and environmental KPIs'],['env']],
    ['risk',IC.tools,['حاسبة درجة الخطر','Risk score calculator'],['الاحتمال × الشدة = الدرجة واللون','Likelihood × severity = score and colour'],['riskcalc']],
    ['tools',IC.tools,['أدوات ونماذج','HSE tools & forms'],['نماذج إرشادية جاهزة للتعبئة','Guidance templates you can fill in'],['tools']],
    ['aware',IC.tip,['توعية ومعلومة الأسبوع','Awareness & tips'],['معلومات مختصرة قابلة للمشاركة','Short, shareable tips'],['aware']]];
  const g=el('div',{className:'grid2'});
  for(const [id,icn,ti,su,act] of S){
    if(id==='voice'&&!SR_)continue;
    const b=el('button',{className:'tile',id:'tile-'+id,onclick:act?()=>go(...act):goVoice},ic(icn),el('span',{},ti[lang==='ar'?0:1]),el('small',{},su[lang==='ar'?0:1]));
    g.append(b);
  }
  app.append(g);
  const n=COURSES.filter(c=>certs[c.id]).length;
  app.append(el('button',{className:'certbar',onclick:()=>go('certs')},ic(IC.cert),el('span',{},P('شهاداتي','My certificates')+(n?` (${n})`:''))));
  app.append(tipCard(),el('button',{className:'alt',onclick:()=>go('register')},t('edit')),verifyLink(),socialRow());
};

/* ---------- شهاداتي ---------- */
H.certs=function(){
  app.append(el('h1',{},P('شهاداتي','My certificates')));
  const mine=COURSES.filter(c=>certs[c.id]);
  if(!mine.length)app.append(el('p',{className:'note'},P('لم تحصل على شهادة بعد. أكمل سلسلة واجتز اختبارها لتظهر هنا.','You have no certificates yet. Finish a series and pass its quiz to see it here.')),el('button',{onclick:()=>go('training')},P('ابدأ التدريب','Start training')));
  for(const c of mine)app.append(el('button',{className:'alt',onclick:()=>go('cert',c.id)},el('b',{},c[lang])));
  app.append(verifyLink());
};

/* ---------- التوعية ---------- */
H.aware=function(){
  app.append(el('h1',{},P('توعية ومعلومة الأسبوع','Awareness & weekly tips')),tipCard(),el('h2',{},P('كل المعلومات','All tips')));
  TIPS.forEach(x=>{
    const ar=lang==='ar',ti=ar?x[0]:x[2],tx=ar?x[1]:x[3];
    const msg=`💡 ${ti}\n${tx}\n\n${t('ref')}: ${x[5]}\n${x[6]}\n\nSafety Step: ${location.origin}`;
    const c=el('div',{className:'card'},el('b',{},ti),el('span',{},tx),link(x[6],x[5]),
      el('button',{className:'alt',onclick:()=>{if(navigator.share)navigator.share({title:'Safety Step',text:msg}).catch(()=>{});else open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener')}},t('shareAny')));
    app.append(c);
  });
};

/* ---------- المراجع والمعايير ---------- */
let RIDX=null;
H.standards=function(){
  let org='all',typ='all';
  const note=el('div',{className:'note'},REFS_NOTE[lang==='ar'?0:1]);
  const box=searchBox('__rq',P('ابحث: Scaffolding، Confined Space، سقوط، LOTO...','Search: Scaffolding, Confined Space, fall, LOTO...'),draw);
  const c1=el('div',{className:'row'}),c2=el('div',{className:'row'}),list=el('div',{});list.style.cssText='display:flex;flex-direction:column;gap:8px';
  const chip=(on,txt,fn)=>el('button',{className:'chip'+(on?'':' alt'),onclick:fn},txt);
  function draw(){
    c1.replaceChildren(chip(org==='all',P('كل الجهات','All bodies'),()=>{org='all';draw()}),...Object.entries(REF_ORGS).map(([k,v])=>chip(org===k,v[lang==='ar'?0:1],()=>{org=k;draw()})));
    c2.replaceChildren(chip(typ==='all',P('كل الأنواع','All types'),()=>{typ='all';draw()}),...Object.keys(RT).map(k=>chip(typ===k,RTS[k][lang==='ar'?0:1],()=>{typ=k;draw()})));
    const qv=(window.__rq||'').trim();
    list.replaceChildren();let n=0,fz=null;
    RIDX=RIDX||REFS.map((r,i)=>({i,tn:norm(r.ar+' '+r.en),hn:norm([r.ar,r.en,r.sa,r.se,r.org,r.topic,r.kw||'',r.no||''].join(' '))}));
    let pool=RIDX.filter(x=>(org==='all'||REFS[x.i].org===org)&&(typ==='all'||rtype(REFS[x.i])===typ));
    if(qv){const rr=rankWithFix(pool,qv);pool=rr.list;fz=rr.fixed}
    pool.forEach(x=>{const r=REFS[x.i],i=x.i;n++;const ob=REF_ORGS[r.org]||[r.org,r.org];list.append(resultCard({kind:'ref',ar:r.ar,en:r.en,sua:ob[0]+(r.ver==='search'?' · رابط بحث':''),sue:ob[1]+(r.ver==='search'?' · search link':''),act:['ref',i],extra:rtype(r)}))});
    if(fz)list.prepend(el('p',{className:'note'},P('هل تقصد: ','Did you mean: ')+fz));
    if(!n)list.append(el('p',{className:'note'},P('لا توجد مراجع مطابقة داخل التطبيق بعد. جرّب كلمة أخرى، أو ابحث في المصادر الرسمية أدناه (لم يتم التحقق من نتائجها).','No matching references in the app yet. Try another word, or search the official sources below (their results are not verified).')));
    if(qv)list.append(officialBlock(qv,!n));
  }
  app.append(el('h1',{},P('معايير ومراجع السلامة','HSE standards & references')),note,box,c1,c2,list);draw();
  app.append(el('small',{},P('آخر مراجعة للمحتوى: ','Content last reviewed: '),el('bdi',{dir:'ltr'},REFS_REVIEWED+' · '+REFS.length+P(' مرجعاً',' references'))));
};
function relatedForms(txt){
  const n=norm(txt);
  return /height|fall|scaffold|lifting|crane|electric|hazard|ارتفاع|سقوط|سقال|رفع|كهرب|مخاطر/.test(n)?FORMS:[];
}
H.ref=function(){
  const i=view[1],r=REFS[i];if(!r)return go('refs');
  const ar=lang==='ar',ty=rtype(r),num=rnum(r),tp=TOPIC_NAME[r.topic]||TOPIC_NAME.general;
  const rows=[[P('الجهة','Issuing body'),(REF_ORGS[r.org]||[r.org,r.org])[ar?0:1]],[P('النوع','Type'),RT[ty][ar?0:1]],[P('الموضوع','Topic'),tp[ar?0:1]]];
  if(num)rows.push([P('الرقم','Number'),num]);
  rows.push([P('درجة التحقق من الرابط','Link verification'),r.ver==='search'?P('رابط بحث في موقع الجهة الرسمية. لم يتم التحقق من الصفحة المحددة ولا من الإصدار الحالي.','A search link into the official body site. The specific page and the current edition are not verified.'):r.ver==='bot'?P('صفحة محددة عند الجهة الرسمية (فُحصت بتاريخ 2026-12-19). موقع الجهة يحظر الفحص الآلي أو تأخر في الاستجابة، لكن الصفحة قُرئت أو ظهرت في متصفح/فهرس بحث بالتاريخ نفسه. إن لم تُفتح فأخبرنا.','A specific page at the official body (checked 2026-12-19). The site blocks automated checks or was slow to respond, but the page was read or seen in a browser/search index on the same date. If it does not open, tell us.'):P('صفحة محددة عند الجهة الرسمية، استجاب رابطها (HTTP 200، مباشرة أو بعد تحويل) في فحص بتاريخ 2026-12-19. الفحص الآلي الأسبوعي ما زال قيد الإعداد.','A specific page at the official body; its link responded (HTTP 200, directly or after a redirect) in a check on 2026-12-19. Weekly automated checking is still being set up.')],[P('آخر مراجعة للمحتوى','Content last reviewed'),REFS_REVIEWED],[P('الحالة (ساري/ملغى)','Status (current/withdrawn)'),P('غير موثقة هنا، راجع المصدر الرسمي','Not recorded here; check the official source')]);
  const tbl=el('div',{className:'card'});
  for(const [k,v] of rows)tbl.append(el('div',{},el('small',{},k),el('br'),el('b',{dir:'auto'},v)));
  const msg=`${ar?r.ar:r.en}\n${r.url}\n\nSafety Step: ${location.origin}`;
  app.append(back(['refs'],P('رجوع للمراجع','Back to references')),el('h1',{},ar?r.ar:r.en),tag(ty,RTS[ty][ar?0:1]),el('p',{},ar?r.sa:r.se),el('p',{},el('small',{},ar?r.se:r.sa)),tbl);
  if(ty==='std')app.append(el('p',{className:'note'},P('معيار مدفوع ومحمي بحقوق النشر. نعرض بياناته وملخصاً أصلياً فقط، والنص الكامل من الجهة المصدرة.','This is a paid, copyrighted standard. We show its details and an original summary only; the full text is at the issuing body.')));
  if(ty==='edu'&&r.org==='NEBOSH')app.append(el('p',{className:'note'},P('NEBOSH جهة تعليمية مانحة للمؤهلات وليست جهة إصدار تشريعات أو معايير تنظيمية.','NEBOSH is an awarding body for qualifications, not a regulator or standard-setting body.')));
  app.append(link(r.url,r.pdf?P('فتح الملف (PDF) من المصدر الرسمي','Open the file (PDF) at the official source'):P('افتح المصدر الرسمي','Open the official source')),
    el('button',{className:'alt',onclick:()=>{if(navigator.share)navigator.share({title:'Safety Step',text:msg}).catch(()=>{});else open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener')}},t('shareAny')));
  const rf=relatedForms([r.ar,r.en,r.topic].join(' '));
  if(rf.length){app.append(el('h2',{},P('نماذج مرتبطة','Related templates')));rf.forEach(f=>app.append(el('button',{className:'alt',onclick:()=>go('form',f.id)},f[lang])))}
};

/* ---------- البيئة ---------- */
H.env=function(){
  app.append(el('h1',{},P('البيئة والاستدامة','Environment & sustainability')),
    el('p',{className:'note'},P('مواضيع بيئية عملية بصياغتنا للتعلم والتوعية، مع روابط للمصادر الرسمية. هذا المحتوى ليس استشارة قانونية، فارجع للأنظمة السارية والجهة المختصة.','Practical environmental topics in our own words for learning and awareness, with links to official sources. This is not legal advice; refer to the regulations in force and the competent authority.')));
  TOPICS.forEach(x=>app.append(el('button',{className:'alt',onclick:()=>go('topic',x.id)},el('b',{},x[lang]),el('br'),el('small',{},x.d[lang==='ar'?0:1].slice(0,110)+'…'))));
  if(typeof ENV_KPIS!=='undefined')app.append(el('button',{className:'alt',onclick:()=>go('kpis')},el('b',{},P('مؤشرات الأداء البيئي (15 مؤشراً)','Environmental KPIs (15 indicators)')),el('br'),el('small',{},P('الصيغة والوحدة وحد القياس ومصدر البيانات لكل مؤشر.','Formula, unit, measurement boundary and data source for each.'))));
  app.append(el('p',{className:'note'},P('نضيف مواضيع بيئية أخرى تدريجياً بعد مراجعة محتواها.','More environmental topics are added gradually after their content is reviewed.')),
    el('button',{className:'alt',onclick:()=>go('sds')},P('مواد كيميائية وSDS','Chemicals and SDS')));
};
const bl=(arr)=>el('ul',{className:'pts'},...arr.map(x=>el('li',{},x[lang==='ar'?0:1])));
H.topic=function(){
  const x=TOPICS.find(y=>y.id===view[1]);if(!x)return go('env');
  const i=lang==='ar'?0:1;
  app.append(back(['env'],P('رجوع للبيئة','Back to environment')),el('h1',{},x[lang]),el('p',{},x.d[i]),
    ...(x.why?[el('h2',{},P('لماذا يهم','Why it matters')),el('p',{},x.why[i])]:[]),
    el('h2',{},P('المخاطر والتأثيرات','Risks and impacts')),bl(x.risks),
    el('h2',{},P('الضوابط والمتطلبات الأساسية','Controls and basic requirements')),bl(x.ctl),
    el('h2',{},P('أمثلة عملية','Practical examples')),bl(x.ex),
    el('h2',{},P('مسؤوليات مهندس أو مشرف البيئة','Environmental engineer or supervisor duties')),bl(x.resp),
    el('h2',{},P('قائمة فحص سريعة','Quick checklist')),el('ul',{className:'pts'},...(x.chk||x.ctl).map(c=>el('li',{},'☐ '+c[i]))));
  if(x.rel)app.append(el('p',{className:'note'},P('نماذج ومراجع ذات صلة في Safety Step: ','Related Safety Step forms and references: ')+x.rel));
  if(x.chems.length){app.append(el('h2',{},P('مواد كيميائية مرتبطة','Related chemicals')));x.chems.forEach(id=>{const c=CHEMS.find(z=>z.id===id);app.append(el('button',{className:'alt',onclick:()=>go('chem',c.id)},c[lang]+' · CAS '+c.cas))})}
  app.append(el('h2',{},P('المصادر الرسمية','Official sources')));
  x.refs.forEach(r=>app.append(link(r[2],r[i])));
  app.append(el('small',{},P('آخر مراجعة للمحتوى: ','Content last reviewed: '),el('bdi',{dir:'ltr'},REFS_REVIEWED)),
    el('button',{className:'alt noprint',onclick:()=>{const m=`${x[lang]}\n\nSafety Step: ${location.origin}`;if(navigator.share)navigator.share({title:'Safety Step',text:m}).catch(()=>{});else open('https://wa.me/?text='+encodeURIComponent(m),'_blank','noopener')}},t('shareAny')));
};

/* ---------- SDS ---------- */
let CIDX=null;
function findChems(raw){
  CIDX=CIDX||CHEMS.map(c=>({c,tn:norm(c.ar+' '+c.en),hn:norm([c.ar,c.en,c.cas,c.syn].join(' '))}));
  if(!norm(raw))return CHEMS.slice();
  return rankWithFix(CIDX,raw).list.map(x=>x.c);
}
H.sds=function(){
  const fin=el('div',{}),live=el('div',{id:'chemlivebox'});
  const box=searchBox('__sq',P('اسم عربي أو إنجليزي أو تجاري أو رقم CAS','Arabic, English or trade name, or CAS number'),draw);
  const list=el('div',{id:'sdslist'});list.style.cssText='display:flex;flex-direction:column;gap:8px';
  function draw(){
    const qv=(window.__sq||'').trim(),r=findChems(qv);list.replaceChildren();fin.replaceChildren(chemFinder(qv,live));
    r.forEach(c=>{
      const has=SDSFILES.some(f=>f.chem===c.id);
      list.append(el('button',{className:'alt',onclick:()=>go('chem',c.id)},el('b',{dir:'auto'},c[lang]),el('br'),el('small',{},'CAS '+c.cas+' · '+(has?P('SDS متوفر في التطبيق','SDS in the app'):P('SDS غير متوفر في التطبيق','SDS not in the app')))));
    });
    if(!r.length){
      list.append(el('p',{className:'note'},P('هذه المادة غير مضافة بعد. لا نعرض معلومات غير موثقة عنها. للوصول لنشرتها: ابحث عنها في قاعدة PubChem لبيانات الخطر، واطلب نشرة منتجك من المصنّع أو المورّد.','This chemical is not added yet, and we show no unverified information about it. To find its data: look it up in PubChem for hazard data and ask your manufacturer or supplier for your product SDS.')),
        link('https://pubchem.ncbi.nlm.nih.gov/#query='+encodeURIComponent(qv),P('ابحث عنها في PubChem (بيانات خطر، ليست SDS منتج)','Look it up in PubChem (hazard data, not a product SDS)')),
        link('https://www.google.com/search?q='+encodeURIComponent(qv+' safety data sheet SDS'),P('بحث مخصص عن نشرة SDS (لم يتم التحقق من النتائج)','Custom search for an SDS (results not verified)')));
    }
  }
  const guides=el('div',{className:'card'},el('b',{},P('أدلة ومراجع','Guides')),
    el('button',{className:'alt',onclick:()=>go('sds16')},P('أقسام نشرة SDS الستة عشر','The 16 SDS sections')),
    el('button',{className:'alt',onclick:()=>go('ghs9')},P('رموز GHS التسعة','The nine GHS pictograms')),
    el('button',{className:'alt',onclick:()=>go('chemchk')},P('قوائم فحص كيميائية','Chemical checklists')));
  app.append(el('h1',{},P('SDS والسلامة الكيميائية','SDS & chemical safety')),
    el('p',{className:'note'},P('الملخصات هنا عامة وبصياغتنا، وليست نشرات المصنّعين. نشرة المنتج الذي بين يديك هي المرجع، فاقرأها قبل الاستخدام.','Summaries here are general and in our own words; they are not manufacturer SDSs. The SDS of the product in your hand is the authority, so read it before use.')),
    box,fin,live,list,guides,el('small',{},CHEMS.length+P(' مادة مضافة · آخر مراجعة للمحتوى: ',' chemicals added · content last reviewed: ')+SDS_REVIEWED));draw();
};
H.chem=function(){
  const c=CHEMS.find(x=>x.id===view[1]);if(!c)return go('sds');
  const i=lang==='ar'?0:1,files=SDSFILES.filter(f=>f.chem===c.id);
  app.append(back(['sds'],P('رجوع','Back')),el('h1',{},c[lang]),el('p',{},el('b',{},'CAS '),el('bdi',{dir:'ltr'},c.cas)));
  if(files.length){
    files.forEach(f=>{
      const card=el('div',{className:'card'},tag('',f.type==='mfr'?'Manufacturer Original SDS':'Verified Supplier SDS'),el('b',{},f.mfr),el('small',{},P('تاريخ المراجعة: ','Revision date: ')+f.rev));
      card.append(link(f.file,P('فتح / تحميل','Open / download')),el('button',{className:'alt',onclick:()=>{const w=open(f.file);if(w)w.addEventListener('load',()=>w.print())}},P('طباعة','Print')));
      app.append(card);
    });
  }else{
    const mi=el('input',{placeholder:P('اسم منتجك أو الشركة المصنعة (اختياري)','Your product or manufacturer name (optional)'),dir:'auto'});
    app.append(el('div',{className:'card'},el('b',{},'SDS not available in SAFETY STEP'),el('span',{},P('لا يوجد ملف SDS متحقق منه لهذه المادة داخل التطبيق.','There is no verified SDS file for this chemical in the app.')),
      link(c.pc,'Open Original SDS Source'),
      el('small',{},c.src==='pub'?P('يفتح صفحة هذه المادة في PubChem (المعاهد الأمريكية للصحة): بيانات خطر وتصنيف للمادة نفسها. هي ليست نشرة SDS لمنتج تجاري بعينه، فاطلب نشرة منتجك من المصنّع أو المورّد.','Opens this chemical\'s page in PubChem (US NIH): hazard and classification data for the substance itself. It is not the SDS of a specific commercial product, so ask your manufacturer or supplier for your product SDS.'):c.src==='osha'?P('يفتح صفحة هذه المادة في قاعدة بيانات OSHA للمواد الكيميائية المهنية. هي ليست نشرة SDS لمنتج تجاري بعينه، فاطلب نشرة منتجك من المصنّع أو المورّد.','Opens this chemical\'s page in the OSHA Occupational Chemical Database. It is not the SDS of a specific commercial product, so ask your manufacturer or supplier for your product SDS.'):P('يفتح صفحة هذه المادة في دليل NIOSH للمخاطر الكيميائية. هي ليست نشرة SDS لمنتج تجاري بعينه، فاطلب نشرة منتجك من المصنّع أو المورّد.','Opens this chemical\'s page in the NIOSH Pocket Guide to Chemical Hazards. It is not the SDS of a specific commercial product, so ask your manufacturer or supplier for your product SDS.')),
      el('small',{},P('درجة التحقق من الرابط (2026-12-19): ','Link verification (2026-12-19): ')+(c.src==='pub'?P('صفحة محددة للمادة، استجابت HTTP 200.','substance-specific page, responded HTTP 200.'):P('صفحة محددة للمادة. الموقع يحظر الفحص الآلي (403) لكن الصفحة قُرئت كاملة في متصفح بالتاريخ نفسه.','substance-specific page. The site blocks automated checks (403) but the page was read in full in a browser on the same date.'))),
      mi,el('button',{className:'alt',onclick:()=>open('https://www.google.com/search?q='+encodeURIComponent(c.en+' '+mi.value+' safety data sheet SDS'),'_blank','noopener')},P('بحث مخصص عن SDS الشركة المصنعة (لم يتم التحقق من النتائج)','Custom search for the manufacturer SDS (results not verified)'))));
  }
  const sec=(ti,tx)=>[el('h2',{},ti),el('p',{},tx[i])];
  app.append(el('div',{className:'card'},el('small',{},P('المصدر: ملخص أعدّته Safety Step للتوعية من بيانات تصنيف عامة. درجة التحقق: غير متحقق من نشرة مصنّع. آخر مراجعة للمحتوى: ','Source: an awareness summary prepared by Safety Step from general classification data. Verification: not checked against a manufacturer SDS. Content last reviewed: ')+SDS_REVIEWED)),
    el('h2',{},P('التصنيف (GHS) المعتاد','Typical GHS classification')),el('p',{},c.cls[i]),
    c.ghs?el('small',{},el('b',{},P('ملخص H-codes من المصدر الرسمي: ','H-code summary from the official source: ')),el('bdi',{dir:'ltr'},c.ghs)):'',
    el('small',{},P('التصنيف الفعلي يعتمد على تركيز المنتج وتركيبته، فراجع نشرته.','Actual classification depends on the product concentration and composition; check its SDS.')),
    c.dep?el('p',{className:'note'},el('b',{},P('تنبيه: التركيز / المنتج. ','Note: concentration / product. ')),c.dep[i]):'',
    ...sec(P('الأخطار الرئيسية','Main hazards'),c.haz),...sec(P('معدات الوقاية','Required PPE'),c.ppe),...sec(P('الإسعافات الأولية','First aid'),c.fa),
    ...sec(P('مكافحة الحريق','Fire fighting'),c.fire),...sec(P('التسرب العرضي','Accidental release'),c.rel),...sec(P('المناولة والتخزين','Handling and storage'),c.hs),
    el('h2',{},P('حدود التعرض','Exposure controls')),el('p',{},P('حدود التعرض تختلف بحسب الجهة والدولة. اعتمد القيم الواردة في نشرة منتجك وفي الأنظمة المحلية السارية.','Exposure limits differ by authority and country. Use the values in your product SDS and the local regulations in force.')),
    el('h2',{},P('الأثر البيئي والتخلص','Environmental impact and disposal')),el('p',{},c.env[i]),
    el('button',{className:'alt',onclick:()=>go('topic','spill')},P('التسربات والطوارئ البيئية','Spill and environmental emergency')),
    el('button',{className:'alt',onclick:()=>go('topic','waste')},P('إدارة المخلفات','Waste management')),
    el('p',{className:'note'},P('الأسماء الشعبية العربية (مثل ماء النار، روح الملح، ماء جافيل، السولار، النشادر، كلور بودرة) مستخدمة للبحث فقط وتختلف من بلد لآخر، ولم تُراجع على مصدر عربي رسمي. اعتمد الاسم العلمي ورقم CAS دائماً.','Popular Arabic names are used for search only; they vary by country and were not checked against an official Arabic source. Always rely on the systematic name and CAS number.')),
    el('p',{className:'note'},P('هذا ملخص عام من Safety Step للتوعية، وليس نشرة بيانات سلامة معتمدة ولا بديلاً عنها.','This is a general Safety Step awareness summary. It is not an approved safety data sheet and does not replace one.')));
};

/* ---------- الأدوات والنماذج ---------- */
H.tools=function(){
  app.append(el('h1',{},P('أدوات ونماذج السلامة','HSE tools & forms')),
    el('p',{className:'note'},P('نماذج إرشادية من إعداد Safety Step. هي ليست نماذج معتمدة من OSHA أو ISO أو أي جهة، وتحتاج مراجعة واعتماداً من جهتك قبل استخدامها في الموقع.','Guidance templates prepared by Safety Step. They are not approved by OSHA, ISO or any body and need review and approval by your organisation before site use.')));
  app.append(el('button',{className:'alt',onclick:()=>go('units')},el('b',{},P('محول الوحدات','Unit converter')),el('br'),el('small',{},P('طول ووزن وضغط وحرارة وتدفق وغيرها، يعمل دون إنترنت.','Length, mass, pressure, temperature, flow and more; works offline.'))));
  app.append(el('button',{className:'alt',onclick:()=>go('riskcalc')},el('b',{},P('حاسبة درجة الخطر','Risk score calculator')),el('br'),el('small',{},P('اختر الاحتمال والشدة فتظهر الدرجة والمستوى واللون.','Pick likelihood and severity to get the score, level and colour.'))));
  FORMS.forEach(f=>app.append(el('button',{className:'alt',onclick:()=>go('form',f.id)},el('b',{},f[lang]),el('br'),el('small',{},f.d[lang==='ar'?0:1]))));
  app.append(el('p',{className:'note'},P('نبدأ بالأداة ونموذجين، ونضيف الباقي بعد المراجعة.','We start with this tool and two templates, and add the rest after review.')));
};
H.form=function(){
  const f=FORMS.find(x=>x.id===view[1]);if(!f)return go('tools');
  const key='form_'+f.id,i=lang==='ar'?0:1;
  const S=load(key,{rows:[{}],m:{}});if(!S.rows.length)S.rows=[{}];
  if(!S.m.date)S.m.date=new Date().toISOString().slice(0,10);
  if(S.m.by==null)S.m.by=user?.name||'';
  const sv=()=>save(key,S);
  const inp=(obj,k,label,type)=>{const e=el(type==='ta'?'textarea':'input',{value:obj[k]||'',rows:2,oninput:ev=>{obj[k]=ev.target.value;sv();if(obj.__r)obj.__r()}});if(type==='date')e.type='date';if(type==='ta')e.value=obj[k]||'';e.dir='auto';return el('label',{className:'f'},label,e)};
  const head=el('div',{className:'formhead'},el('img',{src:'icon-192.png',alt:'Safety Step'}),el('div',{},el('b',{},'SAFETY STEP'),el('br'),el('b',{},f[lang]),el('br'),el('small',{},`${P('رقم النموذج','Form no.')}: ${f.no} · ${P('الإصدار','Version')}: ${f.ver}`)));
  const meta=el('div',{className:'card'},inp(S.m,'date',P('التاريخ','Date'),'date'),inp(S.m,'site',P('المشروع / الموقع','Project / site')),inp(S.m,'dept',P('القسم','Department')),inp(S.m,'by',P('أعدّه','Prepared by')),inp(S.m,'rev',P('راجعه / اعتمده','Reviewed / approved by')));
  if(f.id==='jsa'){meta.append(inp(S.m,'job',P('المهمة','Job title')),inp(S.m,'team',P('أفراد الفريق','Team members'),'ta'))}
  const rowsBox=el('div',{});rowsBox.style.cssText='display:flex;flex-direction:column;gap:10px';
  const num=(o,k,label,arr)=>{const s=el('select',{onchange:e=>{o[k]=+e.target.value||0;sv();o.__r&&o.__r()}},el('option',{value:'',selected:!o[k]},'—'),...[1,2,3,4,5].map(n=>el('option',{value:n,selected:o[k]===n},arr?`${n} — ${arr[n-1][i]}`:String(n))));return el('label',{className:'f'},label,s)};
  const hint=P('اختر الاحتمال والشدة لتظهر الدرجة','Pick likelihood and severity to see the score');
  const paintS=(e,l,sv_,pre)=>{if(!l||!sv_){e.textContent=pre+': '+hint;e.style.color='';e.style.border='3px dashed #888';e.style.background='transparent';return}const x=l*sv_,b=band(x);e.textContent=`${pre}: ${x} · ${b[1][i]}`;e.style.color=b[2];e.style.border='3px solid '+b[2];e.style.background='transparent';e.title=RACT[bandIx(x)][i]};
  let mxDraw=()=>{};
  const rsum=el('div',{className:'card',id:'rsum'});const pts=()=>S.rows.map((r,n)=>[r.l,r.s,String(n+1)]).filter(q=>q[0]&&q[1]);
  const upd=()=>{mxDraw();if(f.id!=='ra')return;const sc=S.rows.filter(r=>r.l&&r.s).map(r=>r.l*r.s);if(!sc.length){rsum.replaceChildren(el('b',{},P('ملخص المخاطر','Risk summary')),el('div',{},hint));return}const _x=0;const cnt=BANDS.map((b,ix)=>sc.filter(x=>bandIx(x)===ix).length);rsum.replaceChildren(el('b',{},P('ملخص المخاطر','Risk summary')),el('div',{},BANDS.map((b,ix)=>`${b[1][i]}: ${cnt[ix]}`).join(' · ')),el('div',{},`${P('أعلى درجة قبل الضوابط','Highest score before controls')}: ${Math.max(...sc)}`));if(Math.max(...sc)>=17)rsum.append(el('b',{style:'color:#A3001E'},'⛔ '+RACT[3][i]))};
  function draw(){
    rowsBox.replaceChildren();
    S.rows.forEach((r,n)=>{
      const card=el('div',{className:'card'});
      card.append(el('b',{},(f.id==='ra'?P('الخطر ','Hazard '):P('الخطوة ','Step '))+(n+1)));
      if(f.id==='ra'){
        const sc=el('span',{className:'score'});
        const sc2=el('span',{className:'score'});
        r.__r=()=>{paintS(sc,r.l,r.s,P('درجة الخطر قبل الضوابط','Risk score before controls'));paintS(sc2,r.l2,r.s2,P('الدرجة بعد الضوابط','Score after controls'));upd()};
        card.append(inp(r,'h',P('الخطر','Hazard'),'ta'),inp(r,'who',P('من قد يتأذى','Who may be harmed')),num(r,'l',P('الاحتمال قبل الضوابط (1-5)','Likelihood before controls (1-5)'),LKL),num(r,'s',P('شدة الضرر قبل الضوابط (1-5)','Severity before controls (1-5)'),SVL),sc,inp(r,'c',P('إجراءات التحكم','Control measures'),'ta'),num(r,'l2',P('الاحتمال بعد الضوابط (1-5)','Likelihood after controls (1-5)'),LKL),num(r,'s2',P('شدة الضرر بعد الضوابط (1-5)','Severity after controls (1-5)'),SVL),sc2,inp(r,'p',P('المسؤول','Responsible person')),inp(r,'a',P('إجراء تصحيحي / ملاحظات','Corrective action / notes'),'ta'));
        r.__r();
      }else{
        const sc=el('span',{className:'score'});
        r.__r=()=>{paintS(sc,r.l,r.s,P('درجة الخطر','Risk score'));upd()};
        card.append(inp(r,'step',P('خطوة العمل','Job step'),'ta'),inp(r,'h',P('الأخطار','Hazards'),'ta'),num(r,'l',P('الاحتمال (1-5)','Likelihood (1-5)'),LKL),num(r,'s',P('شدة الضرر (1-5)','Severity (1-5)'),SVL),sc,inp(r,'c',P('إجراءات التحكم','Control measures'),'ta'),inp(r,'p',P('المسؤول','Responsible person')));
        r.__r();
      }
      if(S.rows.length>1)card.append(el('button',{className:'alt noprint',onclick:()=>{S.rows.splice(n,1);sv();draw()}},P('حذف','Remove')));
      rowsBox.append(card);
    });
  }
  draw();upd();
  const sig=el('div',{className:'card'},el('b',{},P('التوقيعات','Signatures')),inp(S.m,'notes',P('ملاحظات','Notes'),'ta'),el('div',{},P('المُعِد: ______________   المراجع/المعتمد: ______________','Prepared: ______________   Reviewed/approved: ______________')));
  const band_=el('p',{className:'note'},P('الدرجة = الاحتمال × الشدة. 1-4 منخفض، 5-9 متوسط، 10-16 مرتفع، 17-25 حرج. هذه حدود إرشادية، وعدّلها حسب إجراء جهتك.','Score = likelihood × severity. 1-4 low, 5-9 medium, 10-16 high, 17-25 critical. These bands are guidance; adjust them to your organisation procedure.'));
  const mxBox=el('div',{className:'card'},el('b',{},P('مصفوفة المخاطر','Risk matrix')));mxDraw=()=>{mxBox.replaceChildren(mxBox.firstChild,riskMatrix(pts()))};mxDraw();
  app.append(back(['tools'],P('رجوع للأدوات','Back to tools')),head,el('p',{className:'note'},P('نموذج إرشادي من Safety Step، غير معتمد من أي جهة رسمية، ويحتاج مراجعة واعتماداً من جهتك قبل التطبيق.','A Safety Step guidance template, not approved by any official body; it needs review and approval by your organisation before use.')),meta,band_,rsum,rowsBox,
    el('button',{className:'alt noprint',onclick:()=>{S.rows.push({});sv();draw();upd();mxDraw()}},P('إضافة صف','Add a row')),mxBox,sig,
    el('button',{className:'noprint',onclick:()=>print()},P('طباعة / حفظ PDF','Print / save as PDF')),
    el('small',{className:'noprint'},P('يُحفظ ما تكتبه تلقائياً على هذا الجهاز فقط.','What you type is saved automatically on this device only.')),
    el('button',{className:'alt noprint',onclick:()=>{if(confirm(P('مسح كل بيانات النموذج؟','Clear all form data?'))){localStorage.removeItem(key);go('form',f.id)}}},P('مسح النموذج','Clear form')));
};

/* ---------- الإعدادات: المظهر والسطوع ---------- */
H.apply=function(){
  const th=load('theme','system'),dark=th==='dark'||(th==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme=dark?'dark':'light';
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=dark?'#181214':'#96284D';
  let d=document.getElementById('dim');if(!d){d=el('div',{id:'dim'});document.body.append(d)}
  d.style.opacity=String(Math.max(0,Math.min(0.5,(100-load('bright',100))/100)));
};
matchMedia('(prefers-color-scheme: dark)').addEventListener&&matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>H.apply());
function installBlock(){
  const c=el('div',{className:'card',id:'instset'},el('b',{},P('تثبيت التطبيق','Install the app')));
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  if(isStandalone()){c.append(el('span',{},P('التطبيق مثبّت على هذا الجهاز.','The app is installed on this device.')));return c}
  if(__ip){c.append(el('span',{},P('ثبّت Safety Step ليفتح من شاشتك مثل أي تطبيق.','Install Safety Step so it opens from your screen like any app.')),el('button',{id:'instbtn',onclick:async()=>{const e=__ip;__ip=null;try{await e.prompt();await e.userChoice}catch(x){}render()}},P('تثبيت التطبيق','Install app')))}
  else if(ios)c.append(el('span',{},P('في Safari اضغط زر المشاركة ثم "إضافة إلى الشاشة الرئيسية".','In Safari tap the Share button, then "Add to Home Screen".')));
  else c.append(el('span',{},P('من قائمة المتصفح اختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية". إن لم يظهر الخيار فقد لا يدعم متصفحك التثبيت.','From the browser menu choose "Install app" or "Add to Home Screen". If the option is missing, your browser may not support installing.')));
  return c;
}
H.settings=function(){
  const th=load('theme','system'),b=load('bright',100);
  const opt=(v,ar,en)=>el('label',{className:'card'},el('span',{},el('input',{type:'radio',name:'th',checked:th===v,onchange:()=>{save('theme',v);H.apply()}}),' '+P(ar,en)));
  const sl=el('input',{type:'range',min:50,max:100,step:5,value:b,oninput:e=>{save('bright',+e.target.value);H.apply();val.textContent=e.target.value+'%'}});sl.style.cssText='width:100%;min-height:48px';
  const val=el('b',{},b+'%');
  app.append(el('h1',{},P('المظهر والسطوع','Display & brightness')),installBlock(),el('h2',{},P('المظهر','Theme')),
    opt('light','فاتح','Light'),opt('dark','داكن','Dark'),opt('system','حسب إعدادات الجهاز','System default'),
    el('h2',{},P('سطوع واجهة التطبيق','App interface brightness')),el('div',{},sl),el('div',{},val),
    el('p',{className:'note'},P('هذا الخيار يعتّم واجهة التطبيق فقط، ولا يغيّر سطوع شاشة هاتفك. لتغيير سطوع الهاتف استخدم إعدادات الجهاز.','This option dims the app interface only. It does not change your phone screen brightness; use the device settings for that.')),
    el('button',{className:'alt',onclick:()=>{save('theme','system');save('bright',100);H.apply();go('settings')}},P('استعادة الافتراضي','Reset to default')));
};

/* ---------- التنقل السفلي ---------- */
H.nav=function(cur){
  H.instBar(cur);
  let n=document.getElementById('bnav');
  if(!n){n=el('nav',{id:'bnav'});document.body.append(n)}
  n.hidden=cur===null;
  const items=[['home',IC.home,['الرئيسية','Home'],['home']],['training',IC.train,['التدريب','Training'],['training']],['search',IC.search,['بحث','Search'],['search']],['certs',IC.cert,['شهاداتي','Certificates'],['certs']]];
  const grp={home:['home','aware','refs','ref','stdtopics','stdtopic','env','topic','sds','chem','sds16','ghs9','chemchk','tools','form','units','riskcalc','kpis','settings'],training:['training','course','quiz','cert'],search:['search'],certs:['certs']};
  n.replaceChildren(...items.map(([id,icn,ti,act])=>{
    const b=el('button',{className:grp[id].includes(cur)?'on':'',onclick:()=>go(...act)},ic(icn),ti[lang==='ar'?0:1]);
    if(grp[id].includes(cur))b.setAttribute('aria-current','page');
    return b;
  }));
  n.setAttribute('aria-label',P('التنقل الرئيسي','Main navigation'));
  const g=document.getElementById('gear');if(g)g.setAttribute('aria-label',P('المظهر والسطوع','Display and brightness'));
};
