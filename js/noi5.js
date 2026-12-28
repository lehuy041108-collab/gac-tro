'use strict';
/* LỜI THOẠI PHẦN NĂM: câu bắt trend 2026 (tr = 1, được chọn trước) và danh sách đoạn cũ đã nghỉ hưu.
   Đoạn cũ KHÔNG xóa khỏi kho mà chỉ gắn bo = 1, vì bản lưu và mã QR nhớ đoạn đã nói theo thứ tự trong LOI.
   Mỗi dòng: đoạn thoại; mở đầu bằng S: thì nhân viên nói với sếp, T: thì sếp mở lời. */
for (const [k, l] of Object.entries({
  dai: [0, 1, 3, 4, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 33, 34, 35, 39, 41, 44, 45, 46, 47, 49, 51, 52, 53, 54, 55, 56, 57, 59, 61, 62, 64, 65],
  sang: [0, 2, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 19, 20, 21, 22, 23, 27, 28, 30, 31, 32, 35, 37, 38, 41, 47, 48], ve: [0, 1, 2, 3, 6, 7, 11, 12, 13, 14, 16, 18, 19, 20, 23, 24, 25], ot: [0, 2, 3, 4, 5, 6, 7, 9],
  dua: [6, 8, 13, 14, 21, 22, 27, 29, 30, 33, 37, 43, 45, 46, 47, 48, 50, 55, 56, 57, 58], trua_di: [6, 10, 11], trua_o: [0, 4, 5, 6, 7, 10, 12], trua_mua: [0, 1, 3, 5], met: [1, 2, 4], ranh: [5, 6, 7],
  giao_h: [0, 1, 5], giao_xay: [0, 1], giao_h_cung: [2, 4, 5, 6], hoi_h: [1, 2, 3, 4], hoi_xay: [1, 2, 3, 6, 8], hoi_loi: [0, 1, 2], hoi_cs: [1, 2], hoi_qb: [1], chung_xay: [2, 3, 5, 6, 7, 11], chung_h: [3, 4, 5, 6, 9], chung_cs: [0, 1, 3],
  xong: [1, 3, 7], mua: [0, 2, 3, 5, 6, 7, 9], nong: [1, 4, 5, 6], sang_t2: [0, 1, 5, 6], sang_t6: [1, 3, 5], ve_tuan: [1, 3, 4], ru_cafe: [0, 5], ru_bong: [5]
})) for (const i of l) LOI[k][i].bo = 1;
const themTR = (k, t) => { for (const d of t.trim().split('\n')) { const m = /^([ST]):\s*(.*)$/.exec(d.trim()); C(k, k === 'ship_toi' || k === 'ship_di' ? d.trim().split('|').map((x, i) => (i % 2 ? '0>' : '3>') + x).join('|') /* 3 là shipper */ : m ? m[2] : d.trim(), { zz: 1, tr: 1, ...(m ? (m[1] === 'S' ? { sep: 1 } : { toi: 1 }) : {}) }); } };

