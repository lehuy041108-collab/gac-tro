'use strict';
/* LỜI THOẠI PHẦN BA: CỢT NHẢ KIỂU GEN Z.
   Vẫn theo luật cũ: có lý do mới nói, câu sau đáp câu trước. Khác ở giọng: trêu nhau, nói quá, tự dìm, trả lời tỉnh bơ. Trêu việc và trêu mình, không chê ngoại hình, không chửi.
   Với sếp thì cợt mà vẫn dạ và xưng em. zz: đoạn cợt nhả, máy chọn thoại ưu tiên các đoạn này. */
const Z = (k, l, o) => C(k, l, { zz: 1, ...o }), ZX = (k, l, o) => Z(k, l, { sep: 1, ...o }), ZY = (k, l, o) => Z(k, l, { toi: 1, ...o });

/* ---------- đầu ngày ---------- */
Z('sang', 'Alo alo, nhân vật chính tới rồi đây.|Phim này nhân vật chính đi trễ hai phút hả?|Người ta gọi là xuất hiện đúng cao trào.');
Z('sang', 'Tui tới rồi, mọi người khỏi vỗ tay.|Có ai vỗ đâu.|Thì tui nói khỏi mà.');
Z('sang', 'Chào {b}. Hồn tui còn nằm ở nhà, xác tới trước chấm công.|Chừng nào hồn tới?|Nó bắt xe buýt, chắc trưa.');
Z('sang', 'Sáng nay tui dậy sớm, tập thể dục, uống nước chanh.|Thiệt hả?|Không, tui kể giấc mơ.');
Z('sang', '{b} ăn sáng chưa?|Rồi, ăn hành.|Ai cho ăn?|Cái báo thức.');
Z('sang', 'Ủa {b} tới sớm vậy, bị nhà đuổi hả?|Tới sớm để được khen.|Rồi có ai khen chưa?|Chưa, đang chờ {a} nè.');
Z('sang', 'Bữa nay tui quyết định làm người lớn.|Được bao lâu rồi?|Từ đầu hẻm vô tới đây.|Kỷ lục mới luôn.');
Z('sang', 'Chào buổi sáng, bữa nay nhìn {b} sáng sủa ghê.|Muốn mượn tiền hả?|Chưa kịp mở miệng luôn á.');
ZX('sang', 'Dạ chào sếp, em tới rồi, công ty mình được cứu rồi.|Ai cứu ai?|Dạ em cứu cái ghế, nó nhớ em cả đêm.');
ZX('sang', 'Chào sếp! Bữa nay em tràn đầy năng lượng.|Thiệt không đó?|Dạ tràn hết ra ngoài đường rồi, giờ còn chút đỉnh.');
ZY('sang', 'Chào em, bữa nay khỏe không?|Dạ khỏe, khỏe như gói mì chưa trụng.|Là sao?|Dạ là cứng, khô, chờ nước sôi.');
ZY('sang', 'Tới sớm vậy, có âm mưu gì không?|Dạ em tới giành chỗ gần ổ điện thôi sếp.|Âm mưu nhỏ xíu.');
Z('sang_t2', 'Thứ Hai rồi, tui xin phép xỉu ngang.|Xỉu xong nhớ dậy làm nha.|Xỉu có lịch trình mà.');
Z('sang_t2', '{b} ơi, cuối tuần đi đâu mất tiêu rồi?|Nó mới bước qua cửa sổ đó.|Kêu nó quay lại, tui chưa nói lời chia tay.');
ZX('sang_t2', 'Sếp ơi, em yêu thứ Hai lắm.|Sao tự nhiên yêu?|Dạ em đang tự thao túng tâm lý, sếp đừng phá.');
Z('sang_t6', 'Thứ Sáu rồi {b} ơi, tui thấy ánh sáng cuối đường hầm.|Đó là cái màn hình.|Đừng phá không khí.');
ZX('sang_t6', 'Dạ thứ Sáu rồi, em xin phép vui trước giờ quy định.|Vui mấy phần trăm?|Dạ chín chục, chừa mười phần để làm việc.');
Z('sangtre', 'Ủa mọi người làm gì tới sớm dữ vậy?|Có {a} tới trễ thì có.|Góc nhìn thôi, đừng phán xét.');
Z('sangtre', 'Tui kẹt xe.|Nhà {a} đi bộ tới mà.|Thì kẹt trong giấc ngủ, đông lắm.');
ZX('sangtre', 'Dạ sếp, em tới trễ là có lý do.|Lý do gì?|Dạ em đang nghĩ, sếp cho em xin năm phút.');
Z('sangmua', 'Mưa vầy mà vẫn đi làm, tui tự nể tui.|Ai cũng đi làm mà.|Nhưng tui đi có kịch tính hơn.');
Z('sangmua', 'Tóc tui dính mưa nhìn sao {b}?|Giống sợi mì mới vớt.|Mì ngon không?|Mì còn sống.');
ZX('sangmua', 'Sếp ơi, em lội mưa tới đây vì đam mê.|Đam mê gì?|Dạ đam mê bữa nay có chấm công.');
Z('sanghan', 'Bữa nay giao bên {khach} đó, {b} tâm lý vững chưa?|Vững như cái ghế gãy một chân.|Vậy để tui làm cục gạch kê.');
Z('sangluong', 'Lương về rồi, tui giàu được đúng bốn phút.|Phút thứ năm sao?|Tiền trọ tới đón nó đi.', { khi: c => !c.a.s.boss });
Z('sangluong', 'Có lương rồi, bữa nay {b} đừng nói chuyện với người nghèo nữa.|Vậy giờ tui nói chuyện với ai?|Với tui, tới chiều.', { khi: c => !c.a.s.boss });
ZX('sangluong', 'Dạ em nhận lương rồi, em thấy yêu công ty ghê.|Hôm qua không yêu hả?|Dạ yêu, mà yêu chay.');
Z('sangra', '{u} người dùng {sp} rồi, tui sắp nổi tiếng.|Ai biết {a} là ai đâu.|Nổi tiếng trong âm thầm, sang lắm.');
Z('sangqua_xong', 'Hôm qua giao xong {khach2}, tối tui ngủ như người có tiền.|Người có tiền ngủ sao?|Không biết, tui đoán.');
ZX('sangqua_ot', 'Sếp ơi, hôm qua em ở lại trễ, giờ mắt em một bên mở một bên họp kín.|Trưa ngủ bù đi em.|Dạ, bên họp kín vừa biểu quyết đồng ý.');

