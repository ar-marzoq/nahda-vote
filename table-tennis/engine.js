/* محرك دوري نهضة لتنس الطاولة: القرعة والأدوار والترتيب والمواعيد. لا يلمس الصفحة. */
(function (G) {
'use strict';
var TT = {};
TT.DIVS = { A: { ar: 'Y7–Y8', en: 'Y7–Y8', g: ['Y7', 'Y8'] }, B: { ar: 'Y9–Y13', en: 'Y9–Y13', g: ['Y9', 'Y10', 'Y11', 'Y12', 'Y13'] }, ALL: { ar: 'Y7–Y13', en: 'Y7–Y13', g: ['Y7', 'Y8', 'Y9', 'Y10', 'Y11', 'Y12', 'Y13'] } };
TT.divKeys = function (st) { return st.settings.merge ? ['ALL'] : ['A', 'B']; };
TT.inDiv = function (players, k) { return players.filter(function (p) { return TT.DIVS[k].g.indexOf(p.g) >= 0; }); };

/* الاسم الأول + العائلة، مع إبقاء الأسماء المركبة كاملة */
var PRE = /^(أبو|ابو|أبا|ابا|أبي|ابي|با|آل|ال|بن|ابن|ديو|al|bin)$/i;
TT.short = function (p, en) {
  var w = String(en ? p.en : p.ar).trim().split(/\s+/);
  if (w.length < 3) return w.join(' ');
  var f = w[0], i = 1; if (/^(عبد|أبو|ابو|الأمير|الامير)$/.test(f)) f += ' ' + w[i++];
  var j = w.length - 1; if (j - 1 >= i && (PRE.test(w[j - 1]) || (w[j] === 'رضا' && w[j - 1] === 'علي'))) j--;
  return f + ' ' + w.slice(Math.max(i, j)).join(' ');
};
TT.names = function (players, en) { /* id -> اسم مختصر، والكامل عند التشابه */
  var n = {}, c = {}; players.forEach(function (p) { var s = TT.short(p, en); n[p.id] = s; c[s] = (c[s] || 0) + 1; });
  players.forEach(function (p) { if (c[n[p.id]] > 1) n[p.id] = (en ? p.en : p.ar); });
  return n;
};

function rnd(n) { var c = G.crypto || (typeof require !== 'undefined' && require('crypto').webcrypto), a = new Uint32Array(1), m = Math.floor(4294967296 / n) * n; do { c.getRandomValues(a); } while (a[0] >= m); return a[0] % n; }
TT.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
function seeds(n) { var s = [1]; while (s.length < n) { var m = s.length * 2 + 1, o = []; s.forEach(function (x) { o.push(x, m - x); }); s = o; } return s; }
TT.groupCount = function (n) { return n < 6 ? 1 : n < 12 ? 2 : n < 24 ? 4 : 8; };
TT.draw = function (ids, fmt) {
  var o = TT.shuffle(ids), d = { fmt: fmt, order: o, bo: 3, fbo: 5, R: {}, D: {}, at: new Date().toISOString() };
  if (fmt === 'ko') { var z = 1; while (z < o.length) z *= 2; d.slots = seeds(z).map(function (s) { return s <= o.length ? o[s - 1] : null; }); }
  else { var g = TT.groupCount(o.length); d.groups = []; for (var i = 0; i < g; i++) d.groups.push([]); o.forEach(function (x, i) { d.groups[i % g].push(x); }); }
  return d;
};
TT.countMatches = function (n, fmt) {
  if (fmt === 'ko') return n - 1 + (n >= 4 ? 1 : 0);
  var g = TT.groupCount(n), t = 0; for (var i = 0; i < g; i++) { var k = Math.floor(n / g) + (i < n % g ? 1 : 0); t += k * (k - 1) / 2; }
  return t + 2 * g - 1 + (g >= 2 ? 1 : 0);
};

/* صحة نتيجة الشوط: 11 نقطة بفارق نقطتين، وبعد 10-10 حتى الفارق نقطتان */
TT.setOk = function (x, y) { var h = Math.max(x, y), l = Math.min(x, y); return l >= 0 && ((h === 11 && l <= 9) || (h > 11 && h - l === 2)); };
TT.score = function (s) { var a = 0, b = 0; (s || []).forEach(function (q) { if (q[0] > q[1]) a++; else if (q[1] > q[0]) b++; }); return [a, b]; };
TT.checkSets = function (s, bo) { /* null = سليمة */
  var need = (bo + 1) / 2, a = 0, b = 0;
  for (var i = 0; i < s.length; i++) { if (a === need || b === need) return { i: i, why: 'extra' }; if (!TT.setOk(s[i][0], s[i][1])) return { i: i, why: 'set' }; if (s[i][0] > s[i][1]) a++; else b++; }
  return null;
};
function finish(m, R) {
  m.ready = m.a != null && m.b != null; m.s = []; m.w = null; m.l = null;
  var r = R[m.id]; if (!m.ready || !r || r.a !== m.a || r.b !== m.b) return m;
  m.s = r.s || []; m.sc = TT.score(m.s); var need = (m.bo + 1) / 2;
  if (r.wo) { m.wo = true; m.w = r.wo === 'a' ? m.a : m.b; } else if (m.sc[0] === need) m.w = m.a; else if (m.sc[1] === need) m.w = m.b;
  if (m.w != null) m.l = m.w === m.a ? m.b : m.a;
  return m;
}
function rr(ids) { /* جدول الكل ضد الكل بطريقة الدائرة */
  var a = ids.slice(), out = []; if (a.length % 2) a.push(null); var n = a.length;
  for (var r = 0; r < n - 1; r++) { var row = []; for (var i = 0; i < n / 2; i++) { var x = a[i], y = a[n - 1 - i]; if (x != null && y != null) row.push(r % 2 ? [y, x] : [x, y]); } out.push(row); a.splice(1, 0, a.pop()); }
  return out;
}
/* الترتيب: النقاط (فوز 2، خسارة 1، انسحاب 0)، ثم مواجهات المتعادلين: النقاط فنسبة الأشواط فنسبة نقاط اللعب */
TT.table = function (ids, ms) {
  function calc(set) {
    var T = {}; set.forEach(function (i) { T[i] = { id: i, p: 0, w: 0, l: 0, pts: 0, gf: 0, ga: 0, pf: 0, pa: 0 }; });
    ms.forEach(function (m) { if (m.w == null || !T[m.a] || !T[m.b]) return; var A = T[m.a], B = T[m.b], W = T[m.w], L = T[m.l], need = (m.bo + 1) / 2;
      A.p++; B.p++; W.w++; W.pts += 2; L.l++; if (!m.wo) L.pts++;
      if (m.wo) { W.gf += need; L.ga += need; W.pf += need * 11; L.pa += need * 11; }
      else { A.gf += m.sc[0]; A.ga += m.sc[1]; B.gf += m.sc[1]; B.ga += m.sc[0]; m.s.forEach(function (q) { A.pf += q[0]; A.pa += q[1]; B.pf += q[1]; B.pa += q[0]; }); } });
    return T;
  }
  function q(a, b) { return b ? a / b : a ? 1e9 + a : 0; }
  var T = calc(ids), by = {}; ids.forEach(function (i) { (by[T[i].pts] = by[T[i].pts] || []).push(i); });
  var out = []; Object.keys(by).map(Number).sort(function (a, b) { return b - a; }).forEach(function (k) {
    var g = by[k]; if (g.length > 1) { var S = calc(g); g.sort(function (x, y) { x = S[x]; y = S[y]; return y.pts - x.pts || q(y.gf, y.ga) - q(x.gf, x.ga) || q(y.pf, y.pa) - q(x.pf, x.pa) || q(T[y.id].gf, T[y.id].ga) - q(T[x.id].gf, T[x.id].ga) || q(T[y.id].pf, T[y.id].pa) - q(T[x.id].pf, T[x.id].pa) || ids.indexOf(x.id) - ids.indexOf(y.id); }); }
    g.forEach(function (i) { out.push(T[i]); }); });
  return out;
};
TT.build = function (d) {
  var o = { fmt: d.fmt, groups: [], rounds: [], all: [], champion: null, second: null, third: null }, first = [], R = d.R || {}, D = d.D || {};
  if (d.fmt === 'groups') {
    o.groups = d.groups.map(function (ids, gi) {
      var ms = []; rr(ids).forEach(function (row, r) { row.forEach(function (x, k) { ms.push(finish({ id: 'g' + gi + '-' + r + '-' + k, kind: 'g', g: gi, r: r, a: x[0], b: x[1], bo: d.bo, date: D['g' + gi + '-' + r + '-' + k] }, R)); }); });
      return { i: gi, ids: ids, ms: ms, table: TT.table(ids, ms), done: ms.every(function (m) { return m.w != null; }) };
    });
    var maxr = 0; o.groups.forEach(function (g) { g.ms.forEach(function (m) { maxr = Math.max(maxr, m.r); }); });
    for (var r = 0; r <= maxr; r++) o.groups.forEach(function (g) { g.ms.forEach(function (m) { if (m.r === r) o.all.push(m); }); });
    var q = function (gi, pos) { var g = o.groups[gi]; return { id: g.done ? g.table[pos].id : null, from: { g: gi, pos: pos } }; }, n = o.groups.length, i;
    if (n === 1) first = [[q(0, 0), q(0, 1)]];
    else { for (i = 0; i < n; i += 2) first.push([q(i, 0), q(i + 1, 1)]); for (i = 0; i < n; i += 2) first.push([q(i + 1, 0), q(i, 1)]); }
  } else for (var j = 0; j < d.slots.length; j += 2) first.push([{ id: d.slots[j] }, { id: d.slots[j + 1] }]);
  var cur = first, ri = 0;
  for (;;) {
    var size = cur.length * 2, ms = cur.map(function (p, k) {
      var id = 'k' + size + '-' + k, m = { id: id, kind: size === 2 ? 'f' : 'k', size: size, k: k, a: p[0].id, b: p[1].id, fa: p[0].from, fb: p[1].from, bo: size === 2 ? d.fbo : d.bo, date: D[id] };
      if (d.fmt === 'ko' && ri === 0 && (m.a == null || m.b == null)) { m.bye = true; m.w = m.a != null ? m.a : m.b; m.s = []; return m; }
      return finish(m, R); });
    o.rounds.push({ size: size, ms: ms });
    if (size === 2) break;
    if (size === 4 && !ms[0].bye && !ms[1].bye) { var t = o.thirdM = { id: 'k3', kind: 't', a: ms[0].l == null ? null : ms[0].l, b: ms[1].l == null ? null : ms[1].l, fa: { l: ms[0].id }, fb: { l: ms[1].id }, bo: d.bo, date: D.k3 }; finish(t, R); }
    cur = []; for (var h = 0; h < ms.length; h += 2) cur.push([{ id: ms[h].w, from: { w: ms[h].id } }, { id: ms[h + 1].w, from: { w: ms[h + 1].id } }]); ri++;
  }
  o.rounds.forEach(function (r) { if (r.size === 2 && o.thirdM) o.all.push(o.thirdM); r.ms.forEach(function (m) { if (!m.bye) o.all.push(m); }); });
  var f = o.rounds[o.rounds.length - 1].ms[0]; o.final = f; o.champion = f.w; o.second = f.l;
  if (o.thirdM) o.third = o.thirdM.w; else if (d.fmt === 'groups') { var g0 = o.groups[0]; if (g0.done && g0.table[2]) o.third = g0.table[2].id; } else if (o.rounds.length > 1) { o.rounds[o.rounds.length - 2].ms.forEach(function (m) { if (!m.bye && m.l != null) o.third = m.l; }); }
  o.all.forEach(function (m, i) { m.no = i + 1; }); o.byId = {}; o.all.forEach(function (m) { o.byId[m.id] = m; });
  return o;
};

/* المواعيد: عدد مباريات في اليوم، بلا مباراتين للاعب في يوم، ولا يبدأ دور قبل انتهاء ما قبله */
TT.iso = function (t) { var d = new Date(t); return d.getUTCFullYear() + '-' + ('0' + (d.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + d.getUTCDate()).slice(-2); };
TT.schedule = function (d, opt) {
  var b = TT.build(d), D = Object.assign({}, d.D), day = Date.parse(opt.start + 'T00:00:00Z'), DAY = 864e5, per = Math.max(1, opt.per | 0);
  function ok(t) { return opt.days.indexOf(new Date(t).getUTCDay()) >= 0 && opt.skip.indexOf(TT.iso(t)) < 0; }
  function next(t) { var n = 0; while (!ok(t) && n++ < 400) t += DAY; return t; }
  var stages = {}; b.all.forEach(function (m) { if (m.w != null) return; var k = m.kind === 'g' ? 1e6 : m.kind === 't' ? 2 : m.size; (stages[k] = stages[k] || []).push(m); });
  day = next(day);
  Object.keys(stages).map(Number).sort(function (x, y) { return y - x; }).forEach(function (k) {
    var left = stages[k].slice();
    while (left.length) { var used = {}, n = 0, rest = [];
      left.forEach(function (m) { var c = m.kind === 'g' && (used[m.a] || used[m.b]); if (n < per && !c) { D[m.id] = TT.iso(day); if (m.kind === 'g') { used[m.a] = used[m.b] = 1; } n++; } else rest.push(m); });
      left = rest; day = next(day + DAY); }
  });
  return D;
};
G.TT = TT; if (typeof module !== 'undefined') module.exports = TT;
})(typeof window !== 'undefined' ? window : globalThis);
