// خادم اختبار محلي: الموقع + الدالة + قاعدة Blobs محلية + محاكاة Google Sheets
import http from 'node:http';
import { readFile, mkdtemp } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { BlobsServer } from '@netlify/blobs/server';

const blobs = new BlobsServer({ directory: await mkdtemp(path.join(tmpdir(), 'blobs-')), token: 't' });
const { port: bp } = await blobs.start();
const edge = `http://localhost:${bp}`;
process.env.NETLIFY_BLOBS_CONTEXT = Buffer.from(JSON.stringify({ edgeURL: edge, uncachedEdgeURL: edge, token: 't', siteID: 's' })).toString('base64');

// محاكاة SpreadsheetApp لتشغيل Code.gs كما هو
const tabs = {};
const sheet = data => ({
  getRange: (r, c, n = 1, m = 1) => ({
    setValues(v) { v.forEach((row, i) => row.forEach((x, j) => ((data[r - 1 + i] ||= [])[c - 1 + j] = x))); return this; },
    getValues: () => Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => data[r - 1 + i]?.[c - 1 + j] ?? '')),
    setNumberFormat() { return this; },
  }),
  getLastRow: () => data.length, setFrozenRows() {}, hideColumns() {},
});
const gs = vm.createContext({
  JSON, Object, String,
  ContentService: { MimeType: {}, createTextOutput: s => ({ s, setMimeType() { return this; } }) },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: n => tabs[n] && sheet(tabs[n]), insertSheet: n => sheet(tabs[n] = []) }) },
});
vm.runInContext(readFileSync('sheets/Code.gs', 'utf8').replace(/const SECRET = .*;/, "const SECRET = 'sheet-secret';"), gs);

const PORT = +process.env.PORT || 8790;
Object.assign(process.env, { ADMIN_PASSWORD: 'test-password', SHEETS_SECRET: 'sheet-secret', SHEETS_WEBHOOK_URL: `http://localhost:${PORT}/__sheets` });
const { default: api } = await import('../netlify/functions/api.mjs');
let context = 'production';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  let body = ''; for await (const c of req) body += c;
  if (url.pathname === '/__sheets') return res.end(gs.doPost({ postData: { contents: body } }).s);
  if (url.pathname === '/__tabs') return res.end(JSON.stringify(tabs));
  if (url.pathname === '/__context') { context = url.searchParams.get('v'); return res.end('ok'); }
  if (url.pathname.startsWith('/api/')) {
    const r = await api(new Request(url, { method: req.method, headers: req.headers, body: req.method === 'POST' ? body : undefined }), { deploy: { context }, waitUntil: p => p });
    res.writeHead(r.status, Object.fromEntries(r.headers)); return res.end(await r.text());
  }
  const file = url.pathname === '/' ? '/index.html' : url.pathname;
  try { const data = await readFile(path.join('app', path.normalize(file))); res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }); res.end(data); }
  catch { res.writeHead(404); res.end(); }
}).listen(PORT, () => console.log('ready'));