/* ---------- giao việc ---------- */
Z('giao_h', 'Tui nhận bên {khach} nha, ai cũng khỏi cản.|Có ai cản đâu.|Cản một tiếng cho tui có khí thế coi.|...Thôi đừng mà.|Muộn rồi!');
Z('giao_h', 'Bên {khach} vô tay tui là xong.|Xong kiểu nào?|Để tui đọc đề cái đã rồi tui báo.');
Z('giao_h', 'Việc {khach} hẹn {han}. Dễ ẹc.|{a} đọc mô tả chưa?|Chưa, tại vậy nên nó mới dễ.');
ZX('giao_h', 'Dạ việc {khach} sếp giao đúng người rồi đó.|Tự tin dữ ha.|Dạ tự tin trước, kỹ năng nó chạy theo sau.');
ZX('giao_h', 'Sếp ơi em nhận việc {khach}, sếp ngủ ngon đi.|Đang giữa ban ngày mà em.|Dạ thì ngủ trưa.');
ZY('giao_h', 'Bên {khach} để {x} làm.|Dạ, sếp cần cổ động viên không?|Biết làm gì?|Dạ la "sếp ơi cố lên" với ăn bánh.');
Z('giao_h_cung', 'Viện binh tới rồi đây {b}!|Đâu, mấy người?|Một. Mà một này bằng một rưỡi.');
Z('giao_h_cung', 'Tui vô phụ {b} việc {khach} nè, làm được {pt}% rồi hả?|Ừ, phần khó để dành cho {a} đó.|Tình đồng nghiệp ấm muốn phỏng luôn.');
ZX('giao_h_cung', 'Dạ em vô phụ sếp, sếp đừng khóc nữa.|Ai khóc?|Dạ em nói phòng hờ.');
Z('giao_xay', 'Tui qua làm {sp} đây. Tránh ra cho thiên tài làm việc.|Thiên tài quên cắm sạc kìa.|Thiên tài nào cũng có tật.');
Z('giao_xay', 'Bữa nay tui nấu món {up}.|Nấu được không đó?|Để coi, chín thì khen, khê thì nói tại bếp.');
ZX('giao_xay', 'Dạ em qua làm {sp}, sếp chờ em tỏa sáng nha.|Tỏa vừa thôi, tiền điện mắc.|Dạ, vậy em lập lòe.');
Z('giao_xay_cung', '{b} nhích qua, cho nhân tài ngồi ké.|Nhân tài nào, đâu?|Đừng nhìn ra sau lưng tui nữa, là tui đó.');
Z('giao_xay_cung', 'Tui phụ {b} làm {sp}. Song kiếm hợp bích.|Kiếm tui cùn rồi.|Kiếm tui bằng nhựa. Hợp.');
Z('giao_loi', 'Mấy con lỗi {sp} nghe đây, tui tới công chuyện với tụi bây.|Nó có tai đâu mà nghe.|Hù trước cho nó xuống tinh thần.');
Z('giao_loi', 'Tui đi bắt lỗi nha. Nếu tui không trở về...|Bàn cách có một mét.|Thì nhớ đem cơm qua.');
ZX('giao_loi', 'Dạ em đi bắt lỗi {sp}, em hứa không nuôi thêm con nào.|Bữa trước cũng hứa vậy đó.|Dạ bữa trước là nó tự sinh.');
Z('giao_loi_cung', 'Nghe nói bên này có hội chợ lỗi hả {b}?|Ừ, vô cửa tự do, con nào cũng khuyến mãi.|Cho tui đăng ký vé tháng.');
Z('giao_qb', 'Tui đi quảng bá {sp} đây, kỹ năng chính là mặt dày.|Dày cỡ nào?|Chống nước, chống sốc, chống bị seen.');
ZX('giao_qb', 'Dạ em đi quảng bá {sp}, người đầu tiên là mẹ em.|Mẹ em cài rồi mà.|Dạ em kêu mẹ gỡ ra cài lại cho có không khí.');
Z('giao_qb_cung', '{b} viết bài, tui vô bình luận "hay quá shop ơi".|Vậy lộ liễu quá.|Tui đổi giọng: "tui là người lạ, hay quá shop ơi".|Thôi, tắt máy đi.');
Z('giao_cs', 'Tui qua trả lời khách. Bật chế độ dịu kha.|Chế độ đó xài được bao lâu?|Tới khi có người hỏi "sao app không tự chạy".');
ZX('giao_cs', 'Dạ em qua chăm khách, em sẽ dịu dàng như nước.|Nước gì?|Dạ nước đá.|Ấm lên chút giùm {x}.');
Z('giao_cs_cung', 'Tui qua phụ {b} trả lời khách nè.|Có một chú gửi mười hai tin nhắn thoại đó.|Tự nhiên bàn tui kêu tui về.|Đứng lại!');
Z('giao_la', 'Việc này tui có biết làm đâu ta.|Vậy sao nãy gật đầu?|Tui gật theo nhạc.');
Z('giao_la', 'Tui chưa làm cái này bao giờ, mà tui có niềm tin.|Tin vô đâu?|Tin vô {b}. {b} chỉ tui đi.');
ZX('giao_la', 'Sếp ơi, việc này ngoài vùng phủ sóng của em.|Thì ráng bắt sóng.|Dạ, em đang giơ hai tay lên trời nè.');
ZY('giao_la', 'Việc này {x} làm lần đầu đó nha.|Dạ, để em quay lại làm kỷ niệm.|Quay làm gì?|Dạ để tuyển người mới coi, cho họ có niềm tin.');
Z('nhan', 'Có việc của {khach} mới về kìa, ai làm?|Sao {a} nhìn tui?|Tui nhìn cái tường, {b} ngồi chắn thôi.');
ZX('nhan', 'Sếp nhận thêm bên {khach} hả? Dạ vui quá.|Sao mặt em không vui?|Dạ mặt em cập nhật chậm.');
ZX('giao_mai', 'Dạ việc này để mai nha sếp, giờ não em đóng cửa rồi.|Mấy giờ mở lại?|Dạ tám giờ sáng, có ly cà phê thì sớm hơn.');
Z('giao_mai', 'Việc tới giờ này thì chỉ có một cách giải quyết.|Cách gì?|Nhìn nó, gật đầu, rồi đi về.');
Z('giao_trua', 'Việc mới tới ngay giờ ăn, không tôn trọng cái bụng gì hết.|Bụng {a} nói gì?|Nó nói nó sẽ kiện.');

