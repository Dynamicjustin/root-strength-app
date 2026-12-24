/* Practice mode for the phone on the website: open the app with ?demo=1.
   Nothing is saved and nothing already on the device is read or changed: storage is swapped for a scratch pad that is gone when the page closes. */
(function () {
  'use strict';
  if (!/[?&]demo=1(&|$)/.test(location.search)) return;
  function pad() { var m = new Map(); return { getItem: function (k) { return m.has(String(k)) ? m.get(String(k)) : null; }, setItem: function (k, v) { m.set(String(k), String(v)); }, removeItem: function (k) { m.delete(String(k)); }, clear: function () { m.clear(); }, key: function (i) { return Array.from(m.keys())[i] || null; }, get length() { return m.size; } }; }
  try {
    var a = pad(), b = pad();
    Object.defineProperty(window, 'localStorage', { value: a, configurable: true }); Object.defineProperty(window, 'sessionStorage', { value: b, configurable: true });
    if (window.localStorage !== a || window.sessionStorage !== b) throw 0;
  } catch (e) { document.documentElement.innerHTML = '<body style="background:#08090B;color:#F2F3F5;font:16px sans-serif;padding:80px 24px">The practice app can\'t open in this browser.</body>'; throw new Error('demo storage'); }
  var css = document.createElement('style'); css.textContent = 'a[href^="Admin"],#rs-install{display:none!important}'; document.head.appendChild(css);
  var GO = ['Main', 'Library', 'Nutrition', 'Sauna', 'Rewards', 'Guardians', 'Market', 'Community', 'Stats', 'Avatar'];
  function tell(o) { if (window.parent !== window) window.parent.postMessage(o, '*'); } // only says which screen is open
  window.RS_DEMO = {
    seed: function () {
      var S = window.RS_S, F = window.RS_F, ago = function (n) { return S.day(Date.now() - n * 864e5); }, m = S.join('Alex', 'Demo', 'alex');
      S.patch(m.id, function (x) {
        x.joined = new Date(Date.now() - 96 * 864e5).toISOString(); x.points = 1690; x.tokens = 3; x.passes = 1; x.workouts = 31; x.paid = true; x.plan = 'Growth membership'; x.program = 'ppl'; x.next = { ppl: 1 };
        x.days = [0, 1, 3, 4, 6, 8, 10, 11, 13, 15, 17, 18, 20, 22, 24, 25, 27, 29, 31, 34].map(ago);
        var up = function (w, step, r, n, gap) { return [5, 4, 3, 2, 1].map(function (k) { return { d: ago(k * 7 - 4 + gap), sets: Array.apply(null, Array(n)).map(function () { return { w: w - (k - 1) * step, r: r }; }) }; }); };
        x.hist = { 'flat-bench': up(135, 5, 8, 4, 0), 'incline-bench': up(105, 5, 10, 3, 0), 'overhead-press': up(75, 5, 8, 3, 0), 'deadlift': up(225, 10, 5, 3, 1), 'bent-row': up(115, 5, 8, 4, 1), 'squat': up(185, 10, 6, 4, 3) };
        x.log = [[3, 10, 'Workout logged'], [3, 25, 'Personal best: Flat Barbell Bench Press'], [5, 10, 'Workout logged'], [7, 60, '4 visits in a week']].map(function (l) { return { t: Date.now() - l[0] * 864e5, kind: 'points', n: l[1], why: l[2], by: 'app', seen: true }; });
      });
      S.signIn(m.id); // shows the right joining date
      window.RS_G.create(0, 'Oakley'); S.setPath('guardian'); S.keep(); if (window.RS_R) { var R = window.RS_R; R.edit(function (q) { R.PATHS.forEach(function (p) { q.xp[p.k] = Math.ceil(R.cum()[24] * p.share) + 40; }); }); R.sync(); var gd = S.read('guardian', null); if (gd) { gd.form = 1; S.write('guardian', gd); } }
      try {
        F.setGoals({ k: 2400, p: 160, c: 260, f: 75 });
        // calories, protein, carbs, fat, fibre, sugars, saturated, trans, cholesterol, sodium, potassium, calcium, iron
        var B = [['b', 'Oatmeal with berries', [340, 12, 58, 7, 9, 12, 1.2, 0, 0, 120, 420, 80, 3.6]], ['b', 'Scrambled eggs (3)', [270, 19, 3, 20, 0, 2, 6, 0, 560, 420, 210, 90, 2.4]], ['l', 'Chicken rice bowl', [620, 48, 68, 16, 7, 6, 3.5, 0, 120, 780, 760, 70, 3.1]], ['x', 'Protein shake', [180, 30, 8, 3, 1, 4, 1, 0, 35, 190, 320, 220, 1.1]]];
        [0, 1, 2, 4, 5].forEach(function (n) { B.forEach(function (f, i) { if (n !== 0 || i < 3) F.quick(ago(n), f[0], f[1], f[2].slice()); }); }); F.water(ago(0), 4);
      } catch (e) {}
      if (!location.hash) history.replaceState(null, '', '#Main');
      window.addEventListener('message', function (e) { var d = e.data; if (e.source === window.parent && d && d.rs === 'go' && GO.indexOf(d.to) >= 0) location.hash = d.to; });
      var at = function () { if (/^#Admin/.test(location.hash)) location.hash = 'Main'; else tell({ rs: 'at', to: location.hash.slice(1) || 'Main' }); };
      window.addEventListener('hashchange', at); window.addEventListener('load', function () { setTimeout(function () { tell({ rs: 'ready' }); at(); }, 300); });
    }
  };
})();
