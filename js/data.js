'use strict';
/* NỘI DUNG: chữ nghĩa và con số của game. Tiền tính bằng triệu đồng. Muốn thêm chuyện bất ngờ, việc làm thuê, lời thoại thì sửa ở đây. */
const KY = { kt: 'Kỹ thuật', tk: 'Thiết kế', kd: 'Kinh doanh' };
const STAGE = [
  { ten: 'Gác trọ', cap: 3, rent: 1.2, move: 0, moc: 0, ta: 'Căn gác cũ nhà cô Sáu, tường bong sơn, mưa thì dột, trưa thì nóng như lò bánh mì.' },
  { ten: 'Nhà ống', cap: 6, rent: 6, move: 25, moc: 300, ta: 'Tầng trệt nhà ống trong hẻm, đủ chỗ cho sáu người.' },
  { ten: 'Văn phòng', cap: 10, rent: 25, move: 180, moc: 6000, ta: 'Nguyên một tầng có thang máy, có bảo vệ chào buổi sáng.' },
  { ten: 'Tòa nhà riêng', cap: 16, rent: 80, move: 1800, moc: 30000, ta: 'Tầng cao nhìn ra sông, tối xuống đèn thành phố sáng dưới chân.' },
  { ten: 'Tòa tháp', cap: 24, rent: 320, move: 6000, moc: 180000, ta: 'Nguyên một tầng tháp kính, thang máy lên tới nơi là ù tai.' },
  { ten: 'Khuôn viên riêng', cap: 32, rent: 900, move: 45000, moc: 650000, ta: 'Khu nhà của riêng mình, đủ chỗ cho ba mươi hai người và một hàng me.' }
];
const TRAIT = {
  cham: ['Chăm', 'Làm nhanh hơn 15% nhưng mau mệt'], cudem: ['Cú đêm', 'Tăng ca ít mệt, buổi sáng hơi chậm'], vui: ['Vui tính', 'Cả phòng vui lây'],
  can: ['Cẩn thận', 'Làm ra ít lỗi hơn hẳn'], tre: ['Hay đi trễ', 'Vào làm lúc 9 giờ rưỡi, lương rẻ hơn'], cafe: ['Nghiện cà phê', 'Có máy pha cà phê thì làm nhanh hơn 15%'],
  hoc: ['Học nhanh', 'Lên tay nghề nhanh gấp đôi'], nong: ['Nóng tính', 'Làm nhanh hơn 20%, người khác hơi ngại']
};
const HO = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Huỳnh', 'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương', 'Lý'];
const TEN = { nam: ['Khoa', 'Phúc', 'Tuấn', 'Long', 'Đạt', 'Hiếu', 'Nam', 'Bảo', 'Quân', 'Thịnh', 'Vinh', 'Sơn', 'Trí', 'Lộc', 'Khang'], nu: ['Lan', 'Thảo', 'Vy', 'Trang', 'Ngọc', 'Mai', 'Linh', 'Hương', 'Yến', 'Châu', 'Quỳnh', 'Thư', 'Nhi', 'Hạnh', 'Diễm'] };
const CV = {
  kt: ['Em sửa máy tính cho cả xóm từ hồi lớp 8.', 'Đồ án của em chạy được, chỉ là em không biết vì sao.', 'Em thích đọc báo lỗi hơn đọc báo.', 'Em từng viết phần mềm tính tiền cho tiệm tạp hóa của mẹ.'],
  tk: ['Em vẽ bảng hiệu cho quán bún của dì, giờ quán đông lắm.', 'Em thấy lệch một điểm ảnh là em mất ngủ.', 'Em học kiến trúc rồi rẽ ngang, còn nợ hai môn.', 'Chỗ cũ bắt em phóng to logo 14 lần.'],
  kd: ['Em bán được áo mưa giữa mùa khô.', 'Em chạy chợ từ nhỏ, trả giá là nghề gia truyền.', 'Danh bạ em có 2.000 số, số nào cũng nghe máy.', 'Em bán bảo hiểm ba năm, da mặt em dày rồi.']
};
/* ý tưởng sản phẩm: n = công cần để làm bản đầu, tt = số người có thể dùng, gia = triệu đồng mỗi người mỗi ngày */
const IDEA = [
  { id: 'com', ten: 'Cơm Đây', ta: 'Đặt cơm trưa cho dân văn phòng', n: { kt: 28, tk: 16, kd: 14 }, tt: 45000, gia: .0022, mau: '#e2572b' },
  { id: 'tro', ten: 'Tìm Trọ', ta: 'Tìm phòng trọ thật, giá thật, hình thật', n: { kt: 24, tk: 20, kd: 12 }, tt: 50000, gia: .002, mau: '#2f7fd1' },
  { id: 'thi', ten: 'Ôn Thi Vui', ta: 'Ôn thi đại học bằng trò chơi', n: { kt: 22, tk: 32, kd: 6 }, tt: 70000, gia: .0014, mau: '#e0a21b' },
  { id: 'quan', ten: 'Sổ Quán', ta: 'Tính tiền, quản kho cho quán nhỏ', n: { kt: 42, tk: 14, kd: 10 }, tt: 26000, gia: .0042, mau: '#7d4fc0' },
  { id: 'cho', ten: 'Chợ Quê', ta: 'Nông sản từ vườn lên phố', n: { kt: 20, tk: 12, kd: 28 }, tt: 48000, gia: .0021, mau: '#3c9a4a' },
  { id: 'tho', ten: 'Gọi Thợ', ta: 'Gọi thợ điện nước, 30 phút có mặt', n: { kt: 26, tk: 12, kd: 22 }, tt: 40000, gia: .0025, mau: '#1c9c97' }
];
const NC = ['Đăng nhập bằng số điện thoại', 'Trả tiền bằng quét mã', 'Thông báo khuyến mãi', 'Chạy nhanh trên máy yếu', 'Đánh giá và bình luận', 'Bản cho ngoài Bắc và miền Tây', 'Thẻ thành viên', 'Gợi ý thông minh', 'Mở cho đối tác bán chung', 'Bản cho Đông Nam Á', 'Làm lại giao diện', 'Trợ lý trả lời tự động'];
/* việc làm thuê: [tên, khách, tỉ lệ kt, tk, kd] */
const THUE = [
  ['Trang web quán phở', 'Phở Dì Bảy', 5, 4, 1], ['Thiết kế menu quán ốc', 'Ốc Đêm', 0, 8, 2], ['Phần mềm tính tiền tiệm tạp hóa', 'Tạp hóa Chú Tư', 8, 2, 0], ['Bán vé hội chợ', 'Nhà văn hóa quận', 2, 1, 7],
  ['Logo tiệm giặt ủi', 'Giặt ủi Sạch Bong', 0, 9, 1], ['Trang đặt lịch cắt tóc', 'Tiệm tóc Anh Ba', 6, 3, 1], ['Quảng cáo trà sữa', 'Trà sữa Mây', 0, 5, 5], ['Quản lý kho vải', 'Vải chợ Lớn', 8, 1, 1],
  ['App điểm danh trường học', 'Trường cấp ba', 7, 3, 0], ['Gọi khách cho phòng gym', 'Gym Thép Đã Tôi', 0, 1, 9], ['Trang tuyển sinh', 'Trung tâm Anh ngữ', 4, 4, 2], ['Bản đồ tour miền Tây', 'Du lịch Sông Nước', 5, 4, 1],
  ['Hệ thống xếp hàng bệnh viện', 'Bệnh viện quận', 8, 2, 0], ['Bộ nhận diện chuỗi bánh mì', 'Bánh mì Cô Hoa', 0, 7, 3], ['Tổng đài đặt xe', 'Taxi Sao Hôm', 6, 1, 3], ['Hội nghị khách hàng', 'Ngân hàng Lúa Vàng', 0, 3, 7]
];
const ITEM = {
  quat: { ten: 'Máy lạnh cũ', gia: 6, st: 0, ta: 'Bớt nóng, mọi người lâu mệt hơn 15%' }, bang: { ten: 'Bảng trắng', gia: 4, st: 0, ta: 'Việc rõ ràng, cả phòng làm nhanh hơn 6%' },
  cay: { ten: 'Cây cảnh', gia: 2, st: 0, ta: 'Nhìn xanh mát, tinh thần nhích lên' }, tt: { ten: 'Bàn thờ Thần Tài', gia: 3, st: 0, ta: 'Kinh doanh nhanh hơn 10%, nhớ thay nước' },
  cafe: { ten: 'Máy pha cà phê', gia: 9, st: 0, ta: 'Phục hồi sức lực, dân nghiện làm nhanh hơn' }, sach: { ten: 'Kệ sách', gia: 5, st: 0, ta: 'Lên tay nghề nhanh hơn 50%' },
  lanh: { ten: 'Tủ lạnh', gia: 12, st: 1, ta: 'Có nước mát và cơm mẹ nấu, tinh thần tốt' }, sofa: { ten: 'Ghế sofa', gia: 18, st: 1, ta: 'Chợp mắt giữa giờ, hồi sức qua đêm nhanh hơn' },
  chu: { ten: 'Máy chủ riêng', gia: 40, st: 1, ta: 'Lỗi sinh ra ít hơn một nửa, tiền máy chủ giảm' }, ca: { ten: 'Bể cá', gia: 30, st: 1, ta: 'Khách tới nhìn thấy oai, uy tín tăng dần' },
  bb: { ten: 'Bàn bóng bàn', gia: 60, st: 2, ta: 'Tinh thần tốt lên, thỉnh thoảng hơi ồn' },
  may: { ten: 'Dàn máy trạm', gia: 700, st: 3, ta: 'Máy mạnh, ai làm gì cũng nhanh hơn 10%' }, bep: { ten: 'Bếp ăn công ty', gia: 2500, st: 4, ta: 'Có cô bếp nấu cơm trưa, sức lực và tinh thần đều lên' },
  gym: { ten: 'Góc tập thể dục', gia: 6000, st: 4, ta: 'Lâu mệt hơn 12%, máy chạy bộ kêu cót két' }
};
const VAI = { sau: { ten: 'Cô Sáu', nghe: 'Chủ nhà trọ', look: { sex: 'nu', hair: 2, hc: '#6b625f', skin: '#dba67a', top: '#a83f7a', st: 3, pt: '#a83f7a' } }, ha: { ten: 'Chị Hà', nghe: 'Nhà đầu tư', look: { sex: 'nu', hair: 3, hc: '#23181c', skin: '#efc39a', top: '#f1ead9', st: 1, pt: '#2b2b3a', gl: 1 } }, veo: { ten: 'Bách', nghe: 'Giám đốc công ty Vèo', look: { sex: 'nam', hair: 4, hc: '#c08a3a', skin: '#efc39a', top: '#1d1d26', st: 1, pt: '#1d1d26' } }, bac: { ten: 'Bác bảo vệ', nghe: 'Tầng trệt', look: { sex: 'nam', hair: 5, hc: '#35557c', skin: '#c98d62', top: '#6f9ccc', st: 1, pt: '#22314f' } }, me: { ten: 'Mẹ', nghe: 'Gọi từ quê', look: { sex: 'nu', hair: 2, hc: '#3b2c2c', skin: '#d9a276', top: '#7a9a4a', st: 3, pt: '#3a3a3a' } }, khach: { ten: 'Khách hàng', nghe: 'Đang rất bực', look: { sex: 'nam', hair: 0, hc: '#1f1a1f', skin: '#dba67a', top: '#c9583a', st: 2, pt: '#3b4a6b' } }, bao: { ten: 'Phóng viên', nghe: 'Báo Khởi Nghiệp', look: { sex: 'nu', hair: 1, hc: '#4a2c22', skin: '#f0c8a4', top: '#3a8a8a', st: 1, pt: '#33313f' } } };

