'use strict';
/* LỜI THOẠI CÓ LÝ DO.
   Không ai nói bâng quơ: mỗi cuộc trò chuyện bắt đầu từ một chuyện vừa xảy ra trong công ty (vừa được giao việc, vừa ra mắt, sắp tới giờ ăn...), rồi người khác đáp lại.
   Cách viết: C('lý do', 'câu 1|câu 2|câu 3', tùy chọn). Câu lẻ của người mở lời, câu chẵn của người đáp. '2>' đầu câu là người thứ ba, '0>' '1>' để chỉ rõ người nói.
   Tùy chọn: khi(c) điều kiện; sep: người đáp là sếp; toi: người mở lời là sếp; roi: [người, chỗ] nói xong thì đi làm đúng điều vừa nói.
   Chỗ điền: {a} {b} {c} tên người, {khach} {pt} {han} của hợp đồng, {sp} {up} {u} {d} của sản phẩm, {ky} {mon} {n}. */
const LOI = {}, C = (k, l, o = {}) => (LOI[k] || (LOI[k] = [])).push({ k, l: l.split('|').map((t, i) => { const m = /^([0123])>/.exec(t); return [m ? +m[1] : i % 2, m ? t.slice(2) : t]; }), ...o, id: k + LOI[k].length });
const coCho = k => spots().some(q => q[2] === k), dowVN = () => ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu'][T.dow()];

/* --- đầu ngày: người vừa tới nói với người đã ngồi sẵn --- */
C('sang', 'Chào buổi sáng, {b} tới sớm dữ.|Tới sớm cho mát. Bữa nay {a} ăn sáng chưa?|Ổ bánh mì trên đường rồi.');
C('sang', 'Chào cả nhà, kẹt xe quá trời.|Kẹt mà tóc vẫn đẹp, tôn trọng.|Nhờ nón bảo hiểm ép đó.');
C('sang', 'Hello, {b} đang làm gì đó?|Đang mở máy. Nó khởi động lâu hơn tui.');
C('sang', 'Chào {b}. Mặt tươi vậy?|Tối qua ngủ đủ tám tiếng.|Khá niche nha, thời nay hiếm lắm.');
C('sang', 'Dạ chào sếp, sếp ăn sáng chưa?|Chưa, em ăn gì chưa?|Rồi, mà em ăn thêm được.', { sep: 1 });
C('sang', 'Chào {b}, tui có mua dư ly đậu nành nè.|Ủa cho tui hả?|Mua một tặng một, tình bạn cũng có khuyến mãi.');
C('sang', 'Sáng nay trời mát ghê {b} ha.|Ừ, tui đi chậm lại hai vòng xe luôn.|Vậy mới gọi là đi làm chữa lành.');
C('sang', 'Tới rồi nè. {b} ngồi một mình có buồn không?|Có tiếng nhạc với cái máy, cũng vui.|Giờ có thêm tui, lên peak.');
C('sang', 'Tối qua tui nằm mơ thấy cái bảng việc.|Trong mơ có làm xong không?|Xong hết. Dậy thấy còn nguyên, hơi khê.');
C('sang', 'Chào {b}, hôm nay {thu} rồi đó.|Lẹ dữ. Tui còn tưởng hôm qua.|Thôi vô guồng nào.');
C('sang', 'Chào mọi người, tối qua ngủ được không?|Dạ được sếp. Còn sếp?|Được. Vậy bữa nay làm từ từ thôi.', { toi: 1 });
C('sang', 'Tới sớm vậy {b}?|Dạ, giờ này yên, em thích.|Để tui pha trà, hai đứa mình ngồi chút rồi làm.', { toi: 1 });
C('sangtre', 'Ủa mọi người tới hết rồi hả?|{a} tới đúng giờ của {a} mà.|Tui không trễ, tui đang tạo kịch tính.');
C('sangtre', 'Xin lỗi, tui ngủ quên.|Đồng hồ {a} chắc chạy theo múi giờ khác.|Để mai tui check VAR lại cái báo thức.');
C('sangmua', 'Trời ơi mưa ướt hết ống quần.|Lấy khăn lau đi, coi chừng cảm.|Ừ, mà ngồi trong này nghe mưa cũng chill.');
C('sangmua', 'Mưa vầy mà ai cũng tới đủ.|Ở nhà nghe mưa buồn ngủ lắm, tới đây có người nói chuyện.');
C('sanghan', 'Bữa nay tới hẹn giao cho bên {khach} rồi đó.|Được {pt}% rồi. Ráng chút nữa.|Ok, mình làm cái đó trước nha.', { khi: c => c.pt >= 50 });
C('sangluong', 'Lương tuần rồi mọi người nhận đủ chưa?|Dạ đủ rồi sếp. Em gửi về cho mẹ một ít.|Vậy là vui rồi. Tuần này mình làm tiếp.', { toi: 1 });
C('sangluong', 'Lương về rồi, {b} thấy chưa?|Thấy rồi. Nó vừa tới là vừa đi.|Dự án ma chính là tài khoản của tui.', { khi: c => !c.a.s.boss && !c.b.s.boss });
C('sangluong', 'Có lương rồi, tuần này tui healthy lại từ đầu.|Tuần trước {a} cũng nói vậy.|Tuần trước là bản thử nghiệm.', { khi: c => !c.a.s.boss });
C('sangra', 'Sáng dậy tui mở {sp} coi liền. {u} người dùng rồi!|Tui coi từ lúc đánh răng.|Vậy là hai đứa mình ghiền rồi.');
C('sangra', '{sp} có {u} người dùng rồi kìa.|Trong đó có mẹ tui với ba cái điện thoại của mẹ.|Vẫn tính. Cứ ok đi.');

/* --- vừa được giao việc --- */
C('giao_h', 'Tui nhận việc bên {khach} nha.|Ừ, hẹn giao {han} đó.|Kịp mà, để tui coi họ cần gì trước.');
C('giao_h', 'Bên {khach} kêu làm gì vậy ta?|Họ gửi mô tả rồi đó, đọc kỹ dòng cuối nha.|Dòng cuối ghi "sửa nhẹ". Nhẹ dữ chưa.');
C('giao_h', 'Nhiệm vụ hệ thống: việc của {khach}.|Phần thưởng là gì?|Là được về đúng giờ.');
C('giao_h_cung', '{b} ơi, tui vô làm chung việc bên {khach} nè.|Đúng lúc luôn. Tui làm được {pt}% rồi.|Vậy tui lo phần còn lại với {b}.');
C('giao_h_cung', 'Việc {khach} tới đâu rồi, tui phụ.|{pt}%. {a} coi giùm phần khách mới nhắn nha.|Ok, để tui.');
C('giao_xay', 'Giờ tui qua làm {sp} nha.|Ngon. Đang tới phần gì vậy?|{up}.');
C('giao_xay', 'Tui bắt tay vô {sp} đây.|Làm từ từ thôi, cho chắc.|Ừ, từ từ khoai cũng nhừ.');
C('giao_xay_cung', 'Tui qua phụ {b} làm {sp} nè.|Hay quá. Được {pt}% rồi, {a} coi phần kế nha.|Ok, vô guồng.');
C('giao_xay_cung', '{sp} có thêm tui nữa nè.|Vậy chia đôi: {a} làm, tui coi lại.|Rồi đổi vai, cho công bằng.');
C('giao_loi', 'Để tui dọn lỗi cho {sp}.|Cảm ơn trời. Bữa giờ có người nhắn hoài.|Lỗi nào trước?|Cái nào người ta la nhiều nhất.');
C('giao_loi', 'Tui bắt lỗi {sp} nha.|Coi chừng, sửa một lòi hai đó.|Biết rồi, tui sửa hai lòi một.');
C('giao_loi_cung', 'Tui vô sửa lỗi chung với {b}.|{a} lấy nửa dưới danh sách nha.|Ủa sao nửa dưới dài hơn vậy?|Do màn hình đó.');
C('giao_qb', 'Tui đi giới thiệu {sp} cho người ta đây.|Nói sao cho họ thử?|Nói thiệt thôi. Thiệt nghe hay hơn.');
C('giao_qb', 'Giờ tui lo quảng bá {sp}.|Đăng gì đầu tiên?|Hình cả phòng mình ngồi làm. Không diễn.');
C('giao_qb_cung', 'Tui phụ {b} quảng bá {sp} nha.|{a} trả lời bình luận, tui viết bài.|Có người hỏi "có suộc không" kìa.|Gửi link cho họ liền.');
C('giao_cs', 'Để tui trả lời khách của {sp}.|Có người đang chờ đó.|Vậy tui nhắn xin lỗi người đó trước.');
C('giao_cs_cung', 'Tui vô chăm khách chung với {b} nè.|Mừng quá. Tin nhắn dồn nãy giờ.|{b} trả lời từ trên xuống, tui từ dưới lên.');
C('giao_la', 'Việc này tui chưa quen lắm.|Kẹt chỗ nào thì kêu tui.|Ok, đừng khinh thường bông hoa chưa nở nha.');
C('giao_la', 'Cái này không phải nghề của tui đâu.|Thì làm riết thành nghề.|Vậy cho tui hỏi nhiều nha.|Hỏi thoải mái.');
C('giao_la', 'Sếp ơi, em chưa làm cái này bao giờ.|Cứ thử đi, sai thì mình sửa.|Dạ, sếp nói vậy em đỡ run.', { sep: 1 });

/* --- nhận hợp đồng mới, chưa ai làm --- */
C('nhan', 'Mình vừa nhận việc bên {khach} hả?|Ừ, hẹn giao {han}.|Vậy ai rảnh thì vô làm sớm cho khỏi dí.');
C('nhan', 'Bên {khach} chốt rồi kìa.|Nghe hợp lý. Khách này dễ không?|Họ nhắn có thả tim, chắc dễ.');
/* --- giao xong --- */
C('xong', 'Giao xong cho {khach} rồi!|Họ nói sao?|Nói cảm ơn, với một cái sticker con mèo.');
C('xong', 'Xong việc bên {khach}. Thở được rồi.|{a} làm lẹ dữ.|Lẹ gì, tui vừa làm vừa manifest.');
C('xong_khen', 'Bên {khach} khen đẹp kìa mọi người!|Đâu đọc nghe coi.|"Hơn cả mong đợi." Nguyên văn luôn.|Bá khí!');
C('xong_khen', 'Khách {khach} trả thêm tiền vì ưng quá.|Phần {a} làm peak thiệt mà.|Phần {b} cũng vậy, đừng chối.');
C('xong_tre', 'Giao cho {khach} rồi, trễ chút.|Họ có giận không?|Không, họ nói miễn đẹp là được.|Lần sau mình bắt đầu sớm hơn nha.');
C('traviec', 'Mình trả lại việc bên {khach} hả?|Ừ, ôm hết thì đuối.|Cũng đúng, move on.');

/* --- sản phẩm --- */
C('ytuong', 'Vậy là mình làm {sp} thiệt hả?|Thiệt. Nghe có dự án ma không?|Không, cái này tui muốn xài thiệt nè.');
C('ytuong', '{sp}. Tên nghe hay đó.|Ai nghĩ ra vậy?|Không nhớ, chắc lúc ăn mì.');
C('ramat', '{sp} lên rồi! Có người vào dùng thiệt kìa!|Bao nhiêu người?|{u}. Mà không ai trong đó là tụi mình.|Vậy là lên tuyển rồi!');
C('ramat', 'Bấm nút ra mắt {sp} mà tay tui run.|Tui cũng nín thở nè.|2>Hai người thở đi, có {u} người dùng rồi.');
C('nangcap', '{sp} bản mới lên rồi, có {up}.|Cái đó người ta xin hoài luôn á.|Giờ thì hết xin rồi, chuyển qua khen.');
C('nangcap', 'Xong phần {up} rồi nha.|Chạy thử chưa?|Rồi, ngay lần đầu luôn.|Coi chừng, vậy là chưa bấm lưu.');
C('moc', '{sp} qua {n} người dùng rồi!|Khoan, đếm lại coi.|Đếm hai lần rồi, thiệt đó.|Trời ơi, chan đê!');
C('moc', 'Nè, {n} người dùng rồi đó.|Hồi đầu mình mừng vì có mười người.|Giờ tui vẫn mừng y vậy.');
C('loinhieu', '{sp} nhiều lỗi quá, người ta nhắn hoài.|Có ai đang sửa chưa?|Chưa có ai hết. Để hỏi sếp chia người qua.', { khi: c => !on(`p${c.p.id}:loi`).length });
C('loinhieu', '{sp} sao khê quá, bấm là văng ra.|Lỗi mới hay lỗi cũ?|Cả hai, tụi nó quen nhau rồi. Phải có người vô sửa thôi.', { khi: c => !on(`p${c.p.id}:loi`).length });
C('loinhieu', '{sp} còn nhiều lỗi quá ha.|Đang có người sửa rồi, bớt dần.|Vậy đỡ. Cần thêm tay thì kêu tui.', { khi: c => on(`p${c.p.id}:loi`).length });
C('hetloi', '{sp} hết văng rồi kìa.|Ai sửa mà mát tay vậy?|Lỗi cũ tự ái bỏ đi đó.');
C('khachcho', 'Khách của {sp} chờ trả lời lâu quá.|Bao nhiêu người đang chờ?|Nhiều hơn số người trong phòng này. Cần thêm người chăm khách rồi.');

/* --- hỏi thăm việc: người hỏi đi tới tận bàn --- */
C('hoi_h', 'Việc bên {khach} tới đâu rồi {b}?|{pt}%. Hẹn giao {han}.|Có kẹt gì không?|Không, đang êm.', { khi: c => c.pt > 15 && c.pt < 90 && c.j.due >= G.day });
C('hoi_h', 'Bên {khach} gần xong chưa?|{pt}% rồi, còn chút xíu.|Chút xíu của {b} là bao lâu?|Bằng một ly cà phê.', { khi: c => c.pt >= 70 });
C('hoi_h', '{b} mới bắt đầu việc {khach} hả?|Ừ, mới được {pt}%.|Vậy tui không làm phiền nữa.', { khi: c => c.pt > 2 && c.pt < 25 });
C('hoi_xay', '{sp} tới đâu rồi?|{pt}%. Đang làm {up}.|Cho coi thử miếng.|Coi thôi, đừng bấm nút đỏ.', { khi: c => c.pt < 90 });
C('hoi_xay', '{b} làm {sp} tới đâu rồi?|{pt}% rồi, gần được bấm nút ra bản mới.|Nhớ kêu tui coi chung nha.', { khi: c => c.pt >= 60 });
C('hoi_loi', 'Còn nhiều lỗi không {b}?|Còn kha khá. Con này trốn kỹ lắm.|Nghỉ mắt chút rồi tìm, nó hay hiện lúc mình không nhìn.', { khi: c => c.p.bug > 18 });
C('hoi_loi', 'Lỗi của {sp} sao rồi?|Gần sạch rồi, còn mấy con nhỏ xíu.|Mát tay ghê.', { khi: c => c.p.bug <= 18 });
C('hoi_qb', '{hqua} {sp} thêm được ai không?|Thêm {d} người lận.|Cách của {b} khá niche mà xài được ha.', { khi: c => c.p.d > 2 });
C('hoi_qb', '{b} quảng bá {sp} sao rồi?|{hqua} hơi chậm, chắc phải đổi cách.|Thử kể chuyện thiệt của mình coi, người ta thích lắm.', { khi: c => !(c.p.d > 2) });
C('hoi_cs', 'Khách hỏi gì mà {b} cười vậy?|Họ hỏi app này có người thật trả lời không.|Rồi {b} nói sao?|Tui gửi hình ổ bánh mì đang ăn dở.');
C('hoi_cs', 'Bữa nay khách {sp} hỏi nhiều không?|Nhiều, mà ai cũng hiền.|Có gì khó cứ chuyển qua tui.');

