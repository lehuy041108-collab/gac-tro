'use strict';
/* LỜI THOẠI PHẦN SÁU: anh shipper. Mặc định shipper mở lời rồi hai bên thay phiên nhau (ai vừa nói xong không phải shipper thì tới shipper); ghi sẵn "0>", "1>", "3>" thì theo đó (3 là shipper).
   ship_ky là chuyện dài của anh shipper, kể lần lượt mỗi chuyến một khúc (chọn ở thoaiShip trong ship.js). */
const themSP = (k, t, khi) => { for (const d of t.trim().split('\n')) { let tr = 0; C(k, d.trim().split('|').map(x => { const y = /^[0-3]>/.test(x) ? x : (tr === 3 ? '0>' : '3>') + x; tr = +y[0]; return y; }).join('|'), { zz: 1, tr: 1, ...(khi ? { khi } : {}) }); } };
const laThu = (...n) => c => n.includes(c.thu);

themSP('ship_toi', `
Alo, tui tới rồi nè, mà bấm chuông không ai ra.|Dạ nhà em đâu có chuông.|Hèn chi, nãy giờ tui bấm cái công tắc đèn.
Đơn của {cty} đây, thơm từ đầu hẻm tới cuối hẻm!|Dạ anh có uống thử không đó?|Đâu có, tui hít thôi, hít không tính tiền.
Trà sữa tới! Khoan, đọc mật khẩu mới giao.|Dạ... "anh shipper đẹp trai"?|Đúng rồi, ly nào của ai lấy đi.
Tới nơi rồi, trễ hai phút, mấy guộc đừng trừ sao nha.|Dạ sao trễ vậy anh?|Tui dừng lại chụp hình con mèo... à thôi, kẹt xe.
Cơm nước gì chưa mấy guộc?|Dạ rồi, anh ăn chưa?|Tui ăn bụi, no lắm.
Giao hàng đây! Ghi chú của đơn này dài hơn hợp đồng thuê nhà nữa.|Dạ tụi em dặn kỹ cho anh đỡ gọi.|Tui đọc xong thì trà tan hết đá.
Đơn này sáu lần đổi topping đó nha!|Dạ tại tụi em bỏ phiếu.|Kết quả bầu cử tới rồi đây.
Nước tới nè! Ai tên "Đừng Gọi Em Đang Họp"?|Dạ em, mà em họp xong rồi.|Tui nhìn là biết, họp gì mà cầm sẵn ống hút.
Hàng tới! Nhẹ tay nha, trong này có một ly đang giận.|Dạ ly nào giận?|Ly bị tui thắng gấp ở ngã tư đó.
Mấy guộc ơi, app chỉ tui đi vòng ra tận bờ kè!|Trời, rồi sao anh tới được?|Tui nghe theo mùi mì gói phòng này.
Đơn tới! Bữa nay mấy guộc đặt cao tay dữ, toàn size lớn.|Dạ nay có người bao.|Biết ngay, tiền mình thì toàn size nhỏ.
Có trà đây! Mà sao ai cũng nhìn tui như nhìn người yêu vậy?|Dạ tụi em nhìn cái bịch trên tay anh.|Đau, mà quen rồi.
Tui gọi ba cuộc không ai bắt máy nha!|Dạ số lạ tụi em sợ lừa đảo.|Lừa đảo nào mà đem trà sữa tới tận cửa.
Ship đây! Tầng này wifi mạnh ghê, điện thoại tui tự bắt luôn.|Ủa sao anh biết mật khẩu?|Hôm bữa mấy guộc dán ngay cửa đó.
Trà tới nè! Bữa nay tui mới cắt tóc, có ai thấy gì không?|Dạ anh đội nón bảo hiểm mà.|Ờ ha. Vậy tin tui đi, đẹp lắm.
Giao tới nơi, không đổ một giọt!|0>Đỉnh nóc luôn anh.|1>Anh chạy kiểu gì hay vậy?|Tui tưởng tượng trên xe là trứng gà má tui gửi.
`);
themSP('ship_toi', `
Lại là tui đây! Mấy guộc nhớ tui hay nhớ trà sữa?|Dạ nhớ anh.|Nói lẹ quá, biết liền là nhớ trà sữa.
App hỏi tui "khách quen hay khách lạ".|Dạ anh chọn gì?|Tui chọn "khách ruột", mà nó không có nút đó.
Tui thấy đơn của {cty} là tui giựt liền nha.|Dạ quý tụi em vậy hả anh?|Quý, mà phòng này gần chỗ tui đậu xe nữa.
Bữa nay ai đặt vậy? Hôm bữa đứa nào nói cai trà sữa đâu?|Dạ... nó đang núp sau cái màn hình.|Ra đi em, ly của em size lớn nè.
Mấy guộc uống vậy hoài tui sắp mua được xe mới rồi.|Dạ vậy có phần của tụi em không?|Có, cho mấy guộc cái bánh trước.
`, () => (G.sl || 0) > 3);
themSP('ship_toi', `
Trời ơi mưa dữ, trà của mấy guộc khô ráo, còn tui thì không.|Trời, anh lấy khăn lau đi.|Khoan, để tui chụp hình gửi má tui, kể công cái đã.
Ai đặt trà đá giữa trời mưa vậy?|Dạ tâm trạng cần thì mình phải chiều anh.|Tâm trạng ở trong nhà, còn tui ở ngoài đường nè.
Mưa vầy mà đơn vẫn nổ ầm ầm.|Dạ tụi em thương anh lắm.|Thương thì lần sau đặt lúc trời tạnh nha.
`, () => G.rain);
themSP('ship_toi', `
Nắng gì mà cái yên xe tui chiên trứng được luôn.|Dạ rồi anh ngồi sao?|Tui đứng.
Cho tui đứng ké cái quạt mười giây nha.|Dạ đứng đi anh.|...Mười giây của tui là theo giờ Việt Nam nha.
`, () => !G.rain && G.min > 660);
themSP('ship_toi', `Thứ Sáu nên đơn nào cũng size lớn hết trơn.|Dạ xả stress cuối tuần đó anh.|Còn thứ Hai thì toàn cà phê đen, nhìn đơn là biết ai còn sống.`, laThu('thứ Sáu'));
themSP('ship_toi', `Thứ Hai mà mấy guộc uống trà sữa rồi hả?|Dạ thuốc trợ tim đó anh.|Vậy nãy giờ tui chạy xe cứu thương.`, laThu('thứ Hai'));
themSP('ship_toi', `
Trời ơi chỗ mới bự dữ, bảo vệ hỏi tui đi đâu.|Dạ anh nói sao?|Tui nói tui là đối tác chiến lược, ổng mở cửa liền.
Hồi mấy guộc ở phòng trọ, tui leo một hơi là tới.|Dạ giờ có thang máy rồi mà anh.|Thang máy đông quá, tui lên tới nơi mà ai cũng biết mấy guộc uống gì.
`, () => G.stage > 1);

