// واجهة البيانات: زيارات، تسجيل، تقدم، شهادات، تحقق، ولوحة الإدارة
import { getStore } from '@netlify/blobs';
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

export const config = { path: '/api/*' };

const COURSES = {
  start: ['STR', 'ازاي أبدأ في مجال السلامة', 'How to Get Started in Safety'],
  site: ['JSS', 'السلامة في موقع العمل', 'Job Site Safety'],
  docs: ['DOC', 'مستندات السلامة', 'Safety Documents'],
  aid: ['FA', 'الإسعافات الأولية', 'First Aid'],
  elec: ['ELE', 'السلامة الكهربائية', 'Electrical Safety'],
  psy: ['PSY', 'السلامة النفسية', 'Psychological Safety'],
  lift: ['LFT', 'الرفع والتصبين', 'Lifting and Rigging'],
  home: ['HOM', 'السلامة المنزلية', 'Home Safety'],
  disaster: ['NDS', 'السلامة في الكوارث الطبيعية', 'Safety in Natural Disasters'],
};
const json = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
const UUID = /^[0-9a-f-]{36}$/;
const day = (d = new Date()) => d.toLocaleDateString('en-CA', { timeZone: 'Asia/Riyadh' });
const now = () => new Date().toISOString();

async function all(db, prefix) {
  const { blobs } = await db.list({ prefix });
  return (await Promise.all(blobs.map(b => db.get(b.key, { type: 'json' })))).filter(Boolean);
}

async function stats(db) {
  const keys = (await db.list({ prefix: 'v/' })).blobs.map(b => b.key.split('/'));
  const registered = new Set((await db.list({ prefix: 'r/' })).blobs.map(b => b.key.slice(2)));
  const today = day(), weekStart = day(new Date(Date.now() - 6 * 864e5));
  const per = new Map(), daily = {};
  let visitsToday = 0, visits7 = 0, visitsMonth = 0;
  for (const [, date, vid] of keys) {
    per.set(vid, (per.get(vid) || 0) + 1);
    (daily[date] ||= { visits: 0, ids: new Set() }).visits++;
    daily[date].ids.add(vid);
    if (date === today) visitsToday++;
    if (date >= weekStart) visits7++;
    if (date.slice(0, 7) === today.slice(0, 7)) visitsMonth++;
  }
  return {
    uniqueVisitors: per.size,
    totalVisits: keys.length,
    visitsToday, visits7, visitsMonth,
    registeredTrainees: (await db.list({ prefix: 't/' })).blobs.length,
    notRegistered: [...per.keys()].filter(v => !registered.has(v)).length,
    returning: [...per.values()].filter(n => n > 1).length,
    daily: Object.keys(daily).sort().map(d => ({ date: d, visits: daily[d].visits, uniqueVisitors: daily[d].ids.size })),
  };
}

// صفوف Google Sheets: كل صف له مفتاح ثابت فلا يتكرر
const rows = {
  visitor: v => ({ sheet: 'Visitors', key: v.id, values: { 'Visitor ID': v.id, 'First Visit': v.first, 'Last Visit': v.last, 'Visits': v.count } }),
  registration: t => ({ sheet: 'Registrations', key: t.id, values: { 'Trainee ID': t.id, 'Full Name': t.name, 'Mobile Number': t.phone, 'Email Address': t.email, 'Registration Date': t.registered, 'Consent': 'Yes' } }),
  trainee: (t, e) => ({ sheet: 'Trainees', key: `${t.id}|${e.course}`, values: { 'Trainee ID': t.id, 'Full Name': t.name, 'Mobile Number': t.phone, 'Email Address': t.email, 'Registration Date': t.registered, 'Course Name': COURSES[e.course]?.[1] || '', 'Training Status': e.status, 'Certificate Status': e.certificate || 'None' } }),
  certificate: (c, origin) => ({ sheet: 'Certificates', key: c.serial, values: { 'Full Name': c.name, 'Mobile Number': c.phone, 'Serial Number': c.serial, 'Certificate Name': COURSES[c.course][2], 'Training Course': COURSES[c.course][1], 'Issue Date': c.date, 'Status': c.status, 'Certificate Link': `${origin}/verify.html?serial=${c.serial}&view=certificate`, 'Verification Link': `${origin}/verify.html?serial=${c.serial}`, 'Trainee ID': c.traineeId } }),
  daily: d => ({ sheet: 'Daily Statistics', key: d.date, values: { 'Date': d.date, 'Visits': d.visits, 'Unique Visitors': d.uniqueVisitors } }),
};

