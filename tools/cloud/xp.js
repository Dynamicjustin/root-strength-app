/* Saves what a member did, so their XP is not lost with a phone. It has its own database (root-strength-xp) and never touches the members or door ones.
   Who is asking: the members server is asked the same question the app asks it (/me). Nothing is written there.
   What is kept: member number, day, and what was done (exercise, sets, weight, reps, minutes). No names, emails, food details or body numbers.
   XP is not kept. It is worked out from this list by tools/xp/xp.js, so a rule can change without losing anybody's history. */
const FIRST = 'https://dynamicjustin.github.io', DAY = 864e5, BACK = 14, PER_DAY = 80, SEND = 300, PAGE = 2000;
const KINDS = { strength: ['id', 'sets', 'w', 'r'], cardio: ['id', 'min', 'dist', 'walk'], mobility: ['id', 'v'], food: [], plan: [], booking: [], sauna: [], treat: [], habit: ['id'] };
const TOP = { sets: 50, w: 2000, r: 1000, min: 600, dist: 500, walk: 1, v: 1000 };
const say = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
const ID = /^[a-z0-9]{8,40}$/;
/* one thing a member did, with everything unknown thrown away. null when it is not right */
export function clean(e, now) {
  if (!e || typeof e !== 'object' || typeof e.id !== 'string' || !ID.test(e.id) || !Object.hasOwn(KINDS, e.k) || !/^\d{4}-\d\d-\d\d$/.test(e.day)) return null;
  const at = Date.parse(e.day + 'T00:00:00Z'); if (!(at <= now + DAY && at >= now - (BACK + 1) * DAY) || new Date(at).toISOString().slice(0, 10) !== e.day) return null;
  const o = {}; for (const f of KINDS[e.k]) { if (f === 'id') { if (typeof e.x !== 'string' || !/^[\w-]{1,60}$/.test(e.x)) return null; o.id = e.x; continue; } const v = Number(e[f]); if (e[f] == null) continue; if (!Number.isFinite(v) || v < 0 || v > TOP[f]) return null; o[f] = Math.round(v * 100) / 100; }
  return { id: e.id, day: e.day, k: e.k, j: JSON.stringify(o) };
}
let ready;
export async function xp(req, env, u) {
  if (req.method !== 'POST' || req.headers.get('Origin') !== u.origin) return say({ error: 'Not allowed.' }, 403);
  const key = req.headers.get('Authorization') || ''; if (!/^Bearer [0-9a-f]{64}$/.test(key)) return say({ error: 'Sign in first.' }, 401);
  const text = await req.text(); if (text.length > 120000) return say({ error: 'That is too much at once.' }, 413);
  let b; try { b = JSON.parse(text); } catch (e) { b = null; } if (!b || typeof b !== 'object') return say({ error: 'Not understood.' }, 400);
  const r = await env.MEMBERS.fetch(new Request('https://members.internal/me', { headers: { Origin: FIRST, Authorization: key, 'CF-Connecting-IP': req.headers.get('CF-Connecting-IP') || '' } }));
  if (r.status === 401 || r.status === 403) return say({ error: 'Sign in first.' }, 401); const who = r.ok && await r.json().catch(() => null), m = who && who.me && who.me.id; if (!m) return say({ error: 'No answer. Try again.' }, 503);
  if (b.as && b.as !== m) return say({ ok: 1, other: m }); // the phone holds somebody else's list: nothing is saved or shown until it has put that aside
  const db = env.XP, now = Date.now();
  await (ready = ready || db.batch([db.prepare('CREATE TABLE IF NOT EXISTS ev (m TEXT NOT NULL, id TEXT NOT NULL, n INTEGER NOT NULL, day TEXT NOT NULL, k TEXT NOT NULL, j TEXT NOT NULL, t INTEGER NOT NULL, off INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (m, id)) WITHOUT ROWID'), db.prepare('CREATE INDEX IF NOT EXISTS ev_n ON ev (m, n)'), db.prepare('CREATE INDEX IF NOT EXISTS ev_day ON ev (m, day)')]).catch((e) => { ready = null; throw e; }));
  if (b.do === 'wipe') { if (b.sure !== 'yes') return say({ error: 'Not understood.' }, 400); await db.prepare('DELETE FROM ev WHERE m = ?').bind(m).run(); return say({ ok: 1 }); }
  if (b.do !== 'sync') return say({ error: 'Not understood.' }, 400);
  const add = Array.isArray(b.add) ? b.add : [], drop = Array.isArray(b.drop) ? b.drop : []; if (add.length + drop.length > SEND) return say({ error: 'That is too much at once.' }, 413);
  const bad = [], q = [], next = '(SELECT COALESCE(MAX(n), 0) + 1 FROM ev WHERE m = ?1)';
  for (const x of add) { const e = clean(x, now); if (!e) { if (x && typeof x.id === 'string') bad.push(x.id.slice(0, 40)); continue; }
    q.push(db.prepare(`INSERT INTO ev (m, id, n, day, k, j, t) SELECT ?1, ?2, ${next}, ?3, ?4, ?5, ?6 WHERE (SELECT COUNT(*) FROM ev WHERE m = ?1 AND day = ?3) < ${PER_DAY} ON CONFLICT (m, id) DO NOTHING`).bind(m, e.id, e.day, e.k, e.j, now)); }
  /* a workout that was undone is marked, not removed, so every phone hears about it */
  for (const id of drop) if (typeof id === 'string' && ID.test(id)) q.push(db.prepare(`UPDATE ev SET off = 1, n = ${next} WHERE m = ?1 AND id = ?2 AND off = 0`).bind(m, id));
  if (q.length) await db.batch(q);
  const since = Math.max(0, Math.floor(Number(b.since)) || 0), rows = (await db.prepare(`SELECT id, n, day, k, j, off FROM ev WHERE m = ? AND n > ? ORDER BY n LIMIT ${PAGE + 1}`).bind(m, since).all()).results, more = rows.length > PAGE; if (more) rows.pop();
  return say({ ok: 1, who: m, n: rows.length ? rows[rows.length - 1].n : since, more, bad, ev: rows.map((x) => x.off ? { id: x.id, off: 1 } : { id: x.id, day: x.day, k: x.k, o: JSON.parse(x.j) }) });
}