themSP('ship_di', `
Thôi tui đi, đơn kế khách ghi "gấp, sắp chia tay".|Trời, họ đặt gì vậy anh?|Hai ly trà sữa. Chắc còn cứu được.
Tui đi nha, còn phải lên lầu năm không thang máy.|Dạ khách nào ác vậy?|Phòng tập gym, họ nói leo cho khỏe.
0>Anh có uống gì không, tụi em mời.|Thôi, tui chạy trà sữa cả ngày, thấy trân châu là chóng mặt.|0>Vậy anh thích uống gì?|Trà đá, ngồi yên một chỗ mà uống.
Đi đây, mấy guộc làm việc đi, đừng lướt điện thoại nữa.|Dạ sao anh biết?|Đơn đặt lúc hai giờ, giờ hành chính đó.
0>Anh cho em xin số để lần sau đặt thẳng nha.|Được, mà tui bắt máy lúc nào không chạy.|0>Lúc nào anh không chạy?|Lúc ngủ.
Tui đi nha, cho tui năm sao, tui cho lại mấy guộc năm sao.|Dạ khách mà cũng được chấm hả anh?|Chấm trong lòng thôi, mà khắt khe lắm.
0>Anh chạy từ sáng tới giờ mấy đơn rồi?|Ba chục.|0>Trời, tụi em làm từ sáng được đúng một việc.|Vậy mà ai cũng than mệt hơn tui.
Khoan, cho tui sạc ké năm phần trăm pin.|Dạ sạc đi anh.|Thôi khỏi, khách kế gọi rồi. Đời tui toàn năm phần trăm vậy đó.
Tui đi đây, mấy guộc có gì gửi về cho đời không?|Dạ gửi lời than.|Hết chỗ rồi, thùng tui chở toàn lời than không.
0>Anh ơi, còn dư cái bánh nè, anh cầm đi.|Trời, giao hàng mà lời luôn.|0>Đánh giá năm sao của tụi em đó.|Kiểu đánh giá này nên phổ biến.
Chào nha, tui đi giao cho một công ty cũng làm app nè.|Dạ công ty nào vậy anh?|Bí mật. Mà bên đó mặt ai cũng buồn hơn bên này.
Tui hỏi thiệt, mấy guộc ngồi máy tính cả ngày là làm gì vậy?|0>Dạ tụi em sửa lỗi.|Ai làm ra lỗi?|1>Dạ... cũng tụi em.|Hèn chi có việc hoài.
0>Anh chạy xe có nghe nhạc không?|Nghe chớ, toàn nhạc suy.|0>Sao lại nhạc suy?|Bài nào vui là tui chạy quá tốc độ.
Thôi đi nha, bữa nay tui đủ chỉ tiêu là về sớm.|Dạ còn mấy đơn nữa anh?|Mười hai. Sớm là sớm của ngày mai.
0>Anh giữ gìn sức khỏe nha.|Mấy guộc mới giữ đó, ngồi gì mà lưng cong như dấu hỏi.|0>...Cả phòng tự nhiên ngồi thẳng lên luôn.
Tui đi đây, ly nào uống xong nhớ bỏ thùng rác nha.|Dạ tụi em gom lại trồng cây.|Câu này phòng nào cũng nói, chưa thấy phòng nào có rừng.
`);
themSP('ship_di', `
Đi nha, hẹn {thu} tuần sau.|Dạ sao anh biết tuần sau tụi em đặt?|Tui thuộc lịch thèm của phòng này rồi.
Thôi tui chạy, nhớ mặt nhau vậy mà chưa ai biết tên tui.|0>Dạ anh tên gì ạ?|Tên trên app đó, có ai đọc đâu.|1>Dạ em có đọc, tên anh là "Tài xế đang tới".
Mấy guộc tuyển người chưa, tui nộp đơn.|Dạ anh có kinh nghiệm gì?|Mười năm chưa trễ deadline nào quá hai phút.|0>...Anh hơn cả phòng này rồi đó.
`, () => (G.sl || 0) > 3);
themSP('ship_di', `
0>Mưa vầy anh đi được không?|Được, tui có áo mưa, cái xe thì không.|0>Xe đâu có cảm.|Nó ho từ hồi tháng trước rồi đó.
Mưa mà đơn được cộng tiền, nên tui vừa ướt vừa vui.|Dạ vui nhiều hay ướt nhiều anh?|Tới tối đếm tiền rồi mới biết.
`, () => G.rain);
themSP('ship_di', `Cuối tuần rồi, mấy guộc nghỉ hai ngày hả?|Dạ, còn anh?|Mấy guộc nghỉ ở nhà đặt đồ ăn, thì tui nghỉ kiểu gì.`, laThu('thứ Sáu'));

