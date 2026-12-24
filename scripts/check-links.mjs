// يفحص روابط المراجع والمصادر الرسمية ويكتب تقريراً. للتشغيل: node scripts/check-links.mjs
// روابط البحث (google.com/search و PubChem #query) تُستثنى لأنها ليست صفحات محددة.
import { readFileSync, writeFileSync } from 'node:fs';
const files = ['app/refs.js', 'app/refs2.js', 'app/hub.js', 'app/sds.js', 'app/tips.js'];
const urls = new Set();
for (const f of files) {
  for (const m of readFileSync(f, 'utf8').matchAll(/https:\/\/[^\s'"`)<>\\]+/g)) {
    let u = m[0].replace(/[.,;]+$/, '');
    if (/google\.com\/search|pubchem\.ncbi\.nlm\.nih\.gov\/#query|webstore\.ansi\.org\/search|youtu|ytimg|googleapis|cloudflare|^https:\/\/wa\.me|\$\{/.test(u)) continue;
    urls.add(u);
  }
}
const ua = { 'user-agent': 'Mozilla/5.0 (compatible; SafetyStepLinkCheck/1.0)' };
async function check(u) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(u, { method, redirect: 'follow', headers: ua, signal: AbortSignal.timeout(20000) });
      if (r.status < 400) return { u, ok: true, status: r.status };
      if (method === 'GET') return { u, ok: false, status: r.status };
    } catch (e) { if (method === 'GET') return { u, ok: false, status: String(e.cause?.code || e.name) }; }
  }
}
const list = [...urls], res = [];
for (let i = 0; i < list.length; i += 6) res.push(...await Promise.all(list.slice(i, i + 6).map(check)));
const bad = res.filter(r => !r.ok);
const out = [`# Link check ${new Date().toISOString().slice(0, 10)}`, `${res.length} links checked, ${bad.length} failed`, '', ...bad.map(b => `- FAIL ${b.status} ${b.u}`), '', ...res.filter(r => r.ok).map(r => `- ok ${r.status} ${r.u}`)].join('\n');
writeFileSync('link-report.md', out + '\n');
console.log(out.split('\n').slice(0, 2 + bad.length + 1).join('\n'));
process.exit(bad.length ? 1 : 0);
