'use strict';
/* GIAO NƯỚC: xe máy tới đầu hẻm (khung nhỏ #ngoai), anh shipper lên phòng, mọi người bu lại lấy ly, nói vài câu rồi anh đi.
   Người thứ 3 trong thoại ('3>') là shipper. */
C('dat_nuoc', 'Khát quá, đặt nước không {b}?|Đặt. Cho tui trà đào.|Ok, gom cả phòng rồi, có người chở tới liền.');
C('dat_nuoc', 'Có mã giảm giá nước nè {b}, uống không?|Có mã là phải uống, để phí tội lắm.|Đặt rồi nha, chờ xíu.');
C('dat_nuoc', 'Tới giờ này là cái miệng tui thèm trà sữa.|Hôm qua {a} nói bỏ rồi mà.|Bỏ hôm qua, hôm nay nhặt lại. Đặt luôn cho cả phòng nha.');
C('dat_nuoc', '{b} uống gì để tui đặt chung?|Matcha, ít đá, ít đường, ít buồn.|Ít buồn thì phải ghi chú cho shipper.');
C('dat_nuoc', 'Đặt nước đi {b}, đủ đơn là miễn phí giao.|Còn thiếu bao nhiêu?|Thiếu đúng một ly.|Vậy là số phận rồi, đặt.');
C('dat_nuoc', 'Trời này mà có ly trà tắc là hết ý.|Đặt đi, tui một ly.|Đặt xong rồi, tay nhanh hơn não.');

C('ship_toi', '3>Nước tới nè mấy guộc!|0>Trời ơi, đúng lúc luôn!|3>Nay uống tiếp hả, hôm bữa mới giao xong mà.|1>Uống để giữ phong độ.', { khi: () => (G.sl || 0) > 1 });
C('ship_toi', '3>Nước tới nè mấy guộc ơi, ra nhận!|0>Có liền có liền!|3>Từ từ, ly nào cũng có chủ.');
C('ship_toi', '3>Alo, đơn nước của {cty} đây!|0>Dạ đây! Lên cầu thang mệt không?|3>Mệt chứ, mà nghe nhạc phòng này là khỏe lại.');
C('ship_toi', '3>Có ai đặt niềm vui không?|0>Tụi tui đặt trà sữa mà.|3>Thì nó đó.');
C('ship_toi', '3>Mấy guộc lại uống nữa hả?|0>Tại nhớ người giao.|3>Thôi nha, tui đang chạy năm đơn, đừng làm tui ngại.', { khi: () => (G.sl || 0) > 2 });
C('ship_toi', '3>Nước tới nè, còn nguyên đá!|1>Chạy sao mà hay vậy?|3>Chạy bằng cả trái tim với hai cái đèn xanh.');
C('ship_toi', '3>Mưa vầy mà mấy guộc cũng đặt nữa hả?|0>Thương quá, vô đứng cho ấm.|3>Không sao, ướt người chứ không ướt nước.', { khi: () => G.rain });
C('ship_toi', '3>Nóng muốn xỉu, nước tới nè mấy guộc!|0>Vô đứng gần quạt chút đi.|3>Cho xin nửa phút thôi, còn đơn khác.', { khi: () => !G.rain && G.min < 960 });
C('ship_toi', '3>Chỗ này đúng không ta? Có đơn nước nè!|0>Đúng rồi, lần đầu tới hả?|3>Lần đầu, mà thấy vui là tui nhớ đường liền.', { khi: () => (G.sl || 0) < 2 });
C('ship_toi', '3>Đơn này ghi chú: "giao nhẹ nhàng, tụi em đang healing".|0>Dạ, ai ghi vậy trời?|3>Nên nãy giờ tui đi nhón chân nè.');

