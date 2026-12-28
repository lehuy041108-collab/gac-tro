'use strict';
/* MÔ PHỎNG: không đụng tới màn hình, chạy được cả trong Node để thử cân bằng. */
const R = Math.random, pick = a => a[R() * a.length | 0], clamp = (v, a, b) => v < a ? a : v > b ? b : v, ri = (a, b) => a + (R() * (b - a + 1) | 0);
const hook = { toast() { }, sfx() { }, ev() { }, pop() { }, move() { }, story() { }, up() { }, tra() { }, sau() { }, nk() { }, tin() { }, xep() { }, ke() { } };
let G = null;
const LV = [[3, 5], [4, 6], [5, 8], [6, 9]], KS = ['kt', 'tk', 'kd'];
const HCOL = ['#1f1a1f', '#2a1d1a', '#3b2520', '#54301f', '#18202b', '#7a4a2a'], SK = ['#f0c8a4', '#e8b78c', '#dba67a', '#c98d62'], TOP = ['#d8483a', '#2f7fd1', '#e0a21b', '#3c9a4a', '#7d4fc0', '#f1ead9', '#1c9c97', '#e58aa6', '#4b5468', '#ef7f3b'], PT = ['#33415f', '#2b2b3a', '#5a4636', '#6d7688', '#3a4a3a'];
const mkLook = sex => ({ sex, hair: sex === 'nu' ? pick([1, 1, 2, 3, 3]) : pick([0, 0, 4, 4, 5]), hc: pick(HCOL), skin: pick(SK), top: pick(TOP), st: ri(0, 3), pt: pick(PT), gl: R() < .3 ? 1 : 0, hp: R() < .22 ? 1 : 0 });
const payOf = s => +((s.kt + s.tk + s.kd) * .16 + Math.max(s.kt, s.tk, s.kd) ** 1.5 * .1).toFixed(1);
/* tránh hai người trùng tên trong một phòng */
const tenMoi = sex => { const c = G ? [...G.staff, ...(G.cand || [])].map(s => s.name.split(' ').pop()) : [], l = TEN[sex].filter(t => !c.includes(t)); return pick(l.length ? l : TEN[sex]); };
function mkPerson(main, lv, o = {}) {
  const sex = R() < .5 ? 'nam' : 'nu', s = { id: ++G.nid, name: pick(HO) + ' ' + tenMoi(sex), look: mkLook(sex), main, nick: bietDanh(G), mood: ri(62, 80), en: 100, xp: 0, job: null, ot: 0, off: 0, tr: pick(Object.keys(TRAIT)), cv: pick(CV[main]) };
  for (const k of KS) s[k] = k === main ? ri(...LV[lv]) : ri(1, 2 + lv);
  Object.assign(s, o); s.pay = o.pay ?? +(payOf(s) * (s.tr === 'tre' ? .8 : 1)).toFixed(1); return s;
}
/* biệt danh trong công ty, người chơi đổi được */
const BIETDANH = ['Bắp', 'Khoai', 'Đậu', 'Mì Gói', 'Su Su', 'Tép', 'Sóc', 'Tèo', 'Tí', 'Mướp', 'Bơ', 'Na', 'Cà Ri', 'Mắm', 'Xíu', 'Bông', 'Cốm', 'Kem', 'Bánh Bao', 'Nhím', 'Vịt', 'Cua', 'Ốc', 'Gạo', 'Nếp', 'Ớt', 'Tiêu', 'Me', 'Chanh', 'Dừa', 'Mít', 'Cóc', 'Bí Ngô', 'Kẹo', 'Trà Đá', 'Lì Xì', 'Wifi', 'Deadline', 'Tăm', 'Gấu', 'Nấm', 'Mầm', 'Bánh Tráng', 'Cà Pháo', 'Sushi', 'Nghêu'];
const bietDanh = g => { const c = g ? [...g.staff, ...(g.cand || [])].map(s => s.nick) : [], l = BIETDANH.filter(t => !c.includes(t)); return pick(l.length ? l : BIETDANH); };
const short = s => s.nick || s.name.split(' ').pop();
function newGame(co, boss, main, look) {
  G = { ver: 1, co, money: 30, day: 1, min: 470, stage: 0, staff: [], cand: [], offers: [], jobs: [], prods: [], nid: 0, rep: 10, eq: 100, items: {}, ch: 0, seen: -1, flags: {}, log: [], wk: { in: 0, out: 0 }, hist: [], evt: 5, rain: 0, rival: 30, von: 0, vonCd: 0, muc: null, done: 0, slow: 0, last: [], debt: 0, end: 0 };
  const b = mkPerson(main, 0, { name: boss, nick: '', boss: 1, pay: 0, tr: 'cham', mood: 85 }); Object.assign(b, { kt: 2, tk: 2, kd: 3 }); b[main] = 5; if (look) b.look = { ...b.look, ...look }; G.staff.push(b);
  const m2 = main === 'kt' ? 'tk' : 'kt', c = mkPerson(m2, 0, { tr: 'can', pay: 1.5, mood: 85, name: m2 === 'kt' ? 'Trần Tú' : 'Lê Ngân' }); Object.assign(c, { kt: 2, tk: 3, kd: 2 }); c[m2] = 5; c.look = { ...mkLook(m2 === 'kt' ? 'nam' : 'nu'), gl: 1 }; G.staff.push(c);
  refreshOffers(); bosung(G); refreshCand(); return G;
}
const T = {
  dow: () => (G.day - 1) % 5, week: () => ((G.day - 1) / 5 | 0) + 1, h: () => G.min / 60,
  work: s => { const h = G.min / 60; if (s.off >= G.day) return 0; const a = s.tr === 'tre' ? 9.5 : 8; return h >= a && h < 12 || h >= 13 && h < 18 || s.ot && h >= 18 && h < 21 ? 1 : 0; }
};
const lvl = () => clamp(G.stage + (G.rep > 60 ? 1 : 0), 0, 3);
function mkOffer() {
  let t; do t = pick(THUE); while (G.offers.some(o => o.ten === t[0]) || G.jobs.some(o => o.ten === t[0]));
  const size = (9 + R() * 10) * [1, 1.9, 4, 8][G.stage], n = {}, sum = t[2] + t[3] + t[4]; KS.forEach((k, i) => n[k] = Math.round(size * t[2 + i] / sum));
  const tot = n.kt + n.tk + n.kd, gap = R() < .25;
  return { id: ++G.nid, ten: t[0], khach: t[1], n, tot, pay: +(tot * (.385 + G.rep * .002) * (gap ? 1.5 : 1)).toFixed(1), days: Math.max(2, Math.round(tot / (gap ? 11 : 6.5) / (1 + G.stage * .7))), gap };
}
function refreshOffers() { while (G.offers.length < 3) G.offers.push(mkOffer()); }
function refreshCand() { G.cand = [0, 1, 2].map(i => mkPerson(i < 1 ? pick(KS) : KS[(T.week() + i) % 3], clamp(lvl() - (R() < .4 ? 1 : 0), 0, 3))); }
const prod = id => G.prods.find(p => p.id === id), jobOf = id => G.jobs.find(j => 'h' + j.id === id);
const on = id => G.staff.filter(s => s.job === id);
function jobName(id) { if (!id) return 'Đang rảnh'; if (id[0] === 'h') { const j = jobOf(id); return j ? j.ten : 'Đang rảnh'; } const [a, b] = id.split(':'), p = prod(+a.slice(1)); return p ? ({ xay: p.v ? 'Nâng cấp ' : 'Làm ', loi: 'Sửa lỗi ', qb: 'Quảng bá ', cs: 'Chăm khách ' })[b] + p.ten : 'Đang rảnh'; }
const say = (t, ic) => { G.log.unshift([G.day, t]); G.log.length = Math.min(G.log.length, 40); hook.toast(t, ic); };
function cash(v, why) { G.money += v; if (v > 0) G.wk.in += v; else G.wk.out -= v; if (why) { const w = G.wk.d || (G.wk.d = {}); w[why] = (w[why] || 0) + v; } }

