/* The website's frost light around a coin: the same drawing as the coin journey on the website (orbit, beam, flare, spark), stopped at the member's real progress.
   RS_FROST.ring(canvas, share 0..1) -> stop(); stop.set(share). The canvas is square and lies over the coin; the coin is COIN of its width. */
(function () {
  var COIN = 0.73, TOP = -Math.PI / 2, ALL = Math.PI * 2;
  function flare(x, px, py, r, a) { var g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(255,255,255,' + a + ')'); g.addColorStop(0.22, 'rgba(160,220,255,' + a * 0.75 + ')'); g.addColorStop(1, 'rgba(31,143,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, ALL); x.fill(); }
  function ring(cv, share) {
    var still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches), x = cv.getContext('2d'), PS = [], dead = false, raf = 0, last = 0, T = 0, at = still ? share : 0, from = 0, t0 = 0, ro = null;
    function spark(px, py, n, sp) { if (still) return; for (var k = 0; k < n && PS.length < 160; k++) { var a = Math.random() * ALL, v = Math.random() * sp; PS.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 0, m: 500 + Math.random() * 900, s: 0.4 + Math.random() * 1.5 }); } }
    function flakes(dt) { for (var k = PS.length - 1; k >= 0; k--) { var q = PS[k]; q.l += dt; if (q.l > q.m) { PS.splice(k, 1); continue; } q.vx *= 0.985; q.vy = q.vy * 0.985 + 0.00003 * dt; q.x += q.vx * dt; q.y += q.vy * dt; x.fillStyle = 'rgba(205,238,255,' + (1 - q.l / q.m) + ')'; x.beginPath(); x.arc(q.x, q.y, q.s, 0, ALL); x.fill(); if (q.s > 1.5) { x.fillRect(q.x - q.s * 2.6, q.y - 0.4, q.s * 5.2, 0.8); x.fillRect(q.x - 0.4, q.y - q.s * 2.6, 0.8, q.s * 5.2); } } }
    function draw(dt) {
      var S = cv.clientWidth, d = Math.max(2, Math.min(3, window.devicePixelRatio || 1)), W = Math.round(S * d); if (!S) return; if (cv.width !== W) cv.width = cv.height = W; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, S, S);
      var c = S / 2, R = S * COIN / 2 * 1.06, p = at, a = TOP + p * ALL, k, j; x.globalCompositeOperation = 'lighter'; x.lineCap = 'round'; x.lineJoin = 'round';
      x.lineWidth = 2; x.strokeStyle = 'rgba(80,165,255,.22)'; x.beginPath(); x.arc(c, c, R, 0, ALL); x.stroke(); // the way still to go
      if (p > 0.002) {
        var full = p >= 1, len = R * p * ALL, N = Math.max(8, Math.round(len / 2)), g = 0.62 + 0.15 * Math.sin(T * 0.004);
        x.lineWidth = 3; x.strokeStyle = 'rgba(110,190,255,.55)'; x.shadowColor = '#1f8fff'; x.shadowBlur = 16 * d; x.beginPath(); x.arc(c, c, R, TOP, a); x.stroke(); x.shadowBlur = 0;
        // the crackling beam that joins the coins on the website, bent round this one
        [[13, 0.2, 1.9, 0, 1], [4.6, 0.55, 1.9, 0, 0], [1.6, 1, 1.3, 0, 0], [0.8, 0.6, 4.6, 2.1, 0]].forEach(function (P) {
          x.lineWidth = P[0]; x.strokeStyle = P[0] > 10 ? 'rgba(31,143,255,' + P[1] * g + ')' : P[0] > 3 ? 'rgba(120,200,255,' + P[1] * g + ')' : 'rgba(240,250,255,' + P[1] * g + ')'; if (P[4]) { x.shadowColor = '#1f8fff'; x.shadowBlur = 14 * d; }
          x.beginPath(); for (j = 0; j <= N; j++) { var u = j / N, e = full ? Math.min(1, Math.sin(Math.PI * u) * 6) : Math.sin(Math.PI * u), m = len * u / 0.62, r = R + e * P[2] * (Math.sin(m * 0.09 + T * 0.012 + P[3]) + 0.5 * Math.sin(m * 0.23 - T * 0.021 + P[3] * 2)), q = TOP + u * p * ALL; x[j ? 'lineTo' : 'moveTo'](c + Math.cos(q) * r, c + Math.sin(q) * r); } x.stroke(); x.shadowBlur = 0; });
        // the bright head and its tail; on a full ring it keeps circling
        var h = full ? TOP + T * ALL / 5200 : a; for (k = 0; k < 28; k++) { var b = h - k * 0.045, t = 1 - k / 28; if (!full && b < TOP) break; x.lineWidth = 1.2 + 4 * t; x.strokeStyle = 'rgba(' + (200 + 55 * t | 0) + ',' + (232 + 23 * t | 0) + ',255,' + t * 0.95 + ')'; x.beginPath(); x.arc(c, c, R, full ? b - 0.05 : Math.max(TOP, b - 0.05), b); x.stroke(); }
        var hx = c + Math.cos(h) * R, hy = c + Math.sin(h) * R; flare(x, hx, hy, 19 * (0.92 + 0.08 * Math.sin(T * 0.006)), 1); if (!full) flare(x, c, c - R, 9, 0.7);
        if (Math.random() < 0.55) spark(hx, hy, 1, 0.045); if (Math.random() < 0.12) { j = TOP + Math.random() * p * ALL; spark(c + Math.cos(j) * R, c + Math.sin(j) * R, 1, 0.02); }
      }
      flakes(dt); x.globalCompositeOperation = 'source-over';
    }
    function step(ts) {
      if (dead) return; raf = requestAnimationFrame(step); if (last && ts - last < 30) return; var b = cv.getBoundingClientRect(); if (!b.width || b.bottom < 0 || b.top > window.innerHeight) return;
      var dt = last ? Math.min(60, ts - last) : 16; last = ts; T += dt; if (at !== share) { t0 += dt; var f = Math.min(1, t0 / 1600), e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2; at = f >= 1 ? share : from + (share - from) * e; } draw(dt);
    }
    if (still) { draw(16); if (window.ResizeObserver) { ro = new ResizeObserver(function () { if (!dead) draw(16); }); ro.observe(cv); } } else raf = requestAnimationFrame(step);
    function stop() { dead = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); }
    stop.set = function (v) { if (v === share || dead) return; share = v; from = at; t0 = 0; if (still) { at = v; draw(16); } }; return stop;
  }
  window.RS_FROST = { ring: ring, COIN: COIN };
})();
