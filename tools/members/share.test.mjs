/* Sam and Tim share the gym hour and swap the sauna halfway: what their fobs do, minute by minute.
   node --experimental-sqlite tools/members/share.test.mjs [an older worker.js, to prove nothing else changed for the doors] */
import * as N from './worker.js';
let bad = 0; const ok = (n, a, b = true) => { const g = JSON.stringify(a) === JSON.stringify(b); if (!g) bad++; console.log(g ? 'ok   ' : 'WRONG', n, g ? '' : JSON.stringify(a) + ' not ' + JSON.stringify(b)); };
const MIN = 6e4, d = '2027-01-11', c = JSON.parse(JSON.stringify({ gym: { len: 55, len2: 55, gap: 5, spots: 2, early: 5 }, sauna: { len: 25, len2: 25, gap: 5, spots: 1, early: 0 } })), at = (h, m = 0) => N.real(d, h * 60 + m); let i = 0;
const B = (m, room, h, mi, len) => ({ id: 'b' + ++i, m, room, d, at: h * 60 + mi, len, s: at(h, mi), z: at(h, mi) + len * MIN, t: i, gone: 0, came: null, out: null });
const tg = B('tim', 'gym', 7, 0, 55), ts = B('tim', 'sauna', 7, 0, 25), sg = B('sam', 'gym', 7, 0, 55), ss = B('sam', 'sauna', 7, 30, 25), pool = [tg, ts, sg, ss], look = (m, h, mi) => { const now = at(h, mi), p = N.pass(pool.filter((b) => b.m === m), pool, c, now, now); return p && p.on ? p.doors.join('+') : 'off'; }, until = (m, h, mi) => { const now = at(h, mi), p = N.pass(pool.filter((b) => b.m === m), pool, c, now, now); return p && new Date(p.z - 5 * 36e5).toISOString().slice(11, 16); };
ok('6:50, too early', [look('tim', 6, 50), look('sam', 6, 50)], ['off', 'off']); ok('handed over ahead, good for the whole visit if the internet drops', [until('tim', 6, 50), until('sam', 6, 50)], ['07:55', '07:55']); ok('6:56, both can come in', [look('tim', 6, 56), look('sam', 6, 56)], ['front', 'front']);
ok('7:05, Tim has the sauna, Sam has the gym', [look('tim', 7, 5), look('sam', 7, 5)], ['front+sauna', 'front']); ts.came = at(7, 2);
ok('7:27, Tim is still in there: Sam stays out', [look('tim', 7, 27), look('sam', 7, 27)], ['front', 'front']); ok('7:31, still not out: Sam waits', look('sam', 7, 31), 'front'); ts.out = at(7, 32); ok('7:33, Tim tapped I\'m out: Sam may go in, Tim is back in the gym', [look('sam', 7, 33), look('tim', 7, 33)], ['front+sauna', 'front']); ss.came = at(7, 34);
ok('7:56, sauna over, gym over', [look('sam', 7, 56), look('tim', 7, 56)], ['off', 'off']);
if (process.argv[2]) { // the same answers as before for every schedule that was possible before (nobody in two rooms at once)
  const O = await import(process.argv[2]); let n = 0, diff = 0; const rnd = (k) => Math.floor(Math.random() * k);
  for (let t = 0; t < 20000; t++) { const p = [], cc = { gym: { early: rnd(3) * 5, gap: rnd(3) * 5, spots: 2 }, sauna: { early: 0, gap: rnd(3) * 5, spots: 1 } }; for (const m of ['a', 'b', 'c']) { let h = 7 * 60 + rnd(6) * 15; for (let k = 0; k < 1 + rnd(4); k++) { const len = [25, 40, 55, 75, 90][rnd(5)], b = B(m, rnd(2) ? 'gym' : 'sauna', 0, h, len); if (rnd(4) === 0) b.came = b.s + rnd(20) * MIN; if (rnd(5) === 0) b.out = b.s + rnd(len) * MIN; if (rnd(12) === 0) b.gone = 1; p.push(b); h += len + rnd(4) * 15; } }
    for (let q = 0; q < 6; q++) { const now = at(6) + rnd(700) * MIN, ch = rnd(3) ? now - rnd(40) * MIN : null; for (const m of ['a', 'b', 'c']) { n++; if (JSON.stringify(N.pass(p.filter((b) => b.m === m), p, cc, now, ch)) !== JSON.stringify(O.pass(p.filter((b) => b.m === m), p, cc, now, ch))) diff++; } } }
  ok(n + ' door answers on made-up days, different from before', diff, 0);
}
console.log(bad ? bad + ' WRONG' : 'ALL GOOD');
