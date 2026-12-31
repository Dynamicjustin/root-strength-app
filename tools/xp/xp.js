/* Root Strength XP rules (agreed 30 Dec 2026). One place for every number.
   Not used by the app yet. It only does sums: give it a list of what a member did and it answers with XP, stats, level and coins.
   No screens, no storage and no clock in here, so the phone and the server can both run it and get the same answer.
   What happened, in any order:  { day: 'YYYY-MM-DD', k: kind, ... }
     strength { id, sets, w, r }   mobility { id, v }   cardio { id, min, dist, walk }
     food {}   plan {}   booking {}   sauna {}   treat {}   plunge {}   habit { id } (a food habit that beat last week) */
(function (root) {
  'use strict';
  var ATTR = ['strength', 'endurance', 'consistency', 'recovery', 'nutrition', 'mobility', 'balance', 'growth'];
  var CFG = {
    step: 25, day: 100, weekCap: 2200,
    days: { strength: 5, endurance: 4, consistency: 5, recovery: 4, mobility: 3, growth: 3 }, // days a week that count
    minSets: 2, cardio: [[10, 25], [20, 50], [30, 100]],
    train: 50, keep: 50, threeDays: 50, sauna: 50, treat: 50, plunge: 25,
    foodDays: 4, foodAll: 25, mobAll: 25, balAll: 25, further: 100, look: 3, // look: beat the best of the last 3 times
    level100: 331000, statMax: 1000, statPow: 0.6, statYears: 10,
    weekMost: { strength: 500, endurance: 400, consistency: 550, recovery: 400, nutrition: 125, mobility: 325, balance: 125, growth: 300 },
    coinWeeks: [2, 2.6, 3.2, 3.8, 4.4, 5, 5.6, 5.88], pine: 130000
  };
  var TREES = ['Birch', 'Poplar', 'Willow', 'Spruce', 'Ash', 'Maple', 'Oak', 'Cedar'];
  function num(d) { var p = d.split('-'); return Math.round(Date.UTC(+p[0], p[1] - 1, +p[2]) / 864e5); }
  function week(d) { return Math.floor((num(d) + 3) / 7); } // Monday to Sunday

  function run(events, c) {
    c = Object.assign({}, CFG, c); var xp = {}, log = [], hist = {}, W = null, D = null, total = 0; ATTR.forEach(function (a) { xp[a] = 0; });
    function newWeek(k) { W = { k: k, n: 0, days: {}, food: {}, train: {}, kinds: {}, walks: 0, bal: 0, once: {}, habits: 0 }; }
    function newDay(d) { D = { d: d, got: {}, once: {}, min: 0 }; }
    /* the only way XP is ever given: checks days a week, the day's 100 and the week's cap */
    function give(a, n, why, free) {
      var per = c.days[a], seen = W.days[a] || (W.days[a] = {});
      if (per && !free) { if (!seen[D.d] && Object.keys(seen).length >= per) return 0; n = Math.min(n, c.day - (D.got[a] || 0)); }
      var left = c.weekCap - W.n, capped = n > left; n = Math.max(0, Math.min(n, left)); if (n <= 0) { if (capped) log.push({ day: D.d, a: a, n: 0, why: why, full: 1 }); return 0; }
      if (per && !free) { seen[D.d] = 1; D.got[a] = (D.got[a] || 0) + n; } W.n += n; xp[a] += n; total += n; log.push({ day: D.d, a: a, n: n, why: why }); return n;
    }
    function once(k, box) { if (box[k]) return false; return (box[k] = 1); }
    function beat(id, now, better) { var h = hist[id] || (hist[id] = []), won = h.length > 0 && h.slice(-c.look).every(function (o) { return better(now, o); }); h.push(now); if (h.length > 9) h.shift(); return won; }
    function trained() {
      if (once('train', D.once)) give('consistency', c.train, 'Trained today');
      W.train[D.d] = 1; if (Object.keys(W.train).length >= 3 && once('three', W.once)) give('consistency', c.threeDays, 'Trained 3 days this week', true);
    }
    function moved(id, why) { if (!once('m:' + id, D.once)) return; give('mobility', c.step, why); W.mob = W.mob || {}; W.mob[D.d] = 1; if (Object.keys(W.mob).length >= 3 && once('mob3', W.once)) give('mobility', c.mobAll, 'Moved well 3 days this week', true); }
    /* a walk fills one empty box out of Endurance and Mobility, never both */
    function balance() {
      var n = Object.keys(W.kinds).length, gap = (W.kinds.endurance ? 0 : 1) + (W.kinds.mobility ? 0 : 1); n += Math.min(W.walks, gap);
      while (W.bal < n) { W.bal++; give('balance', W.bal > 4 ? c.balAll : c.step, W.bal > 4 ? 'All five in one week' : W.bal + ' of 4 different things this week'); }
    }
    var F = {
      strength: function (e) {
        if ((e.sets || 0) < c.minSets) return; var up = beat('s:' + e.id, { w: +e.w || 0, r: +e.r || 0 }, function (a, b) { return a.w > b.w || (a.w === b.w && a.r > b.r); });
        if (once('s:' + e.id, D.once)) give('strength', c.step, 'Exercise finished'); W.kinds.strength = 1; trained(); if (up && once('g:' + e.id, D.once)) give('growth', c.step, 'More weight or reps than last time');
      },
      cardio: function (e) {
        var m = +e.min || 0; if (m <= 0) return; var was = D.min; D.min += m; var at = function (x) { var v = 0; c.cardio.forEach(function (q) { if (x >= q[0]) v = q[1]; }); return v; }, n = at(D.min) - at(was);
        var up = m >= 10 && beat('c:' + e.id, { m: m, d: +e.dist || 0 }, function (a, b) { return a.m > b.m || (a.d > 0 && b.d > 0 && a.d > b.d); });
        if (n > 0) give('endurance', n, Math.floor(D.min) + ' minutes of cardio'); if (D.min >= 10) trained();
        if (m >= 10) { if (e.walk) { if (once('walkday', D.once)) W.walks++; moved('walk', 'A walk'); } else W.kinds.endurance = 1; }
        if (up && once('gc', D.once)) give('growth', c.further, 'Further or longer than last time');
      },
      mobility: function (e) { var v = +e.v || 0, up = v > 0 && beat('m:' + e.id, { v: v }, function (a, b) { return a.v > b.v; }); moved(e.id, 'Mobility move'); W.kinds.mobility = 1; trained(); if (up && once('g:' + e.id, D.once)) give('growth', c.step, 'Moved better than last time'); },
      food: function () { if (!once(D.d, W.food)) return; var n = Object.keys(W.food).length; if (n <= c.foodDays) give('nutrition', c.step, 'Food logged'); if (n === 7) give('nutrition', c.foodAll, 'Food logged all 7 days'); W.kinds.nutrition = 1; },
      plan: function () { if (once('keep', D.once)) give('consistency', c.keep, 'Kept your plan'); }, booking: function () { if (once('keep', D.once)) give('consistency', c.keep, 'Kept your booking'); },
      sauna: function () { if (once('sauna', D.once)) give('recovery', c.sauna, 'Sauna'); W.kinds.recovery = 1; }, treat: function () { if (once('treat', D.once)) give('recovery', c.treat, 'Treatment visit'); W.kinds.recovery = 1; },
      plunge: function () { if (once('plunge', D.once)) give('recovery', c.plunge, 'Cold plunge'); W.kinds.recovery = 1; },
      habit: function (e) { if (W.habits < 4 && once('h:' + e.id, W.once)) { W.habits++; give('growth', c.step, 'Food habit beat last week'); } }
    };
    events.map(function (e, i) { return [e, i]; }).sort(function (a, b) { return a[0].day < b[0].day ? -1 : a[0].day > b[0].day ? 1 : a[1] - b[1]; }).forEach(function (q) {
      var e = q[0], k = week(e.day); if (!F[e.k]) return; if (!W || W.k !== k) newWeek(k); if (!D || D.d !== e.day) newDay(e.day); F[e.k](e); balance();
    });
    return { xp: xp, total: total, log: log, week: W ? W.n : 0, bar: D ? D.got : {}, card: card(xp, total, c) };
  }

  /* ---- level 1 to 100, stats to 1,000, 64 coins, then the Pine: all from the same XP ---- */
  var cum = [0]; for (var l = 0; l < 100; l++) cum.push(cum[l] + (l < 20 ? 0.9 + 0.35 * l / 19 : l < 45 ? 1.2 + 0.03 * (l - 20) / 24 : l < 75 ? 1.3 + 2.6 * (l - 45) / 29 : 3.9 + 2.6 * (l - 75) / 24));
  function level(total, c) { c = c || CFG; var i = 0; while (i < 100 && total >= Math.round(cum[i + 1] / cum[100] * c.level100)) i++; return i; }
  function stat(a, x, c) { c = c || CFG; return Math.min(c.statMax, c.statMax * Math.pow(Math.max(0, x) / (c.weekMost[a] * 52.18 * c.statYears), c.statPow)); }
  function coins(total, c) {
    c = c || CFG; var sum = c.coinWeeks.reduce(function (a, b) { return a + b * 8; }, 0), at = 0, n = 0, need = 0;
    for (; n < 64; n++) { need = c.coinWeeks[n >> 3] / sum * c.level100; if (total < Math.round(at + need)) break; at += need; }
    return { done: n, stamps: n >> 3, crown: n >= 64, tree: n < 64 ? TREES[n % 8] : 'Pine', prestige: Math.min(8, (n >> 3) + 1), into: Math.round(n < 64 ? total - at : 0), need: Math.round(n < 64 ? need : 0), pct: n < 64 ? Math.max(0, (total - at) / need) : 1 };
  }
  function card(xp, total, c) {
    var s = {}, p = 0, k = coins(total, c), past = Math.max(0, total - c.level100); ATTR.forEach(function (a) { s[a] = stat(a, xp[a], c); p += Math.floor(s[a]); });
    return { level: level(total, c), stats: s, power: p, coins: k, pine: k.crown ? { pct: Math.min(1, past / c.pine), grown: past >= c.pine } : null };
  }
  var X = { ATTR: ATTR, CFG: CFG, TREES: TREES, run: run, level: level, stat: stat, coins: coins, card: card, week: week };
  if (typeof module !== 'undefined' && module.exports) module.exports = X; else root.RS_XP = X;
})(typeof window !== 'undefined' ? window : this);