/* --- đang làm chung một việc --- */
C('chung_xay', '{b}, nút này màu cam hay màu xanh?|Màu cam. Người ta bấm nhiều hơn.|Có suộc không?|Suộc: tui.');
C('chung_xay', '{b} coi giùm tui đoạn này được không?|Được. Chỗ này gọn hơn được nè.|Ủa đúng ha. Peak!');
C('chung_xay', 'Tui thấy bước này hơi rối, bớt một nút nha?|Bớt đi. Mẹ tui mà bấm được là đạt.|Lấy mẹ {b} làm chuẩn luôn.');
C('chung_xay', 'Lưu bài chưa {b}?|Rồi. {a} hỏi lần thứ ba rồi đó.|Tại hồi trước tui mất một lần, nhớ tới giờ.');
C('chung_h', 'Khách {khach} vừa nhắn sửa thêm.|Sửa gì?|Họ kêu "cho nó có hồn hơn".|Vậy để tui thêm bóng đổ.');
C('chung_h', 'Phần của tui xong rồi, {b} ghép vô được chưa?|Được, gửi qua đi.|Khê rồi, tui gửi nhầm nhóm gia đình.|Mẹ {a} khen đẹp chưa?');
C('chung_loi', '{b} ơi, máy tui không thấy lỗi này.|Máy tui thấy nè, qua coi.|Pha này phải check VAR.');
C('chung_loi', 'Tui tìm ra rồi! Thiếu đúng một dấu chấm.|Một dấu chấm mà mất nguyên một buổi.|Nó niche vậy đó.');
C('chung_qb', '{b} đọc thử câu này coi có thấy muốn bấm không?|Nghe hơi giống quảng cáo.|Vậy tui viết như nhắn cho bạn nha.|Đó, vầy mới đúng.');
C('chung_cs', 'Khách này cảm ơn mình ba lần luôn.|{a} giúp họ gì vậy?|Chỉ họ chỗ bật tiếng.');

/* --- rảnh --- */
C('ranh', 'Tui xong việc rồi, {b} cần phụ gì không?|Tui đang làm {viecb}, vô chung không?|Được, chờ sếp gật là tui qua liền.', { khi: c => c.b.s.job });
C('ranh', 'Tui đang rảnh nè {b}.|Lốp dự phòng hả?|Ừ, chờ đá chính.', { khi: c => c.b.s.job });
C('ranh', 'Sếp ơi, em đang rảnh, có việc gì cho em không?|Để coi, có liền.|Dạ, em khởi động sẵn rồi.', { sep: 1 });
C('ranhhet', 'Ủa, giờ không ai có việc gì hết hả?|Hình như vậy. Yên ghê.|Bảng việc có mấy chỗ đang chờ kìa.|Vậy chờ chia việc rồi mình vô.');

/* --- mệt, buồn --- */
C('met', 'Pin tui còn 5%.|Nghỉ mắt chút đi, việc còn đó chứ có chạy đâu.|Ừ ha, tui mới là người chạy.');
C('met', '1>{a} ơi, mặt {a} xanh lè kìa.|0>Tui hơi đuối. Hồn về nhà trước rồi.|1>Đi uống miếng nước đi.|0>Ừ, để tui đi.', { roi: [0, 'nuoc'], khi: () => coCho('nuoc') });
C('met', '1>{a} mệt hả?|0>Hơi hơi.|1>Ra sofa nằm chút đi, có gì tui coi giùm.|0>Cảm ơn {b} nha.', { roi: [0, 'sofa'], khi: () => coCho('sofa') });
C('met', '1>Em mệt thì nói nha, mai nghỉ một bữa cũng được.|0>Dạ, em ráng nốt bữa nay.|1>Đừng ráng quá. Người quan trọng hơn việc.', { sep: 1 });
C('buon', '1>{a} bữa nay ít nói vậy?|0>Tui thấy hơi xìu thôi.|1>Bông nào cũng có ngày xìu mà. Lát đi ăn chè không?|0>Đi. Nghe chè là thấy đỡ rồi.');
C('buon', 'Nếu cả đời không rực rỡ thì sao ta?|Thì làm cái đèn ngủ. Dịu mà ai cũng cần.|Nghe đỡ buồn ghê.');
C('buon', '1>Em ổn không?|0>Dạ em ổn, ổn kiểu ủ tê.|1>Vậy là chưa ổn. Kể nghe coi.|0>Dạ, chắc em cần nghỉ một chút.', { sep: 1 });

/* --- lên tay nghề, thưởng, lương, trà sữa --- */
C('up', 'Tự nhiên tui thấy làm {ky} lẹ hơn trước.|Thấy rõ luôn, peak phong độ.|Bông hoa nở rồi đó.');
C('up', '1>{a} dạo này {ky} lên tay dữ nha.|0>Thiệt hả? Để tui chụp màn hình câu này.|1>Tui nói miệng mà.');
C('thuong', 'Tui vừa được thưởng nè!|Xứng đáng. Bao chè đi.|Bao, mà chè ít đường nha.');
C('thuong', 'Dạ em cảm ơn sếp, em vừa thấy tiền thưởng.|Em làm tốt mà.|Dạ, để em khoe mẹ cái đã.', { sep: 1 });
C('luong', 'Lương tui vừa được tăng.|Chúc mừng nha! Giờ {a} là đại gia hẻm mình.|Đại gia mà vẫn gửi xe hai ngàn.');
C('ship_nham', 'Trà sữa tới rồi! Ly nào ít đường?|Của tui. Healthy mà.|{b} kêu thêm ba phần trân châu mà healthy gì.|Trân châu là tinh thần.');
C('tra', 'Ai mua trà sữa vậy?|Sếp bao đó.|Vậy tui tha thứ cho {thu}.');
C('tra', 'Cảm ơn sếp nha, trà sữa đúng lúc ghê.|Uống đi rồi làm tiếp, từ từ thôi.|Dạ, từ từ là nghề của em.', { sep: 1, gio: [[8, 16.5]] });

/* --- người mới, người đi --- */
C('moi', 'Chào mọi người, mình là {a}, bữa nay ngày đầu.|Chào {a}, ngồi đó nha. Nước ở góc kia.|Dạ. Có gì chưa biết mình hỏi nha.|2>Hỏi thoải mái, ở đây ai cũng từng hỏi câu ngớ ngẩn.');
C('moi', 'Dạ em là {a}, mới vô hôm nay.|Chào em, cứ làm quen từ từ.|Dạ, em hơi hồi hộp.|Bình thường, ngày đầu ai cũng vậy.', { sep: 1 });
C('moi', 'Chào cả nhà, mình là {a}.|Chào {a}! Ăn được cay không?|Được.|Vậy là qua vòng phỏng vấn thiệt rồi đó.');
C('di', '{n} nghỉ rồi, tự nhiên cái bàn trống quá.|Ừ. Bữa nào rủ {n} về ăn trưa.|Nhớ rủ nha, đừng nói suông.');

/* --- giờ ăn, giờ nghỉ --- */
C('trua_di', 'Tới giờ cơm rồi, đi ăn không {b}?|Đi. Ăn gì?|Gì cũng được.|Bún đậu nha?|Trừ bún đậu.');
C('trua_di', 'Đi ăn cơm tấm không {b}?|Đi, thêm trứng nữa là peak.|Chốt đơn.');
C('trua_di', 'Bụng tui kêu nãy giờ, đi ăn đi {b}.|Tui tưởng tiếng máy lạnh.|Đi lẹ, bún bò đầu hẻm hết sớm lắm.');
C('trua_di', 'Trưa nay ăn chay không {b}?|Healthy từ bữa nay hả?|Từ bữa nay tới chiều.');
C('trua_o', '{b} ăn chưa?|Chưa, hâm cơm cái đã. Ăn chung không?|Chung chứ, tui có canh.');
C('trua_mua', '{b} ơi tui xuống ăn trưa, mua gì không?|Tui đem cơm rồi, mua giùm ly trà đá.|Ok, một trà đá.');
C('trua_mua', 'Tui đi ăn nha. {b} không đi hả?|Tui ăn ở đây rồi ngủ chút.|Ngủ trưa là một kỹ năng, tôn trọng.');
C('trua_o', 'Mưa vầy khỏi ra ngoài ăn rồi.|Nấu mì đi, còn hai trứng.|Mì trứng ngày mưa, nói vậy thì cứ ok đi.');
C('trua_o', 'Trưa nay {b} đem gì ăn vậy?|Cơm với thịt kho. Chia cho {a} miếng không?|Đổi miếng chả.|Chốt đơn.');
C('ru_cafe', 'Tui đi pha cà phê, {b} uống không?|Cho một ly, ít đường.|Ok, chờ chút.', { roi: [0, 'cafe'] });
C('ru_cafe', '1>{a} ngáp cái thứ năm rồi đó.|0>Đếm luôn hả? Vậy tui đi pha cà phê.|1>Pha giùm tui nữa.', { roi: [0, 'cafe'] });
C('ru_lanh', 'Trong tủ lạnh còn gì không {b}?|Còn chai nước cam, của chung đó.|Vậy tui lấy nha.', { roi: [0, 'lanh'] });
C('ru_nuoc', '{b} uống nước chưa? Nãy giờ thấy ngồi hoài.|Chưa, quên mất.|Tui đi lấy nước, nhắc {b} luôn đó.', { roi: [0, 'nuoc'] });
C('ru_vuon', 'Ngồi lâu mỏi lưng quá.|Đứng dậy vươn vai đi, nhìn ra cửa sổ chút.|Ừ, để tui.', { roi: [0, 'vuon'] });
C('ru_bong', 'Làm ván bóng bàn không {b}?|Đánh thì đánh. Thua rửa ly nha.|Chan đê!');
C('bongxong', 'Tui thắng rồi nha.|Trái cuối chạm bàn mà, check VAR đi.|VAR nói {b} rửa ly.');
C('bongxong', 'Ván này sát nút ghê.|Tại gió máy lạnh thổi về phía tui.|Nghe hợp lý. Ly ở bồn rửa đó.');
C('giay_trung', 'Vô rồi! Ba điểm!|Ăn may thôi.|Vậy {b} ném thử coi.');
C('giay_truot', '1>{a} ném trượt rồi kìa.|0>Tại cái thùng rác né.|1>Lượm lên đi, thùng rác cũng có tự trọng.');

/* --- thời tiết, chỗ làm, con mèo --- */
C('mua', 'Mưa rồi kìa {b}.|Nghe tiếng mưa dễ chịu ghê.|Ừ, mưa vầy mà có khoai nướng.');
C('mua', 'Có ai đem áo mưa không?|Có, mà chỉ một cái.|Vậy ở lại chờ tạnh, nghe nhạc tiếp.', { gio: [[15, 18]] });
C('nong', 'Nóng muốn chảy thành nước mắm.|Mở hết cửa sổ rồi mà gió đi đâu không biết.|Xin sếp mua cái máy lạnh cũ đi, ngoài tiệm có bán.');
C('nong', 'Sếp ơi, trưa nào em cũng thành khô mực.|Để coi trong két còn bao nhiêu, mua cái máy lạnh.|Dạ, sếp nói câu này là mát liền.', { sep: 1 });
C('meo', 'Bug lại qua nằm cạnh ghế tui nè.|Nó thích {a} đó.|Nó thích cái ghế ấm thì có.');
C('meo', 'Bug, xuống khỏi bàn phím đi con.|Nó gõ gì rồi?|Bốn chục chữ m.|Cho nó vô nhóm viết code luôn.');
C('do_quat', 'Có máy lạnh rồi, sống lại rồi!|Đừng để 16 độ nha, lạnh.|Vậy 26, công bằng cho mọi người.');
C('do_bang', 'Có bảng rồi, ghi việc lên cho dễ thấy nha.|Ghi mục tiêu tuần này đi.|Mục tiêu một: uống đủ nước.');
C('do_cay', 'Cây mới hả? Xanh ghê.|Ai tưới đây?|Tui tưới. {b} khen nó mỗi ngày là được.');
C('do_tt', 'Có Thần Tài rồi, nhớ thay nước nha.|Cúng gì đây?|Cà phê sữa đá. Hỏi rồi, ổng chịu.');
C('do_cafe', 'Có máy pha cà phê rồi! Để tui thử ly đầu.|Pha cho tui một ly nữa.|Hai ly, có liền.', { roi: [0, 'cafe'] });
C('do_sach', 'Kệ sách mới nè, {b} đọc gì trước?|Cuốn mỏng nhất.|Tôn trọng. Đi từ nhỏ tới lớn.', { roi: [0, 'doc'] });
C('do_lanh', 'Tủ lạnh tới rồi! Mai tui đem xoài lên.|Nhớ dán tên nha.|Dán rồi cũng mất, mình ăn chung đi.');
C('do_sofa', 'Sofa êm quá, ai ngồi thử chưa?|{a} thử trước đi rồi kể.|Lát không thấy tui dậy thì đừng kêu.', { roi: [0, 'sofa'] });
C('do_chu', 'Máy chủ của mình về rồi, đèn chớp đẹp ghê.|Đừng rút dây nào hết nha.|Tui đứng xa một mét rồi nè.');
C('do_ca', 'Có bể cá luôn, con vàng kia tên gì?|Tên Deadline.|Sao vậy?|Tại nó cứ bơi vòng vòng.');
C('do_bb', 'Có bàn bóng bàn rồi!|Đợi xong việc hãy đánh nha.|Biết rồi. Xong việc này là tui hẹn {b} một ván.');
C('nha', 'Chỗ mới rộng ghê, nói có tiếng vọng luôn.|Nhớ hồi ở gác trọ, quay ghế là đụng nhau.|Nhớ, mà tui thích vẫn ngồi gần {b}.');
C('nha', 'Cửa sổ chỗ này đẹp quá {b} ơi.|Chọn bàn đi, ai tới trước ngồi trước.|Tui ngồi đây. Nhìn ra được trời.');
C('het', 'Nghe nói két đang âm hả?|Ừ, mà mình còn việc làm thuê, làm là có lại.|Vậy mấy bữa tới tui đem cơm nhà.');
C('von', 'Chị Hà rót vốn rồi hả?|Rồi. Mà mình có hứa số người dùng đó.|Vậy làm cho đàng hoàng thôi, có gì đâu sợ.');
C('veo', 'Bên Vèo làm app giống mình tới 90%.|Còn 10% kia là gì?|Là người trong phòng này.|Nghe bá khí ghê.');

/* --- cuối ngày --- */
C('ve', 'Gần tới giờ về rồi, {b} xong chưa?|Còn chút xíu, tắt máy là đi.|Đi chung ra đầu hẻm nha.');
C('ve', 'Chiều nay trời đẹp ghê.|Vậy về đường bờ sông đi, xa hơn chút.|Xa mà vui. Đi.');
C('ve', 'Còn chút xíu nữa là về. {b} tính ăn gì tối nay?|Mẹ nấu canh chua, tui về lẹ.|Nghe là thấy nhà rồi.');
C('ve', 'Bữa nay {b} thấy sao?|Mệt vừa đủ, vui vừa đủ.|Vậy là một ngày đẹp.');
C('ve', 'Gần sáu giờ rồi, dọn dẹp về thôi {b}.|Dạ, em lưu bài rồi tắt máy.|Ừ, phần còn lại để mai.', { toi: 1 });
C('ve_mua', 'Mưa chưa tạnh, ngồi thêm chút rồi về ha {b}.|Ừ, có ai đuổi đâu.|Vậy tui bật thêm một bài.');
C('ve_mua', 'Còn mưa kìa, {b} có áo mưa không?|Có, đi chung đi, tui chở ra trạm xe.|Cứu tinh luôn.');
C('ve_tuan', 'Thứ Sáu rồi, cuối tuần {b} làm gì?|Ngủ. Rồi thức dậy ngủ tiếp.|Kế hoạch peak. Tui về quê hái xoài.');
C('ve_tuan', 'Hết tuần rồi mọi người ơi.|Tuần này mình làm được kha khá đó.|Ừ, giờ thì nghỉ cho đàng hoàng.');
C('ve_ot', 'Tui về trước nha, {b} còn ở lại hả?|Ừ, làm nốt chút nữa.|Đừng khuya quá, nhớ ăn tối đó.');
C('ot', 'Thành phố lên đèn rồi kìa {b}.|Mỗi ô cửa sáng là một người chưa ngủ.|Xong khúc này rồi mình cũng về nha.');
C('ot', 'Đói không {b}? Còn hai gói mì.|Đói. Chua cay hay bò?|Chua cay cho tỉnh, còn khúc cuối thôi.');

