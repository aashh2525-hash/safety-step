# Safety Step

تطبيق تدريب السلامة (PWA). ملفات الموقع في مجلد `app`، وNetlify ينشره (netlify.toml).

## إصدار جديد
    python3 release.py 2.2.0 --ar "ملاحظات" --en "notes"            # تحديث عادي
    python3 release.py 2.2.0 --mandatory --ar "ملاحظات" --en "notes" # تحديث إجباري

التعديلات تُرفع على فرع منفصل، وبعد مراجعة المعاينة تُدمج في main فينشرها Netlify.
للرجوع لنسخة سابقة: انشر كود النسخة القديمة برقم إصدار أعلى.

## لوحة الإدارة وقاعدة البيانات
- اللوحة: `/admin.html` · التحقق: `/verify.html?serial=...`
- قاعدة البيانات: Netlify Blobs. الإنتاج في `safety-production`، والمعاينة في `safety-test` (منفصلان).
- متغيرات Netlify المطلوبة: `ADMIN_PASSWORD` (8 أحرف على الأقل)، ولربط Google Sheets: `SHEETS_WEBHOOK_URL` و`SHEETS_SECRET`.
- كود Google Sheets في `sheets/Code.gs`.
- اختبار محلي: `npm i && python3 test/e2e.py` (يحتاج Python Playwright).

| البيان | المصدر |
|---|---|
| Visitors | `v/<التاريخ>/<الزائر>/<الجلسة>` و`vis/<الزائر>` |
| Registrations / Trainees | `t/<المتدرب>` و`e/<المتدرب>/<الدورة>` |
| Certificates | `c/<السيريال>` |
| الإحصائيات | تُحسب من السجلات السابقة وقت الطلب |

حدود معروفة: رقم الجوال لا يتم التحقق منه برسالة، وتصحيح الاختبار يتم على جهاز المتدرب.

## الملكية

© 2026 Safety Step — Ahmed Shaaban. جميع الحقوق محفوظة. انظر ملف LICENSE.
