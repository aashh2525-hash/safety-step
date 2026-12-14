// الصق هذا الكود في: Google Sheet ← الإضافات ← Apps Script
// ثم غيّر SECRET لنفس قيمة SHEETS_SECRET في Netlify، وانشره كتطبيق ويب (الوصول: أي شخص)
const SECRET = 'ضع-هنا-كلمة-طويلة-عشوائية';
const HEADERS = {
  'Visitors': ['Visitor ID', 'First Visit', 'Last Visit', 'Visits'],
  'Registrations': ['Trainee ID', 'Full Name', 'Mobile Number', 'Email Address', 'Registration Date', 'Consent'],
  'Trainees': ['Trainee ID', 'Full Name', 'Mobile Number', 'Email Address', 'Registration Date', 'Course Name', 'Training Status', 'Certificate Status'],
  'Certificates': ['Full Name', 'Mobile Number', 'Serial Number', 'Certificate Name', 'Training Course', 'Issue Date', 'Status', 'Certificate Link', 'Verification Link', 'Trainee ID'],
  'Daily Statistics': ['Date', 'Visits', 'Unique Visitors'],
};

function doPost(e) {
  const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  const data = JSON.parse(e.postData.contents);
  if (data.secret !== SECRET) return out({ ok: false });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const groups = {};
    data.rows.forEach(r => (groups[r.sheet] = groups[r.sheet] || []).push(r));
    Object.keys(groups).forEach(name => upsert(name, data.env === 'production' ? name : 'Test ' + name, groups[name]));
    return out({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// العمود الأول المخفي "Key" يمنع تكرار السجلات
function upsert(type, tab, rows) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const head = ['Key'].concat(HEADERS[type]);
  let sheet = book.getSheetByName(tab);
  if (!sheet) {
    sheet = book.insertSheet(tab);
    sheet.getRange(1, 1, 1, head.length).setValues([head]);
    sheet.setFrozenRows(1);
    sheet.hideColumns(1);
  }
  const last = sheet.getLastRow();
  const keys = last > 1 ? sheet.getRange(2, 1, last - 1, 1).getValues().map(r => String(r[0])) : [];
  rows.forEach(r => {
    let i = keys.indexOf(String(r.key));
    if (i < 0) i = keys.push(String(r.key)) - 1;
    const values = [r.key].concat(HEADERS[type].map(h => safe(r.values[h])));
    sheet.getRange(i + 2, 1, 1, values.length).setNumberFormat('@').setValues([values]);
  });
}
// يمنع تفسير أي نص مُدخل على أنه معادلة
const safe = v => { const s = String(v === undefined ? '' : v); return /^[=+\-@]/.test(s) ? "'" + s : s; };
