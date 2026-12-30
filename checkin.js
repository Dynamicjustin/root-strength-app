/* Location check-in (test, Owners only for now): "I'm here" on arrival, "Done" on leaving.
   The phone looks at where it is only when one of those buttons is tapped. The spot stays on this phone and is deleted at Done; the diary keeps only the kind, the day, the minutes and "confirmed" or not.
   To ask the map what is nearby, the spot is first rounded to about a kilometre, and the real distance is worked out here on the phone. */
(function () {
  var S = window.RS_S, K = 'checkin', MIN = 20, NEAR = 150, OPEN = 5 * 3600000;
  var KINDS = { treat: ['Treatment', 'Recovery', 180], work: ['Workout', 'Strength', 240], sauna: ['Sauna', 'Recovery', 120] };
  var MAP = { treat: 'nwr["healthcare"]["healthcare"!="pharmacy"]@;nwr["amenity"~"^(clinic|doctors|hospital)$"]@;nwr["shop"="massage"]@;', work: 'nwr["leisure"~"^(fitness_centre|sports_centre|sports_hall)$"]@;', sauna: 'nwr["leisure"~"^(sauna|spa|fitness_centre|sports_centre)$"]@;nwr["shop"="massage"]@;' };
  function load() { var d = S.read(K, null) || {}; d.places = d.places || []; d.log = d.log || []; return d; }
  function save(d) { S.write(K, d); }
  function dist(a, b) { var r = Math.PI / 180, x = (b.lon - a.lon) * r * Math.cos((a.lat + b.lat) / 2 * r), y = (b.lat - a.lat) * r; return Math.sqrt(x * x + y * y) * 6371000; }
  function where() {
    return new Promise(function (ok, no) {
      if (!navigator.geolocation) return no('This phone or browser can\'t share its location.');
      navigator.geolocation.getCurrentPosition(function (p) { ok({ lat: p.coords.latitude, lon: p.coords.longitude, acc: Math.round(p.coords.accuracy) }); }, function (e) {
        no(e.code === 1 ? 'Location is turned off for this app. Turn it on in your phone\'s settings, or log it without a check.' : 'Your phone couldn\'t find where it is. Try near a window or outside.'); }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
    });
  }
  function reach(p) { return NEAR + Math.min(p.acc, 100); }
  function onMap(p, kind) { // -> true, false, or null when the map can't be asked
    var at = '(around:2500,' + p.lat.toFixed(2) + ',' + p.lon.toFixed(2) + ')', q = '[out:json][timeout:12];(' + MAP[kind].replace(/@/g, at) + ');out center 200;', c = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (c) c.abort(); }, 14000);
    return fetch('https://overpass.kumi.systems/api/interpreter', { method: 'POST', body: new URLSearchParams({ data: q }), signal: c ? c.signal : undefined, referrerPolicy: 'no-referrer' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      return (j.elements || []).some(function (e) { var o = e.center || e; return o.lat != null && dist(p, o) <= reach(p) + 50; }); }).catch(function () { return null; }).then(function (v) { clearTimeout(t); return v; });
  }
  function start(kind) {
    return where().then(function (p) {
      var d = load(), known = d.places.some(function (q) { return q.k === kind && dist(p, q) <= reach(p); });
      return (known ? Promise.resolve(true) : onMap(p, kind)).then(function (hit) { return { p: p, kind: kind, ok: hit === true, how: known ? 'added' : hit === true ? 'map' : hit === null ? 'off' : 'none' }; });
    });
  }
  function begin(r, add) { var d = load(); if (add) d.places.push({ k: r.kind, lat: +r.p.lat.toFixed(5), lon: +r.p.lon.toFixed(5) }); d.now = { kind: r.kind, t: Date.now(), p: r.p, ok: r.ok || !!add }; save(d); }
  function blind(kind) { var d = load(); d.now = { kind: kind, t: Date.now(), p: null, ok: false }; save(d); }
  function finish(min) {
    var d = load(), n = d.now; if (!n) return Promise.resolve(null);
    var mins = Math.floor((Date.now() - n.t) / 60000), end = function (ok, why) { var x = load(), e = { d: Date.now(), kind: n.kind, mins: mins, ok: ok }; delete x.now; x.log = [e].concat(x.log).slice(0, 30); save(x); return { e: e, why: why }; };
    if (Date.now() - n.t > OPEN) return Promise.resolve(end(false, 'It was left open for more than 5 hours.'));
    if (mins < min) return Promise.resolve({ wait: min - mins });
    if (!n.ok || !n.p) return Promise.resolve(end(false, 'The place wasn\'t confirmed when you arrived.'));
    return where().then(function (p) { var m = Math.round(dist(p, n.p)); return end(m <= NEAR + Math.min(p.acc, 100) + Math.min(n.p.acc, 100), 'You were ' + m + ' m from where you checked in.'); }, function (e) { return end(false, e); });
  }
  /* ---- recovery cards: a clinic keeps a printed code, the member scans it. Everything is checked on this phone: nothing is sent anywhere, and nothing says which clinic it was.
     Only fingerprints of the codes are kept here, so a code can't be read out of the app. */
  var CARDS = ['c7e57c9f610e916db931adceb501fd616a915599543eb41b4a55258017797502'];
  function good(text) { if (!/^RSR1-[A-Z2-9]{26}$/.test(text || '')) return Promise.resolve(false); return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (b) { return CARDS.indexOf(Array.from(new Uint8Array(b)).map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('')) >= 0; }); }
  /* no card at the clinic: the member shows their own code, the therapist scans it with any phone, taps Yes and reads out 4 numbers. The code is random, good for 30 minutes, and never sent to us. */
  var ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', HALF = 30 * 60000, Q = null;
  function own() { var r = new Uint8Array(16), d = load(); crypto.getRandomValues(r); d.own = { c: Array.from(r).map(function (v) { return ABC[v % 32]; }).join(''), t: Date.now(), bad: 0 }; save(d); return d.own; }
  function ownNow() { var o = load().own; return o && Date.now() - o.t < HALF ? o : null; }
  function ownEnd() { var d = load(); delete d.own; save(d); }
  function ownUrl(o) { return location.origin + location.pathname.replace(/[^\/]*$/, '') + 'confirm.html#' + o.c; }
  function draw(cv, text) { Q = Q || new Promise(function (ok, no) { var s = document.createElement('script'); s.src = 'scan/qr.js?v=' + (window.RS_VERSION || 1); s.onload = ok; s.onerror = function () { Q = null; no(); }; document.head.appendChild(s); }); return Q.then(function () { var q = window.qrcode(0, 'M'); q.addData(text); q.make(); var n = q.getModuleCount(), k = 12, m = 4, x = cv.getContext('2d'); cv.width = cv.height = (n + m * 2) * k; x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); x.fillStyle = '#000'; for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) x.fillRect((c + m) * k, (r + m) * k, k, k); }); }
  function answer(txt) { // 'ok', 'no', 'gone' (used up or too old)
    var o = ownNow(); if (!o) return Promise.resolve('gone'); return crypto.subtle.digest('SHA-256', new TextEncoder().encode('rs-treatment|' + o.c)).then(function (b) { if (('000' + new DataView(b).getUint32(0) % 10000).slice(-4) === txt) { ownEnd(); return 'ok'; } var d = load(); d.own.bad++; if (d.own.bad >= 5) delete d.own; save(d); return d.own ? 'no' : 'gone'; }); }
  function scan(done) { // done('ok') or done('no') once a code has been read; closing calls nothing
    var o = document.createElement('div'), was = document.activeElement, st = null, dead = false, timer = 0, X = null; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'Scan a recovery card');
    o.style.cssText = 'position:fixed;inset:0;z-index:98;background:#050608;color:#F2F3F5;font:15px/1.45 Inter,system-ui,sans-serif;display:flex;justify-content:center';
    o.innerHTML = '<div style="position:relative;width:100%;max-width:480px;overflow:hidden"><video playsinline muted autoplay style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></video><div aria-hidden="true" style="position:absolute;left:14%;right:14%;top:50%;aspect-ratio:1;transform:translateY(-55%);border-radius:26px;border:2px solid #FF8A2A;box-shadow:0 0 0 200vmax rgba(5,6,8,.58),0 0 34px rgba(255,90,30,.5)"></div><div style="position:absolute;left:0;right:0;top:0;padding:max(16px,env(safe-area-inset-top)) 16px 0;display:flex;align-items:center;justify-content:space-between;gap:12px"><b style="font:800 26px/1 \'Saira Condensed\',sans-serif">Scan a recovery card</b><button type="button" aria-label="Close" style="width:46px;height:46px;border-radius:23px;border:1px solid #3A3C44;background:rgba(8,9,11,.8);color:#F2F3F5;font:400 26px/1 Inter;cursor:pointer">\u00d7</button></div><p role="status" style="position:absolute;left:0;right:0;bottom:0;margin:0;padding:40px 24px max(34px,env(safe-area-inset-bottom));text-align:center;font-weight:600;background:linear-gradient(transparent,rgba(5,6,8,.94) 40%)">Starting the camera\u2026</p></div>';
    var v = o.querySelector('video'), say = function (t) { o.querySelector('p').textContent = t; }, cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
    function close() { if (dead) return; dead = true; clearTimeout(timer); if (st) st.getTracks().forEach(function (t) { t.stop(); }); window.removeEventListener('hashchange', close); document.removeEventListener('visibilitychange', hid); o.remove(); if (was && was.focus) was.focus(); }
    function hid() { if (document.hidden) close(); }
    function loop() {
      if (dead) return; var w = v.videoWidth, h = v.videoHeight; if (!w || !X) { timer = setTimeout(loop, 120); return; }
      var z = Math.min(1, 1100 / Math.max(w, h)); cv.width = Math.round(w * z); cv.height = Math.round(h * z); cx.drawImage(v, 0, 0, cv.width, cv.height);
      X.readBarcodes(cx.getImageData(0, 0, cv.width, cv.height), { formats: ['QRCode'], tryHarder: true, maxNumberOfSymbols: 1 }).then(function (r) { var t = r && r[0] && r[0].text; if (!t) { timer = setTimeout(loop, 130); return; } return good(t).then(function (ok) { if (dead) return; if (ok) { try { navigator.vibrate && navigator.vibrate(60); } catch (e) {} } close(); done(ok ? 'ok' : 'no'); }); }).catch(function () { timer = setTimeout(loop, 300); });
    }
    o.querySelector('button').onclick = close; o.onkeydown = function (e) { if (e.key === 'Escape') close(); }; window.addEventListener('hashchange', close); document.addEventListener('visibilitychange', hid); document.body.appendChild(o); o.querySelector('button').focus();
    window.RS_F.reader().then(function (x) { X = x; }, function () { say('The scanner couldn\'t load. Check your internet and try again.'); });
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) say('This browser won\'t share the camera.');
    else navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } } }).then(function (s) { if (dead) { s.getTracks().forEach(function (t) { t.stop(); }); return; } st = s; v.srcObject = s; v.play && v.play().catch(function () {}); say('Hold the square code inside the frame.'); loop(); }, function (e) { say(e && e.name === 'NotAllowedError' ? 'The camera is turned off for this app. Allow it in your phone settings.' : 'The camera didn\'t open. Try again.'); });
    return close;
  }
  function drop() { var d = load(); delete d.now; save(d); }
  function wipe() { S.write(K, null); }
  window.RS_IN = { KINDS: KINDS, MIN: MIN, load: load, own: own, ownNow: ownNow, ownEnd: ownEnd, ownUrl: ownUrl, draw: draw, answer: answer, scan: scan, good: good, start: start, begin: begin, blind: blind, finish: finish, drop: drop, wipe: wipe };
})();