/* ---------- giao xong, sản phẩm ---------- */
Z('xong', 'Xong bên {khach}! Mời cả phòng đứng dậy.|Chi vậy?|Đứng cho đỡ mỏi, chứ tui đâu dám đòi vỗ tay.');
Z('xong', 'Giao xong {khach}, tui thấy mình lớn thêm một tuổi.|Lớn hay già?|Đừng hỏi chi tiết.');
ZX('xong', 'Báo cáo sếp, {khach} đã bị khuất phục.|Người ta là khách mà em.|Dạ khuất phục bằng sự dễ thương.');
ZX('xong', 'Dạ giao xong {khach} rồi, sếp có gì muốn nói với em không?|Giỏi lắm.|Dạ còn gì nữa không, kiểu có số không phía sau á.|Tính sau nha.');
Z('xong_khen', '{khach} khen kìa! Tui xin phép tự cao tới giờ về.|Mới được khen có một câu.|Tui biết tiết kiệm, một câu xài cả tuần.');
ZX('xong_khen', 'Sếp ơi {khach} khen, em chụp màn hình in ra lồng kiếng rồi.|Nhanh vậy?|Dạ khung có sẵn, em chờ hai tháng rồi.');
Z('xong_tre', 'Giao trễ mà {khach} không la, tui càng thấy có lỗi.|Vậy muốn bị la không?|Không, có lỗi trong im lặng được rồi.');
Z('ytuong', 'Làm {sp} hả? Nghe điên ghê, cho tui vô.|Sao dễ vậy?|Người bình thường ai vô công ty này.');
ZX('ytuong', 'Sếp nghĩ ra {sp} lúc mấy giờ vậy?|Hai giờ sáng.|Dạ hèn chi, ý tưởng có mùi thiếu ngủ mà hay.');
Z('ramat', '{sp} ra mắt rồi, {u} người vô! Tui khóc đây.|Khóc thiệt hả?|Khóc nháp trước, chiều khóc bản chính.');
ZX('ramat', 'Sếp ơi {sp} lên rồi, em run tay bấm mời luôn người yêu cũ.|Rồi họ có vô không?|Dạ có, còn chấm bốn sao.|Trừ một sao vì gì?|Dạ vì em.');
Z('nangcap', '{sp} bản mới có {up}, xịn chưa?|Xịn. Ai làm vậy?|Người đang chờ {b} khen nè.');
Z('moc', '{n} người dùng {sp} rồi, tui phải tập ký tên.|Ai xin chữ ký {a}?|Cô bán bánh mì, để ghi nợ.');
ZX('moc', '{sp} có {n} người rồi sếp, mình giàu chưa?|Chưa.|Dạ vậy mình nổi tiếng nghèo.');
Z('loinhieu', '{sp} lỗi tới mức lỗi này né lỗi kia để chạy.|Vậy là nó chạy được đó.|Đừng động vô, nó đang giữ thăng bằng.|Vẫn phải sửa nha, hỏi sếp chia người thôi.');
ZX('loinhieu', 'Sếp ơi, {sp} hết cứu... dạ còn cứu được, em nói lộn.|Cứu bằng cách nào?|Dạ cho thêm người qua sửa, với một ly trà sữa.');
Z('hetloi', '{sp} hết lỗi rồi, tự nhiên tui thấy trống vắng.|Muốn có lại không?|Dạ thôi, tui move on rồi.');
Z('khachcho', 'Khách {sp} nhắn "alo" chín lần rồi kìa.|Mình trả lời chưa?|Chưa, tui sợ nhắn lại "alo" là thành điện thoại luôn.|Vô trả lời lẹ đi trời!');
Z('traviec', 'Trả lại việc {khach} rồi hả? Tui tính làm mà.|Tính từ hồi nào?|Từ lúc biết là khỏi làm.');