async function push(db, env, list) {
  const url = process.env.SHEETS_WEBHOOK_URL;
  if (!url || !list.length) return false;
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ secret: process.env.SHEETS_SECRET, env, rows: list }), signal: AbortSignal.timeout(8000) });
    if (!(await r.json()).ok) throw new Error('Sheets script rejected the data');
    return true;
  } catch (e) {
    await db.setJSON('meta/sheetsError', { at: now(), message: String(e.message || e).slice(0, 200) });
    return false;
  }
}

// تحديد المعدّل: عدّاد لكل عنوان IP داخل نافذة زمنية (الحدود واسعة كي لا تُحجب قاعة تدريب خلف شبكة واحدة)
async function overLimit(db, req, context, name, max, secs, count = true) {
  const ip = context.ip || req.headers.get('x-nf-client-connection-ip') || 'unknown';
  const key = `rl/${name}/${createHash('sha256').update(ip).digest('hex').slice(0, 16)}/${Math.floor(Date.now() / (secs * 1000))}`;
  const n = (await db.get(key, { type: 'json' })) || 0;
  if (n >= max) return true;
  if (count) await db.setJSON(key, n + 1);
  return false;
}

function isAdmin(req) {
  const hash = s => createHash('sha256').update(s).digest();
  return timingSafeEqual(hash(req.headers.get('x-admin-key') || ''), hash(process.env.ADMIN_PASSWORD));
}