/* chuyện dài của anh shipper: chị pha trà, rồi chiếc xe cũ tên Xí Muội */
themSP('ship_ky', `
Mấy guộc trẻ, chỉ tui cái này coi: làm quen người ta thì nhắn gì?|0>Dạ người ta là ai vậy anh?|Chị pha trà ở quán này nè. Tui lấy hàng ba tháng rồi mà mới nói được câu "đơn số mấy".
Tui nhắn chị pha trà rồi nha!|0>Dạ anh nhắn gì?|"Đơn số bốn mươi hai xong chưa".|0>Anh ơi, đó là đi làm mà.
Bữa nay chị pha trà cho tui một ly, không tính tiền.|0>Trời, green flag!|1>Có ghi gì trên ly không anh?|Có, ghi "ly hư, đừng giao cho khách".
Tui hỏi chị pha trà thích uống gì.|0>Dạ chị nói sao?|Nói "bán cả ngày rồi, thích nước lọc".|0>Vậy anh mua nước lọc chưa?|Mua nguyên thùng, chị phải kêu người ra khiêng phụ.
Mấy guộc ơi, chiều nay chị pha trà rủ tui đi ăn hột vịt lộn!|0>Trời ơi đỉnh nóc kịch trần!|1>Anh nhớ đừng nhắc đơn hàng nha.|Tui ráng. Mà lỡ chị kêu món lâu quá thì sao?
Đi ăn với chị pha trà vui lắm mấy guộc.|0>Dạ rồi sao anh?|Chị nói tui là người duy nhất nói cảm ơn mỗi lần lấy hàng.|0>Vậy ba tháng nay anh thả thính mà không biết luôn.
Từ nay ly của phòng này đầy hơn chút nha.|0>Dạ sao vậy anh?|Tui kể chị pha trà nghe mấy guộc bày kế cho tui.|0>Vậy tụi em ăn lương bằng trân châu rồi.
Xe tui bữa nay tắt máy giữa cầu, mấy guộc tin không.|0>Dạ rồi sao anh?|Tui năn nỉ nó, gọi nó là Xí Muội, tự nhiên nó nổ.|0>Vậy từ nay nó có tên rồi đó.
Xí Muội bữa nay giở chứng, chỉ chịu quẹo trái.|0>Dạ rồi anh tới đây bằng cách nào?|Quẹo trái ba lần là thành quẹo phải. Mười năm đi học giờ mới xài tới toán.
Xí Muội vô tiệm rồi, tui chạy xe mượn.|0>Dạ xe mượn êm không anh?|Êm, mà không có tình cảm. Đèn đỏ nó không tắt máy, tui thấy trống vắng.
Xí Muội về rồi! Thợ thay gần hết đồ trong máy.|0>Vậy nó còn là Xí Muội không anh?|Tui kêu tên, nó tắt máy cái rụp. Đúng nó rồi.
`);

