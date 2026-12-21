/* Root Strength: the finish-a-workout celebration. Tree roots at the bottom of the screen light up and blue frost climbs them. */
(function () {
  'use strict';
  function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  /* opts: { from, to (0..1 frost height), base (0..1 of the height where the roots begin), onReveal } */
  function mount(cv, opts) {
    var x = cv.getContext('2d'), W = 0, H = 0, d = 1, S = [], wood, ice, tmp, P = [], T = 0, last = 0, raf = 0, dead = false, shown = false;
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, B = still ? 0 : 1900;
    function build() {
      d = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return false; cv.width = W * d; cv.height = H * d;
      var R = rng(11), y0 = H * opts.base; S = [];
      function root(px, py, a, len, w, dep) {
        var n = 7, pts = [[px, py]], ca = a, sag = (R() - 0.5) * 0.24;
        for (var i = 0; i < n; i++) { ca += sag + (R() - 0.5) * 0.34; ca += (Math.PI / 2 - ca) * 0.05; px += Math.cos(ca) * len / n; py += Math.sin(ca) * len / n; pts.push([px, py]); if (py > H + 30) break; }
        S.push({ p: pts, w: w, e: w * 0.5 });
        if (dep <= 0 || py > H + 10) return;
        var k = dep > 2 ? 3 : 2; for (var j = 0; j < k; j++) root(px, py, ca + (j - (k - 1) / 2) * (0.62 + R() * 0.4) + (R() - 0.5) * 0.25, len * (0.66 + R() * 0.2), w * 0.56, dep - 1);
        if (dep > 1) { var m = pts[3]; root(m[0], m[1], ca + (R() < 0.5 ? -1 : 1) * (0.8 + R() * 0.4), len * 0.55, w * 0.4, dep - 2); }
      }
      var U = W / 390; [[2.72, 1.12], [2.3, 1], [1.9, 0.9], [1.57, 0.85], [1.24, 0.9], [0.84, 1], [0.42, 1.12]].forEach(function (q, i) { root(W / 2 + (i - 3) * 13 * U, y0 + Math.abs(i - 3) * 2, q[0], H * 0.17 * q[1], (24 - Math.abs(i - 3) * 2.2) * U, 4); });
      wood = mk(cv.width, cv.height); ice = mk(cv.width, cv.height); tmp = mk(cv.width, cv.height);
      var w = wood.getContext('2d'), c = ice.getContext('2d'); [w, c].forEach(function (q) { q.setTransform(d, 0, 0, d, 0, 0); q.lineCap = q.lineJoin = 'round'; });
      function stroke(q, s, k, dx, dy) { for (var i = 0; i < s.p.length - 1; i++) { var t = i / (s.p.length - 1); q.lineWidth = Math.max(0.6, (s.w + (s.e - s.w) * t) * k); q.beginPath(); q.moveTo(s.p[i][0] + (dx || 0), s.p[i][1] + (dy || 0)); q.lineTo(s.p[i + 1][0] + (dx || 0), s.p[i + 1][1] + (dy || 0)); q.stroke(); } }
      S.forEach(function (s) { w.strokeStyle = '#0d0705'; stroke(w, s, 1.16); }); S.forEach(function (s) { w.strokeStyle = '#3a2417'; stroke(w, s, 1); }); S.forEach(function (s) { w.strokeStyle = 'rgba(150,96,58,.55)'; stroke(w, s, 0.32, -s.w * 0.2, -s.w * 0.12); });
      S.forEach(function (s) { w.strokeStyle = 'rgba(20,10,6,.6)'; stroke(w, s, 0.12, s.w * 0.16, s.w * 0.1); });
      c.shadowColor = '#1f8fff'; c.shadowBlur = 26 * d; S.forEach(function (s) { c.strokeStyle = '#1670d8'; stroke(c, s, 1.12); }); c.shadowBlur = 0;
      S.forEach(function (s) { c.strokeStyle = '#4fb4ff'; stroke(c, s, 0.72); }); S.forEach(function (s) { c.strokeStyle = 'rgba(232,248,255,.95)'; stroke(c, s, 0.24, -s.w * 0.14, -s.w * 0.1); });
      // frost feathers growing off the bark
      S.forEach(function (s) { for (var i = 1; i < s.p.length; i++) { var a = s.p[i - 1], b = s.p[i], an = Math.atan2(b[1] - a[1], b[0] - a[0]), n = s.w > 5 ? 3 : 1; for (var k = 0; k < n; k++) { var t = R(), px = a[0] + (b[0] - a[0]) * t, py = a[1] + (b[1] - a[1]) * t, sd = R() < 0.5 ? -1 : 1, q = an + sd * (1 + R() * 0.7), L = (4 + R() * 11) * U * (s.w > 9 ? 1.25 : 0.8); fern(c, px + Math.cos(an + sd * 1.57) * s.w * 0.45, py + Math.sin(an + sd * 1.57) * s.w * 0.45, q, L); } } });
      return true;
    }
    function fern(c, px, py, a, L) { c.strokeStyle = 'rgba(205,238,255,.85)'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L); for (var i = 1; i < 4; i++) { var u = i / 4, qx = px + Math.cos(a) * L * u, qy = py + Math.sin(a) * L * u, l = L * 0.36 * (1 - u * 0.5); c.moveTo(qx, qy); c.lineTo(qx + Math.cos(a + 0.9) * l, qy + Math.sin(a + 0.9) * l); c.moveTo(qx, qy); c.lineTo(qx + Math.cos(a - 0.9) * l, qy + Math.sin(a - 0.9) * l); } c.stroke(); }
    function level() { // how high the frost stands right now, 0..1
      if (still) return opts.to; if (T < B) return opts.from * 0.6 + 0.4 * opts.from * (T / B);
      var t = Math.min(1, (T - B - 500) / 2600); if (t <= 0) return opts.from; t = 1 - Math.pow(1 - t, 3); return opts.from + (opts.to - opts.from) * t;
    }
    function draw(dt) {
      if (!W && !build()) return; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height);
      var y0 = H * opts.base, f = level(), yF = H - (H - y0 + 26) * f, pre = Math.min(1, T / B), pulse = 0.5 + 0.5 * Math.sin(T / 420);
      x.globalAlpha = still ? 1 : 0.35 + 0.65 * pre; x.drawImage(wood, 0, 0); x.globalAlpha = 1;
      var t = tmp.getContext('2d'); t.setTransform(1, 0, 0, 1, 0, 0); t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, tmp.width, tmp.height); t.drawImage(ice, 0, 0); t.globalCompositeOperation = 'destination-in'; t.setTransform(d, 0, 0, d, 0, 0);
      var g = t.createLinearGradient(0, yF - 34, 0, yF + 26); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); t.fillStyle = g; t.beginPath(); t.moveTo(0, H); for (var i = 0; i <= 26; i++) { var px = W * i / 26; t.lineTo(px, yF - 30 + Math.sin(i * 1.7 + T / 900) * 7 + Math.sin(i * 3.1) * 9); } t.lineTo(W, H); t.closePath(); t.fill();
      x.globalAlpha = (0.78 + 0.22 * pulse) * (T < B ? pre * 0.8 : 1); x.drawImage(tmp, 0, 0); x.globalAlpha = 1; x.setTransform(d, 0, 0, d, 0, 0); x.globalCompositeOperation = 'lighter';
      var fl = x.createLinearGradient(0, H, 0, yF - 120); fl.addColorStop(0, 'rgba(31,143,255,' + (0.24 + 0.08 * pulse) * Math.max(pre, 0.2) + ')'); fl.addColorStop(1, 'rgba(31,143,255,0)'); x.fillStyle = fl; x.fillRect(0, yF - 120, W, H - yF + 120);
      if (!still) {
        var rise = T > B && T < B + 3300, n = T < B ? 1 + pre * 4 : rise ? 5 : 1;
        for (i = 0; i < n && P.length < 320; i++) { var s = S[Math.random() * S.length | 0], q = s.p[Math.random() * s.p.length | 0]; if (q[1] > yF - 12 && q[1] < H) P.push({ x: q[0], y: rise ? yF + Math.random() * 40 : q[1], vx: (Math.random() - 0.5) * 0.03, vy: -0.03 - Math.random() * (T < B ? 0.05 + pre * 0.2 : 0.09), l: 0, m: 900 + Math.random() * 1700, s: 0.6 + Math.random() * 1.9 }); }
        for (i = P.length - 1; i >= 0; i--) { var p = P[i]; p.l += dt; var k = p.l / p.m; if (k >= 1) { P.splice(i, 1); continue; } p.x += p.vx * dt + Math.sin(T / 500 + i) * 0.18; p.y += p.vy * dt; var al = k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85; x.fillStyle = 'rgba(70,170,255,' + al * 0.25 + ')'; x.beginPath(); x.arc(p.x, p.y, p.s * 3.4, 0, 6.283); x.fill(); x.fillStyle = 'rgba(225,245,255,' + al + ')'; x.beginPath(); x.arc(p.x, p.y, p.s, 0, 6.283); x.fill(); }
        var a = T - B; if (a > 0 && a < 900) { var r = a / 900; x.strokeStyle = 'rgba(150,215,255,' + (1 - r) + ')'; x.lineWidth = 16 * (1 - r) + 1; x.beginPath(); x.arc(W / 2, H * 0.4, r * H * 0.75, 0, 6.283); x.stroke(); }
      }
      x.globalCompositeOperation = 'source-over';
      if (!shown && T >= B) { shown = true; opts.onReveal && opts.onReveal(); }
    }
    function frame(ts) { if (dead) return; var dt = last ? Math.min(50, ts - last) : 16; last = ts; T += dt; draw(dt); raf = requestAnimationFrame(frame); }
    var ro = window.ResizeObserver ? new ResizeObserver(function () { W = 0; if (still) draw(0); }) : null; if (ro) ro.observe(cv);
    if (still) setTimeout(function () { draw(0); }, 60); else raf = requestAnimationFrame(frame);
    return { end: function () { dead = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); }, skip: function (t) { T = t; draw(16); } };
  }
  /* the frost ring around a tree coin: 0..1 */
  function ring(cv, get) {
    var x = cv.getContext('2d'), raf = 0, dead = false, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function f(T) { if (dead) return; var W = cv.clientWidth, d = Math.min(2, window.devicePixelRatio || 1); if (W) { if (cv.width !== Math.round(W * d)) cv.width = cv.height = Math.round(W * d); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, W); var p = Math.max(0.004, Math.min(1, get())), c = W / 2, r = c * 0.9, a0 = -Math.PI / 2, a = a0 + p * 6.283; x.lineCap = 'round'; x.strokeStyle = 'rgba(31,143,255,.18)'; x.lineWidth = 5; x.beginPath(); x.arc(c, c, r, 0, 6.283); x.stroke(); x.shadowColor = '#1f8fff'; x.shadowBlur = 18; x.strokeStyle = '#4fb4ff'; x.lineWidth = 6; x.beginPath(); x.arc(c, c, r, a0, a); x.stroke(); x.shadowBlur = 0; x.strokeStyle = '#eafaff'; x.lineWidth = 2; x.beginPath(); x.arc(c, c, r, a0, a); x.stroke(); var g = x.createRadialGradient(c + Math.cos(a) * r, c + Math.sin(a) * r, 0, c + Math.cos(a) * r, c + Math.sin(a) * r, 15 + 3 * Math.sin(T / 200)); g.addColorStop(0, '#fff'); g.addColorStop(0.3, 'rgba(160,220,255,.8)'); g.addColorStop(1, 'rgba(31,143,255,0)'); x.fillStyle = g; x.fillRect(0, 0, W, W); } if (!still) raf = requestAnimationFrame(f); }
    raf = requestAnimationFrame(f); if (still) setTimeout(function () { f(0); }, 300);
    return function () { dead = true; cancelAnimationFrame(raf); };
  }
  window.RS_WIN = { mount: mount, ring: ring };
})();