function eff(s, k) {
  const h = G.min / 60; let e = (.5 + .5 * s.mood / 100) * (s.en > 35 ? 1 : .45 + s.en / 64);
  if (s.tr === 'cham') e *= 1.15; if (s.tr === 'nong') e *= 1.2; if (s.tr === 'cudem' && h < 12) e *= .9; if (s.tr === 'cafe' && G.items.cafe) e *= 1.15;
  if (G.items.bang) e *= 1.06; if (k === 'kd' && G.items.tt) e *= 1.1; if (G.slow > 0) e *= .35; if (pbOn(k)) e *= 1.12; return e;
}
const crowd = (n, m = pbOn('ns') ? 5 : 3) => n <= m ? 1 : Math.sqrt(m / n);
/* một người bỏ công h giờ vào nhu cầu n; trả về [điểm, kỹ năng dùng] */
function put(s, n, h, c) { let b = null; for (const k of KS) if (n[k] > .001 && (!b || s[k] > s[b])) b = k; if (!b) return [0, 'kt']; const v = Math.min(n[b], s[b] * .125 * h * eff(s, b) * c); n[b] -= v; if (n[b] < .001) n[b] = 0; return [v, b]; }
const left = n => n.kt + n.tk + n.kd;
const csNeed = p => p.v ? 1.5 * Math.pow(p.u / 1000, .6) : 0;
const upNeed = p => { const t = 34 * Math.pow(1.3, Math.min(p.v, 9) - 1) * (p.v > 9 ? 1.1 : 1), i = IDEA.find(q => q.id === p.idea), s = left(i.n); return { kt: Math.round(t * i.n.kt / s), tk: Math.round(t * i.n.tk / s), kd: Math.round(t * i.n.kd / s) }; };
function startIdea(id) { const i = IDEA.find(q => q.id === id); if (!i || G.prods.some(p => p.idea === id)) return; const p = { id: ++G.nid, idea: id, ten: i.ten, mau: i.mau, n: { ...i.n }, tot: left(i.n), v: 0, q: 0, qs: 0, qn: 0, bug: 0, bw: 0, u: 0, qb: 0, cs: 0, gia: 1, ads: 0, up: '', h: [] }; G.prods.push(p); say('Bắt đầu làm ' + p.ten + '.', 'sao'); return p; }
function launch(p) {
  const miss = left(p.n) / p.tot, sk = p.qn ? p.qs / p.qn : 3; p.v = 1; p.q = clamp(sk * 8.5 * (1 - miss * .6) + 8, 10, 90); p.bug = clamp(14 + miss * 90 + p.bw * 8, 5, 80); p.u = 12 + G.rep * 1.6; nextUp(p); for (const s of on(`p${p.id}:xay`)) s.mood = Math.min(100, s.mood + 12); hook.sfx('win'); say(`${p.ten} ra mắt rồi. ${Math.round(p.u)} người đầu tiên vào dùng.`, 'sao');
}
function nextUp(p) { p.n = upNeed(p); p.tot = left(p.n); p.qs = p.qn = p.bw = 0; p.up = NC[(p.v - 1) % NC.length]; }
function upgraded(p) { const sk = p.qn ? p.qs / p.qn : 4, g = clamp((sk * 10.5 - p.q) * .3, -1, 9) + (pbOn('tk') ? 6.3 : 5.5) * (1 - p.q / 115), nm = p.up; p.q = clamp(p.q + g, 0, 100); p.bug = clamp(p.bug + 6 + p.bw * 5, 0, 100); p.v++; p.u *= 1.05; nextUp(p); hook.sfx('win'); say(`${p.ten} bản ${p.v}: ${nm}. Chất lượng lên ${Math.round(p.q)}.`, 'sao'); }
const market = p => IDEA.find(q => q.id === p.idea).tt * (1 + .32 * (p.v - 1)) * (1 + G.stage * .15) * (1 + cnTT());
const PR = [{ ten: 'Miễn phí', r: .12, g: 1.35, c: 0 }, { ten: 'Vừa túi', r: 1, g: 1, c: 0 }, { ten: 'Cao cấp', r: 1.7, g: .6, c: .006 }];
/* càng đông thì tỉ lệ người trả tiền càng thấp */
const traTien = u => u < 20000 ? u : 20000 + (u - 20000) * .5;
const revenue = p => p.v ? traTien(p.u) * IDEA.find(q => q.id === p.idea).gia * PR[p.gia].r * (.6 + p.q / 130) * .86 : 0, server = p => p.v ? p.u * .0006 * (G.items.chu ? .5 : 1) : 0;
const wages = () => G.staff.reduce((a, s) => a + s.pay, 0), weekCost = () => wages() + lonTuan() + dienNuoc() + G.lon.no * laiSuat() + STAGE[G.stage].rent + G.prods.reduce((a, p) => a + (server(p) + (p.v ? p.ads : 0)) * 5, 0), weekIn = () => G.prods.reduce((a, p) => a + revenue(p) * 5, 0);
const ADS = () => [0, 1, 5, 20, 60].slice(0, G.stage + 2);