themTR('dua', `
Cơm nước gì chưa người đẹp?|Rồi. Muốn mượn gì?|Dịch cabin giỏi vậy. Cho mượn cục sạc.
{b} với {c} thì thầm gì đó, cho tui vô với, tui fomo.|2>Chuyện công việc.|0>Thôi, hết fomo rồi.
Ê nha, bữa nay {b} mặc đồ slay dữ ta.|Đồ ngủ khoác thêm áo thôi.|Vậy mà cũng slay được, cá thể vượt trội.
Vương miện {b} cất đâu rồi?|Cất trong tủ lạnh, sợ chảy.|Nữ hoàng hay cây kem vậy trời.
Tui nghĩ tui là nhân vật chính.|Của phim gì?|Phim tài liệu về người thiếu ngủ.
{b} cho tui mượn năm chục.|Bà nói thiệt hả bà Thơ?|Thiệt. Tui đang trong quá trình tích lũy tài sản.
Tui mới bị trừ một ngàn aura.|Sao vậy?|Vẫy tay chào lại người ta, mà người ta chào người đứng sau.|Dính chiêu hai Điêu Thuyền rồi.
Từ nay tui hướng nội hết phần đời còn lại.|Chuyện gì nữa?|Nãy tui kêu cô bán nước bằng mẹ.
Tui với cái máy tính đúng kiểu lò vi sóng.|Là sao?|Hôm qua nói chia tay, bữa nay lại ngồi với nhau.
Nay tui được khen là cá thể vượt trội.|Ai khen?|Khách. Khen vượt trội về khoản hỏi lại.
Tui đăng story mà {b} coi xong không thả tim.|Tui coi bằng cả tấm lòng.|Tấm lòng không hiện thông báo.
{b} làm tới mức cái máy còn overthinking kìa.|Nó đang nghĩ sao đời nó gặp tui.|Hai đứa hợp ghê.
Chan đê! Ai gõ mười chữ không sai chính tả thắng.|Chan luôn, để tui gõ... ủa.|Mới chữ đầu mà {b} sai rồi, khê quá.
Pov: {a} mở máy, thấy chín chục thông báo.|Rồi {a} làm gì?|Tắt máy. Hết phim.
Tui đang manifest lương tháng mười ba.|Giờ mới tháng mấy.|Manifest sớm cho vũ trụ kịp duyệt chi.
{b} nhìn tui bằng ánh mắt red flag gì vậy?|Tui nhìn ổ bánh mì sau lưng {a}.|Vậy ổ bánh mì là green flag.
Hồi 2016 tui nghĩ 2026 tui đi xe hơi.|Rồi giờ?|Giờ tui biết hết các tuyến xe buýt.
Nói thiệt đi, tui có phải gu của phòng này không?|Đủ wow rồi, ngồi xuống đi.|Đủ thôi hả? Tui xin quá wow.
Im lặng đi Gopi, để tui tập trung.|Tui đã nói gì đâu.|Tui nói cái bụng tui.
Đã làm gì đâu, đã chạm vào đâu!|Tui có hỏi gì đâu?|Tui tập trước. Lát máy in hư là có câu xài liền.
Tên {b} trong máy tui lưu là gì {b} biết không?|Gì?|"Đồng nghiệp (đừng cho mượn tiền)".
Tui mà không đi làm chắc cũng khó thất nghiệp lắm.|Cơ địa hả?|Cơ địa ai nhờ gì cũng gật.
{b} chưa coi clip đó hả? Dân Zalo chính hiệu.|Tui có Zalo mà.|Đó, tự nhận luôn.
Ferrari cũ vẫn là Ferrari nha.|Tự nhiên nói vậy?|Tui nói cái bàn phím liệt phím cách của tui.
{b} ơi, "ôi tiêu rồi".|Tính thả thính nói lái hả?|Không, tiêu thiệt, tui lỡ bấm gửi.
Chị nói em à?|Tui nói cái máy in.|Vậy mà tui nhập vai xong rồi.
{b} ăn vặt mà không mời là flop nha.|Mời nè.|Lên peak lại liền, uy tín.
Hôm nay tui không drama.|Được mấy phút rồi?|Mà khoan, {b} nghe vụ này chưa?
Plot twist nha: cái việc tui tưởng khó nhất lại dễ.|Vậy xong rồi hả?|Plot twist phần hai: tui làm nhầm việc.
{b} đọc tin nhắn tui mà không trả lời, tui overthinking từ sáng.|Tin đó ghi "ok" mà.|Ok kiểu gì, ok có dấu chấm hay không?
S: Sếp ơi, em cook xong rồi nè.|Cook gì đó em?|Dạ cook một bản kế hoạch. Còn sống, sếp nếm nhẹ tay.
S: Dạ sếp mặc áo mới hả, vương miện sếp cất đâu rồi ạ?|Muốn xin gì đây?|Dạ sếp dịch cabin nhanh quá, em xin nghỉ trưa thêm mười phút.
S: Sếp ơi, em đang bị fomo.|Fomo gì?|Dạ thấy người ta đi biển, em đi làm.|Ừ, bên đó họ cũng fomo trà đá của mình đó.
S: Dạ sếp, em nói thiệt, sếp aura đầy mình.|Vậy hả?|Dạ, trừ lúc sếp hát.
S: Sếp ơi, em không lười, động lực em nó thoái hóa thôi ạ.|Vậy cần gì để tiến hóa lại?|Dạ trà sữa, ít đá.
S: Dạ em xin check var ạ.|Check gì?|Dạ hồi nãy sếp khen em hay khen cái cây sau lưng em?
T: Mấy đứa bấm điện thoại cười gì đó?|Dạ tụi em đang thu thập dữ liệu xã hội.|Có gì hot không, kể {x} nghe với.|Dạ sếp cũng fomo hả sếp.
T: {x} mới học được chữ "slay" nè.|Dạ sếp đặt câu thử đi.|"Hôm nay em đi trễ, slay quá."|Dạ... khúc đầu sếp nói đúng.
T: Ai cho {x} biết "peak" là gì coi?|Dạ là đỉnh đó sếp. Ví dụ: sếp cho về sớm, peak.|Ví dụ khác đi.|Dạ hết ví dụ rồi sếp.
T: Bữa nay {x} dễ tính, ai muốn xin gì nói đi.|Dạ khoan, cho em check suộc.|Suộc: {x}.|Dạ uy tín, vậy em xin cái ghế có bánh xe.
`);
themTR('dai', `
Tối qua tui thử "học đến khi đá tan".|Là sao?|Để ly đá trên bàn, đá tan hết mới được nghỉ.|Rồi học được bao lâu?|Hai phút. Tui uống hết ly đá.|Lách luật mà mát.
Tui mới xóa hết app cho đỡ nghiện điện thoại.|Giỏi vậy, rồi làm gì?|Ngồi coi cái màn hình trống.|Vui không?|Lướt qua lướt lại cũng có cảm giác lắm.
Người yêu cũ nhắn tui "ngủ chưa".|Rồi {a} trả lời sao?|Tui ghi "ngủ rồi".|Xong?|Người ta ghi "ok ngủ ngon". Lò vi sóng mà không ai cắm điện.
Bữa tui mặc đồ slay đi ăn cưới.|Ai cũng khen hả?|Cô dâu hỏi tui phục vụ bàn nào.|Khê vậy trời.|Mà tui bưng luôn hai mâm cho có duyên.
{b} có tin manifest không?|Tin chút chút.|Tui manifest nhà lầu xe hơi hai năm rồi.|Được gì chưa?|Được cái phòng trọ có gác lửng.|Vũ trụ giao thiếu hàng đó.
Hôm qua tui đi cà phê một mình cho chill.|Chill không?|Bàn kế bên chia tay nhau.|Trời, rồi {a} làm gì?|Tui kêu thêm ly nữa, đang khúc cao trào mà.
Tui mới tải app hẹn hò đó {b}.|Có match ai chưa?|Có, một người.|Rồi nói chuyện tới đâu?|Người ta mời tui mua bảo hiểm.|Yêu xa hay yêu có hợp đồng vậy.
Tui bị lừa đảo gọi điện đó.|Rồi mất gì không?|Nó hỏi trong tài khoản còn bao nhiêu, tui nói thiệt.|Xong nó nói gì?|Nó im một hồi rồi kêu tui ráng ăn uống đầy đủ.
Mẹ tui mới biết chữ "flex".|Mẹ xài sao?|Mẹ gọi khoe nồi thịt kho, nói "mẹ flex nhẹ nha con".|Trời, mẹ {a} còn slay hơn tụi mình.
Tui order đồ online, hình thì như người mẫu.|Rồi hàng về?|Mặc vô như người mẫu... vật.|Trả lại đi.|Thôi, giữ làm khăn trải bàn, form đẹp lắm.
Tui thử sống như người giàu một ngày.|Sao giàu được?|Tui kêu trà sữa size lớn, full topping, không coi giá.|Rồi cảm giác sao?|Peak. Tới lúc trả tiền thì hướng nội luôn.
{b} biết overthinking là gì không?|Là nghĩ nhiều quá.|Hôm qua bác bảo vệ hỏi "nay về sớm hả con".|Thì sao?|Tui nằm nghĩ tới hai giờ sáng coi bác có ý gì.
Tui đang trong mối quan hệ mập mờ.|Với ai?|Với phòng gym. Đóng tiền rồi mà chưa gặp mặt.|Red flag ở bên {a} đó.
Hồi đi học tui là học sinh xuất sắc.|Thiệt hả? Dữ liệu không khớp với server gốc nha.|Thiệt mà, xuất sắc trong việc xin ra ngoài.
S: Sếp ơi, mẹ em kết bạn Zalo với sếp chưa ạ?|Rồi, bác mới nhắn sáng nay.|Dạ mẹ em nói gì vậy sếp?|Hỏi em ở công ty có chịu ăn rau không.|Dạ sếp đừng nói thiệt nha sếp.
S: Dạ sếp, hôm qua em nằm mơ em làm sếp.|Rồi thấy sao?|Dạ em cho cả phòng nghỉ, rồi em khóc.|Sao khóc?|Dạ mở két ra thấy trống, em tỉnh liền. Thương sếp ghê.
T: Cuối tuần {x} coi thử TikTok cho biết tụi em nói gì.|Dạ rồi sếp thấy sao?|{x} mở lên lúc tám giờ, ngước lên thấy một giờ sáng.|Dạ chào mừng sếp gia nhập với tụi em.
T: Hồi xưa {x} cũng viết status buồn lắm.|Dạ sếp nhớ câu nào không ạ?|"Mưa rơi hay lòng ai rơi".|Dạ sếp để em ra ngoài cười rồi em vô lại.
`);
themTR('sang', `
Hey Siri, tua về Chủ nhật.|Hôm nay {thu} mà.|Siri nói đang bận tua cho người khác.
Nhân viên gương mẫu đã đăng nhập.|Mật khẩu là gì?|Là cà phê, không đường, có nước mắt.
Chào {b}, ngủ có ngon không người đẹp?|Người đẹp ngủ ba tiếng.|Đẹp vậy là đẹp chịu đựng.
Nay tui đi làm đúng giờ, peak chưa?|Sớm hẳn một phút luôn.|Flex vậy thôi, mai trả lại.
Tui tới công ty bằng xác, còn hồn đang ở chế độ máy bay.|Chừng nào có sóng?|Có {ansang} là có sóng.
Sáng nay tui lên đồ có ý tưởng nha.|Ý tưởng gì?|Ý tưởng là cái áo kia chưa khô.
{b} ăn {ansang} hả? Tui không xin đâu, tui đứng manifest thôi.|Nè, cắn một miếng đi.|Vũ trụ phản hồi lẹ ghê.
S: Dạ chào sếp, bữa nay sếp slay quá sếp.|Mới sáng sớm mà em.|Dạ khen sớm cho kịp chấm công.
S: Chào sếp, em tới sớm có được cộng aura không ạ?|Cộng mười.|Dạ sếp trừ giùm em vô mấy bữa trễ.
T: Sáng nay nhìn em hết pin vậy?|Dạ em đang tiết kiệm năng lượng cho hai giờ chiều.|Hai giờ chiều có gì?|Dạ có cơn buồn ngủ, em phải đánh với nó.
`);
themTR('sang_t2', `
Thứ Hai là red flag lớn nhất đời tui.|Vậy sao còn quay lại với nó?|Lò vi sóng đó, tuần nào cũng quay lại.
Cuối tuần {b} chill không?|Chill được một nửa.|Nửa kia?|Nửa kia nằm overthinking về thứ Hai.
S: Dạ sếp, thứ Hai mà em vẫn tới, sếp thấy em có tâm không?|Có, mà áo em mặc ngược kìa.|Dạ tâm thì ngay, áo thì chưa kịp.
`);
themTR('sang_t6', `
Thứ Sáu rồi, tự nhiên thấy ai cũng green flag.|Kể cả deadline hả?|Deadline thì vẫn đỏ chót.
S: Sếp ơi thứ Sáu, bốn giờ rưỡi về thì ngon luôn sếp.|Ai cho bốn giờ rưỡi?|Dạ em mới thả nhẹ ra cho vũ trụ nghe thôi ạ.
`);
themTR('sangmua', `
Mưa né hết mọi người, tạt đúng cái mặt tui nè {b}.|Vậy là nó mê {a} đó.|Mê kiểu này tui xin block.
Tui tới bằng đường thủy nha.|Hẻm ngập hả?|Ngập. Tóc tai trừ hết aura rồi.
`);
themTR('sangtre', `
Trễ có mười phút, đại đại vô ngồi đi.|Sao trễ vậy?|Cái giường nó red flag, giữ tui lại.
S: Dạ sếp, em trễ là có plot twist ạ.|Kể nghe coi.|Dạ em dậy sớm, rồi em thưởng cho em ngủ thêm.
`);
themTR('ve', `
Về thôi {b}, hết giờ làm nhân viên gương mẫu rồi.|Giờ làm gì?|Giờ làm củ khoai trên giường.
{b} về chưa? Tui đếm ngược từ hai giờ trưa rồi.|Vậy cả buổi {a} làm gì?|Đếm. Nghề nào cũng cần đam mê.
Tối nay tui skincare, uống nước, ngủ sớm.|Thiệt không?|Delulu chút cho đẹp, chứ mười một giờ đêm lại lướt điện thoại.
Tan làm là tui tự động lên peak.|Hèn chi sáng giờ flop.|Người ta gọi là để dành.
Tối nay ăn gì {b}?|Đang tích lũy tài sản nên ăn mì.|Tui cũng mì. Mình đồng bộ ghê, sản xuất theo lô.
S: Dạ sếp, em xin phép move on khỏi cái ghế này ạ.|Mai có quay lại không?|Dạ có, em với nó lò vi sóng mà.
S: Sếp ơi, em về trước nha, sếp đừng khóc nha.|Về lẹ đi cho {x} khóc.|Dạ sếp nay cợt nhả lên tay rồi.
T: Về đi em, làm nữa là cháy máy đó.|Dạ máy hay em sếp?|Máy. Em thì {x} thấy khét từ trưa rồi.
T: Về thôi em, việc nó không chạy mất đâu.|Dạ em cũng mong nó chạy lắm sếp.
`);
themTR('ve_tuan', `
Hai ngày tới đừng ai tìm tui.|Đi trốn hả?|Đi ngủ. Tui offline cả linh hồn.
Cuối tuần {b} có đi đâu flex không?|Flex cái giường mới thay ga.|Peak luôn, nhớ đăng story.
S: Dạ sếp, cuối tuần sếp đừng nhắn em nha, em hướng nội tới sáng thứ Hai.|{x} có nhắn đâu.|Dạ tuần trước sếp thả tim story em lúc nửa đêm đó.
`);
themTR('ot', `
Tăng ca vầy tui thấy mình như nhân vật chính.|Khúc nào?|Khúc đang khổ, sắp có plot twist giàu lên.
{b} còn sống không?|Sống, mà ủ tê rồi, hết biết mỏi.|Vậy ăn mì cho có cảm giác lại.
Giờ này người ta đi hẹn hò, tui hẹn hò với cái bảng tính.|Nó có thương {a} không?|Nó báo lỗi. Red flag rõ ràng.
S: Sếp ơi, em ở lại là vì đam mê đó sếp.|Đam mê công việc hả?|Dạ đam mê phần ăn tối sếp đặt.
T: Ở lại hoài vậy, nhà em có chuyện gì hả?|Dạ không, wifi ở đây mạnh hơn thôi sếp.
`);
themTR('trua_di', `
Đi ăn đi {b}, tui đói tới mức nhìn cái bàn phím ra {an}.|Phím nào giống nhất?|Phím cách, dài dài như miếng chả.
Đi ăn {an} không? Đại đại đi, khỏi nghĩ.|Khoan, để tui coi ví.|Coi chi cho khê, đi.
Bữa nay tui ăn healthy.|Vậy là ăn gì?|{an}, mà nghĩ tới rau.
{b} đi ăn chung không? Tui làm lốp cho hộp cơm nhà {b} cả tuần rồi.|Nay tui quên đem cơm.|Vậy là tui được đá chính rồi!
T: Đi ăn trưa không, cả phòng?|Dạ ai trả sếp?|Em thử dịch cabin coi.|Dạ em dịch ra là sếp mời ạ.
`);
themTR('trua_o', `
Cơm {b} hôm nay slay quá, có cả trứng lòng đào.|Đủ wow chưa?|Đủ, còn thiếu cái muỗng của tui thôi.
{b} ăn mì hoài vậy, ổn không?|Ổn, đang tích lũy tài sản.|Tích lũy bột ngọt thì có.
S: Dạ sếp ăn có một mình hả sếp, em ngồi đây cho sếp đỡ quê nha.|Ngồi đi, mà đũa em chuẩn bị sẵn vậy?|Dạ đồ nghề đi làm từ thiện đó sếp.
`);
themTR('met', `
1>{a} còn bao nhiêu phần trăm pin?|Một phần trăm, mà vẫn đang livestream sự chịu đựng.|1>Tắt live đi nghỉ đi.
1>Sao {a} ngồi im re vậy?|Tui đang ủ tê, chạm vô không thấy gì đâu.|1>Đi rửa mặt đi, tui canh việc cho.
S: Sếp ơi, em hết cứu rồi.|Sao vậy em?|Dạ em vừa bấm lưu bằng nút tắt máy.|Thôi, mai nghỉ một bữa đi.
`);
themTR('buon', `
1>Ai làm {a} buồn?|Không ai, tự nhiên tui suy ngang.|1>Suy xong nhớ ăn, bụng trống suy không sâu.
S: Dạ sếp, bữa nay em flop quá.|Flop thì mai lên lại, ai peak hoài được.|Dạ, sếp nói câu này xứng đáng triệu view.
S: 1>Mặt em nhìn như mới bị seen không trả lời vậy.|0>Dạ... sao sếp biết hay vậy sếp?|1>{x} từng trải mà. Đi, {x} mời ly trà sữa.
`);
themTR('ranh', `
{b} ơi, đi làm công ty không tui xin cho?|Tui đang đi làm nè.|Vậy {b} xin cho tui miếng việc đi, tui rảnh quá.
Tui đang làm lốp cho cả phòng nè, ai cần thì kêu.|Lốp có căng không?|Căng đét, chờ được lăn bánh.
S: Dạ sếp, em rảnh nên em fomo quá, việc đâu cho em với.|Có liền, chờ {x} chút.|Dạ, em chờ, aura em đang giảm từng phút.
T: Em đang rảnh hả?|Dạ em đang manifest cho có việc.|Vậy manifest trúng rồi, chờ {x} giao.|Dạ... em linh nghiệm quá mức cần thiết.
`);
themTR('giao_h', `
Ai nhận {khach} vậy, chan đê!|Nhận thì nhận, sao lại chan đê?|Tui chan với deadline chứ đâu dám chan khách.
Tui nhận bên {khach}. Để đó, để tui cook.|Lần trước {a} cook khét lẹt mà.|Lần này tui có coi công thức.
Khách {khach} ghi "tùy em sáng tạo".|Dịch cabin giùm coi.|Nghĩa là "làm xong anh sửa lại từ đầu".
Việc {khach} hẹn {han}. Đừng khinh thường bông hoa chưa nở nha.|Rồi hoa tính nở lúc nào?|Trước hạn một phút, cho nó điện ảnh.
S: Dạ {khach} để em, em xin phép slay.|Slay kịp hẹn {han} giùm {x}.|Dạ slay có lịch trình ạ.
S: Dạ sếp giao em việc {khach}, sếp tin em hả sếp?|Tin.|Dạ có suộc không sếp? Chứ em còn chưa tin em.
T: Bên {khach} {x} tự lo nha.|Dạ, Ferrari cũ vẫn là Ferrari.|...Cũ hả?|Dạ em nhấn chữ Ferrari mà sếp.
`);
themTR('giao_h_cung', `
Tui vô phụ {b} việc {khach} nè, khỏi cảm ơn.|Đã cảm ơn đâu.|Tui dịch cabin từ ánh mắt đó.
{khach} được {pt}% rồi hả? Tui vô cho nó lên peak.|Vô thì đừng kéo nó xuống là được.|Hứa bằng cả aura.
S: Dạ em vô đội {khach} với sếp nha, sếp gánh em.|Ủa {x} tưởng em gánh {x}.|Dạ vậy là hai cái gánh hàng rong rồi.
`);
themTR('giao_xay', `
Tui qua làm {sp}, bữa nay tui vô vai thiên tài.|Vai này có lời thoại không?|Có một câu: "Ủa sao nó hư?"
{up} để tui cook cho.|Nhớ nêm vừa miệng người dùng nha.|Yên tâm, dở thì tui nói là phiên bản giới hạn.
S: Dạ em làm {sp}, xong là đỉnh nóc luôn sếp.|Còn nếu không xong?|Dạ thì mình gọi là dự án ma.
`);
themTR('giao_loi', `
Tui đi check VAR mấy cái lỗi {sp} đây.|Trọng tài là ai?|Tui. Cầu thủ phạm lỗi cũng là tui luôn.
Lỗi {sp} nhìn quen quen, trùng sinh chắc luôn.|Bữa trước {a} nói sửa rồi mà.|Nó lò vi sóng, chia tay xong quay lại.
S: Dạ sếp, em vô dọn lỗi {sp}, đứa nào làm ra em xử.|Lịch sử ghi tên em kìa.|Dạ đã làm gì đâu, đã chạm vào đâu sếp.
`);
themTR('giao_qb', `
Tui đi làm {sp} viral đây.|Có kế hoạch gì chưa?|Có: đăng lên rồi ngồi manifest.
Tui tính cầm {sp} chạy ngoài đường quay clip, nghĩa đen của chạy quảng cáo.|Chạy bao xa?|Tới quán {nuoc} đầu hẻm là hết hơi.
S: Dạ em quảng bá {sp} nha, em mới tập kiểu bắn tim mới.|Bắn thử coi.|Dạ đó. Sếp thấy muốn tải app chưa sếp?
`);
themTR('giao_cs', `
Tui qua dỗ khách {sp} đây, chế độ dịu dàng bật.|Bật được bao lâu?|Tới lúc khách ghi "alo" lần thứ năm.
S: Dạ em trả lời khách {sp} nha sếp, em miễn nhiễm với chữ in hoa rồi.|Khách la thì sao?|Dạ em ủ tê sẵn rồi ạ, em vẫn dạ thưa đầy đủ.
`);
themTR('hoi_h', `
Việc {khach} sao rồi {b}, slay hay flop?|{pt}%, đang slay nhẹ.|Nhẹ thôi, slay mạnh quá khách đòi thêm việc.
{khach} được mấy phần rồi {b}?|{pt}%.|Có suộc không hay {b} manifest ra con số đó?|Suộc: niềm tin.
{b} làm {khach} mà mặt căng như dây đàn vậy.|Khách kêu "sửa chút xíu" lần thứ bảy.|Bà nói thiệt hả bà Thơ. Trời ơi thương.
T: {khach} tới đâu rồi em, có khê không?|Dạ {pt}%, chưa khê, hơi vàng cạnh.|Lật mặt lẹ đi.
`);
themTR('hoi_xay', `
{sp} có gì hot chưa {b}?|Đang làm {up}, {pt}% rồi.|Nhớ chừa cho tui spoil trước nha.
{b} ơi, {up} xong chưa hay thành dự án ma rồi?|{pt}% nha, ma nào chăm vậy.|Ma có tâm.
T: {sp} sao rồi em, slay chưa?|Dạ sếp xài từ mới hả sếp?|{x} đang tập.|Dạ {pt}%, sắp slay ạ. Sếp phát âm chuẩn lắm.
`);
themTR('hoi_loi', `
Lỗi {sp} hết chưa {b}?|Hết cứu rồi.|Hết lỗi hay hết cứu?|Hết lỗi, còn tui thì hết cứu.
{b} sửa lỗi mà lẩm bẩm gì đó?|Tui đang move on khỏi dòng này mà nó níu áo tui.|Red flag thì cắt đi, đừng tiếc.
T: Lỗi {sp} sao rồi em?|Dạ em đang nói chuyện nhẹ nhàng với nó.|Nó nghe không?|Dạ nó seen không trả lời sếp.
`);
themTR('hoi_qb', `
{sp} viral chưa {b}?|{hqua} thêm {d} người.|Vậy là viral trong nhóm gia đình rồi, từ từ lên.
T: Bài về {sp} sao rồi em?|Dạ có người bình luận "hóng".|Hóng là tốt hả?|Dạ là họ fomo đó sếp, em nuôi thêm chút nữa.
`);
themTR('hoi_cs', `
Khách {sp} nay sao rồi {b}?|Có người nhắn "cơm nước gì chưa shop".|Rồi {b} nói sao?|Tui kể thực đơn. Chốt luôn khách ruột.
T: Khách nói gì mà em cười hoài vậy?|Dạ khách khen em rep nhanh như người yêu mới.|Rồi em nói sao?|Dạ em nói em chỉ là lốp của tổng đài thôi.
`);
themTR('chung_xay', `
{b} coi bản này coi, thấy sao?|Đủ wow rồi.|Đủ thôi hả? Vậy tui thêm nút màu hồng.|Thôi, đang wow vừa đẹp.
Cái nút này để đâu {b}? Đại đại đi.|Đại là người dùng bấm không ra đó.|Vậy để giữa, cho nó làm nhân vật chính.
{up} chạy rồi kìa {b}!|Thiệt hả? Suộc đâu?|Trên máy tui.|Máy {a} cái gì cũng chạy, máy khách mới là suộc.
`);
themTR('chung_h', `
Khách {khach} nhắn "em ơi" rồi im luôn.|Nhắn hồi nào?|Mười phút trước. Tui overthinking hết mười phút đó.|Chắc họ đi ăn cơm.
{khach} kêu làm cho nó "trẻ trung bắt trend".|Rồi {a} làm sao?|Tui thêm chữ "peak" vô góc.|Họ duyệt không?|Duyệt cái một. Tui hết hiểu cuộc đời.
{khach} đòi logo to hơn nữa kìa.|To cỡ nào?|Cỡ trong hình chỉ còn logo.|Tối giản. Cổ điển, tôn trọng.
`);
themTR('chung_loi', `
Ai viết đoạn này mà slay vậy, đọc không hiểu gì hết.|Có ghi tên ở trên đó.|...Ủa tên tui.|Im lặng đi Gopi, sửa lẹ.
Tui vừa sửa một chỗ, nó sập ba chỗ.|Dính combo rồi.|Tui xin phép hướng nội năm phút.
`);
themTR('chung_qb', `
{b} quay tui cầm {sp} đi slow motion nha.|Quay rồi, mà {a} vấp cái dây.|Giữ luôn khúc vấp, khúc đó mới viral.
`);
themTR('chung_cs', `
Khách này nhắn "shop ơi" mười hai lần.|Trả lời chưa?|Đang gõ mà họ nhắn thêm. Rap battle luôn rồi.
`);
themTR('nhan', `
Ê, có việc mới của {khach} kìa, chan không?|Chan luôn, hẹn {han} mà.|Vậy {b} chan trước, tui cổ vũ.
S: Dạ sếp nhận thêm {khach} hả sếp, sếp fomo việc hả?|Fomo tiền lương trả mấy đứa đó.|Dạ, em yêu {khach} liền luôn sếp.
`);
themTR('xong', `
{khach} xong rồi nha, cook quá cháy.|Khách khen không?|Khen "ok". Với khách đó, ok là pháo hoa rồi.
Xong {khach}, tui xin chính thức slay.|Slay được bao lâu?|Tới lúc sếp nhìn qua đây.
S: Dạ xong {khach} rồi sếp, em xin cộng aura.|Cộng một trăm.|Dạ aura đổi ra trà sữa được không sếp?
S: Sếp ơi, {khach} duyệt cái một, plot twist của năm luôn.|Không sửa gì hết hả?|Dạ không, em ngồi chờ họ đổi ý mà họ không đổi. Em sợ ghê.
T: {khach} khen em đó nha.|Dạ khen sao sếp?|Khen "bạn đó nhiệt tình".|Dạ dịch cabin ra là em nói nhiều.
`);
themTR('ramat', `
{sp} ra mắt rồi! Từ nay gọi tui là người của công chúng.|Công chúng có mấy người?|Có mẹ tui, dì tui với {b}.
S: Dạ sếp, {sp} lên sóng rồi, em run như lần đầu bị crush thả tim.|Có ai xài chưa?|Dạ có, em tải ba lần trên ba máy.
`);
themTR('nangcap', `
Bản mới của {sp} lên rồi, glow up dữ chưa.|Thêm {up} hả?|Ừ, bông hoa này nở rồi nha, đừng ai khinh thường.
S: Dạ bản mới {sp} lên rồi sếp, đỉnh nóc kịch trần.|Trần mình bay phấp phới luôn hả?|Dạ sếp biết khúc sau luôn hả, nể sếp ghê.
`);
themTR('mua', `
Mưa vầy ngồi suy là hợp.|Suy gì?|Suy coi ai chịu đội mưa đi mua bánh tráng.
Ông trời khóc kìa {b}.|Chắc mới bị seen không trả lời.|Tội nghiệp, tui thả tim cho ổng nha.
S: Mưa rồi sếp, em có ý tưởng.|Ý tưởng gì?|Dạ trà gừng, bánh chuối, với nghỉ mười phút. Trọn gói ạ.
`);
themTR('nong', `
Mong tiệm máy lạnh thấy cảnh này và đừng làm ngơ.|{a} quay clip than hả?|Ừ, mà điện thoại nóng quá nó tắt luôn.
S: Dạ sếp, nóng vầy aura em bốc hơi hết rồi.|Uống nước đi em.|Dạ em uống rồi, giờ em là món luộc.
`);
themTR('ru_cafe', `
Pha cà phê không {b}? Tui sắp out khỏi server rồi.|Pha đi, lag cả buổi rồi.|Ly này uống vô là sáu mươi khung hình một giây.
S: Dạ em đi pha cà phê, sếp uống cho lên peak không ạ?|Cho {x} ly ít đường.|Dạ, ít đường, nhiều aura.
`);
themTR('ru_bong', `
Bóng bàn, chan đê {b}!|Chan! Thua đừng đổ tại vợt.|Tui chuẩn bị sẵn ba lý do rồi, không có cái vợt.
S: Sếp ơi, chan đê một ván không sếp?|Chan đê là gì em?|Dạ là... kính mời sếp giao lưu thể thao ạ.|Dịch hay lắm. Lấy vợt.
`);
themTR('bongxong', `
Ván này tui thua vì nhường.|Nhường mười một trái liền hả?|Tui ga lăng có hệ thống.
S: Dạ sếp thua nha sếp, sếp đừng ủ tê nha.|Ván sau biết tay {x}.|Dạ em chờ câu đó tuần thứ ba rồi sếp.
`);
themTR('luong', `
S: Dạ sếp tăng lương hả sếp? Sếp là green flag lớn nhất đời em.|Ráng làm tốt nha em.|Dạ, em xin phép khóc một cách chuyên nghiệp.
Tui được tăng lương rồi {b}, tối nay ăn mì hai trứng.|Lên đời dữ.|Giàu sang mà vẫn giữ gốc gác.
`);
themTR('sangluong', `
Lương về rồi {b}, tui giàu được hai tiếng.|Sao có hai tiếng?|Tiếng thứ ba là tiền trọ.
S: Dạ sếp, lương về rồi, em với cái ví làm hòa rồi ạ.|Trước đó giận hả?|Dạ nó ghost em từ giữa tháng.
`);
for (const m of LOI.hoi_qb) if (m.tr && m.l.some(x => x[1].includes('{d}'))) m.khi = c => c.p && c.p.d >= 1; // chưa có ai mới thì đừng khoe

