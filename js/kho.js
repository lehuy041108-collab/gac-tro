'use strict';
/* TRẮC TRỞ: công ty Vèo lớn lên, tai nạn, chuyện cười, phá sản. Không đụng màn hình, chạy được trong Node.
   Chuyện cần quyết nằm chờ trong G.cho, không tự bật cửa sổ. Quá hạn thì tự chọn cách ghi ở bo. */
const VHAN = { veo: 20, no: 8, xaVeo: 4.5 }; // số ngày bị Vèo bỏ xa, số ngày két âm, Vèo hơn gấp mấy lần thì tính là bỏ xa
const tongVeo = () => G.lon.veo || 0, thiPhan = () => { const u = U(G), v = tongVeo(); return v ? u / (u + v) : 1; };
/* tiền vận hành: càng đông người dùng càng tốn giao nhận, tổng đài, hoàn tiền */
const vanHanh = () => { const u = U(G); return +(u * .0007 * (1 + Math.min(2, u / 220000))).toFixed(1); };
const LUONGTT = [1, 1.1, 1.5, 2.2, 3.2, 4.5]; // mặt bằng lương theo chỗ làm
function ngayVeo() {
  const l = G.lon; if (G.ch < 3 || !G.prods.some(p => p.v)) return; const u = U(G), q = bestQ(G); if (!l.veo) { l.veo = Math.max(7000, u * .8); l.veoTu = G.day; }
  G.rival = Math.min(93, G.rival + (G.rival < 70 ? .5 : .3) * (l.ngu > G.day ? 0 : 1));
  const M = Math.max(50000, G.prods.reduce((a, p) => a + (p.v ? market(p) : 0), 0)) * 2.5, g = .009 + clamp((G.rival - q) * .0009, -.024, .03) + (l.pha > G.day ? .012 : 0) + (l.veo < u * .6 ? .035 : 0); // tụt lại thì Vèo gọi thêm vốn, chạy lên rất nhanh
  l.veo = Math.max(4000, l.veo * (1 + (g > 0 ? g * Math.max(0, 1 - l.veo / M) : g)));
  const xa = l.veo > u * VHAN.xaVeo && G.day - l.veoTu > 20;
  if (xa) { l.xa = (l.xa || 0) + 1; if (l.xa === 1) { say(`Vèo đang có ${so(l.veo)} người dùng, bỏ xa mình rồi. ${VHAN.veo} ngày nữa mà vẫn vậy thì không ai rót tiền cho mình nữa.`, 'gio'); hook.tin('veo_xa', {}); } if (l.xa > VHAN.veo) return thua('veo'); }
  else if (l.xa) { l.xa = Math.max(0, l.xa - 2); if (!l.xa) { say('Mình đuổi kịp Vèo rồi. Thở được một hơi.', 'sao'); hook.tin('veo_kip', {}); } }
}
/* két âm: mẹ cứu đúng một lần, sau đó là phá sản */
function ngayNo() {
  if (G.money >= 0) { G.debt = 0; return; } G.debt++; const sau = -(12 + wages() * 1.6 + STAGE[G.stage].rent); if (G.debt === 1) { say(`Két đang âm. Còn ${VHAN.no} ngày để kéo lên, không thì phá sản.`, 'tien'); }
  if (G.debt > VHAN.no || G.debt > 3 && G.money < sau * 2) broke();
}
function broke() {
  if (G.flags.vay) return thua('no'); G.flags.vay = 1; const v = Math.ceil(-G.money + 8 + weekCost() * .8); G.money += v; G.rep = clamp(G.rep - 5, 0, 100); G.debt = 0;
  hook.ev({ id: 'bo', ten: 'Mẹ bán đôi bò', ai: 'me', noi: `Mẹ nghe giọng con là mẹ biết. Mẹ gửi ${tien(v)}, khỏi trả. Nhưng nhà mình hết bò rồi nghe con, lần sau là mẹ chịu.`, chon: [['Con cảm ơn mẹ', 'Lần sau hết tiền là phá sản thật. Giữ két cho kỹ.', () => { }]] });
}
function thua(ly) { if (G.thua) return; G.thua = ly; hook.sfx('no'); hook.thua(ly); }
/* người bỏ đi khi chán quá lâu hoặc bị nợ lương */
function boDi(s, vi) { if (s.boss || !G.staff.includes(s)) return; s.job = null; quit(s); G.staff.forEach(q => q.mood = clamp(q.mood - 5, 0, 100)); say(`${short(s)} nghỉ việc${vi}.`, 'nguoi'); }

