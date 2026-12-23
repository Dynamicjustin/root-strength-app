/* Reads the Nutrition Facts table from a photo, on the phone itself. The photo is never sent anywhere.
   The text reader is Tesseract (Apache 2.0) in label/, about 6 MB, fetched the first time somebody uses it.
   Steps: even out the light, find the words, work out how the label is tilted or curved, flatten it, read it again,
   then settle each number using everything printed on the label: units, % Daily Value and the calories.
   Anything that isn't backed up is marked so the person checks it. Order of nutrients is RS_F.NUT. */
(function () {
  'use strict';
  var DIR = 'label/', V = '?v=7', T = null;
  function simd() { try { return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11])); } catch (e) { return false; } }
  function script(u) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = function () { s.remove(); no(new Error('load')); }; document.head.appendChild(s); }); }
  function warm() { // start the reader; kept ready afterwards
    if (T) return T; var base = new URL(DIR, window.RS_BASE || document.baseURI).href;
    T = (window.Tesseract ? Promise.resolve() : script(base + 'tesseract.min.js' + V)).then(function () {
      return window.Tesseract.createWorker('eng', 1, { workerPath: base + 'worker.min.js' + V, corePath: base + (simd() ? 'tesseract-core-simd-lstm.wasm.js' : 'tesseract-core-lstm.wasm.js'), langPath: base.replace(/\/$/, ''), errorHandler: function () {} });
    }); T.catch(function () { T = null; }); return T;
  }
  function rest() { if (T) { T.then(function (w) { w.terminate(); }, function () {}); T = null; } }

  /* ---- pictures ---- */
  function canvas(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
  function gray(im, w, h, turn) {
    var c = canvas(turn % 2 ? h : w, turn % 2 ? w : h), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.translate(c.width / 2, c.height / 2); x.rotate(turn * Math.PI / 2); x.drawImage(im, -w / 2, -h / 2, w, h);
    var p = x.getImageData(0, 0, c.width, c.height).data, g = new Float32Array(c.width * c.height); for (var i = 0; i < g.length; i++) g[i] = p[4 * i] * 0.3 + p[4 * i + 1] * 0.59 + p[4 * i + 2] * 0.11; c.width = c.height = 1;
    return { w: turn % 2 ? Math.round(h) : Math.round(w), h: turn % 2 ? Math.round(w) : Math.round(h), g: g };
  }
  function flat(a, r, flip) { // even out shadows: every point is compared with the paper around it
    var w = a.w, h = a.h, g = a.g, W = w + 1, I = new Float64Array(W * (h + 1)), x, y, s, c = canvas(w, h), cx = c.getContext('2d'), d = cx.createImageData(w, h), p = d.data;
    for (y = 0; y < h; y++) for (s = 0, x = 0; x < w; x++) { s += flip ? 255 - g[y * w + x] : g[y * w + x]; I[(y + 1) * W + x + 1] = I[y * W + x + 1] + s; }
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) { var x0 = Math.max(0, x - r), x1 = Math.min(w, x + r + 1), y0 = Math.max(0, y - r), y1 = Math.min(h, y + r + 1), m = (I[y1 * W + x1] - I[y0 * W + x1] - I[y1 * W + x0] + I[y0 * W + x0]) / ((x1 - x0) * (y1 - y0)), v = flip ? 255 - g[y * w + x] : g[y * w + x], i = 4 * (y * w + x); p[i] = p[i + 1] = p[i + 2] = Math.max(0, Math.min(255, (v / (m + 3) - 0.4) * 510)); p[i + 3] = 255; }
    cx.putImageData(d, 0, 0); return c;
  }
  function light(a, b) { // true when the print is lighter than what it sits on
    var n = 0, s = 0, s2 = 0, s3 = 0, st = Math.max(1, Math.round(a.w / 500)), v = []; for (var y = Math.round(b[1]); y < b[3]; y += st) for (var x = Math.round(b[0]); x < b[2]; x += st) if (x >= 0 && y >= 0 && x < a.w && y < a.h) v.push(a.g[y * a.w + x]);
    v.forEach(function (z) { s += z; n++; }); s /= n || 1; v.forEach(function (z) { var q = z - s; s2 += q * q; s3 += q * q * q; }); return s3 / n / Math.pow(s2 / n || 1, 1.5) > 0.35;
  }

  /* ---- words ---- */
  function look(k, c, mode) {
    return k.setParameters({ tessedit_pageseg_mode: String(mode), user_defined_dpi: '200' }).then(function () { return k.recognize(c, {}, { blocks: true, text: false }); }).then(function (r) {
      var w = [], ln = []; (r.data.blocks || []).forEach(function (b) { b.paragraphs.forEach(function (p) { p.lines.forEach(function (l) { if (l.words.length > 0 && l.baseline && l.confidence > 40) ln.push([l.baseline.x0, l.baseline.y0, l.baseline.x1, l.baseline.y1]); l.words.forEach(function (o) { var t = o.text.trim(), q = o.bbox; if (t) w.push({ t: t, x: q.x0, X: q.x1, y: (q.y0 + q.y1) / 2, h: q.y1 - q.y0, c: o.confidence }); }); }); }); });
      return { w: w, ln: ln, cw: c.width, ch: c.height };
    });
  }
  function fold(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, ''); }
  function off(a, b) { // spelling distance, up to 2
    if (Math.abs(a.length - b.length) > 2) return 9; var p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) { var o = p[0]; p[0] = i; for (j = 1; j <= b.length; j++) { var t = p[j]; p[j] = Math.min(p[j] + 1, p[j - 1] + 1, o + (a[i - 1] === b[j - 1] ? 0 : 1)); o = t; } } return p[b.length];
  }
  var KEY = { calories: 0, protein: 1, proteines: 1, proteins: 1, carbohydrate: 2, carbohydrates: 2, glucides: 2, carb: 2, carbs: 2, fat: 3, lipides: 3, fibre: 4, fibres: 4, fiber: 4, sugars: 5, sugar: 5, sucres: 5, saturated: 6, satures: 6, trans: 7, cholesterol: 8, sodium: 9, salt: -1, potassium: 10, calcium: 11, iron: 12, fer: 12, added: -2, ajoutes: -2, includes: -2, incl: -2, polyunsaturated: -1, monounsaturated: -1, polyinsatures: -1, monoinsatures: -1, omega: -1, vitamin: -1, vitamine: -1, thiamin: -1, thiamine: -1, riboflavin: -1, riboflavine: -1, niacin: -1, niacine: -1, folate: -1, phosphorus: -1, phosphore: -1, magnesium: -1, zinc: -1, alcohol: -1, polyols: -1, starch: -1, amidon: -1 }, KS = Object.keys(KEY);
  function key(t) { var s = fold(t); if (KEY[s] != null) return KEY[s]; if (s.length < 5) return null; var best = null, bd = s.length > 8 ? 3 : 2; KS.forEach(function (k) { if (k.length < 5) return; var d = off(s, k); if (d < bd) { bd = d; best = KEY[k]; } }); return best; }
  function score(r) { var s = {}; r.w.forEach(function (w) { var k = key(w.t); if (k >= 0 && k != null) s[k] = 1; }); return Object.keys(s).length; }

  /* how the lines of print run: y = y0 + X * (a + b * X + c * y0), X from -0.5 to 0.5 across (tilt, curve and camera angle).
     Found by trying shapes until the print and the ruled lines pile up into the sharpest rows. */
  function bend(r, a, flip, box, h) {
    var W = r.cw, H = r.ch, L = r.ln.filter(function (l) { return l[2] - l[0] > W * 0.06 && Math.abs(l[3] - l[1]) < (l[2] - l[0]) * 0.45; }).map(function (l) { return (l[3] - l[1]) / (l[2] - l[0]) * W; }).sort(function (p, q) { return p - q; }), c = [L[L.length >> 1] || 0, 0, 0], px = [], py = [], F = flat(a, Math.round(h * 1.3), flip), d = F.getContext('2d').getImageData(0, 0, a.w, a.h).data; F.width = F.height = 1;
    var X0 = Math.max(0, Math.round(box[0])), X1 = Math.min(a.w, box[2]), Y0 = Math.max(0, Math.round(box[1])), Y1 = Math.min(a.h, box[3]), st = Math.max(1, Math.round((X1 - X0) / 260)); for (var y = Y0; y < Y1; y++) for (var x = X0 + (y * 7 % st); x < X1; x += st) if (d[4 * (y * a.w + x)] < 90) { px.push(x / W - 0.5); py.push(y - H / 2); }
    function sharp(k, bin) { var n = Math.ceil(H * 1.6 / bin), t = new Float32Array(n + 2), s = 0, i; for (i = 0; i < px.length; i++) { var X = px[i], q = ((py[i] - X * (k[0] + k[1] * X)) / (1 + k[2] * X) + H * 0.8) / bin, f = Math.floor(q); if (f >= 0 && f < n) { t[f] += 1 - q + f; t[f + 1] += q - f; } } for (i = 0; i < n; i++) s += t[i] * t[i]; return s; }
    if (px.length < 200) return c; var best = -1, k, v, i, j, base = c[0], tilts = [base]; for (i = 1; i <= 9; i++) tilts.push(base - i * W * 0.02, base + i * W * 0.02);
    tilts.forEach(function (t) { [-0.16, -0.08, 0, 0.08, 0.16].forEach(function (b) { [-0.3, 0, 0.3].forEach(function (g) { k = [t, b * W, g]; v = sharp(k, h * 0.35); if (v > best) { best = v; c = k; } }); }); });
    [[0.35, 0.02, 0.06, 0.2], [0.2, 0.01, 0.03, 0.1], [0.12, 0.005, 0.015, 0.05], [0.08, 0.002, 0.006, 0.02]].forEach(function (z) { best = sharp(c, h * z[0]); for (var it = 0, go = true; go && it < 12; it++) { go = false; for (j = 0; j < 3; j++) for (i = -1; i < 2; i += 2) { k = c.slice(); k[j] += i * (j < 2 ? z[j + 1] * W : z[3]); v = sharp(k, h * z[0]); if (v > best) { best = v; c = k; go = true; } } } });
    return c;
  }
  function level(c, W, H, x, y) { var X = x / W - 0.5; return (y - H / 2 - X * (c[0] + c[1] * X)) / (1 + c[2] * X) + H / 2; }

  /* ---- from words to rows ---- */
  function rows(r, c) {
    var W = r.cw, H = r.ch, ws = r.w.map(function (w) { return { t: w.t, x: w.x, X: w.X, h: w.h, c: w.c, y: level(c, W, H, (w.x + w.X) / 2, w.y) }; }).filter(function (w) { return w.h < H * 0.2 && /[A-Za-z0-9%<\u00c0-\u00ff]/.test(w.t); }).sort(function (a, b) { return a.y - b.y; }), out = [];
    var hs = ws.filter(function (w) { return w.t.length > 2; }).map(function (w) { return w.h; }).sort(function (a, b) { return a - b; }), mh = hs[hs.length >> 1] || 20;
    ws.forEach(function (w) { var b = null, bd = mh * 0.52; out.forEach(function (o) { var d = Math.abs(o.y - w.y), hit = o.w.some(function (q) { return Math.min(q.X, w.X) - Math.max(q.x, w.x) > 0.3 * Math.min(q.X - q.x, w.X - w.x); }); if (d < bd && !hit) { bd = d; b = o; } }); if (b) { b.w.push(w); b.y = b.w.reduce(function (a, q) { return a + q.y; }, 0) / b.w.length; } else out.push({ y: w.y, w: [w] }); });
    out.forEach(function (o) { o.w.sort(function (a, b) { return a.x - b.x; }); }); out.mh = mh; return out.sort(function (a, b) { return a.y - b.y; });
  }
  function digits(s) { return s.replace(/[OoQD\u00b0]/g, '0').replace(/[lI|!i]/g, '1').replace(/[Ss]/g, '5').replace(/B/g, '8').replace(/,/g, '.').replace(/^0(?=\d)/, '0.'); }
  var NUMB = '[0-9OoQ\u00b0lIS|][0-9OoQlISB.,]*';
  /* every amount a scrap of print could stand for, with how believable each is */
  function amounts(s, mg) {
    var out = [], m, add = function (v, w) { v = parseFloat(v); if (isFinite(v) && v >= 0) out.push([v, w]); };
    s = s.replace(/[\u00a9\u00ae]/g, '0').replace(/^[\s\/|:;.\-_\u2014=~*'"\u2019\u201c]+/, '').replace(/^less than|^moins de/i, '<'); if (!s) return out;
    if (mg) {
      if ((m = new RegExp('^[<]?\\s*(' + NUMB + ')\\s*(?:m[a-z0-9]?|rn[a-z0-9]?|n[gq9])', 'i').exec(s))) add(digits(m[1]), 1);
      else if ((m = /^[<]?\s*(\d+(?:[.,]\d+)?)\b/.exec(s))) add(digits(m[1]), 0.4);
      if (out[0] && /^[1-9]\d+$/.test(String(out[0][0]))) add(out[0][0] / (mg === 2 && out[0][0] > 99 ? 100 : 10), 0.1);
      return out;
    }
    if ((m = new RegExp('^(<?)\\s*(' + NUMB + ')\\s*[gqG\u00a2@&]').exec(s)) && /\d|[Oo]/.test(m[2])) { var v = parseFloat(digits(m[2])); add(m[1] ? v / 2 : v, 1); if (/[Oo]$/.test(m[2]) && m[2].length > 1) add(digits(m[2].slice(0, -1)), 0.3); }
    else if ((m = /^<?\s*(\d+(?:[.,]\d+)?|[Oo])\s+[9oO0a]\b/.exec(s))) add(digits(m[1]), 0.85);
    else if ((m = /^<?\s*([\dOo]+(?:[.,]\d+)?)/.exec(s))) { var d = digits(m[1]); if (d.length > 1 && /9$/.test(d)) { add(d.slice(0, -1).replace(/\.$/, ''), 0.8); add(d, 0.45); } else add(d, 0.55); }
    var top = out[0]; if (top && /^\d\d+$/.test(String(top[0]))) add(top[0] / 10, 0.12); return out;
  }
  function serving(line) { // "Per 4 crackers (20 g)", "Serving size 2/3 cup (55g)"
    var s = line.replace(/\s+/g, ' '), a = /(?:serving size|portion size|^.{0,3}\bper|^.{0,3}\bpour|\bportion)\b[\s:]*(.*)$/i.exec(s), t = (a ? a[1] : s).replace(/^\s*(de|of)\s/i, ''), m, r = null;
    if (/servings? per|per container|portions? par|^\W*day/i.test(s)) return null;
    var P = '([0-9OoIl]+(?:[.,][0-9]+)?)';
    if ((m = new RegExp('[(\\[{]\\s*(?:about |env\\.? )?' + P + '\\s*(m\\s?[lLIi1|]|g|q)\\b').exec(t)) || (m = new RegExp('[(\\[{].*?\\b' + P + '\\s*(m[lLIi1|]|g)\\b').exec(t))) r = { s: parseFloat(digits(m[1])), ml: /^m/.test(m[2]), ok: 1 };
    else if ((m = /[(\[{]\s*(\d{2,4})\s*[)\]}]/.exec(t)) && /9$/.test(m[1])) r = { s: +m[1].slice(0, -1), ml: false, ok: 0 };
    else if ((m = new RegExp('\\b' + P + '\\s*(m[lL1I]|g)\\b').exec(t))) r = { s: parseFloat(digits(m[1])), ml: /^m/.test(m[2]), ok: 0.8 };
    if (!r || !(r.s > 0) || r.s > 2000) return null; var w = t.split(/[(\[{]/)[0].trim(); r.t = /^[\d\u00bc-\u00be][\d\/ .\u00bc-\u00be]*\s?[A-Za-z][A-Za-z .]{1,24}$/.test(w) && !/^\d+\s*m?[gl]$/i.test(w) ? w.replace(/^213\b/, '2/3').replace(/^112\b/, '1/2').replace(/^314\b/, '3/4').replace(/^114\b/, '1/4').replace(/^113\b/, '1/3') : ''; r.fr = /\bpour\b/i.test(s); r.led = !!a; return r;
  }
  function parse(r, c, bag) {
    var R = rows(r, c), last = null; bag.txt = (bag.txt || '') + '\n--\n' + R.map(function (o) { return o.w.map(function (w) { return w.t; }).join(' '); }).join('\n');
    R.forEach(function (o, ri) {
      var W = o.w, line = W.map(function (w) { return w.t; }).join(' '), seg = [], cur = null;
      if (/lipides|glucides|valeur|sucres|teneur/i.test(line)) bag.ca = 1;
      if (/serving|portion|\bper\b|\bpour\b|[(]\s*\d+\s*(g|ml)/i.test(line) && !/calories|daily|quotid/i.test(line)) { var sv = serving(line); if (sv && (sv.led || ri < R.length * 0.5)) bag.sv.push(sv); }
      if (/calories\s*(from|a\s*day|per\s*day)|2.?[0O]{3}\s*calories|daily diet|or less|ou moins/i.test(line)) return;
      var add = 0; W.forEach(function (w) { var k = key(w.t); if (k === -2) add = 1; });
      W.forEach(function (w) {
        var k = key(w.t); // print run together, like Fat/Lipides or Cholesterol0mg
        if (k == null && /[a-z]{3}[\/|0-9]/i.test(w.t)) { var ps = w.t.split(/[\/|]|(?<=[a-z]{3})(?=[0-9])/i), kk = ps.map(key).filter(function (x) { return x != null; }); if (kk.length) k = kk[0]; }
        if (k != null && k !== -2) { if (k === 3 && cur && (cur.k === 6 || cur.k === 7 || cur.k === -1) && !cur.s) return; if (cur && cur.k === k && !cur.s) { cur.c = Math.max(cur.c, w.c); } else { cur = { k: k, s: '', c: w.c, n: 0, x: w.x }; seg.push(cur); } var tail = /[a-z\u00c0-\u00ff]{2}([0-9Oo][0-9.,]*\s?m?[gq9]?)$/i.exec(w.t); if (tail && !/[Oo]$/.test(tail[1])) { cur.s += ' ' + tail[1]; } return; }
        if (cur) { cur.s += ' ' + w.t; cur.n = Math.max(cur.n, w.h); if (/\d/.test(w.t)) cur.c = Math.min(cur.c || 99, w.c); }
      });
      if (add) return;
      seg.forEach(function (g, gi) {
        if (g.k < 0) return; var pc = null, m = /(?:^|[^\d.])([0-9OoIl]{1,3})\s*%/.exec(g.s), s = g.s; if (m && g.k) { pc = parseInt(digits(m[1]), 10); s = g.s.slice(0, m.index + (m[0].length - m[0].replace(/^[^0-9OoIl]/, '').length)); }
        // the % column can sit half a line off, so rows without one borrow a lonely % beside them
        if (g.k === 0) { var a = /([0-9OoIlSB]{1,4})\b/.exec(s.replace(/[^0-9A-Za-z ]/g, ' ')), got = []; if (a && /\d/.test(a[1])) got.push([+digits(a[1]), 0.9]); else { [-1, 1].forEach(function (d) { var q = R[ri + d]; if (!q) return; q.w.forEach(function (w) { if (/^\d{1,4}$/.test(w.t) && Math.abs(q.y - o.y) < R.mh * 2.6 && w.x > g.x) got.push([+w.t, w.h > R.mh * 1.25 ? 0.85 : 0.3]); }); }); } bag.k0.push(1); got.forEach(function (x) { vote(bag, 0, x[0], x[1] * (0.4 + g.c / 160)); }); return; }
        if (pc != null) bag.pc[g.k].push(pc); var got2 = amounts(s, g.k === 12 ? 2 : g.k > 7); if (s.trim() && !got2.length) { var z = /(?:^|\s)([\dOo][\dOo.,]*\s?[a-zA-Z@\u00a2].*)$/.exec(s); if (z) got2 = amounts(z[1], g.k === 12 ? 2 : g.k > 7).map(function (x) { return [x[0], x[1] * 0.7]; }); }
        if (g.k > 10 && got2.length && !/\d\s*(m|rn|n)/i.test(s)) { if (pc == null) bag.pc[g.k].push(got2[0][0]); return; }
        got2.forEach(function (x) { vote(bag, g.k, x[0], x[1] * (0.4 + Math.max(0, g.c) / 160)); });
      });
    });
  }
  function vote(b, k, v, w) { var t = b.c[k], e = t.filter(function (x) { return x[0] === v; })[0]; if (e) { e[1] = 1 - (1 - e[1]) * (1 - w * 0.8); e[2]++; } else t.push([v, w, 1]); }

  /* ---- settle the numbers ---- */
  var DV = [[0], [0], [300, 275], [75, 78, 65], [28, 25], [100], [20], [0], [300], [2300, 2400], [3400, 4700, 3500], [1300, 1100, 1000], [18, 14]];
  function agree(k, v, pcs, extra) { // 1 agrees with the printed %, -1 disagrees, 0 can't tell
    if (!pcs.length || !DV[k][0]) return 0; var ok = pcs.some(function (p) { return DV[k].some(function (d) { return Math.abs((v + (extra || 0)) / d * 100 - p) <= Math.max(0.75, p * 0.04); }); }); return ok ? 1 : -1;
  }
  function settle(b) {
    var out = [], sure = [], C = b.c.map(function (t, k) { return t.map(function (x) { return [x[0], x[1] + (k > 10 ? 0.55 : 0.3) * (k === 6 ? Math.max(agree(6, x[0], b.pc[6], 0), agree(6, x[0], b.pc[6], b.c[7][0] ? b.c[7][0][0] : 0)) : agree(k, x[0], b.pc[k])), x[2], x[1]]; }).filter(function (x) { return x[0] <= (k === 0 ? 2500 : k < 8 ? 400 : k === 12 ? 45 : 9000); }).sort(function (p, q) { return q[1] - p[1]; }).slice(0, 5); });
    // calories, fat, carbs and protein have to add up, so they are chosen together
    var no = [[null, 0, 0, 0]], best = null, gap = 9, fit = 9, ch = [0, 1, 2, 3].map(function (k) { return C[k].length ? C[k] : no; });
    ch[0].forEach(function (K) { ch[1].forEach(function (P) { ch[2].forEach(function (Q) { ch[3].forEach(function (F) { var s = K[1] + P[1] + Q[1] + F[1], all = K[0] != null && P[0] != null && Q[0] != null && F[0] != null, e = null; if (all) { var hi = P[0] * 4 + Q[0] * 4 + F[0] * 9, lo = hi - (C[4][0] ? C[4][0][0] * 4 : 0), d = K[0] > hi ? K[0] - hi : K[0] < lo ? lo - K[0] : 0; e = d / (9 + K[0] * 0.07); s += e <= 1 ? 0.8 : -Math.min(1.2, (e - 1) * 0.5); } if (!best || s > best[0]) { best = [s, K, P, Q, F]; fit = e; } }); }); }); });
    [0, 1, 2, 3].forEach(function (k) { out[k] = best[k + 1][0]; });
    for (var k = 4; k < 13; k++) { var t = C[k].filter(function (x) { return (k !== 4 && k !== 5 || out[2] == null || x[0] <= out[2] + 1) && (k !== 6 && k !== 7 || out[3] == null || x[0] <= out[3] + 0.6); }); out[k] = t.length ? t[0][0] : null; }
    for (k = 0; k < 13; k++) {
      if (out[k] == null) { // old Canadian labels give calcium and iron only as a %
        if ((k === 11 || k === 12) && b.pc[k].length) { var ps = b.pc[k], top = ps.slice().sort(function (x, y) { return ps.filter(function (p) { return p === y; }).length - ps.filter(function (p) { return p === x; }).length; })[0], same = ps.filter(function (p) { return p === top; }).length; out[k] = Math.round(top / 100 * (k === 11 ? 1100 : 14) * 10) / 10; sure[k] = same > 1 && same * 2 > ps.length; } else sure[k] = false; continue; }
      var me = C[k].filter(function (x) { return x[0] === out[k]; })[0], alt = Math.max.apply(null, [0].concat(C[k].filter(function (x) { return x !== me; }).map(function (x) { return x[3]; }))), ag = k === 6 ? Math.max(agree(6, out[6], b.pc[6]), agree(6, out[6], b.pc[6], out[7] || 0)) : agree(k, out[k], b.pc[k]);
      sure[k] = k < 4 && fit != null && fit <= 1 && (me[2] > 1 || me[3] > 0.6) ? ag >= 0 || me[2] > 1 : ag > 0 && me[3] > 0.35 ? true : me[2] > 1 && me[3] - alt > 0.35 && ag >= 0;
      if (k < 4 && fit != null && fit > 1) sure[k] = false;
    }
    var S = {}, sb = null; b.sv.forEach(function (x) { var id = x.s + (x.ml ? 'm' : 'g'), e = S[id] = S[id] || { s: x.s, ml: x.ml, w: 0, n: 0, t: '' }; e.w += (x.led ? 1 : 0.6) * (0.4 + x.ok * 0.6); e.n++; if (x.t && !x.fr) e.t = x.t; }); Object.keys(S).forEach(function (i) { if (!sb || S[i].w > sb.w) sb = S[i]; });
    return { v: out, sure: sure, s: sb ? sb.s : null, ml: sb ? sb.ml : false, words: sb ? sb.t : '', sSure: !!sb && sb.n > 1, n: out.filter(function (x) { return x != null; }).length, ok: out[0] != null && [1, 2, 3].filter(function (i) { return out[i] != null; }).length >= 2, txt: b.txt };
  }

  /* ---- the whole job. im is a loaded picture or canvas; step(0..1) reports progress; stop() true gives up ---- */
  function read(im, step, stop) {
    var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, bag = { c: [], pc: [], sv: [], k0: [] }, z = 1500 / Math.max(iw, ih), k, turn = 0, best = null, pic = null; for (var i = 0; i < 13; i++) { bag.c.push([]); bag.pc.push([]); } step = step || function () {}; stop = stop || function () { return false; };
    function halt() { if (stop()) throw new Error('stop'); }
    function first(t) { halt(); var a = gray(im, iw * z, ih * z, t), c = flat(a, 32, false); return look(k, c, 11).then(function (r) { r.turn = t; r.sc = score(r); r.a = a; if (!best || r.sc > best.sc) best = r; if (r.sc >= 5) return r; var u = [0, 1, 3, 2]; if (r.sc < 3 && ++turn < 4) { step(0.25 + turn * 0.1); return first(u[turn]); } return best; }); }
    function second(r, wide, all, blind) { // flatten the label out and read it bigger
      halt(); var ks = r.w.filter(function (w) { return key(w.t) != null || /nutri|valeur|daily|quotid|serving|^per$|^pour$/i.test(w.t); }); if (!blind && ks.length < 2) return null; if (blind) ks = [{ x: r.cw * 0.08, X: r.cw * 0.92, y: r.ch * 0.06, h: 24 }, { x: r.cw * 0.08, X: r.cw * 0.92, y: r.ch * 0.94, h: 24 }];
      var W = r.cw, H = r.ch, h = ks.map(function (w) { return w.h; }).sort(function (a, b) { return a - b; })[ks.length >> 1], few = !all && !blind && r.sc < 11, b = [1e9, 1e9, 0, 0]; ks.forEach(function (w) { b = [Math.min(b[0], w.x), Math.min(b[1], w.y), Math.max(b[2], w.X), Math.max(b[3], w.y)]; });
      r.w.forEach(function (w) { if (/%$|^\d+$/.test(w.t) && w.y > b[1] - h && w.y < b[3] + h * 2) b[2] = Math.max(b[2], w.X); }); if (few) b[2] = Math.max(b[2], Math.min(W, b[0] + (b[2] - b[0]) * 1.15));
      var rx = [b[0] - h * 1.2, Math.max(0, b[1] - h * (few ? 6 : 2.5)), b[2] + h * 1.2, Math.min(H, b[3] + h * (few ? 9 : 2))], inv = r.flat ? false : blind ? false : light(r.a, [b[0], b[1], b[2], b[3]]), c = r.c = bend(r, r.a, inv, rx, h), lv = ks.map(function (w) { return level(c, W, H, (w.x + w.X) / 2, w.y); }), y0 = Math.min.apply(null, lv) - h * (few ? 6 : 2.6), y1 = Math.max.apply(null, lv) + h * (few ? 9 : 1.8), x0 = Math.max(0, rx[0]), x1 = Math.min(W, rx[2]);
      var q = Math.min(4, wide / (x1 - x0), 2600 / (y1 - y0)), f = r.flat ? 1 : Math.min(1 / z, Math.max(1, q * 0.9)), A = f > 1.05 ? gray(im, iw * z * f, ih * z * f, r.turn) : r.a, F = A.w / W, ow = Math.round((x1 - x0) * q), oh = Math.round((y1 - y0) * q), o = { w: ow, h: oh, g: new Float32Array(ow * oh) }, G = A.g, w = A.w;
      for (var X = 0; X < ow; X++) { var sx = x0 + X / q, u = sx / W - 0.5, k0 = u * (c[0] + c[1] * u), k1 = 1 + c[2] * u; for (var Y = 0; Y < oh; Y++) { var px = sx * F, py = ((y0 + Y / q - H / 2) * k1 + k0 + H / 2) * F, a = Math.floor(px), e = Math.floor(py), s = px - a, v = py - e; if (a < 0 || e < 0 || a >= w - 1 || e >= A.h - 1) { o.g[Y * ow + X] = inv ? 40 : 200; continue; } var n = e * w + a; o.g[Y * ow + X] = (G[n] * (1 - s) + G[n + 1] * s) * (1 - v) + (G[n + w] * (1 - s) + G[n + w + 1] * s) * v; } }
      if (inv) for (var i = 0; i < o.g.length; i++) o.g[i] = 255 - o.g[i]; var cv = flat(o, Math.round(h * q * 1.3), false); return look(k, cv, blind ? 11 : 6).then(function (t) { t.a = o; t.flat = true; t.turn = 0; t.sc = score(t); t.pic = cv; return t; });
    }
    // a photo tilted too far to pick out any words: straighten the whole picture first
    function rescue(r) { if (r.sc >= 5) return r; return second({ w: [], ln: [], cw: r.a.w, ch: r.a.h, a: r.a, turn: r.turn, sc: 0 }, r.a.w, false, true).then(function (t) { return t.sc > r.sc ? t : r; }); }
    var r1, r2, ZERO = [0, 0, 0];
    return warm().then(function (x) { k = x; step(0.15); return first(0); }).then(rescue).then(function (r) { r1 = r; step(0.45); return r.sc < 2 ? null : second(r, 1000); }).then(function (r) {
      r2 = r; step(0.7); if (r1.flat) r1.c = r1.c || ZERO; if (!r) { parse(r1, ZERO, bag); return null; } pic = r.pic; return second(r, 1250, true);
    }).then(function (r3) {
      if (r2) { parse(r1, r1.c || ZERO, bag); parse(r2, r2.c || ZERO, bag); } if (r3) { pic = r3.pic; parse(r3, ZERO, bag); }
      step(0.95); halt(); var o = settle(bag); o.pic = pic; o.seen = [r1.sc, r2 ? r2.sc : 0, r3 ? r3.sc : 0].join('/'); return o;
    });
  }
  /* ---- take the picture ---- must be called straight from a tap. saved: pick an old photo instead of the camera */
  var idle = 0;
  function snap(saved, done, typed) {
    var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; if (!saved) inp.setAttribute('capture', 'environment'); inp.setAttribute('aria-hidden', 'true'); inp.tabIndex = -1; inp.style.cssText = 'position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:0'; document.body.appendChild(inp);
    inp.onchange = function () { var f = inp.files[0]; inp.remove(); if (f) work(f, done, typed); }; inp.addEventListener('cancel', function () { inp.remove(); }); clearTimeout(idle); warm().catch(function () {}); inp.click();
  }
  function work(file, done, typed) {
    var o = document.createElement('div'), was = document.activeElement, dead = false, u = URL.createObjectURL(file), im = new Image(), B = 'width:100%;min-height:50px;border-radius:25px;font:700 15px Inter,system-ui,sans-serif;cursor:pointer;color:#fff;'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'Reading the label');
    o.style.cssText = 'position:fixed;inset:0;z-index:98;background:rgba(5,6,8,.96);color:#F2F3F5;font:15px/1.45 Inter,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;overflow:auto';
    o.innerHTML = '<div style="width:100%;max-width:400px;box-sizing:border-box;padding:24px 20px;display:flex;flex-direction:column;gap:16px"><div style="position:relative;height:min(46vh,380px);border-radius:20px;overflow:hidden;border:2px solid #FF8A2A;box-shadow:0 0 34px rgba(255,90,30,.45);background:#121317"><img alt="Your photo of the label" style="width:100%;height:100%;object-fit:cover;display:block"></div>' +
      '<div data-a="b"><p role="status" data-a="s" style="margin:0 0 10px;text-align:center;font:800 24px/1.15 \'Saira Condensed\',sans-serif">Reading the label\u2026</p><div style="height:10px;border-radius:5px;background:#22242A;overflow:hidden"><i data-a="p" style="display:block;height:100%;width:4%;border-radius:5px;background:linear-gradient(90deg,#8E1206,#FF4A1C 60%,#FFB347);transition:width .6s"></i></div><p data-a="n" style="margin:10px 0 0;text-align:center;font-size:14px;color:#C4C8D0">Your photo stays on this phone.</p></div><button type="button" data-a="x" style="' + B + 'border:1px solid #3A3C44;background:#16171B">Cancel</button></div>';
    var q = function (a) { return o.querySelector('[data-a=' + a + ']'); };
    function close() { if (dead) return; dead = true; URL.revokeObjectURL(u); window.removeEventListener('hashchange', close); o.remove(); clearTimeout(idle); idle = setTimeout(rest, 90000); if (was && was.focus && document.contains(was)) was.focus(); }
    function fail(t, more) { if (dead) return; q('b').innerHTML = '<p role="alert" style="margin:0 0 6px;text-align:center;font:800 24px/1.15 \'Saira Condensed\',sans-serif"></p><p style="margin:0;text-align:center;font-size:15px;color:#C4C8D0"></p>'; q('b').children[0].textContent = t; q('b').children[1].textContent = more; var x = q('x'), a = document.createElement('button'); a.type = 'button'; a.textContent = 'Take another picture'; a.style.cssText = B + 'border:0;background:linear-gradient(180deg,#FF4430,#C8140A)'; a.onclick = function () { close(); snap(false, done, typed); }; x.textContent = 'Type it in instead'; x.onclick = function () { close(); if (typed) typed(); }; x.parentNode.insertBefore(a, x); a.focus(); }
    q('x').onclick = close; o.onkeydown = function (e) { if (e.key === 'Escape') close(); }; window.addEventListener('hashchange', close); document.body.appendChild(o); q('x').focus(); o.querySelector('img').src = u;
    var slow = setTimeout(function () { if (!dead && !window.Tesseract) q('n').textContent = 'The first time takes a bit longer while the reader downloads.'; }, 2500);
    im.onload = function () {
      warm().then(function () { return read(im, function (p) { if (!dead) q('p').style.width = Math.round(p * 100) + '%'; }, function () { return dead; }); }).then(function (r) {
        clearTimeout(slow); if (dead) return; if (!r.ok) return fail("I couldn't read that one", 'Get close so the whole Nutrition Facts table fills the picture. Hold it flat, in good light, with no glare.');
        if (r.pic) { var c = canvas(Math.min(900, r.pic.width), 0); c.height = Math.round(r.pic.height * c.width / r.pic.width); c.getContext('2d').drawImage(r.pic, 0, 0, c.width, c.height); r.pic = c.toDataURL('image/jpeg', 0.75); } try { navigator.vibrate && navigator.vibrate(60); } catch (e) {} close(); done(r);
      }).catch(function (e) { clearTimeout(slow); if (dead) return; rest(); fail(e && e.message === 'stop' ? 'Stopped' : "The label reader didn't start", 'Check your internet and try again. It only has to download once.'); });
    }; im.onerror = function () { fail("That picture didn't open", 'Try taking a new one.'); }; im.src = u;
  }
  window.RS_L = { warm: warm, rest: rest, read: read, snap: snap };
})();