/* Đợt lọc hai (người chơi chê "Để đúng giờ là phóng, khỏi bị chuột rút", "Vậy thêm cho mình một ly"):
   bỏ câu hỏi đáp cho có, câu ví von gượng, câu báo việc không có gì vui. Số là chỗ của đoạn trong LOI. */
for (const [k, l] of Object.entries({
  sang: [1, 5, 17, 18, 24, 25, 29, 34, 36, 39, 40, 42, 43, 44, 45, 46, 53, 57, 58, 59, 60], sangtre: [1, 2, 5], sangmua: [0, 1, 3, 4, 5, 6, 7, 8, 9, 11], sangluong: [0, 4, 5, 7, 8], sang_t2: [2, 4, 7, 8, 11], sang_t6: [0, 4],
  dat_nuoc: [0, 1, 5, 6, 8], ship_toi: [1, 2, 3, 5], ship_di: [1, 2, 3, 4], ship_nham: [1, 5, 6, 8, 10, 11, 12, 17, 18, 19, 20, 21], tra: [1, 3, 4],
  ve: [4, 5, 9, 10, 15, 17, 22, 26, 27, 28, 29], ve_mua: [0, 1, 2, 4, 5, 6], ve_tuan: [0, 2, 5, 7, 11], ve_ot: [0, 1, 2, 4, 5], ot: [1, 10, 11, 12, 13],
  trua_di: [0, 1, 7, 8, 9, 12, 14, 15], trua_o: [1, 2, 3, 8, 9, 13], trua_mua: [2, 4, 6, 7], ru_cafe: [1, 3, 4, 7], ru_lanh: [0, 1, 2], ru_nuoc: [0, 3, 4], ru_vuon: [0, 1, 3],
  giao_h: [6, 7, 8, 14], giao_h_cung: [0, 1, 3, 9, 12], giao_xay: [3, 8], giao_xay_cung: [0, 1, 4], giao_loi: [0, 3], giao_qb: [0, 1, 2], giao_cs: [0, 1, 4], giao_la: [1, 2, 3, 5, 7], xong: [0, 4, 6, 8, 9], nhan: [0, 4],
  hoi_h: [0, 5, 7], hoi_xay: [0, 4, 7, 10], hoi_loi: [3], hoi_qb: [0, 2, 3], chung_xay: [0, 1, 8, 14], chung_h: [1, 7, 8, 12], chung_loi: [0, 1, 3], chung_qb: [0, 1, 2, 4], chung_cs: [2],
  ranh: [0, 2, 4, 8, 9, 10], met: [0, 3, 5, 6, 7], buon: [5, 6, 7], mua: [1, 4, 8, 11], nong: [0, 2, 3, 7], meo: [2], bongxong: [1, 4, 5], ru_bong: [0, 4],
  ve_xong: [0, 1, 2], sangqua_xong: [0, 2, 3], sangqua_ot: [1, 2, 3], ve_met: [0, 1, 2], loinhieu: [2, 4], hetloi: [2], nangcap: [2, 4, 5, 6], up: [0, 3], thuong: [3], giao_mai: [2, 3, 4], giao_trua: [0, 2], sanghan: [0, 2, 4],
  dai: [2, 5, 6, 20, 42, 48, 58, 60, 63, 69], dua: [2, 4, 5, 12, 15, 24, 25, 28, 31, 34, 53, 61, 64, 66, 67, 71, 74, 80, 81, 88, 94]
})) for (const i of l) LOI[k][i].bo = 1;
for (const c of ['dài dài như miếng chả', 'Chắc mới bị seen không trả lời', 'giờ em là món luộc', 'đang khổ, sắp có plot twist', 'Nó báo lỗi. Red flag', 'Flex cái giường', 'bụng trống suy không sâu', 'nghĩ tới rau', 'Dạ có cơn buồn ngủ', 'hai cái gánh hàng rong', 'Deadline thì vẫn đỏ', 'Tội nghiệp, tui thả tim', 'Nữ hoàng hay cây kem']) for (const l of Object.values(LOI)) for (const m of l) if (m.tr && m.l.some(x => x[1].includes(c))) m.bo = 1;

