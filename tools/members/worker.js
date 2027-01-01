/* Root Strength members and bookings. Runs on Cloudflare Workers with a D1 database bound as DB and a secret named OWNER_CODE.
   This is the one place that decides who is a member, who has a spot, and who may come through a door right now.
   - Passwords: the phone stretches the password (PBKDF2) and sends the result; this keeps only a salted scramble of that. Sign-in keys are kept scrambled too.
   - Taking a spot is one single database step, so two phones can never get the last one.
   - Money is not handled here. "due" is only a note of what a visit costs until a payment company is connected. */
import { BRIEF } from './brief.js';
import * as pay from './stripe.js';
const HOME = ['https://dynamicjustin.github.io'], MIN = 60000, DAY = 1440 * MIN, LATE = 15, OVER = 10, LIVE = 30000, FRESH = 15000, AHEAD = 60;
const START = { v: 3, open: 420, close: 1320, split: 930, days: [0, 1, 2, 3, 4, 5, 6], shut: [], ahead: 14, cancel: 120, rule: { month: 10, payg: 7, paygEve: 2, evePeak: 4, eveMonth: 3, saunas: 3, guest: 0, add: 0, long: 0, longPrice: 0, popPeak: 3, popOther: 2, capEve: 10, capSauna: 15, capSaunaPeak: 5 },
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
  // staff, payments, books, and what members' phones report. perm: an Admin's ticked boxes. paid: how far a monthly member is paid up to
  'CREATE TABLE IF NOT EXISTS perm (m TEXT PRIMARY KEY, j TEXT)', 'CREATE TABLE IF NOT EXISTS paid (m TEXT PRIMARY KEY, upto TEXT, day INTEGER)', 'CREATE TABLE IF NOT EXISTS paidb (b TEXT PRIMARY KEY, x TEXT)',
  'CREATE TABLE IF NOT EXISTS money (id TEXT PRIMARY KEY, d TEXT, kind TEXT, cat TEXT, m TEXT, cents INTEGER, gst INTEGER, pst INTEGER, biz INTEGER, how TEXT, note TEXT, who TEXT, t INTEGER, void INTEGER, undo TEXT)', 'CREATE INDEX IF NOT EXISTS money_day ON money (d)',
  'CREATE TABLE IF NOT EXISTS receipt (id TEXT PRIMARY KEY, img TEXT, t INTEGER)', 'CREATE TABLE IF NOT EXISTS snap (m TEXT PRIMARY KEY, j TEXT, dev TEXT, t INTEGER)', 'CREATE TABLE IF NOT EXISTS gift (id TEXT PRIMARY KEY, m TEXT, kind TEXT, n INTEGER, why TEXT, t INTEGER, done INTEGER)',
  'CREATE TABLE IF NOT EXISTS card (m TEXT PRIMARY KEY, token TEXT UNIQUE, no TEXT)',
  'CREATE TABLE IF NOT EXISTS job (id TEXT PRIMARY KEY, kind TEXT, m TEXT, door TEXT, st TEXT, t INTEGER, msg TEXT)',
  'CREATE TABLE IF NOT EXISTS entry (t INTEGER, door TEXT, m TEXT, how TEXT, PRIMARY KEY (t, door, m))',
  'CREATE TABLE IF NOT EXISTS tier (m TEXT PRIMARY KEY, k TEXT, gear INTEGER DEFAULT 0)', // which monthly plan. member.plan stays 'month', which is all the doors ever look at
  'CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, m TEXT, item TEXT, name TEXT, cat TEXT, sub INTEGER, gst INTEGER, pst INTEGER, st TEXT, test INTEGER, t INTEGER, paid INTEGER, undo TEXT, ref TEXT)', // what people buy online. st: open, paid, off or undone
  // auto: who renews every month, and with which card. want: the order that started it. tried: the last day we tried. once/o: a try we have no answer for yet
  'CREATE TABLE IF NOT EXISTS auto (m TEXT PRIMARY KEY, want TEXT, cus TEXT, pm TEXT, card TEXT, tier TEXT, cents INTEGER, live INTEGER DEFAULT 0, ends INTEGER DEFAULT 0, tries INTEGER DEFAULT 0, tried TEXT, why TEXT, setup TEXT, once TEXT, o TEXT, busy INTEGER DEFAULT 0, test INTEGER, t INTEGER)',
  'CREATE TABLE IF NOT EXISTS back (id TEXT PRIMARY KEY, o TEXT, cents INTEGER, st TEXT, j TEXT, t INTEGER)', // money sent back to a card. st: sending, sent or failed
  'CREATE TABLE IF NOT EXISTS guest (b TEXT PRIMARY KEY, cents INTEGER)', // a second person on a sauna booking. What they cost is already in booking.due
  'CREATE TABLE IF NOT EXISTS free (m TEXT PRIMARY KEY, n INTEGER)', // how many of their tokens are daytime ones that came with a Day plan. freeb: the bookings that used one
  'CREATE TABLE IF NOT EXISTS freeb (b TEXT PRIMARY KEY)',
  'CREATE TABLE IF NOT EXISTS wait (m TEXT, k TEXT, t INTEGER, PRIMARY KEY (m, k))', // the waiting list for a full plan. k: capEve or capSauna
  'CREATE TABLE IF NOT EXISTS addon (b TEXT PRIMARY KEY, g TEXT)', // a sauna booked onto a gym visit: b the sauna, g the gym booking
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

const gapAt = (c, r, at) => at >= c.split && r.gap2 != null ? r.gap2 : r.gap; // evenings can have their own minutes between bookings
export function lengthOf(c, room, d, at) { // how long the booking that starts then is, or 0 when nothing starts then
  const r = c[room]; if (!r || !c.days.includes(new Date(d + 'T00:00:00Z').getUTCDay()) || c.shut.includes(d)) return 0; const cut = Math.max(c.open, Math.min(c.split, c.close));
  for (const [a, z, len, gap] of [[c.open, cut, r.len, r.gap], [cut, c.close, r.len2, gapAt(c, r, cut)]]) for (let s = a; s + len <= z; s += len + gap) if (s === at) return len; return 0;
}
/* ---- who may book what, and how early ----
   Peak books the furthest ahead (c.ahead), then the other monthly plans, then pay as you go. Evening means from c.split on: the busy gym times.
   rule: month, payg = days ahead. paygEve = days ahead for evening gym times. evePeak, eveMonth = evening gym visits a week. saunas = saunas booked at once. 0 = no limit. guest = dollars for a second person in the sauna, 0 = not offered.
   add = dollars for one sauna during or right after their own gym booking. long, longPrice = an evening sauna visit on its own: minutes, dollars, starting on the hour. 0 = off.
   Same-day times are open to everyone and never count, so an empty spot is never wasted. None of this touches who the doors let in. */
export function bookRules(c, role, plan, tier) {
  const r = c.rule, a = c.ahead; if (role !== 'member') return { ahead: a, eveAhead: a, eveMax: 0, saunas: 0 };
  if (plan !== 'month') return { ahead: Math.min(a, r.payg), eveAhead: Math.min(a, r.payg, r.paygEve), eveMax: 0, saunas: r.saunas };
  const T = TIERS[tier] || {};
  if (T.gym === 'day') return { ahead: a, eveAhead: 1, wk: 1, eveMax: 0, saunas: r.saunas };
  if (T.gym === 'none') return { ahead: a, gymAhead: Math.min(a, r.payg), eveAhead: Math.min(a, r.payg, r.paygEve), eveMax: 0, saunas: r.saunas };
  if (T.cap === 'capEve') { const k = tier === 'evep' ? a : Math.min(a, r.month); return { ahead: k, eveAhead: k, dayAhead: Math.min(k, r.payg), eveMax: 0, popMax: tier === 'evep' ? r.popPeak : r.popOther, saunas: r.saunas }; }
  const n = tier === 'peak' ? a : Math.min(a, r.month); return { ahead: n, eveAhead: n, eveMax: tier === 'peak' ? r.evePeak : r.eveMonth, saunas: r.saunas };
}
const nice = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric' });
export const weekday = (d) => { const w = new Date(d + 'T00:00:00Z').getUTCDay(); return w > 0 && w < 6; }, popular = (d, at) => at >= 1020 && at < 1200 && weekday(d); // 5, 6 and 7 PM, Monday to Friday
export const weekOf = (d) => plus(d, -((new Date(d + 'T00:00:00Z').getUTCDay() + 6) % 7)); // the Monday of that week
export function tidyCfg(o) {
  const whole = (v, a, z) => Number.isInteger(v) && v >= a && v <= z, c = JSON.parse(JSON.stringify(START)); if (!o || typeof o !== 'object') return null;
  for (const [k, a, z] of [['open', 0, 1439], ['close', 1, 1440], ['split', 0, 1440], ['ahead', 1, 60], ['cancel', 0, 2880]]) { if (!whole(o[k], a, z)) return null; c[k] = o[k]; }
  if (c.close <= c.open || !Array.isArray(o.days) || !Array.isArray(o.shut)) return null; c.days = [0, 1, 2, 3, 4, 5, 6].filter((x) => o.days.includes(x)); c.shut = o.shut.filter((d) => typeof d === 'string' && okDay(d)).slice(0, 400);
  for (const k of ['gym', 'sauna']) for (const f of Object.keys(LIMITS)) { const v = o[k] && o[k][f]; if (!whole(v, ...LIMITS[f])) return null; c[k][f] = v; }
  for (const k of ['gym', 'sauna']) if (o[k].gap2 != null) { if (!whole(o[k].gap2, 0, 120)) return null; c[k].gap2 = o[k].gap2; }
  if (!o.pack || !whole(o.pack.n, 1, 50) || !whole(o.pack.price, 0, 2000)) return null; c.pack = { n: o.pack.n, price: o.pack.price };
  if (o.rule && typeof o.rule === 'object') for (const k of Object.keys(c.rule)) { if (o.rule[k] === undefined) continue; if (!whole(o.rule[k], k.startsWith('eve') || ['saunas', 'guest', 'add', 'long', 'longPrice', 'popPeak', 'popOther', 'capEve', 'capSauna', 'capSaunaPeak'].includes(k) ? 0 : 1, 60)) return null; c.rule[k] = o.rule[k]; }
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
  const before = others.filter((x) => x.z <= b.s && b.s - x.z <= (gapAt(c, r, b.at) + 1) * MIN && x.s <= now), left = before.some((x) => x.out && x.out <= now);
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
  let z = b.z; if (!sauna) for (const n of bs) if (n.s - z <= 30 * MIN && n.z > z) z = n.z; // also when the sauna is booked inside their gym time
  return { from, z, doors: sauna ? ['front', 'sauna'] : ['front'], sauna: sauna ? sauna.id : null, on: now >= from };
}
const far = (a, b) => { const k = Math.PI / 180, x = (b[1] - a[1]) * k * Math.cos((a[0] + b[0]) / 2 * k), y = (b[0] - a[0]) * k; return Math.sqrt(x * x + y * y) * 6371000; };

/* ---- a missed monthly payment. The payment is due on the day the paid month ends (or the day they were approved, before the first one).
   After GRACE more days, new bookings and doors stop. They start again by themselves the moment a payment is written down. Only monthly members, never the team.
   Leaving is never affected: the doors always open from the inside ---- */
export const GRACE = 3;
/* the monthly plans: what a month costs, the sauna visits that come with each payment, and what one more sauna visit costs (null: the member price in Hours and rules) */
/* gym: day = weekdays before c.split and all weekend (an evening only when it's still open that same day), all = any time, none = drop-in price.
   dayTok: the saunas that come with it are for weekdays before c.split and weekends. eve: dollars for a weekday evening sauna beyond that. cap: which limit in Booking rules counts it, own: a smaller limit for that plan alone.
   old: not sold any more, kept for whoever is still on it */
export const TIERS = {
  dayf: { n: 'Day Foundation', cents: 6000, saunas: 0, sauna: null, gym: 'day', eve: 35 }, dayg: { n: 'Day Growth', cents: 8000, saunas: 2, sauna: null, gym: 'day', dayTok: 1, eve: 35 }, dayp: { n: 'Day Peak', cents: 10000, saunas: 8, sauna: null, gym: 'day', dayTok: 1, eve: 35 },
  evef: { n: 'Evening Foundation', cents: 7000, saunas: 0, sauna: null, gym: 'all', cap: 'capEve' }, eveg: { n: 'Evening Growth', cents: 9000, saunas: 2, sauna: null, gym: 'all', cap: 'capEve' }, evep: { n: 'Evening Peak', cents: 11000, saunas: 8, sauna: 20, gym: 'all', gear: 1, cap: 'capEve' },
  sauna: { n: 'Sauna Foundation', cents: 8500, saunas: 4, sauna: null, gym: 'none', cap: 'capSauna' }, saunag: { n: 'Sauna Growth', cents: 9900, saunas: 8, sauna: null, gym: 'none', cap: 'capSauna' }, saunap: { n: 'Sauna Peak', cents: 13900, saunas: 12, sauna: null, gym: 'none', cap: 'capSauna', own: 'capSaunaPeak' },
  foundation: { n: 'Foundation', cents: 7000, saunas: 0, sauna: null, gym: 'all', old: 1 }, growth: { n: 'Growth', cents: 10000, saunas: 2, sauna: null, gym: 'all', old: 1 }, peak: { n: 'Peak', cents: 12000, saunas: 8, sauna: 20, gear: 1, gym: 'all', old: 1 } };
/* ---- everything that can be bought online. The price is always worked out here, never taken from the phone ---- */
/* a public pack always costs more a visit than the Sauna plans (at most $21.25), so joining is the better deal. And a Sauna plan always costs less than the same saunas with the gym */
export const PACKS = { payg: { 1: 3500, 5: 15000, 10: 28000, 20: 52000 }, member: { 1: 2500, 5: 11500, 10: 22000, 20: 42000 }, peak: { 1: 2000, 5: 9500, 10: 18000, 20: 34000 } }, VISITS = { 1: 2000, 5: 8000 }, SETCENTS = 3999;
const TREES = ['Oak', 'Poplar', 'Cedar', 'Ash', 'Spruce', 'Birch', 'Willow', 'Maple'], PIECES = [['Crown', 999], ['Armour', 999], ['Gauntlets', 299], ['Greaves', 299], ['Shield', 599], ['Amulet', 399], ['Ring', 399], ['Cloak', 599], ['Blade', 599], ['Relic', 399]];
/* tier: '' for pay as you go. what: what the books call it. Null when there is no such thing */
export function shopItem(code, tier) {
  const x = /^(plan|tokens|visits|gear|set)-([a-z]{1,12}|\d{1,2})$/.exec(String(code)), k = x && x[1], v = x && x[2], n = +v; if (!x) return null;
  if (k === 'plan') return isTier(v) ? { what: 'month', cat: 'member', tier: v, cents: TIERS[v].cents, name: TIERS[v].n + ' membership, one month', more: (TIERS[v].gym === 'none' ? 'Private sauna, any time' : TIERS[v].gym === 'day' ? 'Gym before 3 PM and on weekends' : 'Gym any time') + (TIERS[v].saunas ? ', ' + TIERS[v].saunas + ' saunas' : '') + (TIERS[v].gear ? ', all 10 pieces of gear for your Guardian' : '') } : null;
  if (k === 'tokens') { const p = PACKS[['peak', 'evep'].includes(tier) ? 'peak' : tier ? 'member' : 'payg'][v]; return p ? { what: 'tokens', cat: 'sauna', n, cents: p, name: n + (n > 1 ? ' sauna tokens' : ' sauna token'), more: (['peak', 'evep'].includes(tier) ? 'Peak price' : tier ? 'Member price' : 'One token is one sauna visit') } : null; }
  if (k === 'visits') return Object.hasOwn(VISITS, v) ? { what: 'passes', cat: 'gym', n, cents: VISITS[v], name: n + (n > 1 ? ' gym visits' : ' gym visit'), more: 'Book each visit in the app' } : null;
  if (k === 'set') return /^\d$/.test(v) && TREES[n] ? { what: 'set', cat: 'merch', n, cents: SETCENTS, name: 'Full ' + TREES[n] + ' set', more: 'All 10 pieces of gear, yours to keep' } : null;
  const q = /^\d+$/.test(v) && TREES[Math.floor(n / 10)] && PIECES[n % 10]; return q ? { what: 'gear', cat: 'merch', n, cents: q[1], name: TREES[Math.floor(n / 10)] + ' ' + q[0], more: 'Guardian gear, yours to keep' } : null;
}
/* tax goes on top, and only once the gym is registered for it (Money, Tax and documents) */
export function addTax(cents, cat, d, b) { return { gst: b.gst && d >= b.gst ? Math.round(cents * 0.05) : 0, pst: b.pst && d >= b.pst && b.pstcats.includes(cat) ? Math.round(cents * 0.07) : 0 }; }
const isTier = (k) => typeof k === 'string' && Object.hasOwn(TIERS, k);
export function dues(m, upto, today) { if (m.plan !== 'month' || m.role !== 'member' || m.status !== 'ok') return null; const due = upto || local(m.since || m.made).d, last = plus(due, GRACE); return today < due ? null : { due, last, stop: today > last }; }
const LATEPAY = 'Your monthly payment is late, so booking and doors are off. They come back as soon as it is paid. Please talk to the Root Strength team.';

/* ---- staff: an Owner can do everything. An Admin can only do what an Owner ticked ---- */
export const PERMS = ['people', 'approve', 'bookings', 'hours', 'doors', 'fobs', 'access', 'points', 'pay', 'refund', 'taxes', 'service'];
/* ---- the books: every amount is in cents, and what was received or paid includes the tax ---- */
export const IN = ['member', 'gym', 'sauna', 'merch', 'other', 'deposit', 'depositback'], OUT = ['insurance', 'ads', 'supplies', 'purchases', 'repairs', 'fees', 'licence', 'pro', 'phone', 'software', 'equipment', 'otherout', 'hydro', 'water', 'heat', 'homeins', 'mortgage', 'proptax', 'homefix', 'internet'];
const BOOKS = { gst: '', pst: '', gstno: '', pstno: '', pstcats: ['merch'], gym: 0, house: 0 };
export const addMonth = (d, day) => { let y = +d.slice(0, 4), m = +d.slice(5, 7); if (++m > 12) { m = 1; y++; } const last = new Date(Date.UTC(y, m, 0)).getUTCDate(); return y + '-' + String(m).padStart(2, '0') + '-' + String(Math.min(day, last)).padStart(2, '0'); };
export function split(cents, cat, d, b) { // the GST and PST hidden inside an amount somebody paid. Nothing until the day the gym is registered
  if (['deposit', 'depositback'].includes(cat)) return { gst: 0, pst: 0 }; const g = b.gst && d >= b.gst ? 5 : 0, p = b.pst && d >= b.pst && b.pstcats.includes(cat) ? 7 : 0, all = 100 + g + p; return { gst: Math.round(cents * g / all), pst: Math.round(cents * p / all) };
}

/* ---- Service: the helper behind the team pages. It is Claude, given the brief in brief.js and read-only lookups. It can never change anything:
   offer_fix only sends back a button, worded here from the real records, and the tap goes through the same checked doors and pages as everything else. ---- */
const ASK = 'https://api.anthropic.com/v1/messages', MODEL = 'claude-sonnet-5-6', DAYCAP = 3; // US dollars a day, then it stops until tomorrow
const clock = (t) => new Date(t - BEHIND).toLocaleString('en-US', { timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }), WHY = { time: 'open now', early: 'open now, the spot before is free', soon: 'too early', over: 'over', out: "they tapped I'm out", full: 'waiting for the sauna to be empty', gone: 'cancelled', hold: 'account paused or not approved', dues: 'monthly payment is more than 3 days late, so doors are off until it is paid' };
const obj = (p, need) => ({ type: 'object', properties: p, required: need || [], additionalProperties: false }), str = (d, e) => Object.assign({ type: 'string', description: d }, e ? { enum: e } : {});
const TOOLS = [
  { name: 'find_member', description: 'Look up people by first name, last name or part of one. Gives status, plan, fob link, what they owe, and their recent and coming bookings with what the door says right now.', input_schema: obj({ name: str('A name, spelled as well as you can') }, ['name']) },
  { name: 'bookings_on', description: 'Everybody booked on one day, gym and sauna.', input_schema: obj({ day: str('YYYY-MM-DD') }, ['day']) },
  { name: 'recent_activity', description: 'The newest door entries, door openings by hand and how they went, and, for Owners, what the team changed.', input_schema: obj({}) },
  { name: 'offer_fix', description: 'Show a button under your answer. It does nothing until the person taps it and confirms. open_door needs door. cancel_booking and sauna_is_empty need booking_id. Everything else needs member_id. add_tokens and add_visits need count.', input_schema: obj({ fix: str('What the button does', ['open_door', 'give_access_back', 'pause_access', 'link_fob', 'turn_fob_off', 'cancel_booking', 'sauna_is_empty', 'add_tokens', 'add_visits', 'new_password_code']), door: str('Which door', ['front', 'sauna']), member_id: str('From a lookup'), booking_id: str('From a lookup'), count: { type: 'integer', description: '1 to 5' } }, ['fix']) }
];
async function service(x) {
  const { env, me, boss, can, one, all, c, now, today, around, getConf, owes, chat } = x, acts = [], g = await getConf('gym'), pool = await around(), live = !!g && now - g.seen < LIVE, checked = g ? g.checked || 0 : null, deny = { error: "This person's account isn't allowed to see that. An Owner can turn it on under Team." };
  const late = new Map((await all("SELECT member.*, upto FROM member LEFT JOIN paid ON paid.m = member.id WHERE plan = 'month' AND role = 'member' AND status = 'ok'")).map((m) => [m.id, dues(m, m.upto, today)]).filter((q) => q[1]));
  const row = (b, m) => { const a = late.has(b.m) && late.get(b.m).stop ? { ok: false, why: 'dues' } : m.status === 'ok' ? access(b, pool, c, now, checked) : { ok: false, why: 'hold' }; return { booking_id: b.id, room: b.room, starts: clock(b.s), ends: clock(b.z), door: b.s - now > DAY ? 'later' : WHY[a.why] || a.why, came_in: !!b.came }; };
  const do_ = {
    find_member: async (i) => {
      if (!can('people') && !can('approve') && !can('fobs') && !can('pay')) return deny; const w = text(i.name, 60).toLowerCase().split(' ').filter(Boolean); if (!w.length) return { error: 'No name given.' };
      const ms = await all("SELECT * FROM member WHERE status != 'gone'"), rate = (m) => { const f = m.first.toLowerCase(), l = m.last.toLowerCase(); return w.reduce((n, q) => n + (f === q || l === q ? 3 : f.startsWith(q) || l.startsWith(q) ? 2 : q.length > 2 && (f.startsWith(q.slice(0, 3)) || l.startsWith(q.slice(0, 3))) ? 1 : 0), 0); };
      const hit = ms.map((m) => [rate(m), m]).filter((q) => q[0]).sort((a, b) => b[0] - a[0]), top = hit.filter((q) => q[0] === hit[0][0]).slice(0, 5); if (!top.length) return { found: 0, note: 'Nobody by that name has an account. Check the spelling, or they never joined.' };
      return { found: top.length, exact: top[0][0] >= 3, people: await Promise.all(top.map(async ([, m]) => {
        const card = await one('SELECT no FROM card WHERE m = ?', m.id), o = { member_id: m.id, name: m.first + ' ' + m.last, status: m.status === 'ok' ? 'approved' : m.status === 'hold' ? 'paused' : 'waiting for approval', role: m.role, plan: m.plan === 'month' ? 'monthly, ' + TIERS[((await one('SELECT k FROM tier WHERE m = ?', m.id)) || { k: 'foundation' }).k].n : 'pay as you go', sauna_tokens: m.tokens, gym_visits_left: m.passes, fob_linked: !!card }, w8 = late.get(m.id); if (w8) o.monthly_payment = w8.stop ? 'more than 3 days late: booking and doors are off until a payment is recorded' : 'due ' + w8.due + ', doors stop after ' + w8.last;
        if (can('bookings')) o.bookings = (await all('SELECT * FROM booking WHERE m = ? AND gone = 0 AND z > ? ORDER BY s LIMIT 8', m.id, now - DAY)).map((b) => row(b, m)); else o.bookings = 'not allowed to see';
        if (can('bookings')) o.cancelled_lately = (await all('SELECT * FROM booking WHERE m = ? AND gone > ? ORDER BY gone DESC LIMIT 3', m.id, now - 2 * DAY)).map((b) => ({ room: b.room, was: clock(b.s), cancelled: clock(b.gone) }));
        if (can('pay')) { const u = await one('SELECT upto FROM paid WHERE m = ?', m.id); o.paid_until = u ? u.upto : null; o.owes = (await owes(m.id)).map((q) => ({ room: q.room, day: q.d, dollars: q.due })); }
        if (can('doors')) { const e = await one('SELECT t, door FROM entry WHERE m = ? ORDER BY t DESC LIMIT 1', m.id), p = m.status === 'ok' && !(w8 && w8.stop) ? pass(pool.filter((b) => b.m === m.id), pool, c, now, checked) : null; o.last_came_in = e ? clock(e.t) + ', ' + e.door : 'never'; o.doors_open_for_them_now = p && p.on ? p.doors : []; } return o;
      })) };
    },
    bookings_on: async (i) => { if (!can('bookings')) return deny; if (!okDay(String(i.day))) return { error: 'Use a day like ' + today }; return { day: i.day, bookings: (await all('SELECT booking.*, member.first, member.last, member.status FROM booking JOIN member ON member.id = booking.m WHERE d = ? AND gone = 0 ORDER BY s LIMIT 60', i.day)).map((b) => Object.assign({ name: b.first + ' ' + b.last }, row(b, b))) }; },
    recent_activity: async () => { const o = {}; if (can('doors')) { o.came_in = (await all('SELECT entry.t, door, how, first, last FROM entry LEFT JOIN member ON member.id = entry.m ORDER BY entry.t DESC LIMIT 15')).map((e) => ({ when: clock(e.t), door: e.door, who: e.first ? e.first + ' ' + e.last : 'unknown fob' })); o.opened_from_a_phone = (await all("SELECT job.t, door, kind, st, msg, first, last FROM job LEFT JOIN member ON member.id = job.m WHERE kind IN ('open', 'force') ORDER BY job.t DESC LIMIT 10")).map((j) => ({ when: clock(j.t), door: j.door, who: j.first ? j.first + ' ' + j.last : '', by_team: j.kind === 'force', result: j.st === 'done' ? 'opened' : j.st === 'fail' ? 'failed' : 'no answer from the gym computer', note: text(j.msg, 80) })); } if (boss) o.team_did = (await all("SELECT log.t, log.what, a.first AS who, b.first || ' ' || b.last AS about FROM log LEFT JOIN member a ON a.id = log.who LEFT JOIN member b ON b.id = log.about ORDER BY log.t DESC LIMIT 20")).map((l) => ({ when: clock(l.t), who: l.who, what: l.what, about: l.about || undefined })); return Object.keys(o).length ? o : deny; },
    offer_fix: async (i) => {
      const push = (label, ask, path, body) => { if (acts.length >= 3) return { error: 'There are already 3 buttons.' }; if (!acts.some((a) => a.label === label)) acts.push({ label, ask, path, body }); return { shown: label, note: 'Not done yet. It happens only if they tap it.' }; };
      if (i.fix === 'open_door') { const door = i.door === 'sauna' ? 'sauna' : 'front', n = door === 'sauna' ? 'treatment room' : 'front door'; if (!can('doors')) return deny; if (!live) return { error: "The gym computer is offline, so a phone can't open doors. They need a key." }; if (!g.doors.includes(door)) return { error: 'That door is not connected.' }; return push('Open the ' + n, 'Open the ' + n + ' now? It unlocks right away, wherever you are.', '/a/open', { door }); }
      if (['cancel_booking', 'sauna_is_empty'].includes(i.fix)) {
        const b = await one('SELECT booking.*, first, last FROM booking JOIN member ON member.id = booking.m WHERE booking.id = ? AND gone = 0', String(i.booking_id || '')); if (!b) return { error: 'No such booking. Look it up again.' }; const n = b.first + ' ' + b.last;
        if (i.fix === 'cancel_booking') return !can('bookings') ? deny : b.z <= now ? { error: 'That booking is already over.' } : push('Cancel ' + n + "'s " + b.room + ', ' + clock(b.s), 'Cancel ' + n + "'s " + b.room + ' booking on ' + clock(b.s) + '?', '/a/cancel', { id: b.id });
        return !can('doors') ? deny : b.room !== 'sauna' || b.out ? { error: 'That is not a sauna visit waiting to be cleared.' } : push('The sauna is empty', 'Did you check the sauna, and is it empty? This ends ' + n + "'s visit, and the next person can go in.", '/a/clear', { id: b.id });
      }
      const m = await one("SELECT * FROM member WHERE id = ? AND status != 'gone'", String(i.member_id || '')); if (!m) return { error: 'No such person. Look them up again.' }; const n = m.first + ' ' + m.last; if (!boss && m.role !== 'member') return { error: 'Only an Owner can change someone on the team.' };
      if (i.fix === 'give_access_back') return !can('access') ? deny : m.status !== 'hold' ? { error: 'They are not paused.' } : push('Give ' + n + ' access again', 'Let ' + n + ' book and come in again?', '/a/member', { id: m.id, status: 'ok' });
      if (i.fix === 'pause_access') return !can('access') ? deny : m.role === 'owner' || m.status !== 'ok' ? { error: "That account can't be paused." } : push('Pause ' + n, 'Pause ' + n + "? They can't book or open a door until you give it back.", '/a/member', { id: m.id, status: 'hold' });
      if (i.fix === 'link_fob') return !can('fobs') ? deny : m.status !== 'ok' ? { error: 'They are not approved, or they are paused.' } : !live ? { error: 'The gym computer is offline.' } : push('Link a fob for ' + n, 'Are you at the reader with a new fob for ' + n + '? You have 4 minutes.', '/a/scan', { id: m.id });
      if (i.fix === 'turn_fob_off') return !can('fobs') ? deny : !await one('SELECT m FROM card WHERE m = ?', m.id) ? { error: 'They have no fob linked.' } : push('Turn off ' + n + "'s fob", 'Turn off ' + n + "'s fob or card? It stops working in a few seconds.", '/a/unfob', { id: m.id });
      if (i.fix === 'new_password_code') return !boss ? deny : push('Make ' + n + ' a new-password code', 'Make a code so ' + n + ' can pick a new password? Give it only to them.', '/a/code', { id: m.id });
      const k = i.fix === 'add_tokens' ? 'tokens' : i.fix === 'add_visits' ? 'passes' : ''; if (!k) return { error: 'No such fix.' }; if (!can('points')) return deny; const q = i.count; if (!Number.isInteger(q) || q < 1 || q > 5) return { error: 'Give a count from 1 to 5.' }; const w = k === 'tokens' ? 'sauna token' : 'gym visit';
      return push('Give ' + n + ' ' + q + ' ' + w + (q > 1 ? 's' : ''), 'Give ' + n + ' ' + q + ' free ' + w + (q > 1 ? 's' : '') + '?', '/a/member', { id: m.id, [k]: q });
    }
  };
  const near = can('bookings') || can('doors') ? await all('SELECT booking.*, member.first, member.last, member.status FROM booking JOIN member ON member.id = booking.m WHERE gone = 0 AND s < ? AND (z > ? OR (room = \'sauna\' AND came IS NOT NULL AND out IS NULL AND z > ?)) ORDER BY s LIMIT 12', now + 120 * MIN, now, now - DAY) : [];
  const fact = { now: clock(now), today, asking: me.first + ', ' + (boss ? 'Owner' : 'Admin who may: ' + PERMS.filter(can).join(', ')), gym_computer: !g ? 'never connected' : live ? 'connected' : 'offline, last heard ' + clock(g.seen), doors_connected: live ? g.doors : [], unifi_problem: g && g.err ? text(g.err, 80) : 'none', location_check: !!(await getConf('place')), booked_now_or_soon: near.map((b) => Object.assign({ name: b.first + ' ' + b.last }, row(b, b))), hours_lengths_prices: c, note: 'In hours_lengths_prices: open, close and split are minutes after midnight. len is the length before split, len2 after. early is how many minutes before the start the door opens. cancel is how many minutes before the start a member can still cancel. price is for everyone, member is for monthly members. Dollars.' };
  const messages = chat.map((m) => ({ role: m.me ? 'user' : 'assistant', content: m.t })), system = [{ type: 'text', text: BRIEF, cache_control: { type: 'ephemeral' } }, { type: 'text', text: 'Right now, straight from the server:\n' + JSON.stringify(fact) }];
  let usd = 0, said = '', bad = '';
  for (let turn = 0; turn < 7; turn++) {
    let r, j; try { r = await fetch(ASK, { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': env.CLAUDE_KEY.trim(), 'anthropic-version': '2023-06-01' }, body: JSON.stringify(Object.assign({ model: MODEL, max_tokens: 4000, system, tools: TOOLS, messages, output_config: { effort: 'low' } }, turn === 6 ? { tool_choice: { type: 'none' } } : {})), signal: AbortSignal.timeout(60000) }); j = await r.json(); } catch (e) { bad = "Claude didn't answer. Try again in a minute."; break; }
    if (!r.ok) { const e = String(j.error && j.error.message || ''); bad = r.status === 401 || r.status === 403 ? "The Service key isn't right. An Owner needs to put a new one in Cloudflare." : /credit|billing|spend|usage limit/i.test(e) ? 'The Service account is out of credit. Add some at platform.claude.com.' : r.status === 429 || r.status >= 500 ? 'Claude is busy. Try again in a minute.' : 'Service had a problem (' + r.status + '). Tell Claude in your main chat.'; console.log('service', r.status, e.slice(0, 200)); break; }
    const u = j.usage || {}; usd += ((u.input_tokens || 0) * 2 + (u.cache_creation_input_tokens || 0) * 2.5 + (u.cache_read_input_tokens || 0) * 0.2 + (u.output_tokens || 0) * 10) / 1e6;
    said = (j.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim(); if (j.stop_reason !== 'tool_use') { if (j.stop_reason === 'refusal') said = "I can't help with that one."; break; }
    messages.push({ role: 'assistant', content: j.content }); const res = [];
    for (const b of j.content) if (b.type === 'tool_use') { let o; try { o = Object.hasOwn(do_, b.name) ? await do_[b.name](b.input || {}) : { error: 'No such tool.' }; } catch (e) { o = { error: 'That lookup failed.' }; } res.push({ type: 'tool_result', tool_use_id: b.id, content: JSON.stringify(o) }); }
    messages.push({ role: 'user', content: res });
  }
  return { usd, error: bad || (said ? '' : 'No answer came back. Ask again in different words.'), text: said, acts: bad ? [] : acts };
}

let cronKey = null; // made fresh inside scheduled(), known to nobody outside this program
export default {
  /* once an hour: monthly renewals */
  async scheduled(ev, env) { cronKey = cronKey || rnd(32); const r = await this.fetch(new Request('https://members.internal/cron', { method: 'POST', headers: { 'X-Cron': cronKey } }), env); if (!r.ok) console.error('cron', r.status); },
  async fetch(req, env) {
    const from = req.headers.get('Origin') || '', H = { 'Access-Control-Allow-Origin': HOME.includes(from) ? from : HOME[0], 'Vary': 'Origin', 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
    const say = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: H }), no = (error, s) => say({ error }, s || 400);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: Object.assign(H, { 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Max-Age': '86400' }) });
    const url = new URL(req.url), path = url.pathname, now = Date.now(); if (path === '/') return say({ hello: 'Root Strength members', database: !!env.DB, ownerCode: String(env.OWNER_CODE || '').length >= 10 });
    /* which logo is on, for the app and for the website. Anyone may read it: it holds nothing else */
    if (path === '/brand' && req.method === 'GET') { let b = null; try { const r = await env.DB.prepare("SELECT j FROM conf WHERE k = 'brand'").first(); b = r && JSON.parse(r.j); } catch (e) { /* no table yet: the normal logo */ } H['Access-Control-Allow-Origin'] = '*'; return say(Object.assign({ app: 'normal', site: 'normal' }, b)); }
    if (!env.DB) return no('no database', 500); const PLACES = path === '/places' && req.method === 'GET'; if (from && !HOME.includes(from) && !PLACES) return no('not allowed', 403);
    const db = env.DB, one = (q, ...a) => db.prepare(q).bind(...a).first(), all = async (q, ...a) => (await db.prepare(q).bind(...a).all()).results, run = (q, ...a) => db.prepare(q).bind(...a).run();
    try {
      await setup(db); let body = {};
      const stripeCall = req.method === 'POST' && path === '/stripe'; let stripeRaw = ''; if (stripeCall) { stripeRaw = await req.text(); if (stripeRaw.length > 300000) return no('too long', 413); }
      if (req.method === 'POST' && !stripeCall) { const t = await req.text(); if (t.length > (path === '/a/receipt' ? 900000 : path === '/a/service' ? 40000 : 8000)) return no('That is too long.', 413); try { body = JSON.parse(t || '{}') || {}; } catch (e) { return no('not understood'); } }
      const POST = (p) => req.method === 'POST' && path === p, GET = (p) => req.method === 'GET' && path === p;
      const ip = req.headers.get('CF-Connecting-IP') || '', limit = async (k, max, ms) => { const h = await hash(k + '|' + ip); const r = await one('INSERT INTO lim VALUES (?1, ?2, 1) ON CONFLICT(k) DO UPDATE SET n = CASE WHEN z < ?3 THEN 1 ELSE n + 1 END, z = CASE WHEN z < ?3 THEN ?2 ELSE z END RETURNING n', h, now + ms, now); return r.n > max; };
      const lock = async (email) => { const k = await hash('acct|' + email); const r = await one('INSERT INTO lim VALUES (?1, ?2, 1) ON CONFLICT(k) DO UPDATE SET n = CASE WHEN z < ?3 THEN 1 ELSE n + 1 END, z = CASE WHEN z < ?3 THEN ?2 ELSE z END RETURNING n', k, now + 15 * MIN, now); return { k, bad: r.n > 10 }; };
      const c = Object.assign({}, START, tidyCfg(JSON.parse((await one("SELECT j FROM conf WHERE k = 'cfg'") || { j: 'null' }).j)) || {}), today = local(now).d;
      const log = (who, about, what) => run('INSERT INTO log VALUES (?, ?, ?, ?)', now, who, about, what), scramble = async (key) => { const salt = rnd(16); return { salt, pw: await hash(salt + key) }; };
      const enter = async (id) => { const t = rnd(32); await run('INSERT INTO sess VALUES (?, ?, ?)', await hash('s' + t), id, now); return t; };
      const goodKey = (k) => typeof k === 'string' && /^[0-9a-f]{64}$/.test(k), mail = text(body.email, 120).toLowerCase();

      const getConf = async (k) => { const r = await one('SELECT j FROM conf WHERE k = ?', k); return r ? JSON.parse(r.j) : null; }, setConf = (k, v) => run('INSERT INTO conf VALUES (?1, ?2) ON CONFLICT(k) DO UPDATE SET j = excluded.j', k, JSON.stringify(v));
      const tierOf = async (m) => { if (m.plan !== 'month') return ''; const r = await one('SELECT k FROM tier WHERE m = ?', m.id); return r && isTier(r.k) ? r.k : 'foundation'; }, saunaPrice = (m, k, r) => m.plan !== 'month' ? r.price : k && TIERS[k].sauna != null ? Math.min(TIERS[k].sauna, r.member) : r.member;
      /* one more month: moves the paid-until day on, adds the saunas that come with the plan, and the Peak gear. q: database steps to add to. undo: how to take it back */
      const monthPaid = async (m, d, q, undo, tier) => {
        const p = await one('SELECT * FROM paid WHERE m = ?', m.id), near = p && p.upto >= plus(today, -40), to = addMonth(near ? p.upto : d, near ? p.day : +d.slice(8)), k = tier || await tierOf(m), T = k && TIERS[k]; undo.upto = p ? p.upto : null;
        q.push(db.prepare('INSERT INTO paid VALUES (?1, ?2, ?3) ON CONFLICT(m) DO UPDATE SET upto = excluded.upto, day = excluded.day').bind(m.id, to, near ? p.day : +d.slice(8)));
        if (T && T.saunas) { undo.saunas = T.saunas; q.push(db.prepare('UPDATE member SET tokens = tokens + ? WHERE id = ?').bind(T.saunas, m.id)); if (T.dayTok) q.push(db.prepare('INSERT INTO free (m, n) VALUES (?, 0) ON CONFLICT(m) DO NOTHING').bind(m.id), db.prepare('UPDATE free SET n = MIN(n, (SELECT tokens FROM member WHERE id = ?1) - ?2) + ?2 WHERE m = ?1').bind(m.id, T.saunas)); } if (T && T.gear) q.push(db.prepare('UPDATE tier SET gear = 1 WHERE m = ?').bind(m.id));
      };
      const gymIn = (m, k) => m.plan === 'month' && TIERS[k] && TIERS[k].gym !== 'none', freeOf = async (m) => Math.min(m.tokens, ((await one('SELECT n FROM free WHERE m = ?', m.id)) || { n: 0 }).n);
      /* places left in a plan with a limit, or null when it has none. Waiting for approval holds a place too. Practice customers don't count */
      const placesLeft = async (k, ownOnly) => {
        const T = TIERS[k] || {}, lim = [ownOnly ? null : T.cap, T.own].filter((g) => g && c.rule[g]); if (!lim.length) return null; const t = await testers(), l = (await all("SELECT member.id, tier.k FROM member JOIN tier ON tier.m = member.id WHERE plan = 'month' AND role = 'member' AND status != 'gone'")).filter((x) => TIERS[x.k] && !t.includes(x.id));
        return Math.max(0, Math.min(...lim.map((g) => c.rule[g] - l.filter((x) => TIERS[x.k].cap === g || TIERS[x.k].own === g).length)));
      };
      /* the counter at the top of the website. Anyone may read it: two numbers for each plan and nothing about who */
      if (PLACES) { H['Access-Control-Allow-Origin'] = '*'; return say({ eve: { cap: c.rule.capEve, left: await placesLeft('evef') }, sauna: { cap: c.rule.capSauna, left: await placesLeft('sauna') } }); }
      const setTier = (id, k) => run('INSERT INTO tier (m, k) VALUES (?1, ?2) ON CONFLICT(m) DO UPDATE SET k = excluded.k', id, k);
      const taxes = async () => Object.assign({}, BOOKS, await getConf('books'));
      /* why somebody can't buy this right now, or '' */
      const cantBuy = async (m, x) => {
        if (m.status === 'new') return 'Come and meet us first. Once you\'re approved, you can buy it here.'; if (m.status !== 'ok') return 'Your access is paused. Please talk to the Root Strength team.';
        if (x.what === 'month') { const k = await tierOf(m), T = TIERS[x.tier]; if (T.old && k !== x.tier && !await getConf('oldplans')) return 'That plan isn\'t sold any more. Pick one of the new ones.'; if (T.cap && k !== x.tier && !await isTester(m.id) && await placesLeft(x.tier, !!k && TIERS[k].cap === T.cap) === 0) return 'This plan is full right now. Join the waiting list and we\'ll tell you when a place opens.'; }
        if (x.what === 'passes' && gymIn(m, await tierOf(m))) return 'The gym is already included in your membership.';
        if ((x.what === 'gear' || x.what === 'set') && await one('SELECT id FROM gift WHERE m = ? AND kind = ? AND n = ?', m.id, x.what, x.n)) return 'You already own that.'; return '';
      };
      /* paying. Without Stripe's key the last step is our own test page, for owners. stripe.js does the talking to Stripe.
         paidFor hands over what was bought, once, and only after Stripe itself said the money arrived (or an owner pretends, on a test order) */
      const APPHOME = 'https://app.rootstrength.ca', hook = { get: () => getConf('stripehook'), set: (v) => setConf('stripehook', v) };
      const testers = async () => (await getConf('testers')) || [], isTester = async (id) => (await testers()).includes(id); // practice customers an Owner picked: they may use Stripe's pretend cards
      const payAt = async (o, m, auto) => {
        const k = pay.mode(env); if (k === 'none' || k === 'test' && m.role !== 'owner' && !await isTester(m.id)) return '/pay?order=' + o.id; if (k === 'bad') throw new Error('The Stripe key in Cloudflare isn\'t right. It should start with sk_test_ or sk_live_.');
        await pay.listen(env, APPHOME, hook); const a = auto && await one('SELECT * FROM auto WHERE m = ?', m.id), s = await pay.startPay(env, o, m.email, APPHOME, auto ? { cus: a && a.cus && a.test === (k === 'test' ? 1 : 0) ? a.cus : '' } : null); await run('UPDATE orders SET ref = ? WHERE id = ?', s.ref, o.id); return s.url;
      };
      /* asks Stripe how an order stands. Used when the person comes back, so it works even if Stripe's call is late */
      const settle = async (o, s) => { const v = pay.verdict(s, o); if (v === 'paid') await paidFor(o.id, String(s.payment_intent || s.id)); else if (v === 'wait') await run("UPDATE orders SET st = 'wait' WHERE id = ? AND st = 'open'", o.id); else if (v === 'off') await run("UPDATE orders SET st = 'off' WHERE id = ? AND st = 'open'", o.id); else if (v === 'wrong') console.error('payment does not match order', o.id); return v; };
      const paidFor = async (id, ref) => {
        const wasref = ((await one('SELECT ref FROM orders WHERE id = ?', id)) || {}).ref;
        const o = await one("UPDATE orders SET st = 'paid', paid = ?, ref = ? WHERE id = ? AND st IN ('open', 'wait') RETURNING *", now, ref || '', id); if (!o) return false; o.wasref = wasref;
        try {
          const m = await one("SELECT * FROM member WHERE id = ? AND status != 'gone'", o.m), x = shopItem(o.item, m && await tierOf(m)), q = [], undo = {}; if (!m || !x) throw new Error('gone');
          if (x.what === 'month' && m.role === 'member') { if (m.plan !== 'month') q.push(db.prepare("UPDATE member SET plan = 'month' WHERE id = ?").bind(m.id)); q.push(db.prepare('INSERT INTO tier (m, k) VALUES (?1, ?2) ON CONFLICT(m) DO UPDATE SET k = excluded.k').bind(m.id, x.tier)); await monthPaid(m, today, q, undo, x.tier); if (TIERS[x.tier].cap) q.push(db.prepare('DELETE FROM wait WHERE m = ? AND k = ?').bind(m.id, TIERS[x.tier].cap)); }
          if (x.what === 'tokens' || x.what === 'passes') { undo[x.what] = x.n; q.push(db.prepare('UPDATE member SET ' + x.what + ' = ' + x.what + ' + ? WHERE id = ?').bind(x.n, m.id)); }
          if (x.what === 'gear' || x.what === 'set') { undo.gift = 'g' + rnd(8); q.push(db.prepare('INSERT INTO gift (id, m, kind, n, why, t, done) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(undo.gift, m.id, x.what, x.n, o.name, now, now)); }
          /* a test never touches the books */
          if (!o.test) q.push(db.prepare('INSERT INTO money (id, d, kind, cat, m, cents, gst, pst, biz, how, note, who, t, undo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind('x' + o.id.slice(1), today, 'in', o.cat, m.id, o.sub + o.gst + o.pst, o.gst, o.pst, 100, 'card', 'Online: ' + o.name, m.id, now, JSON.stringify(undo)));
          q.push(db.prepare('UPDATE orders SET undo = ? WHERE id = ?').bind(JSON.stringify(undo), o.id)); await db.batch(q); await log(m.id, m.id, (o.test ? 'Test purchase: ' : 'Bought online: ') + o.name); if (x.what === 'month') await keepCard(m.id).catch((e) => console.error('keep card', e && e.message)); return true;
        } catch (e) { await run("UPDATE orders SET st = 'open', paid = NULL, ref = ? WHERE id = ?", o.wasref || '', o.id); throw e; }
      };
      /* ---- monthly renewals ----
         The card is charged on the day the paid month ends, from 8 in the morning. If it is turned down we try once a day, 3 more days: the same days the doors stay on for.
         The price is the one they signed up at, so a price change never surprises anybody. */
      const TRIES = 4, modeNow = () => pay.mode(env), auto = (id) => one('SELECT * FROM auto WHERE m = ?', id);
      const keepCard = async (id) => { const a = await auto(id); if (!a || !a.want) return; const o = await one('SELECT * FROM orders WHERE id = ?', a.want); if (!o || o.st !== 'paid' || !/^pi_/.test(o.ref || '')) return; const x = shopItem(o.item, ''), k = await pay.cardOf(env, o.ref); await run("UPDATE auto SET want = NULL, cus = ?, pm = ?, card = ?, tier = ?, cents = ?, live = 1, ends = 0, tries = 0, tried = NULL, why = '', once = NULL, o = NULL, test = ?, t = ? WHERE m = ?", k.cus, k.pm, k.card, x.tier, o.sub, o.test, now, id); await log(id, id, 'Monthly renewal is on (' + k.card + ')'); };
      const stopAuto = (id) => run('UPDATE auto SET live = 0, want = NULL, once = NULL WHERE m = ?', id);
      /* one try at the next month. force: an Owner or a new card, not the clock. Answers { ok } or { err } */
      const renew = async (id, force) => {
        const a = await one('UPDATE auto SET busy = ?1 WHERE m = ?2 AND live = 1 AND busy < ?3 RETURNING *', now, id, now - 5 * MIN); if (!a) return { err: 'Nothing to renew right now.' };
        try {
          const m = await one("SELECT * FROM member WHERE id = ? AND status = 'ok' AND role = 'member'", id), u = m && await one('SELECT upto FROM paid WHERE m = ?', id); if (!m) return { err: 'Their access is paused.' }; if (modeNow() !== (a.test ? 'test' : 'live')) return { err: 'Stripe is in another mode.' };
          if (!force && (!u || today < u.upto)) return { err: 'Not due yet.' };
          if (a.ends) { await db.batch([db.prepare("UPDATE member SET plan = 'payg' WHERE id = ?").bind(id), db.prepare('UPDATE auto SET live = 0, ends = 0 WHERE m = ?').bind(id)]); await log(id, id, 'Membership ended, as they asked'); return { ok: 1, ended: 1 }; }
          if (a.tried && u && a.tried < u.upto) { a.tries = 0; await run('UPDATE auto SET tries = 0 WHERE m = ?', id); } // those tries were for an older month
          if (!a.once && !force && (a.tried === today || a.tries >= TRIES)) return { err: 'Already tried.' };
          let o = a.once && await one("SELECT * FROM orders WHERE id = ? AND st = 'open'", a.o), once = a.once; if (o && now - o.t > 20 * 60 * MIN) return { err: 'Stripe never answered. Look at this payment in Stripe first.' }; // Stripe only remembers a try for a day, so never ask an old one again
          if (!o) { const x = shopItem('plan-' + a.tier, a.tier), t = addTax(a.cents, x.cat, today, await taxes()); o = { id: 'o' + rnd(12), name: x.name, sub: a.cents, gst: t.gst, pst: t.pst }; once = 'renew-' + o.id; await db.batch([db.prepare("INSERT INTO orders (id, m, item, name, cat, sub, gst, pst, st, test, t, ref) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'open', ?, ?, 'renewal')").bind(o.id, id, 'plan-' + a.tier, o.name, x.cat, o.sub, o.gst, o.pst, a.test, now), db.prepare('UPDATE auto SET once = ?, o = ?, tried = ?, tries = tries + 1 WHERE m = ?').bind(once, o.id, today, id)]); }
          let r; try { r = await pay.charge(env, o, a, once); } catch (e) {
            if (!e.sure) return { err: 'Stripe didn\'t answer. It will try again by itself.' }; // the same try is asked again next hour, and Stripe knows it is the same one
            await db.batch([db.prepare("UPDATE orders SET st = 'off' WHERE id = ?").bind(o.id), db.prepare('UPDATE auto SET once = NULL, o = NULL, why = ? WHERE m = ?').bind(text(e.declined ? e.message : 'The card could not be charged.', 160), id)]); await log(id, id, 'Renewal did not go through: ' + text(e.message, 100)); return { err: text(e.message, 160) };
          }
          if (r.paid) { await paidFor(o.id, r.id); await run("UPDATE auto SET once = NULL, o = NULL, tries = 0, why = '' WHERE m = ?", id); return { ok: 1 }; }
          await db.batch([db.prepare("UPDATE orders SET st = 'off' WHERE id = ?").bind(o.id), db.prepare("UPDATE auto SET once = NULL, o = NULL, why = 'Your bank wants you to confirm this payment yourself.' WHERE m = ?").bind(id)]); return { err: 'The bank wants them to confirm it.' };
        } finally { await run('UPDATE auto SET busy = 0 WHERE m = ?', id); }
      };
      const autoView = (a, upto) => a && a.live ? { card: a.card, cents: a.cents, tier: a.tier, ends: !!a.ends, next: upto || null, why: a.why || '', tries: a.tries, test: !!a.test } : null;
      if (path === '/cron') {
        if (!cronKey || req.headers.get('X-Cron') !== cronKey) return no('not found', 404); if (!['test', 'live'].includes(modeNow())) return say({ ok: 0 }); let n = 0;
        if (modeNow() === 'test' && await getConf('trypay')) { const said = await pay.rehearse(env, APPHOME, () => ({ id: 'otry' + rnd(8), name: 'Practice check', sub: 12000, gst: 0, pst: 0 })); await run("DELETE FROM conf WHERE k = 'trypay'"); await setConf('triedpay', { t: now, said }); }
        for (const a of await all('SELECT m FROM auto WHERE want IS NOT NULL')) await keepCard(a.m).catch(() => {});
        if (new Date(now - BEHIND).getUTCHours() >= 8) for (const a of await all("SELECT auto.m FROM auto JOIN paid ON paid.m = auto.m WHERE live = 1 AND upto <= ? AND (once IS NOT NULL OR ends = 1 OR tries < ? OR tried < upto) ORDER BY upto LIMIT 60", today, TRIES)) { const r = await renew(a.m, false).catch((e) => { console.error('renew', e && e.message); return {}; }); if (r.ok) n++; }
        return say({ ok: 1, n });
      }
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
          if (ids.length) for (const m of await all("SELECT member.*, token, upto FROM member LEFT JOIN card ON card.m = member.id LEFT JOIN paid ON paid.m = member.id WHERE status = 'ok' AND member.id IN (SELECT value FROM json_each(?))", JSON.stringify(ids))) {
            const w = dues(m, m.upto, today); if (w && w.stop) continue; // a late monthly payment: no pass, so the fob does nothing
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
        if (!owner && body.plan === 'month') { if (!isTier(body.tier) || TIERS[body.tier].old && !await getConf('oldplans')) body.tier = 'dayf'; if (await placesLeft(body.tier) === 0) return no(TIERS[body.tier].n + ' is full right now. Pick another plan, or join as Pay as you go and get on the waiting list.', 409); }
        const id = 'm' + rnd(8), p = await scramble(body.key), r = await one("INSERT INTO member (id, first, last, email, salt, pw, role, status, plan, made, since) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(email) DO NOTHING RETURNING id", id, first, last, mail, p.salt, p.pw, owner ? 'owner' : 'member', owner ? 'ok' : 'new', owner ? 'month' : body.plan, now, owner ? now : null);
        if (!r) return no('That email already has an account. Sign in instead.', 409); if (!owner && body.plan === 'month' && isTier(body.tier)) await setTier(id, body.tier); await log(id, id, owner ? 'Owner account made' : 'Joined'); return say({ token: await enter(id) });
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
      if (stripeCall) {
        const w = await getConf('stripehook'), e = await pay.heard(stripeRaw, req.headers.get('Stripe-Signature'), w && w.secret, now); if (!e) return no('not understood', 400); if (e.type === 'other') return say({ ok: 1 });
        const s = e.data && e.data.object, o = s && await one('SELECT * FROM orders WHERE id = ?', String(s.client_reference_id)); if (!o || !['open', 'wait'].includes(o.st)) return say({ ok: 1 });
        if (e.type === 'checkout.session.async_payment_failed') { if (pay.verdict(s, o)) await run("UPDATE orders SET st = 'off' WHERE id = ? AND st IN ('open', 'wait')", o.id); return say({ ok: 1 }); } await settle(o, s); return say({ ok: 1 });
      }
      const key = (/^Bearer ([0-9a-f]{64})$/.exec(req.headers.get('Authorization') || '') || [])[1]; if (!key) return no('Sign in first.', 401); const sh = await hash('s' + key);
      const me = await one("SELECT member.* FROM sess JOIN member ON member.id = sess.m WHERE sess.h = ? AND sess.t > ? AND member.status != 'gone'", sh, now - 180 * DAY); if (!me) return no('Sign in again.', 401);
      if (POST('/exit')) { await run('DELETE FROM sess WHERE h = ?', sh); return say({ ok: 1 }); }
      const boss = me.role === 'owner', perms = me.role === 'admin' ? JSON.parse((await one('SELECT j FROM perm WHERE m = ?', me.id) || { j: '[]' }).j) : [], can = (k) => boss || perms.includes(k), staff = boss || perms.length > 0;
      const pinHash = (role, salt, pin) => hash('pin|' + role + '|' + salt + '|' + pin + '|' + (env.OWNER_CODE || '')), pinOk = async (pins, role, pin) => !!pins[role] && typeof pin === 'string' && (await pinHash(role, pins[role].salt, pin)) === pins[role].h;
      const who = (m) => ({ id: m.id, first: m.first, last: m.last, email: m.email, plan: m.plan, status: m.status, role: m.role, made: m.made, since: m.since, passes: m.passes, tokens: m.tokens });
      const mustPay = async (m) => { const u = m.plan === 'month' && m.role === 'member' ? await one('SELECT upto FROM paid WHERE m = ?', m.id) : null; return dues(m, u && u.upto, today); };
      const mine = (b) => ({ id: b.id, m: b.m, room: b.room, d: b.d, at: b.at, len: b.len, s: b.s, z: b.z, how: b.how, due: b.due, two: b.two || 0, add: b.adds || null, t: b.t, out: b.out || 0, came: b.came ? 1 : 0 });

      /* ---- the app asks for this every little while: their account, their bookings, and which spots are taken (no names) ---- */
      if (GET('/me')) {
        const tk = await tierOf(me), tg = await one('SELECT gear FROM tier WHERE m = ?', me.id); const w = await mustPay(me), okay = me.status === 'ok' && !(w && w.stop);
        const bs = await all("SELECT booking.*, (SELECT cents / 100 FROM guest WHERE b = booking.id) AS two, (SELECT g FROM addon WHERE b = booking.id) AS adds FROM booking WHERE m = ? AND gone = 0 AND (z > ? OR (room = 'sauna' AND came IS NOT NULL AND out IS NULL AND z > ?)) ORDER BY s LIMIT 100", me.id, now, now - DAY / 2), pool = await around(), g = await getConf('gym'), checked = g ? g.checked || 0 : null, live = !!g && now - g.seen < LIVE, p = okay ? pass(pool.filter((b) => b.m === me.id), pool, c, now, checked) : null, gone = await all('SELECT b FROM leaving'), lastJob = await one("SELECT id, door, st, msg, t FROM job WHERE m = ? AND kind = 'open' ORDER BY t DESC LIMIT 1", me.id);
        const busy = await all('SELECT room, d, at, len FROM booking WHERE gone = 0 AND m != ? AND d >= ? AND d <= ?', me.id, today, plus(today, c.ahead));
        const bk = bookRules(c, me.role, me.plan, tk), ev = {}; if (bk.eveMax) for (const b of await all("SELECT d FROM booking WHERE m = ? AND room = 'gym' AND gone = 0 AND at >= ? AND d >= ? AND date((t - ?) / 1000, 'unixepoch') != d", me.id, c.split, weekOf(today), BEHIND)) { const k = weekOf(b.d); ev[k] = (ev[k] || 0) + 1; }
        const upto = await one('SELECT upto FROM paid WHERE m = ?', me.id); const po = {}; if (bk.popMax) for (const b of await all("SELECT d FROM booking WHERE m = ? AND room = 'gym' AND gone = 0 AND at >= 1020 AND at < 1200 AND d >= ? AND date((t - ?) / 1000, 'unixepoch') != d", me.id, weekOf(today), BEHIND)) if (weekday(b.d)) { const k = weekOf(b.d); po[k] = (po[k] || 0) + 1; }
        return say({ rules: Object.assign(bk, { eves: ev, pops: po, free: tk && TIERS[tk].cap === 'capEve' ? 0 : await freeOf(me), evePrice: tk && TIERS[tk].eve || 0, split: c.split, guest: c.rule.guest, add: c.rule.add, long: c.rule.long, longPrice: c.rule.longPrice }), pin: staff ? !!((await getConf('pins')) || {})[me.role] : undefined, realm: await getConf('realm'), now, today, behind: BEHIND, can: boss ? PERMS : perms, paid: upto ? upto.upto : null, dues: w, todo: await all("SELECT id, kind, n, why FROM gift WHERE m = ? AND done IS NULL AND kind NOT IN ('gear', 'set') ORDER BY t LIMIT 50", me.id), gear: await all("SELECT kind, n FROM gift WHERE m = ? AND kind IN ('gear', 'set') ORDER BY t LIMIT 200", me.id), me: Object.assign(who(me), { tier: me.role === 'owner' ? '' : tk, sauna: saunaPrice(me, tk, c.sauna), gym: gymIn(me, tk) || me.role !== 'member' }), auto: autoView(await auto(me.id), upto && upto.upto), perks: { gear: me.role === 'owner' || !!(tg && tg.gear) }, cfg: c, busy, mine: bs.map((b) => { const a = okay ? access(b, pool, c, now, checked) : { ok: false, why: w && w.stop ? 'dues' : 'hold' }; return Object.assign(mine(b), { door: a.ok, why: gone.some((l) => l.b === b.id) ? 'leaving' : a.why }); }),
          doors: { linked: !!g, live, have: g ? g.doors : [], place: !!(await getConf('place')), front: !!p && p.on, sauna: !!p && p.on && p.doors.includes('sauna'), from: p ? p.from : 0, last: lastJob ? { id: lastJob.id, st: ['new', 'sent'].includes(lastJob.st) && now - lastJob.t > FRESH + 6000 ? 'fail' : lastJob.st } : null } });
      }
      /* what the member's phone keeps (points, level, Guardian). It is only shown to staff, never used to open doors or for money */
      if (POST('/snap')) { const v = (x, n) => Math.max(0, Math.min(n, Math.round(+x) || 0)), g = body.g && typeof body.g === 'object' ? { name: text(body.g.name, 30), sp: text(body.g.sp, 20), form: v(body.g.form, 3), lvl: v(body.g.lvl, 100), auto: body.g.auto === 0 ? 0 : 1 } : null, j = { pts: v(body.pts, 1e7), tier: text(body.tier, 20), lvl: v(body.lvl, 64), work: v(body.work, 1e5), days: v(body.days, 1e5), embers: v(body.embers, 1e8), g }, old = await one('SELECT * FROM snap WHERE m = ?', me.id), dev = text(body.dev, 40); if (!old || old.dev === dev || j.pts >= JSON.parse(old.j).pts) await run('INSERT INTO snap VALUES (?1, ?2, ?3, ?4) ON CONFLICT(m) DO UPDATE SET j = excluded.j, dev = excluded.dev, t = excluded.t', me.id, JSON.stringify(j), dev, now); return say({ ok: 1 }); }
      if (POST('/did')) { for (const id of (Array.isArray(body.ids) ? body.ids : []).slice(0, 50)) await run('UPDATE gift SET done = ? WHERE id = ? AND m = ?', now, String(id), me.id); return say({ ok: 1 }); }
      /* ---- buying online: look at the price, start an order, look at an order ---- */
      if (GET('/shop')) { const k = await tierOf(me); return say({ tier: k, role: me.role, plan: me.plan, pay: boss ? pay.mode(env) : undefined, waiting: (await all('SELECT k FROM wait WHERE m = ?', me.id)).map((x) => x.k), plans: await Promise.all(Object.keys(TIERS).filter((q) => !TIERS[q].old || q === k).map(async (q) => ({ item: 'plan-' + q, name: TIERS[q].n, cents: TIERS[q].cents, saunas: TIERS[q].saunas, gym: TIERS[q].gym, gear: !!TIERS[q].gear, cap: TIERS[q].cap || '', left: q === k ? null : await placesLeft(q, !!k && !!TIERS[k].cap && TIERS[k].cap === TIERS[q].cap) }))), tokens: [1, 5, 10, 20].map((n) => ({ item: 'tokens-' + n, n, cents: shopItem('tokens-' + n, k).cents })), visits: gymIn(me, k) ? [] : [1, 5].map((n) => ({ item: 'visits-' + n, n, cents: VISITS[n] })) }); }
      if (POST('/wait')) { if (!['capEve', 'capSauna'].includes(body.k)) return no('Pick a plan.'); if (body.on === false) await run('DELETE FROM wait WHERE m = ? AND k = ?', me.id, body.k); else await run('INSERT INTO wait VALUES (?, ?, ?) ON CONFLICT(m, k) DO NOTHING', me.id, body.k, now); return say({ ok: 1 }); }
      if (POST('/buy/look') || POST('/buy')) {
        const x = shopItem(body.item, await tierOf(me)); if (!x) return no('That isn\'t for sale.', 404); const why = await cantBuy(me, x), t = addTax(x.cents, x.cat, today, await taxes());
        const o = { item: String(body.item), name: x.name, more: x.more, sub: x.cents, gst: t.gst, pst: t.pst, total: x.cents + t.gst + t.pst, taxed: !!(await taxes()).gst, canRenew: x.what === 'month' && me.role === 'member' && (modeNow() === 'live' || modeNow() === 'test' && await isTester(me.id)), renews: !!((await auto(me.id)) || {}).live }; if (path === '/buy/look') return say(Object.assign(o, { cant: why })); if (why) return no(why, 409); if (await limit('buy', 40, 60 * MIN)) return no('Too many tries. Wait a while and try again.', 429);
        if (x.what === 'month' && body.monthly !== true && ((await auto(me.id)) || {}).live) return no('Your membership already renews by itself. Cancel that first if you want to pay one month at a time.', 409);
        const monthly = x.what === 'month' && me.role === 'member' && body.monthly === true && ['test', 'live'].includes(modeNow());
        const id = 'o' + rnd(12); await db.batch([db.prepare("DELETE FROM orders WHERE st = 'open' AND t < ? AND ref IS NOT 'renewal'").bind(now - 7 * DAY), db.prepare("INSERT INTO orders (id, m, item, name, cat, sub, gst, pst, st, test, t) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'open', ?, ?)").bind(id, me.id, o.item, o.name, x.cat, o.sub, o.gst, o.pst, pay.mode(env) === 'live' ? 0 : 1, now)]);
        try { const url = await payAt(Object.assign({ id }, o), me, monthly); if (x.what === 'month' && me.role === 'member') await (monthly ? run('INSERT INTO auto (m, want, t, test) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(m) DO UPDATE SET want = ?2', me.id, id, now, modeNow() === 'live' ? 0 : 1) : run('UPDATE auto SET want = NULL WHERE m = ?', me.id)); return say({ id, url }); } catch (e) { console.error('pay', e && e.message); await run("UPDATE orders SET st = 'off' WHERE id = ?", id); await setConf('payerr', { t: now, item: x.name, said: text(e && e.message, 300) }); return no(boss || modeNow() === 'test' ? 'Stripe said: ' + text(e && e.message, 200) : 'The payment page didn\'t open. Nothing was charged. Try again in a minute.', 502); }
      }
      if (POST('/auto')) {
        const a = await auto(me.id), u = await one('SELECT upto FROM paid WHERE m = ?', me.id); if (!a || !a.live && body.do !== 'card' || !a.cus) return no('Monthly renewal isn\'t on.', 409);
        if (body.do === 'stop') { await run('UPDATE auto SET ends = 1 WHERE m = ?', me.id); await log(me.id, me.id, 'Asked to cancel at the end of the month'); }
        else if (body.do === 'keep') { await run('UPDATE auto SET ends = 0 WHERE m = ?', me.id); await log(me.id, me.id, 'Changed their mind and stays'); }
        else if (body.do === 'card') { try { const c2 = await pay.newCard(env, a.cus, APPHOME); await run('UPDATE auto SET setup = ? WHERE m = ?', c2.ref, me.id); return say({ url: c2.url }); } catch (e) { console.error('new card', e && e.message); return no('The card page didn\'t open. Try again in a minute.', 502); } }
        else if (body.do === 'saved') { if (!a.setup) return say({ ok: 1, auto: autoView(a, u && u.upto) }); let k = null; try { k = await pay.gotCard(env, a.setup); } catch (e) { return no('We couldn\'t check the new card. Try again in a minute.', 502); } if (!k) return no('The new card wasn\'t saved.', 409); await run("UPDATE auto SET pm = ?, card = ?, setup = NULL, why = '', tries = 0, tried = NULL WHERE m = ?", k.pm, k.card, me.id); await log(me.id, me.id, 'New card: ' + k.card); let r = null; if (a.live && !a.ends && u && today >= u.upto) r = await renew(me.id, true); return say({ ok: 1, tried: !!r, err2: r && r.err || '', auto: autoView(await auto(me.id), ((await one('SELECT upto FROM paid WHERE m = ?', me.id)) || {}).upto) }); }
        else return no('Pick one.'); return say({ ok: 1, auto: autoView(await auto(me.id), u && u.upto) });
      }
      if (POST('/buy/order') || POST('/buy/test')) {
        const o = await one('SELECT * FROM orders WHERE id = ? AND m = ?', String(body.id), me.id); if (!o) return no('We can\'t find that order.', 404);
        if (path === '/buy/order' && ['open', 'wait'].includes(o.st) && /^cs_/.test(o.ref || '') && ['test', 'live'].includes(pay.mode(env))) { let s = null; try { s = await pay.lookPay(env, o.ref); } catch (e) { console.error('pay look', e && e.message); } if (s) await settle(o, s); }
        if (path === '/buy/test') { /* only an owner may pretend, only on a test order, and it never reaches the books */
          if (!boss || !o.test) return no('Only an Owner can try a test payment.', 403); if (/^cs_/.test(o.ref || '') && body.do === 'paid') return no('This one is waiting for Stripe.', 409);
          if (body.do === 'paid') { if (!await paidFor(o.id, 'test')) return no('That order is already finished.', 409); }
          else if (body.do === 'off') await run("UPDATE orders SET st = 'off' WHERE id = ? AND st = 'open'", o.id);
          else if (body.do === 'undo') { const u = await one("UPDATE orders SET st = 'undone' WHERE id = ? AND st = 'paid' RETURNING undo", o.id); if (!u) return no('There is nothing to undo.', 409); const z = JSON.parse(u.undo || '{}'), q = []; if (z.gift) q.push(db.prepare('DELETE FROM gift WHERE id = ? AND m = ?').bind(z.gift, me.id)); for (const k of ['tokens', 'passes']) if (z[k]) q.push(db.prepare('UPDATE member SET ' + k + ' = MAX(0, ' + k + ' - ?) WHERE id = ?').bind(z[k], me.id)); if (q.length) await db.batch(q); }
          else return no('Pick one.');
        }
        const n = await one('SELECT * FROM orders WHERE id = ?', o.id); return say({ id: n.id, item: n.item, name: n.name, sub: n.sub, gst: n.gst, pst: n.pst, total: n.sub + n.gst + n.pst, st: n.st, test: !!n.test, may: boss, renews: n.item.startsWith('plan-') && !!((await auto(me.id)) || {}).live, stripe: /^(cs|pi)_/.test(n.ref || '') });
      }
      const POPQ = "FROM booking WHERE m = ?1 AND room = 'gym' AND gone = 0 AND at >= 1020 AND at < 1200", POPS = 'SELECT COUNT(*) AS n ' + POPQ + " AND d >= ?2 AND d <= ?3 AND date((t - ?4) / 1000, 'unixepoch') != d";
      const EVES = "SELECT COUNT(*) AS n FROM booking WHERE m = ?1 AND room = 'gym' AND gone = 0 AND at >= ?2 AND d >= ?3 AND d <= ?4 AND date((t - ?5) / 1000, 'unixepoch') != d", SAUNAS = "SELECT COUNT(*) AS n FROM booking WHERE m = ?1 AND room = 'sauna' AND gone = 0 AND out IS NULL AND z > ?2";
      const take = async (m, room, d, at, two) => {
        if (m.status === 'new') return 'Come and meet us first. Once you\'re approved, you can book.'; if (m.status !== 'ok') return 'Your access is paused. Please talk to the Root Strength team.'; const w = await mustPay(m); if (w && w.stop) return LATEPAY;
        if (!['gym', 'sauna'].includes(room) || !okDay(d) || !Number.isInteger(at)) return 'Pick a time.'; if (d < today || d >= plus(today, c.ahead)) return 'That day can\'t be booked yet.';
        const tk = m.plan === 'month' ? await tierOf(m) : '', R = bookRules(c, m.role, m.plan, tk), wkd = weekday(d), gymAhead = room === 'gym' && R.gymAhead ? R.gymAhead : R.ahead, eve = room === 'gym' && at >= c.split, mon = weekOf(d); if (d >= plus(today, gymAhead)) return gymIn(m, tk) ? 'Peak members book this day first. It opens for you on ' + nice(plus(d, 1 - gymAhead)) + '.' : 'Monthly members book this day first. It opens for you on ' + nice(plus(d, 1 - gymAhead)) + '.'; if (room === 'gym' && !eve && wkd && R.dayAhead && d >= plus(today, R.dayAhead)) return 'Day members book weekday mornings and afternoons first. This one opens for you on ' + nice(plus(d, 1 - R.dayAhead)) + '.'; if (eve && R.wk && wkd && d > today) return 'Weekday evenings are for Evening members. If it\'s still open that day, you can book it then.'; if (eve && !R.wk && d >= plus(today, R.eveAhead)) return 'Evening gym times go to monthly members first. This one opens for you on ' + nice(plus(d, 1 - R.eveAhead)) + '.';
        const pop = room === 'gym' && popular(d, at) && d !== today && R.popMax; if (pop && (await one(POPS, m.id, mon, plus(mon, 4), BEHIND)).n >= pop) return 'You have all ' + pop + ' of your 5, 6 and 7 PM visits booked for that week. Other times are open, and so is anything still free on the day.';
        const capE = eve && d !== today && R.eveMax, capS = room === 'sauna' && d !== today && R.saunas; if (capE && (await one(EVES, m.id, c.split, mon, plus(mon, 6), BEHIND)).n >= capE) return 'You have all ' + capE + ' of your evening gym visits booked for that week. Daytime is open, and so is anything still free on the day.'; if (capS && (await one(SAUNAS, m.id, now)).n >= capS) return 'You can have ' + capS + ' saunas booked at a time. Once you\'ve used one, you can book the next.';
        let len = lengthOf(c, room, d, at); const r = c[room]; if (!len) return 'We\'re closed then. Pick another time.';
        /* a sauna during or right after their own gym time is an add-on, one for each gym visit. In the evening a sauna on its own is longer and starts on the hour */
        const gymB = room === 'sauna' && c.rule.add ? (await all("SELECT id, at, len FROM booking WHERE m = ?1 AND room = 'gym' AND d = ?2 AND gone = 0 AND out IS NULL AND ?3 >= at AND ?3 - at - len <= 15 AND NOT EXISTS (SELECT 1 FROM addon JOIN booking x ON x.id = addon.b WHERE addon.g = booking.id AND x.gone = 0) ORDER BY at DESC", m.id, d, at))[0] : null;
        const long = room === 'sauna' && !gymB && c.rule.long > 0 && at >= c.split; if (long) { if ((at - c.split) % 60) return 'A sauna on its own starts on the hour in the evening. With a gym booking, you can add a half-hour time.'; len = c.rule.long; } const s = real(d, at), z = s + len * MIN; if (now >= s + Math.min(LATE, len) * MIN) return 'That time has already passed.';
        const mo = m.plan === 'month', inGym = gymIn(m, tk) || m.role !== 'member' && mo, lateSauna = room === 'sauna' && wkd && at >= c.split, fr = room === 'sauna' ? await freeOf(m) : 0, dayOnly = lateSauna && fr > 0 && !(tk && TIERS[tk].cap === 'capEve'), tokOk = m.tokens - (dayOnly ? fr : 0) > 0, useFree = room === 'sauna' && fr > 0 && !dayOnly;
        const mine1 = lateSauna && tk && TIERS[tk].eve ? TIERS[tk].eve : saunaPrice(m, tk, r), money = room === 'sauna' ? gymB ? Math.min(c.rule.add, mine1) : long && !mo ? c.rule.longPrice || r.price : mine1 : inGym ? r.member : r.price, how = room === 'gym' && inGym ? 'plan' : room === 'gym' && m.passes > 0 ? 'pass' : room === 'sauna' && tokOk ? 'token' : money ? 'pay' : 'plan', col = how === 'pass' ? 'passes' : how === 'token' ? 'tokens' : '', id = 'b' + rnd(8), plusOne = two === true && room === 'sauna' ? c.rule.guest : 0;
        const q = [db.prepare("INSERT INTO booking (id, m, room, d, at, len, s, z, how, due, t) SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11 WHERE (SELECT COUNT(*) FROM booking WHERE room = ?3 AND gone = 0 AND s < ?8 AND z > ?7) < ?12 AND NOT EXISTS (SELECT 1 FROM booking WHERE m = ?2 AND room = ?3 AND gone = 0 AND s < ?8 AND z > ?7)" + (gymB ? " AND NOT EXISTS (SELECT 1 FROM addon JOIN booking x ON x.id = addon.b WHERE addon.g = '" + gymB.id + "' AND x.gone = 0)" : '') + (pop ? " AND (SELECT COUNT(*) FROM booking WHERE m = ?2 AND room = 'gym' AND gone = 0 AND at >= 1020 AND at < 1200 AND d >= '" + mon + "' AND d <= '" + plus(mon, 4) + "' AND date((t - " + BEHIND + ") / 1000, 'unixepoch') != d) < " + pop : '') + (capE ? " AND (SELECT COUNT(*) FROM booking WHERE m = ?2 AND room = 'gym' AND gone = 0 AND at >= " + c.split + " AND d >= '" + mon + "' AND d <= '" + plus(mon, 6) + "' AND date((t - " + BEHIND + ") / 1000, 'unixepoch') != d) < " + capE : '') + (capS ? " AND (SELECT COUNT(*) FROM booking WHERE m = ?2 AND room = 'sauna' AND gone = 0 AND out IS NULL AND z > ?11) < " + capS : '') + (col ? ' AND (SELECT ' + col + ' FROM member WHERE id = ?2) > 0' : '')).bind(id, m.id, room, d, at, len, s, z, how, (how === 'pay' ? money : 0) + plusOne, now, r.spots)]; if (gymB) q.push(db.prepare('INSERT INTO addon (b, g) SELECT ?1, ?2 WHERE EXISTS (SELECT 1 FROM booking WHERE id = ?1)').bind(id, gymB.id)); if (plusOne) q.push(db.prepare('INSERT INTO guest (b, cents) SELECT ?1, ?2 WHERE EXISTS (SELECT 1 FROM booking WHERE id = ?1)').bind(id, plusOne * 100));
        if (col) q.push(db.prepare('UPDATE member SET ' + col + ' = ' + col + ' - 1 WHERE id = ?1 AND EXISTS (SELECT 1 FROM booking WHERE id = ?2)').bind(m.id, id)); if (how === 'token' && useFree) q.push(db.prepare('UPDATE free SET n = MAX(0, ?3 - 1) WHERE m = ?1 AND EXISTS (SELECT 1 FROM booking WHERE id = ?2)').bind(m.id, id, fr), db.prepare('INSERT INTO freeb (b) SELECT ?1 WHERE EXISTS (SELECT 1 FROM booking WHERE id = ?1)').bind(id)); await db.batch(q);
        const b = await one('SELECT * FROM booking WHERE id = ?', id); if (b) return Object.assign(b, { two: plusOne, adds: gymB ? gymB.id : null });
        return await one('SELECT id FROM booking WHERE m = ? AND room = ? AND gone = 0 AND s < ? AND z > ?', m.id, room, z, s) ? 'You already have something booked then.' : 'Someone just took the last spot. Pick another time.';
      };
      const drop = async (b, staff) => { // a pass or token comes back when they cancel in time, or when staff cancel
        const back = ['pass', 'token'].includes(b.how) && (staff || b.s - now >= c.cancel * MIN), r = await one('UPDATE booking SET gone = ? WHERE id = ? AND gone = 0 RETURNING id', now, b.id); if (!r) return null;
        if (back) { const col = b.how === 'pass' ? 'passes' : 'tokens'; await run('UPDATE member SET ' + col + ' = ' + col + ' + 1 WHERE id = ?', b.m); if (col === 'tokens' && await one('DELETE FROM freeb WHERE b = ? RETURNING b', b.id)) await run('UPDATE free SET n = n + 1 WHERE m = ?', b.m); } if (b.room === 'gym') for (const x of await all('SELECT booking.* FROM addon JOIN booking ON booking.id = addon.b WHERE addon.g = ? AND booking.gone = 0 AND booking.came IS NULL', b.id)) await drop(x, staff); // no gym visit, no add-on
        return { ok: 1, back };
      };
      if (POST('/book')) { const r = await take(me, body.room, body.d, body.at, body.guest); return typeof r === 'string' ? no(r, 409) : say({ ok: mine(r) }); }
      if (POST('/cancel')) { const b = await one('SELECT * FROM booking WHERE id = ? AND m = ? AND gone = 0', String(body.id), me.id); if (!b || b.s <= now) return no('That booking has already started.', 409); return say(await drop(b, false) || { error: 'gone' }); }
      if (POST('/open')) { // the touch-free button. The same rules as the fob, checked again right now
        const door = body.door === 'sauna' ? 'sauna' : 'front', g = await getConf('gym'); if (me.status !== 'ok') return no('Your access is not on. Please talk to the Root Strength team.', 403); const w = await mustPay(me); if (w && w.stop) return no(LATEPAY, 403);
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
      if (!path.startsWith('/a/')) return no('not found', 404); if (!staff) return no('Only the gym team can do that.', 403);
      /* ---- the 4-digit PIN that opens the team pages on a phone that is already signed in. One for the Owners, one for the Admin. Five wrong tries lock it for 15 minutes ---- */
      if (POST('/a/pinset') && !boss) return no('Only an Owner can change the PINs.', 403);
      if (POST('/a/pin') || POST('/a/pinset')) {
        const pins = (await getConf('pins')) || {}, setting = path === '/a/pinset', k = await hash('pin|' + me.id), good = async (pin) => { const r = await one('INSERT INTO lim VALUES (?1, ?2, 1) ON CONFLICT(k) DO UPDATE SET n = CASE WHEN z < ?3 THEN 1 ELSE n + 1 END, z = CASE WHEN z < ?3 THEN ?2 ELSE z END RETURNING n', k, now + 15 * MIN, now); if (r.n > 5) return no('Too many wrong tries. Wait 15 minutes.', 429); if (!await pinOk(pins, me.role, pin)) return no(r.n >= 5 ? 'Wrong PIN. Wait 15 minutes before the next try.' : 'Wrong PIN. Try again.', 403); await run('DELETE FROM lim WHERE k = ?', k); return null; };
        if (!setting) { if (!pins[me.role]) return say({ none: 1 }); return (await good(body.pin)) || say({ ok: 1 }); }
        const role = body.role; if (!['owner', 'admin'].includes(role)) return no('Pick a PIN to change.'); if (typeof body.pin !== 'string' || !/^\d{4}$/.test(body.pin)) return no('A PIN is 4 numbers.'); if (/^(\d)\1{3}$/.test(body.pin) || ['1234', '4321', '0123'].includes(body.pin)) return no('That PIN is too easy to guess. Pick another one.');
        if (role === 'owner' && pins.owner) { const fresh = await one('SELECT t FROM sess WHERE h = ? AND t > ?', sh, now - 15 * MIN); if (!(fresh && body.old === undefined)) { const bad = await good(body.old); if (bad) return bad; } }
        if (await pinOk(pins, role === 'owner' ? 'admin' : 'owner', body.pin) ) { /* the two PINs may not match */ return no('The Owner and Admin PINs have to be different.'); }
        const salt = rnd(16); pins[role] = { salt, h: await pinHash(role, salt, body.pin) }; await setConf('pins', pins); await run('DELETE FROM lim WHERE k = ?', k); await log(me.id, null, (role === 'owner' ? 'Owner' : 'Admin') + ' PIN changed'); return say({ ok: 1 });
      }
      const need = { '/a/book': 'bookings', '/a/cfg': 'hours', '/a/cancel': 'bookings', '/a/clear': 'doors', '/a/open': 'doors', '/a/link': 'fobs', '/a/place': 'fobs', '/a/scan': 'fobs', '/a/unfob': 'fobs', '/a/approve': 'approve', '/a/gift': 'points', '/a/realm': 'points', '/a/pay': 'pay', '/a/refund': 'refund', '/a/practice': 'owner', '/a/credit': 'refund', '/a/waive': 'refund', '/a/person': 'people', '/a/books': 'taxes', '/a/spend': 'taxes', '/a/void': 'taxes', '/a/bookset': 'taxes', '/a/receipt': 'taxes', '/a/service': 'service', '/a/team': 'owner', '/a/brand': 'owner', '/a/code': 'owner' }[path];
      if (need && !can(need)) return no('Your account isn\'t set up for that. Ask Justin or Pam.', 403);
      const MONEY = 'INSERT INTO money (id, d, kind, cat, m, cents, gst, pst, biz, how, note, who, t, undo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', books = async () => Object.assign({}, BOOKS, await getConf('books')), HOW = ['cash', 'etransfer', 'card', 'bank', 'other'];
      const owes = (id) => all("SELECT booking.id, room, d, at, due FROM booking LEFT JOIN paidb ON paidb.b = booking.id WHERE m = ? AND gone = 0 AND due > 0 AND paidb.b IS NULL ORDER BY s LIMIT 100", id);
      /* ---- the Service helper. It gets the words of this chat and nothing is kept here but what it cost today ---- */
      if (path === '/a/service') {
        const ready = String(env.CLAUDE_KEY || '').trim().length > 20, spent = (await getConf('svc')) || {}, usd = spent.d === today ? spent.usd : 0; if (req.method === 'GET') return say({ ready, full: usd >= DAYCAP });
        if (!ready) return no("Service isn't connected yet.", 503); if (usd >= DAYCAP) return no('Service reached its limit for today. It starts again after midnight.', 429); if (await limit('svc', 40, 60 * MIN)) return no('That is a lot of questions. Wait a while and try again.', 429);
        let chat = (Array.isArray(body.chat) ? body.chat : []).slice(-16).filter((m) => m && typeof m.t === 'string' && m.t.trim()).map((m) => ({ me: !!m.me, t: m.t.slice(0, 4000) })); while (chat.length && !chat[0].me) chat.shift(); if (!chat.length || !chat[chat.length - 1].me) return no('Type what is going on first.');
        const r = await service({ env, me, boss, can, one, all, c, now, today, around, getConf, owes, chat }); await run("INSERT INTO conf VALUES ('svc', ?1) ON CONFLICT(k) DO UPDATE SET j = CASE WHEN json_extract(j, '$.d') = ?2 THEN json_set(j, '$.usd', json_extract(j, '$.usd') + ?3) ELSE excluded.j END", JSON.stringify({ d: today, usd: r.usd }), today, r.usd); return r.error ? no(r.error, 502) : say({ text: r.text, acts: r.acts });
      }
      if (GET('/a/home')) {
        const ms = can('people') || can('approve') || can('fobs') || can('pay') ? await all("SELECT * FROM member WHERE status != 'gone' ORDER BY first, last") : [], late = can('doors') || can('bookings') ? await all("SELECT booking.*, member.first, member.last FROM booking JOIN member ON member.id = booking.m WHERE room = 'sauna' AND gone = 0 AND came IS NOT NULL AND out IS NULL AND (z < ?1 OR (z < ?2 AND booking.id IN (SELECT b FROM unsure)))", now - OVER * MIN, now) : [], unsure = await all('SELECT b FROM unsure'), g = await getConf('gym'), cards = await all('SELECT m FROM card'), ups = await all('SELECT * FROM paid'), snaps = await all('SELECT m, j FROM snap');
        const debt = can('pay') ? await all("SELECT m, SUM(due) AS due FROM booking LEFT JOIN paidb ON paidb.b = booking.id WHERE gone = 0 AND due > 0 AND paidb.b IS NULL AND s < ? GROUP BY m", now) : [], inside = can('doors') || can('bookings') ? await all('SELECT room, first, last, z, came FROM booking JOIN member ON member.id = booking.m WHERE gone = 0 AND out IS NULL AND s <= ?1 AND (z > ?1 OR came IS NOT NULL AND room = \'sauna\') AND s > ?2', now, now - DAY) : [];
        const au = can('pay') ? await all('SELECT * FROM auto WHERE live = 1') : [], ts = new Map((await all('SELECT m, k FROM tier')).map((x) => [x.m, x.k])); const waits = can('people') || can('approve') ? await all("SELECT wait.k, wait.t, first, last FROM wait JOIN member ON member.id = wait.m WHERE status != 'gone' ORDER BY wait.t") : [], places = {}; if (waits || boss) for (const [g, q] of [['capEve', 'evef'], ['capSauna', 'sauna']]) places[g] = { cap: c.rule[g], left: await placesLeft(q) };
        return say({ places, waits: waits.map((w) => ({ k: w.k, who: w.first + ' ' + w.last })), now, today, can: boss ? PERMS : perms, owner: boss, members: ms.map((m) => { const u = ups.find((x) => x.m === m.id), q = snaps.find((x) => x.m === m.id), o = debt.find((x) => x.m === m.id), w = who(m); if (!can('approve')) delete w.email; return Object.assign(w, { tier: m.plan === 'month' ? ts.get(m.id) || 'foundation' : '', auto: autoView(au.find((x) => x.m === m.id), u && u.upto), fob: m.fob || '', card: cards.some((x) => x.m === m.id), paid: can('pay') ? u ? u.upto : null : undefined, due: o ? o.due : 0, dues: can('pay') || can('doors') ? dues(m, u && u.upto, today) : undefined, snap: q ? JSON.parse(q.j) : null }); }),
          late: late.map((b) => ({ id: b.id, who: b.first + ' ' + b.last, z: b.z, unsure: unsure.some((u) => u.b === b.id) })), inside: inside.map((b) => ({ room: b.room, who: b.first + ' ' + b.last, z: b.z, came: !!b.came })), gym: g && (can('doors') || can('fobs')) ? { live: now - g.seen < LIVE, seen: g.seen, doors: g.doors, sensor: !!g.at, err: g.err || '' } : null, place: !!(await getConf('place')), scan: can('fobs') ? await one("SELECT m, st, msg, t FROM job WHERE kind = 'scan' ORDER BY t DESC LIMIT 1") : null, force: can('doors') ? await one("SELECT id, door, st, msg, t FROM job WHERE kind = 'force' AND m = ? ORDER BY t DESC LIMIT 1", me.id) : null,
          entries: can('doors') ? await all('SELECT entry.t, door, how, first, last FROM entry LEFT JOIN member ON member.id = entry.m ORDER BY entry.t DESC LIMIT 30') : [] });
      }
      /* what each activity is worth and what gear costs. Every phone picks it up the next time it looks */
      if (POST('/a/brand')) { // Holiday and Promotions: swap the logo in one place
        if (!['app', 'site'].includes(body.where) || typeof body.k !== 'string' || !/^[a-z]{3,20}$/.test(body.k)) return no('Pick a logo.');
        const b = Object.assign({ app: 'normal', site: 'normal' }, await getConf('brand')); b[body.where] = body.k; await setConf('brand', b); await log(me.id, null, (body.where === 'app' ? 'App' : 'Website') + ' logo: ' + body.k); return say(b);
      }
      if (POST('/a/realm')) {
        if (body.off) await run("DELETE FROM conf WHERE k = 'realm'"); else { const pick = (o, keys, top) => { const r = {}; for (const k of keys) { const v = o && o[k]; if (!Number.isInteger(v) || v < 0 || v > top) return null; r[k] = v; } return r; }, acts = pick(body.acts, ['strength', 'cardio', 'recovery', 'attendance', 'month', 'plan', 'mobility', 'balanced', 'newex', 'pb', 'anniversary', 'challenge', 'community'], 100000), prices = pick(body.prices, ['Common', 'Rare', 'Epic', 'Legendary'], 100000); if (!acts || !prices || !Number.isInteger(body.weekCap) || body.weekCap < 100 || body.weekCap > 100000) return no('One of those numbers isn\'t right.'); await setConf('realm', { acts, prices, weekCap: body.weekCap }); }
        await log(me.id, null, body.off ? 'XP and gear prices back to the start' : 'Changed XP and gear prices'); return say({ ok: 1 });
      }
      /* ---- the team: only an Owner can change who may do what ---- */
      if (GET('/a/team')) { const p = await all('SELECT * FROM perm'); const pn = (await getConf('pins')) || {}; return say({ pins: { owner: !!pn.owner, admin: !!pn.admin }, perms: PERMS, team: (await all("SELECT * FROM member WHERE status = 'ok' ORDER BY role = 'owner' DESC, role = 'admin' DESC, first")).map((m) => ({ id: m.id, first: m.first, last: m.last, role: m.role, me: m.id === me.id, can: JSON.parse((p.find((x) => x.m === m.id) || { j: '[]' }).j) })), log: await all("SELECT log.t, log.what, a.first AS who, b.first || ' ' || b.last AS about FROM log LEFT JOIN member a ON a.id = log.who LEFT JOIN member b ON b.id = log.about ORDER BY log.t DESC LIMIT 60") }); }
      if (POST('/a/team')) {
        const t = await one("SELECT * FROM member WHERE id = ? AND status = 'ok'", String(body.id)); if (!t) return no('Approve them first.', 404); if (t.id === me.id) return no('You can\'t change your own role. The other owner can.', 409); if (!['owner', 'admin', 'member'].includes(body.role)) return no('Pick a role.');
        const list = PERMS.filter((k) => Array.isArray(body.can) && body.can.includes(k)); await db.batch([db.prepare('UPDATE member SET role = ? WHERE id = ?').bind(body.role, t.id), db.prepare('DELETE FROM perm WHERE m = ?').bind(t.id), db.prepare('INSERT INTO perm VALUES (?, ?)').bind(t.id, JSON.stringify(body.role === 'admin' ? list : []))]);
        await log(me.id, t.id, body.role === 'admin' ? 'Admin can now: ' + (list.join(', ') || 'nothing') : 'Made ' + (body.role === 'owner' ? 'an Owner' : 'a regular member')); return say({ ok: 1 });
      }
      /* ---- opening a door by hand. It asks again when somebody has the sauna ---- */
      if (POST('/a/open')) {
        const door = body.door === 'sauna' ? 'sauna' : 'front', g = await getConf('gym'); if (!g || now - g.seen > LIVE) return no('The gym computer isn\'t answering.', 503); if (!g.doors.includes(door)) return no('That door isn\'t connected yet.', 503);
        if (door === 'sauna' && body.sure !== true) { const b = await one("SELECT first, last FROM booking JOIN member ON member.id = booking.m WHERE room = 'sauna' AND gone = 0 AND out IS NULL AND ((s <= ?1 AND z > ?1) OR (came IS NOT NULL AND z > ?2)) LIMIT 1", now, now - DAY); if (b) return say({ ask: b.first + ' ' + b.last }); }
        const id = rnd(8); await run("INSERT INTO job VALUES (?, 'force', ?, ?, 'new', ?, '')", id, me.id, door, now); await log(me.id, null, 'Opened the ' + door + ' door by hand' + (body.sure ? ' while it was booked' : '')); return say({ id });
      }
      /* ---- the books ---- */
      if (GET('/a/books')) {
        const y = /^\d{4}$/.test(url.searchParams.get('y') || '') ? url.searchParams.get('y') : today.slice(0, 4), x = await all("SELECT money.*, member.first, member.last, receipt.id AS pic FROM money LEFT JOIN member ON member.id = money.m LEFT JOIN receipt ON receipt.id = money.id WHERE d >= ? AND d <= ? ORDER BY d DESC, money.t DESC", y + '-01-01', y + '-12-31');
        const q = Math.floor((+today.slice(5, 7) - 1) / 3) * 3 + 1, from = (+today.slice(0, 4) - 1) + '-' + String(q).padStart(2, '0') + '-01', roll = await one("SELECT SUM(cents - gst - pst) AS c FROM money WHERE kind = 'in' AND void IS NULL AND cat NOT IN ('deposit', 'depositback') AND d >= ?", from), held = await one("SELECT SUM(CASE cat WHEN 'deposit' THEN cents WHEN 'depositback' THEN -cents ELSE 0 END) AS c FROM money WHERE void IS NULL AND kind = 'in'");
        return say({ y, today, set: await books(), rows: x.map((e) => ({ id: e.id, d: e.d, kind: e.kind, cat: e.cat, who: e.m ? e.first + ' ' + e.last : '', cents: e.cents, gst: e.gst, pst: e.pst, biz: e.biz, how: e.how, note: e.note, void: !!e.void, pic: !!e.pic })), roll: roll.c || 0, held: held.c || 0 });
      }
      if (POST('/a/bookset')) {
        const o = body, dd = (v) => v === '' || okDay(String(v)), num = (v) => Number.isFinite(v) && v >= 0 && v <= 100000; if (!dd(o.gst) || !dd(o.pst) || !num(o.gym) || !num(o.house) || o.gym > o.house || !Array.isArray(o.pstcats)) return no('One of those isn\'t right. The gym can\'t be bigger than the house.');
        await setConf('books', { gst: o.gst, pst: o.pst, gstno: text(o.gstno, 30), pstno: text(o.pstno, 30), pstcats: ['member', 'gym', 'sauna', 'merch', 'other'].filter((k) => o.pstcats.includes(k)), gym: o.gym, house: o.house }); await log(me.id, null, 'Changed the tax settings'); return say({ ok: 1 });
      }
      if (POST('/a/spend')) { // money in that isn't from a member, or a cost
        const kind = body.kind === 'in' ? 'in' : 'out', n = body.cents, g = body.gst || 0, p = body.pst || 0, biz = kind === 'out' ? body.biz : 100; if (!(kind === 'in' ? ['merch', 'other', 'gym', 'sauna'] : OUT).includes(body.cat)) return no('Pick what it was for.'); if (!okDay(String(body.d)) || body.d > plus(today, 1)) return no('Check the date.');
        if (!Number.isInteger(n) || n < 1 || n > 1e8 || ![g, p].every((v) => Number.isInteger(v) && v >= 0) || g + p >= n) return no('Check the amounts.'); if (!Number.isInteger(biz) || biz < 1 || biz > 100) return no('The gym\'s share has to be from 1 to 100 percent.');
        const t = kind === 'in' ? split(n, body.cat, body.d, await books()) : { gst: g, pst: p }, id = 'x' + rnd(8); await run(MONEY, id, body.d, kind, body.cat, null, n, t.gst, t.pst, biz, HOW.includes(body.how) ? body.how : 'other', text(body.note, 160), me.id, now, null); return say({ ok: 1, id });
      }
      if (POST('/a/void')) { // nothing is ever erased from the books: a mistake is crossed out and stays on the list
        if (await one("SELECT id FROM money WHERE void IS NULL AND cents < 0 AND json_extract(undo, '$.of') = ?", String(body.id))) return no('Some of that was refunded. Cross out the refund first.', 409);
        const e = await one('UPDATE money SET void = ? WHERE id = ? AND void IS NULL RETURNING *', now, String(body.id)); if (!e) return no('That one is already crossed out.', 409); const u = e.undo ? JSON.parse(e.undo) : {}, q = [db.prepare('DELETE FROM paidb WHERE x = ?').bind(e.id)];
        if (u.upto !== undefined) q.push(u.upto ? db.prepare('UPDATE paid SET upto = ? WHERE m = ?').bind(u.upto, e.m) : db.prepare('DELETE FROM paid WHERE m = ?').bind(e.m)); if (u.tokens) q.push(db.prepare('UPDATE member SET tokens = MAX(0, tokens - ?) WHERE id = ?').bind(u.tokens, e.m)); if (u.saunas) q.push(db.prepare('UPDATE member SET tokens = MAX(0, tokens - ?) WHERE id = ?').bind(u.saunas, e.m)); if (u.passes) q.push(db.prepare('UPDATE member SET passes = MAX(0, passes - ?) WHERE id = ?').bind(u.passes, e.m)); if (u.gift) q.push(db.prepare('DELETE FROM gift WHERE id = ? AND m = ?').bind(u.gift, e.m));
        await db.batch(q); await log(me.id, e.m, 'Crossed out ' + (e.cents / 100).toFixed(2) + ' in the books'); return say({ ok: 1 });
      }
      if (POST('/a/receipt')) { if (typeof body.img !== 'string' || !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(body.img)) return no('That picture didn\'t work.'); if (!await one('SELECT id FROM money WHERE id = ?', String(body.id))) return no('Save the cost first.', 404); await run('INSERT OR REPLACE INTO receipt VALUES (?, ?, ?)', String(body.id), body.img, now); return say({ ok: 1 }); }
      if (GET('/a/receipt')) { const x = await one('SELECT img FROM receipt WHERE id = ?', url.searchParams.get('id') || ''); return x ? say(x) : no('No picture.', 404); }
      if (GET('/a/book')) { const bs = await all('SELECT booking.*, member.first, member.last, (SELECT cents / 100 FROM guest WHERE b = booking.id) AS two, (SELECT g FROM addon WHERE b = booking.id) AS adds FROM booking JOIN member ON member.id = booking.m WHERE gone = 0 AND d >= ? AND d <= ? ORDER BY s', plus(today, -7), plus(today, 60)); return say({ bookings: bs.map((b) => Object.assign(mine(b), { who: b.first + ' ' + b.last })) }); }
      if (POST('/a/cfg')) { const n = body.cfg === null ? START : tidyCfg(body.cfg); if (!n) return no('One of those settings isn\'t right.'); await run("INSERT INTO conf VALUES ('cfg', ?) ON CONFLICT(k) DO UPDATE SET j = excluded.j", JSON.stringify(n)); await log(me.id, null, 'Changed hours, spots or prices'); return say({ cfg: n }); }
      if (POST('/a/cancel') || POST('/a/clear')) {
        const b = await one('SELECT * FROM booking WHERE id = ? AND gone = 0', String(body.id)); if (!b) return no('That booking is gone.', 404);
        if (path === '/a/cancel') { const r = await drop(b, true); await log(me.id, b.m, 'Cancelled ' + b.room + ' on ' + b.d); return say(r || { ok: 1 }); }
        await run("UPDATE booking SET out = ?, outby = 'staff' WHERE id = ? AND out IS NULL", now, b.id); await log(me.id, b.m, 'Marked the ' + b.room + ' empty'); return say({ ok: 1 });
      }
      if (POST('/a/link')) { let code = ''; for (const x of crypto.getRandomValues(new Uint32Array(8))) code += x % 10; await setConf('link', { h: await hash('g' + code), t: now, n: 0 }); await log(me.id, null, 'Made a gym computer code'); return say({ code }); }
      if (POST('/a/place')) { if (body.off) await run("DELETE FROM conf WHERE k = 'place'"); else { if (![body.lat, body.lon].every((v) => typeof v === 'number' && Number.isFinite(v))) return no('No location.'); await setConf('place', [body.lat, body.lon]); } await log(me.id, null, body.off ? 'Location check turned off' : 'Gym location set'); return say({ ok: 1 }); }
      const m = await one("SELECT * FROM member WHERE id = ? AND status != 'gone'", String(body.id)); if (!m) return no('That member is gone.', 404); const name = m.first;
      if (!boss && m.role !== 'member' && path !== '/a/person') return no('Only an Owner can change someone on the team.', 403);
      if (POST('/a/person')) {
        const gotWhat = (u) => u.tokens ? 'tokens' : u.passes ? 'passes' : u.upto !== undefined ? 'month' : u.gift ? 'gear' : '', online = can('refund') ? await all("SELECT * FROM orders WHERE m = ? AND st = 'paid' AND ref LIKE 'pi_%' ORDER BY t DESC LIMIT 60", m.id) : [], cardPaid = new Set(online.filter((o) => !o.test).map((o) => 'x' + o.id.slice(1)));
        const practice = []; for (const o of online.filter((x) => x.test)) { const u = JSON.parse(o.undo || '{}'), q = await one("SELECT COALESCE(SUM(cents), 0) AS c FROM back WHERE o = ? AND st = 'sent'", o.id); practice.push({ id: o.id, d: local(o.paid || o.t).d, cat: o.cat, cents: o.sub + o.gst + o.pst, back: q.c, got: gotWhat(u), n: u.tokens || u.passes || 0, card: true, test: true }); }
        const p = await one('SELECT * FROM paid WHERE m = ?', m.id), q = await one('SELECT * FROM snap WHERE m = ?', m.id), w = who(m); if (!can('approve')) delete w.email;
        return say({ today, m: Object.assign(w, { tier: await tierOf(m), fob: m.fob || '', card: !!await one('SELECT m FROM card WHERE m = ?', m.id), waiver: m.waiver, idok: m.idok, deposit: m.deposit }), snap: q ? JSON.parse(q.j) : null, snapt: q ? q.t : 0, auto: can('pay') ? autoView(await auto(m.id), p && p.upto) : null, tester: await isTester(m.id), practice: modeNow() === 'test', paid: can('pay') ? p ? p.upto : null : undefined, dues: dues(m, p && p.upto, today), owes: can('pay') ? await owes(m.id) : [], pays: can('pay') ? await all("SELECT id, d, cat, cents, how, note FROM money WHERE m = ? AND void IS NULL ORDER BY d DESC, t DESC LIMIT 12", m.id) : [], next: can('bookings') ? await all('SELECT id, room, d, at, len FROM booking WHERE m = ? AND gone = 0 AND z > ? ORDER BY s LIMIT 10', m.id, now) : [], visits: (await one('SELECT COUNT(*) AS n FROM booking WHERE m = ? AND gone = 0 AND z < ?', m.id, now)).n,
          refs: can('refund') ? (await all("SELECT id, d, cat, cents, undo, (SELECT COALESCE(SUM(-r.cents), 0) FROM money r WHERE r.void IS NULL AND r.cents < 0 AND json_extract(r.undo, '$.of') = money.id) AS back FROM money WHERE m = ? AND kind = 'in' AND void IS NULL AND cents > 0 AND cat NOT IN ('deposit', 'depositback') AND d >= ? ORDER BY d DESC, t DESC LIMIT 30", m.id, plus(today, -400))).map((e) => { const u = JSON.parse(e.undo || '{}'); return { id: e.id, d: e.d, cat: e.cat, cents: e.cents, back: e.back, got: gotWhat(u), n: u.tokens || u.passes || 0, card: cardPaid.has(e.id) }; }).concat(practice) : [],
          made: can('refund') ? (await all("SELECT d, t, -cents AS cents, note, NULL AS kind, 0 AS n FROM money WHERE m = ?1 AND void IS NULL AND cents < 0 UNION ALL SELECT '', t, 0, why, kind, n FROM gift WHERE m = ?1 AND kind IN ('tokens', 'passes', 'waive') ORDER BY t DESC LIMIT 20", m.id)) : [],
          unpaid: can('refund') ? await owes(m.id) : [],
          gifts: can('points') ? await all("SELECT kind, n, why, t, done FROM gift WHERE m = ? AND kind NOT IN ('tokens', 'passes', 'waive') ORDER BY t DESC LIMIT 12", m.id) : [], log: await all('SELECT log.t, what, first AS who FROM log LEFT JOIN member ON member.id = log.who WHERE about = ? ORDER BY log.t DESC LIMIT 15', m.id) });
      }
      if (POST('/a/gift')) { // points, embers and Guardian changes happen on the member's own phone, the next time it opens the app
        if (body.kind === 'gear' || body.kind === 'set') { // paid for with money: theirs for good. off takes back a mistake
          const n = body.n; if (!Number.isInteger(n) || n < 0 || n > (body.kind === 'set' ? 7 : 79)) return no('Pick the gear.'); const have = await one('SELECT id FROM gift WHERE m = ? AND kind = ? AND n = ?', m.id, body.kind, n), what = text(body.why, 60) || 'Guardian gear';
          if (body.off === true) { if (!have) return no('They don\'t have that one from you.', 409); await run('DELETE FROM gift WHERE id = ?', have.id); await log(me.id, m.id, 'Took back gear: ' + what); return say({ ok: 1 }); }
          if (have) return no('They already have that one.', 409); await run('INSERT INTO gift (id, m, kind, n, why, t, done) VALUES (?, ?, ?, ?, ?, ?, ?)', 'g' + rnd(8), m.id, body.kind, n, what, now, now); await log(me.id, m.id, 'Unlocked gear: ' + what); return say({ ok: 1 });
        }
        const kind = String(body.kind), n = body.n; if (!['points', 'embers', 'auto', 'form'].includes(kind) || !Number.isInteger(n)) return no('Pick what to change.'); if (kind === 'auto' ? ![0, 1].includes(n) : kind === 'form' ? n < 0 || n > 3 : !n || Math.abs(n) > 100000) return no('Check the amount.');
        await run('INSERT INTO gift (id, m, kind, n, why, t) VALUES (?, ?, ?, ?, ?, ?)', 'g' + rnd(8), m.id, kind, n, text(body.why, 60) || 'From Root Strength', now); await log(me.id, m.id, kind === 'auto' ? n ? 'Guardian may evolve again' : 'Guardian stays as it is' : kind === 'form' ? 'Guardian look changed' : (n > 0 ? '+' : '') + n + ' ' + kind); return say({ ok: 1 });
      }
      if (POST('/a/pay')) {
        const what = body.what, n = body.cents, d = String(body.d || today); if (!['month', 'visits', 'tokens', 'passes', 'merch', 'other', 'deposit', 'depositback'].includes(what) || !Number.isInteger(n) || n < 1 || n > 1e7) return no('Check the amount.'); if (!okDay(d) || d > plus(today, 1)) return no('Check the date.');
        const cat = { month: 'member', visits: 'sauna', tokens: 'sauna', passes: 'gym' }[what] || what, q = [], undo = {}, id = 'x' + rnd(8); let c2 = cat;
        if (what === 'month') await monthPaid(m, d, q, undo);
        if (what === 'visits') { const o = await owes(m.id), sum = o.reduce((a, b) => a + b.due * 100, 0); if (!o.length || sum !== n) return no('That doesn\'t match what they owe. Look again.', 409); if (o.every((b) => b.room === 'gym')) c2 = 'gym'; else if (o.some((b) => b.room === 'gym')) { /* a mix is written as two lines, so gym and sauna stay apart in the books */ const gy = o.filter((b) => b.room === 'gym'), gs = gy.reduce((a, b) => a + b.due * 100, 0), t = split(gs, 'gym', d, await books()), i2 = 'x' + rnd(8); q.push(db.prepare(MONEY).bind(i2, d, 'in', 'gym', m.id, gs, t.gst, t.pst, 100, HOW.includes(body.how) ? body.how : 'other', text(body.note, 160), me.id, now, null)); for (const b of gy) q.push(db.prepare('INSERT OR IGNORE INTO paidb VALUES (?, ?)').bind(b.id, i2)); body.cents = n - gs; } for (const b of o) q.push(db.prepare('INSERT OR IGNORE INTO paidb VALUES (?, ?)').bind(b.id, id)); }
        if (['tokens', 'passes'].includes(what)) { const k = body.n; if (!Number.isInteger(k) || k < 1 || k > 50) return no('How many visits?'); undo[what] = k; q.push(db.prepare('UPDATE member SET ' + what + ' = ' + what + ' + ? WHERE id = ?').bind(k, m.id)); }
        const t = split(body.cents, c2, d, await books()); q.push(db.prepare(MONEY).bind(id, d, 'in', c2, m.id, body.cents, t.gst, t.pst, 100, HOW.includes(body.how) ? body.how : 'other', text(body.note, 160), me.id, now, JSON.stringify(undo))); await db.batch(q); await log(me.id, m.id, 'Took a payment of $' + (n / 100).toFixed(2)); return say({ ok: 1 });
      }
      /* ---- making it right: money back on one payment (any amount up to what is left of it), free visits, or a visit they don't have to pay for ----
         A refund is its own line in the books, with a minus, dated today. It carries its share of the GST and PST. One step in the database, so two taps can never give back more than was paid */
      if (POST('/a/refund')) { const r = body.how === 'stripe' ? await cardRefund() : await bookRefund(body); return r.err ? no(r.err, r.s || 409) : say(r); }
      /* money back on a payment made by card online. Everything is checked first, then Stripe sends it, then it is written in the books.
         If Stripe doesn't answer, the same refund is asked again with the same words, so it can never go out twice */
      async function cardRefund() {
        const o = await one("SELECT * FROM orders WHERE id = ? AND m = ? AND st = 'paid' AND ref LIKE 'pi_%'", 'o' + String(body.pay).slice(1), m.id), n = body.cents, k = modeNow(); if (!o) return { err: 'That one wasn\'t paid by card online. Pick another way to give it back.', s: 404 };
        if (k !== (o.test ? 'test' : 'live')) return { err: o.test ? 'That was a practice payment, and Stripe is live now.' : 'Stripe is in practice mode, so it can\'t send real money back.' }; if (!Number.isInteger(n) || n < 1) return { err: 'Check the amount.', s: 400 };
        const total = o.sub + o.gst + o.pst, sent = (await one("SELECT COALESCE(SUM(cents), 0) AS c FROM back WHERE o = ? AND st = 'sent'", o.id)).c, stuck = await one("SELECT * FROM back WHERE o = ? AND st = 'sending'", o.id);
        if (stuck && stuck.cents !== n) return { err: 'A refund of $' + (stuck.cents / 100).toFixed(2) + ' is still being sent. Do that same amount again to finish it.' }; if (sent + n > total) return { err: 'That is more than what is left of this payment ($' + ((total - sent) / 100).toFixed(2) + ').' };
        const how = { pay: body.pay, cents: n, how: 'card', why: body.why, note: body.note, take: body.take === true }; if (how.take && sent + n !== total) return { err: 'Only a full refund can take back what they bought.' }; if (!o.test) { const r = await bookRefund(how, true); if (r.err) return r; }
        const id = stuck ? stuck.id : 'b' + rnd(8); if (!stuck && !await one("INSERT INTO back (id, o, cents, st, t) SELECT ?1, ?2, ?3, 'sending', ?4 WHERE NOT EXISTS (SELECT 1 FROM back WHERE o = ?2 AND st = 'sending') AND (SELECT COALESCE(SUM(cents), 0) FROM back WHERE o = ?2 AND st = 'sent') + ?3 <= ?5 RETURNING id", id, o.id, n, now, total)) return { err: 'Something changed on that payment. Look again.' };
        try { await pay.giveBack(env, o.ref, n, 'refund-' + id); } catch (e) { console.error('refund', e && e.message); if (!e.sure) return { err: 'Stripe didn\'t answer. Press refund again in a minute. It can\'t go out twice.', s: 502 }; await run("UPDATE back SET st = 'failed' WHERE id = ?", id); return { err: 'Stripe said: ' + text(e.message, 200), s: 502 }; }
        await run("UPDATE back SET st = 'sent' WHERE id = ?", id); if (!o.test) { const r = await bookRefund(how); if (how.take && !r.err && shopItem(o.item, '').what === 'month') await stopAuto(m.id); return r.err ? { ok: 1, sent: 1, warn: 'The money was sent, but the books need a look: ' + r.err } : Object.assign(r, { sent: 1 }); }
        if (how.take) { const u = JSON.parse(o.undo || '{}'), q = []; if (u.gift) q.push(db.prepare('DELETE FROM gift WHERE id = ? AND m = ?').bind(u.gift, m.id)); for (const [f, c2] of [['tokens', u.tokens || u.saunas], ['passes', u.passes]]) if (c2) q.push(db.prepare('UPDATE member SET ' + f + ' = MAX(0, ' + f + ' - ?) WHERE id = ?').bind(c2, m.id)); if (u.saunas) q.push(db.prepare('UPDATE free SET n = MAX(0, n - ?) WHERE m = ?').bind(u.saunas, m.id)); if (u.upto !== undefined) { q.push(db.prepare('UPDATE paid SET upto = MIN(upto, ?) WHERE m = ?').bind(today, m.id)); await stopAuto(m.id); } if (q.length) await db.batch(q); }
        await log(me.id, m.id, 'Practice refund of $' + (n / 100).toFixed(2)); return { ok: 1, sent: 1, test: 1 };
      }
      async function bookRefund(body, dry) {
        const no = (err, s) => ({ err, s }), say = (x) => x;
        const n = body.cents, e = await one("SELECT *, (SELECT COALESCE(SUM(-r.cents), 0) FROM money r WHERE r.void IS NULL AND r.cents < 0 AND json_extract(r.undo, '$.of') = money.id) AS back FROM money WHERE id = ? AND m = ? AND kind = 'in' AND void IS NULL AND cents > 0 AND cat NOT IN ('deposit', 'depositback')", String(body.pay), m.id); if (!e) return no('Pick the payment to refund.', 404);
        if (!Number.isInteger(n) || n < 1) return no('Check the amount.'); if (n > e.cents - e.back) return no('That is more than what is left of this payment ($' + ((e.cents - e.back) / 100).toFixed(2) + ').', 409);
        const why = text(body.why, 60) || 'Refund', note = text(why + (text(body.note, 90) ? ': ' + text(body.note, 90) : ''), 160), part = (tax) => Math.round(tax * (e.back + n) / e.cents) - Math.round(tax * e.back / e.cents), id = 'x' + rnd(8), got = JSON.parse(e.undo || '{}'), undo = { of: e.id }, q = [], ok = ' AND EXISTS (SELECT 1 FROM money WHERE id = ?)';
        if (body.take === true) { // also take back what the payment bought. Only with the last of the money
          if (e.back + n !== e.cents) return no('Only a full refund can take back what they bought.', 409);
          for (const k of ['tokens', 'passes']) if (got[k]) { const x = Math.min(got[k], m[k]); if (x) { undo[k] = -x; q.push(db.prepare('UPDATE member SET ' + k + ' = MAX(0, ' + k + ' - ?) WHERE id = ?' + ok).bind(x, m.id, id)); } }
          if (got.upto !== undefined) { if (await one("SELECT id FROM money WHERE m = ? AND cat = 'member' AND cents > COALESCE((SELECT SUM(-r.cents) FROM money r WHERE r.void IS NULL AND r.cents < 0 AND json_extract(r.undo, '$.of') = money.id), 0) AND void IS NULL AND t > ?", m.id, e.t)) return no('They paid for a newer month since. Refund that one first.', 409); const sx = Math.min(got.saunas || 0, m.tokens); if (sx) { undo.saunas = -sx; q.push(db.prepare('UPDATE free SET n = MAX(0, n - ?) WHERE m = ?' + ok).bind(sx, m.id, id)); q.push(db.prepare('UPDATE member SET tokens = MAX(0, tokens - ?) WHERE id = ?' + ok).bind(sx, m.id, id)); } const p = await one('SELECT * FROM paid WHERE m = ?', m.id); if (p) { undo.upto = p.upto; q.push(db.prepare('UPDATE paid SET upto = ? WHERE m = ?' + ok).bind(got.upto && got.upto > today ? got.upto : today < p.upto ? today : p.upto, m.id, id)); } }
        }
        if (got.gift && body.take === true) { q.push(db.prepare('DELETE FROM gift WHERE id = ? AND m = ?' + ok).bind(got.gift, m.id, id)); }
        if (dry) return { ok: 1 };
        q.unshift(db.prepare("INSERT INTO money (id, d, kind, cat, m, cents, gst, pst, biz, how, note, who, t, undo) SELECT ?1, ?2, 'in', ?3, ?4, ?5, ?6, ?7, 100, ?8, ?9, ?10, ?11, ?12 WHERE EXISTS (SELECT 1 FROM money WHERE id = ?13 AND void IS NULL) AND (SELECT COALESCE(SUM(-r.cents), 0) FROM money r WHERE r.void IS NULL AND r.cents < 0 AND json_extract(r.undo, '$.of') = ?13) = ?14").bind(id, today, e.cat, m.id, -n, -part(e.gst), -part(e.pst), HOW.includes(body.how) ? body.how : 'other', note, me.id, now, JSON.stringify(undo), e.id, e.back));
        await db.batch(q); if (!await one('SELECT id FROM money WHERE id = ?', id)) return no('Something changed on that payment. Look again.', 409); await log(me.id, m.id, 'Refunded $' + (n / 100).toFixed(2) + ' (' + why + ')'); return say({ ok: 1, id });
      }
      if (POST('/a/practice')) { // a made-up customer for trying Stripe's pretend cards. Only while Stripe is in practice mode
        if (!boss) return no('Only an Owner can do that.', 403); if (m.role !== 'member') return no('Pick a regular member.', 409); if (modeNow() !== 'test') return no('Stripe isn\'t in practice mode.', 409); const t = await testers();
        if (body.do === 'on' || body.do === 'off') { await setConf('testers', body.do === 'on' ? [...new Set([...t, m.id])].slice(-10) : t.filter((x) => x !== m.id)); if (body.do === 'off') await stopAuto(m.id); await log(me.id, m.id, body.do === 'on' ? 'Is now a practice customer' : 'No longer a practice customer'); return say({ ok: 1 }); }
        if (body.do === 'renew') { const a = await auto(m.id); if (!t.includes(m.id) || !a || !a.test) return no('They need to pick monthly renewal first.', 409); const r = await renew(m.id, true); return r.err ? no(r.err, 409) : say(r); } return no('Pick one.');
      }
      if (POST('/a/credit')) {
        const k = body.kind, n = body.n, why = text(body.why, 60) || 'Making it right'; if (!['tokens', 'passes'].includes(k) || !Number.isInteger(n) || n < 1 || n > 20) return no('Pick 1 to 20 visits.');
        await db.batch([db.prepare('UPDATE member SET ' + k + ' = ' + k + ' + ? WHERE id = ?').bind(n, m.id), db.prepare('INSERT INTO gift (id, m, kind, n, why, t, done) VALUES (?, ?, ?, ?, ?, ?, ?)').bind('g' + rnd(8), m.id, k, n, why, now, now)]); await log(me.id, m.id, 'Gave ' + n + (k === 'tokens' ? ' sauna token' : ' gym visit') + (n > 1 ? 's' : '') + ' (' + why + ')'); return say({ ok: 1 });
      }
      if (POST('/a/waive')) {
        const b = (await owes(m.id)).find((x) => x.id === String(body.booking)); if (!b) return no('That visit is already settled.', 409); const why = text(body.why, 60) || 'Making it right';
        const r = await one("INSERT OR IGNORE INTO paidb VALUES (?, 'waived') RETURNING b", b.id); if (!r) return no('That visit is already settled.', 409); await run('INSERT INTO gift (id, m, kind, n, why, t, done) VALUES (?, ?, ?, ?, ?, ?, ?)', 'g' + rnd(8), m.id, 'waive', b.due, why, now, now); await log(me.id, m.id, 'Let go of $' + b.due + ' for the ' + b.room + ' on ' + b.d + ' (' + why + ')'); return say({ ok: 1 });
      }
      if (POST('/a/approve')) {
        if (m.status !== 'new') return no(name + ' is already approved.', 409); if (!(body.waiver === true && body.idok === true && body.deposit === true)) return no('Tick the waiver, ID and deposit first.');
        await run("UPDATE member SET status = 'ok', since = ?1, waiver = ?1, idok = ?1, deposit = ?1, fob = ?2 WHERE id = ?3", now, text(body.fob, 40), m.id); await run(MONEY, 'x' + rnd(8), today, 'in', 'deposit', m.id, 5000, 0, 0, 100, HOW.includes(body.how) ? body.how : 'cash', 'Fob or card deposit', me.id, now, null); await log(me.id, m.id, 'Approved'); return say({ ok: 1 });
      }
      if (POST('/a/member')) {
        if (can('approve') && (body.plan || body.tier)) await stopAuto(m.id); // a new plan is a new price, so they have to say yes to it themselves
        if (m.role === 'owner' && (body.status || body.plan || body.tier)) return no('That can\'t be changed on an owner account.', 409); const did = [];
        for (const [k, w] of [['plan', 'approve'], ['tier', 'approve'], ['status', 'access'], ['fob', 'fobs'], ['tokens', 'points'], ['passes', 'points']]) if (body[k] !== undefined && !(k === 'status' && body[k] === 'gone' ? boss || m.status === 'new' && can('approve') : can(w))) return no('Your account isn\'t set up for that. Ask Justin or Pam.', 403);
        if (['month', 'payg'].includes(body.plan) && body.plan !== m.plan) { await run('UPDATE member SET plan = ? WHERE id = ?', body.plan, m.id); /* a new monthly plan is due today, not back when they joined */ if (body.plan === 'month') await run('INSERT INTO paid VALUES (?1, ?2, ?3) ON CONFLICT(m) DO UPDATE SET upto = excluded.upto, day = excluded.day WHERE upto < excluded.upto', m.id, today, +today.slice(8)); did.push('Plan: ' + (body.plan === 'month' ? 'monthly' : 'pay as you go')); }
        if (isTier(body.tier) && (body.plan || m.plan) === 'month' && !(m.plan === 'month' && body.tier === await tierOf(m) && await one('SELECT m FROM tier WHERE m = ?', m.id))) { await setTier(m.id, body.tier); did.push('Now on ' + TIERS[body.tier].n); }
        if (['ok', 'hold'].includes(body.status) && m.status !== 'new' && body.status !== m.status) { await run('UPDATE member SET status = ? WHERE id = ?', body.status, m.id); did.push(body.status === 'hold' ? 'Access paused' : 'Access given back'); }
        if (body.status === 'gone') { await db.batch([db.prepare("UPDATE member SET status = 'gone', email = 'gone ' || id, first = 'Former', last = 'member', fob = NULL, pw = '', salt = '' WHERE id = ?").bind(m.id), db.prepare('DELETE FROM sess WHERE m = ?').bind(m.id), db.prepare('DELETE FROM card WHERE m = ?').bind(m.id), db.prepare('DELETE FROM snap WHERE m = ?').bind(m.id), db.prepare('DELETE FROM perm WHERE m = ?').bind(m.id), db.prepare('DELETE FROM auto WHERE m = ?').bind(m.id), db.prepare('DELETE FROM wait WHERE m = ?').bind(m.id), db.prepare('DELETE FROM free WHERE m = ?').bind(m.id), db.prepare('UPDATE booking SET gone = ? WHERE m = ? AND gone = 0 AND s > ?').bind(now, m.id, now)]); did.push('Removed a member'); }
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