/* ---- chuyện cần quyết ---- */
const nguongTien = () => Math.max(3, weekCost(), weekIn() * .6), coVeo = G => G.ch >= 3 && G.lon.veo > 0;
const om = (G, n) => { for (const s of [...G.staff].filter(s => !s.boss).sort(() => R() - .5).slice(0, n)) s.off = G.day; hook.move(); };
/* kk: chuyện khó. bo: không trả lời thì tính như chọn số mấy. A.phi(x): tốn x lần tiền chi một tuần */
EV.push(
  { id: 'kquyt', kk: 1, bo: 1, ten: 'Khách không chịu trả tiền', ai: 'khach', noi: 'Bên anh thấy cái này cũng được, mà anh nghĩ lại rồi. Thôi trả em một nửa được không?', dk: G => G.done > 3, chon: [['Đem hợp đồng ra nói chuyện', null, (G, A) => { if (R() < .55) { A.phi(.1); return 'Khách đọc lại hợp đồng, trả gần đủ. Mất chút tiền xe đi lại.'; } A.phi(.45); A.cham(3); return 'Cãi nhau hai buổi, cuối cùng vẫn mất gần nửa số tiền.'; }], ['Thôi coi như học phí', 'Mất tiền, nhớ lần sau nhận cọc nhiều hơn.', (G, A) => { A.phi(.35); }]] },
  { id: 'sap', kk: 1, bo: 1, ten: 'Máy chủ sập', noi: 'Màn hình trắng trơn, điện thoại reo không kịp nghe. {s} nói máy chủ vừa đứng, không rõ vì sao.', dk: G => U(G) > 800, chon: [['Thuê người cứu gấp', 'Một anh lạ mặt gõ mười phút là chạy lại. Hóa đơn gõ mười giây.', (G, A) => { A.phi(.4); }], ['Tự sửa', null, (G, A) => { const k = Math.max(...G.staff.map(s => s.kt)); A.cham(3); if (k >= 7 && R() < .7) return 'Cả phòng xúm lại, tìm ra trong một buổi. Hú hồn.'; A.dung(-.09); A.loi(14); A.uy(-3); return 'Sửa tới khuya mới chạy lại, nhiều người dùng bỏ đi.'; }]] },
  { id: 'moi', kk: 1, bo: 1, ten: 'Vèo rủ {s} qua bên đó', ai: 'veo', noi: 'Bên mình trả {s} gấp rưỡi, có xe đưa đón. Mình báo trước cho lịch sự thôi.', dk: G => coVeo(G) && G.staff.length > 4, chon: [['Tăng lương giữ {s} lại', '{s} ở lại. Lương tăng một phần ba.', (G, A, s) => { s.pay = +(s.pay * 1.33).toFixed(1); s.mood = clamp(s.mood + 14, 0, 100); }], ['Để {s} tự quyết', null, (G, A, s) => { if (s.mood > 68 || R() < .3) { s.mood = clamp(s.mood + 8, 0, 100); return `${short(s)} nói bên đó không có ai cãi nhau chuyện ăn trưa, nên ở lại.`; } A.nghi(s); return `${short(s)} dọn bàn, để lại chậu cây với tờ giấy "xin lỗi mọi người".`; }]] },
  { id: 'dien', kk: 1, bo: 1, ten: 'Cúp điện cả khu', noi: 'Loa phường nói sửa dây tới chiều tối. Cái quạt đứng lại, ai cũng đứng theo.', dk: G => G.day > 8, chon: [['Thuê máy phát', 'Máy nổ như xe cày, nhưng máy tính sáng lại.', (G, A) => { A.phi(.15); }], ['Ngồi chờ có điện', 'Mất đứt một ngày làm việc. Bù lại ai cũng biết hát thêm hai bài.', (G, A) => { A.cham(8); A.vui(4); }]] },
  { id: 'coc', kk: 1, bo: 0, ten: 'Chủ nhà đòi tăng cọc', noi: 'Giá quanh đây lên hết rồi. Tháng này mấy đứa đóng thêm cọc giùm.', dk: G => G.day > 15, chon: [['Đóng cho xong', 'Đóng xong, chủ nhà cười tươi như chưa từng nhắn tin lúc nửa đêm.', (G, A) => { A.phi(.35); }], ['Xin giảm bớt', null, (G, A) => { if (R() < .5) { A.phi(.12); return 'Năn nỉ một hồi, chủ nhà bớt cho hai phần ba.'; } A.phi(.4); A.vui(-4); return 'Chủ nhà không bớt mà còn tính thêm tiền gửi xe.'; }]] },
  { id: 'pha', kk: 1, bo: 1, ten: 'Vèo cho dùng miễn phí', ai: 'veo', noi: 'Từ hôm nay bên Vèo miễn phí mười ngày. Mình có tiền để đốt mà. Bạn tính sao?', dk: G => coVeo(G), chon: [['Tung khuyến mãi theo', 'Tốn tiền thật, nhưng người dùng ở lại.', (G, A) => { A.phi(.7); A.dung(.03); G.lon.pha = G.day + 4; }], ['Giữ giá, lo làm cho tốt', 'Một số người chạy qua Vèo. Người ở lại là người thật lòng.', (G, A) => { A.dung(-.1); G.lon.pha = G.day + 10; A.uy(2); }]] },
  { id: 'phot', kk: 1, bo: 1, ten: 'Bị bóc phốt trên mạng', ai: 'khach', noi: 'Tôi đặt một đằng ra một nẻo, đăng lên cho mọi người biết. Bài được hai ngàn lượt chia sẻ rồi đó.', dk: G => !!live(G) && G.day > 14, chon: [['Xin lỗi công khai, đền tiền', 'Người đăng bài sửa lại: "Họ xin lỗi đàng hoàng". Đỡ được một nửa.', (G, A) => { A.phi(.2); A.uy(-2); A.dung(-.02); }], ['Im lặng chờ qua', null, (G, A) => { if (R() < .4) return 'Hôm sau có vụ khác hot hơn, không ai nhớ tới mình.'; A.uy(-9); A.dung(-.08); return 'Càng im càng lan. Có người còn làm cả nhạc chế.'; }]] },
  { id: 'cum', kk: 1, bo: 1, ten: 'Cả phòng cảm cúm', noi: '{s} hắt hơi từ sáng. Tới trưa thì thành dàn đồng ca.', dk: G => G.staff.length > 3, chon: [['Cho người bệnh nghỉ', 'Phòng vắng hẳn, việc chậm lại, nhưng không ai lây thêm.', (G, A) => { om(G, Math.ceil(G.staff.length / 3)); A.vui(3); }], ['Ráng thêm bữa nay', 'Ai cũng ráng, và ai cũng bệnh theo.', (G, A) => { A.suc(-35); A.vui(-9); }]] },
  { id: 'thanh', kk: 1, bo: 0, ten: 'Đoàn kiểm tra ghé', noi: 'Bình chữa cháy hết hạn, dây điện quấn như tơ nhện. Đoàn kiểm tra ghi biên bản.', dk: G => G.stage > 0, chon: [['Nộp phạt, sửa liền', 'Tốn tiền nhưng yên tâm. Bình mới đỏ chót, ai cũng muốn thử.', (G, A) => { A.phi(.4); A.uy(1); }], ['Hứa sửa rồi để đó', null, (G, A) => { if (R() < .45) return 'Đoàn không quay lại. Cái bình cũ vẫn đứng đó nhìn mình.'; A.phi(.75); A.uy(-4); return 'Đoàn quay lại thật, phạt gấp đôi.'; }]] },
  { id: 'huy', kk: 1, bo: 1, ten: 'Đối tác thanh toán giữ tiền', noi: 'Bên cổng thanh toán báo "đang rà soát", tiền bán hàng tuần này bị giữ lại một phần.', dk: G => weekIn() > 20, chon: [['Chạy tới tận nơi hỏi', null, (G, A) => { A.cham(3); if (R() < .6) { A.phi(.1); return 'Hóa ra thiếu một con dấu. Đóng xong là tiền về gần đủ.'; } A.phi(.45); return 'Ngồi chờ bốn tiếng, nhận được số thứ tự.'; }], ['Chờ họ làm cho xong', 'Tiền về trễ, trừ thêm một mớ phí không ai giải thích.', (G, A) => { A.phi(.35); }]] },
  { id: 'xin', kk: 1, bo: 1, ten: 'Cả phòng xin tăng lương', noi: '{s} được cử lên nói thay mọi người: "Dạ sếp, dạo này ổ bánh mì cũng tăng rồi."', dk: G => G.staff.length > 5 && weekIn() > wages(), chon: [['Tăng cho mọi người 12%', 'Cả phòng im lặng ba giây rồi vỗ tay.', (G, A) => { for (const s of G.staff) if (!s.boss) s.pay = +(s.pay * 1.12).toFixed(1); A.vui(14); }], ['Hẹn quý sau', 'Ai cũng nói dạ. Chữ dạ nghe hơi dài.', (G, A) => { A.vui(-13); }]] },
  { id: 'ro', kk: 1, bo: 1, ten: 'Lộ thông tin khách', noi: 'Có người lạ nhắn: "Bên bạn để hở cửa sau đó." Kèm theo danh sách khách hàng của mình.', dk: G => U(G) > 9000, chon: [['Báo khách, vá ngay', 'Nói thật với khách. Có người giận, có người cảm ơn.', (G, A) => { A.phi(.35); A.uy(-1); A.cham(2); }], ['Vá lén, không nói ai', null, (G, A) => { if (R() < .5) return 'Vá xong, không ai biết. Bạn mất ngủ hai đêm.'; A.uy(-13); A.dung(-.1); return 'Báo đăng lên hết. Giấu còn tệ hơn lộ.'; }]] },
  { id: 'dan', kk: 1, bo: 0, ten: 'Vèo tố mình chép ý tưởng', ai: 'veo', noi: 'Luật sư bên mình gửi thư rồi đó. Buồn cười ha, mình chép bạn mà mình đi kiện bạn.', dk: G => coVeo(G) && G.stage > 1, chon: [['Thuê luật sư', 'Luật sư mở tấm hình cái nồi mì ngày đầu ra làm bằng chứng. Thắng.', (G, A) => { A.phi(.5); A.uy(5); }], ['Tự viết thư trả lời', null, (G, A) => { if (R() < .45) { A.uy(6); return 'Thư viết hiền mà thấm, cư dân mạng đứng về phía mình.'; } A.phi(.8); A.uy(-3); return 'Thư sai một chữ, thành ra nhận lỗi. Tốn thêm tiền gỡ.'; }]] },
  { id: 'mualai', kk: 1, bo: 0, ten: 'Vèo muốn mua công ty mình', ai: 'veo', noi: 'Mình nói thẳng. Bên mình đông hơn bạn nhiều rồi. Bán lại cho mình, bạn cầm tiền về quê, nhân viên mình nhận hết.', dk: G => coVeo(G) && G.lon.veo > U(G) * 3.2, chon: [['Không bán', 'Bách nhún vai đi ra. Cả phòng đứng nhìn theo, rồi tự nhiên ai cũng làm hăng hơn.', (G, A) => { A.vui(12); A.uy(3); }], ['Bán công ty', 'Bạn ký tên. Cây bút tự nhiên nặng.', () => { thua('ban'); }]] },
  { id: 'dau', bo: 1, ten: 'Bài đăng bỗng nhiên nổi', noi: '{s} đăng hình cái nồi mì của công ty, sáng ra có một triệu lượt xem.', dk: G => !!live(G), chon: [['Tranh thủ kể thêm về công ty', 'Người dùng vô ào ào, máy chủ hơi thở gấp.', (G, A) => { A.dung(.1, 60); A.loi(6); }], ['Để vậy cho tự nhiên', 'Người ta vẫn tìm tới, vừa phải thôi.', (G, A) => { A.dung(.04, 20); A.vui(5); }]] }
);
/* chuyện cười: không cần quyết gì, chỉ báo nhỏ rồi trong phòng có người nhắc */
const HAI = [
  { id: 'ga', t: 'Gà hàng xóm nhảy vô phòng họp, gáy đúng lúc chốt giá. Khách cười, trả thêm.', f: A => A.phi(-.08), dk: G => G.stage < 2 }, { id: 'nham', t: '{s} gửi nhầm hình con mèo cho khách. Khách xin thêm ba tấm.', f: A => A.uy(1), dk: G => G.done > 0 },
  { id: 'ghe', t: 'Cái ghế của {s} gãy giữa cuộc gọi. Khách tưởng bên mình bắn pháo.', f: A => { A.phi(.03); A.vui(5); } }, { id: 'chuot', t: 'Chuột cắn đứt dây mạng. {s} nối lại bằng băng keo và niềm tin.', f: A => A.cham(2) },
  { id: 'banh', t: 'Đặt năm ổ bánh mì, giao tới năm mươi ổ. Cả hẻm được ăn sáng.', f: A => { A.phi(.05); A.vui(7); A.uy(1); } }, { id: 'loa', t: 'Loa kẹo kéo nhà bên hát từ trưa. {s} thuộc luôn lời bài thứ sáu.', f: A => { A.suc(-6); A.vui(3); } },
  { id: 'tien', t: '{s} giặt áo khoác, tìm thấy tiền ứng công ty từ tháng trước. Còn thơm mùi nước xả.', f: A => A.phi(-.05) }, { id: 'in', t: 'Máy in tự in ra ba mươi tờ giấy trắng rồi tắt. Không ai dám hỏi.', f: A => A.phi(.02), dk: G => G.stage > 1 },
  { id: 'thay', t: 'Thầy phong thủy đi ngang nói bàn {s} hướng này hợp tuổi. Cả phòng đòi đổi bàn.', f: A => A.vui(4) }, { id: 'chia', t: 'Cả phòng tìm chìa khóa một tiếng. Chìa cắm sẵn trên ổ.', f: A => A.cham(1) },
  { id: 'hoc', t: 'Có bé lớp ba nhắn góp ý sản phẩm, đúng hết cả năm điều.', f: A => A.chat(1), dk: G => !!live(G) }, { id: 'ong', t: 'Ông cụ đầu hẻm khoe với cả quán cà phê là ông quen người làm ra app này.', f: A => A.dung(.012, 12), dk: G => !!live(G) },
  { id: 'kien', t: 'Kiến khiêng mất nửa bịch đường. {s} đề nghị tuyển kiến vì làm nhóm tốt quá.', f: A => A.vui(5) }, { id: 'zoom', t: '{s} quên tắt mic, cả cuộc họp nghe trọn bài hát trong nhà tắm.', f: A => { A.vui(6); A.uy(1); } }
];
const evCho = () => { const c = G.cho; if (!c) return null; const e = EV.find(q => q.id === c.id), s = G.staff.find(q => q.id === c.s); if (!e || /\{s\}/.test(e.ten + e.noi) && !s) { G.cho = null; return null; } return { e, s, han: c.han }; };
function maybeEv() {
  if (G.cho || G.thua) return; const nv = G.staff.filter(q => !q.boss);
  if (--G.hai < 0) { const l = HAI.filter(h => !(G.haiQua || []).includes(h.id) && (!h.dk || h.dk(G))); if (l.length && nv.length) { const h = pick(l), s = pick(nv); G.haiQua = [...(G.haiQua || []), h.id].slice(-9); G.hai = 3 + R() * 3; h.f(Act(s)); say(h.t.replace(/\{s\}/g, short(s)), 'tim'); hook.tin('hai_' + h.id, { a: s.id }); return; } }
  if (G.evt > 0) return; const kho = G.day > 9 && !G.flags.khoVua && R() < .8, cc = coVeo(G) && G.lon.veo > U(G) * 3.2 && !G.last.includes('mualai'); let l = EV.filter(e => !G.last.includes(e.id) && !!e.kk === kho && e.id !== 'mualai' && e.dk(G)); if (cc) l = EV.filter(e => e.id === 'mualai'); if (!l.length) l = EV.filter(e => !G.last.includes(e.id) && !e.kk && e.dk(G)); const s = pick(nv); if (!l.length || !s) return;
  const e = pick(l); G.last.push(e.id); while (G.last.length > 9) G.last.shift(); G.flags.khoVua = e.kk && R() < .45 ? 1 : 0; G.evt = 4 + R() * 3; G.cho = { id: e.id, s: s.id, han: G.day + 2 }; hook.cho();
}
function traLoi(i, tu) { const c = evCho(); if (!c) return; G.cho = null; const t = (hook.sau(c.e.id, i, c.s), runEv(c.e, i, c.s)); if (tu) say(`${c.e.ten.replace(/\{s\}/g, c.s ? short(c.s) : '')}: ${t}`, 'gio'); return t; }
function hetHan() { const c = evCho(); if (c && G.day > c.han) traLoi(c.e.bo ?? c.e.chon.length - 1, 1); }