C('ship_nham', 'Khoan, ly này đâu phải của tui.|Ly đó của tui! {a} uống chưa?|Uống một ngụm rồi.|Vậy giờ mình là người nhà.', { doi: 1 });
C('ship_nham', '{b} ơi, sao ly tui ngọt dữ vậy?|Tại đó là ly của tui.|Hèn gì, ngọt giống {b}.|Trả đây, nịnh cũng không cho.', { doi: 1 });
C('ship_nham', 'Ai lấy ly ít đường của tui rồi?|Ủa, trong tay tui là ly nào ta?|Ly đó đó!|Khê rồi, tui đang khen ly này ngon.', { doi: 1 });
C('ship_nham', 'Ly nào của {b} vậy?|Ly nhiều trân châu nhất.|Ly nào cũng y nhau mà.|Vậy ly {a} đang cầm.', { doi: 1 });
C('ship_nham', '{b} cầm nhầm ly tui rồi kìa.|Đâu, ly này ghi tên tui mà.|Ghi "{b} ơi đừng lấy nhầm" đó.|Trời, bị đoán trước luôn.', { doi: 1 });
C('ship_nham', 'Sao tui lấy trúng ly không có ống hút vậy {b}?|Ống hút nè, tui lấy dư một cái.|3>Đủ hết đó nha, tui đếm hai lần rồi.|0>Dạ, tại tụi tui giành nhau thôi.');
C('ship_nham', '{b} lấy hai ly hả?|Một ly của tui, một ly tui giữ giùm.|Giữ giùm ai?|Giữ giùm tui lúc năm phút nữa.');
C('ship_nham', '3>Ly này trà đào, của ai nè?|0>Của tui!|1>Của tui mà!|3>Oẳn tù tì đi, tui làm trọng tài.|0>Thôi nhường {b}, tui lấy ly kia.', { doi: 1 });
C('ship_nham', 'Dữ liệu không khớp: tui đặt trà sữa mà tay cầm matcha.|Còn tui đặt matcha mà cầm trà sữa.|Đổi không?|Uống thử một ngụm rồi đổi.', { doi: 1 });
C('ship_nham', '{b} uống lẹ vậy, chưa kịp chụp hình.|Chụp cái ly không đi, nghệ thuật.|Khá niche.');
C('ship_nham', 'Ai kêu thêm ba phần trân châu vậy?|Tui.|Cái này là chè trân châu có chút trà rồi.|Healthy mà, nhai cũng tốn sức.');
C('ship_nham', '3>Có ly ghi chú "ít buồn", tui không biết pha sao luôn.|0>Rồi quán làm sao?|3>Quán vẽ cái mặt cười lên nắp.|0>Vậy là đúng công thức rồi.');
C('ship_nham', 'Tui lấy ly của {b} rồi, mà ngon quá nên không trả.|Trả đây.|Tui trả bằng ly của tui được không?|Được, mà ghi sổ một lần đó.', { doi: 1 });

C('ship_di', '3>Thôi tui đi đây, chúc mấy guộc làm ăn phát đạt!|0>Chạy cẩn thận nha!|3>Dạ, nhớ cho năm sao!');
C('ship_di', '3>Đủ ly hết chưa? Tui chạy tiếp nha.|0>Đủ rồi, cảm ơn nhiều!|3>Mai khát thì cứ kêu, tui quen đường rồi.');
C('ship_di', '0>Uống miếng nước rồi hãy đi.|3>Trời, giao nước mà được mời nước.|0>Phòng này vậy đó.|3>Cảm ơn nha, nhớ mặt mấy guộc rồi.');
C('ship_di', '3>Phòng này vui ghê, có tuyển người chạy vòng vòng không?|0>Có chứ, mà chạy vòng vòng trong đây chật lắm.|3>Vậy tui chạy ngoài kia, bữa nào ghé.');
C('ship_di', '3>Tui đi nha, còn đơn bún đậu đang chờ.|0>Bún đậu của ai vậy?|3>Bí mật nghề nghiệp. Mà thơm lắm.');
C('ship_di', '0>Mưa còn lớn, trú chút rồi đi.|3>Khách chờ, tui mặc áo mưa rồi. Cảm ơn nha!|0>Đi chậm thôi đó!', { khi: () => G.rain });
C('ship_di', '3>Con chó vàng đầu hẻm nó nhìn tui hoài.|0>Nó tên Giám Đốc đó, chào nó một tiếng là qua.|3>Vậy để tui chào sếp lớn rồi đi.', { khi: () => G.tap && G.tap.k_cho && G.tap.k_cho.i > 3 });

