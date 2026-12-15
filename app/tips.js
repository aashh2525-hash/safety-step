// معلومة الأسبوع: تتغير تلقائياً كل يوم أحد، وبعد آخر معلومة تبدأ من الأول
// [العنوان، المعلومة، English title، English tip، السلسلة المرتبطة]
const TIPS_START='2026-12-13';
const TIPS=[
['الرفع','لا تقف أو تمر تحت حمل معلق ولو لثوانٍ. ابقَ خارج منطقة الرفع.','Lifting','Never stand or walk under a suspended load, even for seconds. Stay out of the lifting zone.','lift'],
['الكهرباء','قبل الصيانة افصل مصدر الطاقة واقفله وعلّق البطاقة (LOTO)، ثم تأكد بالقياس من عدم وجود جهد.','Electricity','Before maintenance, isolate, lock and tag the source (LOTO), then test to confirm there is no voltage.','elec'],
['طفاية الحريق','اسحب مسمار الأمان، وجّه على قاعدة اللهب، اضغط المقبض، وحرّك يميناً ويساراً. حاول فقط لو الحريق صغير وخلفك مخرج.','Fire extinguisher','Pull the pin, aim at the base of the flames, squeeze, and sweep. Only try on a small fire with an exit behind you.','site'],
['الإجهاد الحراري','اشرب الماء بانتظام ولا تنتظر العطش. الدوخة والصداع والتشنج إنذار: أوقف العمل وانتقل لمكان بارد وأبلغ.','Heat stress','Drink water regularly, before you feel thirsty. Dizziness, headache or cramps: stop, cool down and report.','aid'],
['تصريح العمل','لا تبدأ عملاً خطراً قبل استلام تصريح عمل ساري وفهم شروطه. لو تغيرت الظروف، أوقف العمل.','Permit to work','Do not start hazardous work without a valid permit that you understand. If conditions change, stop.','docs'],
['العمل على ارتفاع','افحص حزام الأمان قبل كل استخدام، وثبّته في نقطة ربط معتمدة قبل الاقتراب من الحافة.','Work at height','Inspect your harness before every use and connect to an approved anchor point before going near an edge.','site'],
['الحادث الوشيك','الموقف الذي «كاد» يسبب إصابة هو إنذار مجاني. أبلغ عنه في نفس اليوم.','Near miss','Something that almost hurt someone is a free warning. Report it the same day.','site'],
['الاعتياد','تكرار المهمة يجعل الخطر يبدو عادياً. قبل البدء توقف دقيقة واسأل: ما الذي تغير اليوم؟','Complacency','Repetition makes danger feel normal. Before you start, pause and ask: what is different today?','psy'],
['غاز المنزل','عند شم رائحة غاز: لا تشعل ناراً ولا تلمس مفاتيح الكهرباء، أغلق المحبس وافتح النوافذ إن أمكن بأمان، واخرج واتصل بالطوارئ من الخارج.','Gas at home','If you smell gas: no flames, do not touch switches, shut the valve and open windows if safe, get out and call from outside.','home'],
['الزلزال','انخفض، احتمِ تحت طاولة متينة، وتمسّك. ابتعد عن النوافذ ولا تستخدم المصعد.','Earthquake','Drop, take cover under a sturdy table, and hold on. Stay away from windows and do not use the lift.','disaster'],
['إيقاف العمل','من حقك وواجبك إيقاف أي عمل غير آمن وإبلاغ المسؤول. السلامة قبل سرعة الإنجاز.','Stop work','You have the right and duty to stop unsafe work and report it. Safety comes before speed.','site'],
['بداية الوردية','خصص 5 دقائق لاجتماع السلامة (Toolbox Talk): مهمة اليوم، مخاطرها، وطرق التحكم فيها.','Start of shift','Take 5 minutes for a toolbox talk: today’s task, its hazards and the controls.','start'],
];
function weeklyTip(today=new Date()){
  const days=Math.floor((Date.parse(today.toLocaleDateString('en-CA',{timeZone:'Asia/Riyadh'}))-Date.parse(TIPS_START))/864e5);
  return TIPS[((Math.floor(days/7)%TIPS.length)+TIPS.length)%TIPS.length];
}
