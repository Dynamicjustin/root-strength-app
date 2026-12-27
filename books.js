/* Root Strength books: turns the list of money in and out into a year for the tax return. Amounts are in cents.
   It adds up and sorts, it does not give tax advice. Line numbers are from the CRA's form T2125.
   - Tax collected is not income. Fob deposits are not income either: they belong to the member until kept.
   - Home costs count only for the gym's share of the house, and can't make a loss. What doesn't fit is shown so it can be used next year.
   - Equipment is listed apart, because it is normally written off over several years (capital cost allowance). */
(function (root) {
  'use strict';
  var IN = { member: 'Monthly memberships', gym: 'Gym visits and passes', sauna: 'Sauna visits and tokens', merch: 'Shirts and merch', other: 'Other income' };
  var HELD = { deposit: 'Fob deposit received', depositback: 'Fob deposit given back' };
  /* kind: biz = a cost of the gym, home = a cost of the whole house, cap = equipment */
  var OUT = {
    insurance: ['Business insurance', '8690', 'biz'], ads: ['Advertising', '8521', 'biz'], supplies: ['Cleaning and supplies', '8811', 'biz'], purchases: ['Merch bought to sell', '8320', 'biz'], repairs: ['Gym repairs and upkeep', '8960', 'biz'],
    fees: ['Card and bank fees', '8710', 'biz'], licence: ['Permits, licences and dues', '8760', 'biz'], pro: ['Accountant and legal', '8860', 'biz'], phone: ['Phone', '9220', 'biz'], software: ['Apps, website and software', '8810', 'biz'], otherout: ['Other gym cost', '9270', 'biz'], equipment: ['Equipment', 'CCA', 'cap'],
    hydro: ['Hydro', '9945', 'home'], water: ['Water', '9945', 'home'], heat: ['Heat', '9945', 'home'], homeins: ['Home insurance', '9945', 'home'], mortgage: ['Mortgage interest only', '9945', 'home'], proptax: ['Property tax', '9945', 'home'], homefix: ['House upkeep', '9945', 'home'], internet: ['Home internet', '9945', 'home']
  };
  function r(x) { return Math.round(x); }
  function year(rows, set) {
    var live = rows.filter(function (e) { return !e.void; }), inn = {}, out = {}, home = {}, cap = [], gstIn = 0, pstIn = 0, itc = 0, share = set.house > 0 ? Math.min(1, set.gym / set.house) : 0, sales = 0, costs = 0, homeAll = 0;
    live.forEach(function (e) {
      if (e.kind === 'in') { if (HELD[e.cat]) return; var net = e.cents - e.gst - e.pst; inn[e.cat] = (inn[e.cat] || 0) + net; sales += net; gstIn += e.gst; pstIn += e.pst; return; }
      var k = OUT[e.cat]; if (!k) return; var part = (k[2] === 'home' ? share : e.biz / 100), claim = set.gst && e.d >= set.gst ? r(e.gst * part) : 0, cost = r(e.cents * part) - claim; itc += claim;
      if (k[2] === 'cap') cap.push({ d: e.d, note: e.note, cost: cost }); else if (k[2] === 'home') { home[e.cat] = (home[e.cat] || 0) + cost; homeAll += cost; } else { out[e.cat] = (out[e.cat] || 0) + cost; costs += cost; }
    });
    var before = sales - costs, used = Math.max(0, Math.min(homeAll, before));
    return { inn: inn, out: out, home: home, cap: cap, sales: sales, costs: costs, before: before, homeAll: homeAll, homeUsed: used, homeLeft: homeAll - used, net: before - used, share: share, gstIn: gstIn, itc: itc, gstOwed: gstIn - itc, pstIn: pstIn, capAll: cap.reduce(function (a, c) { return a + c.cost; }, 0) };
  }
  function money(c) { return (c < 0 ? '-' : '') + '$' + (Math.abs(c) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function cell(v) { v = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(v) && !/^-?\d+(\.\d+)?$/.test(v)) v = "'" + v; return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; } // a note that starts like a formula can't run in Excel
  function csv(rows) { return '\ufeff' + rows.map(function (x) { return x.map(cell).join(','); }).join('\r\n') + '\r\n'; }
  function d2(c) { return (c / 100).toFixed(2); }
  function label(e) { return e.kind === 'in' ? (e.cents < 0 ? 'Refund, ' : '') + (IN[e.cat] || HELD[e.cat] || e.cat) : (OUT[e.cat] || [e.cat])[0]; }
  function list(rows) { return csv([['Date', 'In or out', 'What for', 'CRA line', 'Member', 'Total', 'GST in it', 'PST in it', 'Gym share %', 'Paid by', 'Note', 'Receipt', 'Crossed out']].concat(rows.slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; }).map(function (e) { return [e.d, e.kind === 'in' ? e.cents < 0 ? 'Refund' : 'In' : 'Out', label(e), e.kind === 'in' ? HELD[e.cat] ? 'not income' : 'sales' : OUT[e.cat][1], e.who, d2(e.cents), d2(e.gst), d2(e.pst), e.kind === 'in' ? '' : OUT[e.cat][2] === 'home' ? 'house share' : e.biz, e.how, e.note, e.pic ? 'yes' : '', e.void ? 'CROSSED OUT, not counted' : '']; }))); }
  function summary(y, t, set, held) {
    var o = [['Root Strength, year ' + y], ['For your accountant. Not tax advice.'], [], ['SALES (without GST and PST)', '', '']]; Object.keys(IN).forEach(function (k) { if (t.inn[k]) o.push([IN[k], '', d2(t.inn[k])]); }); o.push(['Total sales', '', d2(t.sales)], [], ['COSTS OF THE GYM', 'CRA line', '']);
    Object.keys(OUT).forEach(function (k) { if (t.out[k]) o.push([OUT[k][0], OUT[k][1], d2(t.out[k])]); }); o.push(['Total costs', '', d2(t.costs)], ['Left before home costs', '', d2(t.before)], [], ['HOME COSTS, gym share ' + (t.share * 100).toFixed(1) + '%', '9945', '']);
    Object.keys(t.home).forEach(function (k) { o.push([OUT[k][0], '9945', d2(t.home[k])]); }); o.push(['Home costs that can be used this year', '9945', d2(t.homeUsed)], ['Home costs to carry to next year', '', d2(t.homeLeft)], ['LEFT BEFORE EQUIPMENT', '', d2(t.net)], [], ['EQUIPMENT (ask about CCA)', 'Date', '']);
    t.cap.forEach(function (c) { o.push([c.note || 'Equipment', c.d, d2(c.cost)]); }); o.push([], ['GST collected', '', d2(t.gstIn)], ['GST paid that can be claimed back', '', d2(t.itc)], ['GST to send in', '', d2(t.gstOwed)], ['PST collected to send in', '', d2(t.pstIn)], [], ['Fob deposits still held (not income)', '', d2(held)], ['GST number', '', set.gstno], ['PST number', '', set.pstno]); return csv(o);
  }
  var api = { IN: IN, OUT: OUT, HELD: HELD, year: year, money: money, list: list, summary: summary, label: label, cell: cell };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.RS_BOOKS = api;
})(typeof window === 'undefined' ? this : window);
