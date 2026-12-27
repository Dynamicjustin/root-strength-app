/* Root Strength members and bookings. Runs on Cloudflare Workers with a D1 database bound as DB and a secret named OWNER_CODE.
   This is the one place that decides who is a member, who has a spot, and who may come through a door right now.
   - Passwords: the phone stretches the password (PBKDF2) and sends the result; this keeps only a salted scramble of that. Sign-in keys are kept scrambled too.
   - Taking a spot is one single database step, so two phones can never get the last one.
   - Money is not handled here. "due" is only a note of what a visit costs until a payment company is connected. */
const HOME = ['https://dynamicjustin.github.io'], MIN = 60000, DAY = 1440 * MIN, LATE = 15, OVER = 10, LIVE = 30000, FRESH = 15000, AHEAD = 60;
const START = { v: 3, open: 420, close: 1320, split: 930, days: [0, 1, 2, 3, 4, 5, 6], shut: [], ahead: 14, cancel: 120,
  gym: { len: 90, len2: 75, gap: 0, spots: 2, early: 10, price: 20, member: 0 }, sauna: { len: 45, len2: 35, gap: 0, spots: 1, early: 0, price: 35, member: 25 }, pack: { n: 5, price: 80 } };
const LIMITS = { len: [10, 240], len2: [10, 240], gap: [0, 120], spots: [1, 100], early: [0, 60], price: [0, 500], member: [0, 500] };
let ready;
const setup = (db) => ready || (ready = db.batch([
  'CREATE TABLE IF NOT EXISTS member (id TEXT PRIMARY KEY, first TEXT, last TEXT, email TEXT UNIQUE, salt TEXT, pw TEXT, role TEXT, status TEXT, plan TEXT, made INTEGER, since INTEGER, waiver INTEGER, idok INTEGER, deposit INTEGER, fob TEXT, passes INTEGER DEFAULT 0, tokens INTEGER DEFAULT 0, code TEXT, codet INTEGER)',
  'CREATE TABLE IF NOT EXISTS sess (h TEXT PRIMARY KEY, m TEXT, t INTEGER)',
  'CREATE TABLE IF NOT EXISTS booking (id TEXT PRIMARY KEY, m TEXT, room TEXT, d TEXT, at INTEGER, len INTEGER, s INTEGER, z INTEGER, how TEXT, due INTEGER, t INTEGER, gone INTEGER DEFAULT 0, came INTEGER, out INTEGER, outby TEXT)',
  'CREATE INDEX IF NOT EXISTS booking_time ON booking (room, s)', 'CREATE INDEX IF NOT EXISTS booking_who ON booking (m, z)',
  'CREATE TABLE IF NOT EXISTS conf (k TEXT PRIMARY KEY, j TEXT)', 'CREATE TABLE IF NOT EXISTS lim (k TEXT PRIMARY KEY, z INTEGER, n INTEGER)',
  'CREATE TABLE IF NOT EXISTS log (t INTEGER, who TEXT, about TEXT, what TEXT)',
  'CREATE TABLE IF NOT EXISTS card (m TEXT PRIMARY KEY, token TEXT UNIQUE, no TEXT)',
  'CREATE TABLE IF NOT EXISTS job (id TEXT PRIMARY KEY, kind TEXT, m TEXT, door TEXT, st TEXT, t INTEGER, msg TEXT)',
  'CREATE TABLE IF NOT EXISTS entry (t INTEGER, door TEXT, m TEXT, how TEXT, PRIMARY KEY (t, door, m))',
  'CREATE TABLE IF NOT EXISTS leaving (b TEXT PRIMARY KEY, t INTEGER)', 'CREATE TABLE IF NOT EXISTS unsure (b TEXT PRIMARY KEY)'
].map((q) => db.prepare(q))).catch((e) => { ready = null; throw e; }));

const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''), rnd = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const hash = async (s) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
const same = (a, b) => { a = String(a); b = String(b); let x = a.length ^ b.length; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i % (b.length || 1)); return x === 0; };
const text = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

/* ---- the gym's clock ----
   Manitoba stopped changing its clocks on Nov 1, 2026 and stays 5 hours behind UTC all year. It is written here as a number on purpose:
   phones, computers and servers with older time zone lists still think winter is 6 hours, and that would open the door an hour late. */
const BEHIND = 5 * 60 * MIN;
const local = (t) => ({ d: new Date(t - BEHIND).toISOString().slice(0, 10) });
export const real = (d, at) => Date.parse(d + 'T00:00:00Z') + at * MIN + BEHIND;
const plus = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * DAY).toISOString().slice(0, 10), okDay = (d) => /^\d{4}-\d\d-\d\d$/.test(d) && !isNaN(Date.parse(d + 'T00:00:00Z')) && plus(d, 0) === d;