/* 10 phút trong game */
function tick() {
  G.min += 10; const h = 1 / 6; if (G.slow > 0 && G.min >= 480 && G.min < 1080) G.slow -= h;
  const out = {};
  for (const s of G.staff) {
    if (!T.work(s)) { if (G.min / 60 >= 12 && G.min / 60 < 13) s.en = Math.min(100, s.en + 1.6); continue; }
    const ot = G.min >= 1080; let dr = (s.job ? 6.2 : 2) * (s.tr === 'cham' ? 1.12 : 1) * (G.items.quat ? .85 : 1) * (ot ? (s.tr === 'cudem' ? .8 : 1.5) : 1); if (G.items.cafe) dr -= .7; s.en = clamp(s.en - dr * h, 0, 100);
    const id = s.job; if (!id) continue; const c = crowd(on(id).length); let v = 0, k = 'kt';
    if (id[0] === 'h') { const j = jobOf(id); if (!j) { s.job = null; continue; } [v, k] = put(s, j.n, h, c); j.qs += v * s[k]; j.qn += v; }
    else {
      const [a, b] = id.split(':'), p = prod(+a.slice(1)); if (!p) { s.job = null; continue; }
      if (b === 'xay') { [v, k] = put(s, p.n, h, c); p.qs += v * s[k]; p.qn += v; p.bw += v / p.tot * (s.tr === 'can' ? .4 : 1.2 - s[k] * .06); }
      else if (b === 'loi') { v = s.kt * .125 * h * eff(s, 'kt') * c; p.bug = Math.max(0, p.bug - v * 2.6 / Math.pow(p.v, .35)); }
      else if (b === 'qb') { k = 'kd'; v = s.kd * .125 * h * eff(s, 'kd') * c; p.qb += v; }
      else { k = 'kd'; v = (s.kd * .65 + s.tk * .35) * .125 * h * eff(s, 'kd') * c; p.cs += v; }
    }
    if (v) { s.xp += v * (s.tr === 'hoc' ? 2 : 1) * (G.items.sach ? 1.5 : 1); const nx = 14 * s[k]; if (s.xp > nx && s[k] < 10) { s.xp -= nx; s[k]++; G.log.unshift([G.day, `${short(s)} lên tay nghề: ${KY[k]} ${s[k]}.`]); G.log.length = Math.min(G.log.length, 40); hook.up(s, k); } out[s.id] = k; }
  }
  if (G.min % 30 === 0) hook.pop(out);
  for (const j of [...G.jobs]) if (left(j.n) <= .01) finishJob(j);
  for (const p of G.prods) if (left(p.n) <= .01) p.v ? upgraded(p) : launch(p);
  if (G.min % 60 === 0) { checkCh(); if (G.min === 600 || G.min === 840) maybeEv(); }
  if (G.min >= 1440 + 0) nextDay();
}
function finishJob(j) {
  if (j.nb) return xongNB(j);
  const late = G.day > j.due, q = j.qn ? j.qs / j.qn : 3, bon = q >= 6 ? 1.15 : 1, v = +(j.pay * (late ? .85 : bon)).toFixed(1); G.jobs.splice(G.jobs.indexOf(j), 1); for (const s of on('h' + j.id)) { s.job = null; s.mood = Math.min(100, s.mood + 4); }
  cash(v, 'Làm thuê'); G.done++; G.rep = clamp(G.rep + (late ? 0 : q >= 6 ? 3 : 2), 0, 100); hook.sfx('coin'); say(`Giao xong "${j.ten}"${late ? ', trễ chút mà khách vẫn vui' : q >= 6 ? ', khách khen đẹp' : ''}. Nhận ${tien(v)}.`, 'tien');
}
function tien(v) { const s = v < 0 ? '-' : ''; v = Math.abs(v); return s + (v >= 1000 ? (v / 1000).toFixed(v >= 10000 ? 1 : 2).replace(/\.?0+$/, '').replace('.', ',') + ' tỷ' : (v >= 100 || Math.abs(v - Math.round(v)) < .05 ? Math.round(v) : v.toFixed(1).replace('.', ',')) + ' triệu'); }
const so = v => Math.round(v).toString().replace(/\B(?=(\d{3})+$)/g, '.');