/* CỐT TRUYỆN. dich = các mục tiêu [chữ, đang có, cần có] */
const U = G => G.prods.reduce((a, p) => a + p.u, 0), bestQ = G => Math.max(0, ...G.prods.filter(p => p.v).map(p => p.q));
const CHUONG = [
  { ten: 'Căn gác nóng', ai: 'sau', loi: ['Hai đứa mướn gác của cô để làm công ty hả? Công ty gì mà có cái nệm với nồi mì vậy con.', 'Thôi kệ, cô ủng hộ. Mà tiền nhà thì đúng thứ Sáu nghe.'], dich: G => [['Giao xong việc làm thuê', G.done, 2], ['Chọn ý tưởng sản phẩm của mình', G.prods.length, 1]], thuong: 5 },
  { ten: 'Bản chạy được', ai: 'me', loi: ['Con làm cái gì mà mẹ kể hàng xóm không ai hiểu hết. Có cái gì cho mẹ bấm thử không?', 'Ăn uống đàng hoàng nha, đừng ăn mì hoài.'], dich: G => [['Ra mắt sản phẩm', G.prods.some(p => p.v) ? 1 : 0, 1], ['Người dùng', U(G), 300]], thuong: 10 },
  { ten: 'Dọn xuống nhà ống', ai: 'ha', loi: ['Chị là Hà, chuyên bỏ tiền vào mấy công ty còn ở trong phòng trọ. Chị dùng thử sản phẩm của em rồi.', 'Lo tìm chỗ rộng hơn và người giỏi hơn đi. Khi nào cần vốn thì qua mục Tiền, chị em mình nói chuyện.'], dich: G => [['Chuyển sang nhà ống', G.stage, 1], ['Số người trong công ty', G.staff.length, 5], ['Người dùng', U(G), 3000]], thuong: 20 },
  { ten: 'Vèo chép bài', ai: 'veo', loi: ['Chào bạn, mình là Bách bên Vèo. Bên mình vừa ra một sản phẩm giống bạn tới 90%.', 'Bên mình có tiền, có người. Bạn thì có gì?'], vao: G => { G.rival = Math.max(G.rival, 46); }, dich: G => [['Chất lượng sản phẩm', bestQ(G), 60], ['Uy tín', G.rep, 45], ['Người dùng', U(G), 15000]], thuong: 60 },
  { ten: 'Có thang máy rồi', ai: 'bac', loi: ['Sếp mới hả? Trẻ dữ. Tầng này hồi trước cũng một công ty khởi nghiệp thuê, trụ được tám tháng.', 'Tui nói vậy thôi chứ tui thấy tụi con khác. Tụi con có chào tui.'], dich: G => [['Chuyển lên văn phòng', G.stage, 2], ['Số người trong công ty', G.staff.length, 9], ['Người dùng', U(G), 35000]], thuong: 200 },
  { ten: 'Tòa nhà có tên mình', ai: 'sau', loi: ['Cô coi ti vi thấy tụi con. Cô kêu cả xóm ra coi, nói hai đứa này hồi xưa còn thiếu cô nửa tháng tiền nhà.', 'Căn gác cô vẫn để trống đó. Không phải ế đâu, cô để dành.'], dich: G => [['Chuyển vào tòa nhà riêng', G.stage, 3], ['Người dùng', U(G), 100000]], thuong: 500 },
  { ten: 'Chuyện còn dài', ai: 'ha', loi: ['Em làm được thật. Từ đây đi đâu là do em chọn, không ai giao bài cho em nữa.'], dich: G => [['Người dùng', U(G), 1000000]], thuong: 0 }
];