/* ---- nâng người, nâng lương ---- */
const giaHoc = s => { const k = KS.slice().sort((a, b) => s[b] - s[a]).find(q => s[q] < 10); return k ? { k, v: +(s[k] * s[k] * .22 * LUONGTT[G.stage]).toFixed(1) } : null; }, thieuLuong = () => G.staff.filter(s => !s.boss && s.pay < payOf(s) * .97), phiLuong = () => thieuLuong().reduce((a, s) => a + payOf(s) - s.pay, 0);
Object.assign(Do, {
  hoc(id) { const s = G.staff.find(q => q.id === id), h = giaHoc(s); if (!h) return `${short(s)} giỏi hết mức rồi.`; if (s.hocN > G.day) return `${short(s)} mới học xong, để thấm đã.`; if (G.money < h.v) return 'Chưa đủ tiền học phí.'; cash(-h.v, 'Đào tạo'); s[h.k]++; s.xp = 0; s.hocN = G.day + 6; s.off = G.min >= 1080 ? G.day + 1 : G.day; s.mood = clamp(s.mood + 6, 0, 100); hook.up(s, h.k); hook.move(); return `${short(s)} đi học một ngày. ${KY[h.k]} lên ${s[h.k]}.`; },
  luongAll() { const l = thieuLuong(); if (!l.length) return; for (const s of l) { s.pay = payOf(s); s.mood = clamp(s.mood + 8, 0, 100); } return `Chỉnh lương cho ${l.length} người. Ai cũng tươi hẳn.`; }
});