/* --- nói tiếp về chuyện vừa xảy ra (theo lựa chọn trong hộp thoại) --- */
C('ev_ngap0', 'Mì trứng ngày mưa ngon dữ thần.|Tại nấu chung một nồi đó.|Mai mưa nữa tui cũng chịu.');
C('ev_ngap1', 'Có xe đưa về, khỏi lội nước.|Sếp tính chu đáo ghê.|Về tới nhớ nhắn nhóm nha.');
C('ev_meo0', 'Đặt tên nó là Bug thiệt hả?|Thiệt. Con bug duy nhất không cần sửa.|Vậy tui xin chăm con bug này.');
C('ev_meo1', 'Con mèo về nhà rồi, tự nhiên thiếu thiếu.|Mai nó qua nữa đó, nhà nó sát bên.|Vậy tui để sẵn miếng cá.');
C('ev_bao0', 'Bài báo lên rồi, có nhắc cái nồi mì.|Nồi mì nổi tiếng hơn tụi mình.|Phải giữ nó lại làm kỷ niệm.');
C('ev_bao1', 'Lên báo nói mình sắp thành kỳ lân luôn hả?|Thì... nói vậy thì cứ ok đi.|Giờ phải làm cho giống lời nói rồi.');
C('ev_sn0', 'Cảm ơn mọi người, bánh ngon quá trời.|Ước gì vậy {a}?|Nói ra mất linh.');
C('ev_sn1', '1>Sinh nhật vui nha {a}.|0>Cảm ơn {b}, có người nhớ là vui rồi.|1>Chiều tui bao ly chè.');
C('ev_nha0', 'Xoài quê ngọt dữ.|Còn hũ mắm thì... thơm kiểu mạnh mẽ.|Chấm xoài với mắm là peak đó, thử đi.');
C('ev_nha1', 'Ủa thùng xoài đâu rồi?|Bán cho hàng xóm rồi.|Suỵt, đừng để mẹ biết.');
C('ev_dt0', 'Có sinh viên hỏi tụi mình tuyển người không.|Nói sao?|Nói có, miễn biết rửa ly.');
C('ev_che0', 'Chè cô Sáu nấu là không ai qua được.|Ăn chậm thôi, còn cả nồi.|Tui ăn để ủng hộ cô mà.');
C('ev_che1', 'Hồi trẻ cô Sáu bán vải mà lời dữ ha.|Cô mà mở công ty chắc mình đi làm cho cô.|Giờ cũng đang ở nhà cô rồi còn gì.', { khi: () => G.stage === 0 });
C('ev_che1', 'Cô Sáu kể chuyện bán vải hay ghê.|Nghe mà quên luôn cái deadline.|Lâu lâu quên chút cũng tốt.');
C('ev_vong0', 'Lâu rồi mới đứng coi cầu vồng.|Mười phút mà thấy nhẹ cả người.|Bữa nào có nữa nhớ kêu tui.');
C('ev_vong1', 'Tấm hình cả nhóm mờ mà đẹp ghê.|Tại ai cũng đang cười.|Gửi tui một tấm nha.');
C('ev_thu0', 'Đọc cái thư đó xong tui nghẹn luôn.|Bụi bay vô mắt đó.|Ừ, bụi. Bụi nhiều ghê.');
C('ev_thu1', 'Tui vừa đọc lại lá thư trên tường.|Tui đọc mỗi sáng luôn.|Vậy là mình làm đúng việc rồi.');
C('ev_loc0', 'Cả phường biết lịch cúp nước nhờ mình đó.|Bà bán bún khen nữa.|Nổi tiếng cấp phường, bá khí.');

/* --- đùa giỡn đồng nghiệp: ghẹo đúng điều đang thấy ở người kia (tính nết, ly cà phê, cái nón, thứ mấy...) --- */
const tinh = (w, ...l) => c => l.includes(c[w].s.tr);
C('dua', '{b} bữa nay tới đúng giờ luôn hả?|Ừ, sao?|Dữ liệu không khớp với server gốc.', { khi: tinh('b', 'tre'), gio: [[9.5, 12]] });
C('dua', 'Đồng hồ {b} mua ở đâu vậy?|Chi?|Tui cũng muốn một cái chạy chậm chín mươi phút.|Hàng khá niche, hết rồi.', { khi: tinh('b', 'tre') });
C('dua', '{b} làm từ sáng chưa đứng dậy luôn á.|Đang vô guồng.|Cái ghế xin nghỉ phép rồi kìa.', { khi: tinh('b', 'cham'), gio: [[14, 17]] });
C('dua', '{b} chăm vậy ai chơi lại.|Tui đang trong quá trình tích lũy tài sản.|Tới đâu rồi?|Tới ổ bánh mì.', { khi: tinh('b', 'cham') });
C('dua', 'Mắt {b} mở hay nhắm vậy?|Mở. Mà mở theo giờ ban đêm.|Cú mà đi làm ban ngày, tôn trọng.', { khi: tinh('b', 'cudem'), gio: [[8.5, 11.5]] });
C('dua', '{b} kiểm lại lần thứ mấy rồi?|Lần bốn.|Ba lần trước nó có đổi không?|Không, mà lỡ đâu.', { khi: tinh('b', 'can') });
C('dua', '{b} cẩn thận dữ, chắc nhắn tin cũng đọc lại ba lần.|Bốn lần. Lần cuối là để xóa.', { khi: tinh('b', 'can') });
C('dua', 'Ủa cái này {b} mới học hôm qua mà?|Hôm qua là hồi xưa rồi.|Trùng sinh chắc luôn.', { khi: tinh('b', 'hoc') });
C('dua', '{b} gõ phím nhẹ thôi, bàn tui rung luôn nè.|Tui đang bình tĩnh mà.|Bình tĩnh kiểu bá khí ngút trời hả?', { khi: tinh('b', 'nong') });
C('dua', '{b} cười gì mình ên vậy?|Tui nghĩ ra câu này hay lắm.|Nói đi.|Quên rồi.|Nói vậy thì cứ ok đi.', { khi: tinh('b', 'vui') });
C('dua', 'Có {b} ngồi đây khỏi cần bật nhạc.|Cảnh báo, clip này có hát nha.|Thôi, bật nhạc lại đi.', { khi: tinh('b', 'vui') });
C('dua', 'Ly thứ mấy rồi {b}?|Ly đầu.|Dữ liệu không khớp với server gốc nha.|Ly đầu của lần này.', { khi: c => c.b.mug > 0 && G.items.cafe });
C('dua', 'Trong người {b} bao nhiêu phần trăm là cà phê?|Bảy chục.|Còn ba chục?|Đá.', { khi: tinh('b', 'cafe') });
C('dua', 'Cái nón {b} đội trong phòng luôn hả?|Nón này giữ ý tưởng khỏi bay.|Cổ điển, tôn trọng.', { khi: c => c.b.s.look.hp });
C('dua', 'Kính {b} dày vậy có thấy tương lai không?|Thấy.|Sao?|Thấy {a} đang trốn việc.', { khi: c => c.b.s.look.gl && c.a.s.job });
C('dua', 'Cho tui mượn kính {b} chút.|Chi vậy?|Coi thử tiền lương nhìn có to hơn không.', { khi: c => c.b.s.look.gl && !c.a.s.boss && !c.b.s.boss });
C('dua', 'Hey Siri, tua về Chủ nhật.|Siri nói bữa nay mới thứ Hai.|Siri này không có tâm.', { khi: () => T.dow() === 0, gio: [[8.5, 11.8]] });
C('dua', 'Thứ Hai mà sao {b} tươi vậy?|Diễn đó.|Tuyệt đối điện ảnh.', { khi: c => T.dow() === 0 && c.b.s.mood > 55 });
C('dua', 'Mới thứ Ba hả trời.|Động lực thoái hóa rồi hả?|Chưa, nó mới đi vệ sinh thôi.', { khi: () => T.dow() === 1 });
C('dua', 'Thứ Năm là gì {b} biết không?|Là gì?|Là thứ Sáu bản dùng thử.', { khi: () => T.dow() === 3 });
C('dua', 'Nhạc kết tuần này của {b} là bài gì?|"{bai}", nó đang phát kìa.|Hợp ghê, để tui làm video tổng kết tuần.', { khi: () => T.dow() === 4 && soundOn });
C('dua', '{b} với {c} bữa nay mặc áo giống nhau kìa.|Sản xuất theo lô đó.|2>Tui là bản giới hạn nha.', { khi: c => c.c && c.b.s.look.top === c.c.s.look.top });
C('dua', 'Áo {b} giống áo tui nè.|Ai mặc trước?|Tui.|Vậy {a} là bản gốc, tui là bản nâng cấp.', { khi: c => c.a.s.look.top === c.b.s.look.top });
C('dua', '{b} nhìn qua đây chi vậy?|Tui đang thu thập dữ liệu xã hội.|Nói hóng chuyện cho lẹ.', { khi: c => !!c.b.s.job });
C('dua', '{b} ơi, bữa nay tui phát hiện mình không rực rỡ.|Không rực rỡ thì mình pastel.|Pastel ngồi sửa việc cho khách, cũng dịu.', { khi: c => kieu(c.a.s.job) === 'h' });
C('dua', '{b} làm tập trung quá, tui gọi ba tiếng rồi.|Hả?|Ba tiếng rưỡi.', { khi: c => !!c.b.s.job && c.b.s.en > 50 });
C('dua', 'Nhiệm vụ hệ thống: chọc cho {b} cười.|Tui đang làm việc nghiêm túc.|Khóe miệng nhúc nhích kìa. Hoàn thành.', { khi: c => !!c.b.s.job && c.b.s.mood < 62 });
C('dua', '{b} dạo này siêng dữ, có phải dự án ma không?|Dự án thiệt, đang tập uống đủ nước.|Ly nước sáng giờ còn nguyên kìa.', { khi: c => !!c.b.s.job, gio: [[14, 17]] });
C('dua', 'Sếp ơi, em mới tính, sếp làm nhiều hơn em hai tiếng.|Vậy hả?|Dạ, em tính trong lúc nghỉ.', { sep: 1 });
C('dua', 'Sếp cười nãy giờ, chắc sắp có tin vui.|Đâu, tại coi hình con mèo.|Dạ vậy cũng là tin vui.', { sep: 1 });
C('dua', '{b} ngồi thẳng lưng dữ, sợ tui hả?|Dạ không, tại em mỏi.|Vậy đứng dậy vươn vai đi, tui có nhìn đâu.', { toi: 1 });
/* thêm câu trend vào các chuyện có sẵn */
C('giao_h', 'Bên {khach} hẹn {han} hả?|Đúng rồi, đang run chưa?|Chưa, tui đang manifest cho nó tự xong.');
C('giao_loi', 'Tui đi dọn lỗi {sp} đây.|Trùng sinh tui cũng xin làm nghề khác.|Trùng sinh xong vẫn gặp đúng lỗi này thôi.');
C('giao_xay', 'Nhiệm vụ hệ thống: làm {sp}.|Có được bỏ qua không?|Không, hệ thống ngồi bàn kia kìa.', { khi: c => !c.a.s.boss && !c.b.s.boss });
C('xong', 'Giao cho {khach} xong rồi, tuyệt đối điện ảnh.|Chạy phụ đề cuối phim đi.|Diễn viên chính: ly trà đá.');
C('xong_khen', '{khach} khen tụi mình hết lời luôn.|Dữ liệu có khớp server gốc không đó?|Khớp, họ trả thêm tiền kìa.');
C('nangcap', '{sp} có {up} rồi nha, bá khí chưa.|Bá khí thiệt, không phải gượng.|Để tui chụp hình khoe.');
C('ramat', '{sp} ra mắt rồi! Không phải dự án ma nữa!|Ma nào mà có {u} người dùng.|Ma đông quá ha.');
C('ranh', '{b} ơi, tui đang thu thập dữ liệu xã hội.|Là đang rảnh đó hả?|Nói vậy thì cứ ok đi.', { khi: c => !!c.b.s.job });
C('trua_di', 'Đi ăn không {b}? Bữa nay tui đang tích lũy tài sản.|Là hết tiền đó hả?|Còn đủ một tô bún, hai đôi đũa.');
C('trua_o', '{b} ăn cơm hộp mà bày đẹp vậy?|Tuyệt đối điện ảnh chưa?|Đẹp, mà cho xin miếng trứng.');
C('ve', 'Gần về rồi, động lực của tui thoái hóa dần.|Sáng giờ nó có hả?|Có, lúc tám giờ rưỡi.');
C('sang', 'Hey Siri, tua lại lúc còn nằm trong mền.|Trễ rồi, vô đây rồi.|Thôi thì peak ở đây vậy.');
C('mua', 'Mưa vầy, cả phòng nhìn như phim ha {b}.|Phim gì?|Phim hai người quên đem áo mưa.');
C('ship_nham', 'Trà sữa! Nhiệm vụ hệ thống dễ nhất hôm nay.|Uống từ từ, coi chừng sặc trân châu.|Sặc vì trân châu cũng đáng.');
C('chung_xay', '{b} thấy màu này sao?|Khá niche.|Là đẹp hay xấu?|Là để tui nghĩ thêm.');
C('chung_h', 'Bên {khach} kêu logo phải bá khí hơn.|Phóng to lên.|Phóng rồi.|Vậy thu nhỏ mọi thứ khác lại.', { khi: c => /Logo|nhận diện|Thiết kế|Trang/.test(c.j.ten) });

/* ================= THOẠI THEO NGÀY =================
   [x/y/z] = chọn một trong mấy cách nói. {an} {an2} món trưa, {ansang} món sáng, {nuoc} đồ uống, {bai} bài đang phát, {hqua} = hôm qua hoặc thứ Sáu. */
const MON = ['cơm tấm', 'bún bò', 'hủ tiếu', 'bún chả', 'mì Quảng', 'bánh canh', 'cơm gà', 'phở', 'bún riêu', 'bún thịt nướng', 'bún mắm', 'cơm chiên', 'bánh xèo', 'miến gà'], MONSANG = ['xôi mặn', 'bánh mì trứng', 'bánh bao', 'cháo lòng', 'bánh cuốn', 'xôi đậu', 'bánh mì chả', 'bắp luộc'], NUOC = ['trà đá', 'nước mía', 'cà phê sữa đá', 'trà tắc', 'rau má', 'nước sâm', 'sữa đậu nành', 'nước dừa'];