export function lengthOf(c, room, d, at) { // how long the booking that starts then is, or 0 when nothing starts then
  const r = c[room]; if (!r || !c.days.includes(new Date(d + 'T00:00:00Z').getUTCDay()) || c.shut.includes(d)) return 0; const cut = Math.max(c.open, Math.min(c.split, c.close));
  for (const [a, z, len] of [[c.open, cut, r.len], [cut, c.close, r.len2]]) for (let s = a; s + len <= z; s += len + r.gap) if (s === at) return len; return 0;
}
export function tidyCfg(o) {
  const whole = (v, a, z) => Number.isInteger(v) && v >= a && v <= z, c = JSON.parse(JSON.stringify(START)); if (!o || typeof o !== 'object') return null;
  for (const [k, a, z] of [['open', 0, 1439], ['close', 1, 1440], ['split', 0, 1440], ['ahead', 1, 60], ['cancel', 0, 2880]]) { if (!whole(o[k], a, z)) return null; c[k] = o[k]; }
  if (c.close <= c.open || !Array.isArray(o.days) || !Array.isArray(o.shut)) return null; c.days = [0, 1, 2, 3, 4, 5, 6].filter((x) => o.days.includes(x)); c.shut = o.shut.filter((d) => typeof d === 'string' && okDay(d)).slice(0, 400);
  for (const k of ['gym', 'sauna']) for (const f of Object.keys(LIMITS)) { const v = o[k] && o[k][f]; if (!whole(v, ...LIMITS[f])) return null; c[k][f] = v; }
  if (!o.pack || !whole(o.pack.n, 1, 50) || !whole(o.pack.price, 0, 2000)) return null; c.pack = { n: o.pack.n, price: o.pack.price };
  c.sauna.spots = 1; return c; // the sauna is private: always one booking at a time, whatever is typed
}

/* ---- the door rules. bs: every booking in that room from the last day to the next one ----
   why: ok | early (their time, or the spot opened early) | soon | over | out | full (still waiting for the room to be empty) */
export function access(b, bs, c, now, checked) {
  if (b.gone) return { ok: false, why: 'gone' }; if (b.out) return { ok: false, why: 'out' }; if (now >= b.z) return { ok: false, why: 'over' };
  const others = bs.filter((x) => x.room === b.room && x.m !== b.m && !x.gone), r = c[b.room];
  // the sauna stays shut to the next person until whoever went in before them is out, even when their time is up
  if (b.room === 'sauna' && others.some((x) => !x.out && x.s < b.z && (x.came || x.s <= now && checked != null && checked < Math.min(now - 20000, x.z)))) return { ok: false, why: 'full' };
  if (now >= b.s - r.early * MIN) return { ok: true, why: 'time' };
  const before = others.filter((x) => x.z <= b.s && b.s - x.z <= (r.gap + 1) * MIN && x.s <= now), left = before.some((x) => x.out && x.out <= now);
  if (!left) return { ok: false, why: 'soon' };
  const inside = others.filter((x) => x.s <= now && now < x.z && !x.out).length, line = bs.filter((x) => x.room === b.room && x.s === b.s && !x.gone && !x.out).sort((p, q) => p.t - q.t || (p.id < q.id ? -1 : 1));
  return line.findIndex((x) => x.id === b.id) < r.spots - inside ? { ok: true, why: 'early' } : { ok: false, why: 'soon' };
}

/* ---- what each member's fob may do, worked out fresh every time the gym program asks ----
   front: from a few minutes before their first booking until their last back-to-back one ends. It can be handed over an hour ahead, so a fob
   still works if the internet drops. sauna: only while the sauna rules above say yes, never ahead of time.
   The end time goes into UniFi with the pass, so it stops by itself even when nothing is running to take it away. */
export function pass(mine, pool, c, now, checked) {
  const early = Math.max(c.gym.early, c.sauna.early) * MIN, bs = mine.filter((b) => !b.gone && !b.out && b.z > now).sort((p, q) => p.s - q.s); if (!bs.length) return null;
  const sauna = bs.find((b) => b.room === 'sauna' && access(b, pool, c, now, checked).ok), open = bs.find((b) => access(b, pool, c, now, checked).why === 'early'), b = sauna || open || bs[0];
  const from = b === open ? b.s - early - 180 * MIN : b.s - early; if (from - now > AHEAD * MIN) return null;
  let z = b.z; if (!sauna) for (const n of bs) if (n.s >= z && n.s - z <= 30 * MIN) z = n.z;
  return { from, z, doors: sauna ? ['front', 'sauna'] : ['front'], sauna: sauna ? sauna.id : null, on: now >= from };
}
const far = (a, b) => { const k = Math.PI / 180, x = (b[1] - a[1]) * k * Math.cos((a[0] + b[0]) / 2 * k), y = (b[0] - a[0]) * k; return Math.sqrt(x * x + y * y) * 6371000; };