themSP('ship_nham', `
Khoan khoan, đếm lại coi, sao tui còn cầm một ly?|0>Của ai chưa nhận?|1>Của em, em đang giả bộ không thèm.|Thèm thì nói, tui đứng mỏi tay rồi.
Ly này tên "Bé Bự", ai nhận?|0>...|1>Nhận đi {a}, hôm qua tự đặt mà.|0>Dạ em nhận thay cho bạn em.
Ly này ghi "ít đường, nhiều tình", quán gọi hỏi tui nhiều cỡ nào.|0>Dạ anh trả lời sao?|Tui nói cho thêm thạch.
Tui nói trước nha, ai uống lộn thì tự xử, tui không làm nhân chứng.|0>{b} uống lộn của em kìa anh!|Tui không thấy gì hết. Mà đúng là lộn thiệt.
Ly không đá của ai?|1>Của em, em đang giữ giọng.|0>{b} làm ở đây chứ có đi hát đâu.|1>Tối nay karaoke mà.
`);
themSP('ship_nham', `
0>{b} chụp hình ly nước xong chưa, tui khát quá.|1>Chờ chút, tay {a} lọt vô khung.|0>Tay tui cầm ly của tui mà.|1>Vậy cho tay làm mẫu luôn, đừng nhúc nhích.
0>Ly {b} màu gì ghê vậy?|1>Khoai môn đó.|0>Nhìn như nước rửa cọ.|1>Uống thử đi.|0>...Cho tui xin lại câu hồi nãy.
0>{b} đổi ly với tui không?|1>Chi vậy?|0>Tui lỡ đặt healthy.|1>Tự làm tự uống đi.
0>Tui xin một miếng thôi nha {b}.|1>Một miếng thôi đó.|0>...|1>Miếng gì mà nghe tiếng rột rột ở đáy ly vậy {a}!
0>{b} cắm ống hút giùm tui đi.|1>Lớn vậy mà không biết cắm hả?|0>Lần trước tui cắm, trà văng trúng khách đang họp.
0>Sao {b} được hai lớp kem?|1>Tui ghi chú "hôm nay em buồn".|0>Trời, tui ghi "cảm ơn quán" mà được có cái ống hút.
0>Ai để ly sát mép bàn vậy, tim tui yếu lắm nha.|1>Tui đó, sống là phải thử thách.|0>Nó đổ là {b} thử thách với cây lau nhà.
0>{b} nói đang giảm cân mà?|1>Thì tui kêu ít đá.|0>Đá đâu có mập.|1>Vậy là tui giảm nhầm chỗ rồi.
0>Ly này hai chục rưỡi, {b} chuyển khoản tui nha.|1>Chuyển rồi.|0>Chuyển hai chục, còn rưỡi đâu?|1>Phí tình bạn.
0>Trân châu cuối cùng nằm dưới đáy, hút hoài không lên.|1>Bỏ đi.|0>Không, tui với nó phải có một đứa thắng.
0>{b} uống hết rồi hả, ly còn chưa kịp lạnh tay.|1>Uống lẹ để khỏi bị xin.|0>Tui đang tính xin thiệt.
`);
themTR('ship_nham', `
S: Sếp ơi, sếp uống ly nào em cắm ống hút cho.|Cưng vậy, muốn xin gì?|Dạ muốn xin miếng thạch trong ly sếp thôi.
S: Dạ ly này không đường, của sếp phải không ạ?|Đâu, {x} kêu một trăm phần trăm đường mà.|Dạ em thấy sếp ngọt sẵn rồi nên em sửa lại.
S: Sếp uống trà đào hả, em tưởng sếp chỉ uống cà phê đen cho giống sếp.|Cà phê đắng lắm.|Dạ em giữ bí mật này cho, giá một ly.
S: Dạ sếp, ly của sếp có tên "Sếp Đẹp" đó.|Em đặt tên hả?|Dạ quán tự ghi, em chỉ đọc cho quán nghe thôi.
S: Sếp ơi, sếp uống hết rồi hả?|Rồi, sao em?|Dạ em mới chuẩn bị xin một miếng, em tập câu đó từ đầu hẻm.
S: Dạ sếp cho em đổi ly nha, ly em lạt quá.|Em đặt ít đường mà.|Dạ em đặt lúc có ý chí, giờ hết rồi sếp.
`);
for (const [k, l] of [['dat_nuoc', `
Đặt nước không {b}, tui mời.|Thiệt hả?|Tui mời đặt, còn tiền thì chia.
{b} đặt nước chưa? Tui thấy anh shipper đang rảnh.|Sao biết?|Tui coi bản đồ, ảnh đứng yên ở đầu hẻm nãy giờ. Tội lắm.
Bữa nay thử quán mới không {b}?|Quán này có mấy sao?|Bốn sao rưỡi, mà nửa sao bị trừ vì "ngon quá hết tiền".
{b} ơi, tui bỏ vô giỏ rồi, có phí giao mười lăm ngàn.|Vậy mua thêm cho khỏi phí.|Thêm ba ly rồi, tiết kiệm được mười lăm, tốn thêm một trăm.
Uống gì {b}, chọn lẹ đi, mã còn hai phút.|Khoan, tui đang đọc thực đơn.|Hết mã rồi. {b} nợ cả phòng hai chục.
S: Sếp ơi, em lỡ bấm đặt nước cho cả phòng rồi.|Lỡ bao nhiêu ly?|Dạ lỡ đủ người, lỡ đúng vị luôn sếp.
S: Dạ sếp uống bao nhiêu phần trăm đường ạ?|Ba chục thôi.|Dạ, còn bảy chục em xin nhận giùm.
`]]) themTR(k, l);