/* --- sáng --- */
C('sang', 'Chào {b}. Ăn {ansang} không, tui mua dư nè.|Ăn chứ. Bao nhiêu tui gửi.|Gửi một nụ cười là đủ.');
C('sang', '[Chào/Hello] {b}, sáng nay ăn gì rồi?|{ansang}. Còn {a}?|Mới có hít khí trời.|Vậy lát tui chia cho nửa phần.');
C('sang', 'Hẻm mình bữa nay có người bán {ansang} mới đó {b}.|Ngon không?|Tui chưa thử, thấy đông là tui đứng coi thôi.');
C('sang', 'Tới nơi rồi, mà quên mất tui định làm gì.|Bật máy lên trước đi.|Ừ, bật máy lên là nhớ. Chắc vậy.');
C('sang', '{b} ơi, sáng nay tui gặp đèn xanh suốt đường luôn.|Hên dữ, mua vé số chưa?|Hên vậy là xài hết rồi còn gì.');
C('sang', 'Sáng nay tui dậy trước báo thức.|Bá khí vậy?|Rồi tui nằm chờ nó reo cho nó vui.');
C('sang', 'Chào {b}, tóc mới hả?|Đâu, mới gội.|Vậy mà tưởng mới cắt. Nhìn sáng sủa hẳn.');
C('sang', '{b} thấy nắng sáng nay đẹp không?|Đẹp, tui đứng chờ đèn đỏ mà thấy vui.|Lần đầu nghe có người vui vì đèn đỏ.', { khi: () => !G.rain });
C('sang', 'Tui mang theo trái cây nè, ai ăn thì lấy nha.|Trái gì vậy?|[Ổi/Mận/Quýt/Chôm chôm], mẹ tui ép mang.|Cảm ơn mẹ {a} giùm tui.');
C('sang', 'Chào {b}. Bài gì đang mở mà êm vậy?|"{bai}".|Nghe xong muốn đi làm chậm lại nửa nhịp.', { khi: () => soundOn });
C('sang', 'Hồi nãy bà bán vé số chúc tui một ngày đẹp trời.|Rồi {a} nói sao?|Tui chúc lại, bà cười suốt đoạn hẻm.');
C('sang', '{b} ngồi đây lâu chưa?|Mới uống được nửa ly {nuoc}.|Đo thời gian bằng nước, khá niche.');
C('sang', 'Sáng nay tui đi bộ đó, {b} tin không?|Từ nhà?|Từ chỗ gửi xe.|Cũng là đi bộ, tôn trọng.');
C('sang', 'Tui quyết định rồi, bữa nay không than.|Được bao lâu rồi?|Từ cầu thang tới đây.|Kỷ lục mới đó.');
C('sang', 'Chào buổi sáng, có ai thấy cái bình nước của tui không?|Cái màu xanh hả? Trên bàn {a} đó.|Trời, nó tới sớm hơn tui.');
C('sang', '{b}, bữa nay mình làm gì trước ta?|Mở bảng việc coi cái nào gần hẹn nhất.|Rồi, để tui coi liền.');
C('sang', 'Ngủ ngon không {b}?|Ngon, mơ thấy đi biển.|Có tui trong đó không?|Có, {a} ngồi canh dép.');
C('sang', 'Tui mới học pha {nuoc}, lát pha cho {b} thử.|Có an toàn không?|Tui thử rồi, vẫn đi làm được nè.');
C('sang', 'Con chó đầu hẻm bữa nay chịu vẫy đuôi với tui rồi.|Mất bao lâu?|Mấy tuần, với ba cây xúc xích.|Đầu tư dài hạn đó.');
C('sang', '{b} coi tin nhắn nhóm tối qua chưa?|Chưa, có gì?|Có mỗi hình mâm cơm nhà tui.|Vậy là tin quan trọng rồi.');
C('sang', 'Chào sếp, sáng nay sếp uống gì để em lấy luôn.|{nuoc} đi, cảm ơn em.|Dạ, hai ly, một cho em.', { sep: 1 });
C('sang', 'Sếp tới sớm dữ, em tưởng em nhất.|Mai em tới sớm hơn là nhất.|Dạ thôi, nhì cũng vui.', { sep: 1 });
C('sang', 'Dạ chào sếp, bữa nay có gì gấp không ạ?|Không, làm từng việc thôi.|Câu này nghe chữa lành ghê.', { sep: 1 });
C('sang', 'Mọi người ăn sáng hết chưa? Có {ansang} trên bàn đó.|Dạ, sếp mua hả?|Ừ, đi ngang thấy thơm quá.', { toi: 1 });
C('sang', 'Chào {b}. Hôm nay thấy trong người sao?|Dạ khỏe, em ngủ sớm.|Tốt, cứ vậy là được.', { toi: 1 });
C('sang', '{b} ơi, để balo đó rồi thở cái đã.|Dạ, em chạy bộ lên cầu thang.|Có ai rượt đâu mà chạy.', { toi: 1 });
/* thứ Hai, thứ Sáu */
C('sang_t2', 'Cuối tuần {b} có đi đâu không?|Đi từ giường ra bếp.|Hành trình xa đó.');
C('sang_t2', 'Cuối tuần tui về quê, đem lên [xoài/bưởi/mấy trái dừa/khoai lang] nè.|Trời ơi, thơm quá.|Trưa bày ra ăn chung nha.');
C('sang_t2', 'Tui coi hết một bộ phim hai ngày nghỉ.|Hay không?|Không, mà lỡ rồi phải coi cho hết.');
C('sang_t2', 'Thứ Hai rồi, {b} sẵn sàng chưa?|Người thì tới, hồn đang gửi xe.|Vậy chờ hồn lên rồi mình bắt đầu.');
C('sang_t2', 'Hai ngày nghỉ tui dọn phòng được đúng một góc.|Góc nào?|Góc chụp hình.|Khôn.');
C('sang_t2', 'Cuối tuần {b} làm gì mà đen vậy?|Đi câu cá với ba.|Được mấy con?|Được hai cha con ngồi với nhau cả buổi.');
C('sang_t2', 'Nghỉ hai ngày mà tui nhớ cái ghế này ghê.|Nó cũng nhớ {a}, lún y hình {a} luôn.');
C('sang_t2', 'Cuối tuần vui không {b}?|Dạ vui, em nấu được nồi [canh chua/thịt kho/cà ri] đầu tiên.|Bữa nào đem lên cho cả phòng thử.', { toi: 1 });
C('sang_t6', 'Thứ Sáu rồi {b} ơi.|Tui biết, tui đếm từ thứ Hai.|Đếm chi, tới lúc nó tự tới.');
C('sang_t6', 'Bữa nay làm cho gọn rồi cuối tuần khỏi nghĩ nha.|Chốt đơn.|Ai mở máy ngày Chủ nhật là phải bao chè.');
C('sang_t6', 'Thứ Sáu nhìn ai cũng đẹp hơn ha.|Tại ai cũng thấy đường về.|Tuyệt đối điện ảnh.');
C('sang_t6', '{b} mặc đồ đẹp vậy, chiều đi đâu hả?|Đi ăn với đám bạn cũ.|Vậy để tui phụ, cho {b} về đúng giờ.');
/* nhắc chuyện hôm qua */
C('sangqua_ot', '{hqua} {b} về lúc mấy giờ vậy?|Hơn chín giờ.|Bữa nay về đúng giờ nha, tui canh đó.');
C('sangqua_ot', '{b} ngủ đủ không, {hqua} thấy ở lại khuya.|Đủ, về là ngủ liền.|Có gì chiều chuyển bớt qua tui.');
C('sangqua_ot', '{hqua} ở lại có gì vui không {b}?|Có, thấy cả khu phố tắt đèn từ từ.|Nghe như phim luôn.');
C('sangqua_xong', '{hqua} giao xong cho {khach2}, tối tui ngủ ngon hẳn.|Tui cũng vậy, không mơ thấy họ nhắn nữa.|Nay làm cái mới cho nhẹ đầu.');
C('sangqua_xong', 'Bên {khach2} mới nhắn lại đó.|Sửa nữa hả?|Không, họ hỏi mình có nhận việc cho [anh/chị/bạn] họ không.|Nghe hợp lý.');
C('sangqua_xong', 'Vụ {khach2} xong rồi, thấy trống trống ha.|Trống cái đầu chứ bảng việc còn đầy.|Ừ ha, thôi vô.');
C('sangqua_up', '{hqua} tui thấy {b} làm {ky2} khác hẳn nha.|Tự nhiên thông ra một khúc.|Chỉ tui khúc đó với.');
C('sangqua_up', '{b} giờ thành cao thủ {ky2} rồi.|Cao thủ gì, {hqua} mới hiểu cái tháng trước làm.|Vậy là tháng sau hiểu cái {hqua}.');
C('sangqua_tra', '{hqua} uống trà sữa xong tối tui thức tới khuya.|Tui thì ngủ thẳng cẳng.|Cơ địa {b} đúng là miễn dịch.');
C('sangqua_tra', 'Tui còn giữ cái ly trà sữa {hqua} nè.|Chi vậy?|Trồng cây. Tái chế kỷ niệm.');
C('sangqua_moi', '{b} thấy ngày đầu {hqua} sao?|Vui, mà chưa nhớ hết tên mọi người.|Nhớ tui trước đi, tui là {a}.');
C('sangqua_moi', 'Ngày thứ hai rồi, quen chỗ chưa {b}?|Quen rồi, biết ghế nào kêu ghế nào không.|Vậy là người nhà rồi.');
C('sangmua', 'Mưa mà {b} khô ráo vậy?|Tui đi trước cơn mưa năm phút.|Trùng sinh chắc luôn.');
C('sangmua', 'Giày tui ướt hết rồi nè.|Tháo ra phơi đi, mang dép của tui.|Dép {b} hình con vịt luôn.|Vịt thì đâu sợ nước.');
C('sangmua', 'Đường ngập, tui dắt bộ một khúc.|Có sao không?|Không sao, có người lạ đẩy phụ. Dễ thương ghê.');
C('sangmua', 'Sáng mưa uống {nuoc} nóng là hết ý.|{nuoc} mà nóng hả?|Thì... tui đang sáng tạo.', { khi: c => ['trà đá', 'nước mía', 'cà phê sữa đá'].includes(c.nuoc) });
C('sangmua', 'Trời xám vậy mà phòng mình sáng ghê.|Tại bật đèn đó.|Để tui lãng mạn chút coi.');
C('sangmua', 'Áo mưa tui rách một đường dài.|Lát tui dán keo cho.|{b} đúng là nhà thiết kế.');
C('sanghan', 'Hẹn giao {khach} là bữa nay đó {b}.|Còn {conlai}% thôi.|Vậy tập trung buổi sáng, chiều thở.', { khi: c => c.pt >= 50 });
C('sanghan', 'Tới ngày giao cho {khach} rồi, hồi hộp ghê.|{pt}% rồi mà, có trễ chút họ cũng không giận đâu.|Ừ, làm đẹp trước đã.', { khi: c => c.pt >= 50 });
C('sanghan', 'Bữa nay hẹn giao {khach} mà mới được {pt}% hà.|Thì trễ chút, họ vẫn trả tiền mà.|Ừ, làm đàng hoàng hơn là làm vội.', { khi: c => c.pt < 50 });
C('sanghan', 'Tới hẹn {khach} rồi, còn tới {conlai}% lận.|Để tui nhắn họ một tiếng trước cho lịch sự.|Vậy tui mở máy làm liền.', { khi: c => c.pt < 50 });
C('nong', '{b} ơi, bàn phím tui nóng như bàn ủi.|Ủi giùm tui cái áo.|Hay là góp ý mua máy lạnh, thiệt đó.');
C('nong', 'Trời này mà phòng không có máy lạnh, khá niche.|Uống {nuoc} đi cho mát.|Uống ba ly rồi, giờ tui là cái bể cá.');
C('nong', 'Cây kem của tui chảy trước khi tui kịp mở.|Uống luôn, coi như sinh tố.|Nghe hợp lý.');
C('xong_tre', 'Gửi cho {khach} rồi, hơi trễ mà đẹp.|Họ trả lời gì chưa?|Họ nói "từ từ khoai cũng nhừ".|Khách này hiểu chuyện ghê.');
C('xong_tre', 'Cuối cùng cũng giao xong {khach}.|Dài như phim truyền hình.|Mà kết có hậu, họ vẫn trả tiền.');
C('xong_tre', '{khach} nhận rồi, họ nhắn "lần sau sớm hơn nha".|Vậy là có lần sau.|Ừ ha, nghe kỹ thì là tin vui.');
C('sangluong', 'Tuần này có lương rồi, {b} tính mua gì không?|Dạ em để dành, đang tích lũy tài sản.|Giỏi, chừa ra ăn ngon một bữa nữa nha.', { toi: 1 });
C('sangluong', 'Dạ sếp, em nhận lương rồi, em cảm ơn.|Em làm mà, cảm ơn gì.|Dạ, em cảm ơn cho có không khí.', { sep: 1 });
C('sangluong', 'Lương về là tui trả nợ {b} tô {an} hôm bữa nè.|Tui quên luôn rồi.|Biết vậy tui im.', { khi: c => !c.a.s.boss });
C('sangra', '{sp} qua một đêm còn {u} người dùng nè.|Tức là họ xài xong không xóa.|Lời khen lớn nhất đó.');
C('sangluong', 'Mới có lương, tui mua cho mẹ cái [quạt/nồi cơm/áo khoác] rồi.|Mẹ nói sao?|Mẹ la tốn tiền, rồi đem khoe cả xóm.', { khi: c => !c.a.s.boss });
C('sangluong', 'Lương về, {b} thưởng gì cho mình chưa?|Một tô {an} đặc biệt.|Thêm chén nước béo nữa là đại gia.', { khi: c => !c.a.s.boss && !c.b.s.boss });

/* --- trưa --- */
C('trua_di', 'Trưa nay {an} hay {an2} {b}?|{an2}.|Tui cũng đang nghĩ {an2}.|Vậy hỏi chi?|Cho có không khí.');
C('trua_di', 'Đi ăn {an} đi {b}, quán đó mới mở lại.|Đi. Tui thèm từ hôm bữa.|Lẹ lên, hết chỗ ngồi gần quạt.');
C('trua_di', '{b} ăn {an} không?|Hôm trước ăn rồi. {an2} đi.|Ok, bữa nay {b} chọn, mai tới tui.');
C('trua_di', 'Đói quá {b} ơi, nhìn chữ ra {an} luôn rồi.|Vậy là bệnh rồi, đi chữa liền.|Bác sĩ kê thêm ly {nuoc} nha.');
C('trua_di', 'Quẻ hôm nay nói tui phải ăn {an}.|Quẻ nào?|Quẻ cái bụng.|Quẻ đó chuẩn, đi.');
C('trua_di', 'Ăn {an} rồi uống {nuoc}, {b} thấy sao?|Thấy buổi chiều sẽ buồn ngủ.|Chuyện của buổi chiều để buổi chiều lo.');
C('trua_di', 'Đi bộ ra quán {an} nha, cho giãn chân.|Bao xa?|Hai bài nhạc.|Đơn vị đo mới hả, tôn trọng.');
C('trua_mua', 'Tui đi mua {an}, {b} ăn không tui mua luôn.|Mua giùm tui một phần, ít cay.|Ok, một ít cay, một cay xé lưỡi.');
C('trua_mua', '{b} ở lại hả? Để tui đem về ly {nuoc}.|Trời, {a} là số một.|Số một mà giá trà đá thôi.');
C('trua_mua', 'Tui xuống hẻm chút, {b} cần gì không?|Cần một giấc ngủ hai chục phút.|Cái đó không bán, mà để tui đi nhẹ chân.');
C('trua_mua', 'Bữa nay {b} đem cơm hả?|Ừ, [cá kho/trứng chiên/đậu hũ nhồi thịt/sườn ram] tối qua còn.|Thơm dữ, tui đi ăn mà muốn quay lại.');
C('trua_mua', 'Tui đi ăn {an}, về kể cho {b} nghe.|Kể làm gì, đem về một phần đi.|Nghe thực tế hơn thiệt.');
C('trua_o', 'Cơm {b} có gì vậy?|[Cá kho/Trứng chiên/Sườn ram/Đậu hũ sốt cà].|Tui có canh, ghép lại thành bữa tiệc.');
C('trua_o', 'Ăn xong {b} ngủ hay thức?|Ngủ mười lăm phút.|Để tui canh giờ, ngủ đi.');
C('trua_o', '{b} ăn chậm thôi, có ai giành đâu.|Hồi nhỏ nhà năm anh em, quen rồi.|Giờ thì từ từ mà nhai nha.');
C('trua_o', 'Trưa nay yên ghê ha {b}.|Nghe được cả tiếng nhà bên xào rau.|Mùi tỏi luôn. Đói thêm lần nữa.');
C('trua_o', 'Tui nấu mì, {b} ăn chung không?|Có trứng không?|Có hai trứng, mỗi người một.|Công bằng, chốt đơn.');
C('trua_o', '{b} coi gì mà cười vậy?|Coi người ta quấn dây thun quanh trái dưa hấu.|Nổ chưa?|Chưa, mà cơm tui nguội rồi.');