/* ---------- hỏi thăm, làm chung ---------- */
Z('hoi_h', '{b} ơi, việc {khach} tới đâu rồi?|{pt}%.|Hỏi cho có tình cảm thôi chứ tui không phụ đâu nha.|Biết mà, cảm ơn tình cảm.');
Z('hoi_h', 'Cho tui coi bài {khach} chút.|Coi xong nhớ khen.|Chưa coi đã phải khen hả?|Khen trước, coi sau, quy trình.');
ZY('hoi_h', 'Việc {khach} sao rồi em?|Dạ {pt}% rồi, sếp hỏi nữa là nó tuột xuống đó.|Rồi rồi, {x} im.');
ZY('hoi_h', '{x} hỏi thăm chút, có áp lực không em?|Dạ không, áp lực nó đi ngang thấy em cợt nhả quá nên nó đi luôn.|Vậy {khach} được mấy phần rồi?|Dạ {pt}%. Thấy chưa, em cợt mà em làm.');
Z('hoi_xay', '{sp} sao rồi {b}, sống không?|Sống, {pt}% rồi.|Nó sống hay {b} sống?|Hai đứa dựa nhau.');
Z('hoi_xay', '{b} làm {up} nhìn chuyên nghiệp dữ.|Thiệt hả?|Thiệt, nhất là cái mặt nhăn.');
ZY('hoi_xay', '{sp} chừng nào xong vậy em?|Dạ sắp.|Sắp là chừng nào?|Dạ là một trạng thái tinh thần đó sếp.');
Z('hoi_loi', '{b} bắt được mấy con rồi?|Ba con. Mà nó đẻ bốn.|Vậy là lỗ một con.');
ZY('hoi_loi', 'Lỗi {sp} sửa tới đâu rồi?|Dạ em với nó đang trong giai đoạn tìm hiểu.|Đừng tìm hiểu lâu quá nha.|Dạ, nó red flag lắm, em chia tay liền.');
Z('hoi_qb', 'Quảng bá {sp} sao rồi {b}?|Tui đăng bài, có người thả haha.|Bài vui hả?|Không, bài nghiêm túc.');
Z('hoi_cs', 'Khách {sp} bữa nay hiền không {b}?|Hiền. Có người mắng tui mà mắng có vần.|Vậy là khách có học thức.');
ZY('hoi_cs', 'Khách nói gì mà em ngồi thở vậy?|Dạ khách hỏi "app này xài sao", em hỏi "anh kẹt chỗ nào", khách nói "chỗ mở điện thoại".|Rồi em làm sao?|Dạ em chỉ, từ đầu, bằng tình thương.');
Z('chung_h', '{khach} kêu sửa cho nó "sang hơn chút".|Sang cỡ nào?|Tui thêm khoảng trắng. Trống rỗng là sang.|Giống ví tui, sang quá trời.');
Z('chung_h', '{b}, khách {khach} gửi file "ban cuoi".|Rồi xong luôn hả?|Chưa, ngay sau đó là "ban cuoi that", "ban cuoi that 2".|Thôi, tui đi uống nước.');
ZX('chung_h', 'Sếp ơi, chỗ này của {khach} em làm có hồn chưa?|Có rồi, mà hồn hơi buồn.|Dạ tại em làm lúc chưa ăn sáng.');
Z('chung_xay', 'Cái nút này tui dời qua trái một chút, đời nó sang trang.|Dời lại đi, lệch rồi.|{b} không hiểu nghệ thuật.|Người dùng cũng không hiểu đâu.');
Z('chung_xay', '{b}, sao đoạn này nó chạy được vậy?|Tui không biết, tưởng {a} viết.|Tui tưởng {b} viết.|Thôi đừng nhìn nó nữa, nó ngại.');
ZY('chung_xay', 'Chỗ này của {sp} ai làm mà lạ vậy?|Dạ nếu sếp thích thì em làm.|Nếu không thích?|Dạ thì gió làm.');
Z('chung_loi', 'Tui sửa xong lỗi này rồi nè {b}!|Ủa, giờ cái khác hư luôn.|Tui chỉ hứa sửa lỗi này thôi mà.');
Z('chung_loi', '{b} giải thích lỗi này cho tui nghe đi.|Được. Đầu tiên là... khoan.|Khoan gì?|Tui vừa giải thích vừa hết hiểu luôn.');
ZX('chung_loi', 'Dạ sếp, em khoanh vùng được nghi phạm rồi.|Ai?|Dạ em, hôm thứ Ba, lúc bốn giờ chiều.|Khai báo thành khẩn vậy là được rồi.');
Z('chung_qb', 'Tui viết "sản phẩm cứu rỗi đời bạn" được không?|Nó là app mà {a}.|Vậy "cứu rỗi nhẹ".');
Z('chung_cs', 'Có khách hỏi mình là người hay máy.|{a} trả lời sao?|Tui nói máy không biết đói, mà em đang đói.');

/* ---------- rảnh, mệt, buồn: cợt nhưng thương ---------- */
Z('ranh', '{b} ơi, tui rảnh tới mức đếm xong gạch rồi.|Được bao nhiêu viên?|Quên rồi. Đếm lại, vui ghê.', { khi: c => c.b.s.job });
Z('ranh', 'Tui ngồi đây đẹp thôi được không {b}?|Được, mà ngồi xích ra, che màn hình tui.|Cái đẹp luôn bị xua đuổi.', { khi: c => c.b.s.job });
ZX('ranh', 'Sếp ơi, em đang rảnh, em thấy tội lỗi mà cũng thấy thích.|Phần nào nhiều hơn?|Dạ sếp giao việc đi, chứ em nói ra là mất lòng.');
Z('ranhhet', 'Cả phòng không ai làm gì, giống tiệc trà ghê.|Thiếu trà.|Vậy giống phòng chờ bến xe.|Chờ sếp gọi số nè.');
Z('met', '1>Ủa alo, {a} còn đó không?|0>Còn cái vỏ. Phần nhân đi mất tiêu rồi.|1>Đi uống nước đi, tui giữ vỏ cho.', { roi: [0, 'nuoc'], khi: () => coCho('nuoc') });
Z('met', '1>{a} ngủ hả?|0>Tui đang nhắm mắt lắng nghe.|1>Lắng nghe mà chảy nước miếng.|0>Tại câu chuyện hấp dẫn.');
ZX('met', 'Sếp ơi, em hết pin mà quên đem sạc.|Sạc của em là gì?|Dạ giường.|Vậy mai ở nhà mà sạc cho đầy nha.');
Z('buon', '1>{a} sao mặt như đĩa bánh ướt vậy?|0>Tui đang xìu.|1>Xìu thì tui xìu chung cho vui, chừa chỗ cho tui.|0>Ngồi xuống đi. Tự nhiên đỡ xìu rồi.');
Z('buon', '1>Bữa nay ai chọc {a} buồn, nói tui nghe.|0>Đời.|1>Đời ở đâu, tui ra nói chuyện với nó.|0>Thôi, có {b} dọa giùm là được rồi.');
ZY('buon', 'Sao mặt em chù ụ vậy?|Dạ em buồn mà không biết buồn gì, lãng phí ghê sếp.|Vậy ra ngoài ăn chè, buồn có lý do hơn.|Dạ, buồn vì hết chè thì em chịu.');

