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
  function drop() { var d = load(); delete d.now; save(d); }
  function wipe() { S.write(K, null); }
  window.RS_IN = { KINDS: KINDS, MIN: MIN, load: load, start: start, begin: begin, blind: blind, finish: finish, drop: drop, wipe: wipe };
})();