/* --- chiều về --- */
C('ve', 'Chiều nay {b} đi đường nào?|Đường có hàng cây.|Vậy tui đi chung, nắng xiên đẹp lắm.', { khi: () => !G.rain });
C('ve', 'Bữa nay làm được nhiều hơn tui nghĩ.|Tui thì ít hơn tui nghĩ.|Vậy cộng lại chia đôi là vừa đẹp.');
C('ve', '{b} nhớ tắt [quạt/đèn bàn/màn hình] nha.|Nhớ rồi. Hôm bữa quên bị nó nhìn cả đêm.|Ai nhìn?|Cái hóa đơn điện.');
C('ve', 'Tối nay {b} nấu gì?|Nấu nước.|Rồi sao nữa?|Rồi bỏ mì vô.');
C('ve', 'Sắp về rồi mà tui mới tỉnh ngủ.|Cổ điển, tôn trọng.|Tối nay lại thức cho coi.');
C('ve', 'Bữa nay ai cũng cười ha.|Ừ, ngày thường mà vui vậy là quý.|Mai làm lại y vậy nha.');
C('ve', 'Chiều ghé quán {nuoc} đầu hẻm không {b}?|Ghé chút rồi về.|Ngồi coi người ta đi về, chill lắm.');
C('ve', 'Tui để lại miếng [bánh/xoài/kẹo dừa] trên bàn cho {b} đó.|Sao không ăn đi?|Để mai {b} có lý do tới sớm.');
C('ve', 'Hồi nãy có việc gì khó không {b}?|Có một chút, mà gỡ ra rồi.|Giỏi. Về nghỉ ngơi đi.');
C('ve', 'Về tới nhà {b} làm gì đầu tiên?|Nằm xuống sàn.|Sàn?|Mát, với lại nó không hỏi han gì.');
C('ve', 'Chiều nay gió mát, chắc tui đi vòng hồ.|Cho tui đi ké.|Ké được, mà phải đi chậm.', { khi: () => !G.rain });
C('ve', 'Bữa nay cảm ơn {b} nha.|Vụ gì?|Vụ ngồi kế bên.|Ủ tê... mà theo nghĩa ấm.');
C('ve', '{b} xong thì về trước đi, sếp khóa cửa cho.|Dạ, sếp cũng về sớm nha.|Ừ, tắt đèn là tui đi.', { toi: 1 });
C('ve', 'Hôm nay vậy là đủ rồi {b}, mai làm tiếp.|Dạ, nghe câu này là em nhẹ người.|Về ăn cơm nhà cho ngon.', { toi: 1 });
C('ve', 'Sếp ơi, em về nha, việc hôm nay em ghi lại hết rồi.|Cảm ơn em, đi đường cẩn thận.|Dạ, mai em đem {ansang} cho sếp.', { sep: 1 });
C('ve_xong', 'Bữa nay giao được việc cho {khach2} rồi, về thấy nhẹ ghê.|Ăn mừng gì không?|Ăn cơm nhà, ngủ sớm.|Peak.');
C('ve_xong', 'Vụ {khach2} coi như khép lại rồi ha {b}.|Khép lại đẹp luôn.|Vậy chiều nay được quyền đi về chậm.');
C('ve_met', 'Chiều nay nhìn ai cũng hơi đuối ha.|Ừ, chắc mai xin sếp cho nghỉ bớt vài người.|Vậy hợp lý đó, thay phiên nhau nghỉ.');
C('ve_met', 'Tui hết pin rồi {b}.|Còn đủ pin chạy xe về không?|Còn, để dành đúng một vạch.|Về cắm sạc liền nha.');
C('ve_mua', 'Mưa vầy {b} về sao?|Chờ ngớt chút rồi chạy.|Vậy tui ngồi chờ chung cho vui.');
C('ve_mua', '{b} lấy áo mưa tui nè, tui có hai cái.|Sao có hai cái?|Một cái để cho mượn, cái này tới số được mượn rồi.');
C('ve_mua', 'Tạnh chưa {b}?|Còn lất phất, nhìn qua đèn đường đẹp lắm.|Thôi cứ ngồi ngắm thêm một bài nhạc.');
C('ve_tuan', 'Cuối tuần đi chợ quê với tui không {b}?|Mấy giờ?|Năm giờ sáng.|Nói vậy thì {a} cứ đi đi.');
C('ve_tuan', 'Hai ngày nghỉ tui sẽ không mở máy.|Hứa không?|Hứa. Trừ khi mở để coi phim.');
C('ve_tuan', 'Tuần này {b} thấy vui nhất lúc nào?|Lúc ngồi ăn trưa.|Tui cũng vậy. Tuần sau ăn tiếp.');
C('ve_tuan', 'Cuối tuần nghỉ cho đã nha {b}, đừng nghĩ tới việc.|Dạ, em về quê thăm nhà.|Cho tui gửi lời thăm hai bác.', { toi: 1 });
C('ve_tuan', 'Vision board tuần sau của {b} có gì?|Một cái võng.|Thêm gì nữa không?|Hai cái võng.');
C('ve_ot', '{b} ở lại một mình buồn không?|Có nhạc rồi, không buồn.|Vậy tui để lại bịch bánh cho có bạn.');
C('ve_ot', 'Tui về nha. Có cần mua gì để bụng không {b}?|Có gói mì trong tủ rồi.|Nhớ bỏ thêm rau vô đó.');
C('ve_ot', 'Còn nhiều không {b}, hay để mai?|Xong khúc này là tui về.|Hứa đó nha, mai tui kiểm tra quầng thâm.');
C('ve_ot', '{b} ngồi lại vì việc hay vì êm?|Cả hai.|Vậy đừng quên giờ nha.');
C('ot', '{b} nghe không, phòng mình ban đêm có tiếng gì đó.|Tiếng bụng tui.|Trời, để tui nấu nước pha mì.');
C('ot', 'Tối vầy làm lẹ ghê ha.|Tại không ai nhắn.|Cả thành phố chuyển sang chế độ im lặng.');
C('ot', '{b} buồn ngủ chưa?|Mới buồn chứ chưa ngủ.|Vậy đứng dậy đi một vòng với tui.');
C('ot', 'Ngoài kia còn xe bán bắp xào đó {b}.|Nghe tiếng rao là biết rồi.|Xong việc mình xuống mua hai hộp.');
C('ot', 'Xong khúc này về nha {b}, đừng làm thêm.|Ừ, tui đang lưu bài.|Lưu hai lần cho chắc.');
C('ot', 'Tui thích phòng mình lúc này, đèn vàng vàng.|Nhìn như quán cà phê nhỏ.|Quán này nước uống tự pha.');

/* --- thêm cho các lúc trong ngày --- */
C('chung_xay', 'Cái nút này để bên trái hay bên phải {b}?|Bên phải, ngón cái với tới.|{b} đo bằng ngón của ai?|Của má tui.');
C('chung_xay', '{b}, tui bỏ bớt hai bước rồi nè.|Bấm thử coi... lẹ thiệt.|Ít mà đủ, chữa lành cho người dùng.');
C('chung_xay', 'Chữ này nhỏ quá không {b}?|Đưa ra xa coi.|Xa là hết thấy.|Vậy là nhỏ. Tăng lên đi.');
C('chung_xay', 'Tui đặt tên hàm này là "xong_roi_ne".|Mai mốt ai đọc chắc cười.|Cười mà hiểu là được.');
C('chung_h', '{b} coi giùm tui câu này gửi {khach} được chưa.|Bỏ bớt ba dấu chấm than đi.|Còn một được không?|Một thì dễ thương.');
C('chung_h', 'Bên {khach} hỏi bao giờ xong.|Nói họ được {pt}% rồi.|Tui kèm thêm hình cho họ yên tâm nha.');
C('chung_h', 'Tui làm phần đầu, {b} làm phần cuối, gặp nhau ở giữa.|Như đào hầm vậy.|Miễn đừng đào lệch là được.');
C('chung_h', 'Bên {khach} gửi mười tấm hình, tấm nào cũng mờ.|Nghệ thuật đó.|Để tui xin lại tấm bớt nghệ thuật.');
C('chung_loi', 'Lỗi này tắt đi mở lại là hết {b} ơi.|Đừng ghi vậy vô báo cáo nha.|Tui ghi "khởi động lại có chủ đích".');
C('chung_loi', '{b} sửa con nào rồi?|Con bấm hai lần mới ăn.|Vậy tui lo con bấm một lần mà ăn hai.');
C('chung_loi', 'Con lỗi này sống từ bản đầu tiên tới giờ.|Cổ điển, tôn trọng.|Tôn trọng xong vẫn phải tiễn nó đi.');
C('chung_qb', 'Có người bình luận khen hình phòng mình kìa {b}.|Khen gì?|Khen cái cây.|Cây cũng là nhân sự.', { khi: () => G.items.cay });
C('chung_qb', '{b} nghĩ đăng sáng hay đăng tối?|Tối, lúc người ta nằm lướt.|Chuẩn, tui cũng nằm lướt giờ đó.');
C('chung_qb', 'Tui viết "app tốt nhất vũ trụ" được không {b}?|Dữ liệu không khớp với server gốc.|Vậy "app dễ xài, tụi tui xài mỗi ngày".|Đó, thiệt mà hay.');
C('chung_cs', 'Có khách nhắn "alo" rồi im luôn {b}.|Nhắn lại "tụi mình nghe nè" đi.|Họ thả tim rồi. Dễ thương.');
C('chung_cs', 'Khách này gõ chữ in hoa hết.|Chắc giận hả?|Đâu, tại không biết tắt. Để tui chỉ.');
C('chung_cs', 'Bác này gọi tui bằng con luôn nè {b}.|Rồi {a} xưng gì?|Dạ con. Tự nhiên thấy ấm.');
C('hoi_h', '{b} làm cho {khach} vui không?|Vui, họ góp ý rõ ràng.|Được {pt}% rồi ha, đẹp đó.', { khi: c => c.pt > 30 && c.pt < 95 });
C('hoi_h', 'Cần tui coi giùm phần nào của {khach} không?|Coi giùm tui khúc cuối.|Ổn mà, tui sửa đúng một chữ thôi.', { khi: c => c.pt > 40 });
C('hoi_xay', '{b} đang gỡ khúc nào của {sp} vậy?|Khúc {up}, được {pt}%.|Khó không?|Khó vừa đủ để vui.', { khi: c => c.pt < 95 });
C('hoi_xay', 'Tui đi ngang thấy màn hình {b} đẹp quá.|{sp} đó, {pt}% rồi.|Để tui đi ngang lần nữa.');
C('hoi_loi', '{b} nhìn chằm chằm cái gì vậy?|Nhìn cho con lỗi nó ngại.|Có hiệu quả không?|Nó nhìn lại tui.');
C('hoi_qb', '{b} kể về {sp} với ai rồi?|Với bà bán nước, bác xe ôm, với con mèo.|Con mèo nói sao?|Nó cần suy nghĩ thêm.');
C('hoi_qb', '{sp} đang có bao nhiêu người dùng rồi {b}?|{u} người.|Đông hơn đám cưới tui dự nữa.', { khi: c => c.p.u > 300 });
C('hoi_cs', '{b} trả lời khách mà mặt hiền ghê.|Hiền thì chữ mới hiền.|Có lý, để tui cũng thử.');
C('ranh', '{b} có gì cho tui làm ké không?|Tui đang làm {viecb}, coi chung cho vui.|Vậy tui ngồi coi, chờ giao việc.', { khi: c => c.b.s.job });
C('ranh', 'Tui xong sớm quá, giờ hơi trống.|Trống thì tưới cây đi.|Tưới ba lần rồi, nó xin tha.', { khi: () => G.items.cay });
C('ranh', 'Sếp, em trống tay rồi nè.|Nghỉ mắt chút đi, tui xếp việc cho.|Dạ, câu này em nghe hoài không chán.', { sep: 1 });
C('ranhhet', 'Bàn ai cũng sạch trơn vậy?|Xong hết rồi, chờ việc mới.|Hiếm lắm mới có lúc này, hít sâu cái đã.');
C('met', '1>{a} dụi mắt hoài vậy?|0>Nhìn màn hình lâu quá.|1>Nhìn ra cửa sổ chút đi, coi mấy cái mái nhà.|0>Ừ, để tui ra.', { roi: [0, 'vuon'] });
C('met', 'Hồn tui đi trước rồi {b} ơi.|Đi đâu?|Về nhà nấu cơm.|Vậy bữa nay {a} xin nghỉ sớm đi.');
C('mua', 'Mưa trên mái nghe như ai rang đậu ha.|Nói cái tự nhiên thèm đậu phộng.|Tui cũng vậy, lỗi tại mưa.');
C('mua', '{b} có thu đồ phơi chưa?|Thôi rồi.|Vậy là giặt thêm một nước, move on.');
C('mua', 'Coi mấy đứa nhỏ tắm mưa dưới kia kìa {b}.|Hồi nhỏ tui cũng vậy.|Tui thì bị mẹ rượt vô.');
C('tra', '{b} uống vị gì vậy?|Vị sếp trả tiền.|Vị đó ngon nhất rồi.');
C('ship_nham', 'Ai lấy nhầm ly của tui rồi?|Ly nào?|Ly có ghi tên {a} mà dấu bị sai.|Vậy đâu phải nhầm, đó là phiên bản giới hạn.');
C('tra', 'Trân châu còn ba viên, hút hoài không lên.|Xoay ống hút đi.|Lên rồi! {b} đúng là cao nhân.');
C('xong', 'Bên {khach} nhận hàng rồi nha.|Họ có bắt sửa gì không?|Không, họ hỏi thăm sức khỏe tụi mình.|Khách kiểu này nên nhân bản.');
C('xong', '{khach} xong rồi, xóa khỏi bảng nha.|Để tui xóa cho sướng tay.|Ừ, phần thưởng của {b} đó.');
C('giao_h_cung', 'Tui qua chung thuyền {khach} với {b} đây.|Thuyền đang ở {pt}%, chưa chìm.|Đưa tui một mái chèo.');
C('giao_h_cung', '{b} đang làm {khach} hả, chia tui phần nào khó đi.|Phần đặt tên tập tin đó.|Khó thiệt.');
C('giao_h', '{khach} giờ là của tui.|Đọc yêu cầu chưa?|Đọc rồi, có chữ "đơn giản" ba lần.|Vậy là không đơn giản.');
C('giao_h', 'Tui nhận bên {khach}, có ai làm với họ chưa?|Chưa, mà nghe nói họ dễ thương.|Vậy tui cũng ráng dễ thương lại.');
C('giao_h_cung', 'Cho tui một chân làm {khach} với {b}.|Chân nào?|Chân chạy việc.|Vậy chạy lấy giùm tui cái bút trước nha.');
C('giao_h_cung', 'Tui được cử qua phụ {b} nè.|Tới đúng lúc, đang {pt}%.|Vậy hai đứa mình đẩy nó lên từ từ.');
C('giao_h_cung', '{b} ơi, {khach} thêm một người nè.|Đông vui. {a} ngồi gần đây cho dễ hỏi.|Tui đem ghế qua liền.');
C('giao_h_cung', 'Việc {khach} chia sao đây {b}?|{a} làm phần {a} thích.|Còn phần không ai thích?|Oẳn tù tì.');
C('hoi_xay', '{b} cần thêm mắt coi giùm {sp} không?|Cần, mắt tui nhìn riết thấy cái gì cũng đẹp.|Để tui nhìn bằng mắt khó tính.');
C('moi', 'Mình là {a}, mình ngồi bàn này được không?|Được, bàn đó hướng gió tốt nhất.|Thiệt hả?|Thiệt, tụi mình để dành cho người mới.');
C('ru_cafe', 'Tui pha cà phê nha, {b} đậm hay nhạt?|Đậm như deadline.|Vậy là rất đậm.', { roi: [0, 'cafe'] });
C('ru_nuoc', 'Tui đi lấy nước, {b} đưa ly đây.|Trời, dịch vụ tận bàn.|Đánh giá năm sao nha.', { roi: [0, 'nuoc'] });
C('ru_lanh', 'Nóng quá, tui đi lục tủ lạnh.|Còn đá không?|Để tui coi.', { roi: [0, 'lanh'] });
C('ru_vuon', 'Lưng tui kêu cái rắc luôn.|Đi vươn vai liền đi.|Đi đây, chờ nó kêu lần hai là trễ.', { roi: [0, 'vuon'] });
C('giay_trung', '{b} thấy cú ném đó không?|Không, tui đang nhìn màn hình.|Trời ơi, cú để đời mà không có nhân chứng.');
C('giay_truot', '1>Trượt xa vậy {a}?|0>Tui nhắm cái thùng rác tương lai.|1>Tương lai cũng phải lượm nha.');
C('meo', 'Bug nằm đè lên giấy của tui rồi.|Đẩy nó ra.|Không nỡ. Thôi tui làm việc khác.');
C('up', '{b} coi nè, hồi trước cái này tui làm nửa ngày.|Giờ?|Nửa tiếng.|Bá khí thiệt, không mỉa.');

/* ================= CHUYỆN DÀI, đọc lúc ngồi chờ =================
   Chỉ kể khi phòng đang yên, bắt đầu từ một thứ đang có thật: trời đang mưa, đèn đang lên, ly cà phê, tiếng nhạc... */