/* ---------- tay nghề, tiền, người mới ---------- */
Z('up', 'Tui lên trình {ky} rồi đó, {b} muốn xin chữ ký thì xếp hàng.|Hàng đâu?|{b} là người đầu tiên, vinh dự chưa.');
ZX('up', 'Sếp ơi em giỏi {ky} hơn rồi, em xin phép khiêm tốn.|Ừ, khiêm tốn đi.|Dạ khiêm tốn mà cả phòng phải biết.');
Z('thuong', 'Tui được thưởng! Từ giờ xin gọi tui bằng họ tên đầy đủ.|Rồi bao nước không?|Thôi gọi tên thường được rồi.');
ZX('thuong', 'Dạ sếp thưởng em nhiều vầy, em tưởng sếp sắp nhờ gì.|Có nhờ gì đâu.|Dạ sếp nói vậy em càng hồi hộp.');
ZX('luong', 'Sếp tăng lương cho em, em hứa sẽ cợt nhả ít lại.|Thiệt không?|Dạ ít lại, từ năm phút một lần xuống sáu phút.');
Z('luong', 'Lương tăng rồi, {b} đừng nhìn tui bằng ánh mắt đó.|Ánh mắt gì?|Ánh mắt đòi chè.|Chè ba màu nha.');
Z('moi', 'Chào cả nhà, mình là {a}, mình hướng nội lắm.|Yên tâm, ở đây ba bữa là hướng ngoài đường luôn.|Dạ... mình thấy hơi lo.|Lo đúng rồi đó, chào mừng nha.');
ZX('moi', 'Dạ em chào sếp, em là {a}, điểm mạnh của em là vui.|Còn điểm yếu?|Dạ vui quá.');
Z('di', '{n} nghỉ rồi, giờ ai cười mấy câu nhạt của tui đây.|Hồi đó {n} cũng có cười đâu.|Mà {n} im lặng có thiện chí.|Để tui nhắn {n} về ăn trưa, {a} kể tiếp.');
Z('tra', 'Trà sữa của sếp! Tui rút lại hết mấy câu hồi sáng.|Hồi sáng {a} nói gì?|Không có gì, rút lại rồi mà.', { gio: [[9, 16.5]] });
ZX('tra', 'Dạ sếp đãi trà sữa, sếp là đẹp nhất phòng.|Mới hôm qua em nói ai cũng đẹp mà.|Dạ hôm qua chưa có trân châu.', { gio: [[8, 16.5]] });
Z('het', 'Két âm rồi {b} ơi, mình nghèo có tổ chức.|Vậy giờ làm sao?|Làm việc. Cợt nhả là phụ, trả tiền trọ là chính.');
Z('von', 'Có vốn rồi! Tui đi mua cái ghế có lưng.|Vốn để làm sản phẩm mà.|Lưng tui là hạ tầng.');
Z('veo', 'Bên Vèo lại nhái app mình kìa.|Nhái luôn mấy cái lỗi không?|Có, y chang. Tôn trọng sự tỉ mỉ.');

/* ---------- ăn trưa, nghỉ, chơi ---------- */
Z('trua_di', 'Ăn gì {b}? Đừng nói "gì cũng được".|Vậy "sao cũng được".|Chơi vậy ai chơi lại.|Rồi, ăn {an}, tui bị ép cung.');
Z('trua_di', 'Đi ăn {an} đi {b}, tui bao.|Thiệt hả?|Tui bao vui, tiền ai nấy trả.');
Z('trua_di', '{b} ơi, bụng tui gọi điện lần ba rồi.|Bắt máy đi.|Nó kêu "ăn {an}", rồi cúp máy.|Đi lẹ, nó giận đó.');
Z('trua_o', 'Trưa nay {b} ăn gì?|Cơm với trứng chiên, tự nấu.|Trứng sao màu đen?|Nó đi nắng.');
Z('trua_o', 'Cho tui xin một miếng thôi nha {b}.|Miếng {a} vừa gắp là nửa hộp rồi.|Một miếng theo hệ đo lường của tui.');
Z('trua_mua', 'Tui đi mua cơm, {b} gửi gì không?|Gửi lời chào tới cô bán cơm.|Rồi có cần đem lời chào của cổ về không?|Đem kèm miếng sườn nha.');
ZX('trua_o', 'Sếp ăn {an} hả, em không xin đâu, em chỉ đứng đây thôi.|Đứng chi vậy?|Dạ đứng cho sếp thấy có lỗi.|Rồi, lấy chén qua đây.');
ZY('trua_di', 'Trưa nay {x} mời nha.|Dạ em nghe không rõ, sếp nói lớn cho cả phòng nghe được không?|Khôn vừa thôi.');
Z('ru_cafe', 'Đi pha cà phê không {b}, mắt tui sắp tắt nguồn.|Pha đậm nha.|Đậm cỡ nào?|Cỡ nhìn thấy tương lai.', { roi: [0, 'cafe'], khi: () => coCho('cafe') });
ZX('ru_cafe', 'Sếp ơi em pha cà phê, sếp uống loại nào?|Loại nào cũng được.|Dạ loại này không có trong bếp, có loại hòa tan thôi.', { roi: [0, 'cafe'], khi: () => coCho('cafe') });
Z('ru_nuoc', 'Đi lấy nước không {b}? Da tui đang xin phép làm sa mạc.|Đi, tui cũng mọc xương rồng rồi.', { roi: [0, 'nuoc'], khi: () => coCho('nuoc') });
Z('ru_lanh', 'Tui đi mở tủ lạnh, không lấy gì đâu, coi thôi.|Mười phút trước {a} mới coi mà.|Lỡ đâu nó mọc thêm đồ ăn.', { roi: [0, 'lanh'], khi: () => coCho('lanh') });
Z('ru_vuon', 'Lưng tui kêu rắc, nghe như mở bao snack.|Đứng dậy vươn vai đi.|Ừ, mà giờ tui thèm snack.', { roi: [0, 'vuon'] });
Z('ru_bong', 'Đánh bóng bàn không {b}? Tui chấp một tay.|Tay nào?|Tay không cầm vợt.');
ZX('ru_bong', 'Sếp ơi, làm ván bóng bàn không, em hứa thua đẹp.|Thua đẹp là sao?|Dạ thua mà vẫn tạo dáng.|Gan ha. Rồi, một ván.');
ZX('ru_bong', 'Dạ sếp, bàn bóng nó nhắn em, nói nhớ sếp.|Bàn bóng nhắn tin hả?|Dạ nó nhờ em chuyển lời, em chỉ là người đưa tin.|Người đưa tin cầm vợt đi.');
Z('bongxong', 'Tui thua là do cái vợt.|Vợt giống nhau mà.|Do cái bàn, cái đèn, với định mệnh.');
ZX('bongxong', 'Dạ em thắng sếp rồi, em về dọn đồ luôn được chưa ạ?|Dọn đi đâu?|Dạ em tưởng thắng sếp là nghỉ việc.|Không, thắng thì mai đánh lại.');
ZY('bongxong', '{x} thắng rồi nha, tâm phục chưa?|Dạ tâm phục, khẩu chưa phục.|Vậy ván nữa.|Dạ thôi khẩu phục luôn rồi.');
Z('giay_truot', '1>Ném trượt nữa kìa {a}.|0>Tui đang nuôi hy vọng cho thùng rác.|1>Nuôi vậy nó đói đó.');
Z('giay_trung', 'Vô rồi! Có ai quay lại không?|Không.|Vậy là chưa từng xảy ra. Buồn ghê.');

