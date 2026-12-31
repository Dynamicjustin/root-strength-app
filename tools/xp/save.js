/* Keeps a member's XP list on the phone and online. Works with no signal: it waits, then sends.
   make({ read, write, post, day, rules }) - read/write: the phone's storage, post(body): asks /_xp, day(): today as YYYY-MM-DD */
(function (root) {
  'use strict';
  function make(d) {
    var busy = null;
    function box() { return d.read('xpBox', null) || { who: '', n: 0, ev: {}, add: [], drop: [] }; }
    function rnd() { var a = crypto.getRandomValues(new Uint8Array(10)); return Date.now().toString(36) + Array.from(a).map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join(''); }
    /* log('strength', { id: 'flat-bench', sets: 3, w: 135, r: 8 }) gives back an id that undo() takes */
    function log(k, o) { var b = box(), e = Object.assign({}, o || {}), id = rnd(); if (e.id != null) { e.x = String(e.id); } e.id = id; e.k = k; e.day = (o && o.day) || d.day(); b.add.push(e); d.write('xpBox', b); return id; }
    function undo(id) { var b = box(), i = b.add.map(function (e) { return e.id; }).indexOf(id); if (i >= 0) b.add.splice(i, 1); b.drop.push(id); delete b.ev[id]; d.write('xpBox', b); } // also told online: it may have been sent already
    function events() { var b = box(), l = Object.keys(b.ev).map(function (i) { return b.ev[i]; }); return l.concat(b.add.map(function (e) { var o = Object.assign({}, e, { id: e.x }); delete o.x; return o; })); }
    function sync() {
      if (busy) return busy;
      function round() {
        var b = box(), a = b.add.slice(0, 200), x = b.drop.slice(0, 100);
        return d.post({ do: 'sync', as: b.who, since: b.n, add: a, drop: x }).then(function (r) {
          if (!r || !r.ok) return { err: (r && r.error) || 'No answer.' };
          b = box(); if (r.other) { d.write('xpBox.' + b.who, b); d.write('xpBox', d.read('xpBox.' + r.other, null) || { who: r.other, n: 0, ev: {}, add: [], drop: [] }); return round(); } // somebody else signed in: this list waits for its owner, theirs comes out
          var sent = {}; a.forEach(function (e) { sent[e.id] = 1; });
          b.add = b.add.filter(function (e) { return !sent[e.id]; }); b.drop = b.drop.filter(function (i) { return x.indexOf(i) < 0; });
          b.who = r.who; b.n = r.n; r.ev.forEach(function (e) { if (e.off || b.drop.indexOf(e.id) >= 0) delete b.ev[e.id]; else b.ev[e.id] = Object.assign({ day: e.day, k: e.k }, e.o); }); d.write('xpBox', b);
          return r.more || b.add.length || b.drop.length ? round() : { ok: 1 };
        });
      }
      busy = round().catch(function () { return { err: 'No answer. It will be sent later.' }; }).then(function (r) { busy = null; return r; }); return busy;
    }
    return { log: log, undo: undo, events: events, sync: sync, waiting: function () { var b = box(); return b.add.length + b.drop.length; }, now: function () { return d.rules.run(events()); }, leave: function () { d.write('xpBox', null); } };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { make: make }; else root.RS_SAVE = { make: make };
})(typeof window !== 'undefined' ? window : this);