export default async (req, context) => {
  // بيانات الإنتاج منفصلة تماماً عن بيانات المعاينة والاختبار
  const env = context.deploy?.context === 'production' ? 'production' : 'test';
  const db = getStore({ name: `safety-${env}`, consistency: 'strong' });
  const url = new URL(req.url), route = url.pathname.replace(/^\/api\//, '');
  const later = p => context.waitUntil ? context.waitUntil(p) : p;
  const body = req.method === 'POST' ? await req.json().catch(() => null) : {};
  if (!body) return json({ error: 'bad request' }, 400);
  const LIMITS = { verify: [120, 600], chem: [240, 600], visit: [300, 3600], register: [200, 3600], progress: [900, 3600], certificate: [200, 3600] };
  if (LIMITS[route] && await overLimit(db, req, context, route, ...LIMITS[route])) return json({ error: 'too many requests' }, 429);

  if (route === 'verify' && req.method === 'GET') {
    const serial = url.searchParams.get('serial') || '';
    const c = /^SS-[A-Z]+-\d{4}-[0-9A-F]{8}$/.test(serial) && await db.get(`c/${serial}`, { type: 'json' });
    return c ? json({ serial, status: c.status, name: c.name, course: c.course, date: c.date }) : json({ error: 'not found' }, 404);
  }

  // وسيط PubChem (احتياطي عند حظر CORS): مسارات محددة فقط، بدون تمرير أي بيانات للمستخدم
  if (route === 'chem' && req.method === 'GET') {
    const p = url.searchParams.get('p') || '';
    const ok = [
      /^pug\/compound\/name\/[^/]{1,100}\/cids\/JSON$/,
      /^pug\/compound\/cid\/\d{1,9}\/property\/Title,MolecularFormula,MolecularWeight,IUPACName\/JSON$/,
      /^pug\/compound\/cid\/\d{1,9}\/synonyms\/JSON$/,
      /^pug_view\/data\/compound\/\d{1,9}\/JSON$/,
    ].some(r => r.test(p));
    if (!ok) return json({ error: 'not allowed' }, 400);
    const target = 'https://pubchem.ncbi.nlm.nih.gov/rest/' + p + (url.searchParams.get('h') === 'ghs' && p.startsWith('pug_view') ? '?heading=GHS+Classification' : '');
    try {
      const r = await fetch(target, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
      const txt = await r.text();
      return new Response(txt, { status: r.status === 404 ? 404 : (r.ok ? 200 : (r.status === 429 || r.status >= 500 ? 503 : 502)), headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': r.ok ? 'public, max-age=86400' : 'no-store' } });
    } catch (e) { return json({ error: 'upstream unavailable' }, 503); }
  }
  if (route === 'visit' && req.method === 'POST') {
    const { vid, sid } = body;
    if (!UUID.test(vid) || !UUID.test(sid)) return json({ error: 'bad id' }, 400);
    const today = day();
    const { modified } = await db.set(`v/${today}/${vid}/${sid}`, '1', { onlyIfNew: true });
    if (modified) {
      const v = await db.get(`vis/${vid}`, { type: 'json' }) || { id: vid, first: now(), count: 0 };
      v.last = now(); v.count++;
      await db.setJSON(`vis/${vid}`, v);
      await later((async () => {
        const keys = (await db.list({ prefix: `v/${today}/` })).blobs.map(b => b.key.split('/')[2]);
        await push(db, env, [rows.visitor(v), rows.daily({ date: today, visits: keys.length, uniqueVisitors: new Set(keys).size })]);
      })());
    }
    return json({ ok: true });
  }

  if (route === 'register' && req.method === 'POST') {
    const name = String(body.name || '').trim(), phone = String(body.phone || ''), email = String(body.email || '').trim();
    if (body.consent !== true) return json({ error: 'consent required' }, 400);
    if (!/^[A-Za-z'.-]+( [A-Za-z'.-]+)+$/.test(name) || name.length > 60 || !/^\+?\d{9,15}$/.test(phone) || (email && !/^[^\s@=]+@[^\s@]+\.[^\s@]+$/.test(email)) || email.length > 100) return json({ error: 'invalid data' }, 400);
    // نفس الاسم ونفس الجوال = نفس المتدرب
    const id = 'T-' + createHash('sha256').update(`${phone}|${name.toLowerCase()}`).digest('hex').slice(0, 16);
    const old = await db.get(`t/${id}`, { type: 'json' });
    const t = { id, name, phone, email: email || old?.email || '', registered: old?.registered || now() };
    await db.setJSON(`t/${id}`, t);
    if (UUID.test(body.vid)) await db.set(`r/${body.vid}`, id);
    await later(push(db, env, [rows.registration(t)]));
    return json({ traineeId: id });
  }

  if ((route === 'progress' || route === 'certificate') && req.method === 'POST') {
    const { traineeId, course } = body;
    if (!/^T-[0-9a-f]{16}$/.test(traineeId) || !Object.hasOwn(COURSES, course)) return json({ error: 'bad request' }, 400);
    const t = await db.get(`t/${traineeId}`, { type: 'json' });
    if (!t) return json({ error: 'unknown trainee' }, 404);
    const key = `e/${traineeId}/${course}`;
    let e = await db.get(key, { type: 'json' }) || { traineeId, course, status: 'Started' };

    if (route === 'progress') {
      if (e.status !== 'Completed') e.status = body.status === 'failed' ? 'Not passed' : 'Started';
      await db.setJSON(key, e);
      await later(push(db, env, [rows.trainee(t, e)]));
      return json({ ok: true });
    }

    // شهادة واحدة لكل متدرب في كل دورة
    const claim = `claim/${traineeId}/${course}`;
    let serial = `SS-${COURSES[course][0]}-${day().slice(0, 4)}-${randomBytes(4).toString('hex').toUpperCase()}`;
    const { modified } = await db.set(claim, serial, { onlyIfNew: true });
    if (!modified) serial = await db.get(claim);
    let cert = await db.get(`c/${serial}`, { type: 'json' });
    if (!cert) {
      cert = { serial, traineeId, name: t.name, phone: t.phone, course, date: day(), status: 'Valid' };
      await db.setJSON(`c/${serial}`, cert);
    }
    e = { ...e, status: 'Completed', certificate: cert.status, serial };
    await db.setJSON(key, e);
    await later(push(db, env, [rows.trainee(t, e), rows.certificate(cert, url.origin)]));
    return json({ serial, date: cert.date, status: cert.status });
  }

  if (route.startsWith('admin/')) {
    if (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 8) return json({ error: 'ADMIN_PASSWORD is not set (8+ characters)' }, 503);
    if (await overLimit(db, req, context, 'adminfail', 8, 900, false)) return json({ error: 'too many attempts, try again later' }, 429);
    if (!isAdmin(req)) { await overLimit(db, req, context, 'adminfail', 8, 900); await new Promise(r => setTimeout(r, 800)); return json({ error: 'wrong password' }, 401); }
    const load = async () => {
      const trainees = await all(db, 't/'), enrollments = await all(db, 'e/'), certificates = await all(db, 'c/');
      return { trainees, enrollments, certificates };
    };
    if (route === 'admin/data' && req.method === 'GET') {
      const { trainees, enrollments, certificates } = await load();
      const byId = Object.fromEntries(trainees.map(t => [t.id, t]));
      return json({
        env, stats: await stats(db),
        trainees: [...enrollments.filter(e => byId[e.traineeId]).map(e => rows.trainee(byId[e.traineeId], e).values),
          ...trainees.filter(t => !enrollments.some(e => e.traineeId === t.id)).map(t => ({ ...rows.trainee(t, { course: '', status: 'Registered' }).values }))],
        certificates: certificates.map(c => rows.certificate(c, url.origin).values),
        sheets: { configured: !!process.env.SHEETS_WEBHOOK_URL, error: await db.get('meta/sheetsError', { type: 'json' }) },
      });
    }
    if (route === 'admin/revoke' && req.method === 'POST') {
      const cert = await db.get(`c/${body.serial}`, { type: 'json' });
      if (!cert) return json({ error: 'not found' }, 404);
      cert.status = body.status === 'Valid' ? 'Valid' : 'Revoked';
      await db.setJSON(`c/${cert.serial}`, cert);
      const key = `e/${cert.traineeId}/${cert.course}`, e = await db.get(key, { type: 'json' }), t = await db.get(`t/${cert.traineeId}`, { type: 'json' });
      const list = [rows.certificate(cert, url.origin)];
      if (e && t) { e.certificate = cert.status; await db.setJSON(key, e); list.push(rows.trainee(t, e)); }
      await later(push(db, env, list));
      return json({ ok: true });
    }
    if (route === 'admin/sync' && req.method === 'POST') {
      const { trainees, enrollments, certificates } = await load();
      const byId = Object.fromEntries(trainees.map(t => [t.id, t]));
      const list = [
        ...(await all(db, 'vis/')).map(rows.visitor),
        ...trainees.map(rows.registration),
        ...enrollments.filter(e => byId[e.traineeId]).map(e => rows.trainee(byId[e.traineeId], e)),
        ...certificates.map(c => rows.certificate(c, url.origin)),
        ...(await stats(db)).daily.map(rows.daily),
      ];
      for (let i = 0; i < list.length; i += 200) if (!await push(db, env, list.slice(i, i + 200))) return json({ ok: false, error: process.env.SHEETS_WEBHOOK_URL ? 'sync failed' : 'SHEETS_WEBHOOK_URL is not set' }, 502);
      await db.delete('meta/sheetsError');
      return json({ ok: true, rows: list.length });
    }
  }
  return json({ error: 'not found' }, 404);
};