const nang = () => !G.rain;
C('dai', 'Nắng chạy tới chân bàn tui rồi nè {b}.|Mấy giờ thì tới bàn tui?|Chừng nửa tiếng nữa.|Vậy tui chờ.|Chờ nắng mà cũng hẹn giờ.|Có hẹn thì mới có cái để mong.', { khi: nang, gio: [[13.2, 16.5]] });
C('dai', '{b} nghe tiếng rao ngoài hẻm không?|Bánh mì nóng giòn.|Sáng nào ổng cũng rao y một câu.|Có bữa ổng bệnh, cả hẻm dậy trễ.|Thiệt hả?|Thiệt, người ta sống theo ổng mà ổng không biết.', { gio: [[8, 11.5]] });
C('dai', 'Hồi nhỏ {b} muốn làm nghề gì?|Lái xe rác.|Sao lại xe rác?|Tại được đứng phía sau, gió mát.|Giờ thì sao?|Giờ ngồi ghế, cũng có gió. Gió từ cái quạt máy tính.', { khi: c => !!c.b.s.job });
C('dai', 'Bài này nghe quen ghê {b}.|"{bai}" đó.|Nghe như chiều Chủ nhật hồi còn đi học.|Bài tập chưa làm mà nắng thì đẹp.|Đúng rồi, y cái cảm giác đó.|Giờ mình cũng có bài tập, mà nắng vẫn đẹp.', { khi: () => soundOn && nang() });
C('dai', '{b} nhìn mây kìa, giống con cá.|Tui thấy giống cái dép.|Con cá mà.|Ừ, cá đi dép.|Thôi, chốt vậy đi, ai cũng đúng.', { khi: nang });
C('dai', 'Mẹ tui mới học nhắn tin bằng giọng nói.|Tiện mà.|Mẹ gửi một tin bốn phút.|Nói gì trong đó?|Ba phút đầu là mẹ hỏi nó thu chưa.|Phút cuối?|"Thôi về rồi mẹ nói."');
C('dai', 'Tui đang tập sống chậm {b} ơi.|Tới đâu rồi?|Sáng nay tui nhai cơm hai mươi cái.|Rồi thấy sao?|Thấy trễ giờ.|Chậm quá cũng phải canh giờ ha.', { gio: [[8.5, 11.8]] });
C('dai', 'Cái cây này hình như cao hơn tuần trước.|{a} đo hả?|Không, tuần trước nó tới nút áo thứ hai của tui.|Lỡ tại {a} thấp xuống?|Vậy thì hai đứa tui gặp nhau ở giữa.', { khi: () => G.items.cay });
C('dai', '{b} có bao giờ quên mình đang tìm gì không?|Có, hồi nãy.|Tìm cái gì?|Quên rồi.|Rồi giờ sao?|Ngồi đây, chắc nó tìm lại tui.');
C('dai', 'Có con chim đậu ngoài cửa sổ nãy giờ.|Nó nhìn gì vậy?|Nhìn màn hình tui.|Nó góp ý gì không?|Nó lắc đầu một cái rồi bay.|Khách khó tính ghê.', { khi: nang });
C('dai', 'Ba tui gọi hỏi làm công ty có mệt không.|Rồi {a} nói sao?|Tui nói vui. Ba nói ừ.|Vậy thôi hả?|Lát sau ba nhắn thêm: "Vui thì ráng giữ".|Ba {a} ít nói mà câu nào cũng đáng.');
C('dai', '{b} thích mùi gì nhất?|Mùi áo mới phơi.|Tui thích mùi mưa sắp tới.|Còn mùi cà phê?|Cái đó không tính, cái đó là gia đình.');
C('dai', 'Tui đếm rồi, từ bàn tui ra cửa là mười chín bước.|Đếm chi vậy?|Để biết mình đi làm xa cỡ nào.|Mười chín bước mà tới giờ mới xong nửa việc.|Đường tuy ngắn mà cảnh đẹp.');
C('dai', 'Bà ngoại tui nói việc gì cũng như kho cá.|Là sao?|Lửa nhỏ, đừng khuấy.|Rồi chừng nào biết chín?|Ngoại nói: khi hàng xóm hỏi nhà nấu gì mà thơm.|Vậy mình chờ người ta hỏi thôi.', { khi: c => !!c.a.s.job });
C('dai', '{b} ơi, mây che rồi, mát ghê.|Cả phòng tự nhiên dịu xuống ha.|Ừ, như ai vặn nhỏ cái đèn trần của thành phố.|Đừng ai vặn lại nha.|Suỵt, để yên cho nó quên.', { khi: nang });
C('dai', 'Tui mới gấp được con hạc giấy nè.|Đẹp. Mà sao nó có ba cánh?|Bản nâng cấp.|Bay được không?|Không, mà nó tự tin.|Vậy là hơn nhiều người rồi.');
C('dai', 'Nhà bên kia đang phơi mền bông.|Chắc nhà có em bé.|Cái mền hình con voi.|Hồi nhỏ tui có cái mền hình xe lửa.|Giờ nó đâu?|Con chó nhà tui đắp. Nó hợp hơn.', { khi: nang });
C('dai', '{b} thấy làm chậm vậy có sao không?|Cây tre ba năm đầu có thấy lên đâu.|Rồi sau đó?|Sau đó một tháng cao bằng cái nhà.|Tui đang ở năm thứ mấy ta?|Năm uống nước đều đều.', { khi: c => !!c.a.s.job });
C('dai', 'Tui hỏi {b} câu này, nghiêm túc nha.|Hỏi đi.|Bánh tét với bánh chưng, cái nào lăn được?|Bánh tét.|Vậy bánh tét thắng.|Thắng cái gì?|Chưa biết, mà thắng.');
C('dai', 'Hồi mới vô đây tui sợ cái im lặng của phòng này.|Giờ thì sao?|Giờ tui nghe ra trong đó có tiếng gõ phím của từng người.|Tiếng của tui sao?|Nhanh, rồi ngừng, rồi thở dài, rồi nhanh.|Trời, chính xác luôn.', { khi: c => !!c.b.s.job });
C('dai', 'Hồi nãy tui ngủ gật có ai thấy không?|Tui thấy.|Bao lâu?|Hai phút. {a} còn cười nữa.|Mơ thấy bảng việc trống trơn.|Hèn gì cười đẹp vậy.', { khi: c => !c.a.s.boss, gio: [[13.2, 16]] });
C('dai', '{b} hay nói chuyện với cây ha?|Có nói đâu, tui chỉ chào.|Nó có chào lại không?|Nó ra thêm cái lá.|Vậy là nó chào kỹ hơn mình.', { khi: () => G.items.cay });
C('dai', 'Ly cà phê này nguội rồi mà tui vẫn uống.|Hâm lại đi.|Thôi, nguội nó kể chuyện khác.|Nó kể gì?|Kể là sáng giờ tui ngồi lâu lắm rồi.|Vậy nghe lời nó, đứng dậy chút đi.', { khi: () => G.items.cafe, gio: [[10, 12], [14, 16.8]] });
/* mưa */
C('dai', 'Nghe mưa kìa {b}, đang nhỏ dần.|Chưa đâu, nó nghỉ lấy hơi đó.|{b} biết ngôn ngữ của mưa luôn hả?|Quê tui mái tôn, nghe riết quen.|Vậy giờ nó nói gì?|Nói ngồi yên đó, đi đâu mà vội.', { khi: () => G.rain });
C('dai', 'Có người trú mưa dưới mái hiên mình kìa.|Mấy người?|Ba người lạ với một con chó.|Họ có nói chuyện với nhau không?|Nãy thì không. Giờ đang cười rồi.|Mưa giỏi ghê.', { khi: () => G.rain });
C('dai', 'Mưa vầy tui nhớ nồi khoai của bà.|Khoai gì?|Khoai lang, luộc với chút muối.|Rồi ngồi ăn bên cửa sổ hả?|Ừ, ăn mà không ai nói gì hết.|Giờ mình cũng đang im nè, thiếu mỗi khoai.', { khi: () => G.rain });
C('dai', 'Cửa sổ có hai giọt nước đang chạy đua nè {b}.|Tui bắt giọt bên trái.|Vậy tui bên phải.|Bên trái dừng lại rồi, chắc ngắm cảnh.|Bên phải nhập vô luôn rồi.|Hòa. Đẹp vậy.', { khi: () => G.rain });
/* chiều, tối */
C('dai', 'Trời ngả màu cam rồi {b}.|Màu này trong bảng màu gọi là gì ta?|Gọi là "sắp được về".|Mã màu bao nhiêu?|Mười bảy giờ ba mươi.', { khi: nang, gio: [[16.2, 18]] });
C('dai', 'Nhìn kìa, nhà đối diện bật đèn trước tiên.|Bữa nào cũng vậy hả?|Ừ, rồi tới nhà có giàn bông giấy.|{a} thuộc luôn hả?|Thuộc như thuộc bài hát, chỉ là nó không có lời.', { gio: [[18.2, 21]] });
C('dai', '{b} nghe không, xe ngoài đường thưa rồi.|Giờ nghe được tiếng dế.|Thành phố mà cũng có dế?|Có chứ, ban ngày nó nhường mình nói.|Lịch sự ghê.', { gio: [[18.2, 21]] });
C('dai', 'Tối tối vầy tui hay nghĩ linh tinh.|Nghĩ gì?|Nghĩ mấy cái đèn đường có biết tên nhau không.|Chắc biết, đứng cạnh nhau cả đời mà.|Giống mấy cái bàn phòng mình ha.', { gio: [[18.2, 21]] });

/* ================= CHUYỆN NHIỀU KỲ =================
   Mỗi mục là một chuyện, đoạn sau nối đoạn trước, vài ngày mới tới kỳ kế. Người kể giữ nguyên từ đầu tới cuối. */
const KY_CHUYEN = ['k_cho', 'k_ly', 'k_me', 'k_dan', 'k_thu', 'k_ban'];
C('k_cho', 'Đầu hẻm có con chó vàng, sáng nào nó cũng nhìn tui.|Nhìn kiểu gì?|Kiểu nhân viên bảo vệ.|{a} có chào nó không?|Chưa dám. Để mai tui thử gật đầu.');
C('k_cho', 'Tui gật đầu với con chó vàng rồi {b}.|Nó sao?|Nó quay mặt đi.|Lạnh lùng dữ.|Mà cái đuôi nó nhúc nhích đúng một cái.|Vậy là có hy vọng.');
C('k_cho', 'Con chó vàng bữa nay ngồi chờ tui {b} ơi!|Sao biết là chờ?|Tại tui đứng lại thì nó đứng dậy.|Trùng hợp thôi.|Tui đi thì nó đi theo tới cột điện.|Ừ, vậy là chờ thiệt.');
C('k_cho', 'Tui biết tên con chó vàng rồi. Tên là Giám Đốc.|Ai đặt vậy?|Ông sửa xe. Ổng nói nó không làm gì mà ai cũng phải chào.|Trời, tôn trọng.|Sáng nay tui nói "chào Giám Đốc", nó ngáp.|Đúng là sếp lớn.');
C('k_cho', 'Bữa nay Giám Đốc tiễn tui tới tận cửa luôn {b}.|Rồi nó về?|Nó ngồi đó một chút, coi tui lên cầu thang.|Chắc nó kiểm tra {a} có đi làm thiệt không.|Tự nhiên tui thấy cả ngày có người trông.|Mai mua cho nó cây xúc xích đi.');
C('k_ly', 'Tui trồng một hột đậu trong cái ly nhựa cũ nè {b}.|Chi vậy?|Coi nó có mọc không.|Để đâu?|Cạnh màn hình, cho nó học việc.');
C('k_ly', 'Hột đậu hôm bữa chưa thấy gì hết {b}.|Mới mấy ngày mà.|Tui có nói chuyện với nó rồi.|Nói gì?|Nói không cần vội.|Vậy {a} cũng nghe luôn câu đó đi.');
C('k_ly', '{b} ơi! Hột đậu lên rồi!|Đâu?|Đây, cái chấm xanh xanh nè.|Nhỏ xíu mà nhìn tự tin ghê.|Nó đội cả cục đất lên đó.|Bá khí thiệt.');
C('k_ly', 'Cây đậu nghiêng hẳn về phía cửa sổ rồi.|Nó thích nắng.|Tui xoay ly lại, mai nó nghiêng ngược về.|Kiên trì ghê.|Tui chưa thấy ai muốn cái gì mà im lặng vậy.');
C('k_ly', 'Cây đậu ra bông rồi {b}, một bông trắng.|Hồi đầu tui tưởng nó là dự án ma.|Tui cũng tưởng vậy.|Giờ tính sao?|Chờ ra trái, lấy hột, chia mỗi bàn một ly.|Vậy cho tui đăng ký trước một hột.');
C('k_me', 'Mẹ tui mới đòi học xài máy tính {b}.|Học làm gì?|Để coi con làm cái gì mà ngồi hoài.|Rồi buổi đầu sao?|Mẹ chào cái máy trước khi bật.|Lễ phép, hơn tụi mình.');
C('k_me', 'Mẹ tui giờ biết gõ rồi, bằng một ngón.|Tới đâu rồi?|Tối qua mẹ gửi tui chữ "con".|Hết hả?|Nửa tiếng sau mới tới "an com chua".|Không dấu mà đọc nghe đủ hết.');
C('k_me', 'Mẹ tui biết bỏ dấu rồi {b}!|Lẹ vậy?|Mẹ nhắn "ăn cơm chưa", rồi nhắn thêm "thấy mẹ giỏi không".|Rồi {a} trả lời sao?|Tui chụp màn hình cất luôn.');
C('k_me', 'Mẹ tui lập nhóm với mấy cô trong xóm.|Nhóm gì?|"Hội biết bỏ dấu". Mẹ làm trưởng nhóm.|Có bao nhiêu người rồi?|Bảy. Có cô còn tới nhà xin học.|Mẹ {a} khởi nghiệp trước mình rồi.');
C('k_me', 'Tối qua mẹ gửi cho tui một tấm hình.|Hình gì?|Hình cái màn hình có tên công ty mình.|Mẹ viết gì không?|"Giờ mẹ hiểu con làm gì rồi".|Trời, bụi ở đâu bay vô mắt tui nè.');
C('k_dan', 'Tui mới mua cây đàn cũ {b}, sáu dây còn năm.|Biết đàn không?|Không.|Vậy mua chi?|Đi ngang thấy nó buồn quá.|Hai đứa hợp nhau đó.');
C('k_dan', 'Tui học được một hợp âm rồi {b}.|Một thôi hả?|Một, mà đàn cả tối.|Hàng xóm nói gì?|Họ bật quạt lên số ba.|Một cách góp ý nhẹ nhàng.');
C('k_dan', 'Giờ tui được ba hợp âm rồi nha.|Vậy là đàn được cả trăm bài đó.|Có bài nào chỉ ba hợp âm mà buồn vừa vừa không?|Có, hầu hết.|Peak. Tối nay tui thử.');
C('k_dan', 'Tối qua tui đàn, nhà bên có người hát theo {b} ơi.|Ai vậy?|Không biết, giọng một bác lớn tuổi.|Rồi sao?|Hát xong hai người im, rồi bác nói vọng qua: "Mai bài khác nha".|Vậy là {a} có khán giả rồi.');
C('k_dan', 'Tui với bác hàng xóm gặp nhau rồi {b}.|Bác hay hát đó hả?|Ừ. Bác cho tui sợi dây thứ sáu, bác để dành từ hồi trẻ.|Giờ đàn đủ dây rồi.|Nghe ấm hẳn. Mà tui vẫn sai hợp âm thứ hai.|Sai mà có người hát chung thì đâu tính là sai.');
C('k_thu', 'Tui mua cuốn sách cũ, trong có lá thư kẹp sẵn.|Của ai?|Không đề tên. Chỉ ghi "mai mình ra bến xe nha".|Năm nào vậy?|Giấy vàng lắm rồi.|Không biết họ có gặp nhau không ha.');
C('k_thu', 'Lá thư trong sách cũ đó {b}, tui đọc kỹ lại rồi.|Có gì mới?|Phía sau có vẽ một ly chè.|Vẽ chi?|Chắc hẹn ăn chè. Có ghi "quán cô Tám".|Quán đó còn không ta?');
C('k_thu', 'Tui đi tìm quán chè cô Tám rồi {b}.|Có thấy không?|Còn! Con gái cô bán.|{a} hỏi lá thư chưa?|Chưa, tại ăn ngon quá quên.|Ưu tiên đúng rồi đó.');
C('k_thu', 'Con gái cô Tám nhận ra nét chữ {b} ơi.|Ai viết?|Ba của chị ấy.|Khoan, vậy là...|Ừ. Họ có gặp nhau ở bến xe.|Trời ơi, chữa lành ghê.');
C('k_thu', 'Tui trả lá thư lại cho quán chè rồi {b}.|Họ nói gì?|Cô Tám đọc xong cười, nói "ổng tới trễ bốn chục phút".|Mà cô vẫn chờ.|Cô nói tại hôm đó chè nấu lâu.|Câu này tui phải ghi lại.');
C('k_ban', 'Hồi nãy tui thấy cụ già ngồi chơi cờ một mình dưới hẻm.|Chơi với ai?|Với cái ghế trống đối diện.|Ai thắng?|Đang tới lượt cái ghế.');
C('k_ban', 'Bữa nay tui ngồi vô cái ghế trống của ông cụ chơi cờ rồi.|Dữ, thắng không?|Thua sau bảy nước.|Cụ nói gì?|"Cái ghế đánh hay hơn con".');
C('k_ban', 'Tui thua ông cụ ván thứ năm rồi {b}.|Có tiến bộ gì không?|Có, giờ tui thua sau hai chục nước.|Tăng trưởng gần gấp ba đó.|Để tui ghi vô báo cáo.');
C('k_ban', 'Ông cụ kể rồi {b}, ghế đó là của bạn cụ.|Bạn cụ đâu?|Dọn về quê với con.|Vậy cụ chừa ghế chờ hả?|Cụ nói chừa cho ai cũng được, miễn chịu ngồi.|Vậy {a} chịu khó ngồi nha.');
C('k_ban', 'Bữa nay tui hòa với ông cụ {b} ơi!|Trời, bá khí!|Cụ im một hồi rồi gọi điện cho bạn cụ.|Gọi chi?|"Ông ơi, cái ghế của ông có người ngồi được rồi".|Rồi hai cụ cười chung qua điện thoại hả?|Ừ. Tui đứng đó cũng cười theo.');