/* ---------- thời tiết, mèo ---------- */
Z('mua', 'Mưa vầy tui suy ghê {b}.|Suy gì?|Suy nghĩ coi hồi sáng có đem đồ phơi vô không.');
Z('mua', 'Mưa rồi, bật nhạc buồn lên cho hợp.|Đang làm việc mà.|Thì làm việc một cách tan nát.');
ZX('mua', 'Sếp ơi mưa lớn quá, em nghĩ ông trời muốn mình nghỉ sớm.|Ông trời nói với em hả?|Dạ ổng nhắn riêng.');
Z('nong', 'Nóng vầy tui sắp chín tới rồi {b}.|Chín tới hay chín kỹ?|Còn hồng đào, lật mặt giùm tui.');
ZX('nong', 'Sếp ơi nóng quá, em với cây cảnh đang thi coi ai héo trước.|Ai đang thắng?|Dạ em dẫn trước hai lá.');
Z('meo', 'Bug ngủ từ sáng giờ mà không ai nói gì.|Nó là mèo mà.|Tui ngủ năm phút là cả phòng quay phim.');
Z('meo', 'Bug nhìn tui kiểu "làm lẹ lên" kìa {b}.|Nó là quản lý cấp trung đó.|Lương bằng pate mà khó tính ghê.');

/* ---------- giờ về, ở lại ---------- */
Z('ve', 'Gần sáu giờ rồi, tui đang khởi động chân.|Chi vậy?|Để đúng giờ là phóng, khỏi bị chuột rút.');
Z('ve', '{b} ơi, bữa nay mình đã rất cố gắng.|Cố gắng gì?|Cố gắng ngồi tới giờ này.|Công nhận, tự hào.');
ZX('ve', 'Dạ sếp ơi, em xin phép biến mất trong ba, hai...|Còn mười phút nữa em.|Dạ em tập dượt.');
ZY('ve', 'Hết giờ rồi, sao em chưa về?|Dạ em chờ sếp nói câu đó, về vậy mới có danh dự.|Về đi, đầy danh dự rồi.');
Z('ve_mua', 'Mưa vầy sao về {b}?|Bơi.|Tui chỉ biết bơi kiểu chó, có sang không?|Sang kiểu hẻm mình.');
Z('ve_tuan', 'Cuối tuần này tui sẽ dọn phòng, đọc sách, chạy bộ.|Tuần trước cũng nói vậy.|Tuần trước là bản xem trước.');
Z('ve_tuan', 'Cuối tuần ai rủ gì tui cũng đi.|Sáu giờ sáng chạy bộ không?|Trừ mấy lời rủ ác ý.');
ZX('ve_tuan', 'Chào sếp, em đi yêu Chủ nhật đây.|Thứ Hai gặp lại nha.|Dạ, sếp nhắc chi cho đau lòng.');
Z('ve_xong', 'Bữa nay giao xong {khach2}, tối nay tui ăn {an2} thêm hai trứng.|Sang dữ.|Đời có mấy lúc được hai trứng.');
Z('ve_met', 'Tui về đây, ai nhặt được hồn tui thì để trên bàn nha.|Hồn {a} màu gì?|Màu cà phê sữa.');
Z('ot', 'Giờ này còn ngồi đây, tình yêu công việc hả {b}?|Tình yêu tiền điện, ở nhà mở quạt tốn lắm.|Lý do quá đẹp.');
Z('ot', '{b} đói chưa?|Tui đang ăn không khí.|Vị gì?|Vị gạch với chút hối hận.|Đi nấu mì, hai trứng.');
ZX('ot', 'Sếp ơi, ở lại vầy em thấy mình giống phim hành động.|Hành động gì?|Dạ hành động ngồi.');

