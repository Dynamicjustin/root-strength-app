/* Root Strength shared label scans. Runs on Cloudflare Workers with a D1 database bound as DB. The table makes itself.
   GET  /f/BARCODE  -> the food most members agree on, or 404.  { n, br, v, m, ml, ok, c }  ok: two or more phones agree
   POST /f          -> one phone's reading of a label.          { code, by, n, br, v, m, ml }
   One reading per phone per barcode. No names, accounts or addresses are kept: "by" is a random number made on the phone,
   and the daily limit uses a scrambled address that is cleared the next time somebody shares on a later day.
   Only what members read off their own package belongs here. Never load Open Food Facts or another app's list into it. */
const HOME = ['https://dynamicjustin.github.io', 'https://winter-voice-d578.dynamicjustin.workers.dev'], PER_DAY = 60;
let ready;
const setup = (db) => ready || (ready = db.batch([
  db.prepare('CREATE TABLE IF NOT EXISTS foods (code TEXT, who TEXT, j TEXT, t INTEGER, PRIMARY KEY (code, who))'),
  db.prepare('CREATE TABLE IF NOT EXISTS lim (k TEXT PRIMARY KEY, d TEXT, n INTEGER)')
]).catch((e) => { ready = null; throw e; }));
const digit = (c) => { let s = 0; for (let i = c.length - 2, k = 3; i >= 0; i--, k = 4 - k) s += c[i] * k; return (10 - s % 10) % 10 === +c[c.length - 1]; };
const good = (c) => /^\d{6,14}$/.test(c) && digit(c.padStart(14, '0')) && !/^(.)\1*$/.test(c);
const text = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const MAX = [950, 100, 100, 100, 100, 100, 100, 100, 5000, 40000, 20000, 40000, 2000];
export function tidy(o) {
  if (!o || typeof o !== 'object') return null; const code = String(o.code || '').replace(/\D/g, '').replace(/^0+/, ''), by = String(o.by || ''), n = text(o.n, 80), v = o.v;
  if (!good(code) || !/^[a-z0-9]{16,40}$/.test(by) || n.length < 2 || !Array.isArray(v) || v.length !== 13) return null;
  for (let i = 0; i < 13; i++) if (v[i] !== null && !(typeof v[i] === 'number' && v[i] >= 0 && v[i] <= MAX[i])) return null;
  if (v[0] === null) return null; const p = v[1] || 0, c = v[2] || 0, f = v[3] || 0, e = p * 4 + c * 4 + f * 9, fb = (v[4] || 0) * 4, room = Math.max(45, v[0] * 0.35);
  if (p + c + f > 108 || [1, 2, 3].every((i) => v[i] !== null) && (v[0] - e > room || e - fb - v[0] > room)) return null; // the calories have to fit the rest of the label
  const m = Array.isArray(o.m) && o.m[0]; if (!m || !(m[1] > 0 && m[1] <= 2000)) return null;
  return { code, by, food: { n, br: text(o.br, 50), v, m: [[text(m[0], 70) || '1 serving', m[1]]], ml: o.ml ? 1 : 0 } };
}
const near = (a, b) => [0, 1, 2, 3].every((i) => a[i] == null || b[i] == null ? a[i] == b[i] : Math.abs(a[i] - b[i]) <= Math.max(i ? 1.5 : 12, Math.max(a[i], b[i]) * 0.06));
export function pick(rows) { // newest first in; the version most phones agree with wins, the newest one when it is a tie
  let best = null, c = 0; const l = rows.map((r) => JSON.parse(r.j)); l.forEach((f) => { const n = l.filter((g) => near(f.v, g.v)).length; if (n > c) { best = f; c = n; } }); return best && Object.assign(best, { ok: c > 1 ? 1 : 0, c });
}
export default {
  async fetch(req, env) {
    const from = req.headers.get('Origin') || '', H = { 'Access-Control-Allow-Origin': HOME.includes(from) ? from : HOME[0], 'Vary': 'Origin', 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }, say = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: H });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: Object.assign(H, { 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' }) });
    const path = new URL(req.url).pathname; if (path === '/') return say({ hello: 'Root Strength shared foods', database: !!env.DB });
    try {
      const get = /^\/f\/(\d{6,14})$/.exec(path); if (!env.DB) return say({ error: 'no database' }, 500); await setup(env.DB);
      if (req.method === 'GET' && get) { const r = await env.DB.prepare('SELECT j FROM foods WHERE code = ? ORDER BY t DESC LIMIT 50').bind(get[1].replace(/^0+/, '')).all(), f = pick(r.results); return f ? say(f) : say({ error: 'not found' }, 404); }
      if (req.method === 'POST' && path === '/f') {
        if (!HOME.includes(from)) return say({ error: 'not allowed' }, 403); const body = await req.text(); if (body.length > 3000) return say({ error: 'too big' }, 413);
        let o; try { o = tidy(JSON.parse(body)); } catch (e) {} if (!o) return say({ error: 'numbers' }, 422);
        const day = new Date().toISOString().slice(0, 10), h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(day + (req.headers.get('CF-Connecting-IP') || ''))), k = [...new Uint8Array(h)].slice(0, 12).map((x) => x.toString(16).padStart(2, '0')).join('');
        const u = await env.DB.batch([env.DB.prepare('DELETE FROM lim WHERE d < ?').bind(day), env.DB.prepare('INSERT INTO lim VALUES (?, ?, 1) ON CONFLICT(k) DO UPDATE SET n = n + 1 RETURNING n').bind(k, day)]); if (u[1].results[0].n > PER_DAY) return say({ error: 'enough for today' }, 429);
        await env.DB.prepare('INSERT INTO foods VALUES (?, ?, ?, ?) ON CONFLICT(code, who) DO UPDATE SET j = excluded.j, t = excluded.t').bind(o.code, o.by, JSON.stringify(o.food), Date.now()).run(); return say({ saved: 1 });
      }
      return say({ error: 'not found' }, 404);
    } catch (e) { return say({ error: 'try again' }, 500); }
  }
};
