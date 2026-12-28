'use strict';
/* CÔNG TY LỚN LÊN: phòng ban, chi nhánh, lên sàn, cổ phiếu, vay ngân hàng, quỹ. Không đụng màn hình, chạy được trong Node.
   Mọi thứ lưu trong G.lon. Không đổi id trong PB, CN, SAN, QUY vì bản lưu dựa vào đó. */
const PB = {
  kt: { ten: 'Phòng Kỹ thuật', ky: 'kt', gia: 60, tuan: 6, ta: 'Việc kỹ thuật nhanh hơn 12%, sản phẩm ít phát sinh lỗi hơn.' },
  tk: { ten: 'Phòng Thiết kế', ky: 'tk', gia: 60, tuan: 6, ta: 'Việc thiết kế nhanh hơn 12%, mỗi bản nâng cấp tốt hơn một chút.' },
  kd: { ten: 'Phòng Kinh doanh', ky: 'kd', gia: 60, tuan: 6, ta: 'Quảng bá, chăm khách và bán hàng nhanh hơn 12%.' },
  ns: { ten: 'Phòng Nhân sự', ky: 'kd', gia: 90, tuan: 9, ta: 'Tinh thần cả công ty nhích lên. Một việc có thể đông tới năm người mà không vướng nhau.' },
  tc: { ten: 'Phòng Tài chính', ky: 'kt', gia: 120, tuan: 12, ta: 'Sổ sách gọn gàng, thuế nhẹ bớt, ngân hàng cho vay rẻ hơn. Muốn lên sàn thì bắt buộc phải có.' }
};
/* tt = phần thị trường mở thêm, n = công chuẩn bị */
const CN = [
  { id: 'ct', ten: 'Cần Thơ', ta: 'Sáng đi chợ nổi, chiều gặp khách. Bà con miền Tây dễ mến.', gia: 350, tuan: 30, tt: .14, n: { kt: 25, tk: 25, kd: 60 } },
  { id: 'dl', ten: 'Đà Lạt', ta: 'Chi nhánh nhỏ giữa đồi thông, ai mệt thì lên đó làm vài bữa.', gia: 500, tuan: 35, tt: .08, vui: 5, n: { kt: 25, tk: 60, kd: 25 } },
  { id: 'dn', ten: 'Đà Nẵng', ta: 'Trưa họp, chiều ra biển. Người giỏi miền Trung nhiều lắm.', gia: 800, tuan: 55, tt: .16, n: { kt: 60, tk: 40, kd: 60 } },
  { id: 'hn', ten: 'Hà Nội', ta: 'Thị trường lớn, khách kỹ tính, trà đá vỉa hè bàn được việc tỷ bạc.', gia: 1600, tuan: 110, tt: .26, n: { kt: 70, tk: 70, kd: 100 } },
  { id: 'pp', ten: 'Phnom Penh', ta: 'Nước láng giềng gần nhất, đi xe đò cũng tới.', gia: 5000, tuan: 260, tt: .16, xa: 1, n: { kt: 100, tk: 85, kd: 135 } },
  { id: 'vc', ten: 'Viêng Chăn', ta: 'Thành phố chậm rãi bên sông Mê Kông, rất hợp với tụi mình.', gia: 4500, tuan: 220, tt: .12, xa: 1, n: { kt: 100, tk: 100, kd: 100 } },
  { id: 'bk', ten: 'Bangkok', ta: 'Kẹt xe y như ở nhà nên thấy thân quen.', gia: 14000, tuan: 700, tt: .34, xa: 1, n: { kt: 155, tk: 135, kd: 205 } },
  { id: 'sg', ten: 'Singapore', ta: 'Nhỏ mà đắt đỏ, nơi các quỹ lớn đặt văn phòng.', gia: 26000, tuan: 1100, tt: .3, xa: 1, n: { kt: 220, tk: 155, kd: 185 } }
];
/* các bước lên sàn, làm lần lượt */
const SAN = [
  { id: 'cp', ten: 'Chuyển thành công ty cổ phần', kh: 'đại hội cổ đông', ta: 'Chia công ty thành nhiều cổ phần nhỏ, lập hội đồng quản trị.', gia: 400, n: { kt: 35, tk: 35, kd: 100 } },
  { id: 'kiem', ten: 'Kiểm toán sổ sách', kh: 'đoàn kiểm toán', ta: 'Người ngoài vào đọc từng tờ hóa đơn, kể cả tiền mua mì.', gia: 700, n: { kt: 135, tk: 15, kd: 70 } },
  { id: 'cb', ten: 'Viết bản cáo bạch', kh: 'công ty chứng khoán', ta: 'Kể hết về công ty, chuyện hay lẫn chuyện dở, để người mua biết mình mua gì.', gia: 500, n: { kt: 50, tk: 135, kd: 85 } },
  { id: 'rs', ten: 'Đi gặp nhà đầu tư', ta: 'Ba buổi gặp mặt, ba câu hỏi. Trả lời thật thì người ta tin.', gia: 300 },
  { id: 'go', ten: 'Gõ chuông', ta: 'Chọn giá chào sàn rồi lên gõ chuông.', gia: 0 }
];
const QUY = [
  { id: 'q1', ten: 'Trạm Sách', ta: 'Hai bạn sinh viên chở sách cũ đi đổi khắp các xóm trọ.', gia: 2500, n: { kt: 100, tk: 90, kd: 100 } }, { id: 'q2', ten: 'Vá Lành', ta: 'Nhóm thợ may sửa đồ cũ thành đồ mới, chưa có cái máy may nào tốt.', gia: 3500, n: { kt: 90, tk: 150, kd: 110 } },
  { id: 'q3', ten: 'Bếp Ngoại', ta: 'Mấy bà ngoại nấu cơm quê bán qua mạng, cháu ngoại lo phần máy tính.', gia: 4500, n: { kt: 150, tk: 90, kd: 150 } }, { id: 'q4', ten: 'Mưa Ơi', ta: 'Báo trước hẻm nào sắp ngập. Người viết từng bơi ra khỏi hẻm nhà mình.', gia: 6000, n: { kt: 240, tk: 100, kd: 80 } }
];
Object.assign(VAI, {
  kiem: { ten: 'Chú Kiệm', nghe: 'Kế toán về hưu', look: { sex: 'nam', hair: 0, hc: '#8a8580', skin: '#dba67a', top: '#c9b48a', st: 1, pt: '#4a3a30', gl: 1 } },
  tu: { ten: 'Cô Tư', nghe: 'Cổ đông, bán trái cây', look: { sex: 'nu', hair: 2, hc: '#3b2c2c', skin: '#c98d62', top: '#d8803a', st: 3, pt: '#3a3a3a' } }
});
/* ---- truyện từ chương 7 trở đi ---- */
const demPB = g => Object.keys(g.lon.pb).length, demCN = (g, xa) => CN.filter(c => g.lon.cn[c.id] && (xa == null || !!c.xa === !!xa)).length, demSP = g => g.prods.filter(p => p.v).length;
CHUONG.splice(6, 1,
  { ten: 'Chia phòng', ai: 'ha', loi: ['Chị ghé lúc mười giờ, thấy mười mấy người cùng hỏi em một câu. Em trả lời mười mấy lần.', 'Lập phòng ban đi em. Mỗi phòng một người đứng đầu, em chỉ cần hỏi vài người thôi. Vào mục Mở rộng mà làm.'], dich: g => [['Lập phòng ban', demPB(g), 3], ['Số người trong công ty', g.staff.length, 12]], thuong: 150 },
  { ten: 'Chuyến xe xuống miền Tây', ai: 'me', loi: ['Dì Ba con ở Cần Thơ nói cũng muốn xài cái app đó mà nó báo chưa có ở chỗ dì.', 'Con mở dưới đó đi. Mỗi lần xuống thăm chi nhánh thì ghé nhà luôn, khỏi viện cớ bận.'], dich: g => [['Mở chi nhánh', demCN(g), 1], ['Người dùng', U(g), 150000]], thuong: 200 },
  { ten: 'Đường ra Bắc', ai: 'bac', loi: ['Tui coi bản đồ dán ở phòng bảo vệ, thấy có một cây ghim thôi, trống quá.', 'Ngoài đó mùa đông lạnh đó nghe. Mấy đứa ra thì nhớ đem áo ấm, đừng ỷ mình trẻ.'], dich: g => [['Mở chi nhánh', demCN(g), 3], ['Uy tín', g.rep, 70]], thuong: 400 },
  { ten: 'Ly cà phê với Bách', ai: 'veo', loi: ['Hôm nay mình không tới để chép bài. Mình tới uống cà phê thôi.', 'Bên mình chạy nhanh quá, giờ nhân viên mệt, mình cũng mệt. Bạn làm sao mà ai trong phòng cũng còn cười được vậy?'], dich: g => [['Chất lượng sản phẩm', bestQ(g), 78], ['Sản phẩm đang chạy', demSP(g), 2], ['Người dùng', U(g), 240000]], thuong: 500 },
  { ten: 'Đèn trên tầng cao', ai: 'bac', loi: ['Tui nghe nói mấy đứa sắp dọn lên tháp. Trên đó cửa sổ không mở được đâu, muốn nghe mưa phải xuống đây.', 'Lên cao thì gió lớn. Coi chừng thằng Vèo, nó cũng thuê tầng ngay phía trên.'], dich: g => [['Chuyển lên tòa tháp', g.stage, 4], ['Số người trong công ty', g.staff.length, 20], ['Nhiều người dùng hơn Vèo', U(g) > (g.lon.veo || 0) ? 1 : 0, 1]], thuong: 800 },
  { ten: 'Cuốn sổ của chú Kiệm', ai: 'kiem', loi: ['Tui là Kiệm, làm kế toán ba mươi tám năm. Cô Hà nhờ tui qua coi giùm sổ sách tụi con.', 'Tui mở ra thấy có dòng ghi "tiền mì, chắc vậy". Chắc vậy là sao con? Lên sàn là người ta đọc hết đó.'], dich: g => [['Phòng Tài chính', g.lon.pb.tc ? 1 : 0, 1], ['Tuần có lời liên tiếp', Math.min(4, g.lon.lai), 4], ['Trả hết nợ ngân hàng', g.lon.no > 0 ? 0 : 1, 1]], thuong: 300 },
  { ten: 'Kiểm toán gõ cửa', ai: 'kiem', loi: ['Giờ công ty phải thành công ty cổ phần, rồi mời kiểm toán vào.', 'Đừng sợ. Kiểm toán cũng là người, họ cũng thích uống trà. Mình có sao nói vậy là được.'], dich: g => [['Thành công ty cổ phần', g.lon.san > 0 ? 1 : 0, 1], ['Xong kiểm toán', g.lon.san > 1 ? 1 : 0, 1]], thuong: 0 },
  { ten: 'Kể chuyện cho người lạ', ai: 'ha', loi: ['Hồi đó em kể chuyện cho một mình chị nghe. Giờ em phải kể cho cả ngàn người chưa gặp bao giờ.', 'Kể y như hồi ở căn gác. Đừng thêm gì hết.'], dich: g => [['Bản cáo bạch', g.lon.san > 2 ? 1 : 0, 1], ['Gặp nhà đầu tư', g.lon.san > 3 ? 1 : 0, 1]], thuong: 0 },
  { ten: 'Tiếng chuông sàn', ai: 'sau', loi: ['Cô nghe nói con sắp đi gõ chuông. Chuông gì mà phải mặc vest mới được gõ?', 'Cô may sẵn cái áo dài rồi. Con cứ gõ cho kêu, cô ngồi hàng đầu cô vỗ tay.'], dich: g => [['Lên sàn chứng khoán', g.lon.ck ? 1 : 0, 1]], thuong: 0 },
  { ten: 'Người lạ góp tiền', ai: 'tu', loi: ['Cô bán trái cây ở chợ, để dành mua được một trăm cổ phiếu của con đó.', 'Cô không rành mấy cái biểu đồ. Cô chỉ muốn hỏi, con hứa gì thì có làm được không?'], dich: g => [['Kỳ đạt kế hoạch đã hứa', g.lon.ck ? g.lon.ck.dat : 0, 2], ['Lòng tin cổ đông', g.lon.ck ? g.lon.ck.tin : 0, 60]], thuong: 0 },
  { ten: 'Qua biên giới', ai: 'ha', loi: ['Hồi mới gặp, em nói với chị là muốn làm cho người trong hẻm xài được. Giờ hẻm nhà người ta ở nước khác cũng cần.', 'Đi chậm thôi. Tới đâu ăn cơm ở đó trước rồi hãy bán hàng.'], dich: g => [['Chi nhánh nước ngoài', demCN(g, 1), 2], ['Người dùng', U(g), 550000]], thuong: 0 },
  { ten: 'Khu nhà có hàng me', ai: 'me', loi: ['Con nói mua đất xây công ty mà mẹ tưởng con mua đất trồng xoài.', 'Nhớ chừa chỗ trồng cây. Người ngồi đông mà không có bóng mát thì mau cãi nhau lắm.'], dich: g => [['Dọn vào khuôn viên riêng', g.stage, 5], ['Số người trong công ty', g.staff.length, 27]], thuong: 0 },
  { ten: 'Căn gác của người khác', ai: 'sau', loi: ['Có hai đứa nhỏ tới hỏi thuê căn gác, nói muốn làm công ty. Cô nhìn cái nệm với nồi mì tụi nó xách theo mà cô cười hoài.', 'Con giúp tụi nó được không? Hồi đó cũng có người giúp con mà.'], dich: g => [['Nhóm khởi nghiệp được giúp', Object.values(g.lon.quy).filter(q => q.x).length, 3]], thuong: 0 },
  { ten: 'Chuyện còn dài', ai: 'me', loi: ['Mẹ coi ti vi, người ta gọi con là nhà sáng lập. Mẹ vẫn gọi con là đứa nhỏ hay quên ăn sáng.', 'Mai mốt rảnh thì về. Xoài chín rồi.'], dich: g => [['Người dùng', U(g), 1000000]], thuong: 0 }
);
/* ---- con số ---- */
const bosung = g => { const cu = !!g.lon, l = g.lon || (g.lon = {}); if (l.tr !== 2) { if (cu) g.ch += g.ch >= 16 ? 2 : g.ch >= 10 ? 1 : 0; l.tr = 2; if (g.day > 1) { g.flags.vay = 0; g.debt = 0; for (const s of g.staff) s.pay = +(s.pay * LUONGTT[g.stage]).toFixed(1); } } if (g.hai === undefined) g.hai = 4; if (!g.tr) g.tr = []; g.last = g.last || []; for (const [k, v] of Object.entries({ pb: {}, cn: {}, quy: {}, san: 0, lai: 0, no: 0, ck: null, tay: 0 })) if (l[k] === undefined) l[k] = v; for (const s of g.staff) if (!s.boss && !s.nick) s.nick = bietDanh(g); for (const s of g.cand || []) if (!s.nick) s.nick = bietDanh(g); if (!g.xung) g.xung = 'mình'; return g; };
const truong = k => { const p = G.lon && G.lon.pb[k]; return p ? G.staff.find(s => s.id === p.s) : null; }, laTruong = s => Object.keys(G.lon.pb).find(k => G.lon.pb[k].s === s.id);
/* phòng chạy tốt khi có trưởng phòng và người đó không nghỉ */
const pbOn = k => { const s = truong(k); return !!s && s.off < G.day; }, moPB = () => G.stage >= 2, cnTT = () => CN.reduce((a, c) => a + (G.lon.cn[c.id] ? c.tt : 0), 0);
const lonTuan = () => Object.keys(G.lon.pb).reduce((a, k) => a + PB[k].tuan, 0) + CN.reduce((a, c) => a + (G.lon.cn[c.id] ? c.tuan : 0), 0), dienNuoc = () => +(G.staff.length * .12 * (1 + G.stage * 1.6)).toFixed(1), laiSuat = () => pbOn('tc') ? .012 : .02, hanMuc = () => Math.round((15 + weekIn() * 3 + G.rep * .4 * (1 + G.stage)) / 5) * 5, thueSuat = () => G.stage ? (pbOn('tc') ? .11 : .15) : 0;
const LAIKE = ['Bán sản phẩm', 'Làm thuê', 'Lương', 'Tiền nhà', 'Máy chủ', 'Quảng cáo', 'Điện nước', 'Phòng ban và chi nhánh', 'Vận hành', 'Lãi vay', 'Thưởng', 'Trà sữa'], loiTuan = () => LAIKE.reduce((a, k) => a + ((G.wk.d || {})[k] || 0), 0);
function viecNB(ma, ten, khach, n) { const o = { ...n }; G.jobs.push({ id: ++G.nid, nb: ma, ten, khach, n: { ...n }, o, tot: left(n), pay: 0, due: 1e6, days: 0, qs: 0, qn: 0 }); }
function xongNB(j) {
  j.xong = 1; for (const s of on('h' + j.id)) { s.job = null; s.mood = Math.min(100, s.mood + 6); } G.jobs.splice(G.jobs.indexOf(j), 1); hook.sfx('win'); const [k, id] = j.nb.split(':');
  if (k === 'cn') { const c = CN.find(q => q.id === id); G.lon.cn[id] = { d: G.day }; for (const p of G.prods) if (p.v) p.u *= 1 + c.tt * .25; G.rep = clamp(G.rep + 4, 0, 100); say(`Chi nhánh ${c.ten} mở cửa.`, 'nha'); hook.tin('cn_xong', { tp: c.ten }); }
  if (k === 'quy') { const q = QUY.find(z => z.id === id); G.lon.quy[id].x = G.day; G.rep = clamp(G.rep + 3, 0, 100); say(`${q.ten} tự đứng được rồi.`, 'tim'); hook.tin('quy_xong', { tp: q.ten }); }
  if (k === 'san') { G.lon.san++; G.rep = clamp(G.rep + 2, 0, 100); say(`Xong bước: ${SAN[G.lon.san - 1].ten.toLowerCase()}.`, 'sao'); hook.tin('san_' + id, {}); }
}
/* giá trị hợp lý của một cổ phiếu, tính bằng đồng: dựa trên tiền bán hàng mỗi ngày, công ty có 10 triệu cổ phiếu */
const thuNgay = () => G.prods.reduce((a, p) => a + revenue(p), 0), giaGoc = () => Math.max(8000, thuNgay() * 62), dong = v => so(Math.round(v / 100) * 100) + ' đ';
function lonNgay(fri) {
  const l = G.lon;
  if (l.ck) {
    const c = l.ck, f = giaGoc() * (.72 + c.tin / 180), cu = c.gia; c.gia = Math.max(3000, cu * (1 + clamp((f / cu - 1) * .14 + (R() - .5) * .036, -.07, .07))); c.h.push(Math.round(c.gia)); if (c.h.length > 60) c.h.shift(); c.thu += thuNgay();
    const d = c.gia / c.h[Math.max(0, c.h.length - 4)] - 1; if (d > .09) hook.tin('ck_len', { gia: dong(c.gia) }); else if (d < -.08) hook.tin('ck_xuong', { gia: dong(c.gia) });
    if (G.day >= c.han) { const ok = c.thu >= c.hua; c.tin = clamp(c.tin + (ok ? [6, 11, 18][c.muc] : -[4, 9, 16][c.muc]), 5, 100); if (ok) c.dat++; c.ky++; c.gia *= ok ? 1 + [.02, .05, .09][c.muc] : 1 - [.03, .06, .1][c.muc]; say(ok ? `Đạt kế hoạch kỳ ${c.ky}. Cổ đông vỗ tay.` : `Kỳ ${c.ky} chưa đạt kế hoạch. Cổ đông hỏi hơi nhiều.`, 'tien'); hook.tin(ok ? 'ky_dat' : 'ky_truot', {}); c.han = 0; c.muc = -1; hook.ke(ok); }
  }
  if (fri) {
    const pb = lonTuan(), dn = dienNuoc(); if (pb) cash(-pb, 'Phòng ban và chi nhánh'); cash(-dn, 'Điện nước'); const vh = vanHanh(); if (vh > .1) cash(-vh, 'Vận hành'); if (l.no > 0) cash(-+(l.no * laiSuat()).toFixed(1), 'Lãi vay');
    for (const q of QUY) if (l.quy[q.id]) cash(q.gia * .012, 'Quỹ');
    const v = loiTuan(), t = v > 0 ? +(v * thueSuat()).toFixed(1) : 0; if (t > .1) cash(-t, 'Thuế'); l.lai = v - t > 0 ? l.lai + 1 : 0;
  }
}
/* đặt lời hứa cho kỳ tới: 15 ngày */
const HUA = [['Khiêm tốn', 1.02], ['Vừa sức', 1.1], ['Mạnh dạn', 1.22]];
function huaKy(m) { const c = G.lon.ck; c.muc = m; c.hua = Math.round(thuNgay() * 15 * HUA[m][1]); c.thu = 0; c.han = G.day + 15; }
/* vì sao chưa làm được bước lên sàn kế tiếp */
function vuongSan() { const l = G.lon, o = []; if (!l.pb.tc) o.push('Lập phòng Tài chính'); if (G.stage < 3) o.push('Có tòa nhà riêng'); if (l.lai < 4) o.push(`Bốn tuần liền có lời, đang được ${Math.min(4, l.lai)}`); if (l.no > 0) o.push('Trả hết nợ ngân hàng'); if (U(G) < 150000) o.push('Có 150.000 người dùng'); return o; }
Object.assign(Do, {
  pb(k, sid) { const p = PB[k], s = G.staff.find(q => q.id === sid); if (!s) return; const cu = G.lon.pb[k]; if (cu && cu.s === sid) return; if (!cu) { if (G.money < p.gia) return 'Chưa đủ tiền lập phòng.'; cash(-p.gia, 'Mở rộng'); } for (const z in G.lon.pb) if (z !== k && G.lon.pb[z].s === sid) return `${short(s)} đang phụ trách ${PB[z].ten.toLowerCase()} rồi.`; if (s[p.ky] < 5) return `Cần người có tay nghề ${KY[p.ky].toLowerCase()} từ 5 trở lên.`; G.lon.pb[k] = { s: sid, d: G.day }; s.mood = clamp(s.mood + 12, 0, 100); if (!s.tp) { s.tp = 1; s.pay = +(s.pay * 1.1).toFixed(1); } /* phụ cấp chỉ cộng một lần */ hook.sfx('win'); hook.xep(); hook.tin(cu ? 'pb_doi' : 'pb', { pban: p.ten.toLowerCase(), a: sid }); return `${short(s)} làm trưởng ${p.ten.toLowerCase()}.`; },
  cn(id) { const c = CN.find(q => q.id === id); if (G.lon.cn[id] || G.jobs.some(j => j.nb === 'cn:' + id)) return; if (c.xa && !G.lon.ck) return 'Cần lên sàn trước rồi mới ra nước ngoài.'; if (G.jobs.filter(j => j.nb).length > 1) return 'Đang ôm hai việc lớn rồi, xong bớt đã.'; if (G.money < c.gia) return 'Chưa đủ tiền mở chi nhánh.'; cash(-c.gia, 'Mở rộng'); viecNB('cn:' + id, 'Mở chi nhánh ' + c.ten, 'chi nhánh ' + c.ten, c.n); hook.sfx('coin'); hook.tin('cn_mo', { tp: c.ten }); return `Bắt đầu chuẩn bị chi nhánh ${c.ten}. Cho người vào làm ở bảng việc.`; },
  san() { const b = SAN[G.lon.san]; if (!b || G.jobs.some(j => j.nb && j.nb.startsWith('san'))) return; if (vuongSan().length) return 'Chưa đủ điều kiện lên sàn.'; if (G.money < b.gia) return 'Chưa đủ tiền cho bước này.'; if (!b.n) return; cash(-b.gia, 'Mở rộng'); viecNB('san:' + b.id, b.ten, b.kh, b.n); hook.sfx('coin'); return `Bắt đầu: ${b.ten.toLowerCase()}. Cho người vào làm ở bảng việc.`; },
  /* g = 0 thấp, 1 vừa, 2 cao; ph = phần trăm bán ra */
  chuong(g, ph) { const l = G.lon, hop = giaGoc(), chao = hop * [.82, 1, 1.2][g], nong = (l.tay || 0) / 6, dau = hop * (.86 + nong * .32 + R() * .08); const thu = Math.round(chao * 10 * ph / 100 * .4 / 10) * 10; G.money += thu; G.wk.in += thu; G.eq = Math.round(G.eq * (1 - ph / 100)); const gia = clamp(dau, chao * .8, chao * 1.2); l.ck = { gia, chao, h: [Math.round(chao), Math.round(gia)], tin: clamp(46 + nong * 14 + (gia >= chao ? 8 : -8), 0, 100), dat: 0, ky: 0, han: 0, muc: -1, thu: 0, hua: 0, d: G.day }; l.san = SAN.length; G.rep = clamp(G.rep + 8, 0, 100); G.staff.forEach(s => s.mood = clamp(s.mood + 20, 0, 100)); say(`Lên sàn. Thu về ${tien(thu)}.`, 'sao'); hook.sfx('win'); hook.tin('chuong', { gia: dong(gia) }); return { thu, chao, gia }; },
  cotuc() { const c = G.lon.ck, v = Math.round(thuNgay() * 2); if (c.ctuc && G.day - c.ctuc < 15) return 'Mới chia cổ tức kỳ này rồi.'; if (G.money < v) return 'Chưa đủ tiền chia cổ tức.'; cash(-v, 'Cổ tức'); c.ctuc = G.day; c.tin = clamp(c.tin + 8, 0, 100); return `Chia cổ tức ${tien(v)}. Cô Tư nhắn: đủ mua cái quạt mới.`; },
  cpnv() { const c = G.lon.ck; if (c.nv && G.day - c.nv < 30) return 'Mới tặng cổ phiếu cho mọi người rồi.'; if (G.eq < 12) return 'Phần của bạn còn ít quá, giữ lại đi.'; c.nv = G.day; G.eq -= 1; G.staff.forEach(s => s.mood = clamp(s.mood + 16, 0, 100)); hook.tin('cpnv', {}); return 'Tặng mỗi người một ít cổ phiếu. Ai cũng thành chủ công ty.'; },
  vay(v) { if (G.lon.no + v > hanMuc()) return 'Cần uy tín hơn, ngân hàng chưa cho vay thêm.'; G.lon.no += v; G.money += v; hook.sfx('coin'); hook.tin('vay', {}); return `Vay ngân hàng ${tien(v)}.`; },
  trano() { const v = Math.min(G.lon.no, Math.max(0, G.money)); if (v < .1) return 'Chưa đủ tiền trả nợ.'; G.money -= v; G.lon.no = +(G.lon.no - v).toFixed(1); if (G.lon.no < .1) { G.lon.no = 0; hook.tin('hetno', {}); return 'Trả hết nợ rồi, nhẹ cả người.'; } return `Trả bớt ${tien(v)}.`; },
  quy(id) { const q = QUY.find(z => z.id === id); if (G.lon.quy[id]) return; if (G.jobs.filter(j => j.nb).length > 1) return 'Đang ôm hai việc lớn rồi, xong bớt đã.'; if (G.money < q.gia) return 'Chưa đủ tiền giúp nhóm này.'; cash(-q.gia, 'Quỹ'); G.lon.quy[id] = { d: G.day }; G.rep = clamp(G.rep + 5, 0, 100); G.staff.forEach(s => s.mood = clamp(s.mood + 8, 0, 100)); hook.sfx('win'); viecNB('quy:' + id, 'Kèm nhóm ' + q.ten, 'nhóm ' + q.ten, q.n); hook.tin('quy', { tp: q.ten }); return `${q.ten} có chỗ ngồi rồi. Cho người qua kèm họ ở bảng việc.`; }
});
/* câu hỏi lúc đi gặp nhà đầu tư */
const HOISAN = [
  { h: 'Công ty em dở nhất ở chỗ nào?', d: [['Kể ra ba chỗ dở và đang sửa tới đâu.', 2], ['Bên em không có chỗ nào dở.', -1], ['Dở nhất là em hay quên ăn trưa.', 1]] },
  { h: 'Tiền bán cổ phiếu sẽ dùng vào việc gì?', d: [['Mở chi nhánh và chăm người dùng, có bảng chia từng khoản.', 2], ['Để đó đã, tính sau.', 0], ['Xây cái cổng công ty thật to.', -1]] },
  { h: 'Nếu cổ phiếu giảm một nửa thì em làm gì?', d: [['Vẫn đi làm đúng giờ, báo cáo đúng sự thật.', 2], ['Tắt điện thoại.', 0], ['Chuyện đó không xảy ra.', -1]] },
  { h: 'Người giỏi của em bỏ đi thì sao?', d: [['Mỗi phòng đều có người học việc của trưởng phòng.', 2], ['Em năn nỉ.', 1], ['Thì tuyển người khác, thiếu gì.', -1]] },
  { h: 'Tại sao một người bán trái cây nên mua cổ phiếu của em?', d: [['Chỉ mua khi họ hiểu và có tiền để dành thật.', 2], ['Vì chắc chắn sẽ lời.', -1], ['Vì logo đẹp.', 0]] }
];
