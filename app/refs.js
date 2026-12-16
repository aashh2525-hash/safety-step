// مراجع السلامة: روابط لمصادر رسمية + ملخصات بصياغتنا. لا ننسخ نصوصاً ولا شعارات.
// آخر مراجعة للروابط والملخصات:
const REFS_REVIEWED='2026-12-16';
const REFS_NOTE=['هذه الصفحة تجميع لروابط مصادر رسمية مع ملخصات تعريفية بصياغتنا. Safety Step غير تابع لـ OSHA أو ISO أو NEBOSH أو أي جهة حكومية، ولا يمثلها، وشهادته غير معتمدة منها. النصوص الكاملة والمعايير ملك أصحابها، فاقرأها من مصدرها الرسمي. هذا المحتوى للتوعية وليس استشارة قانونية، فارجع للأنظمة السعودية السارية وللجهة المختصة.','This page collects links to official sources with introductory summaries in our own words. Safety Step is not affiliated with, endorsed by, or representing OSHA, ISO, NEBOSH or any government body, and its certificates are not accredited by them. Full texts and standards belong to their owners, so read them at the official source. This content is for awareness only and is not legal advice; refer to the Saudi regulations in force and the competent authority.'];
const REF_ORGS={"OSHA": ["OSHA (وزارة العمل الأمريكية)", "OSHA (US Dept. of Labor)"], "ISO": ["ISO", "ISO"], "NEBOSH": ["NEBOSH", "NEBOSH"], "INTL": ["منظمات دولية", "International bodies"], "SA": ["السعودية", "Saudi Arabia"], "EG": ["مصر", "Egypt"], "OTHER": ["مصادر أخرى", "Other sources"]};
const REFS=[
{
"org": "OSHA",
"ar": "استخدام طفاية الحريق",
"en": "Using a fire extinguisher",
"sa": "خطوات PASS، ومتى تحاول إطفاء الحريق ومتى تخرج فوراً.",
"se": "The PASS steps, and when to fight a fire and when to leave at once.",
"url": "https://osha.gov/etools/evacuation-plans-procedures/emergency-standards/portable-extinguishers/use",
"topic": "fire"
},
{
"org": "OSHA",
"ar": "عزل الطاقة قبل الصيانة (LOTO)",
"en": "Control of hazardous energy (LOTO)",
"sa": "النص الرسمي للمعيار الأمريكي 1910.147، ويشمل التحقق من العزل وفصل الطاقة قبل العمل على المعدة.",
"se": "The official US standard 1910.147, including verifying isolation before working on equipment.",
"url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147",
"topic": "electrical"
},
{
"org": "OSHA",
"ar": "الحماية الشخصية من السقوط",
"en": "Personal fall protection",
"sa": "المعيار 1910.140: فحص معدات الحماية من السقوط قبل كل وردية، ومتطلبات نقاط الربط.",
"se": "Standard 1910.140: inspect fall protection before each shift, plus anchorage requirements.",
"url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.140",
"topic": "height"
},
{
"org": "OSHA",
"ar": "الإجهاد الحراري: ماء وراحة وظل",
"en": "Heat: water, rest, shade",
"sa": "إرشادات لتقليل مخاطر الحرارة، منها شرب الماء بانتظام وعدم انتظار العطش.",
"se": "Guidance for reducing heat risk, including drinking water regularly and not waiting for thirst.",
"url": "https://osha.gov/heat-exposure/water-rest-shade",
"topic": "health"
},
{
"org": "OSHA",
"ar": "تحليل مخاطر الوظيفة (JHA)",
"en": "Job hazard analysis (JHA)",
"sa": "كتيب OSHA 3071: كيف تقسم المهمة إلى خطوات وتحدد مخاطر كل خطوة وتراجعها دورياً.",
"se": "OSHA 3071 booklet: how to break a job into steps, find each step's hazards and review them regularly.",
"url": "https://osha.gov/sites/default/files/publications/osha3071.pdf",
"pdf": true,
"topic": "general"
},
{
"org": "OSHA",
"ar": "التحقيق في الحوادث والحوادث الوشيكة",
"en": "Incident and near-miss investigation",
"sa": "لماذا تُحقَّق الحوادث الوشيكة، وكيف يُبحث عن الأسباب الجذرية بدل لوم الأشخاص.",
"se": "Why near misses should be investigated, and how to look for root causes instead of blaming people.",
"url": "https://osha.gov/incident-investigation",
"topic": "general"
},
{
"org": "OSHA",
"ar": "حق رفض العمل الخطر (نظام أمريكي)",
"en": "Right to refuse dangerous work (US rule)",
"sa": "شروط حق الرفض في الولايات المتحدة، وهي ضيقة. الأنظمة السعودية قد تختلف.",
"se": "The conditions for the right to refuse in the US, which are narrow. Saudi rules may differ.",
"url": "https://osha.gov/workers/right-to-refuse",
"topic": "general"
},
{
"org": "OSHA",
"ar": "الرافعات: البقاء بعيداً عن الحمل",
"en": "Cranes: keeping clear of the load",
"sa": "المعيار 1926.1425: منع التواجد في منطقة سقوط الحمل المعلق إلا في حالات محددة.",
"se": "Standard 1926.1425: no one in the fall zone of a suspended load, except in listed cases.",
"url": "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1425",
"topic": "lifting"
},
{
"org": "OSHA",
"ar": "مكتبة منشورات OSHA",
"en": "OSHA publications library",
"sa": "كتيبات وإرشادات ومطبوعات حسب الموضوع واللغة.",
"se": "Booklets, guides and fact sheets by topic and language.",
"url": "https://www.osha.gov/publications/all",
"topic": "general"
},
{
"org": "ISO",
"ar": "ISO 45001:2018",
"en": "ISO 45001:2018",
"sa": "معيار دولي لأنظمة إدارة السلامة والصحة المهنية، يساعد المنشآت على تقليل المخاطر والإصابات. النص الكامل يُباع في متجر ISO، والصفحة فيها كتيب وشروحات مجانية.",
"se": "The international standard for occupational health and safety management systems, to help organizations reduce risk and harm. The full text is sold in the ISO store; the page has a free brochure and articles.",
"url": "https://www.iso.org/iso-45001-occupational-health-and-safety.html",
"topic": "general"
},
{
"org": "NEBOSH",
"ar": "الشهادة الدولية العامة (IGC)",
"en": "International General Certificate (IGC)",
"sa": "مؤهل مهني دولي في السلامة والصحة المهنية للمشرفين والمسؤولين. يُدرَّس عبر شركاء تعلم معتمدين من NEBOSH، وتتوفر لغات منها العربية.",
"se": "An international professional qualification in occupational health and safety for supervisors and managers. Taught through NEBOSH accredited learning partners; languages include Arabic.",
"url": "https://www.nebosh.org.uk/qualifications/international-general-certificate/",
"topic": "general"
},
{
"org": "SA",
"ar": "المجلس الوطني للسلامة والصحة المهنية",
"en": "National Council for Occupational Safety and Health",
"sa": "صفحة المجلس على موقع وزارة الموارد البشرية: رؤيته ورسالته (التوعية وتطوير التشريعات وربط التفتيش بإحصاءات الحوادث)، وفيها رابط موقعه الرسمي.",
"se": "The Saudi body working to raise occupational safety and health practice in the private sector to international best practice.",
"url": "https://hrsd.gov.sa/en/ministry/about-ministry/minister-headed/entities-headed/sosh",
"topic": "general"
},
{
"org": "SA",
"ar": "أحكام نظام العمل: سلامة العمال ورعايتهم الصحية",
"en": "Labor Law: worker safety and health care",
"sa": "ملخص من وزارة الموارد البشرية لأحكام السلامة والرعاية الصحية وإصابات العمل والتعويضات.",
"se": "A summary from the Ministry of Human Resources of the Labor Law provisions on safety, health care, work injuries and compensation.",
"url": "https://www.hrsd.gov.sa/care-about-you/health-and-safety",
"topic": "general"
},
{
"org": "EG",
"ar": "قانون العمل المصري رقم 14 لسنة 2025: السلامة والصحة المهنية",
"en": "Egyptian Labour Law No. 14 of 2025: occupational safety and health",
"sa": "الكتاب الرابع من القانون «السلامة والصحة المهنية وتأمين بيئة العمل». يتناول التزامات المنشأة، منها الحماية من مخاطر الحرارة والضوضاء (م 246) والمخاطر الهندسية كالآلات والكهرباء (م 247) وخطط الطوارئ وتدريب العمال عليها (م 253). النص من نسخة منشورة، فراجع الجريدة الرسمية للنص المعتمد.",
"se": "Book Four, “Occupational safety and health and securing the work environment”. It covers employer duties such as protection from heat and noise (Art. 246), engineering hazards like machinery and electricity (Art. 247), and emergency plans with worker training (Art. 253). The text is from a published copy; check the Official Gazette for the authoritative version.",
"url": "https://manshurat.org/node/76602",
"topic": "general"
},
{
"org": "EG",
"ar": "قانون العمل رقم 14 لسنة 2025: سجل FAOLEX",
"en": "Labour Law No. 14 of 2025: FAOLEX record",
"sa": "سجل القانون في قاعدة FAOLEX. بحسبه يبدأ العمل به أول يوم في الشهر التالي لمرور 90 يوماً على نشره في الجريدة الرسمية، ويلغي قانون العمل رقم 12 لسنة 2003.",
"se": "The law's record in the FAOLEX database. According to it, the law takes effect on the first day of the month after 90 days from publication in the Official Gazette, and repeals Labour Code No. 12 of 2003.",
"url": "https://leap.unep.org/en/countries/eg/national-legislation/law-no-14-2025-promulgating-labour-law",
"topic": "general"
},
{
"org": "OSHA",
"ar": "كتيب: عزل الطاقة (LOTO) OSHA 3120",
"en": "Booklet: Control of hazardous energy (LOTO), OSHA 3120",
"sa": "يشرح متطلبات المعيار 1910.147 عند صيانة الآلات: إجراءات القفل والبطاقة، والتدريب، والتفتيش. إصدار 2002 المنقح.",
"se": "Explains the 1910.147 requirements for servicing machines: lockout and tagout procedures, training and inspections. 2002 revised edition.",
"url": "https://osha.gov/Publications/osha3120.pdf",
"topic": "general",
"pdf": true
},
{
"org": "OSHA",
"ar": "كتيب: الخطة للطوارئ والإخلاء OSHA 3088",
"en": "Booklet: Planning for workplace emergencies and evacuations, OSHA 3088",
"sa": "كيف تبني خطة طوارئ: الإنذار، ومسارات الإخلاء، وحصر الأفراد، والإنقاذ، والإسعاف، والتدريب. إصدار 2001 المنقح.",
"se": "How to build an emergency action plan: alarms, evacuation routes, accounting for people, rescue, medical aid and training. 2001 revised edition.",
"url": "https://osha.gov/Publications/osha3088.pdf",
"topic": "general",
"pdf": true
},
{
"org": "OSHA",
"ar": "كتيب: السلامة الكهربائية OSHA 3075",
"en": "Booklet: Electrical safety, OSHA 3075",
"sa": "كيف تسبب الكهرباء الصعق والحروق والحرائق، ووسائل الحماية: العزل والتأريض والتغطية وLOTO. إصدار 2002 المنقح.",
"se": "How electricity causes shocks, burns and fires, and protective measures: insulation, grounding, guarding and LOTO. 2002 revised edition.",
"url": "https://osha.gov/sites/default/files/publications/osha3075.pdf",
"topic": "general",
"pdf": true
},
{
"org": "OSHA",
"ar": "كتيب: الحماية من السقوط في الإنشاءات OSHA 3146",
"en": "Booklet: Fall protection in construction, OSHA 3146",
"sa": "متطلبات الحماية من السقوط في الإنشاءات: قاعدة 6 أقدام، والدرابزين والشباك وأنظمة إيقاف السقوط، والتدريب. إصدار 2015.",
"se": "Fall protection requirements in construction: the 6-foot rule, guardrails, nets and personal fall arrest, and training. 2015 edition.",
"url": "https://www.osha.gov/Publications/OSHA3146.pdf",
"topic": "general",
"pdf": true
},
{
"org": "OSHA",
"ar": "نشرات التواصل بالمخاطر الكيميائية (HazCom)",
"en": "Hazard communication publications",
"sa": "نحو 20 نشرة: الملصقات والرموز، وأوراق بيانات السلامة (SDS)، والتدريب، وبرنامج التواصل بالمخاطر.",
"se": "About 20 publications: labels and pictograms, safety data sheets (SDS), training and hazard communication programs.",
"url": "https://www.osha.gov/publications/bytopic/hazard-communication",
"topic": "general"
},
{
"org": "NEBOSH",
"ar": "نبذة عن الشهادة الدولية IGC (ملف NEBOSH التعريفي)",
"en": "IGC fact sheet (NEBOSH leaflet)",
"sa": "ملف تعريفي مجاني من NEBOSH: إدارة السلامة، وتحديد المخاطر الشائعة ومراقبتها، وقياس الأداء، وتقييم المخاطر.",
"se": "A free NEBOSH fact sheet: managing health and safety, identifying and controlling common hazards, measuring performance and risk assessment.",
"url": "https://www.nebosh.org.uk/documents/igc-fact-sheet/nebosh-igc-factsheet.pdf",
"topic": "general",
"pdf": true
},
{
"org": "NEBOSH",
"ar": "مؤهلات NEBOSH الأخرى",
"en": "Other NEBOSH qualifications",
"sa": "قائمة مؤهلات NEBOSH في الصحة والسلامة والحريق والبيئة وغيرها.",
"se": "NEBOSH's list of qualifications in health and safety, fire, environmental and more.",
"url": "https://www.nebosh.org.uk/qualifications/",
"topic": "general"
},
{
"org": "INTL",
"ar": "منظمة العمل الدولية: السلامة والصحة في العمل",
"en": "ILO: Safety and health at work",
"sa": "بوابة المنظمة للسلامة والصحة المهنية: الاستراتيجية العالمية 2024-2030، والاتفاقيتان 155 و187، والإحصاءات والملفات الوطنية.",
"se": "The ILO portal on occupational safety and health: the Global Strategy 2024-30, Conventions 155 and 187, statistics and national profiles.",
"url": "https://www.ilo.org/topics-and-sectors/safety-and-health-work",
"topic": "general"
},
{
"org": "INTL",
"ar": "منظمة الصحة العالمية: حماية صحة العاملين",
"en": "WHO: Protecting workers' health",
"sa": "صحيفة وقائع عن أمراض العمل الشائعة، ودور الرعاية الأولية وخدمات الصحة المهنية في حماية العاملين.",
"se": "A fact sheet on common work-related diseases and how primary care and occupational health services can protect workers.",
"url": "https://www.who.int/news-room/fact-sheets/detail/protecting-workers%27-health",
"topic": "general"
},
{
"org": "INTL",
"ar": "الوكالة الأوروبية للسلامة والصحة في العمل (EU-OSHA)",
"en": "European Agency for Safety and Health at Work (EU-OSHA)",
"sa": "مواضيع ومنشورات وأدوات منها أداة تقييم المخاطر OiRA وموسوعة OSHwiki، وحملات توعية.",
"se": "Themes, publications and tools including the OiRA risk assessment tool, the OSHwiki and awareness campaigns.",
"url": "https://osha.europa.eu/en",
"topic": "general"
},
{
"org": "OTHER",
"ar": "أساسيات الصحة والسلامة للمنشآت (HSE بريطانيا)",
"en": "Health and safety basics for your business (UK HSE)",
"sa": "خطوات أساسية: سياسة السلامة، وتقييم المخاطر، والإبلاغ عن الحوادث، والتدريب، وإشراك العاملين، والإسعافات الأولية.",
"se": "Basic steps: a safety policy, risk assessment, reporting accidents, training, consulting workers and first aid.",
"url": "https://www.hse.gov.uk/simple-health-safety/index.htm",
"topic": "general"
},
{
"org": "OTHER",
"ar": "المعهد الوطني الأمريكي للسلامة والصحة المهنية (NIOSH)",
"en": "US National Institute for Occupational Safety and Health (NIOSH)",
"sa": "جهة بحثية أمريكية تابعة لمراكز السيطرة على الأمراض، تصدر أبحاثاً وتوصيات في السلامة المهنية.",
"se": "A US research agency within the CDC that publishes research and recommendations on workplace safety.",
"url": "https://www.cdc.gov/niosh/",
"topic": "general"
},
{
"org": "OTHER",
"ar": "تصاريح العمل (HSE بريطانيا HSG250)",
"en": "Permit-to-work systems (UK HSE HSG250)",
"sa": "إرشاد عن أنظمة تصاريح العمل: التخطيط وتقييم المخاطر والمراقبة والتدقيق.",
"se": "Guidance on permit-to-work systems: planning, risk assessment, monitoring and audit.",
"url": "https://www.hse.gov.uk/PUBNS/books/hsg250.htm",
"topic": "general"
},
{
"org": "OTHER",
"ar": "الزلازل: انخفض، غطِّ، تمسّك (Ready.gov)",
"en": "Earthquakes: drop, cover, hold on (Ready.gov)",
"sa": "كيف تتصرف أثناء الزلزال، ومتى تتجنب المصاعد.",
"se": "What to do during an earthquake, and when to avoid elevators.",
"url": "https://www.ready.gov/earthquakes",
"topic": "emergency"
},
{
"org": "OTHER",
"ar": "رائحة الغاز (هيئة ولاية كونتيكت)",
"en": "If you smell gas (Connecticut regulator)",
"sa": "خطوات التصرف عند شم رائحة غاز. المصدر أمريكي، فاتبع تعليمات شركة الغاز في بلدك.",
"se": "Steps if you smell gas. The source is American; follow your own gas company's instructions.",
"url": "https://portal.ct.gov/pura/gas-pipeline-safety/what-to-do-if--you-smell-natural-gas",
"topic": "emergency"
},
{
"org": "OTHER",
"ar": "اجتماعات السلامة القصيرة (WA L&I)",
"en": "Toolbox talks (WA L&I)",
"sa": "مواد جاهزة لاجتماع سلامة قصير في بداية الوردية.",
"se": "Ready-made material for a short safety meeting at the start of the shift.",
"url": "https://lni.wa.gov/safety-health/safety-training-materials/toolbox-talks",
"topic": "general"
}
];
function refsView(){
  const ar=lang==='ar',q0=(window.__rq||'').trim().toLowerCase();let org=window.__ro||'all';
  const back=el('button',{className:'alt',onclick:()=>go('home')},ar?'العودة للرئيسية':'Back to home');
  const note=el('div',{className:'card'},el('b',{},ar?'مراجع السلامة':'Safety references'),el('span',{},REFS_NOTE[ar?0:1]),el('small',{},(ar?'آخر مراجعة: ':'Last reviewed: '),el('bdi',{dir:'ltr'},REFS_REVIEWED)));
  note.style.borderColor='#96284D';
  const box=el('input',{type:'search',placeholder:ar?'ابحث في المراجع':'Search references',value:window.__rq||'',oninput:e=>{window.__rq=e.target.value;draw()}});
  const chips=el('div',{});chips.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:10px 0';
  const list=el('div',{});
  function draw(){
    const q=(window.__rq||'').trim().toLowerCase();
    chips.replaceChildren(...[['all',ar?'الكل':'All'],...Object.entries(REF_ORGS).map(([k,v])=>[k,v[ar?0:1]])].map(([k,n])=>{
      const b=el('button',{className:(window.__ro||'all')===k?'':'alt',onclick:()=>{window.__ro=k;draw()}},n);b.style.cssText='width:auto;padding:8px 14px;margin:0';return b}));
    list.replaceChildren();let n=0;
    for(const r of REFS){
      const ttl=ar?r.ar:r.en,sum=ar?r.sa:r.se,o=window.__ro||'all';
      if(o!=='all'&&r.org!==o)continue;
      if(q&&!(ttl+' '+sum+' '+r.org).toLowerCase().includes(q))continue;
      n++;
      const a=el('a',{href:r.url,target:'_blank',rel:'noopener noreferrer',dir:'ltr'},r.pdf?(ar?'فتح الملف (PDF) من المصدر':'Open the file (PDF) at the source'):(ar?'افتح المصدر الرسمي':'Open official source'));a.style.cssText='color:#96284D;font-weight:700;padding:6px 0';
      const c=el('div',{className:'card'},el('small',{},REF_ORGS[r.org][ar?0:1]),el('b',{},ttl),el('span',{},sum),a);list.append(c);
    }
    if(!n)list.append(el('p',{},ar?'لا توجد نتائج.':'No results.'));
  }
  app.append(back,note,box,chips,list);draw();
}