/* ---------- trêu nhau giữa giờ ---------- */
Z('dua', '{b} ơi, tui hỏi câu này đừng giận nha.|Hỏi đi.|Thôi, hỏi xong {b} giận thiệt.|Giờ là tui giận rồi đó.');
Z('dua', 'Tui thấy tui hợp làm sếp lắm {b}.|Dựa vô đâu?|Tui biết nói "cố lên nha" rồi đi chỗ khác.');
Z('dua', '{b} biết điểm chung giữa tui với bánh tráng trộn không?|Hỗn độn?|Tui tính nói ai cũng thích, mà thôi cũng được.');
Z('dua', 'Bớt đẹp lại chút đi {b}, tui không tập trung được.|Muốn nhờ gì nói lẹ.|Cho mượn sợi dây sạc.');
Z('dua', 'Sao {b} nhìn tui hoài vậy?|Tui nhìn cái đồng hồ sau lưng {a}.|Cái đồng hồ may mắn ghê.');
Z('dua', 'Tui đang học cách nói không.|Hay đó. Lấy giùm tui ly nước đi.|Ok.|...Học tới bài mấy rồi?');
Z('dua', '{b} ơi, IQ tui bữa nay cao lắm.|Sao biết?|Nãy tui kéo cái cửa có chữ đẩy, lần hai là nhớ rồi.');
Z('dua', 'Kính thưa hội đồng, ai uống ly nước trên bàn tui?|Tui. Tưởng nước chung.|Nước tưới cây đó.|...Hèn chi thấy trong người xanh tươi.');
Z('dua', 'Cây trên bàn tui héo rồi {b}.|Có tưới không?|Có, tưới bằng lời động viên.');
Z('dua', '{b}, nói thiệt đi, tui có phiền không?|Không.|Vậy tui ráng thêm.');
Z('dua', 'Bữa nay tui im lặng cho sang.|Được mấy phút rồi?|Vừa mới hết sang.');
Z('dua', 'Tui phát hiện ra bí quyết làm việc hiệu quả.|Là gì?|Làm việc.|Đăng bán khóa học đi, tui mua.');
Z('dua', '{b} có tin vô chiêm tinh không?|Không.|Đúng chất cung của {b} luôn.|{a} biết tui cung gì đâu?|Cung khó ở.');
Z('dua', 'Có người khen tui dễ thương đó {b}.|Ai?|Tui, sáng nay, trong gương.');
Z('dua', 'Bớt ảo tưởng đi má.|Tui đã nói gì đâu?|Tui chặn trước, thấy mặt {b} chuẩn bị rồi.');
Z('dua', 'Tắt mic {c} giùm em, ngồi gõ phím mà lẩm bẩm hoài.|2>Tui đang cầu nguyện cho nó chạy.|Vậy cho cầu tiếp, cầu luôn phần tui.', { khi: c => c.c && !!c.c.s.job });
Z('dua', '{b} với {c} nói xấu gì tui đó?|Đâu, đang nói tốt mà.|2>Nói tốt hết ba giây là xong rồi.', { khi: c => !!c.c });
Z('dua', 'Bình chọn người cợt nhả nhất phòng nào.|Tui bầu {a}.|2>Tui cũng bầu {a}.|0>Cảm ơn, tui xin hứa không thay đổi.', { khi: c => !!c.c });
Z('dua', 'Bữa nay {b} làm được gì rồi?|Tui làm chủ được cảm xúc.|Còn công việc?|Công việc đang làm chủ tui.', { khi: c => !!c.b.s.job });
Z('dua', 'Deadline dí {b} chưa?|Dí rồi, mà tui đứng lại hỏi nó dí chi.|Rồi nó nói sao?|Nó cũng không biết, nó đi làm công ăn lương thôi.', { khi: c => kieu(c.b.s.job) === 'h' });
Z('dua', 'Tui flex nhẹ nha: bữa nay tui chưa bấm lộn lần nào.|Máy {a} bật chưa?|...Tui flex sớm quá.', { gio: [[8.8, 10.5]] });
Z('dua', '{b} ơi, tui đang ủ mưu.|Mưu gì?|Mưu xin {b} cái bánh trong hộc bàn.|Ủ gì mà nói ra hết trơn.', { gio: [[14, 16.7]] });
Z('dua', 'Giờ này mà có người đem trái cây tới là tui cưới liền.|Cô Sáu bán chè cũng có trái cây đó.|Để tui về hỏi ý mẹ.', { gio: [[14, 16.7]] });
Z('dua', '{b} thức tới mấy giờ mà mắt vậy?|Ba giờ. Coi video người ta khuyên ngủ sớm.|Học được gì không?|Được, họ nói đúng lắm.', { khi: tinh('b', 'cudem'), gio: [[8.8, 11.7]] });
Z('dua', '{b} siêng vậy làm tụi tui khó sống lắm.|Vậy tui làm chậm lại nha?|Thôi làm luôn phần tui đi.', { khi: tinh('b', 'cham') });
Z('dua', '{b} mở bảng tính chi vậy?|Tính coi trưa ăn gì cho tối ưu.|Kết quả sao?|Ăn ké {a}.', { khi: tinh('b', 'can'), gio: [[9.5, 11.6]] });
Z('dua', 'Mới thứ Tư thôi hả? Tui tưởng thứ Sáu tuần sau.|Lịch của {a} chạy bằng niềm tin hả?|Bằng nỗi đau.', { khi: () => T.dow() === 2 });
ZX('dua', 'Sếp ơi, em có tin vui với tin buồn.|Tin buồn trước.|Dạ em làm đổ nước lên bàn.|Tin vui?|Dạ bàn sạch bóng luôn.');
ZX('dua', 'Sếp ơi em hỏi thiệt, sếp có cưng em nhất phòng không?|{x} cưng đều hết.|Dạ, em hiểu, sếp ngại chỗ đông người.');
ZX('dua', 'Dạ sếp, em đang làm việc tám trăm phần trăm công lực.|Sao màn hình tắt?|Dạ em làm trong tâm.');
ZX('dua', 'Sếp ơi, em nghĩ em cần một chức danh ngầu hơn.|Ví dụ?|Dạ "Giám đốc bầu không khí".|Lương vẫn vậy nha.|Dạ, em nhận chức.');
ZX('dua', 'Sếp nhìn em kiểu đó là khen hay nhắc nhở ạ?|Em đoán coi.|Dạ em chọn khen, cho cả hai cùng vui.');
ZX('dua', 'Sếp ơi, em vừa tha thứ cho sếp rồi đó.|{x} làm gì đâu?|Dạ chuyện trong mơ, sếp bắt em họp.');
ZX('dua', 'Em mới tính ra, sếp nợ em một lời khen từ tuần trước.|Vậy khen nè: em giỏi.|Dạ còn tiền lời nữa sếp.');
ZX('dua', 'Sếp ơi, sếp cười một cái coi, phòng thiếu sáng quá.|Khéo miệng vậy muốn xin gì?|Dạ muốn xin sếp cười thôi... với cái ghế mới.');
ZY('dua', 'Em cười gì với cái máy vậy?|Dạ em với nó mới làm hòa.|Trước đó giận gì?|Dạ nó đòi cập nhật, em không cho.');
ZY('dua', 'Bữa nay ai cũng cợt nhả vậy ta?|Dạ tụi em học theo lãnh đạo.|{x} nghiêm túc mà.|Dạ đó, câu này cợt nhất nè sếp.');
ZY('dua', '{x} vừa thấy em ngáp to lắm nha.|Dạ đó là em hít thở sâu có âm thanh.|Hít tiếp đi, che miệng giùm {x}.');
ZY('dua', 'Em làm hay em diễn đó?|Dạ sếp thấy đạt không?|Đạt.|Dạ vậy là em làm.');
ZY('dua', 'Có ai thấy cây viết của {x} không?|Dạ trên tai sếp.|...{x} thử mấy đứa thôi.|Dạ, tụi em qua bài thử rồi.');
ZY('dua', '{x} kể chuyện cười cho nghe nha.|Dạ, tụi em cười trước hay cười sau ạ?|Chưa kể mà.|Dạ cười trước cho chắc.');

