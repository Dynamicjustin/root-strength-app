/* Root Strength bookings: opening hours, spots, who booked what, and how each visit is paid for.
   Two ways to run: with the members server on (account.js, RS_A.on), the server decides everything and this file shows its answers.
   With it off, bookings are saved on this device only, as a trial.
   A booking is { id, m: member id, room, d: 'YYYY-MM-DD', at: minutes after midnight, len: minutes, how: plan|pass|token|pay, due: dollars, t: when it was made }. */
(function () {
  'use strict';
  var S = window.RS_S, A = window.RS_A || { on: false };
  function person() { return A.on ? A.me() : S.me(); }
  function today() { return A.on ? A.today() : S.day(); }
  function clockNow() { return A.on ? A.now() : Date.now(); }
  /* The gym's own hours (Dec 2026): 7 AM to 10 PM daily. The day is in two parts, split at 3:30 PM: len is the booking length before it, len2 after.
     Prices are still samples. The owner can change everything in Admin. Raise v when these change, so older saved settings don't hide them. */
  var START = {
    v: 3, open: 420, close: 1320, split: 930, days: [0, 1, 2, 3, 4, 5, 6], shut: [], ahead: 14, cancel: 120, rule: { month: 10, payg: 7, paygEve: 2, evePeak: 4, eveMonth: 3, saunas: 3, guest: 0, add: 0, long: 0, longPrice: 0, popPeak: 3, popOther: 2, capEve: 10, capSauna: 15, capSaunaPeak: 5 },
    gym: { len: 90, len2: 75, gap: 0, spots: 2, early: 10, price: 20, member: 0 }, sauna: { len: 45, len2: 35, gap: 0, spots: 1, early: 0, price: 35, member: 25 }, pack: { n: 5, price: 80 }
  };
  var ROOMS = { gym: { n: 'Gym', c: '#4CB8FF' }, sauna: { n: 'Sauna', c: '#FF8A2A' } };
  var LATE = 15; // minutes after the start that someone can still book the time that's already running
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function saved() { var s = S.read('bookCfg', null); return s && s.v === START.v ? s : null; }
  function cfg() { if (A.on) return copy(A.cfg() || START); var c = copy(START), s = saved() || {}; Object.keys(s).forEach(function (k) { if (c[k] && typeof c[k] === 'object' && !Array.isArray(c[k])) Object.assign(c[k], s[k]); else c[k] = s[k]; }); return c; }
  function setCfg(f) { if (A.on) { var n = null; if (f) { n = cfg(); f(n); } return A.saveCfg(n); } if (!f) return S.write('bookCfg', null); var c = cfg(); f(c); S.write('bookCfg', c); }
  function isSample() { return !A.on && !saved(); }
  function all() { return A.on ? A.bookings() : S.read('bookings', []); }
  function save(a) { var old = S.day(Date.now() - 60 * 864e5); S.write('bookings', a.filter(function (b) { return b.d >= old; })); }

  /* ---- time ---- */
  function date(d, at) { var p = d.split('-'); return new Date(+p[0], p[1] - 1, +p[2], 0, at || 0); }
  function add(d, n) { var x = date(d); x.setDate(x.getDate() + n); return S.day(x); }
  function clock(at) { var h = Math.floor(at / 60) % 24, m = at % 60; return ((h + 11) % 12 + 1) + ':' + ('0' + m).slice(-2) + (h < 12 ? ' AM' : ' PM'); }
  function span(b) { var a = clock(b.at), z = clock(b.at + b.len); return (a.slice(-2) === z.slice(-2) ? a.slice(0, -3) : a) + ' to ' + z; }
  function dayName(d) { var t = today(); return d === t ? 'Today' : d === add(t, 1) ? 'Tomorrow' : date(d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); }
  function starts(b) { return A.on ? A.real(b.d, b.at) : date(b.d, b.at).getTime(); }
  function ends(b) { return A.on ? A.real(b.d, b.at + b.len) : date(b.d, b.at + b.len).getTime(); }

  /* ---- the calendar ---- */
  function isOpen(d) { var c = cfg(); return c.days.indexOf(date(d).getDay()) >= 0 && c.shut.indexOf(d) < 0; }
  function days() { var c = cfg(), out = [], t = today(); for (var i = 0; i < c.ahead; i++) { var d = add(t, i), x = date(d); out.push({ d: d, open: isOpen(d), wd: i ? x.toLocaleDateString('en-US', { weekday: 'short' }) : 'Today', n: x.getDate(), mon: x.toLocaleDateString('en-US', { month: 'short' }) }); } return out; }
  function at(room, d) { return all().filter(function (b) { return b.room === room && b.d === d; }); }
  function hits(b, s, len) { return b.at < s + len && s < b.at + b.len; }
  /* their own gym booking that a sauna at this time could be added to: during it, or right after. One sauna for each gym visit */
  function gymWith(d, s) { var r = A.on && A.rules(), l = r && r.add ? mine() : []; return l.filter(function (b) { return b.room === 'gym' && b.d === d && !b.out && s >= b.at && s - b.at - b.len <= 15 && !l.some(function (x) { return x.add === b.id; }); })[0] || null; }
  function slots(room, d) {
    var c = cfg(), r = c[room], out = [], bs = at(room, d), me = person();
    if (!r || !isOpen(d) || r.len < 5 || r.len2 < 5) return out;
    var cut = Math.max(c.open, Math.min(c.split, c.close));
    var x = A.on && A.rules(), long = room === 'sauna' && x && x.long;
    [[c.open, cut, r.len, r.gap], [cut, c.close, r.len2, r.gap2 != null ? r.gap2 : r.gap]].forEach(function (part, i) { for (var s = part[0]; s + part[2] <= part[1]; s += part[2] + part[3]) {
      if (long && i && !gymWith(d, s)) { if ((s - cut) % 60 === 0) one(s, long); } else one(s, part[2]); // in the evening, a sauna on its own is longer and starts on the hour
    } });
    return out;
    function one(s, len) {
      // the busiest moment inside the slot counts, so changing the slot length later can't overfill a room
      var inside = bs.filter(function (b) { return hits(b, s, len); }), most = 0;
      inside.forEach(function (x) { var p = Math.max(x.at, s); most = Math.max(most, inside.filter(function (b) { return b.at <= p && p < b.at + b.len; }).length); });
      out.push({ at: s, len: len, t: clock(s), left: Math.max(0, r.spots - most), spots: r.spots, past: starts({ d: d, at: s + Math.min(LATE, len) }) <= clockNow(), mine: !!me && inside.some(function (b) { return b.m === me.id; }) });
    }
  }

  /* ---- who books first ---- the server decides. This only explains it before they tap. '' = they may book it */
  function weekday(d) { var w = date(d).getDay(); return w > 0 && w < 6; }
  function monday(d) { return add(d, -((date(d).getDay() + 6) % 7)); }
  function why(room, d, s) {
    var r = A.on && A.rules(), t = today(), m = person(); if (!r || !m || d === t) return ''; var g = room === 'gym', eve = g && s >= r.split, mo = g ? m.gym : monthly(m), wk = weekday(d), n = g && r.gymAhead || r.ahead;
    function opens(n) { return dayName(add(d, 1 - n)); }
    if (d >= add(t, n)) return { s: mo ? 'Peak first' : 'Members first', t: (mo ? 'Peak members can book this day now. It opens for you ' : 'Monthly members can book this day now. It opens for you ') + opens(n) + '.', up: 1 };
    if (g && !eve && wk && r.dayAhead && d >= add(t, r.dayAhead)) return { s: 'Day first', t: 'Day members book weekday mornings and afternoons first. It opens for you ' + opens(r.dayAhead) + '.', up: 0 };
    if (eve && r.wk && wk) return { s: 'Evening plan', t: 'Weekday evenings are for Evening members. If it\'s still open that day, you can book it then.', up: 1 };
    if (eve && !r.wk && d >= add(t, r.eveAhead)) return { s: 'Members first', t: 'Evening gym times go to monthly members first. What\'s left on this day opens for you ' + opens(r.eveAhead) + '.', up: 1 };
    if (g && r.popMax && wk && s >= 1020 && s < 1200 && (r.pops[monday(d)] || 0) >= r.popMax) return { s: 'Your limit', t: 'You have all ' + r.popMax + ' of your 5, 6 and 7 PM visits booked for that week. Other times are open, and so is anything still free on the day.', up: m.tier === 'evep' ? 0 : 1 };
    if (eve && r.eveMax && (r.eves[monday(d)] || 0) >= r.eveMax) return { s: 'Your limit', t: 'You have all ' + r.eveMax + ' of your evening gym visits booked for that week. Daytime is open, and so is anything still free on the day.', up: m.tier !== 'peak' ? 1 : 0 };
    if (room === 'sauna' && r.saunas && mine().filter(function (b) { return b.room === 'sauna' && !b.out && ends(b) > clockNow(); }).length >= r.saunas) return { s: 'Your limit', t: 'You can have ' + r.saunas + ' saunas booked at a time. Once you\'ve used one, you can book the next.', up: 0 };
    return '';
  }
  /* "Evening gym visits that week: 2 of 4" */
  function eves(d) { var r = A.on && A.rules(); if (r && r.popMax) return '5, 6 and 7 PM visits booked that week: ' + Math.min(r.popMax, r.pops[monday(d)] || 0) + ' of ' + r.popMax + '.'; return r && r.eveMax ? 'Evening gym visits booked that week: ' + Math.min(r.eveMax, r.eves[monday(d)] || 0) + ' of ' + r.eveMax + '. Evening starts at ' + clock(r.split) + '.' : ''; }

  /* ---- paying ---- */
  function monthly(m) { return !!m && (m.monthly != null ? m.monthly : !!m.plan); }
  /* how this visit would be covered: the monthly plan, something they already have, or money */
  function cost(m, room, d, s) {
    var r = cfg()[room], mo = monthly(m), money = room === 'sauna' && A.on && m && m.sauna != null ? m.sauna : (room === 'gym' && m && m.gym != null ? m.gym : mo) ? r.member : r.price, x = A.on && A.rules(), add = room === 'sauna' && d && s != null && gymWith(d, s);
    var late = room === 'sauna' && x && d && weekday(d) && s >= x.split, tk = m ? m.tokens - (late ? x.free || 0 : 0) : 0; if (late && mo && x.evePrice) money = x.evePrice; // the saunas that come with a Day plan are for daytime and weekends
    if (add) money = Math.min(money, x.add); else if (room === 'sauna' && x && x.long && x.longPrice && !mo && s >= x.split) money = x.longPrice;
    if (room === 'gym' && (m && m.gym != null ? m.gym : mo)) return { how: 'plan', due: 0, say: 'Included in your monthly membership' };
    if (room === 'gym' && m && m.passes > 0) return { how: 'pass', due: 0, say: 'Uses 1 of your ' + S.say('passes', m.passes) };
    if (room === 'sauna' && m && tk > 0) return { how: 'token', due: 0, say: 'Uses 1 of your ' + S.say('tokens', tk) };
    return money ? { how: 'pay', due: money, say: '$' + money + (add ? ' to add it to your gym visit' : room === 'sauna' && mo ? (late && x.evePrice ? '. Your included saunas are for daytime and weekends' : m.tier === 'peak' || m.tier === 'evep' ? ' Peak price' : ' member price') : room === 'gym' ? ' drop-in' : ' for one visit') } : { how: 'plan', due: 0, say: 'Free' };
  }
  var KIND = { pass: 'passes', token: 'tokens' };

  function book(room, d, s) {
    var m = S.me(), c = cfg();
    if (!m) return { err: 'Sign in first.' };
    if (m.hold) return { err: 'Your access is paused. Please talk to the Root Strength team.' };
    if (d < S.day() || d >= add(S.day(), c.ahead)) return { err: 'That day can\'t be booked yet.' };
    var q = slots(room, d).filter(function (x) { return x.at === s; })[0];
    if (!q) return { err: 'We\'re closed then. Pick another time.' };
    if (q.past) return { err: 'That time has already passed.' };
    if (q.mine) return { err: 'You already have the ' + room + ' booked then.' };
    if (!q.left) return { err: 'Someone just took the last spot. Pick another time.' };
    var p = cost(m, room), b = { id: 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), m: m.id, room: room, d: d, at: s, len: q.len, how: p.how, due: p.due, t: Date.now() };
    save(all().concat([b]));
    if (KIND[p.how]) S.give(m.id, KIND[p.how], -1, ROOMS[room].n + ' booking', 'app');
    return { ok: b };
  }
  /* a member gets their pass or token back if they cancel in time. Staff cancelling always gives it back. */
  function inTime(b) { return starts(b) - clockNow() >= cfg().cancel * 6e4; }
  function cancel(id, staff) {
    var b = all().filter(function (x) { return x.id === id; })[0], me = S.me(); if (!b) return null;
    if (!staff && (!me || b.m !== me.id || starts(b) <= Date.now())) return null;
    var back = !!KIND[b.how] && (staff || inTime(b)); save(all().filter(function (x) { return x.id !== id; }));
    if (back) S.give(b.m, KIND[b.how], 1, ROOMS[b.room].n + ' booking cancelled', 'app');
    return { back: back, b: b };
  }
  function byTime(a, b) { return starts(a) - starts(b); }
  function mine() { var m = person(); return m ? all().filter(function (b) { return b.m === m.id && (ends(b) > clockNow() || A.on && b.came && !b.out); }).sort(byTime) : []; }
  function onDay(d) { return all().filter(function (b) { return b.d === d; }).sort(byTime); }
  /* true from a few minutes before the booking until it ends: the times the door should let them in */
  function doorOpen(b) { if (A.on) return !!b.door; return Date.now() >= starts(b) - cfg()[b.room].early * 6e4 && Date.now() < ends(b); }
  /* what the screens call: the answer comes back the same way with or without the server */
  function guestPrice(room) { var r = A.on && A.rules(); return room === 'sauna' && r && r.guest || 0; } // dollars for a second person, 0 = not offered
  function reserve(room, d, s, two) { return A.on ? A.post('/book', { room: room, d: d, at: s, guest: !!two }) : Promise.resolve(book(room, d, s)); }
  function release(id, staff) { return A.on ? A.post(staff ? '/a/cancel' : '/cancel', { id: id }) : Promise.resolve(cancel(id, staff)); }
  window.RS_B = { gymWith: gymWith, guestPrice: guestPrice, why: why, eves: eves, person: person, today: today, now: clockNow, reserve: reserve, release: release, START: START, ROOMS: ROOMS, cfg: cfg, setCfg: setCfg, isSample: isSample, all: all, date: date, add: add, clock: clock, span: span, dayName: dayName, starts: starts, ends: ends, isOpen: isOpen, days: days, slots: slots, monthly: monthly, cost: cost, book: book, inTime: inTime, cancel: cancel, mine: mine, onDay: onDay, doorOpen: doorOpen };
})();
