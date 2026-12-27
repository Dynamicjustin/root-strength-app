/* Root Strength door test service (Cloudflare Worker + D1 bound as DB). The tables make themselves.
   The gym program (on the laptop) calls out to this service and asks for work. Nothing here can reach into the gym, and the UniFi key never comes here.
   A phone joins with a one-time 8-digit code. It can start one 10-minute test pass, and open the door only while that pass is on and the gym program is listening. */
const HOME = ['https://dynamicjustin.github.io'], MIN = 60000, PASS = 10 * MIN, CODE = 10 * MIN, FRESH = 15000, ALIVE = 45000;
let ready;
const setup = (db) => ready || (ready = db.batch([
  'CREATE TABLE IF NOT EXISTS gym (id INTEGER PRIMARY KEY, h TEXT, seen INTEGER, code TEXT, ct INTEGER, tries INTEGER)',
  'CREATE TABLE IF NOT EXISTS phone (h TEXT PRIMARY KEY, made INTEGER, a INTEGER, z INTEGER, qr TEXT)',
  'CREATE TABLE IF NOT EXISTS job (id TEXT PRIMARY KEY, ph TEXT, kind TEXT, st TEXT, t INTEGER, msg TEXT)'
].map((q) => db.prepare(q))).catch((e) => { ready = null; throw e; }));
const hash = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((x) => x.toString(16).padStart(2, '0')).join('');
const rnd = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((x) => x.toString(16).padStart(2, '0')).join('');
const digits = () => { let x; do x = crypto.getRandomValues(new Uint32Array(1))[0]; while (x >= 4200000000); return String(x % 100000000).padStart(8, '0'); };
export default {
  async fetch(req, env) {
    const from = req.headers.get('Origin') || '', H = { 'Access-Control-Allow-Origin': HOME.includes(from) ? from : HOME[0], 'Vary': 'Origin', 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }, say = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: H });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: Object.assign(H, { 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Max-Age': '86400' }) });
    const path = new URL(req.url).pathname, now = Date.now(), db = env.DB; if (path === '/') return say({ hello: 'Root Strength door test', database: !!db }); if (!db) return say({ error: 'no database' }, 500);
    try {
      await setup(db); const one = (q, ...a) => db.prepare(q).bind(...a).first(), run = (q, ...a) => db.prepare(q).bind(...a).run();
      const key = (/^Bearer ([a-f0-9]{64})$/.exec(req.headers.get('Authorization') || '') || [])[1]; let body = {};
      if (req.method === 'POST') { const t = await req.text(); if (t.length > 60000) return say({ error: 'too big' }, 413); try { body = JSON.parse(t || '{}') || {}; } catch (e) { return say({ error: 'not understood' }, 400); } }
      const gym = await one('SELECT * FROM gym WHERE id = 1');
      /* ---- the gym program ---- */
      if (path.startsWith('/gym/') && req.method === 'POST') {
        if (!key) return say({ error: 'no key' }, 401); const h = await hash('gym' + key);
        if (path === '/gym/hello') {
          const code = digits(), c = await hash('code' + code);
          await run('INSERT INTO gym VALUES (1, ?, ?, ?, ?, 0) ON CONFLICT(id) DO UPDATE SET seen = excluded.seen, code = excluded.code, ct = excluded.ct, tries = 0 WHERE h = excluded.h', h, now, c, now); // the first program to connect owns the gym
          const g = await one('SELECT h FROM gym WHERE id = 1'); if (g.h !== h) return say({ error: 'another program owns this gym' }, 403);
          await run("DELETE FROM job"); await run('DELETE FROM phone WHERE made < ?', now - 864e5); return say({ code });
        }
        if (!gym || gym.h !== h) return say({ error: 'not this gym' }, 403);
        if (path === '/gym/poll') {
          if (now - gym.seen > 15000) await run('UPDATE gym SET seen = ? WHERE id = 1', now);
          const j = await one("UPDATE job SET st = 'sent' WHERE id = (SELECT id FROM job WHERE st = 'new' AND t > ? ORDER BY t LIMIT 1) AND st = 'new' RETURNING *", now - FRESH); // an old request is never carried out late
          if (!j) return say({ kind: 'none' }); const p = await one('SELECT a, z FROM phone WHERE h = ?', j.ph); if (!p || !p.z || now >= p.z) return say({ kind: 'none' });
          return say({ kind: j.kind, id: j.id, a: Math.floor(p.a / 1000), z: Math.floor(p.z / 1000) });
        }
        if (path === '/gym/done') {
          const j = await one("UPDATE job SET st = ?, msg = ? WHERE id = ? AND st = 'sent' RETURNING *", body.ok ? 'done' : 'fail', String(body.msg || '').slice(0, 80), String(body.id || '')); if (!j) return say({ error: 'no such job' }, 404);
          if (j.kind === 'pass') { const good = body.ok && /^[A-Za-z0-9+/]{40,50000}={0,2}$/.test(body.qr || ''); if (good) await run('UPDATE phone SET qr = ? WHERE h = ?', body.qr, j.ph); else await run('UPDATE phone SET a = NULL, z = NULL, qr = NULL WHERE h = ?', j.ph); }
          return say({ ok: 1 });
        }
      }
      /* ---- the phone ---- */
      if (path === '/p/join' && req.method === 'POST') {
        const c = String(body.code || '').replace(/\D/g, ''); if (!gym || !gym.code || now - gym.ct > CODE || gym.tries >= 8) return say({ error: 'old code' }, 410);
        if (c.length !== 8 || await hash('code' + c) !== gym.code) { await run('UPDATE gym SET tries = tries + 1 WHERE id = 1'); return say({ error: 'wrong code' }, 403); }
        const used = await one('UPDATE gym SET code = NULL WHERE id = 1 AND code = ? RETURNING id', gym.code); if (!used) return say({ error: 'old code' }, 410);
        const t = rnd(32); await run('INSERT INTO phone VALUES (?, ?, NULL, NULL, NULL)', await hash('phone' + t), now); return say({ token: t });
      }
      if (path.startsWith('/p/')) {
        if (!key) return say({ error: 'join first' }, 401); const h = await hash('phone' + key), p = await one('SELECT * FROM phone WHERE h = ?', h); if (!p || now - p.made > 864e5) return say({ error: 'join first' }, 401);
        const live = !!gym && now - gym.seen < ALIVE, on = !!p.z && now < p.z, last = await one('SELECT * FROM job WHERE ph = ? ORDER BY t DESC LIMIT 1', h);
        if (path === '/p/state' && req.method === 'GET') { const o = last && last.kind === 'open' ? { id: last.id, st: ['new', 'sent'].includes(last.st) && now - last.t > FRESH + 5000 ? 'fail' : last.st, t: last.t } : null; return say({ now, live, pass: on ? { a: p.a, z: p.z, qr: p.qr } : null, ended: !!p.z && !on, open: o, trouble: last && last.kind === 'pass' && last.st === 'fail' ? last.msg : '' }); }
        if (path === '/p/pass' && req.method === 'POST') { if (!live) return say({ error: 'gym offline' }, 503); if (on && (p.qr || now - p.a < 20000)) return say({ ok: 1 }); await run('UPDATE phone SET a = ?, z = ?, qr = NULL WHERE h = ?', now, now + PASS, h); await run("INSERT INTO job VALUES (?, ?, 'pass', 'new', ?, '')", rnd(12), h, now); return say({ ok: 1 }); }
        if (path === '/p/open' && req.method === 'POST') { if (!on || !p.qr) return say({ error: 'no booking' }, 403); if (!live) return say({ error: 'gym offline' }, 503); if (last && last.kind === 'open' && now - last.t < 5000) return say({ error: 'wait' }, 429); const id = rnd(12); await run("INSERT INTO job VALUES (?, ?, 'open', 'new', ?, '')", id, h, now); return say({ id }); }
      }
      return say({ error: 'not found' }, 404);
    } catch (e) { return say({ error: 'try again' }, 500); }
  }
};