/* ---------- chuyện dài: vẫn chậm rãi, mà lầy ---------- */
Z('dai', 'Tui kể {b} nghe, bữa tui đi phỏng vấn, người ta hỏi điểm yếu.|{a} nói sao?|Tui nói em hay thật thà quá.|Họ nói gì?|Họ nói vậy đâu phải điểm yếu.|Tui nói em không quan tâm anh nghĩ gì.|Hèn chi giờ {a} ngồi đây.');
Z('dai', 'Tối qua tui quyết tâm nấu ăn healthy.|Nấu món gì?|Salad. Mà thiếu sốt nên thêm mì.|Rồi thêm gì nữa?|Thêm trứng, thêm xúc xích, xong bỏ salad ra cho gọn.');
Z('dai', 'Hôm bữa tui đăng ký phòng tập nguyên năm.|Đi được mấy bữa?|Một. Bữa đăng ký.|Vậy là một bữa đắt nhất đời {a}.|Bù lại anh lễ tân nhớ tên tui tới giờ.');
Z('dai', 'Nhà tui có con gà trống gáy lúc ba giờ sáng.|Bực không?|Lúc đầu bực. Sau tui nghĩ nó cũng đi làm ca đêm.|Rồi {a} làm gì?|Tui mở cửa nói "vất vả rồi anh".|Con gà nói sao?|Nó gáy to hơn, chắc xúc động.');
Z('dai', 'Hồi nhỏ tui bán nước chanh trước cửa nhà.|Lời không?|Lỗ. Tui uống hết hàng.|Vậy là khởi nghiệp thất bại từ năm bảy tuổi.|Không, tui gọi đó là trải nghiệm người dùng.');
Z('dai', 'Bữa tui đi xem mắt đó {b}.|Rồi sao?|Người ta hỏi tui làm nghề gì, tui nói khởi nghiệp.|Họ nói gì?|Họ kêu thêm dĩa cơm cho tui.|Người tốt đó.|Ừ, giờ tụi tui là bạn, lâu lâu họ vẫn kêu cơm.');
Z('dai', 'Tui mới cài app nhắc uống nước.|Uống đều không?|Đều. Nó nhắc, tui bấm "đã uống", hai bên cùng vui.|Vậy {a} khô mà app nó mướt.|Tụi tui có mối quan hệ dựa trên niềm tin.');
Z('dai', 'Mẹ tui kêu tui về quê lấy chồng lấy vợ gì cũng được, miễn lấy.|{a} trả lời sao?|Tui nói con lấy kinh nghiệm trước.|Mẹ nói gì?|Mẹ hỏi nó con nhà ai.');
ZX('dai', 'Sếp ơi, em kể sếp nghe chuyện này, sếp đừng trừ lương nha.|Kể đi.|Dạ bữa trước em gửi mail cho khách, ghi "thân ái" thành "thân ai".|Rồi khách nói sao?|Dạ khách trả lời "thân em".|Rồi sao nữa?|Dạ hợp đồng ký luôn đó sếp.');
ZX('dai', 'Dạ hồi em nộp đơn vô đây, em ghi "chịu được áp lực cao".|Giờ thấy sao?|Dạ em tưởng là áp lực nước trên lầu bốn.|Rồi có hối hận không?|Dạ không, nước yếu mà người vui.');
ZY('dai', 'Hồi đó {x} đi xin vốn, bị từ chối mười một lần.|Dạ lần thứ mười hai được hả sếp?|Không, lần mười hai {x} đi lộn phòng, vô tiệm hớt tóc.|Trời, rồi sao?|Thì hớt tóc. Xong nhìn sáng sủa hẳn, lần mười ba được.|Dạ vậy nhà đầu tư thiên thần là ông thợ hớt tóc.');

/* bấm vào từng người */
TAM.nghi.push('Dạ em nghỉ bữa nay, em đang bận nằm. Có gì gấp sếp nhắn, em sẽ lo lắng từ xa.');
TAM.met.push('Dạ em ổn, em chỉ đang chạy bằng ý chí với nửa cái bánh quy.', 'Sếp ơi em sắp xỉu ngang, cho em nghỉ một bữa để mai em xỉu dọc... dạ lộn, mai em khỏe.');
TAM.buon.push('Em đang suy nhẹ sếp ơi. Suy có kiểm soát, chè ba màu là hết.');
TAM.ranh.push('Dạ em đang rảnh, em ngồi đây trang trí cho phòng nè sếp.', 'Sếp giao việc cho em đi, em sắp nói chuyện với cái cây rồi.', 'Em rảnh tới mức em vừa đọc hết điều khoản sử dụng đó sếp.');
TAM.ot.push('Dạ em ở lại làm nốt. Sếp thấy em tận tụy chưa, chụp hình lẹ đi.');
TAM.h.push('Việc {khach} được {pt}% rồi sếp. Phần còn lại em để nó tự ngại rồi nó xong.', 'Dạ {khach} hẹn giao {han}, em được {pt}%. Bình tĩnh, em cợt nhả chứ em làm.');
TAM.xay.push('Em đang nấu {up} cho {sp}, chín {pt}% rồi, sếp đừng mở nắp nồi.', 'Dạ {sp} được {pt}%. Có em ở đây, sếp cứ lo... dạ cứ yên tâm.');
TAM.loi.push('Em với mấy con lỗi {sp} đang chơi trốn tìm. Tụi nó trốn, em tìm, tụi nó thắng... tạm thời thôi sếp.');
TAM.qb.push('Em đang mời người ta xài {sp}. Mặt em dày thêm hai lớp rồi đó sếp.');
TAM.cs.push('Dạ em đang dỗ khách của {sp}. Em dịu tới mức em không nhận ra em.');