C('giao_mai', 'Việc này để mai tui làm nha, giờ sắp về rồi.|Ừ, mai đầu óc tươi làm cho lẹ.|Tui ghi giấy dán màn hình cho khỏi quên.');
C('giao_mai', 'Mới có việc mới nè {b}.|Giờ này rồi, mai hãy đụng tới.|Ừ, để nó ngủ một đêm cái đã.');
C('giao_mai', 'Tui coi trước việc mai một chút rồi về.|Coi thôi nha, đừng làm.|Coi bằng một mắt thôi.');
C('giao_mai', 'Sếp giao việc này, em để sáng mai làm được không?|Được chứ, về nghỉ đi.|Dạ, mai em làm đầu tiên.', { sep: 1 });
C('giao_trua', 'Có việc mới, ăn trưa xong tui làm.|Ăn trước đã, việc không nguội được đâu.|Cơm thì nguội. Nghe hợp lý.');
C('giao_trua', 'Tui nhận việc rồi, đợi hết giờ nghỉ nha.|Ừ, giờ này để cái bụng làm việc.|Bụng tui thì lúc nào cũng tăng ca.');

/* ================= GIỜ NÀO NÓI CHUYỆN NẤY =================
   Khung giờ cho từng loại chuyện (giờ trong game, 16.5 = 16 giờ 30). Cả cuộc trò chuyện phải nằm gọn trong khung. Loại không ghi ở đây thì lúc nào cũng hợp.
   Một đoạn riêng lẻ có thể ghi giờ của nó bằng tùy chọn gio. */
const SANG = [8.5, 11.7], CHIEU = [13.1, 16.7], GIO = {
  sang: [[7.8, 10.6]], sangtre: [[9.4, 11.2]], trua: [[11.3, 13]], ve: [[16.7, 18.4]], ot: [[18.4, 20.9]],
  ru_bong: [[14.2, 16.3]], ru_cafe: [[8.6, 10.8], [13.1, 15.8]], ru_lanh: [[9.5, 11.3], [13.6, 16.3]], ru_nuoc: [[9, 11.4], [13.3, 16.4]], ru_vuon: [[10, 11.6], [14, 16.6]],
  hoi: [[9.2, 11.7], [13.3, 16.7], [18.4, 20.6]], chung: [[8.8, 11.7], [13.2, 16.7], [18.4, 20.6]], dai: [[8.8, 11.9], [13.2, 16.7], [18.3, 20.8]], k: [[8.8, 11.9], [13.2, 16.7]],
  ranh: [[8.8, 11.4], [13.2, 16.2]], ranhhet: [[8.8, 11.4], [13.2, 16.2]], dua: [[8.8, 11.7], CHIEU], giao: [SANG, CHIEU, [18.2, 21]], giao_mai: [[16.6, 18.4]], giao_trua: [[11.5, 13.2]], nhan: [SANG, CHIEU], giay: [[8.8, 11.7], CHIEU],
  nong: [[13, 16]], mua: [[9.5, 11.8], CHIEU], meo: [CHIEU], met: [[9, 11.8], [13.2, 17]], buon: [[9, 11.8], [13.2, 17]], bongxong: [[14.2, 17.6]], loinhieu: [SANG, CHIEU], khachcho: [SANG, CHIEU], hetloi: [SANG, CHIEU], veo: [SANG, CHIEU], von: [SANG, CHIEU], het: [SANG, CHIEU], di: [SANG, CHIEU]
};
/* cuộc này bắt đầu bây giờ thì có trọn trong khung giờ không */
function hopGio(k, m) { const w = m.gio || GIO[k] || GIO[k.split('_')[0]] || (k.startsWith('sang') ? GIO.sang : null); if (!w) return true; const h = G.min / 60, x = h + m.l.length * 3.2 * NHIP * (G.speed || 1) / 60; return w.some(([a, b]) => h >= a && h < b && x <= b + .8); }

/* ================= MÁY CHẠY LỜI THOẠI ================= */
const hang = [], lanCuoi = {}, nhatKy = []; let nho = null, nghiNoi = 2, soiT = 0, soCuoc = 0, yen = 0, daNoi = []; // daNoi: id các đoạn đã nói, cũ trước mới sau, lưu chung với game
const trongPhong = a => a === S.sh ? !!a && a.st !== 'out' && a.st !== 'ra' : S.ag.includes(a) && a.st !== 'out' && a.st !== 'ra' && !a.bye && !a.lv, dangNoi = a => !!S.talk && S.talk.p.includes(a), nguoi = s => S.ag.find(a => a.s === s);
const ngayGio = () => G.day + G.min / 1440;
/* báo có chuyện để nói. uu = ưu tiên, het = số giây còn đáng nói, nguoi = số ngày chờ trước khi nói lại cùng lý do */
function noi(k, a, c = {}, uu = 1, het = 12, cho = 0) { const ma = c.ma || k; if (cho && lanCuoi[ma] && ngayGio() - lanCuoi[ma] < cho) return; if (hang.some(q => q.ma === ma)) return; hang.push({ k, a, c, uu, het, ma }); }
const kieu = id => !id ? '' : id[0] === 'h' ? 'h' : id.split(':')[1];
const vaoViec = (c, id) => { if (!id) return c; if (id[0] === 'h') c.j = jobOf(id); else c.p = prod(+id.split(':')[0].slice(1)); return c; };
function gan(a, l) { const s = a.s.job; return l.filter(b => b !== a).sort((x, y) => (Math.hypot(x.x - a.x, x.y - a.y) - (s && x.s.job === s ? 2.5 : 0)) - (Math.hypot(y.x - a.x, y.y - a.y) - (s && y.s.job === s ? 2.5 : 0))); }
function dien(t, c) {
  const p = c.p, j = c.j, n = { a: () => short(c.a.s), b: () => short(c.b.s), c: () => c.c ? short(c.c.s) : '', khach: () => j.khach, han: () => { const d = j.due - G.day; return j.nb ? 'cuối tháng' : d < 0 ? 'hôm trước' : d === 0 ? 'hôm nay' : d === 1 ? 'ngày mai' : `trong ${d} ngày nữa`; }, pt: () => c.pt, sp: () => p.ten, up: () => { const u = c.up || (p.v ? p.up : 'bản đầu tiên'); return u[0].toLowerCase() + u.slice(1); }, u: () => so(p.u), d: () => so(p.d || 0), ky: () => c.ky, n: () => c.n, viecb: () => { const q = jobName(c.b.s.job); return /^(Làm|Nâng|Sửa|Quảng|Chăm)/.test(q) && c.b.s.job[0] === 'p' ? q[0].toLowerCase() + q.slice(1) : 'việc bên ' + jobOf(c.b.s.job).khach; }, thu: dowVN, cty: () => c.cty, bai: () => BAI[M.bai % BAI.length].ten, an: () => c.an, an2: () => c.an2, ansang: () => c.ansang, nuoc: () => c.nuoc, hqua: () => T.dow() === 0 ? 'thứ Sáu' : 'hôm qua', khach2: () => c.khach2, ky2: () => c.ky2, conlai: () => 100 - c.pt, x: () => G.xung || 'mình', tp: () => c.tp, pban: () => c.pban, gia: () => c.gia };
  t = t.replace(/\[([^\]]*\/[^\]]*)\]/g, (m, q) => pick(q.split('/'))); t = t.replace(/\{(\w+)\}/g, (m, k) => n[k] ? n[k]() : m); return t.replace(/(^|[.?!] )(\p{Ll})/gu, (m, x, y) => x + y.toUpperCase());
}
/* chọn đoạn thoại hợp người, hợp cảnh; trả về null nếu không có ai để nói cùng */
function dung(q) {
  const co = S.ag.filter(trongPhong), rd = co.filter(b => b.st === 'desk' || b === q.a); if (!trongPhong(q.a)) return null;
  const ds = q.c.b ? (trongPhong(q.c.b) ? [q.c.b] : []) : gan(q.a, rd); if (!ds.length) return null;
  const bs = [ds[0]], sep = ds.find(b => b.s.boss), kh = ds.find(b => !b.s.boss); if (sep && sep !== ds[0] && !q.a.s.boss && R() < .4) bs.unshift(sep); if (kh && !bs.includes(kh)) bs.push(kh); // sếp không có câu nào hợp thì nói với đồng nghiệp
  for (const b of bs) {
    const an = pick(MON), c = { an, an2: pick(MON.filter(x => x !== an)), ansang: pick(MONSANG), nuoc: pick(NUOC), ...q.c, a: q.a, b, c: gan(q.a, rd).find(o => o !== b && !o.s.boss) }, o = c.j || c.p; if (o) c.pt = Math.round((1 - left(o.n) / o.tot) * 100);
    const l = (LOI[q.k] || []).filter(m => { if (m.bo) return false; const t = m.l.map(x => x[1]).join(' '); if (q.c.doan != null && m !== LOI[q.k][q.c.doan]) return false; if (m.toi ? !q.a.s.boss : m.sep ? !b.s.boss || q.a.s.boss : b.s.boss || q.a.s.boss) return false; // có sếp thì chỉ dùng câu viết riêng cho sếp
      if (q.a.s.boss && b.s.boss) return false; if (m.l.some(x => x[0] === 2) && !c.c) return false; if (m.roi && !(m.roi[1] === 'vuon' || coCho(m.roi[1]))) return false; return hopGio(q.k, m) && (!m.khi || m.khi(c)); });
    if (!l.length) continue; const moi = l.filter(m => !daNoi.includes(m.id)); if (!moi.length && Math.min(...l.map(m => daNoi.indexOf(m.id))) > daNoi.length - 30) continue; // mới nói gần đây thì thôi, im lặng cũng được
    const uuS = moi.filter(m => m.sep || m.toi), uu2 = uuS.length && R() < .4 ? uuS : moi, zz = uu2.filter(m => m.zz), tr = uu2.filter(m => m.tr), m = pick(tr.length && R() < .65 ? tr : zz.length && R() < .75 ? zz : uu2.length ? uu2 : [...l].sort((x, y) => daNoi.indexOf(x.id) - daNoi.indexOf(y.id)).slice(0, 1));
    return { m, c, ma: q.ma };
  } return null;
}
function moLoi(q) {
  const d = dung(q); if (!d) return false; const { m, c } = d; const i = daNoi.indexOf(m.id); if (i >= 0) daNoi.splice(i, 1); daNoi.push(m.id); if (daNoi.length > 1100) daNoi.shift(); lanCuoi[q.ma] = ngayGio(); if (q.c.ke) (G.tap || (G.tap = {}))[q.c.ke] = { i: q.c.doan + 1, d: G.day, s: c.a.s.id };
  const t = S.talk = { p: [c.a, c.b, ...(m.l.some(x => x[0] === 2) ? [c.c] : [])], l: m.l, c, i: 0, t: .25, m, k: q.k, xong: q.c.xong, cho: 0 };
  /* ở xa thì đi lại gần rồi mới nói */
  if (c.a.st === 'desk' && c.b.st === 'desk' && Math.hypot(c.a.x - c.b.x, c.a.y - c.b.y) > 3.1) { const s = seat(c.b), y = s[1] + (s[2] ? .45 : -.35); if (y > .3 && y < L().D - .2) { t.cho = 9; go(c.a, clamp(s[0] + .75, .3, L().W - .3), y, ['dung', s[2] ? 2 : 0, 30]); } } return true;
}
/* sếp không xưng tui với nhân viên */
const xungSep = t => t.replace(/(^|[^\p{L}])(T|t)ui(?![\p{L}])/gu, (m, a, b) => { const x = G.xung || 'mình'; return a + (b === 'T' ? x[0].toUpperCase() + x.slice(1) : x); });
function stepTalk(dt) {
  if (!dt) return; if ((soiT -= dt) <= 0) { soiT = .3; soi(); }
  for (const q of hang) q.het -= dt; for (let i = hang.length; i--;) if (hang[i].het <= 0) hang.splice(i, 1);
  const q = S.talk; if (!q) { if (S.gh) return; yen += dt; if ((nghiNoi -= dt) > 0 || !hang.length) return; hang.sort((a, b) => b.uu - a.uu); for (let i = 0; i < hang.length; i++) if (moLoi(hang[i])) { hang.splice(i, 1); return; } return; }
  const het = ok => { S.talk = null; nghiNoi = 4 + R() * 4; yen = 0; const a = q.c.a; if (a.st === 'dung') a.t = Math.min(a.t, ok ? .9 : .1); if (!ok) return; if (q.m.roi) { const w = q.p[q.m.roi[0]], sp = spots().find(z => z[2] === q.m.roi[1] && !(z[5] && z[5].by)); if (sp && (w.st === 'desk' || w.st === 'dung')) useSpot(w, sp); } if (q.xong) q.xong(); };
  if (q.p.some(a => !trongPhong(a))) return het(false);
  if (q.cho > 0) { q.cho -= dt; if (q.c.a.st === 'dung') q.cho = 0; else if (q.cho <= 0) return het(false); else return; }
  if ((q.t -= dt) > 0) return; if (q.i >= q.l.length) return het(true);
  const [w, m] = q.l[q.i++]; let t; try { t = dien(m, q.c); if (q.p[w].s.boss) t = xungSep(t); } catch (e) { return het(false); } speak(q.p[w], t); q.t = 1.7 + t.length * .055; nhatKy.push([G.day, G.min | 0, q.k, short(q.p[w].s), t, q.so || (q.so = ++soCuoc), q.p[w].s.look]); if (nhatKy.length > 160) nhatKy.shift(); hook.nk();
}
/* câu của người này còn hiện khi người kia đáp, để đọc liền mạch */
function speak(a, t) { for (const b of S.bub) if (b.a === a) b.l = 0; else b.l = Math.min(b.l, 3.4); S.bub.push({ a, t, l: 4.4 + t.length * .055 }); hook.bub(); }