/* CHUYỆN BẤT NGỜ. dk = khi nào có thể xảy ra; chon = [nút, kết quả, hàm]. Hàm nhận (G, A, s): A là bộ tác động, s là một nhân viên ngẫu nhiên */
const has = (G, i) => G.items[i], live = G => G.prods.find(p => p.v);
const EV = [
  { id: 'ngap', ten: 'Mưa ngập hẻm', noi: 'Mưa từ trưa, nước lên tới yên xe. Không ai về được, mà cũng không ai muốn về.', dk: G => G.rain, chon: [['Nấu mì cho cả phòng', 'Mì trứng lúc trời mưa. Có người nói đây là bữa ngon nhất tuần.', (G, A) => { A.tien(-.3); A.vui(12); }], ['Gọi xe đưa mọi người về', 'Ai cũng về tới nhà khô ráo.', (G, A) => { A.tien(-.5 * G.staff.length); A.vui(6); A.suc(10); }]] },
  { id: 'meo', ten: 'Mèo vô văn phòng', noi: 'Một con mèo mướp đi vô, nằm lên bàn phím và gõ được 40 dòng chữ m.', dk: G => !G.flags.meo, chon: [['Nuôi luôn', 'Mèo tên là Bug. Từ nay đó là con bug duy nhất được yêu quý.', (G, A) => { G.flags.meo = 1; A.vui(12); }], ['Đem trả hàng xóm', 'Hóa ra là mèo của bà bán bún. Bà tặng cả phòng bữa sáng.', (G, A) => A.vui(5)]] },
  { id: 'bao', ten: 'Báo muốn phỏng vấn', ai: 'bao', noi: 'Em đang viết bài về các công ty đi lên từ phòng trọ. Anh chị kể em nghe chuyện nào hay nhất đi?', dk: G => !!live(G), chon: [['Kể chuyện thật, có cả lúc thất bại', 'Bài báo được chia sẻ khắp nơi. Người ta thích cái nồi mì.', (G, A) => { A.uy(7); A.dung(.07, 40); }], ['Nói mình sắp thành kỳ lân', null, (G, A) => { if (Math.random() < .45) { A.dung(.16, 80); A.uy(4); return 'Tựa bài rất kêu, người dùng ùa vô coi thử.'; } A.uy(-8); return 'Cư dân mạng chụp lại câu nói và làm ảnh chế suốt một tuần.'; }]] },
  { id: 'sn', ten: 'Sinh nhật {s}', noi: 'Hôm nay sinh nhật {s} mà không ai nhớ, trừ cái lịch trên điện thoại của bạn.', dk: G => G.staff.length > 2, chon: [['Mua bánh kem', '{s} thổi nến, ước gì không nói, chỉ nhìn cái máy lạnh.', (G, A, s) => { A.tien(-.6); A.vui(6); s.mood = Math.min(100, s.mood + 22); }], ['Nhắn một câu chúc', '{s} thả tim.', (G, A, s) => { s.mood = Math.min(100, s.mood + 5); }]] },
  { id: 'nha', ten: 'Mẹ gửi đồ ăn lên', ai: 'me', noi: 'Mẹ gửi xe đò thùng xoài với hũ mắm. Chia cho mấy đứa ăn chung nha con.', dk: G => G.day > 3, chon: [['Bày ra ăn cả phòng', 'Cả phòng thơm mùi mắm tới thứ Hai tuần sau.', (G, A) => { A.vui(10); A.suc(8); }], ['Bán lại cho hàng xóm', 'Lời được ít tiền. Mẹ mà biết thì chết.', (G, A) => { A.tien(1.2); A.vui(-3); }]] },
  { id: 'dt', ten: 'Trường đại học mời nói chuyện', noi: 'Sinh viên muốn nghe chuyện khởi nghiệp thật. Mất một buổi chiều.', dk: G => G.rep > 20, chon: [['Đi liền', 'Có ba sinh viên theo về tận cửa xin việc.', (G, A) => { A.uy(5); A.cham(3); G.flags.sv = 1; }], ['Để dịp khác', 'Bạn ở lại làm, xong được kha khá việc.', () => {}]] },
  { id: 'che', ten: 'Cô Sáu đem chè qua', ai: 'sau', noi: 'Cô nấu dư nồi chè đậu trắng. Tụi con ăn giùm cô, bỏ uổng.', dk: G => G.day > 4, chon: [['Dạ tụi con ăn liền', 'Cả phòng ngồi ăn chè, không ai nhắc tới công việc suốt mười lăm phút.', (G, A) => { A.vui(10); A.suc(10); }], ['Mời cô ngồi chơi', 'Cô kể chuyện hồi trẻ bán vải ở chợ. Ai cũng quên nhìn điện thoại.', (G, A) => { A.vui(12); }]] },
  { id: 'vong', ten: 'Cầu vồng ngoài cửa sổ', noi: '{s} kêu cả phòng ra coi. Trời vừa tạnh, cầu vồng vắt ngang mấy mái tôn.', dk: G => G.day > 6, chon: [['Bỏ việc ra ngắm', 'Mười phút đó không ai làm gì cả, và cũng không sao hết.', (G, A) => { A.vui(12); A.suc(6); }], ['Chụp tấm hình cả nhóm', 'Tấm hình hơi mờ, ai cũng cười. Bạn đặt nó làm hình nền.', (G, A) => { A.vui(10); A.uy(1); }]] },
  { id: 'thu', ten: 'Thư của một người dùng', noi: 'Có người viết: "Nhờ app của mấy bạn mà ba mình bớt cực. Cảm ơn nha." Thư ngắn vậy thôi.', dk: G => !!live(G), chon: [['Đọc to cho cả phòng nghe', '{s} quay mặt đi, nói là bụi bay vô mắt.', (G, A) => { A.vui(14); }], ['In ra dán lên tường', 'Mỗi lần mệt lại có người đứng đọc lại lá thư đó.', (G, A) => { A.vui(9); A.suc(6); }]] },
  { id: 'loc', ten: 'Trúng thầu nhỏ', noi: 'Phường cần gấp một trang thông báo lịch cúp nước. Tiền ít mà được tiếng.', dk: G => G.day > 10, chon: [['Nhận làm', 'Làm xong trong buổi chiều, cả phường biết tên công ty.', (G, A) => { A.tien(2 + G.stage * 3); A.uy(4); A.cham(4); }], ['Từ chối', 'Bạn giữ sức cho việc chính.', () => {}]] }
];
/* gọi vốn */
const VON = [{ ten: 'Vốn thiên thần', can: 300, tien: 180, phan: 10 }, { ten: 'Vòng A', can: 5000, tien: 900, phan: 15 }, { ten: 'Vòng B', can: 30000, tien: 3000, phan: 15 }];
const HOI = [
  { h: 'Sao người ta phải dùng cái này mà không dùng của Vèo?', d: [['Tụi em ngồi với người dùng mỗi tuần, đây là ba điều họ than nhiều nhất.', G => bestQ(G) >= G.rival ? 2 : 1], ['Vì tụi em đam mê hơn.', () => 0], ['Bên em rẻ hơn.', () => 1]] },
  { h: 'Tuần này em có bao nhiêu người dùng thật?', d: [['Nói đúng con số, kể cả số người đã bỏ đi.', () => 2], ['Làm tròn lên gấp ba.', () => Math.random() < .35 ? 2 : -1], ['Em phải về hỏi lại.', () => 0]] },
  { h: 'Chị đưa tiền thì em làm gì đầu tiên?', d: [['Tuyển người chăm khách và sửa cho hết lỗi.', G => { const p = live(G); return p && p.bug > 15 ? 2 : 1; }], ['Đẩy mạnh quảng bá, sản phẩm đã vững.', G => { const p = live(G); return p && p.bug <= 15 && p.q >= 45 ? 2 : 0; }], ['Mua xe đưa đón cho oai.', () => -1]] },
  { h: 'Nếu ba tháng nữa hết tiền thì sao?', d: [['Quay lại nhận việc làm thuê để nuôi sản phẩm.', G => G.done >= 4 ? 2 : 1], ['Chuyện đó không xảy ra đâu.', () => 0], ['Em có bảng tính chi phí từng tuần đây.', () => 2]] },
  { h: 'Người trong nhóm em có vui không?', d: [['Dạ vui, chị hỏi thẳng họ cũng được.', G => G.staff.reduce((a, s) => a + s.mood, 0) / G.staff.length > 60 ? 2 : -1], ['Có lúc căng, tụi em đang bớt tăng ca.', () => 1], ['Vui hay không thì vẫn phải làm.', () => -1]] }
];
