/* Root Strength app engine.
   Runs the screens designed on the canvas (their template, styles and logic) as a phone app.
   Screens live in screens.js, written by build.py. */
(function () {
  'use strict';
  const SCREENS = window.RS_SCREENS;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  let rerenderQueued = false;

  /* ---------- the base class every screen extends ---------- */
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(patch, cb) {
      const next = typeof patch === 'function' ? patch(this.state, this.props) : patch;
      this.state = Object.assign({}, this.state, next);
      queueRender(cb);
    }
    forceUpdate(cb) { queueRender(cb); }
    renderVals() { return {}; }
  }

  /* ---------- compile each screen once ---------- */
  const compiled = {};
  function compile(name) {
    if (compiled[name]) return compiled[name];
    const def = SCREENS[name];
    if (!def) throw new Error('Unknown screen ' + name);
    const tpl = document.createElement('template');
    tpl.innerHTML = def.tpl;
    let Cls;
    try { Cls = new Function('DCLogic', def.script + '\n;return Component;')(DCLogic); }
    catch (err) { console.error('Script error in ' + name, err); Cls = class extends DCLogic {}; }
    return (compiled[name] = { tpl: tpl.content, Cls });
  }

  /* ---------- holes ---------- */
  const ONE_HOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
  function lookup(path, scope) {
    path = path.trim();
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^'.*'$|^".*"$/.test(path)) return path.slice(1, -1);
    let v = scope;
    for (const part of path.split('.')) { if (v == null) return undefined; v = v[part]; }
    return v;
  }
  function evalAttr(raw, scope) {
    const m = ONE_HOLE.exec(raw);
    if (m) return lookup(m[1], scope);
    if (raw.indexOf('{{') < 0) return raw;
    return raw.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (_, p) => { const v = lookup(p, scope); return v == null ? '' : String(v); });
  }
  const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

  /* ---------- render a template into fresh nodes ---------- */
  let stubs = [], instances = new Map(), used = null, mounted = [], updated = [];

  function renderComponent(name, props, key) {
    const c = compile(name);
    let inst = instances.get(key);
    if (!inst || inst.__name !== name) {
      inst = new c.Cls(props);
      inst.__name = name; inst.__key = key; inst.__new = true;
      instances.set(key, inst);
    }
    inst.props = props;
    used.add(key);
    (inst.__new ? mounted : updated).push(inst);
    let vals;
    try { vals = inst.renderVals() || {}; } catch (err) { console.error('renderVals failed in ' + name, err); vals = {}; }
    const ctx = { key, n: 0 };
    const out = [];
    for (const ch of c.tpl.childNodes) renderNode(ch, vals, ctx, out);
    return out;
  }

  function renderNode(node, scope, ctx, out) {
    if (node.nodeType === 3) {
      const t = node.data;
      out.push(document.createTextNode(t.indexOf('{{') < 0 ? t : String(evalAttr(t, scope) ?? '')));
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.localName;
    if (tag === 'helmet') return;
    if (tag === 'sc-for') {
      const list = evalAttr(node.getAttribute('list') || '', scope) || [];
      const as = node.getAttribute('as') || 'item';
      const keyBy = node.getAttribute('key-by'), sigBy = node.getAttribute('key-state');
      Array.from(list).forEach((item, i) => {
        const s = Object.create(scope); s[as] = item; s.$index = i;
        if (keyBy) { // a long list: leave a marker, and only build the row if it is not on the page already
          const stub = document.createComment(''), row = node.firstElementChild;
          stub.__memo = as + ':' + lookup(keyBy, s);
          stub.__sig = sigBy ? lookup(sigBy, s) : ''; // key-state: what can change in a row, so only that row is updated
          stub.__make = () => { const o = []; renderNode(row, s, ctx, o); o[0].__memo = stub.__memo; o[0].__sig = stub.__sig; return o[0]; };
          stubs.push(stub); out.push(stub); return;
        }
        for (const ch of node.childNodes) renderNode(ch, s, ctx, out);
      });
      return;
    }
    if (tag === 'sc-if') {
      if (evalAttr(node.getAttribute('value') || '', scope)) for (const ch of node.childNodes) renderNode(ch, scope, ctx, out);
      return;
    }
    if (tag === 'dc-import') {
      const props = {};
      let name = '';
      for (const a of node.attributes) {
        if (a.name === 'name') name = a.value;
        else if (a.name.indexOf('hint-') !== 0) props[camel(a.name)] = evalAttr(a.value, scope);
      }
      const wrap = document.createElement('div');
      wrap.style.display = 'contents';
      wrap.__comp = name;
      renderComponent(name, props, ctx.key + '/' + name + (ctx.n++)).forEach((n) => wrap.appendChild(n));
      out.push(wrap);
      return;
    }
    const el = node.namespaceURI === SVG_NS ? document.createElementNS(SVG_NS, node.localName) : document.createElement(tag);
    el.__tplAttrs = [];
    for (const a of node.attributes) {
      const nm = a.name;
      if (nm === 'ref') { el.__ref = evalAttr(a.value, scope); continue; }
      if (nm.length > 2 && nm.indexOf('on') === 0) {
        const fn = evalAttr(a.value, scope);
        if (typeof fn === 'function') {
          let type = nm.slice(2);
          if (type === 'change' && (tag === 'input' || tag === 'textarea')) type = 'input';
          (el.__ev || (el.__ev = {}))[type] = fn;
        }
        continue;
      }
      let v = evalAttr(a.value, scope);
      if (v === false && !/^aria-/.test(nm)) continue;
      if (v == null) continue;
      if (v === true && !/^aria-/.test(nm)) v = '';
      el.setAttribute(nm, String(v));
      el.__tplAttrs.push(nm);
    }
    if ((tag === 'input' || tag === 'textarea' || tag === 'select') && el.hasAttribute('value')) { el.__value = el.getAttribute('value'); if (tag === 'textarea') el.value = el.__value; }
    const kids = [];
    for (const ch of node.childNodes) renderNode(ch, scope, ctx, kids);
    kids.forEach((k) => el.appendChild(k));
    out.push(el);
  }

  /* ---------- patch the live page to match ---------- */
  function same(a, b) {
    if (a.nodeType !== b.nodeType) return false;
    if (a.nodeType === 3) return true;
    return a.__memo === b.__memo && a.namespaceURI === b.namespaceURI && a.localName === b.localName && a.__comp === b.__comp;
  }
  function morphChildren(parent, kids) {
    let have = null;
    if (kids.some((k) => k.__make)) {
      const want = new Set(kids.map((k) => k.__memo)); have = new Map();
      for (const c of Array.from(parent.childNodes)) if (c.__memo) { if (want.has(c.__memo)) have.set(c.__memo, c); else parent.removeChild(c); }
    }
    for (let i = 0; i < kids.length; i++) {
      const old = parent.childNodes[i], nw = kids[i];
      if (nw.__make) {
        const row = have.get(nw.__memo);
        if (!row) parent.insertBefore(nw, old || null); else {
          if (row !== old) parent.insertBefore(row, old || null);
          if (row.__sig !== nw.__sig) { morphNode(row, nw.__make()); row.__sig = nw.__sig; }
        }
      } else if (!old) parent.appendChild(nw);
      else if (same(old, nw)) morphNode(old, nw);
      else parent.replaceChild(nw, old);
    }
    while (parent.childNodes.length > kids.length) parent.removeChild(parent.lastChild);
  }
  function morphNode(old, nw) {
    if (old.nodeType === 3) { if (old.data !== nw.data) old.data = nw.data; return; }
    const prev = old.__tplAttrs || [];
    for (const nm of prev) if (!nw.hasAttribute(nm)) old.removeAttribute(nm);
    for (const nm of nw.__tplAttrs || []) { const v = nw.getAttribute(nm); if (old.getAttribute(nm) !== v) old.setAttribute(nm, v); }
    old.__tplAttrs = nw.__tplAttrs; old.__ev = nw.__ev; old.__ref = nw.__ref; old.__comp = nw.__comp;
    if (nw.__value !== undefined && old.value !== nw.__value) old.value = nw.__value;
    if (old.localName === 'canvas' || old.__keep) return; // __keep: a script draws inside this node (the 3D view)
    morphChildren(old, Array.from(nw.childNodes));
  }
  function callRefs(root) {
    const walk = (el) => { if (el.__ref && typeof el.__ref === 'function') { try { el.__ref(el); } catch (err) { console.error(err); } } for (const c of el.children) walk(c); };
    walk(root);
  }

  /* ---------- screens, navigation and styles ---------- */
  const app = document.getElementById('app');
  let current = null;
  const pendingCbs = [];

  function setStyles(name) {
    document.querySelectorAll('style[data-screen]').forEach((s) => { s.disabled = s.getAttribute('data-screen') !== name && s.getAttribute('data-shared') !== '1'; });
  }

  function renderNow() {
    rerenderQueued = false;
    if (!current) return;
    stubs = []; used = new Set(); mounted = []; updated = [];
    const nodes = renderComponent(current, {}, 'root:' + current);
    morphChildren(app, nodes);
    for (const st of stubs) if (st.parentNode) st.replaceWith(st.__make());
    for (const [k, inst] of instances) if (!used.has(k)) { try { inst.componentWillUnmount && inst.componentWillUnmount(); } catch (err) { console.error(err); } instances.delete(k); }
    callRefs(app);
    const mnt = mounted, upd = updated;
    mnt.forEach((i) => { i.__new = false; try { i.componentDidMount && i.componentDidMount(); } catch (err) { console.error(err); } });
    upd.forEach((i) => { try { i.componentDidUpdate && i.componentDidUpdate(); } catch (err) { console.error(err); } });
    pendingCbs.splice(0).forEach((cb) => { try { cb(); } catch (err) { console.error(err); } });
  }
  function queueRender(cb) {
    if (cb) pendingCbs.push(cb);
    if (rerenderQueued) return;
    rerenderQueued = true;
    Promise.resolve().then(renderNow);
  }

  function screenFromHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    return SCREENS[h] && !SCREENS[h].component ? h : 'Main';
  }
  function show(name) {
    if (name === current) return;
    current = name;
    setStyles(name);
    document.title = (SCREENS[name].title || name) + ' · Root Strength';
    app.scrollTop = 0;
    app.textContent = '';
    renderNow();
    const sc = app.querySelector('[style*="overflow-y: auto"]');
    if (sc) sc.scrollTop = 0;
  }
  window.addEventListener('hashchange', () => show(screenFromHash()));

  /* ---------- events ---------- */
  function dispatch(e) {
    let el = e.target;
    while (el && el !== app) {
      const fn = el.__ev && el.__ev[e.type];
      if (fn) { fn(e); return; }
      el = el.parentNode;
    }
  }
  ['click', 'input', 'change', 'keydown', 'pointerdown', 'pointerup', 'focus', 'blur'].forEach((t) => app.addEventListener(t, dispatch, t === 'focus' || t === 'blur'));
  app.addEventListener('click', (e) => {
    if (e.defaultPrevented) return;
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const m = /^(?:\.\/|\/)?([A-Za-z0-9_-]+)\.dc\.html$/.exec(a.getAttribute('href'));
    if (m && SCREENS[m[1]]) { e.preventDefault(); if (location.hash !== '#' + m[1]) location.hash = m[1]; }
  });

  window.RS_APP = true;
  show(screenFromHash());
})();