/* Nhìn xem công ty vừa có gì đổi */
const chup = o => ({ g: G, day: G.day, done: G.done, stage: G.stage, von: G.von, ch: G.ch, am: G.money < 0, items: { ...G.items }, jobs: [...G.jobs], prods: G.prods.map(p => ({ p, v: p.v, up: p.up, loi: p.bug > ((o && o.prods.find(z => z.p === p) || {}).loi ? 24 : 32), cho: p.short > .5, moc: mocU(p.u) })), st: new Map(G.staff.map(s => [s, { job: s.job, met: s.en < 32, buon: s.mood < 36, pay: s.pay, kt: s.kt, tk: s.tk, kd: s.kd }])) });
const MOC = [100, 500, 1000, 5000, 10000, 50000, 100000, 500000, 1000000], mocU = u => MOC.filter(m => u >= m).length;
let doiViec = new Map(), ranhTu = new Map(), moiVao = new Set(), sangNoi = 0, raMat = null, luongVe = 0, qua = []; // qua: chuyện mấy hôm trước để sáng ra nhắc lại
function soi() {
  if (!playing || S.st < 0) return; if (!nho || nho.g !== G) { nho = chup(); daNoi = G.dn || (G.dn = []); for (const k in lanCuoi) delete lanCuoi[k]; qua = []; hang.length = 0; doiViec.clear(); ranhTu.clear(); moiVao.clear(); sangNoi = G.min > 540 ? G.day : 0; raMat = null; return; }
  const o = nho, h = G.min / 60, co = S.ag.filter(trongPhong), ngoi = co.filter(a => a.st === 'desk'), lam = h >= 8 && h < 11.7 || h >= 13.1 && h < 16.8, ai = l => pick(l.length ? l : ngoi.length ? ngoi : co);
  if (!co.length) return; nho = chup(o); // phòng trống thì để dành chuyện tới sáng
  /* chuyện lớn */
  for (const j of o.jobs) if (!G.jobs.includes(j)) { const w = [...o.st].filter(([s, q]) => q.job === 'h' + j.id).map(q => nguoi(q[0])).filter(Boolean), a = ai(w.filter(trongPhong)); if (G.done > o.done && !j.nb) qua.push({ d: G.day, k: 'xong', khach2: j.khach }); if (a) (j.nb ? j.xong : G.done > o.done) ? noi(j.nb ? 'xong_nb' : j.qn && j.qs / j.qn >= 6 && G.day <= j.due ? 'xong_khen' : G.day > j.due ? 'xong_tre' : 'xong', a, { j, b: w.find(q => q !== a && trongPhong(q)), ma: 'xong' + j.id }, 7, 16) : noi('traviec', a, { j }, 5); }
  for (const j of G.jobs) if (!o.jobs.includes(j) && !on('h' + j.id).length) { const a = ai([]); if (a) noi(j.nb ? 'nhan_nb' : 'nhan', a, { j }, 3, 8); }
  for (const p of G.prods) { const q = o.prods.find(z => z.p === p), w = S.ag.filter(a => trongPhong(a) && a.s.job && a.s.job.startsWith(`p${p.id}:`)), a = ai(w); if (!a) continue; if (!q) { noi('ytuong', a, { p }, 6, 16); continue; }
    if (p.v > q.v) { noi(q.v ? 'nangcap' : 'ramat', a, { p, up: q.up }, 9, 20); if (!q.v) raMat = { p, d: G.day }; } else if (mocU(p.u) > q.moc) noi('moc', a, { p, n: so(MOC[mocU(p.u) - 1]) }, 6, 70);
    const nay = nho.prods.find(z => z.p === p).loi; if (p.v && nay && !q.loi) noi('loinhieu', a, { p }, 4, 60, 3); if (p.v && q.loi && !nay) noi('hetloi', a, { p }, 3, 14, 3); if (p.short > .5 && !q.cho) noi('khachcho', a, { p }, 4, 60, 4); }
  for (const k in G.items) if (!o.items[k] && LOI['do_' + k]) { const a = ai([]); if (a) noi('do_' + k, a, {}, 6, 16); }
  if (G.stage > o.stage) { const a = ai([]) ; if (a) noi('nha', a, {}, 8, 40); } if (G.von > o.von) { const a = ai([]); if (a) noi('von', a, {}, 6, 30); } if (G.ch > o.ch && CHUONG[G.ch] && CHUONG[G.ch].ai === 'veo') { const a = ai([]); if (a) noi('veo', a, {}, 6, 30); }
  if (G.money < 0 && !o.am) { const a = ai([]); if (a) noi('het', a, {}, 3, 60, 5); }
  for (const [s] of o.st) if (!G.staff.includes(s)) { const a = ai([]); if (a) noi('di', a, { n: short(s) }, 7, 40); }
  /* từng người */
  for (const s of G.staff) {
    const q = o.st.get(s), a = nguoi(s); if (!q) { moiVao.add(s); qua.push({ d: G.day, k: 'moi', s }); continue; } for (const z of KS) if (s[z] > q[z]) qua.push({ d: G.day, k: 'up', s, ky2: KY[z].toLowerCase() }); if (!a) continue;
    if (s.job !== q.job && s.job) doiViec.set(s, .7); if (s.pay > q.pay) noi('luong', a, {}, 6);
    if (s.en < 32 && lam && a.st === 'desk') noi('met', a, { ma: 'met' + s.id }, 4, 8, 2); else if (s.mood < 36 && lam && a.st === 'desk') noi('buon', a, { ma: 'buon' + s.id }, 4, 8, 2);
    if (moiVao.has(s) && a.st === 'desk') { moiVao.delete(s); noi('moi', a, {}, 9, 20); }
    if (!s.job && lam && a.st === 'desk') { if (!ranhTu.has(s)) ranhTu.set(s, ngayGio()); else if ((ngayGio() - ranhTu.get(s)) * 1440 > 80) { const r = ngoi.some(b => b.s.job); if (!r) noi('ranhhet', a, {}, 2, 6, 1.5); else noi('ranh', a, { b: gan(a, ngoi).find(b => b.s.job), ma: 'ranh' }, 2, 6, .9); } } else if (s.job) ranhTu.delete(s);
  }
  for (const [s, t] of doiViec) { if (t > .3) { doiViec.set(s, t - .3); continue; } doiViec.delete(s); const a = nguoi(s), id = s.job; if (!id || !a) continue; const k = kieu(id), c = vaoViec({ ma: 'giao' }, id), o2 = c.j || c.p; if (!o2) continue; const can = k === 'loi' ? ['kt'] : k === 'qb' || k === 'cs' ? ['kd'] : KS.filter(z => o2.n[z] > 0), b = S.ag.find(z => z !== a && trongPhong(z) && z.s.job === id);
    const muon = !s.ot && h >= 16.7, an = h >= 11.6 && h < 13; if (muon || an) { noi(muon ? 'giao_mai' : 'giao_trua', a, c, 8, 8, .2); continue; }
    noi(can.length && Math.max(...can.map(z => s[z])) <= 2 ? 'giao_la' : b && LOI[`giao_${k}_cung`] ? `giao_${k}_cung` : 'giao_' + k, a, b && can.some(z => s[z] > 2) ? { ...c, b } : c, 8, 30); }
  if (h > 19 && h < 21) for (const a of ngoi) if (a.s.ot && !qua.some(z => z.k === 'ot' && z.d === G.day && z.s === a.s)) qua.push({ d: G.day, k: 'ot', s: a.s }); if (G.tra === G.day && !qua.some(z => z.k === 'tra' && z.d === G.day)) qua.push({ d: G.day, k: 'tra' }); if (qua.length > 40) qua.shift();
  soiTin(ngoi);
  /* theo giờ trong ngày */
  if (G.day !== o.day && T.dow() === 0) luongVe = G.day;
  if (sangNoi !== G.day && h > 7.8 && h < 10) { const toi = co.filter(z => z.st === 'di' && z.then[0] === 'desk' && !moiVao.has(z.s)), a = toi.length ? pick(toi) : null, cho = ngoi.filter(z => z !== a); if (a && cho.length && (R() < .25 || cho.length > 2 || h > 8.6)) { sangNoi = G.day; const b = gan(a, cho)[0], j = G.jobs.find(z => z.due === G.day), v = raMat && raMat.p.v && raMat.d === G.day - 1 && raMat.p, ds = [];
    if (j) ds.push(['sanghan', { b, j }]); if (v) ds.push(['sangra', { b, p: v }]); if (luongVe === G.day && G.money > 0) ds.push(['sangluong', { b }]); if (G.rain) ds.push(['sangmua', { b }]); if (T.dow() === 0) ds.push(['sang_t2', { b }], ['sang_t2', { b }]); if (T.dow() === 4) ds.push(['sang_t6', { b }]);
    for (const q of qua) if (q.d === G.day - 1) { const w = q.s && cho.find(z => z.s === q.s); if (q.s && !w) continue; ds.push(['sangqua_' + q.k, { b: w || b, khach2: q.khach2, ky2: q.ky2 }]); }
    const x = ds.length && R() < .68 ? pick(ds) : ['sang', { b }]; noi(x[0], a, { ...x[1], ma: 'sang' }, 5, 12); } }
  if (h > 9.4 && h < 10.2) { const a = co.find(z => z.s.tr === 'tre' && z.st === 'di' && z.then[0] === 'desk' && !z.s.boss); if (a && !moiVao.has(a.s)) noi('sangtre', a, {}, 4, 8, 2); }
  if (h > 11.45 && h < 11.95 && ngoi.length > 1) { const le = z => (z.s.id + G.day) % 2 && !G.rain, d = ngoi.filter(le), a = pick(d.length ? d : ngoi), b = d[1] ? gan(a, d)[0] : gan(a, ngoi)[0]; noi(!d.length ? 'trua_o' : d[1] ? 'trua_di' : 'trua_mua', a, { b, ma: 'trua' }, 4, 7, .7); }
  if (h > 16.9 && h < 17.6 && ngoi.length > 1) { const v = ngoi.filter(z => !z.s.ot), a = pick(v); if (a) { const cung = gan(a, v)[0], o2 = gan(a, ngoi)[0]; const xg = qua.find(z => z.k === 'xong' && z.d === G.day), ds = ['ve']; if (G.rain) ds.push('ve_mua', 've_mua'); if (T.dow() === 4) ds.push('ve_tuan', 've_tuan'); if (xg) ds.push('ve_xong'); if (G.staff.reduce((t, z) => t + z.en, 0) / G.staff.length < 48) ds.push('ve_met'); noi(cung ? pick(ds) : 've_ot', a, { b: cung || o2, khach2: xg && xg.khach2, ma: 've' }, 4, 7, .7); } }
  if (h > 18.6 && h < 20) { const l = ngoi.filter(z => z.s.ot), a = pick(l); if (l.length > 1) noi('ot', a, { b: gan(a, l)[0] }, 3, 8, .7); }
  /* lâu lâu có người rủ đặt nước */
  if (lam && ngoi.length > 1 && !S.gh && G.speed < 3 && (h > 8.8 && h < 9.4 || h > 13.2 && h < 14.2) && G.tra !== G.day && G.day - (G.gn ?? -1) > 1 && R() < .06) noi('dat_nuoc', pick(ngoi), { xong: () => { G.gn = G.day; giaoNuoc(0); } }, 4, 12, 1.5);
  /* phòng yên được một lúc thì có người kể chuyện */
  if (yen > 9 && !hang.length && !S.talk && ngoi.length > 1 && (lam || h > 18.6 && h < 20.4)) { if (!(lam && R() < .15 && keTiep(ngoi))) noi(R() < .5 ? 'dua' : 'dai', pick(ngoi), {}, 1, 4, .2); }
  if (!lam || !ngoi.length) return;
  if (G.rain && h > 10) noi('mua', pick(ngoi), {}, 1, 6, 1.5); if (!G.items.quat && !G.rain && h > 13.3 && h < 15.5) noi('nong', pick(ngoi), {}, 1, 6, 9); if (G.flags.meo && G.min >= 900) { const a = ngoi.find(z => z.i === 0); if (a) noi('meo', a, {}, 1, 6, 3); }
  if (R() < .1) noi('dua', pick(ngoi), {}, 3, 9, .3);
  if (R() < .035) { const a = pick(ngoi), b = a.s.job && ngoi.find(z => z !== a && z.s.job === a.s.job), k = 'chung_' + kieu(a.s.job); if (b && LOI[k]) noi(k, a, vaoViec({ b, ma: 'chung' }, a.s.job), 2, 6, .28); }
}
/* chuyện nhiều kỳ: G.tap[tên chuyện] = { i: kỳ kế, d: ngày kể gần nhất, s: người kể } */
function keTiep(ngoi) {
  const t = G.tap || (G.tap = {}); if (KY_CHUYEN.some(k => t[k] && t[k].d === G.day)) return false;
  const dang = KY_CHUYEN.filter(k => t[k] && t[k].i < LOI[k].length), moi = KY_CHUYEN.filter(k => !t[k]), l = dang.filter(k => G.day - t[k].d >= 3); if (dang.length < 2 && moi.length && !dang.some(k => G.day - t[k].d < 2)) l.push(moi[0]); if (!l.length) return false;
  const k = pick(l), q = t[k], cu = q && G.staff.find(s => s.id === q.s), a = cu ? ngoi.find(z => z.s === cu) : pick(ngoi.filter(z => !Object.values(t).some(x => x.s === z.s.id)).concat(ngoi.length < 3 ? ngoi : [])); if (!a) return false;
  noi(k, a, { doan: q ? q.i : 0, ke: k }, 2, 8); return true;
}
/* có lý do gì để ghé bàn b không */
function hoiTham(a) { const l = S.ag.filter(b => b !== a && b.st === 'desk' && b.s.job && b.s.job !== a.s.job); if (!l.length) return false; const b = pick(l), k = 'hoi_' + kieu(b.s.job); if (!LOI[k]) return false; noi(k, a, vaoViec({ b, ma: 'hoi' }, b.s.job), 3, 5, .28); return true; }
hook.sau = (id, i, s) => { const k = `ev_${id}${i}`; if (!LOI[k]) return; const a = (s && nguoi(s)) || pick(S.ag.filter(trongPhong)); if (a) noi(k, a, {}, 8, 25); };

/* --- bấm vào một người: họ nói đúng tình trạng của mình --- */
const TAM = {
  nghi: ['Em đang nghỉ bữa nay, mai em vô lại nha sếp.'], met: ['Em đuối quá sếp, cho em nghỉ một bữa là em tươi lại liền.', 'Mắt em mở mà não chưa mở. Chắc em cần nghỉ.'],
  buon: ['Dạo này em hơi xìu. Cho em làm việc nhẹ vài bữa nha sếp.', 'Em nhớ nhà. Chắc chiều em gọi cho mẹ.'], ranh: ['Em đang rảnh nè sếp, giao em việc gì đi.', 'Em làm lốp dự phòng nãy giờ, cho em đá chính nha sếp.'],
  ot: ['Em ở lại làm nốt, xong là em về liền, sếp đừng lo.'],
  h: ['Việc bên {khach} được {pt}% rồi sếp, hẹn giao {han}.', 'Khách {khach} dễ thương lắm sếp. Em làm được {pt}% rồi.'], xay: ['Em đang làm {up} cho {sp}, được {pt}% rồi sếp.', '{sp} được {pt}% rồi. Em muốn làm kỹ cho người ta dễ xài.'],
  loi: ['Em đang rượt mấy con lỗi của {sp}. Bớt dần rồi sếp.', 'Có lỗi chỉ hiện lúc em không nhìn. Khá niche, mà em bắt được.'], qb: ['Em đang kể cho người ta nghe về {sp}. Kể thiệt thôi, không nói quá.', '{sp} đang có {u} người dùng đó sếp.'], cs: ['Em đang trả lời khách của {sp}. Có người nhắn cảm ơn dễ thương lắm.']
}, TAMSEP = { nghi: ['Bữa nay mình cho mình nghỉ. Sếp cũng cần ngủ.'], met: ['Mình đuối rồi, chắc nên nghỉ một bữa.'], buon: ['Có lúc cũng thấy nản. Mà quay qua thấy mọi người còn ngồi đây, lại làm tiếp.'], ranh: ['Mình đang trống tay, vô phụ việc nào được đây.'], ot: ['Ở lại thêm chút, thành phố giờ này yên.'], h: ['Mình đang làm cho {khach}, được {pt}%, hẹn giao {han}.'], xay: ['Đang làm {up} cho {sp}, được {pt}% rồi.'], loi: ['Mình đang dọn lỗi cho {sp}.'], qb: ['Mình đang đi kể về {sp} cho từng người.'], cs: ['Mình muốn tự trả lời khách của {sp}, để biết họ cần gì.'] };
function tamSu(s) { const k = s.off >= G.day ? 'nghi' : s.en < 32 ? 'met' : s.mood < 36 ? 'buon' : !s.job ? 'ranh' : s.ot && G.min >= 1080 ? 'ot' : kieu(s.job), c = vaoViec({}, s.job), o = c.j || c.p; if (o) c.pt = Math.round((1 - left(o.n) / o.tot) * 100); return dien(pick((s.boss ? TAMSEP : TAM)[k] || TAM.ranh), c); }