Object.assign(GIO, { dat_nuoc: [[8.7, 10.2], [13.1, 15]] });
const LOOKSHIP = { sex: 'nam', hair: 0, hc: '#1f1a1f', skin: '#c98d62', top: '#f0562f', st: 0, pt: '#2b2b3a', sp: 1 };
/* gọi giao nước; sep = sếp đãi. Trả về false nếu lúc này không hợp để diễn cảnh */
function giaoNuoc(sep) {
  const h = G.min / 60, co = S.ag.filter(a => trongPhong(a) && a.st === 'desk'); if (S.gh || co.length < 2 || h < 8.4 || h > 15.9 || h > 10.8 && h < 13 || G.speed > 2) return false;
  G.sl = (G.sl || 0) + 1; S.gh = { p: 'xe', t: 0, sep, l: [] }; sfx('xe'); return true;
}
const huyShip = () => { S.gh = S.sh = null; const c = $('#ngoai'); if (c) c.hidden = true; };
/* bắt đầu một đoạn thoại có shipper */
function thoaiShip(k, l, xong) {
  /* có từ hai nhân viên thì họ nói với nhau; chỉ còn một nhân viên với sếp thì dùng câu nói với sếp */
  const nv = l.filter(a => !a.s.boss), sep = l.find(a => a.s.boss), vs = !!sep && nv.length > 0 && (nv.length < 2 || R() < .25); l = vs ? [nv[0], sep] : nv.length ? nv : l;
  const c = { cty: G.co, thu: dowVN(), nuoc: pick(NUOC), a: l[0], b: l[1] || l[0], c: l[2] }; let ds = LOI[k].filter(m => !m.bo && (!m.khi || m.khi(c)) && (vs ? m.sep || !m.l.some(x => x[0] === 1) : !m.sep && (l.length > 1 || !m.l.some(x => x[0] === 1)))); if (vs && ds.some(m => m.sep)) ds = ds.filter(m => m.sep);
  /* lúc ra về, hơn nửa số chuyến anh kể tiếp chuyện dài; lúc tới và lúc lấy nước ưu tiên câu hợp trời mưa, nắng, thứ trong tuần */
  const ke = k === 'ship_di' && !vs && l.length > 1 && (G.sl || 0) > 1 && R() < .55 && LOI.ship_ky.find(m => !daNoi.includes(m.id)); if (ke) ds = [ke];
  if (!l.length || !ds.length) return xong(); const moi0 = ds.filter(m => !daNoi.includes(m.id)), hop = moi0.filter(m => m.khi), moi = hop.length && R() < .4 ? hop : moi0, m = pick(moi.length ? moi : ds.sort((x, y) => daNoi.indexOf(x.id) - daNoi.indexOf(y.id)).slice(0, 4)), i = daNoi.indexOf(m.id); if (i >= 0) daNoi.splice(i, 1); daNoi.push(m.id);
  const p = []; for (const [w] of m.l) p[w] = [c.a, c.b, c.c, S.sh][w]; S.talk = { p, l: m.l, c, i: 0, t: .2, m: {}, k, xong, cho: 0 }; S.gh.doi = m.doi; S.gh.cap = [c.a, c.b];
}
function stepShip(dt) {
  const q = S.gh; if (!q || !dt) return; q.t += dt; const sh = S.sh, [dx, dy] = door(), sang = (p) => { q.p = p; q.t = 0; };
  if (q.p === 'xe') { if (q.t > 6.4 && (!S.talk || q.t > 16)) { S.talk = null; S.sh = { s: { id: 9999, name: 'Anh Shipper', look: { ...LOOKSHIP, tui: 1 }, en: 100, mood: 90, job: 'x', ot: 1, off: 0 }, st: 'di', x: dx, y: dy, d: 0, al: 0, p: [], w: 0, up: 0, lv: 1, j: 0 }; const f = nearF(dx - .2, 1.75); q.o = [f[0] / 2 + .25, f[1] / 2 + .25]; go(S.sh, q.o[0], q.o[1], ['giao', 0, 1e9]); sfx('door'); sang('vao'); } return; }
  if (!sh) return; if (q.p === 'xera') { return; }
  if (q.p === 'vao') { if (sh.st !== 'giao') return; sang('goi');
    /* chọn chỗ đứng quanh shipper */
    const cho = []; for (let r = 1; r < 5; r++) for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) { if (Math.max(Math.abs(i), Math.abs(j)) !== r) continue; const x = q.o[0] + i * .5, y = q.o[1] + j * .5, d = Math.hypot(i, j) * .5; if (d < .8 || d > 2 || !fr(Math.floor(x * 2), Math.floor(y * 2)) || !los(q.o, [x, y]) || cho.some(c => Math.hypot(c[0] - x, c[1] - y) < .66)) continue; cho.push([x, y]); }
    cho.sort((a, b) => Math.hypot(a[0] - q.o[0], a[1] - q.o[1]) - Math.hypot(b[0] - q.o[0], b[1] - q.o[1])); const ai = S.ag.filter(a => trongPhong(a) && a.st === 'desk').sort((a, b) => Math.hypot(a.x - dx, a.y - dy) - Math.hypot(b.x - dx, b.y - dy)).slice(0, Math.min(6, cho.length));
    ai.forEach((a, i) => { const [x, y] = cho[i], ex = q.o[0] - x, ey = q.o[1] - y; a.gr = 0; go(a, x, y, ['lay', Math.abs(ex) > Math.abs(ey) ? (ex > 0 ? 1 : 3) : ey > 0 ? 0 : 2, 90]); }); q.l = ai; thoaiShip('ship_toi', ai, () => S.gh && (S.gh.xt = 1)); return; }
  q.l = q.l.filter(a => trongPhong(a)); const toi = q.l.filter(a => a.st === 'lay');
  if (q.p === 'goi') { if (!q.xt && q.t < 25 || toi.length < q.l.length && q.t < 14) return; q.xt = 0; q.i = 0; sang('phat'); return; }
  if (q.p === 'phat') { if (q.i < toi.length && q.t > .55 * (q.i + 1)) { const a = toi[q.i++]; a.gr = .5; sh.gr = .5; a.cup = 2; a.ly = R() * 4 | 0; sfx('on'); } if (q.i >= toi.length && q.t > .55 * toi.length + .7) { sh.s.look = LOOKSHIP; const l = [...toi].sort(() => R() - .5); q.ab = l; sang('noi'); thoaiShip('ship_nham', l, () => { if (!S.gh) return; const l = S.gh.cap; if (S.gh.doi && l[1] !== l[0]) { [l[0].ly, l[1].ly] = [l[1].ly === l[0].ly ? (l[0].ly + 1) % 4 : l[1].ly, l[0].ly]; l[0].gr = l[1].gr = .6; } S.gh.xt = 1; }); } return; }
  if (q.p === 'noi') { if (!q.xt && q.t < 40) return; q.xt = 0; sang('tam'); thoaiShip('ship_di', toi, () => S.gh && (S.gh.xt = 1)); return; }
  if (q.p === 'tam') { if (!q.xt && q.t < 25) return; go(sh, dx, dy, ['ra']); q.l.forEach((a, i) => { if (a.st === 'lay') a.t = .4 + i * .35; }); for (const a of S.ag) if (a.st === 'desk') { a.mug = 60; a.tra = R() * 4 | 0; } sang('veP'); return; }
  if (q.p === 'veP') { if (sh.st !== 'out' && q.t < 12) return; sh.st = 'out'; sang('xera'); sfx('xe'); if (q.sep) { const a = pick(S.ag.filter(z => trongPhong(z) && !z.s.boss)); if (a) noi('tra', a, {}, 8, 25); } }
}
/* ===== khung nhỏ ngoài hẻm ===== */
const NW = 176, NH = 96, _nx = {};
function nenHem(dk, rain) {
  const k = [G.stage, G.co, Math.round(dk * 4), rain ? 1 : 0, S.font].join(); if (_nx.k === k) return _nx.c; const [c, g] = cv(NW, NH), P = (x, y, w, h, q) => { g.fillStyle = rain ? mx(q, '#6f8093', .22) : q; g.fillRect(x, y, w, h); }, nha = ['#58b0a4', '#e3c46a', '#dfe5ea', '#3a5a78', '#3c4a66', '#b9cbb8'][G.stage], toi = sh(nha, .8);
  P(0, 0, NW, NH, rain ? '#93a5b2' : '#a9dbe8'); P(0, 26, NW, 30, rain ? '#a5b2bb' : '#cfeaf0');
  for (const [x, w, y, q] of [[-4, 30, 14, '#e79c86'], [24, 26, 22, '#e9d08c'], [48, 24, 10, '#8fc4b7']]) { P(x, y, w, 60, q); P(x, y, w, 3, sh(q, 1.2)); P(x + w - 4, y, 4, 60, sh(q, .86)); for (let j = y + 8; j < 48; j += 13) for (let i = x + 4; i < x + w - 7; i += 9) { P(i, j, 5, 7, sh(q, .5)); P(i, j, 5, 1, '#fff4d2'); P(i, j + 7, 5, 1, sh(q, .75)); } }
  P(60, 0, 3, 68, '#6a6472'); P(60, 0, 1, 68, '#8a8492'); P(52, 6, 19, 2, '#4a4458'); for (let i = 0; i < 3; i++) for (let x = 0; x < NW; x += 2) P(x, 7 + i * 3 + Math.round(Math.sin(x / 20 + i) * 2), 2, 1, '#3a3044');
  /* nhà mình: cửa cuốn, bảng tên, mái hiên */
  P(70, 0, 106, 68, nha); P(70, 0, 2, 68, toi); for (let i = 0; i < 40; i++) P(72 + hs(i, 1) * 100, hs(i, 2) * 60, 3, 1, sh(nha, .93)); P(78, 8, 90, 17, '#8a3a2a'); P(79, 9, 88, 15, '#b8302a'); g.font = '700 13px Handjet, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffe9b0'; g.fillText((G.co || '').slice(0, 16), 123, 17, 82); 
  for (let i = 0; i < 13; i++) P(74 + i * 8, 27, 8, 7 + (i % 2), i % 2 ? '#fffaf0' : '#e0593a'); P(74, 34, 104, 1, sh(nha, .6));
  P(114, 36, 24, 32, '#fff0cf'); P(116, 38, 20, 30, '#33283a'); P(116, 38, 20, 30, '#4a3a44'); for (let i = 0; i < 6; i++) P(118, 64 - i * 4, 16, 2, sh('#a07448', 1 - i * .1)); P(144, 38, 28, 22, '#fff0cf'); P(146, 40, 24, 18, '#4f8494'); P(148, 41, 3, 16, '#a8d4dc'); P(157, 40, 2, 18, '#fff0cf'); P(80, 40, 26, 18, '#fff0cf'); P(82, 42, 22, 14, '#4f8494'); P(85, 42, 3, 14, '#a8d4dc');
  P(98, 58, 9, 10, '#b8523e'); P(97, 57, 11, 2, '#d0684f'); P(96, 48, 12, 9, '#2f7d45'); P(99, 44, 7, 6, '#3c9a4a'); P(100, 46, 2, 2, '#ff86b0'); P(105, 51, 2, 2, '#ffd25e');
  /* xe bánh mì */ P(8, 40, 34, 3, '#d8302a'); P(6, 43, 38, 2, '#ffd25e'); P(9, 43, 1, 24, '#6a6472'); P(40, 43, 1, 24, '#6a6472'); P(8, 54, 34, 11, '#dfe6ea'); P(8, 54, 34, 2, '#fff'); P(11, 48, 28, 6, '#a8d4dc'); for (let i = 0; i < 5; i++) P(13 + i * 5, 50, 4, 3, '#d99a4a'); P(12, 65, 5, 4, '#33283a'); P(33, 65, 5, 4, '#33283a');
  P(0, 68, NW, 6, '#c9bfae'); for (let x = 0; x < NW; x += 11) P(x, 68, 1, 6, '#a99f90'); P(0, 74, NW, 2, '#8d8478'); P(0, 76, NW, 20, rain ? '#4f5664' : '#6a6876'); for (let x = 6; x < NW; x += 26) P(x, 91, 13, 1, '#d9d0a8'); if (rain) for (let i = 0; i < 7; i++) P(hs(i, 6) * 160, 79 + hs(i, 7) * 14, 12 + hs(i, 8) * 14, 1, '#8fa3b5');
  if (dk > 0) { g.globalAlpha = dk * .5; g.fillStyle = '#141440'; g.fillRect(0, 0, NW, NH); g.globalAlpha = 1; }
  _nx.k = k; return _nx.c = c;
}
/* xe máy nhìn ngang, đầu quay sang trái; gốc ở chân bánh. ng: có người ngồi */
function xeOm(g, x, y, qu, ng, bob) {
  const P = (a, b, w, h, q) => { g.fillStyle = q; g.fillRect(Math.round(x + a), Math.round(y + b), w, h); }, K = '#26162c';
  P(-18, -1, 38, 2, '#1a103040'); for (const c of [-14, 14]) { g.fillStyle = K; disc(g, Math.round(x + c), y - 6, 6); g.fillStyle = '#8d929c'; disc(g, Math.round(x + c), y - 6, 3); g.fillStyle = K; const a = qu + c; for (let i = 0; i < 2; i++) g.fillRect(Math.round(x + c + Math.cos(a + i * 1.57) * 2), Math.round(y - 6 + Math.sin(a + i * 1.57) * 2), 1, 1); }
  y -= bob; P(-15, -14, 5, 7, K); P(-14, -13, 3, 6, '#c8d0d8'); P(-13, -24, 3, 12, K); P(-12, -23, 2, 10, '#3f8fd0'); P(-16, -25, 6, 2, K); P(-15, -21, 3, 3, '#fff3c0'); P(-11, -12, 9, 6, K); P(-10, -11, 8, 4, '#3f8fd0'); P(-2, -9, 12, 4, K); P(-1, -15, 18, 8, K); P(0, -14, 16, 6, '#3f8fd0'); P(0, -14, 16, 1, '#8cc4ee'); P(4, -10, 7, 3, '#8d929c'); P(-1, -17, 17, 3, K); P(0, -17, 15, 1, '#5a4a5c'); P(16, -13, 3, 3, '#e0402a'); P(9, -5, 11, 2, '#c8d0d8');
  /* thùng giữ nhiệt */ P(7, -32, 15, 15, K); P(8, -31, 13, 13, '#f0562f'); P(8, -31, 13, 2, '#ff8a5c'); P(18, -29, 3, 11, '#c93f1c'); P(8, -25, 13, 2, '#fffaf0');
  if (ng) { P(-4, -21, 8, 5, K); P(-3, -20, 7, 4, '#2b2b3a'); P(-6, -18, 4, 10, K); P(-5, -17, 3, 8, '#2b2b3a'); P(-8, -9, 6, 3, K); P(-7, -8, 4, 1, '#fff4e4'); P(-4, -33, 10, 14, K); P(-3, -32, 8, 12, '#f0562f'); P(-3, -26, 8, 2, '#fffaf0'); P(-3, -32, 2, 12, '#ff8a5c'); P(-11, -28, 8, 4, K); P(-10, -27, 8, 2, '#ff8a5c'); P(-13, -27, 3, 3, '#c98d62'); P(-5, -44, 11, 12, K); P(-4, -40, 8, 7, '#c98d62'); P(-4, -43, 9, 5, '#f0562f'); P(-3, -43, 5, 1, '#ff9a70'); P(1, -39, 4, 5, '#f0562f'); P(-6, -39, 6, 1, K); P(-3, -37, 1, 2, K); P(-4, -34, 2, 1, '#a34a3f'); }
}
function veNgoai(dt) {
  const c = $('#ngoai'), q = S.gh; if (!q || q.p !== 'xe' && q.p !== 'xera') { if (!c.hidden) c.hidden = true; return; } if (c.hidden) c.hidden = false; const g = c.getContext('2d'), t = q.t, H = G.min / 60, dk = dark(H), rain = G.rain; g.imageSmoothingEnabled = false; g.globalAlpha = 1; g.drawImage(nenHem(dk, rain), 0, 0);
  const D = 88, em = u => 1 - (1 - u) ** 3, nguoi1 = (x, w, f, look) => { g.drawImage(person(look, 0, w ? 'di' + ((t * 11 | 0) % 8) : 'dung', f), Math.round(x) - 20, 72 - 54); }, bui = x => { for (let i = 0; i < 3; i++) { const u = (t * 2 + i / 3) % 1; g.globalAlpha = .5 * (1 - u); g.fillStyle = '#e8e4da'; disc(g, Math.round(x + 22 + u * 14), Math.round(D - 4 - u * 5), 1 + u * 2 | 0); } g.globalAlpha = 1; };
  const L1 = { ...LOOKSHIP, tui: 1 };
  if (q.p === 'xe') {
    const u = Math.min(1, t / 2.6), x = 210 - em(u) * 122; if (t < 3.4) { if (u < .85) bui(x); xeOm(g, x, D, -x / 4, 1, u < 1 && (t * 14 | 0) % 2 ? 1 : 0); if (t > 2.4 && t < 3.3 && (t * 6 | 0) % 2 === 0) { g.fillStyle = '#fffaf0'; for (const [a, b] of [[-24, -26], [-26, -22], [-24, -18]]) g.fillRect(Math.round(x + a), D + b, 4, 1); } if (t > 2.4 && !q.bip) { q.bip = 1; sfx('bip'); } }
    else { xeOm(g, 88, D, 0, 0, 0); const v = (t - 3.4) / 2.3, X = 92 + v * 34; if (v < 1) { g.globalAlpha = v > .85 ? (1 - v) / .15 : 1; nguoi1(X, 1, true, L1); g.globalAlpha = 1; } }
  } else {
    if (t < 1.8) { xeOm(g, 88, D, 0, 0, 0); g.globalAlpha = Math.min(1, t * 5); nguoi1(126 - t / 1.8 * 34, 1, false, LOOKSHIP); g.globalAlpha = 1; } else { const u = (t - 1.8) / 2.6, x = 88 - u * u * 150; if (u > .05) bui(x); xeOm(g, x, D, -x / 4, 1, (t * 14 | 0) % 2 ? 1 : 0); if (!q.bip2) { q.bip2 = 1; sfx('bip'); } }
    if (t > 4.6) { huyShip(); return; }
  }
  if (rain) { g.fillStyle = '#e4eef5'; g.globalAlpha = .6; for (let i = 0; i < 46; i++) { const y = (hs(i, 1) * NH + S.t * (150 + hs(i, 2) * 80)) % NH; g.fillRect((hs(i, 3) * NW - y * .2 + NW) % NW | 0, y | 0, 1, 5); } g.globalAlpha = 1; }
  const mo = q.p === 'xe' ? Math.min(1, t * 3, Math.max(0, (6.4 - t) * 3)) : Math.min(1, t * 3, Math.max(0, (4.6 - t) * 3)); c.style.opacity = q.p === 'xe' && t > 6.4 ? 0 : mo;
}