themTR('dat_nuoc', `
S: Sếp ơi, em đặt trà sữa nha, sếp uống gì ạ?|Ai trả?|Dạ em hỏi sếp uống gì là em trả lời luôn rồi đó sếp.
Đặt nước không {b}? Tui có mã giảm hai chục.|Mã đó đơn tối thiểu hai trăm.|Biết vậy mới rủ cả phòng, sống tập thể mà.
Hôm nay tui cai trà sữa.|Tui đang gom đơn nè.|Size lớn, full topping. Mai cai.
T: {x} đặt nước nha, ai uống gì?|Dạ sếp trả hay chia tiền ạ?|{x} trả.|Dạ vậy cho em đổi size lớn.
Ai đặt nước mà ghi chú dài như viết văn vậy?|Tui. "Ít đá, ít ngọt, anh shipper đi cẩn thận".|Ê dễ thương vậy, green flag nha.
`);
themTR('ship_toi', `
Alo, đơn của {cty}, ly nào cũng ghi tên "Người đẹp" là sao?|Dạ em nè!|Trời, giơ tay lẹ hơn tui dựng xe luôn.
Nước tới nè mấy guộc, nay ai là người trả tiền?|Dạ trả online rồi anh.|Hèn chi mặt ai cũng thảnh thơi.
Ship tới rồi! Mấy guộc chạy ra lẹ hơn tui chạy xe nữa.|Tụi em canh bản đồ từ lúc anh còn ở quán.|Hèn gì tui thấy nhột nhột.
`);
themTR('ship_di', `
Tui đi nha, nhớ cho năm sao đó.|Dạ năm sao, thêm nhận xét "anh shipper slay".|Slay là gì cũng được, miễn đừng trừ điểm tui.
Thôi tui chạy, mai uống nữa không?|Dạ mai tụi em cai.|Ừ, hôm bữa cũng nói vậy. Mai gặp.
`);
themTR('ship_nham', `
Ai uống ly của tui rồi?|Đâu có.|Son dính trên ống hút kìa {b}.|...Đã làm gì đâu, đã chạm vào đâu.
{b} cầm ly tui kìa!|Sao biết ly {a}?|Ly tui ghi "không đường", mà mặt {b} đang nhăn.
Sao ly tui vơi một nửa vậy?|Chắc bay hơi.|Bay hơi luôn trân châu hả {b}?
S: Dạ sếp ơi, ly đó của em.|Trên nắp đâu có tên.|Dạ có, sếp xé mất tem rồi còn đâu.|Rồi rồi, mai {x} đền hai ly.
Ly này không đường hả? Nhạt như tin nhắn của crush.|Của tui đó.|Ủa vậy {b} uống cái này tự nguyện luôn hả?
`);
themTR('tra', `
Sếp bao trà sữa kìa {b}!|Có âm mưu gì không?|Kệ, uống trước, thao túng tâm lý tính sau.
S: Dạ em cảm ơn sếp, trà sữa này chữa lành dữ lắm.|Vậy chiều làm việc nha.|Dạ sếp vừa làm em bệnh lại.
`);
themTR('ve', `
{b} dọn đồ lẹ dữ, còn mười phút mà.|Tui dọn từ ba giờ lận.|Nhân viên của năm đây rồi.
Về tới nhà là tui học tiếng Anh liền.|App nó nhắc {a} mấy ngày rồi?|Bốn chục ngày. Giờ nó nhắn "thôi bỏ đi bạn".
Mai gặp nha {b}, đừng nhớ tui quá.|Mai {a} nghỉ luôn cũng được.|Phũ vậy mà nãy mượn tui cục sạc.
S: Dạ em về nha sếp.|Ủa còn năm phút.|Dạ em đi chậm, ra tới cửa là vừa.
S: Sếp ơi hết giờ rồi, sếp ngồi đó ai dám về.|Về đi, {x} có cản đâu.|Dạ sếp không cản, mà sếp ngước lên nhìn.
T: Mai nhớ đi đúng giờ nha em.|Dạ sếp yên tâm.|Hôm qua cũng nói câu này.|Dạ câu đó còn hạn sử dụng mà sếp.
`);
themTR('ve_mua', `
Mưa vầy {b} về bằng gì?|Đặt xe, mà giá nó nhân ba rồi.|Vậy ở lại đi, tui ngồi chê giá chung với {b}.
{b} cho tui đi ké áo mưa cánh dơi nha.|Được, mà ngồi sau không thấy đường đâu.|Tui quen rồi, đời tui có khi nào thấy đường.
S: Dạ sếp có áo mưa không, em mượn.|Có một cái thôi.|Dạ vậy sếp đi taxi cho sang, em mặc giùm sếp.
`);
themTR('ve_tuan', `
Cuối tuần {b} làm gì?|Không làm gì hết.|Cho tui đi chung với.
T: Cuối tuần có kế hoạch gì không em?|Dạ có, em rủ bạn đi biển.|Vui vậy.|Dạ nhóm chat bàn từ năm ngoái rồi sếp, dự án ma đó.
S: Dạ sếp ơi, cuối tuần em tắt điện thoại nha.|Lỡ có việc gấp?|Dạ gấp thì sếp gấp lại, thứ Hai em mở ra.
`);
themTR('ve_ot', `
Tui về trước nha {b}, thương lắm.|Thương thì ở lại phụ.|Thương vừa thôi, bai.
{b} ở lại hả, có cần tui ở chung không?|Cần.|Ủa, tui hỏi xã giao mà.
`);
themTR('ot', `
{b} chụp hình chi vậy?|Đăng story "vẫn còn ở công ty".|Đăng xong rồi về hả?|Đăng xong ngồi chờ người ta thương.
T: Tối rồi, để {x} đặt đồ ăn, ăn gì em?|Dạ gì cũng được sếp.|Vậy cháo trắng nha.|Dạ... gì cũng được trừ câu vừa rồi.
{a} nè, người ta tan làm hết rồi đó.|Đừng nói nữa, tui đang fomo cái giường.|Vậy bấm lưu lẹ rồi mình chạy.
`);
themTR('sang', `
{b} tới sớm ghê, nay ai nhập vậy?|Tui đặt đồng hồ lộn một tiếng.|Biết ngay, chứ {b} đâu phải người như vậy.
Sáng nay tui chạy bộ đó {b}.|Healthy dữ!|Chạy theo xe buýt.|Vẫn tính, đồng hồ tui có ghi calo mà.
{b} uống cà phê chưa mà mặt dữ vậy?|Chưa. Đừng nói chuyện với tui tới tám giờ rưỡi.|Tám giờ hai chín rồi, tui đứng đây chờ.
T: Chào em, hôm qua ngủ sớm không?|Dạ sớm lắm sếp, hai giờ sáng.|Sớm chỗ nào?|Dạ sớm của ngày hôm nay.
S: Dạ chào sếp, em có mua cà phê cho sếp nè.|Trời, tự nhiên tốt vậy?|Dạ em lỡ làm hư cái máy in.
Tối qua tui nói ngủ sớm mà coi thêm một tập.|Một tập thôi mà.|Tập mười sáu. Từ tập một.
`);
themTR('sangmua', `
Mưa vầy mà {b} vẫn tới, nể.|Tới cửa mới nhớ được làm ở nhà.|Ai cho?|Tui tự cho, mà cho trễ quá.
S: Dạ sếp, mưa quá em tính xin nghỉ.|Mà sao em tới?|Dạ em soạn tin nhắn xin nghỉ xong thì tới nơi rồi.
{b} mặc áo mưa trong suốt chi vậy?|Để khoe outfit.|Outfit ướt hết rồi, flop nha.
`);
themTR('sangluong', `
Lương về, {b} mua gì chưa?|Rồi, trong giỏ hàng có mười hai món.|Mua hết hả?|Xóa hết. Ngắm vậy là đủ wow rồi.
T: Nhận lương rồi nhớ để dành nha em.|Dạ em có để dành mà sếp.|Được bao nhiêu rồi?|Dạ được cái ý định.
`);
themTR('sang_t2', `
Ai phát minh ra thứ Hai vậy {b}?|Chi?|Để tui vô bình luận một sao.
T: Thứ Hai rồi, tinh thần sao em?|Dạ tinh thần còn ở Vũng Tàu sếp.|Em đi Vũng Tàu hả?|Dạ không, nó đi một mình.
`);
themTR('trua_di', `
Ăn gì {b}? Tui trong nhóm "ăn gì cũng được" nè.|Vậy {an}.|Ngán.|{an2}?|Ngán. Mà tui dễ tính lắm.
Đi ăn thôi, bữa nay ai chọn quán?|{b} chọn đi, hôm qua tui chọn dở bị chửi rồi.|Không ai chửi, tụi tui im lặng thôi.|Im vậy đau hơn.
S: Sếp đi ăn {an} với tụi em không ạ?|Đi, chờ {x} lấy ví.|Dạ câu tụi em chờ là câu đó đó sếp.
`);
themTR('trua_o', `
{b} chụp hộp cơm lâu dữ, nguội hết rồi.|Chờ chút, điện thoại ăn trước.|Nó no rồi, tới lượt người đi.
{b} nói ăn kiêng mà?|Thì kiêng đói.|Hợp lý tới mức tui không cãi được.
`);
themTR('trua_mua', `
Tui đi mua {an}, {b} gửi gì không?|Mua giùm tui một phần, tiền tui chuyển sau.|"Sau" là năm nào, để tui ghi sổ.
S: Em đi mua cơm, sếp ăn gì ạ?|Cho {x} {an}.|Dạ sếp chuyển khoản luôn hay để em được tiếng hào phóng?
`);
themTR('ru_cafe', `
{b} uống cà phê không, tui pha?|Lần trước {a} pha mặn mà.|Người ta gọi là cà phê muối, hot trend đó.
S: Dạ em pha cà phê cho sếp luôn nha.|Pha ngon không?|Dạ ngon thì khen em, dở thì tại hạt ạ.
`);
themTR('ru_lanh', `
Ai ăn hộp bánh flan của tui trong tủ lạnh rồi?|Có ghi tên không?|Có, ghi bự luôn.|Vậy là biết tên người bị hại rồi, còn thủ phạm thì chịu.
Tui đi mở tủ lạnh coi có gì ăn không.|Có hộp sữa chua của {c} đó.|{b} chưa nói gì hết nha, tui cũng chưa nghe.
`);
themTR('ru_nuoc', `
Đi lấy nước không {b}?|Nay {a} healthy vậy?|Đâu, đi ngang bàn người ta coi có gì hot.
`);
themTR('ru_vuon', `
Lưng tui kêu cái rắc {b} ơi.|Bao nhiêu tuổi rồi mà kêu?|Người thì gen Z, xương khớp thì dân Zalo.
{b} ngồi kiểu gì như con tôm vậy?|Tư thế này tập trung lắm.|Đứng dậy vươn vai đi, bác sĩ mà thấy là đủ tiền mua xe.
`);
themTR('giao_h', `
Tui nhận việc {khach} rồi nha, ai ghen thì chịu.|Có ai ghen đâu.|Diễn tả giùm cho tui có động lực coi.
S: Dạ việc {khach} em nhận nha, em hứa không trễ.|Hứa bằng gì?|Dạ bằng mạng wifi nhà em.
T: Việc {khach} {x} làm nha.|Dạ sếp làm thiệt hay làm rồi giao lại tụi em ạ?|...Làm thiệt.|Dạ em hỏi cho chắc thôi sếp.
`);
themTR('giao_h_cung', `
{b} ơi, tui vô phụ {khach} nè.|Mừng quá, được {pt}% rồi.|Vậy tui làm phần thở phào cuối cùng nha.
T: {x} vô làm {khach} chung với em nha.|Dạ sếp ngồi kế hả?|Ừ, sao vậy?|Dạ để em đóng bớt mấy cái tab.
`);
themTR('giao_xay_cung', `
{b} cho tui làm {sp} chung với.|Được, mà đừng sửa code của tui.|Tui chỉ nhìn thôi, nhìn bằng nút xóa.
T: {x} vô phụ em làm {sp} nha.|Dạ sếp nhớ hồi trước sếp phụ em không?|Nhớ, sao?|Dạ em sửa tới hôm qua mới xong.
`);
themTR('giao_la', `
Việc này tui chưa làm bao giờ.|Vậy sao nhận tỉnh bơ vậy?|Fake it till you make it, đang ở khúc fake.
S: Dạ sếp, cái này em chưa biết làm.|Thì vừa làm vừa học.|Dạ, vậy em mở mười cái video lên rồi đó sếp.
`);
themTR('hoi_h', `
{b} ơi, {khach} được {pt}% thiệt hả?|Thiệt.|Thề đi.|Thề là đang làm tròn lên.
T: Bên {khach} ổn không em?|Dạ ổn sếp.|Ổn thiệt hay ổn kiểu gen Z?|Dạ... kiểu gen Z ạ.
`);
themTR('hoi_xay', `
{b} làm {up} mà lẩm bẩm gì đó?|Đang thuyết phục nó chạy.|Nó chịu chưa?|Nó kêu gặp quản lý.
T: {sp} được {pt}% rồi hả, giỏi dữ.|Dạ sếp khen vậy em hơi sợ.|Sao sợ?|Dạ thường sau câu khen là chữ "mà".|...Mà cái nút này hơi lệch nha.
`);
themTR('hoi_qb', `
Bài mới của {sp} sao rồi {b}?|Có ba bình luận.|Khen không?|Một của mẹ tui, một của {a}, một bán kem trộn.
`);
themTR('chung_qb', `
{b} thấy tui đặt tiêu đề "Bí mật động trời" cho {sp} được không?|Rồi bí mật gì?|App xài miễn phí.|Động trời ghê ha.
Clip {sp} có người bình luận "nhạc gì vậy ad".|Còn app thì sao?|Không ai hỏi app hết. Mà nhạc hay thiệt.
`);
themTR('chung_xay', `
{b} coi giùm tui sao nó không chạy?|Lưu chưa?|...Tui đi pha cà phê chút.
Ai viết ghi chú "đừng đụng, hư ráng chịu" ở đây vậy?|Tui đó, năm ngoái.|Sao không ghi lý do?|Lúc đó tui cũng có biết đâu.
`);
themTR('ranh', `
{b} ơi, tui rảnh nè, có drama gì kể nghe coi.|Đang làm mà.|Vừa làm vừa kể, đa nhiệm lên.
T: Em rảnh hả, lại đây {x} nhờ.|Dạ em bận liền ngay lúc sếp nói đó.|Khéo ghê. Lại đây.|Dạ tới liền sếp, em giỡn chút mà.
S: Sếp ơi em hết việc rồi.|Giỏi, vậy làm thêm việc nữa nha.|Dạ phải chi em nói chậm lại năm phút.
`);
themTR('met', `
S: 1>Em ổn không, nhìn đuối quá.|0>Dạ em ổn, chữ "ổn" này sếp đừng dịch cabin nha.|1>Dịch rồi. Mai nghỉ một bữa đi.
1>{a} ngủ được mấy tiếng?|Bốn tiếng, tính luôn lúc nằm lướt điện thoại.|1>Vậy trừ ra còn bốn chục phút đó.
`);
themTR('mua', `
Mưa rồi, {b} có đem áo mưa không?|Có, để ở nhà cho nó khỏi ướt.|Yêu thương đồ đạc vậy ai chơi lại.
{b} quay mưa đăng story hả?|Ừ, chèn nhạc buồn.|Buồn gì?|Chưa biết, đăng trước rồi kiếm lý do sau.
`);
themTR('nong', `
Nóng quá {b} ơi, tui muốn chui vô tủ lạnh.|Chật lắm, hộp cơm của {c} trong đó rồi.|Vậy kêu nó dọn ra, tui trả tiền nhà.
S: Sếp ơi, mình mua máy lạnh đi sếp.|Để {x} tính.|Dạ sếp tính lẹ, chứ lớp trang điểm của phòng mình trôi hết rồi.
`);
themTR('dai', `
Tui mới bị mẹ chặn story {b} ơi.|Ngược đời vậy?|Mẹ đi chơi với bạn mà nói với tui là ở nhà.|Rồi sao {a} biết?|Dì tui tag mẹ vô.
Tui nhắn crush "hôm nay trời đẹp ha".|Crush trả lời sao?|Gửi link dự báo thời tiết.|Rồi {a} nói gì?|Tui cảm ơn. Giờ ngày nào cũng nhận bản tin.
Tui thử không mua hàng online một tháng.|Được mấy ngày?|Ngày đầu tui mua cuốn sách dạy tiết kiệm.|Rồi sao?|Được miễn phí giao nếu mua thêm, nên tui mua thêm.
Bữa tui đi ăn với bạn, tới lúc trả tiền ai cũng đi vệ sinh.|Rồi {a} trả hả?|Đâu, tui đi trước tụi nó mà.|Vậy ai trả?|Bốn đứa gặp nhau trong nhà vệ sinh.
Hồi đi xin việc, người ta hỏi năm năm nữa tui ở đâu.|{a} nói sao?|Tui nói chắc vẫn ở trọ, nếu chủ nhà không tăng tiền.|Rồi đậu không?|Đậu, người phỏng vấn cũng ở trọ.
`);
themTR('dua', `
{b} ơi, tui nhắn mà sao không trả lời?|Tui ngồi cách {a} một mét.|Thì tui muốn có thông báo cho vui mà.
Tui với {b} chụp chung tấm hình coi.|Rồi, đẹp đó.|Tui đẹp thôi, {b} nhắm mắt.|Vậy chụp lại!|Đăng rồi.
{b} đang nhắn ai mà cười tủm tỉm vậy?|Khách.|Khách nào mà thả tim qua lại?|Khách... tiềm năng.
{b} có tin tình yêu sét đánh không?|Có.|Tui bị rồi, với ổ bánh mì {b} đang cầm.
Tui nhận xét thiệt nha, {b} hơi khó gần.|Sao vậy?|Bàn {b} xa bàn tui quá, đi mỏi chân.
{b} giới thiệu bản thân bằng ba từ coi.|Chăm, ngoan, hiền.|Dữ liệu không khớp ba lần liên tiếp.
Tui đổi hình đại diện rồi, {b} thấy sao?|Ai vậy?|Tui mà.|App nào vậy, cho tui xin tên.
S: Sếp ơi, sếp có xài filter không?|Không, sao em hỏi?|Dạ tại sếp ngoài đời với hình trên web lệch nhau hai múi giờ.
S: Dạ sếp, trong nhóm chat không có sếp...|Khoan, nhóm nào?|Dạ... dạ mạng lag quá sếp ơi, em không nghe gì hết.
T: Sao nhóm chat im vậy ta?|Dạ chắc mọi người bận sếp.|Hay có nhóm khác?|Dạ sếp overthinking rồi, làm gì có... "nhóm số hai".
`);
themTR('ve_xong', `
Xong {khach2} rồi, tối nay tui mở tiệc.|Tiệc gì?|Tiệc ngủ, khách mời có mình tui.
S: Dạ sếp ơi, xong {khach2} rồi, tối nay có tiệc không ạ?|Muốn ăn gì?|Dạ em hỏi vậy là có tiệc rồi đó sếp.
`);
themTR('sangqua_xong', `
Hôm qua xong {khach2}, tui đăng story mà {b} không thả tim.|Có mà.|Thả mặt cười đâu tính, phân biệt đối xử ghê.
S: Dạ sếp, hôm qua xong {khach2}, bữa nay em xin làm chậm lại chút.|Chậm cỡ nào?|Dạ cỡ mạng nhà em lúc mưa.
`);
themTR('ve_met', `
Tui đuối rồi {b}, cõng tui về đi.|Tui cũng đuối.|Vậy mình bắt chung xe, mỗi người mệt một nửa.
S: Dạ sếp, em hết pin rồi ạ.|Về nghỉ đi, mai vô trễ một tiếng cũng được.|Dạ tự nhiên pin em lên lại bốn chục phần trăm.
`);
themTR('sanghan', `
Bữa nay tới hẹn {khach} đó {b}, được {pt}% rồi.|Còn lại thì sao?|Còn lại là phép màu, với hai ly cà phê.
`);