export default {
  async fetch(req, env) {
    const from = req.headers.get('Origin') || '', H = { 'Access-Control-Allow-Origin': HOME.includes(from) ? from : HOME[0], 'Vary': 'Origin', 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
    const say = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: H }), no = (error, s) => say({ error }, s || 400);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: Object.assign(H, { 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Max-Age': '86400' }) });
    const url = new URL(req.url), path = url.pathname, now = Date.now(); if (path === '/') return say({ hello: 'Root Strength members', database: !!env.DB, ownerCode: String(env.OWNER_CODE || '').length >= 10 });
    if (!env.DB) return no('no database', 500); if (from && !HOME.includes(from)) return no('not allowed', 403);
    const db = env.DB, one = (q, ...a) => db.prepare(q).bind(...a).first(), all = async (q, ...a) => (await db.prepare(q).bind(...a).all()).results, run = (q, ...a) => db.prepare(q).bind(...a).run();
    try {
      await setup(db); let body = {};
      if (req.method === 'POST') { const t = await req.text(); if (t.length > 8000) return no('That is too long.', 413); try { body = JSON.parse(t || '{}') || {}; } catch (e) { return no('not understood'); } }
      const POST = (p) => req.method === 'POST' && path === p, GET = (p) => req.method === 'GET' && path === p;
      const ip = req.headers.get('CF-Connecting-IP') || '', limit = async (k, max, ms) => { const h = await hash(k + '|' + ip); const r = await one('INSERT INTO lim VALUES (?1, ?2, 1) ON CONFLICT(k) DO UPDATE SET n = CASE WHEN z < ?3 THEN 1 ELSE n + 1 END, z = CASE WHEN z < ?3 THEN ?2 ELSE z END RETURNING n', h, now + ms, now); return r.n > max; };
      const lock = async (email) => { const k = await hash('acct|' + email); const r = await one('INSERT INTO lim VALUES (?1, ?2, 1) ON CONFLICT(k) DO UPDATE SET n = CASE WHEN z < ?3 THEN 1 ELSE n + 1 END, z = CASE WHEN z < ?3 THEN ?2 ELSE z END RETURNING n', k, now + 15 * MIN, now); return { k, bad: r.n > 10 }; };
      const c = Object.assign({}, START, tidyCfg(JSON.parse((await one("SELECT j FROM conf WHERE k = 'cfg'") || { j: 'null' }).j)) || {}), today = local(now).d;
      const log = (who, about, what) => run('INSERT INTO log VALUES (?, ?, ?, ?)', now, who, about, what), scramble = async (key) => { const salt = rnd(16); return { salt, pw: await hash(salt + key) }; };
      const enter = async (id) => { const t = rnd(32); await run('INSERT INTO sess VALUES (?, ?, ?)', await hash('s' + t), id, now); return t; };
      const goodKey = (k) => typeof k === 'string' && /^[0-9a-f]{64}$/.test(k), mail = text(body.email, 120).toLowerCase();

      const getConf = async (k) => { const r = await one('SELECT j FROM conf WHERE k = ?', k); return r ? JSON.parse(r.j) : null; }, setConf = (k, v) => run('INSERT INTO conf VALUES (?1, ?2) ON CONFLICT(k) DO UPDATE SET j = excluded.j', k, JSON.stringify(v));
      const around = () => all('SELECT * FROM booking WHERE gone = 0 AND z > ? AND s < ?', now - DAY, now + DAY);

      /* ---- the gym program: the only thing that talks to the doors. It asks every 2 seconds and gets back what every fob may do ---- */
      if (POST('/g/link')) {
        if (await limit('link', 10, 15 * MIN)) return no('Too many tries. Wait 15 minutes.', 429); const l = await getConf('link'); if (!l || l.t < now - 10 * MIN || l.n > 8) return no('That code is too old. Make a new one on the Members page.', 403);
        if (!same(await hash('g' + String(body.code || '').replace(/\D/g, '')), l.h)) { await setConf('link', Object.assign(l, { n: l.n + 1 })); return no('That code is wrong.', 403); }
        const t = rnd(32); await setConf('gym', { h: await hash('gym' + t), seen: 0, checked: null, doors: [], at: null, opened: 0 }); await run("DELETE FROM conf WHERE k = 'link'"); return say({ token: t });
      }
      if (path.startsWith('/g/')) {
        const g = await getConf('gym'), t = (/^Bearer ([0-9a-f]{64})$/.exec(req.headers.get('Authorization') || '') || [])[1]; if (!g || !t || !same(await hash('gym' + t), g.h)) return no('This computer is not connected. Make a new code on the Members page.', 401);
        if (POST('/g/poll')) {
          const bs = await around(), was = JSON.stringify([g.at, g.err || '', g.doors]), before = g.at, run2 = [];
          // back after a gap (power, internet or the PC): nobody knows who used the sauna door, so whoever had it counts as inside until they say they are out
          if (g.seen && now - g.seen > 90000) for (const b of bs) if (b.room === 'sauna' && !b.out && !b.came && b.s < now && b.z > g.seen) { b.came = now; run2.push(db.prepare('UPDATE booking SET came = ? WHERE id = ?').bind(now, b.id), db.prepare('INSERT OR IGNORE INTO unsure VALUES (?)').bind(b.id)); }
          for (const e of (Array.isArray(body.entries) ? body.entries : []).slice(0, 50)) {
            const at = Math.round(+e.t), door = e.door === 'sauna' ? 'sauna' : 'front', who = String(e.m || ''); if (!(at > now - DAY && at < now + 5 * MIN)) continue;
            run2.push(db.prepare('INSERT OR IGNORE INTO entry VALUES (?, ?, ?, ?)').bind(at, door, who, 'fob'));
            if (door === 'sauna') { const b = bs.find((x) => x.room === 'sauna' && !x.out && (x.m === who || !who && at >= x.s - c.sauna.early * MIN) && /* an opening nobody can put a name to counts for whoever has the room */ at >= x.s - 180 * MIN && at < x.z && !x.came); if (b) { b.came = at; run2.push(db.prepare('UPDATE booking SET came = ? WHERE id = ? AND came IS NULL').bind(at, b.id)); } }
          }
          if (body.checked === true) g.checked = now - 3000; g.doors = ['front', 'sauna'].filter((d) => Array.isArray(body.doors) && body.doors.includes(d)); g.at = ['open', 'close'].includes(body.sauna) ? body.sauna : null; if (g.at === 'open' || before === 'open') g.opened = now; g.err = text(body.err, 120);
          // with a door sensor, "I'm out" only counts once the sauna door has opened and closed again
          for (const l of await all('SELECT * FROM leaving')) { const b = bs.find((x) => x.id === l.b); if (!b || b.out || !g.at || g.at === 'close' && g.opened >= l.t - 2 * MIN) { if (b && !b.out) { b.out = now; run2.push(db.prepare("UPDATE booking SET out = ?, outby = 'member' WHERE id = ? AND out IS NULL").bind(now, b.id)); } run2.push(db.prepare('DELETE FROM leaving WHERE b = ?').bind(l.b)); } }
          if (now - (g.seen || 0) > 10000 || was !== JSON.stringify([g.at, g.err, g.doors])) { g.seen = now; run2.push(db.prepare("UPDATE conf SET j = ? WHERE k = 'gym'").bind(JSON.stringify(g))); } if (run2.length) await db.batch(run2);
          const ids = [...new Set(bs.filter((b) => !b.out && b.z > now).map((b) => b.m))], out = [];
          if (ids.length) for (const m of await all("SELECT member.id, first, last, token FROM member LEFT JOIN card ON card.m = member.id WHERE status = 'ok' AND member.id IN (SELECT value FROM json_each(?))", JSON.stringify(ids))) {
            const p = pass(bs.filter((b) => b.m === m.id), bs, c, now, g.checked); if (p) out.push({ m: m.id, n: (m.first + ' ' + m.last).normalize('NFKD').replace(/[^A-Za-z0-9 .-]/g, '').slice(0, 40) || 'Member', a: Math.floor(p.from / 1000), z: Math.floor(p.z / 1000), doors: p.doors.join(' '), card: m.token || '' });
          }
          const j = await one("UPDATE job SET st = 'sent' WHERE id = (SELECT id FROM job WHERE st = 'new' AND t > ? ORDER BY t LIMIT 1) AND st = 'new' RETURNING *", now - FRESH);
          return say({ now: Math.floor(now / 1000), passes: out, job: j ? { id: j.id, kind: j.kind, door: j.door, m: j.m } : null });
        }
        if (POST('/g/done')) {
          const j = await one("UPDATE job SET st = ?, msg = ? WHERE id = ? AND st = 'sent' RETURNING *", body.ok ? 'done' : 'fail', text(body.msg, 120), String(body.id)); if (!j) return say({ ok: 0 });
          if (j.kind === 'open' && body.ok) { await run('INSERT OR IGNORE INTO entry VALUES (?, ?, ?, ?)', now, j.door, j.m, 'app'); if (j.door === 'sauna') await run("UPDATE booking SET came = ? WHERE m = ? AND room = 'sauna' AND gone = 0 AND out IS NULL AND came IS NULL AND z > ? AND s < ?", now, j.m, now, now + 180 * MIN); }
          if (j.kind === 'scan' && body.ok && /^[0-9a-fA-F]{16,128}$/.test(String(body.card))) { const no2 = text(body.no, 40); await db.batch([db.prepare('DELETE FROM card WHERE token = ? OR m = ?').bind(body.card, j.m), db.prepare('INSERT INTO card VALUES (?, ?, ?)').bind(j.m, body.card, no2), db.prepare('UPDATE member SET fob = ? WHERE id = ?').bind(no2, j.m)]); await log(null, j.m, 'Fob or card linked'); }
          return say({ ok: 1 });
        }
        return no('not found', 404);
      }

      /* ---- joining and signing in ---- */
      if (POST('/join')) {
        const first = text(body.first, 40), last = text(body.last, 40), owner = body.owner != null && body.owner !== '';
        if (!first || !last) return no('Enter your first and last name.'); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return no('Check your email address.'); if (!goodKey(body.key)) return no('Pick a password with at least 10 characters.');
        if (!owner && !['month', 'payg'].includes(body.plan)) return no('Pick a plan.'); if (await limit('join', 10, 60 * MIN)) return no('Too many tries. Wait an hour and try again.', 429);
        if (owner) { const code = String(env.OWNER_CODE || ''); if (code.length < 10 || !same(await hash(code), await hash(String(body.owner)))) return no('That owner code is not right.', 403); }
        const id = 'm' + rnd(8), p = await scramble(body.key), r = await one("INSERT INTO member (id, first, last, email, salt, pw, role, status, plan, made, since) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(email) DO NOTHING RETURNING id", id, first, last, mail, p.salt, p.pw, owner ? 'owner' : 'member', owner ? 'ok' : 'new', owner ? 'month' : body.plan, now, owner ? now : null);
        if (!r) return no('That email already has an account. Sign in instead.', 409); await log(id, id, owner ? 'Owner account made' : 'Joined'); return say({ token: await enter(id) });
      }
      if (POST('/in')) {
        if (await limit('in', 40, 15 * MIN)) return no('Too many tries. Wait 15 minutes.', 429); const l = await lock(mail); if (l.bad) return no('Too many tries. Wait 15 minutes.', 429);
        const m = await one('SELECT * FROM member WHERE email = ?', mail), h = await hash((m ? m.salt : 'none') + String(body.key)); if (!m || !same(h, m.pw) || m.status === 'gone') return no('That email and password don\'t match.', 403);
        await run('DELETE FROM lim WHERE k = ?', l.k); return say({ token: await enter(m.id) });
      }
      if (POST('/reset')) { // a new password, with the one-time code the owner gave them
        if (await limit('reset', 10, 60 * MIN) || (await lock(mail)).bad) return no('Too many tries. Wait a while and try again.', 429); if (!goodKey(body.key)) return no('Pick a password with at least 10 characters.');
        const p = await scramble(body.key), m = await one("UPDATE member SET salt = ?, pw = ?, code = NULL, codet = NULL WHERE email = ? AND code = ? AND codet > ? AND status != 'gone' RETURNING id", p.salt, p.pw, mail, await hash('r' + String(body.code || '').replace(/\D/g, '')), now - DAY);
        if (!m) return no('That code is wrong or too old. Ask for a new one.', 403); await run('DELETE FROM sess WHERE m = ?', m.id); return say({ token: await enter(m.id) });
      }
      const key = (/^Bearer ([0-9a-f]{64})$/.exec(req.headers.get('Authorization') || '') || [])[1]; if (!key) return no('Sign in first.', 401); const sh = await hash('s' + key);
      const me = await one("SELECT member.* FROM sess JOIN member ON member.id = sess.m WHERE sess.h = ? AND sess.t > ? AND member.status != 'gone'", sh, now - 180 * DAY); if (!me) return no('Sign in again.', 401);
      if (POST('/exit')) { await run('DELETE FROM sess WHERE h = ?', sh); return say({ ok: 1 }); }
      const boss = me.role === 'owner',  who = (m) => ({ id: m.id, first: m.first, last: m.last, email: m.email, plan: m.plan, status: m.status, role: m.role, made: m.made, since: m.since, passes: m.passes, tokens: m.tokens });
      const mine = (b) => ({ id: b.id, m: b.m, room: b.room, d: b.d, at: b.at, len: b.len, s: b.s, z: b.z, how: b.how, due: b.due, t: b.t, out: b.out || 0, came: b.came ? 1 : 0 });

      /* ---- the app asks for this every little while: their account, their bookings, and which spots are taken (no names) ---- */
      if (GET('/me')) {
        const bs = await all("SELECT * FROM booking WHERE m = ? AND gone = 0 AND (z > ? OR (room = 'sauna' AND came IS NOT NULL AND out IS NULL AND z > ?)) ORDER BY s LIMIT 100", me.id, now, now - DAY / 2), pool = await around(), g = await getConf('gym'), checked = g ? g.checked || 0 : null, live = !!g && now - g.seen < LIVE, p = me.status === 'ok' ? pass(pool.filter((b) => b.m === me.id), pool, c, now, checked) : null, gone = await all('SELECT b FROM leaving'), lastJob = await one("SELECT id, door, st, msg, t FROM job WHERE m = ? AND kind = 'open' ORDER BY t DESC LIMIT 1", me.id);
        const busy = await all('SELECT room, d, at, len FROM booking WHERE gone = 0 AND m != ? AND d >= ? AND d <= ?', me.id, today, plus(today, c.ahead));
        return say({ now, today, behind: BEHIND, me: who(me), cfg: c, busy, mine: bs.map((b) => { const a = me.status === 'ok' ? access(b, pool, c, now, checked) : { ok: false, why: 'hold' }; return Object.assign(mine(b), { door: a.ok, why: gone.some((l) => l.b === b.id) ? 'leaving' : a.why }); }),
          doors: { linked: !!g, live, have: g ? g.doors : [], place: !!(await getConf('place')), front: !!p && p.on, sauna: !!p && p.on && p.doors.includes('sauna'), from: p ? p.from : 0, last: lastJob ? { id: lastJob.id, st: ['new', 'sent'].includes(lastJob.st) && now - lastJob.t > FRESH + 6000 ? 'fail' : lastJob.st } : null } });
      }
      const take = async (m, room, d, at) => {
        if (m.status === 'new') return 'Come and meet us first. Once you\'re approved, you can book.'; if (m.status !== 'ok') return 'Your access is paused. Please talk to the Root Strength team.';
        if (!['gym', 'sauna'].includes(room) || !okDay(d) || !Number.isInteger(at)) return 'Pick a time.'; if (d < today || d >= plus(today, c.ahead)) return 'That day can\'t be booked yet.';
        const len = lengthOf(c, room, d, at), r = c[room]; if (!len) return 'We\'re closed then. Pick another time.'; const s = real(d, at), z = s + len * MIN; if (now >= s + Math.min(LATE, len) * MIN) return 'That time has already passed.';
        const mo = m.plan === 'month', money = mo ? r.member : r.price, how = room === 'gym' && mo ? 'plan' : room === 'gym' && m.passes > 0 ? 'pass' : room === 'sauna' && m.tokens > 0 ? 'token' : money ? 'pay' : 'plan', col = how === 'pass' ? 'passes' : how === 'token' ? 'tokens' : '', id = 'b' + rnd(8);
        const q = [db.prepare("INSERT INTO booking (id, m, room, d, at, len, s, z, how, due, t) SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11 WHERE (SELECT COUNT(*) FROM booking WHERE room = ?3 AND gone = 0 AND s < ?8 AND z > ?7) < ?12 AND NOT EXISTS (SELECT 1 FROM booking WHERE m = ?2 AND gone = 0 AND s < ?8 AND z > ?7)" + (col ? ' AND (SELECT ' + col + ' FROM member WHERE id = ?2) > 0' : '')).bind(id, m.id, room, d, at, len, s, z, how, how === 'pay' ? money : 0, now, r.spots)];
        if (col) q.push(db.prepare('UPDATE member SET ' + col + ' = ' + col + ' - 1 WHERE id = ?1 AND EXISTS (SELECT 1 FROM booking WHERE id = ?2)').bind(m.id, id)); await db.batch(q);
        const b = await one('SELECT * FROM booking WHERE id = ?', id); if (b) return b;
        return await one('SELECT id FROM booking WHERE m = ? AND gone = 0 AND s < ? AND z > ?', m.id, z, s) ? 'You already have something booked then.' : 'Someone just took the last spot. Pick another time.';
      };
      const drop = async (b, staff) => { // a pass or token comes back when they cancel in time, or when staff cancel
        const back = ['pass', 'token'].includes(b.how) && (staff || b.s - now >= c.cancel * MIN), r = await one('UPDATE booking SET gone = ? WHERE id = ? AND gone = 0 RETURNING id', now, b.id); if (!r) return null;
        if (back) { const col = b.how === 'pass' ? 'passes' : 'tokens'; await run('UPDATE member SET ' + col + ' = ' + col + ' + 1 WHERE id = ?', b.m); } return { ok: 1, back };
      };
      if (POST('/book')) { const r = await take(me, body.room, body.d, body.at); return typeof r === 'string' ? no(r, 409) : say({ ok: mine(r) }); }
      if (POST('/cancel')) { const b = await one('SELECT * FROM booking WHERE id = ? AND m = ? AND gone = 0', String(body.id), me.id); if (!b || b.s <= now) return no('That booking has already started.', 409); return say(await drop(b, false) || { error: 'gone' }); }
      if (POST('/open')) { // the touch-free button. The same rules as the fob, checked again right now
        const door = body.door === 'sauna' ? 'sauna' : 'front', g = await getConf('gym'); if (me.status !== 'ok') return no('Your access is not on. Please talk to the Root Strength team.', 403);
        if (!g || now - g.seen > LIVE) return no('The gym computer isn\'t answering. Use your fob.', 503); if (!g.doors.includes(door)) return no('That door isn\'t connected yet.', 503);
        const pool = await around(), p = pass(pool.filter((b) => b.m === me.id), pool, c, now, g.checked || 0);
        if (!p || !p.on || !p.doors.includes(door)) { const b = pool.find((x) => x.m === me.id && x.room === 'sauna' && !x.out && x.s <= now && x.z > now); return no(door === 'sauna' && b ? 'Please wait. The sauna isn\'t confirmed empty yet.' : 'You don\'t have a booking right now.', 403); }
        const place = await getConf('place'); if (place) { const at = [+body.lat, +body.lon], acc = Math.min(+body.acc || 0, 150); if (!at.every((v) => Number.isFinite(v)) || body.lat == null) return no('Turn on location for this app so we know you\'re at the door, or use your fob.', 403); if (far(at, place) > 120 + acc) return no('You need to be at the gym to open the door.', 403); }
        const last = await one("SELECT t FROM job WHERE m = ? AND kind = 'open' ORDER BY t DESC LIMIT 1", me.id); if (last && now - last.t < 5000) return no('Give it a few seconds, then try again.', 429);
        const id = rnd(8); await db.batch([db.prepare('DELETE FROM job WHERE t < ?').bind(now - 7 * DAY), db.prepare("INSERT INTO job VALUES (?, 'open', ?, ?, 'new', ?, '')").bind(id, me.id, door, now)]); return say({ id });
      }
      if (POST('/out')) { // "I'm out": their fob stops working, and the next person may come in early
        const g = await getConf('gym'), sb = g && g.at && now - g.seen < LIVE ? await one("SELECT id FROM booking WHERE id = ? AND m = ? AND room = 'sauna' AND gone = 0 AND out IS NULL AND ((s <= ? AND z > ?) OR came IS NOT NULL)", String(body.id), me.id, now, now) : null;
        if (sb && !(g.at === 'close' && g.opened >= now - 2 * MIN)) { await run('INSERT OR REPLACE INTO leaving VALUES (?, ?)', sb.id, now); return say({ ok: 1, wait: 1 }); }
        const b = await one("UPDATE booking SET out = ?1, outby = 'member' WHERE id = ?2 AND m = ?3 AND gone = 0 AND out IS NULL AND ((s <= ?1 AND z > ?1) OR came IS NOT NULL) RETURNING *", now, String(body.id), me.id); return b ? say({ ok: 1 }) : no('That booking isn\'t on right now.', 409);
      }

      /* ---- the owner ---- */
      if (!path.startsWith('/a/')) return no('not found', 404); if (!boss) return no('Only the owner can do that.', 403);
      if (GET('/a/home')) {
        const ms = await all("SELECT * FROM member WHERE status != 'gone' ORDER BY first, last"), late = await all("SELECT booking.*, member.first, member.last FROM booking JOIN member ON member.id = booking.m WHERE room = 'sauna' AND gone = 0 AND came IS NOT NULL AND out IS NULL AND (z < ?1 OR (z < ?2 AND booking.id IN (SELECT b FROM unsure)))", now - OVER * MIN, now), unsure = await all('SELECT b FROM unsure'), g = await getConf('gym'), cards = await all('SELECT m FROM card');
        return say({ now, members: ms.map((m) => Object.assign(who(m), { fob: m.fob || '', card: cards.some((x) => x.m === m.id), waiver: m.waiver, idok: m.idok, deposit: m.deposit })), late: late.map((b) => ({ id: b.id, who: b.first + ' ' + b.last, z: b.z, unsure: unsure.some((u) => u.b === b.id) })), gym: g ? { live: now - g.seen < LIVE, seen: g.seen, doors: g.doors, sensor: !!g.at, err: g.err || '' } : null, place: !!(await getConf('place')), scan: await one("SELECT m, st, msg, t FROM job WHERE kind = 'scan' ORDER BY t DESC LIMIT 1"), entries: await all('SELECT entry.t, door, how, first, last FROM entry LEFT JOIN member ON member.id = entry.m ORDER BY entry.t DESC LIMIT 30'), log: await all('SELECT log.t, log.what, a.first AS who, b.first || \' \' || b.last AS about FROM log LEFT JOIN member a ON a.id = log.who LEFT JOIN member b ON b.id = log.about ORDER BY log.t DESC LIMIT 40') });
      }
      if (GET('/a/book')) { const bs = await all('SELECT booking.*, member.first, member.last FROM booking JOIN member ON member.id = booking.m WHERE gone = 0 AND d >= ? AND d <= ? ORDER BY s', plus(today, -7), plus(today, 60)); return say({ bookings: bs.map((b) => Object.assign(mine(b), { who: b.first + ' ' + b.last })) }); }
      if (POST('/a/cfg')) { const n = body.cfg === null ? START : tidyCfg(body.cfg); if (!n) return no('One of those settings isn\'t right.'); await run("INSERT INTO conf VALUES ('cfg', ?) ON CONFLICT(k) DO UPDATE SET j = excluded.j", JSON.stringify(n)); await log(me.id, null, 'Changed hours, spots or prices'); return say({ cfg: n }); }
      if (POST('/a/cancel') || POST('/a/clear')) {
        const b = await one('SELECT * FROM booking WHERE id = ? AND gone = 0', String(body.id)); if (!b) return no('That booking is gone.', 404);
        if (path === '/a/cancel') { const r = await drop(b, true); await log(me.id, b.m, 'Cancelled ' + b.room + ' on ' + b.d); return say(r || { ok: 1 }); }
        await run("UPDATE booking SET out = ?, outby = 'staff' WHERE id = ? AND out IS NULL", now, b.id); await log(me.id, b.m, 'Marked the ' + b.room + ' empty'); return say({ ok: 1 });
      }
      if (POST('/a/link')) { let code = ''; for (const x of crypto.getRandomValues(new Uint32Array(8))) code += x % 10; await setConf('link', { h: await hash('g' + code), t: now, n: 0 }); await log(me.id, null, 'Made a gym computer code'); return say({ code }); }
      if (POST('/a/place')) { if (body.off) await run("DELETE FROM conf WHERE k = 'place'"); else { if (![body.lat, body.lon].every((v) => typeof v === 'number' && Number.isFinite(v))) return no('No location.'); await setConf('place', [body.lat, body.lon]); } await log(me.id, null, body.off ? 'Location check turned off' : 'Gym location set'); return say({ ok: 1 }); }
      const m = await one("SELECT * FROM member WHERE id = ? AND status != 'gone'", String(body.id)); if (!m) return no('That member is gone.', 404); const name = m.first;
      if (POST('/a/approve')) {
        if (m.status !== 'new') return no(name + ' is already approved.', 409); if (!(body.waiver === true && body.idok === true && body.deposit === true)) return no('Tick the waiver, ID and deposit first.');
        await run("UPDATE member SET status = 'ok', since = ?1, waiver = ?1, idok = ?1, deposit = ?1, fob = ?2 WHERE id = ?3", now, text(body.fob, 40), m.id); await log(me.id, m.id, 'Approved'); return say({ ok: 1 });
      }
      if (POST('/a/member')) {
        if (m.role === 'owner' && (body.status || body.plan)) return no('That can\'t be changed on the owner account.', 409); const did = [];
        if (['month', 'payg'].includes(body.plan) && body.plan !== m.plan) { await run('UPDATE member SET plan = ? WHERE id = ?', body.plan, m.id); did.push('Plan: ' + (body.plan === 'month' ? 'monthly' : 'pay as you go')); }
        if (['ok', 'hold'].includes(body.status) && m.status !== 'new' && body.status !== m.status) { await run('UPDATE member SET status = ? WHERE id = ?', body.status, m.id); did.push(body.status === 'hold' ? 'Access paused' : 'Access given back'); }
        if (body.status === 'gone') { await db.batch([db.prepare("UPDATE member SET status = 'gone', email = 'gone ' || id, first = 'Former', last = 'member', fob = NULL, pw = '', salt = '' WHERE id = ?").bind(m.id), db.prepare('DELETE FROM sess WHERE m = ?').bind(m.id), db.prepare('DELETE FROM card WHERE m = ?').bind(m.id), db.prepare('UPDATE booking SET gone = ? WHERE m = ? AND gone = 0 AND s > ?').bind(now, m.id, now)]); did.push('Removed a member'); }
        if (typeof body.fob === 'string') { await run('UPDATE member SET fob = ? WHERE id = ?', text(body.fob, 40), m.id); did.push('Fob or card changed'); }
        for (const [k, n] of [['tokens', 'sauna tokens'], ['passes', 'gym visits']]) if (Number.isInteger(body[k]) && body[k] && Math.abs(body[k]) <= 50) { await run('UPDATE member SET ' + k + ' = MAX(0, ' + k + ' + ?) WHERE id = ?', body[k], m.id); did.push((body[k] > 0 ? '+' : '') + body[k] + ' ' + n); }
        if (!did.length) return no('Nothing changed.'); await log(me.id, m.id, did.join(', ')); return say({ ok: 1 });
      }
      if (POST('/a/scan')) { const g = await getConf('gym'); if (!g || now - g.seen > LIVE) return no('The gym computer isn\'t connected right now.', 503); await run("INSERT INTO job VALUES (?, 'scan', ?, '', 'new', ?, '')", rnd(8), m.id, now); return say({ ok: 1 }); }
      if (POST('/a/unfob')) { await db.batch([db.prepare('DELETE FROM card WHERE m = ?').bind(m.id), db.prepare("UPDATE member SET fob = '' WHERE id = ?").bind(m.id)]); await log(me.id, m.id, 'Fob or card turned off'); return say({ ok: 1 }); }
      if (POST('/a/code')) { let code = ''; for (const x of crypto.getRandomValues(new Uint32Array(8))) code += x % 10; await run('UPDATE member SET code = ?, codet = ? WHERE id = ?', await hash('r' + code), now, m.id); await log(me.id, m.id, 'Made a new-password code'); return say({ code }); }
      return no('not found', 404);
    } catch (e) { return no('Something went wrong. Try again.', 500); }
  }
};
