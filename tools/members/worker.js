/* Root Strength members and bookings. Runs on Cloudflare Workers with a D1 database bound as DB and a secret named OWNER_CODE.
   This is the one place that decides who is a member, who has a spot, and who may come through a door right now.
   - Passwords: the phone stretches the password (PBKDF2) and sends the result; this keeps only a salted scramble of that. Sign-in keys are kept scrambled too.
   - Taking a spot is one single database step, so two phones can never get the last one.
   - Money is not handled here. "due" is only a note of what a visit costs until a payment company is connected. */
const HOME = ['https://dynamicjustin.github.io'], MIN = 60000, DAY = 1440 * MIN, LATE = 15, OVER = 10;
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
  'CREATE TABLE IF NOT EXISTS log (t INTEGER, who TEXT, about TEXT, what TEXT)'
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
export function access(b, bs, c, now) {
  if (b.gone) return { ok: false, why: 'gone' }; if (b.out) return { ok: false, why: 'out' }; if (now >= b.z) return { ok: false, why: 'over' };
  const others = bs.filter((x) => x.room === b.room && x.m !== b.m && !x.gone), r = c[b.room];
  // the sauna stays shut to the next person until whoever went in before them is out, even when their time is up
  if (b.room === 'sauna' && others.some((x) => x.came && !x.out && x.s < b.z)) return { ok: false, why: 'full' };
  if (now >= b.s - r.early * MIN) return { ok: true, why: 'time' };
  const before = others.filter((x) => x.z <= b.s && b.s - x.z <= (r.gap + 1) * MIN && x.s <= now), left = before.some((x) => x.out && x.out <= now);
  if (!left) return { ok: false, why: 'soon' };
  const inside = others.filter((x) => x.s <= now && now < x.z && !x.out).length, line = bs.filter((x) => x.room === b.room && x.s === b.s && !x.gone && !x.out).sort((p, q) => p.t - q.t || (p.id < q.id ? -1 : 1));
  return line.findIndex((x) => x.id === b.id) < r.spots - inside ? { ok: true, why: 'early' } : { ok: false, why: 'soon' };
}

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
      const boss = me.role === 'owner', who = (m) => ({ id: m.id, first: m.first, last: m.last, email: m.email, plan: m.plan, status: m.status, role: m.role, made: m.made, since: m.since, passes: m.passes, tokens: m.tokens });
      const near = (room) => all('SELECT * FROM booking WHERE room = ? AND gone = 0 AND z > ? AND s < ?', room, now - DAY, now + DAY), mine = (b) => ({ id: b.id, m: b.m, room: b.room, d: b.d, at: b.at, len: b.len, s: b.s, z: b.z, how: b.how, due: b.due, t: b.t, out: b.out || 0 });

      /* ---- the app asks for this every little while: their account, their bookings, and which spots are taken (no names) ---- */
      if (GET('/me')) {
        const bs = await all('SELECT * FROM booking WHERE m = ? AND gone = 0 AND z > ? ORDER BY s LIMIT 100', me.id, now), pool = [...await near('gym'), ...await near('sauna')];
        const busy = await all('SELECT room, d, at, len FROM booking WHERE gone = 0 AND m != ? AND d >= ? AND d <= ?', me.id, today, plus(today, c.ahead));
        return say({ now, today, behind: BEHIND, me: who(me), cfg: c, busy, mine: bs.map((b) => { const a = me.status === 'ok' ? access(b, pool, c, now) : { ok: false, why: 'hold' }; return Object.assign(mine(b), { door: a.ok, why: a.why }); }) });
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
      if (POST('/out')) { // "I'm out": their fob stops working, and the next person may come in early
        const b = await one("UPDATE booking SET out = ?1, outby = 'member' WHERE id = ?2 AND m = ?3 AND gone = 0 AND out IS NULL AND ((s <= ?1 AND z > ?1) OR came IS NOT NULL) RETURNING *", now, String(body.id), me.id); return b ? say({ ok: 1 }) : no('That booking isn\'t on right now.', 409);
      }

      /* ---- the owner ---- */
      if (!path.startsWith('/a/')) return no('not found', 404); if (!boss) return no('Only the owner can do that.', 403);
      if (GET('/a/home')) {
        const ms = await all("SELECT * FROM member WHERE status != 'gone' ORDER BY first, last"), late = await all("SELECT booking.*, member.first, member.last FROM booking JOIN member ON member.id = booking.m WHERE room = 'sauna' AND gone = 0 AND came IS NOT NULL AND out IS NULL AND z < ?", now - OVER * MIN);
        return say({ now, members: ms.map((m) => Object.assign(who(m), { fob: m.fob || '', waiver: m.waiver, idok: m.idok, deposit: m.deposit })), late: late.map((b) => ({ id: b.id, who: b.first + ' ' + b.last, z: b.z })), log: await all('SELECT log.t, log.what, a.first AS who, b.first || \' \' || b.last AS about FROM log LEFT JOIN member a ON a.id = log.who LEFT JOIN member b ON b.id = log.about ORDER BY log.t DESC LIMIT 40') });
      }
      if (GET('/a/book')) { const bs = await all('SELECT booking.*, member.first, member.last FROM booking JOIN member ON member.id = booking.m WHERE gone = 0 AND d >= ? AND d <= ? ORDER BY s', plus(today, -7), plus(today, 60)); return say({ bookings: bs.map((b) => Object.assign(mine(b), { who: b.first + ' ' + b.last })) }); }
      if (POST('/a/cfg')) { const n = body.cfg === null ? START : tidyCfg(body.cfg); if (!n) return no('One of those settings isn\'t right.'); await run("INSERT INTO conf VALUES ('cfg', ?) ON CONFLICT(k) DO UPDATE SET j = excluded.j", JSON.stringify(n)); await log(me.id, null, 'Changed hours, spots or prices'); return say({ cfg: n }); }
      if (POST('/a/cancel') || POST('/a/clear')) {
        const b = await one('SELECT * FROM booking WHERE id = ? AND gone = 0', String(body.id)); if (!b) return no('That booking is gone.', 404);
        if (path === '/a/cancel') { const r = await drop(b, true); await log(me.id, b.m, 'Cancelled ' + b.room + ' on ' + b.d); return say(r || { ok: 1 }); }
        await run("UPDATE booking SET out = ?, outby = 'staff' WHERE id = ? AND out IS NULL", now, b.id); await log(me.id, b.m, 'Marked the ' + b.room + ' empty'); return say({ ok: 1 });
      }
      const m = await one("SELECT * FROM member WHERE id = ? AND status != 'gone'", String(body.id)); if (!m) return no('That member is gone.', 404); const name = m.first;
      if (POST('/a/approve')) {
        if (m.status !== 'new') return no(name + ' is already approved.', 409); if (!(body.waiver === true && body.idok === true && body.deposit === true)) return no('Tick the waiver, ID and deposit first.');
        await run("UPDATE member SET status = 'ok', since = ?1, waiver = ?1, idok = ?1, deposit = ?1, fob = ?2 WHERE id = ?3", now, text(body.fob, 40), m.id); await log(me.id, m.id, 'Approved'); return say({ ok: 1 });
      }
      if (POST('/a/member')) {
        if (m.role === 'owner' && (body.status || body.plan)) return no('That can\'t be changed on the owner account.', 409); const did = [];
        if (['month', 'payg'].includes(body.plan) && body.plan !== m.plan) { await run('UPDATE member SET plan = ? WHERE id = ?', body.plan, m.id); did.push('Plan: ' + (body.plan === 'month' ? 'monthly' : 'pay as you go')); }
        if (['ok', 'hold'].includes(body.status) && m.status !== 'new' && body.status !== m.status) { await run('UPDATE member SET status = ? WHERE id = ?', body.status, m.id); did.push(body.status === 'hold' ? 'Access paused' : 'Access given back'); }
        if (body.status === 'gone') { await db.batch([db.prepare("UPDATE member SET status = 'gone', email = 'gone ' || id, first = 'Former', last = 'member', fob = NULL, pw = '', salt = '' WHERE id = ?").bind(m.id), db.prepare('DELETE FROM sess WHERE m = ?').bind(m.id), db.prepare('UPDATE booking SET gone = ? WHERE m = ? AND gone = 0 AND s > ?').bind(now, m.id, now)]); did.push('Removed a member'); }
        if (typeof body.fob === 'string') { await run('UPDATE member SET fob = ? WHERE id = ?', text(body.fob, 40), m.id); did.push('Fob or card changed'); }
        for (const [k, n] of [['tokens', 'sauna tokens'], ['passes', 'gym visits']]) if (Number.isInteger(body[k]) && body[k] && Math.abs(body[k]) <= 50) { await run('UPDATE member SET ' + k + ' = MAX(0, ' + k + ' + ?) WHERE id = ?', body[k], m.id); did.push((body[k] > 0 ? '+' : '') + body[k] + ' ' + n); }
        if (!did.length) return no('Nothing changed.'); await log(me.id, m.id, did.join(', ')); return say({ ok: 1 });
      }
      if (POST('/a/code')) { let code = ''; for (const x of crypto.getRandomValues(new Uint32Array(8))) code += x % 10; await run('UPDATE member SET code = ?, codet = ? WHERE id = ?', await hash('r' + code), now, m.id); await log(me.id, m.id, 'Made a new-password code'); return say({ code }); }
      return no('not found', 404);
    } catch (e) { return no('Something went wrong. Try again.', 500); }
  }
};
