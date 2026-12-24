// ملخصات سلامة المواد الكيميائية (بصياغتنا، للتوعية). ليست نشرات مصنّعين، ولا تغني عن نشرة المنتج.
// التصنيف المذكور "معتاد" ويختلف حسب التركيز والتركيبة. لا تواريخ مراجعة ولا بنود من نشرات أصلية.
const J=(...p)=>[p.map(x=>x[0]).join(' '),p.map(x=>x[1]).join(' ')];
const FA={
 eye:['العين: اشطف بالماء عدة دقائق مع إزالة العدسات.','Eyes: rinse with water for several minutes, removing contact lenses.'],
 eyec:['العين: اشطف فوراً بكمية كبيرة من الماء لمدة 15 دقيقة على الأقل مع إبقاء الجفون مفتوحة.','Eyes: rinse at once with plenty of water for at least 15 minutes, keeping the eyelids open.'],
 skin:['الجلد: اغسل بالماء والصابون وانزع الملابس الملوثة.','Skin: wash with soap and water and remove contaminated clothing.'],
 skinc:['الجلد: اشطف فوراً بالماء بكثرة وانزع الملابس الملوثة.','Skin: flush at once with plenty of water and remove contaminated clothing.'],
 inh:['الاستنشاق: انقل المصاب لهواء نقي ودعه يرتاح.','Inhaled: move the person to fresh air and keep them at rest.'],
 ing:['البلع: اشطف الفم ولا تحرّض على القيء.','Swallowed: rinse the mouth; do not induce vomiting.'],
 med:['اطلب مساعدة طبية، وأحضر النشرة أو اسم المادة.','Get medical help, and have the SDS or the material name ready.'],
 medu:['اطلب مساعدة طبية عاجلة.','Get urgent medical help.']
};
const FI={
 fl:['استخدم رغوة مقاومة للكحول أو مسحوقاً جافاً أو ثاني أكسيد الكربون، وبرّد العبوات برذاذ الماء من مسافة آمنة. الأبخرة أثقل من الهواء وقد تنتقل لمصدر اشتعال بعيد.','Use alcohol-resistant foam, dry powder or CO2 and cool containers with water spray from a safe distance. Vapour is heavier than air and can travel to a distant ignition source.'],
 nf:['غير قابل للاشتعال. اختر وسيلة الإطفاء المناسبة للمحيط، وبرّد العبوات من مسافة آمنة.','Not flammable. Choose extinguishing media suited to the surroundings and cool containers from a safe distance.'],
 ba:['يحتاج رجال الإطفاء إلى جهاز تنفس مستقل.','Firefighters need self-contained breathing apparatus.']
};
const RE={
 fl:['أزل مصادر الاشتعال وهوِّ المكان، واستخدم أدوات لا تُحدث شرراً، وامتص بمادة خاملة، وامنع وصوله للمصارف.','Remove ignition sources, ventilate, use spark-free tools, absorb with inert material and keep it out of drains.'],
 co:['أخلِ المنطقة، واحتوِ التسرب، وامتصه بمادة خاملة. لا تعادله إلا إذا كنت مدرباً وبمادة مناسبة. امنع وصوله للمصارف.','Evacuate the area, contain and absorb with inert material. Neutralise only if trained and with a suitable agent. Keep it out of drains.'],
 gas:['أخلِ المنطقة بعيداً عن اتجاه الريح، وأوقف التسرب إن كان آمناً، ولا يدخل إلا المدرّبون بأجهزة تنفس مناسبة.','Evacuate upwind, stop the leak if it is safe, and let only trained responders in with suitable breathing apparatus.']
};
const CHEMS2=[
{id:'hcl',ar:'حمض الهيدروكلوريك',en:'Hydrochloric acid',cas:'7647-01-0',syn:'muriatic acid spirit of salt hcl hydrogen chloride solution حمض الملح ماء النار الهيدروكلوريك',
 cls:['أكّال للجلد وتلف العين (H314)، قد يهيّج الجهاز التنفسي (H335)، وقد يأكل المعادن (H290). يختلف بالتركيز','Corrosive to skin, serious eye damage (H314), may irritate the airways (H335), may corrode metals (H290). Varies with concentration'],
 haz:['أكّال، وأبخرته تهيّج الأنف والحلق والرئة. يتفاعل مع المعادن فيُنتج هيدروجيناً قابلاً للاشتعال. ومع المبيض (هيبوكلوريت) يُطلق غاز الكلور السام.','Corrosive; its fumes irritate nose, throat and lungs. Reacts with metals giving off flammable hydrogen, and with bleach (hypochlorite) it releases toxic chlorine gas.'],
 ppe:['نظارات محكمة مع واقي وجه، وقفازات ومئزر وحذاء مقاومة للأحماض، وتهوية جيدة أو قناع مناسب للغازات الحمضية.','Sealed goggles with face shield, acid-resistant gloves, apron and boots, and good ventilation or a suitable acid-gas respirator.'],
 fa:J(FA.eyec,FA.skinc,FA.inh,FA.ing,FA.medu),fire:J(FI.nf,['يُنتج غاز كلوريد الهيدروجين عند الحريق.','Hydrogen chloride gas is released in a fire.'],FI.ba),rel:RE.co,
 hs:['خزّنه في عبوات مقاومة للأحماض داخل احتواء ثانوي، في مكان جيد التهوية، بعيداً عن القواعد والمعادن والمبيضات والمؤكسدات.','Store in acid-resistant containers with secondary containment in a ventilated place, away from bases, metals, bleaches and oxidisers.'],
 env:['يخفض حموضة الماء فيضر بالكائنات المائية. لا يُصرَّف في المصارف، وتُعامل المخلفات الملوثة كمخلفات خطرة.','It lowers water pH and harms aquatic life. Do not drain it; treat contaminated waste as hazardous.']},
{id:'naoh',ar:'هيدروكسيد الصوديوم (الصودا الكاوية)',en:'Sodium hydroxide (caustic soda)',cas:'1310-73-2',syn:'caustic soda lye naoh soda ash? الصودا الكاوية صودا كاوية كاوية سوديوم هيدروكسيد',
 cls:['يسبب حروقاً جلدية شديدة وتلفاً للعين (H314)، وقد يأكل المعادن (H290)','Causes severe skin burns and eye damage (H314); may corrode metals (H290)'],
 haz:['قلوي شديد الأكل للجلد والعين. يولّد حرارة عند الذوبان في الماء. يتفاعل مع الألمنيوم والزنك فيُنتج هيدروجين.','Strongly alkaline and corrosive to skin and eyes. Generates heat when dissolved in water. Reacts with aluminium and zinc giving hydrogen.'],
 ppe:['نظارات محكمة وواقي وجه، وقفازات ومئزر مقاومة للقلويات، وحذاء مغلق.','Sealed goggles and face shield, alkali-resistant gloves and apron, and closed footwear.'],
 fa:J(FA.eyec,FA.skinc,FA.ing,FA.medu),fire:FI.nf,rel:RE.co,
 hs:['خزّنه في عبوات محكمة جافة (يمتص الرطوبة وثاني أكسيد الكربون)، بعيداً عن الأحماض والألمنيوم والمواد العضوية.','Store in tightly closed dry containers (it absorbs moisture and CO2), away from acids, aluminium and organics.'],
 env:['يرفع قلوية الماء ويضر بالكائنات المائية. لا يُصرَّف في المصارف.','It raises water alkalinity and harms aquatic life. Do not drain it.']},
{id:'methanol',ar:'الميثانول',en:'Methanol',cas:'67-56-1',syn:'methyl alcohol wood alcohol carbinol كحول الميثيل كحول الخشب ميثيل كحول',
 cls:['سائل شديد الاشتعال (H225)، سام عند البلع أو ملامسة الجلد أو الاستنشاق (H301/H311/H331)، يضر الأعضاء (H370)','Highly flammable liquid (H225), toxic if swallowed, on skin or inhaled (H301/H311/H331), causes organ damage (H370)'],
 haz:['سام جداً: البلع أو الاستنشاق أو الامتصاص عبر الجلد قد يسبب أذى للعصب البصري وفقدان البصر. شديد الاشتعال، ولهبه قد لا يُرى بسهولة نهاراً.','Very toxic: swallowing, inhaling or skin absorption can damage the optic nerve and cause blindness. Highly flammable, and its flame can be hard to see in daylight.'],
 ppe:['نظارات واقية، وقفازات مقاومة للميثانول وفق جدول صانع القفاز، وملابس تغطي الجلد، وتهوية جيدة أو جهاز تنفس عند الحاجة.','Safety goggles, gloves rated for methanol per the glove maker chart, skin-covering clothing, and good ventilation or respiratory protection where needed.'],
 fa:J(FA.skin,FA.inh,['البلع: حالة طبية عاجلة حتى لو بدا المصاب بخير، ولا تحرّض على القيء.','Swallowed: a medical emergency even if the person seems well; do not induce vomiting.'],FA.medu),fire:J(FI.fl,['اللهب قد يكون شبه مرئي.','The flame may be nearly invisible.']),rel:RE.fl,
 hs:['خزّنه كسائل شديد الاشتعال: بارداً بعيداً عن الحرارة والشرر، وبعبوات مغلقة ومؤرضة أثناء النقل، وبعيداً عن المؤكسدات. ولا يُنقل إلى عبوات الشرب أو الغذاء.','Store as a highly flammable liquid: cool, away from heat and sparks, in closed, earthed containers and away from oxidisers. Never decant it into drink or food containers.'],
 env:['قابل للتحلل الحيوي لكنه ضار بكميات كبيرة. لا يُصرَّف في المصارف، وتُعامل المخلفات كمخلفات خطرة.','Biodegradable but harmful in quantity. Do not drain it; treat waste as hazardous.']},
{id:'ethanol',ar:'الإيثانول (كحول إيثيلي)',en:'Ethanol (ethyl alcohol)',cas:'64-17-5',syn:'ethyl alcohol alcohol denatured spirit كحول إيثيلي كحول طبي ايثانول سبيرتو',
 cls:['سائل شديد الاشتعال (H225)، تهيج شديد للعين (H319)','Highly flammable liquid (H225), serious eye irritation (H319)'],
 haz:['سائل وأبخرة شديدة الاشتعال. الكحول المُنَكَّه (denatured) قد يحتوي مواد سامة مضافة، فراجع نشرة المنتج.','Highly flammable liquid and vapour. Denatured ethanol can contain toxic additives, so check the product SDS.'],
 ppe:['نظارات واقية، وقفازات مناسبة، وتهوية جيدة.','Safety goggles, suitable gloves and good ventilation.'],
 fa:J(FA.eye,FA.skin,FA.inh,FA.ing,FA.med),fire:FI.fl,rel:RE.fl,
 hs:['خزّنه بارداً جيد التهوية بعيداً عن الحرارة والشرر والمؤكسدات، وبعبوات مغلقة، مع تأريض أثناء نقل كميات كبيرة.','Store cool and ventilated, away from heat, sparks and oxidisers, in closed containers, with earthing during bulk transfer.'],
 env:['قابل للتحلل الحيوي، لكن لا يُصرَّف بكميات في المصارف.','Biodegradable, but do not drain it in quantity.']},
{id:'toluene',ar:'التولوين',en:'Toluene',cas:'108-88-3',syn:'toluol methylbenzene phenylmethane تولوين ثنر مذيب',
 cls:['سائل شديد الاشتعال (H225)، خطر الشفط (H304)، يهيّج الجلد (H315)، نعاس (H336)، يُشتبه بضرره للجنين (H361d)، يضر الأعضاء عند التكرار (H373)','Highly flammable liquid (H225), aspiration hazard (H304), skin irritant (H315), drowsiness (H336), suspected of damaging the unborn child (H361d), organ damage on repeated exposure (H373)'],
 haz:['أبخرته تسبب دواراً ونعاساً، وقد تضر الجهاز العصبي مع التعرض المتكرر. إن دخل الرئتين عند البلع قد يسبب التهاباً خطيراً. شديد الاشتعال.','Vapour causes dizziness and drowsiness and can harm the nervous system with repeated exposure. If it enters the lungs when swallowed it can cause serious injury. Highly flammable.'],
 ppe:['نظارات واقية، وقفازات مقاومة للتولوين وفق جدول صانع القفاز، وتهوية جيدة أو جهاز تنفس مناسب للأبخرة العضوية، وملابس تغطي الجلد.','Safety goggles, gloves rated for toluene per the glove maker chart, good ventilation or a respirator for organic vapour, and skin-covering clothing.'],
 fa:J(FA.skin,FA.inh,['البلع: لا تحرّض على القيء لخطر دخوله الرئتين.','Swallowed: do not induce vomiting because of the lung aspiration risk.'],FA.medu),fire:FI.fl,rel:RE.fl,
 hs:['خزّنه كسائل شديد الاشتعال، بعبوات مغلقة، بعيداً عن الحرارة والشرر والمؤكسدات، مع تأريض عند النقل.','Store as a highly flammable liquid in closed containers, away from heat, sparks and oxidisers, with earthing during transfer.'],
 env:['ضار للكائنات المائية ويتطاير للهواء. لا يُصرَّف، وتُعامل المخلفات كمخلفات خطرة.','Harmful to aquatic life and evaporates to air. Do not drain it; treat waste as hazardous.']},
{id:'xylene',ar:'الزايلين (الزيلين)',en:'Xylene',cas:'1330-20-7',syn:'xylol dimethylbenzene mixed xylenes زايلين زيلين زايلول مذيب',
 cls:['سائل قابل للاشتعال (H226)، ضار بالجلد والاستنشاق (H312/H332)، يهيّج الجلد والعين (H315/H319)، خطر الشفط (H304). يختلف بتركيبة الأيزومرات','Flammable liquid (H226), harmful on skin and if inhaled (H312/H332), skin and eye irritant (H315/H319), aspiration hazard (H304). Varies with isomer mix'],
 haz:['أبخرته تسبب صداعاً ودواراً وتهيج الجهاز التنفسي. يجفف الجلد ويسبب التهابه. قابل للاشتعال.','Vapour causes headache and dizziness and irritates the airways. Dries and inflames the skin. Flammable.'],
 ppe:['نظارات واقية، وقفازات مقاومة للمذيبات الأروماتية وفق جدول صانع القفاز، وتهوية جيدة أو جهاز تنفس للأبخرة العضوية.','Safety goggles, gloves rated for aromatic solvents per the glove maker chart, and good ventilation or an organic-vapour respirator.'],
 fa:J(FA.eye,FA.skin,FA.inh,['البلع: لا تحرّض على القيء.','Swallowed: do not induce vomiting.'],FA.med),fire:FI.fl,rel:RE.fl,
 hs:['خزّنه بعبوات مغلقة، بارداً جيد التهوية، بعيداً عن الحرارة والشرر والمؤكسدات.','Store in closed containers, cool and ventilated, away from heat, sparks and oxidisers.'],
 env:['ضار للكائنات المائية. لا يُصرَّف، وتُعامل المخلفات كمخلفات خطرة.','Harmful to aquatic life. Do not drain it; treat waste as hazardous.']},
{id:'h2o2',ar:'بيروكسيد الهيدروجين (الماء الأكسجيني)',en:'Hydrogen peroxide',cas:'7722-84-1',syn:'peroxide h2o2 hydrogen dioxide الماء الاكسجيني بيروكسيد الهيدروجين اكسجيني',
 cls:['يتوقف التصنيف على التركيز: من تهيج وتلف العين (H318/H319)، إلى مؤكسد (H271/H272) وضار بالبلع (H302) وحروق (H314) عند التراكيز الأعلى','Depends strongly on concentration: from eye damage or irritation (H318/H319) to oxidiser (H271/H272), harmful if swallowed (H302) and burns (H314) at higher concentrations'],
 haz:['مؤكسد قوي: يتحلل مطلقاً أكسجين وحرارة، ويتسارع التحلل بالتلوث والمعادن والحرارة، وقد يرفع ضغط العبوة المغلقة. يشعل المواد العضوية والقابلة للاحتراق. التراكيز العالية تحرق الجلد والعين.','A strong oxidiser: it decomposes giving oxygen and heat, faster with contamination, metals and warmth, and can pressurise a closed container. It can ignite organic and combustible materials. High concentrations burn skin and eyes.'],
 ppe:['نظارات محكمة وواقي وجه، وقفازات ومئزر مقاومة للمؤكسدات، بعيداً عن الملابس القابلة للاشتعال.','Sealed goggles and face shield, oxidiser-resistant gloves and apron, and keep away from combustible clothing.'],
 fa:J(FA.eyec,FA.skinc,FA.inh,FA.ing,FA.medu),fire:['غير قابل للاشتعال لكنه يغذي الحريق. استخدم كميات كبيرة من الماء للتبريد والإطفاء من مسافة آمنة.','Not flammable itself but it feeds a fire. Use plenty of water to cool and extinguish from a safe distance.'],
 rel:['خفّفه بكميات كبيرة من الماء، وأبعده عن المواد القابلة للاحتراق، ولا تعد المنسكب إلى عبوته الأصلية.','Dilute with plenty of water, keep it away from combustibles, and never return spilled material to its original container.'],
 hs:['خزّنه في عبوته الأصلية ذات سدادة تنفيس، بارداً ومظللاً، بعيداً عن المعادن والمواد العضوية والقابلة للاحتراق.','Store in its original container with a vented cap, cool and shaded, away from metals, organics and combustibles.'],
 env:['ضار للكائنات المائية عند التراكيز العالية. لا يُصرَّف في المصارف دون تخفيف وإذن.','Harmful to aquatic life at high concentration. Do not drain it without dilution and permission.']},
{id:'diesel',ar:'الديزل (السولار)',en:'Diesel fuel (gas oil)',cas:'68334-30-5; 68476-30-2; 68476-31-3; 68476-34-6; 77650-28-3',syn:'gas oil gasoil sola solar ديزل سولار وقود الديزل مازوت',
 cls:['سائل قابل للاشتعال (H226)، خطر الشفط (H304)، يهيّج الجلد (H315)، ضار بالاستنشاق (H332)، يُشتبه بالتسرطن (H351)، ضار للحياة المائية (H411). يختلف بالمورد','Flammable liquid (H226), aspiration hazard (H304), skin irritant (H315), harmful if inhaled (H332), suspected carcinogen (H351), toxic to aquatic life (H411). Varies by supplier'],
 haz:['قابل للاشتعال، وأبخرته أثقل من الهواء. يجفف الجلد ويهيجه. شفط الديزل للرئة عند البلع أو القيء خطر.','Flammable; vapour is heavier than air. Dries and irritates the skin. Aspiration into the lungs after swallowing or vomiting is dangerous.'],
 ppe:['قفازات مقاومة للمواد الهيدروكربونية، ونظارات واقية، وملابس تغطي الجلد، وتهوية جيدة.','Hydrocarbon-resistant gloves, safety goggles, skin-covering clothing and good ventilation.'],
 fa:J(FA.skin,FA.eye,FA.inh,['البلع: لا تحرّض على القيء لخطر دخوله الرئتين.','Swallowed: do not induce vomiting because of the lung aspiration risk.'],FA.med),fire:FI.fl,rel:J(RE.fl,['أحط الموقع بمواد ماصة أو سدود لحماية المصارف والتربة.','Ring the area with absorbent or bunds to protect drains and soil.']),
 hs:['خزّنه في خزانات أو عبوات مناسبة داخل احتواء ثانوي، بعيداً عن مصادر الاشتعال، وبتأريض وتعبئة تحت إشراف، وبعيداً عن المصارف.','Store in suitable tanks or containers with secondary containment, away from ignition sources, with earthing and supervised filling, and away from drains.'],
 env:['سام للحياة المائية وملوث للتربة والمياه الجوفية. التسرب الصغير يلزم احتواؤه فوراً، والمواد الملوثة مخلفات خطرة.','Toxic to aquatic life and a soil and groundwater pollutant. Even small spills need immediate containment, and contaminated material is hazardous waste.']},
{id:'gasoline',ar:'البنزين',en:'Gasoline (petrol)',cas:'8006-61-9; 86290-81-5',syn:'petrol motor spirit benzine بنزين جازولين وقود 91 95',
 cls:['سائل شديد الاشتعال (H224)، خطر الشفط (H304)، يهيّج الجلد (H315)، نعاس (H336)، يُشتبه بالتسبب بالطفرات والسرطان (H340/H350)، ضار للحياة المائية (H411). يختلف بالتركيبة','Extremely flammable liquid (H224), aspiration hazard (H304), skin irritant (H315), drowsiness (H336), may cause genetic defects and cancer (H340/H350), toxic to aquatic life (H411). Varies with blend'],
 haz:['شديد الاشتعال، وأبخرته أثقل من الهواء وتنتقل لمسافات وتشتعل بشرارة بسيطة. يحتوي البنزين (benzene) المسرطن. لا يُستخدم للتنظيف أو غسل اليدين.','Extremely flammable; vapour is heavier than air, travels far and ignites from a small spark. Contains carcinogenic benzene. Never use it for cleaning or washing hands.'],
 ppe:['قفازات مقاومة للهيدروكربونات، ونظارات واقية، وملابس قطنية لا تولّد شحنة ساكنة، وتهوية جيدة.','Hydrocarbon-resistant gloves, safety goggles, cotton or antistatic clothing and good ventilation.'],
 fa:J(FA.skin,FA.eye,FA.inh,['البلع: لا تحرّض على القيء لخطر دخوله الرئتين.','Swallowed: do not induce vomiting because of the lung aspiration risk.'],FA.medu),fire:FI.fl,rel:RE.fl,
 hs:['خزّنه في عبوات معتمدة بعيداً عن الحرارة والشرر، مع تأريض وتعبئة تحت إشراف، ولا يُنقل في عبوات غير مخصصة، ولا يُخزَّن في أماكن مغلقة أو بقرب مصادر اشتعال.','Store in approved containers away from heat and sparks, with earthing and supervised filling; never in unapproved containers, enclosed spaces or near ignition sources.'],
 env:['ملوث خطر للتربة والمياه الجوفية، وسام للحياة المائية. الاحتواء الفوري، والمواد الملوثة مخلفات خطرة.','A serious soil and groundwater pollutant, toxic to aquatic life. Contain at once; contaminated material is hazardous waste.']},
{id:'ammonia',ar:'الأمونيا (النشادر)',en:'Ammonia',cas:'7664-41-7',syn:'nh3 ammonium hydroxide anhydrous ammonia aqua ammonia نشادر امونيا أمونيا النشادر',
 cls:['الغاز المسال: غاز قابل للاشتعال (H221)، سام بالاستنشاق (H331)، يحرق الجلد (H314)، شديد السمية للحياة المائية (H400). المحلول: أكّال (H314)، يهيّج الجهاز التنفسي (H335)','Liquefied gas: flammable gas (H221), toxic if inhaled (H331), causes burns (H314), very toxic to aquatic life (H400). Solution: corrosive (H314), may irritate the airways (H335)'],
 haz:['رائحة نفّاذة تهيج العين والحلق والرئة، وقد تسبب حروقاً. الغاز المسال يسبب لسعة برد عند التماس. لا يُخلط أبداً بالمبيض لأنه يُنتج غازات سامة (كلورامينات).','Pungent odour that irritates eyes, throat and lungs and can cause burns. Liquefied gas can cause cold burns on contact. Never mix with bleach: it forms toxic gases (chloramines).'],
 ppe:['نظارات محكمة وواقي وجه، وقفازات وملابس مقاومة للأمونيا، وجهاز تنفس مستقل للطوارئ بواسطة المدرّبين.','Sealed goggles and face shield, ammonia-resistant gloves and clothing, and self-contained breathing apparatus for emergencies by trained responders.'],
 fa:J(FA.inh,FA.eyec,FA.skinc,['الغاز المسال: لا تنزع الملابس الملتصقة بالجلد المتجمد، واشطف بماء فاتر.','Liquefied gas: do not pull off clothing frozen to skin; flush with lukewarm water.'],FA.medu),
 fire:['الغاز قابل للاشتعال في ظروف محددة. أوقف التسرب إن كان آمناً، وبرّد الأسطوانات بالماء من مسافة آمنة، ورذاذ الماء يخفف الأبخرة.','The gas can burn under certain conditions. Stop the leak if safe, cool cylinders with water from a safe distance; water spray helps knock down vapour.'],rel:RE.gas,
 hs:['خزّنها في مكان بارد جيد التهوية بعيداً عن الأحماض والمبيضات والهالوجينات والمعادن مثل النحاس والزنك. الأسطوانات مثبتة وبغطاء الصمام.','Store cool and well ventilated away from acids, bleaches, halogens and metals such as copper and zinc. Cylinders upright, secured and with the valve cap on.'],
 env:['شديدة السمية للحياة المائية. لا تُصرَّف، ويُبلَّغ عن التسربات الكبيرة للجهة المختصة.','Very toxic to aquatic life. Do not discharge it; report large releases to the competent authority.']},
{id:'cahypo',ar:'هيبوكلوريت الكالسيوم (مسحوق الكلور)',en:'Calcium hypochlorite',cas:'7778-54-3',syn:'bleaching powder hth chlorine powder pool chlorine مسحوق كلور مسحوق التبييض كلور حمامات السباحة كالسيوم هيبوكلوريت',
 cls:['مادة صلبة مؤكسدة (H272)، ضارة بالبلع (H302)، تسبب حروقاً وتلفاً للعين (H314)، شديدة السمية للحياة المائية (H400). ملامسة الأحماض تُطلق غازاً ساماً (EUH031)','Oxidising solid (H272), harmful if swallowed (H302), causes burns and eye damage (H314), very toxic to aquatic life (H400). Contact with acids liberates toxic gas (EUH031)'],
 haz:['مؤكسد قوي: قد يشعل المواد العضوية والزيوت والوقود، ويتفاعل بحرارة مع الماء والأحماض والأمونيا مطلقاً غاز الكلور. يتحلل بالحرارة.','A strong oxidiser: can ignite organics, oils and fuels, and reacts with heat with water, acids and ammonia releasing chlorine gas. Decomposes when heated.'],
 ppe:['نظارات محكمة وواقي وجه، وقفازات ومئزر مقاومة للمؤكسدات، وقناع للغبار والغازات عند التعامل بكميات كبيرة.','Sealed goggles and face shield, oxidiser-resistant gloves and apron, and a dust and gas respirator when handling larger amounts.'],
 fa:J(FA.eyec,FA.skinc,FA.inh,FA.ing,FA.medu),fire:['استخدم كميات كبيرة من الماء للتبريد من مسافة آمنة. قد ينتج كلور عند الحريق، فيلزم جهاز تنفس مستقل.','Use plenty of water to cool from a safe distance. Chlorine may be released in a fire, so self-contained breathing apparatus is needed.'],
 rel:['اجمعه بأدوات نظيفة جافة في عبوة نظيفة، ولا تخلطه بالقابلات للاحتراق أو الأحماض أو الأمونيا، وامنع وصوله للمصارف.','Collect with clean dry tools into a clean container; do not mix it with combustibles, acids or ammonia; keep it out of drains.'],
 hs:['خزّنه جافاً بارداً مظللاً في عبواته الأصلية، بعيداً عن الأحماض والأمونيا والزيوت والوقود والمواد القابلة للاحتراق وعن الرطوبة.','Store dry, cool and shaded in original containers, away from acids, ammonia, oils, fuels, combustibles and moisture.'],
 env:['شديد السمية للحياة المائية. لا يُصرَّف في المصارف، ويُتخلص منه عبر جهة مرخصة.','Very toxic to aquatic life. Do not pour into drains; dispose of it through a licensed party.']},
{id:'chlorine',ar:'الكلور (غاز)',en:'Chlorine (gas)',cas:'7782-50-5',syn:'cl2 chlorine gas liquid chlorine كلور غاز الكلور',
 cls:['غاز مؤكسد (H270)، تحت ضغط (H280)، قاتل بالاستنشاق (H330)، يهيّج الجلد والعين والجهاز التنفسي، شديد السمية للحياة المائية (H400)','Oxidising gas (H270), gas under pressure (H280), fatal if inhaled (H330), irritates skin, eyes and airways, very toxic to aquatic life (H400)'],
 haz:['غاز سام أخضر مصفر وأثقل من الهواء، يتجمع في الأماكن المنخفضة. يهيّج ويحرق الرئتين حتى بتراكيز منخفضة، ويغذي الحريق.','A toxic greenish-yellow gas heavier than air that collects in low places. It irritates and burns the lungs even at low concentrations, and feeds fires.'],
 ppe:['للمعالجة الطارئة: جهاز تنفس مستقل وبدلة كيميائية محكمة، بواسطة مدرّبين فقط. للعمل الاعتيادي: كاشف غاز وأنظمة ومناطق مقيّدة حسب إجراءات الموقع.','For emergency handling: self-contained breathing apparatus and a gas-tight chemical suit, by trained responders only. Routine work: gas detection and controls per site procedure.'],
 fa:['انقل المصاب فوراً لهواء نقي بعيداً عن مصدر التسرب (مع الابتعاد عن اتجاه الريح وللأعلى)، وأبقه مرتاحاً وهادئاً، واطلب إسعافاً عاجلاً. اغسل الجلد والعين بالماء بكثرة.','Move the person at once to fresh air away from the leak (upwind and uphill), keep them calm and at rest, and call urgent medical help. Flush skin and eyes with plenty of water.'],
 fire:['غير قابل للاشتعال لكنه يشجع الحريق. أبعد الأسطوانات من النار إن كان آمناً، وبرّدها بالماء من مسافة آمنة.','Not flammable but it feeds fires. Move cylinders away from fire if safe and cool them with water from a safe distance.'],rel:RE.gas,
 hs:['أسطوانات مثبتة قائمة في مكان بارد جيد التهوية بغطاء الصمام، بعيداً عن المواد القابلة للاحتراق والزيوت والأمونيا والهيدروكربونات، مع كاشف غاز وخطة إخلاء.','Cylinders upright and secured in a cool ventilated place with the valve cap on, away from combustibles, oils, ammonia and hydrocarbons, with a gas detector and evacuation plan.'],
 env:['شديد السمية للحياة المائية. يُبلَّغ عن التسربات الكبيرة للجهة المختصة.','Very toxic to aquatic life. Report large releases to the competent authority.']}
];
// جدول المصادر الموثقة (15 مادة) من ملف التحضير المؤرخ 2026-12-19 (PubChem/OSHA/NIOSH). كل رابط يخص المادة نفسها وليس صفحة رئيسية.
const SRCTAB={
 "hcl": {
  "pc": "https://pubchem.ncbi.nlm.nih.gov/compound/313",
  "src": "pub",
  "ghs": "Danger. H314 severe skin burns and eye damage; H290 corrosive to metals; H335 respiratory irritation (fuming grades).",
  "dep": [
   "يعتمد على التركيز (منتجات منزلية مقابل الحمض المدخن نحو 31–37%). سجل PubChem 313 يشمل أيضاً غاز كلوريد الهيدروجين (H331 سام بالاستنشاق)، فلا تخلط بين الغاز والمحلول.",
   "Concentration-dependent (household grades vs fuming acid about 31–37%). PubChem record 313 also covers hydrogen chloride gas (H331 toxic if inhaled): do not confuse gas with solution."
  ]
 },
 "naoh": {
  "pc": "https://pubchem.ncbi.nlm.nih.gov/compound/14798",
  "src": "pub",
  "ghs": "Danger. H314 severe skin burns and eye damage; H290 may be corrosive to metals.",
  "dep": [
   "صلب (قشور/حبيبات) أو محاليل بأي تركيز؛ يتغير التصنيف ومعدات الوقاية بالتركيز، والإذابة شديدة الطرد للحرارة.",
   "Solid (flakes/pellets) or solutions of any strength; classification and PPE change with concentration, and dissolving is strongly exothermic."
  ]
 },
 "methanol": {
  "pc": "https://pubchem.ncbi.nlm.nih.gov/compound/887",
  "src": "pub",
  "ghs": "Danger. H225 highly flammable; H301+H311+H331 toxic if swallowed, in contact with skin or inhaled; H370 damages organs (eyes, central nervous system).",
  "dep": [
   "السمّية هي الفارق الأهم عن الإيثانول: لا يُستبدل به أبداً. المخاليط والوقود تختلف.",
   "Toxicity is the key difference from ethanol: never substitute one for the other. Blends and fuels vary."
  ]
 },
 "ethanol": {
  "pc": "https://pubchem.ncbi.nlm.nih.gov/compound/702",
  "src": "pub",
  "ghs": "Danger. H225 highly flammable liquid and vapour; H319 serious eye irritation (concentrated).",
  "dep": [
   "يختلف حسب الدرجة (مطلق/95% مقابل المحاليل المخففة). الكحول المحوَّل (denatured) يحتوي مواد سامة مضافة: راجع نشرة المنتج.",
   "Grade-dependent (absolute/95% vs dilute solutions). Denatured alcohol contains toxic denaturants: read the product SDS."
  ]
 },
 "toluene": {
  "pc": "https://pubchem.ncbi.nlm.nih.gov/compound/1140",
  "src": "pub",
  "ghs": "Danger. H225 highly flammable; H304 may be fatal if swallowed and enters airways; H315 skin irritation; H336 drowsiness or dizziness; H361d suspected of damaging the unborn child; H373 organ damage through repeated exposure.",
  "dep": [
   "مذيب نقي أو داخل مخاليط الثنر والدهانات؛ تحقق من نسبته.",
   "Pure solvent or inside thinner and paint mixtures; check its percentage."
  ]
 },
 "xylene": {
  "pc": "https://www.osha.gov/chemicaldata/228",
  "src": "osha",
  "ghs": "Danger. H226 flammable; H304 aspiration hazard; H312+H332 harmful in contact with skin or inhaled; H315/H319 skin and eye irritation; H335 respiratory irritation; H373 organ damage through repeated exposure.",
  "dep": [
   "خليط: نسبة الأيزومرات والإيثيل بنزين تختلف حسب الدرجة، والمنتج أحادي الأيزومر له رقم CAS مختلف.",
   "A mixture: isomer ratio and ethylbenzene content vary by grade, and single-isomer products carry a different CAS."
  ]
 },
 "h2o2": {
  "pc": "https://pubchem.ncbi.nlm.nih.gov/compound/784",
  "src": "pub",
  "ghs": "Danger (concentrated). H271 may cause fire or explosion, strong oxidiser; H314 severe burns; H302+H332 harmful if swallowed or inhaled.",
  "dep": [
   "يعتمد بشدة على التركيز: نحو 3% مطهر مقابل 35% و50% و70% صناعي، ويتصاعد التصنيف (مؤكسد/أكّال) بزيادة التركيز.",
   "Very concentration-dependent: about 3% antiseptic vs 35%, 50% and 70% industrial; oxidiser and corrosive classification escalates with strength."
  ]
 },
 "diesel": {
  "pc": "https://www.osha.gov/chemicaldata/909",
  "src": "osha",
  "ghs": "Danger. H226 flammable; H304 aspiration hazard; H315 skin irritation; H332 harmful if inhaled; H351 suspected of causing cancer; H373 organ damage through repeated exposure; H411 toxic to aquatic life with long-lasting effects.",
  "dep": [
   "مخلوط معقّد: الدرجة والكبريت ومحتوى الديزل الحيوي (FAME) تختلف، وقد تضيف نشرات بعض الموردين بيانات أخرى. استخدم نشرة منتجك.",
   "A complex mixture: grade, sulphur and biodiesel (FAME) content vary, and some supplier SDS add further statements. Use your product SDS."
  ]
 },
 "gasoline": {
  "pc": "https://www.cdc.gov/NIOSH/npg/npgd0299.html",
  "src": "niosh",
  "ghs": "Danger. H224 extremely flammable (EU; H225 in some US SDS); H304 aspiration hazard; H315 skin irritation; H336 drowsiness; H340 genetic defects; H350 cancer; H361fd fertility and unborn child; H411 aquatic chronic.",
  "dep": [
   "مخلوط: محتوى البنزين العطري والإيثانول (E5/E10) يختلف حسب البلد والدرجة والموسم، وخطر الأبخرة هو الغالب. وH224 أوروبي مقابل H225 في بعض النشرات الأمريكية.",
   "A mixture: benzene/aromatics/ethanol (E5/E10) content varies by country, grade and season, and vapour hazard dominates. H224 (EU) vs H225 in some US SDS."
  ]
 },
 "ammonia": {
  "pc": "https://pubchem.ncbi.nlm.nih.gov/compound/222",
  "src": "pub",
  "ghs": "Danger. H221 flammable gas; H280 gas under pressure; H314 severe burns; H331 toxic if inhaled; H400 very toxic to aquatic life.",
  "dep": [
   "تعتمد على الشكل: غاز مسال لا مائي (التبريد) مقابل محاليل مائية بتراكيز مختلفة؛ يتغير التصنيف والوقاية والاستجابة للطوارئ.",
   "Form-dependent: anhydrous liquefied gas (refrigeration) vs aqueous solutions of varying strength, with different classification, PPE and emergency response."
  ]
 },
 "cahypo": {
  "pc": "https://pubchem.ncbi.nlm.nih.gov/compound/24504",
  "src": "pub",
  "ghs": "Danger. H272 oxidiser, may intensify fire; H302 harmful if swallowed; H314 severe burns; H400 very toxic to aquatic life.",
  "dep": [
   "نسبة الكلور المتاح تختلف (حبيبات نحو 65–70% مقابل مسحوق التبييض الأقل جودة). لا تخلطه بالأحماض أو الأمونيا أو المواد العضوية والزيوت.",
   "Available chlorine varies (granules about 65–70% vs lower-grade bleaching powder). Never mix with acids, ammonia, or organics and oils."
  ]
 },
 "chlorine": {
  "pc": "https://pubchem.ncbi.nlm.nih.gov/compound/24526",
  "src": "pub",
  "ghs": "Danger. H270 oxidising gas, may cause or intensify fire; H331 toxic if inhaled; H315/H319 skin and eye irritation; H335 respiratory irritation; H400 very toxic to aquatic life.",
  "dep": [
   "يُورَّد غازاً مسالاً تحت ضغط (H280 في النقل). يختلف عن منتجات «الكلور» المبيضة (هيبوكلوريت): التباس شائع في التسمية العربية.",
   "Supplied as a liquefied gas under pressure (H280 in transport). Distinct from bleach «chlorine» products (hypochlorite): a common Arabic naming confusion."
  ]
 },
 "acetone": {
  "pc": "https://pubchem.ncbi.nlm.nih.gov/compound/180",
  "src": "pub",
  "ghs": "Danger. H225 highly flammable liquid and vapour; H319 serious eye irritation; H336 may cause drowsiness or dizziness.",
  "dep": [
   "مذيب نقي يختلف عن مخاليط مزيل طلاء الأظافر؛ تحقق من نسبة الأسيتون.",
   "Pure solvent differs from nail-polish-remover mixtures; check the acetone percentage."
  ]
 },
 "sulfuric": {
  "pc": "https://pubchem.ncbi.nlm.nih.gov/compound/1118",
  "src": "pub",
  "ghs": "Danger. H314 severe skin burns and eye damage; H290 may be corrosive to metals.",
  "dep": [
   "يعتمد بشدة على التركيز (حمض البطاريات نحو 30–38% مقابل المركز نحو 96–98%). التخفيف يولّد حرارة شديدة: لا تضف الماء إلى الحمض المركز أبداً.",
   "Strongly concentration-dependent (battery acid about 30–38% vs concentrated about 96–98%). Dilution releases much heat: never add water to concentrated acid."
  ]
 },
 "hypochlorite": {
  "pc": "https://pubchem.ncbi.nlm.nih.gov/compound/23665760",
  "src": "pub",
  "ghs": "Danger. H314 severe skin burns and eye damage; H400/H410 very toxic to aquatic life.",
  "dep": [
   "يعتمد على التركيز (مبيض منزلي نحو 3–6% مقابل صناعي نحو 10–15% كلور متاح). لا تخلطه أبداً بالأحماض (غاز الكلور) أو الأمونيا (كلورامينات).",
   "Concentration-dependent (household bleach about 3–6% vs industrial about 10–15% available chlorine). Never mix with acids (chlorine gas) or ammonia (chloramines)."
  ]
 }
};