function nextDay() {
  /* sản phẩm */
  for (const p of G.prods) if (p.v) {
    const r = revenue(p), sv = server(p), need = csNeed(p); p.short = need > .3 ? clamp(1 - p.cs / need, 0, 1) : 0; cash(r, 'Bán sản phẩm'); if (sv) cash(-sv, 'Máy chủ'); let ads = p.ads; if (ads > G.money) ads = 0; if (ads) cash(-ads, 'Quảng cáo');
    const M = market(p), room = Math.max(0, 1 - p.u / M), qf = clamp((p.q - 12) / 50, 0, 1.7), riv = G.ch >= 3 && p.q < G.rival ? .55 : 1;
    const add = (p.u * .075 * qf * PR[p.gia].g * riv + p.qb * (6 + p.u * .0032) * qf * PR[p.gia].g + ads * 14 * qf * PR[p.gia].g * riv) * room * (p.u > 30000 ? Math.pow(30000 / p.u, .3) : 1) * (.8 + G.rep / 250), out = p.u * (.006 + p.bug / 100 * .06 + p.short * .028 + PR[p.gia].c);
    p.d = add - out; p.u = Math.max(5, p.u + add - out); p.h.push(Math.round(p.u)); if (p.h.length > 60) p.h.shift(); p.bug = clamp(p.bug + (.7 + Math.log10(p.u + 1) * .45) * (G.items.chu ? .5 : 1) * (pbOn('kt') ? .7 : 1), 0, 100); p.qb = p.cs = 0;
    G.rep = clamp(G.rep + (p.q > 60 && p.bug < 20 ? .35 : 0) - (p.bug > 50 ? .6 : 0) - (p.short > .6 && p.u > 800 ? .3 : 0), 0, 100);
  }
  if (G.items.ca) G.rep = clamp(G.rep + .15, 0, 100); if (G.ch >= 3) G.rival = Math.min(88, G.rival + .42);
  /* con người */
  const joy = (pbOn('ns') ? 5 : 0) + (G.lon.cn.dl ? 5 : 0) + (G.items.cay ? 3 : 0) + (G.items.lanh ? 4 : 0) + (G.items.bb ? 5 : 0) + (G.items.quat ? 3 : -2) + (G.flags.meo ? 3 : 0) + Math.min(9, G.staff.filter(s => s.tr === 'vui').length * 4) - Math.min(8, G.staff.filter(s => s.tr === 'nong').length * 3), fri = T.dow() === 4;
  for (const s of [...G.staff]) {
    s.en = clamp(s.en + (s.ot ? 34 : 50) + (s.off === G.day ? 35 : 0) + (G.items.sofa ? 6 : 0) + (fri ? 45 : 0), 0, 100);
    const aim = clamp(56 + joy + (s.en < 45 ? -26 : s.en > 80 ? 6 : 0) - (s.ot ? 14 : 0) + (s.boss ? 14 : 0) + clamp((s.pay / Math.max(.5, payOf(s)) - 1) * 35, -14, 14) - (s.owed ? 35 : 0), 0, 100); s.mood += (aim - s.mood) * .22;
    if (s.mood < 22 && !s.boss) { s.warn = (s.warn || 0) + 1; if (s.warn === 1) say(`${short(s)} đang xuống tinh thần, hỏi thăm một câu đi.`, 'tim'); if (s.warn > 2) { s.off = G.day + 1; s.mood += 34; s.en = 100; s.warn = 0; say(`${short(s)} xin nghỉ một ngày về quê cho khỏe lại.`, 'tim'); } } else s.warn = 0;
  }
  for (const j of G.jobs) if (G.day === j.due) say(`"${j.ten}" hẹn giao hôm nay. Trễ chút cũng không sao, khách trả 85%.`, 'gio');
  if (fri) { const w = wages(), rent = STAGE[G.stage].rent; cash(-w, 'Lương'); cash(-rent, 'Tiền nhà'); lonNgay(1); for (const s of G.staff) s.owed = G.money < -5; G.hist.push({ w: T.week(), in: G.wk.in, out: G.wk.out, m: G.money, u: U(G), d: G.wk.d }); if (G.hist.length > 40) G.hist.shift(); const net = G.wk.in - G.wk.out; say(`Hết tuần ${T.week()}: ${net >= 0 ? 'lời' : 'lỗ'} ${tien(Math.abs(net))}. Đã trả lương, tiền nhà${G.stage ? ', thuế' : ''}.`, 'tien'); G.wk = { in: 0, out: 0 }; }
  if (!fri) lonNgay(0); G.min -= 1440; G.day++; G.evt--; if (G.vonCd > 0) G.vonCd--; G.rain = R() < .3 ? 1 : 0;
  if (fri) refreshCand(); if (R() < .5 || G.offers.length < 2) { if (G.offers.length > 2) G.offers.shift(); refreshOffers(); }
  if (G.muc && G.day >= G.muc.day) { const ok = U(G) >= G.muc.u; G.rep = clamp(G.rep + (ok ? 6 : -8), 0, 100); for (const s of G.staff) s.mood = clamp(s.mood + (ok ? 8 : -8), 0, 100); say(ok ? 'Đạt mục tiêu đã hứa với chị Hà. Uy tín tăng.' : 'Chưa đạt mục tiêu đã hứa với chị Hà. Buổi họp hơi căng.', 'nguoi'); G.muc = null; }
  if (G.money < 0) { G.debt++; const lim = -(12 + wages() * 1.5); if (G.debt === 1) say('Két đang âm. Nhận thêm việc làm thuê là ổn lại thôi.', 'tien'); if (G.money < lim || G.debt > 7) broke(); } else G.debt = 0;
  hook.move();
}
function broke() { if (!G.flags.vay) { G.flags.vay = 1; const v = Math.ceil(-G.money + 10 + wages() * 2 + STAGE[G.stage].rent); G.money += v; G.rep = clamp(G.rep - 5, 0, 100); G.debt = 0; hook.ev({ ten: 'Mẹ bán đôi bò', ai: 'me', noi: `Mẹ nghe giọng con là mẹ biết. Mẹ gửi ${tien(v)}, khỏi trả. Nhưng nhà mình hết bò rồi nghe con.`, chon: [['Con cảm ơn mẹ', 'Lần này phải giữ tiền cho kỹ.', () => { }]] }); } else { const v = Math.ceil(-G.money + 5 + wages() + STAGE[G.stage].rent); G.money += v; G.debt = 0; G.rep = clamp(G.rep - 3, 0, 100); hook.ev({ ten: 'Cô Sáu cho mượn', ai: 'sau', noi: `Làm ăn có lúc này lúc kia. Cô cho mượn ${tien(v)}, chừng nào dư thì trả, không dư thì qua ăn cơm với cô.`, chon: [['Dạ con cảm ơn cô', 'Cô xách giỏ đi về, để lại thêm nải chuối.', () => { }]] }); } }
function quit(s) { const tr = laTruong(s); if (tr) G.lon.pb[tr].s = 0; const i = G.staff.indexOf(s); if (i >= 0) G.staff.splice(i, 1); hook.move(); }
const Act = s => ({ tien: v => cash(v, 'Chuyện bất ngờ'), vui: v => G.staff.forEach(q => q.mood = clamp(q.mood + v, 0, 100)), suc: v => G.staff.forEach(q => q.en = clamp(q.en + v, 0, 100)), uy: v => G.rep = clamp(G.rep + v, 0, 100), cham: h => G.slow += h, dung: (f, m = 0) => G.prods.forEach(p => { if (p.v) p.u = Math.max(5, p.u * (1 + f) + m); }), chat: v => G.prods.forEach(p => { if (p.v) p.q = clamp(p.q + v, 0, 100); }), nghi: q => quit(q) });
function maybeEv() { if (G.evt > 0) return; const l = EV.filter(e => !G.last.includes(e.id) && e.dk(G)); if (!l.length) return; const e = pick(l); G.last.push(e.id); while (G.last.length > 5) G.last.shift(); G.evt = 6 + R() * 4; const s = pick(G.staff.filter(q => !q.boss)); if (!s && /\{s\}/.test(e.noi + e.ten)) return; hook.ev(e, s); }
function runEv(e, i, s) { const c = e.chon[i], q = c[2](G, Act(s), s), r = typeof q === 'string' ? q : c[1]; const t = r.replace(/\{s\}/g, s ? short(s) : ''); G.log.unshift([G.day, t]); return t; }
function checkCh() { const c = CHUONG[G.ch]; if (G.ch >= CHUONG.length - 1) return; if (c.dich(G).every(d => d[1] >= d[2])) { if (c.thuong) cash(c.thuong, 'Thưởng chương'); G.ch++; const n = CHUONG[G.ch]; if (n.vao) n.vao(G); hook.sfx('win'); hook.story(c); } }
/* hành động của người chơi */
const Do = {
  nhan(id) { const i = G.offers.findIndex(o => o.id === id); if (i < 0) return; if (G.jobs.filter(j => !j.nb).length >= 2 + G.stage) return 'Đang ôm nhiều việc quá, giao bớt rồi hãy nhận.'; const o = G.offers.splice(i, 1)[0]; Object.assign(o, { due: G.day + o.days, qs: 0, qn: 0 }); G.jobs.push(o); },
  bo(id) { const i = G.jobs.findIndex(o => o.id === id); if (i < 0) return; if (G.jobs[i].nb) return; const j = G.jobs.splice(i, 1)[0]; for (const s of on('h' + j.id)) s.job = null; G.rep = clamp(G.rep - 4, 0, 100); return `Trả lại "${j.ten}", uy tín giảm.`; },
  giao(sid, id) { const s = G.staff.find(q => q.id === sid); if (s) s.job = s.job === id ? null : id; },
  tuyen(id) { const i = G.cand.findIndex(s => s.id === id); if (i < 0) return; if (G.staff.length >= STAGE[G.stage].cap) return `${STAGE[G.stage].ten} hết chỗ ngồi rồi. Chuyển chỗ rộng hơn ở mục Mua sắm.`; const s = G.cand.splice(i, 1)[0]; G.staff.push(s); hook.sfx('coin'); say(`${s.name} vào làm.`, 'nguoi'); hook.move(); },
  duoi(id) { const s = G.staff.find(q => q.id === id); if (!s || s.boss) return; cash(-s.pay, 'Lương'); quit(s); G.staff.forEach(q => q.mood = clamp(q.mood - 6, 0, 100)); return `${short(s)} rời công ty, nhận thêm một tuần lương.`; },
  thuong(id) { const s = G.staff.find(q => q.id === id), v = +(s.pay * .5 + .5).toFixed(1); if (G.money < v) return 'Không đủ tiền thưởng.'; cash(-v, 'Thưởng'); s.mood = clamp(s.mood + 16, 0, 100); return `Thưởng ${short(s)} ${tien(v)}.`; },
  luong(id) { const s = G.staff.find(q => q.id === id); s.pay = +(s.pay * 1.15 + .1).toFixed(1); s.mood = clamp(s.mood + 10, 0, 100); return `Lương ${short(s)} giờ là ${tien(s.pay)} một tuần.`; },
  tra() { const v = +(G.staff.length * .15 + .2).toFixed(1); if (G.tra === G.day) return 'Bữa nay uống rồi, mai đãi tiếp.'; if (G.money < v) return 'Chưa đủ tiền trà sữa.'; cash(-v, 'Trà sữa'); G.tra = G.day; for (const s of G.staff) { s.mood = clamp(s.mood + 7, 0, 100); s.en = clamp(s.en + 5, 0, 100); } hook.tra(); },
  nghi(id) { const s = G.staff.find(q => q.id === id); s.off = s.off >= G.day ? 0 : (G.min >= 1080 ? G.day + 1 : G.day); hook.move(); },
  mua(k) { const i = ITEM[k]; if (G.items[k] || i.st > G.stage) return; if (G.money < i.gia) return 'Chưa đủ tiền mua.'; cash(-i.gia, 'Mua sắm'); G.items[k] = 1; hook.sfx('coin'); hook.move(1); },
  doi() { const n = STAGE[G.stage + 1]; if (!n) return; if (U(G) < n.moc) return `Cần ${so(n.moc)} người dùng.`; if (G.money < n.move) return 'Chưa đủ tiền dọn.'; cash(-n.move, 'Dọn nhà'); G.stage++; G.staff.forEach(s => s.mood = clamp(s.mood + 10, 0, 100)); refreshCand(); G.offers = []; refreshOffers(); hook.sfx('win'); say(`Dọn sang ${n.ten.toLowerCase()}.`, 'nha'); hook.move(2); },
  von(score) { const v = VON[G.von]; const f = score / 6; if (f < .34) { G.vonCd = 4; G.rep = clamp(G.rep - 2, 0, 100); return null; } const t = Math.round(v.tien * (.7 + f * .5) / 5) * 5, ph = Math.round(v.phan * (1.35 - f * .45)); return { t, ph }; },
  ky(o) { const u = Math.round(U(G) * 1.6 / 10) * 10; G.money += o.t; G.wk.in += o.t; G.eq -= o.ph; G.von++; G.vonCd = 10; G.muc = { u, day: G.day + 15 }; hook.sfx('win'); say(`Nhận ${tien(o.t)} vốn. Hứa đạt ${so(u)} người dùng trong 15 ngày.`, 'tien'); }
};
if (typeof module !== 'undefined') module.exports = {};
