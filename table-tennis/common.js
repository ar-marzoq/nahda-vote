/* مشترك بين صفحة الدوري ولوحة الإدارة */
var SB = 'https://ttbzddqkiwzvwxzqkplm.supabase.co', KEY = 'sb_publishable_TwoP6f7968_xGpTpDRwl7g_olvo-ftO';
function rpc(fn, body, ms) {
  var ac = new AbortController(), tm = setTimeout(function () { ac.abort(); }, ms || 15000);
  return fetch(SB + '/rest/v1/rpc/' + fn, { method: 'POST', signal: ac.signal, headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + KEY }, body: JSON.stringify(body || {}) })
    .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); }).finally(function () { clearTimeout(tm); });
}
var EN = 0; try { EN = localStorage.getItem('nv_lang') === 'en' ? 1 : 0; } catch (e) {}
function L(ar, en) { return EN ? en : ar; }
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
var MO = [['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'], ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']];
var WD = [['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']];
function day(iso) { var d = new Date(iso + 'T00:00:00Z'); return isNaN(d) ? '' : WD[EN][d.getUTCDay()] + ' ' + d.getUTCDate() + ' ' + MO[EN][d.getUTCMonth()]; }
function riyadh(ts) { return new Date(+new Date(ts) + 3 * 36e5); }
function dayTime(ts) { var d = riyadh(ts), h = d.getUTCHours(), m = ('0' + d.getUTCMinutes()).slice(-2); return day(TT.iso(d)) + L('، ', ', ') + (h % 12 || 12) + ':' + m + ' ' + (h < 12 ? L('ص', 'am') : L('م', 'pm')); }
var SKEW = 0; function now() { return Date.now() + SKEW; }
function today() { return TT.iso(riyadh(now())); }
function regOpen(S) { return S.settings.open && now() < +new Date(S.settings.close_at || 8e15); }
var GN = [['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح'], ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']];
function roundName(s) { return { 2: L('النهائي', 'Final'), 4: L('نصف النهائي', 'Semi-finals'), 8: L('ربع النهائي', 'Quarter-finals') }[s] || L('دور الـ' + s, 'Round of ' + s); }
function matchName(m) { return m.kind === 'g' ? L('المجموعة ' + GN[0][m.g], 'Group ' + GN[1][m.g]) : m.kind === 't' ? L('المركز الثالث', 'Third place') : roundName(m.size); }
function fromName(f, b) { if (!f) return L('لم يتحدد', 'To be decided'); if (f.g != null) return L((f.pos ? 'ثاني' : 'أول') + ' المجموعة ' + GN[0][f.g], (f.pos ? 'Runner-up' : 'Winner') + ' Group ' + GN[1][f.g]); var m = b.byId[f.w || f.l]; if (!m) return L('لم يتحدد', 'To be decided'); return f.w ? L('الفائز من المباراة ' + m.no, 'Winner of match ' + m.no) : L('الخاسر من المباراة ' + m.no, 'Loser of match ' + m.no); }
