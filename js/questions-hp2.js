/*
 * Ngân hàng câu hỏi Học phần II — Công tác quốc phòng và an ninh.
 * Nhập lại từ đề gốc, giữ nguyên đáp án đúng của đề. Cùng mẫu với js/questions.js.
 */
(function () {
  "use strict";

  var TOPICS = [
    { id: "dbhb", short: "Diễn biến hòa bình", name: "Phòng chống chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ", icon: "shield", tone: "red" },
    { id: "dttg", short: "Dân tộc, tôn giáo", name: "Phòng chống lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng", icon: "users", tone: "gold" },
    { id: "mt", short: "Bảo vệ môi trường", name: "Bảo vệ môi trường, ứng phó biến đổi khí hậu", icon: "star", tone: "green" },
    { id: "atgt", short: "An toàn giao thông", name: "Phòng chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông", icon: "alert", tone: "blue" },
    { id: "tp", short: "Danh dự, nhân phẩm", name: "Phòng chống tội phạm xâm phạm danh dự, nhân phẩm của người khác", icon: "scale", tone: "gold" },
    { id: "attt", short: "An toàn thông tin", name: "An toàn thông tin, an ninh mạng", icon: "shield-check", tone: "blue" },
    { id: "antt", short: "An ninh phi truyền thống", name: "An ninh phi truyền thống", icon: "layers", tone: "red" },
    { id: "tnb", short: "Vùng đất Tây Nam Bộ", name: "Chủ quyền của Việt Nam đối với vùng đất Tây Nam Bộ", icon: "landmark", tone: "green" }
  ];

  var BANK = [];
  var counters = {};
  function Q(topic, q, options, answer, note) {
    counters[topic] = (counters[topic] || 0) + 1;
    BANK.push({ id: topic + "-" + counters[topic], topic: topic, q: q, options: options, answer: answer, note: note || "" });
  }

  /* ================= PHÒNG CHỐNG CHIẾN LƯỢC “DIỄN BIẾN HÒA BÌNH”, BẠO LOẠN LẬT ĐỔ ================= */
  Q("dbhb", "Anh (Chị) cho biết hiện nay chủ nghĩa đế quốc và các thế lực thù địch, âm mưu chống phá cách mạng nước ta bằng chiến lược gì?", [
    "Chiến lược “trả đũa ồ ạt”",
    "Chiến lược “phản ứng nhanh”",
    "Chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ",
    "Chiến lược “vượt trên ngăn chặn”"
  ], "C");
  Q("dbhb", "Anh (Chị) cho biết chiến lược “Diễn biến hòa bình” do lực lượng nào tiến hành?", [
    "Chủ nghĩa đế quốc và các thế lực phản động tiến hành",
    "Chủ nghĩa đế quốc đứng đầu là Mỹ và các thế lực phản động tiến hành",
    "Chủ nghĩa đế quốc và các phần tử cơ hội tiến hành",
    "Chủ nghĩa đế quốc và các phần tử quá khích tiến hành"
  ], "A");
  Q("dbhb", "Anh (Chị) cho biết đối tượng chiến lược “Diễn biến hòa bình” là những nước nào?", [
    "Các nước xã hội chủ nghĩa",
    "Các nước tiến bộ",
    "Các nước xã hội chủ nghĩa và các nước tiến bộ",
    "Các nước đối lập về chính trị đối với CNĐQ"
  ], "C");
  Q("dbhb", "Anh (Chị) cho biết biện pháp chủ yếu của chiến lược “Diễn biến hòa bình” là gì?", [
    "Không sử dụng chiến tranh.",
    "Răn đe quân sự, kết hợp với lật đổ",
    "Sử dụng các thủ đoạn chống phá về: Kinh tế, chính trị, tư tưởng, văn hoá, xã hội, đối ngoại, an ninh.",
    "Phi quân sự"
  ], "D");
  Q("dbhb", "Anh (Chị) cho biết nội dung chủ yếu của chiến lược “Diễn biến hòa bình” chống phá XHCN là gì?", [
    "Sử dụng mọi thủ đoạn phi quân sự.",
    "Kích động các mâu thuẫn trong xã hội, tạo ra các lực lượng chính trị đối lập.",
    "Coi trọng khích lệ lối sống tư sản và từng bước làm phai nhạt mục tiêu, lí tưởng xã hội chủ nghĩa ở một bộ phận giới trẻ.",
    "Tất cả các đáp án trên"
  ], "D");
  Q("dbhb", "Anh (Chị) cho biết sự hình thành và phát triển của chiến lược “Diễn biến hòa bình” qua mấy giai đoạn?", [
    "2",
    "3",
    "4",
    "5"
  ], "A");
  Q("dbhb", "Anh (Chị) cho biết mốc thời gian ra đời của chiến lược “Diễn biến hòa bình”?", [
    "Tháng 10/1946",
    "Tháng 12/1946",
    "Tháng 10/1947",
    "Tháng 12/1947"
  ], "B");
  Q("dbhb", "Anh (Chị) cho biết ai là người đầu tiên đề xuất chiến lược “Diễn biến hòa bình”?", [
    "Ken nan",
    "Harry Truman",
    "Aixenhao",
    "Ních Xơn"
  ], "A");
  Q("dbhb", "Anh (Chị) cho biết mốc thời gian nào Mĩ tuyên bố bình thường hoá quan hệ Việt Nam để sử dụng “Diễn biến hòa bình” chống phá cách mạng Việt Nam?", [
    "Ngày 11/6/1995",
    "Ngày 11/7/1995",
    "Ngày 11/8/1995",
    "Ngày 11/9/1995"
  ], "B");
  Q("dbhb", "Anh (Chị) cho biết hiện nay CNĐQ xác định nước nào là trọng điểm chống phá của chiến lược “Diễn biến hòa bình”?", [
    "Trung Quốc",
    "Triều Tiên",
    "Cu ba",
    "Việt Nam"
  ], "D");
  Q("dbhb", "Anh (Chị) cho biết hiện nay CNĐQ xác định chống phá trên lĩnh vực nào là ngòi nổ của chiến lược “Diễn biến hòa bình” chống phá cách mạng Việt Nam?", [
    "Chính trị",
    "Kinh tế",
    "Dân tộc, tôn giáo",
    "Ngoại giao"
  ], "C");
  Q("dbhb", "Anh (Chị) cho biết mục tiêu của các thế lực thù địch thực hiện “Diễn biến hoà bình”, bạo loạn lật đổ ở Việt Nam là gì?", [
    "Chi phối về kinh tế và buộc ta lệ thuộc vào chúng.",
    "Thực hiện âm mưu xóa bỏ vai trò lãnh đạo của Đảng, xóa bỏ chế độ XHCN, đưa nước ta theo con đường CNTB và lệ thuộc vào CNĐQ",
    "Lôi kéo Việt Nam đi theo chúng và chuyển hóa theo quỹ đạo của chủ nghĩa tư bản",
    "Xóa bỏ nền văn hóa tiên tiến, đậm đà bản sắc dân tộc."
  ], "B");
  Q("dbhb", "Anh (Chị) cho biết âm mưu “Diễn biến hòa bình” xác định tiến công trên lĩnh vực nào là “mũi đột phá” và là nội dung trọng yếu, là vũ khí lợi hại nhất?", [
    "Kinh tế",
    "Chính trị",
    "Tư tưởng - văn hóa",
    "Quốc phòng - An ninh"
  ], "C");
  Q("dbhb", "Anh (Chị) cho biết một trong những nội dung kẻ thù lợi dụng để chống phá cách mạng Việt Nam về vấn đề dân tộc là gì?", [
    "Lợi dụng các mâu thuẫn nội bộ trong đồng bào dân tộc để kích động bạo loạn",
    "Lợi dụng những khó khăn ở vùng đồng bào dân tộc ít người và những tồn tại do lịch sử để lại.",
    "Lợi dụng các mâu thuẫn giữa các dân tộc do nhiều nguyên nhân gây ra.",
    "Lợi dụng các hủ tục lạc hậu của đồng bào dân tộc để kích động."
  ], "B");
  Q("dbhb", "Anh (Chị) cho biết nội dung nào sau đây nằm trong âm mưu “Diễn biến hòa bình” trên lĩnh vực tư tưởng - văn hóa chống phá Việt Nam của các lực lượng thù địch?", [
    "Xóa bỏ chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh, phá vỡ nền tảng tư tưởng của Đảng Cộng sản Việt Nam và của toàn xã hội ta.",
    "Truyền bá tư tưởng tư sản vào các tầng lớp nhân dân.",
    "Thực hiện “xâm nhập” về văn hóa, làm mất bản sắc dân tộc của nền văn hóa Việt Nam, làm phai mờ các giá trị văn hóa truyền thống và cách mạng, gieo rắc văn hóa tư sản phản động, suy đồi.",
    "Tất cả các nội dung trên."
  ], "D");
  Q("dbhb", "Anh (Chị) cho biết quan điểm chỉ đạo phòng chống chiến lược “Diễn biến hòa bình” của Đảng và Nhà nước ta gồm mấy nội dung?", [
    "3",
    "4",
    "5",
    "6"
  ], "A");
  Q("dbhb", "Anh (Chị) cho biết phương châm tiến hành xử lí khi có bạo loạn diễn ra là gì?", [
    "Linh hoạt, khôn khéo, đúng đối tượng. Sử dụng lực lượng và phương pháp đấu tranh phù hợp, không để lan rộng, kéo dài",
    "Kiên quyết, mềm dẻo, đúng đối tượng, không để lan rộng, kéo dài",
    "Nhanh gọn, kiên quyết, triệt để, đúng đối tượng, không để lan rộng, kéo dài",
    "Chủ động, kiên quyết, khôn khéo xử lý tình huống và giải quyết hậu quả khi có bạo loạn xảy ra, giải quyết các vụ gây rối không để phát triển thành bạo loạn."
  ], "D");
  Q("dbhb", "Anh (Chị) cho biết các hình thức bạo loạn lật đổ gồm những hình thức nào?", [
    "Bạo loạn chính trị; bạo loạn quân sự.",
    "Bạo loạn chính trị; bạo loạn vũ trang; bạo loạn quân sự.",
    "Bạo loạn chính trị; bạo loạn vũ trang; Kết hợp bạo loạn chính trị với bạo loạn vũ trang.",
    "Bạo loạn chính trị; bạo loạn vũ trang."
  ], "C");
  Q("dbhb", "Anh (Chị) chọn nội dung sai trong những giải pháp phòng chống chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ dưới đây?", [
    "Nâng cao nhận thức về âm mưu thủ đoạn của các thế lực thù địch, nắm chắc mọi diễn biến không để bị động bất ngờ.",
    "Xây dựng phương án không để các thế lực thù địch chủ động chống phá.",
    "Xây dựng ý thức bảo vệ Tổ quốc cho toàn dân.",
    "Chăm lo xây dựng lực lượng vũ trang địa phương vững mạnh."
  ], "B");
  Q("dbhb", "Anh (Chị) cho biết nguyên tắc xử lí khi có bạo loạn diễn ra là gì?", [
    "Nhanh gọn, kiên quyết, linh hoạt, đúng đối tượng. Sử dụng lực lượng và phương pháp đấu tranh phù hợp, không để lan rộng, kéo dài",
    "Nhanh gọn, kiên quyết, triệt để, đúng đối tượng, không để lan rộng, kéo dài",
    "Linh hoạt, khôn khéo, đúng đối tượng. Sử dụng lực lượng và phương pháp đấu tranh phù hợp, không để lan rộng, kéo dài",
    "Kiên quyết, mềm dẻo, đúng đối tượng, không để lan rộng, kéo dài"
  ], "A");
  Q("dbhb", "Anh (Chị) cho biết “Tự diễn biến”, “tự chuyển hoá” về tư tưởng chính trị là gì?", [
    "Là những thay đổi theo hướng phủ định chế độ xã hội chủ nghĩa.",
    "Là sự giảm dần niềm tin vào chân lý, tính đúng đắn của những tư tưởng, quan điểm pháp quyền của chủ nghĩa Mác - Lênin, của Đảng Cộng sản Việt Nam.",
    "Là hiện tượng sùng bái tư tưởng đạo đức, lối sống tư sản.",
    "Đáp án A và B."
  ], "A");
  Q("dbhb", "Anh (Chị) cho biết trên địa bàn Tây Nam Bộ, các thế lực phản động muốn dựng nên Nhà nước gì?", [
    "Nhà nước Chăm Pa.",
    "Nhà nước H. Mông.",
    "Nhà nước Cộng hòa Đegar.",
    "Nhà nước Khơme Crôm"
  ], "D");
  Q("dbhb", "Anh (Chị) cho biết hình thức nào là hình thức đấu tranh phòng chống bạo loạn lật đổ?", [
    "Đấu tranh chính trị; Đấu tranh quân sự; Đấu tranh kinh tế; Đấu tranh ngoại giao.",
    "Đấu tranh chính trị; Đấu tranh vũ trang; Đấu tranh kinh tế; Đấu tranh ngoại giao.",
    "Đấu tranh chính trị; Đấu tranh quân sự; Đấu tranh kinh tế - xã hội; Đấu tranh ngoại giao.",
    "Đấu tranh chính trị - tư tưởng; Đấu tranh quân sự; Đấu tranh kinh tế; Đấu tranh ngoại giao."
  ], "A");
  Q("dbhb", "Anh (Chị) cho biết quan điểm tư tưởng chỉ đạo phòng chống bạo loạn lật đổ?", [
    "Phát huy sức mạnh tổng hợp của toàn dân, của cả hệ thống chính trị, đấu tranh toàn diện với các thế lực thù địch.",
    "Khi xảy ra bạo loạn lật đổ, phải sử dụng các biện pháp đấu tranh tổng hợp, giải quyết nhanh gọn, kiên quyết, linh hoạt, đúng đối tượng, không để kéo dài, lan rộng.",
    "Tham gia củng cố cơ sở chính trị, vận động quần chúng."
  ], "B");
  Q("dbhb", "Anh (Chị) cho biết quan điểm tư tưởng chỉ đạo phòng chống bạo loạn lật đổ?", [
    "Xây dựng quân đội nhân dân và công an nhân dân: cách mạng, chính quy, tinh nhuệ, từng bước hiện đại.",
    "Chủ động phòng ngừa không để xảy ra bạo loạn là cách tốt nhất.",
    "Đổi mới tư duy đối ngoại để theo kịp sự phát triển mau lẹ của tình hình thế giới.",
    "Cần có sự phối hợp chặt chẽ giữa các lực lượng trên địa bàn để nắm chắc và đánh giá đúng tình hình, phân biệt và chủ động giải quyết kịp thời các mâu thuẫn nội bộ, mâu thuẫn địch, ta."
  ], "B");
  /* ================= PHÒNG CHỐNG LỢI DỤNG VẤN ĐỀ DÂN TỘC, TÔN GIÁO CHỐNG PHÁ CÁCH MẠNG ================= */
  Q("dttg", "Anh (Chị) tìm cụm từ còn thiếu trong dấu 3 chấm “Dân tộc là ……, hình thành trong lịch sử, tạo lập một quốc gia, trên cơ sở cộng đồng bền vững về: Lãnh thổ quốc gia, kinh tế, ngôn ngữ, truyền thống, văn hoá, đặc điểm tâm lý, ý thức về dân tộc và tên gọi của dân tộc.”?", [
    "Tộc người ổn định.",
    "Tập thể cộng đồng người ổn định.",
    "Tên gọi của mỗi quốc gia.",
    "Cộng đồng người ổn định."
  ], "D");
  Q("dttg", "Anh (Chị) tìm cụm từ còn thiếu trong dấu 3 chấm “Dân tộc là cộng đồng ổn định, hình thành trong lịch sử, tạo lập một quốc gia, trên cơ sở cộng đồng bền vững về: …, truyền thống, văn hoá, đặc điểm tâm lý, ý thức về dân tộc và tên gọi của dân tộc.”?", [
    "Lãnh thổ quốc gia, kinh tế, ngôn ngữ.",
    "Tập thể cộng đồng người ổn định.",
    "Tên gọi của mỗi quốc gia.",
    "Cộng đồng người ổn định."
  ], "A");
  Q("dttg", "Anh (Chị) cho biết nội dung nào dưới đây nói về quyền bình đẳng giữa các dân tộc về văn hóa?", [
    "Các dân tộc có nghĩa vụ phải sử dụng tiếng nói, chữ viết của mình.",
    "Các dân tộc có quyền dùng tiếng nói, chữ viết của mình.",
    "Các dân tộc có duy trì mọi phong tục, tập quán của dân tộc mình.",
    "Các dân tộc không được duy trì những lễ hội riêng của dân tộc mình."
  ], "B");
  Q("dttg", "Anh (Chị) cho biết quan điểm chủ nghĩa Mác Lênin về vấn đề dân tộc?", [
    "Vấn đề dân tộc là vấn đề chiến lược của cách mạng XHCN.",
    "Vấn đề dân tộc phải gắn chặt với vấn đề giai cấp.",
    "Giải quyết vấn đề dân tộc vừa là mục tiêu, vừa là động lực của cách mạng xã hội chủ nghĩa.",
    "Tất cả các đáp án trên"
  ], "D");
  Q("dttg", "Anh (Chị) tìm cụm từ còn thiếu trong dấu 3 chấm “Giải quyết vấn đề dân tộc thực chất là xác lập…. giữa các dân tộc trong một quốc gia, giữa các quốc gia dân tộc trên các lĩnh vực kinh tế, chính trị, văn hóa, xã hội”?", [
    "Quan hệ công bằng, bình đẳng.",
    "Quan hệ bình đẳng, dân chủ.",
    "Quan hệ công bằng, dân chủ.",
    "Quan hệ bình đẳng, dân chủ, đoàn kết."
  ], "A");
  Q("dttg", "Anh (Chị) cho biết mục tiêu xây dựng mối quan hệ tốt đẹp giữa các dân tộc theo tư tưởng của Chủ tịch Hồ Chí Minh là?", [
    "Bình đẳng, đoàn kết, tôn trọng và giúp đỡ nhau cùng phát triển đi lên con đường ấm no, hạnh phúc.",
    "Xây dựng tinh thần đoàn kết, tôn trọng và giúp đỡ nhau cùng phát triển đi lên con đường ấm no, hạnh phúc.",
    "Xây dựng tinh thần đoàn kết bình đẳng, tôn trọng và giúp đỡ nhau cùng phát triển đi lên con đường ấm no, hạnh phúc.",
    "Tương trợ, đoàn kết giúp đỡ nhau cùng phát triển đi lên con đường ấm no, hạnh phúc."
  ], "A");
  Q("dttg", "Anh (Chị) cho biết nội dung nào thể hiện nét đặc trưng của dân tộc Việt Nam?", [
    "Các dân tộc sinh sống trên một quốc gia thống nhất.",
    "Các dân tộc ở Việt Nam có chung nền văn hóa.",
    "Các dân tộc có quy mô dân số và trình độ phát triển không đều.",
    "Các dân tộc bố trí tập trung."
  ], "C");
  Q("dttg", "Anh (Chị) tìm cụm từ còn thiếu trong dấu 3 chấm về quan điểm, chính sách dân tộc của Đảng, Nhà nước ta hiện nay “Thực hiện chính sách …… giữa các dân tộc, tạo mọi điều kiện để các dân tộc phát triển đi lên con đường văn minh, tiến bộ, gắn bó mật thiết với sự phát triển chung của cộng đồng các dân tộc Việt Nam”.", [
    "Dân chủ, bình đẳng, đoàn kết, tương trợ.",
    "Bình đẳng, đoàn kết, tương trợ.",
    "Bình đẳng, đoàn kết, giúp đỡ, tương trợ",
    "Tất cả các đáp án trên đều đúng."
  ], "B");
  Q("dttg", "Anh (Chị) cho biết nước ta hiện nay có bao nhiêu dân tộc?", [
    "51",
    "53",
    "54",
    "55"
  ], "C");
  Q("dttg", "Anh (Chị) cho biết các tính chất đặc trưng của tôn giáo là gì?", [
    "Tính chính trị của tôn giáo.",
    "Tính cưỡng bức của tôn giáo.",
    "Tính lịch sử, tính quần chúng, tính chính trị của tôn giáo.",
    "Tính giai cấp, tính quần chúng của tôn giáo."
  ], "C");
  Q("dttg", "Anh (Chị) cho biết nội dung cốt lõi của công tác tôn giáo ở Việt Nam là gì?", [
    "Là công tác vận động quần chúng sống “tốt đời, đẹp đạo”, góp phần xây dựng và bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa.",
    "Vận động quần chúng sống “phúc âm trong lòng dân tộc”, góp phần xây dựng và bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa.",
    "Vận động quần chúng sống “kính chúa yêu nước”, góp phần xây dựng và bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa.",
    "Vận động quần chúng sống “từ bi, bác ái”, góp phần xây dựng và bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa."
  ], "A");
  Q("dttg", "Anh (Chị) cho biết thủ đoạn lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam của các thế lực thù địch là gì?", [
    "Kích động, lôi kéo, chia rẽ.",
    "Rất thâm độc, tinh vi, xảo trá làm cho người ta tin và làm theo.",
    "Trực diện, tinh vi, độc ác.",
    "Dùng chính trị kết hợp với bạo lực."
  ], "B");
  Q("dttg", "Anh (Chị) cho biết nội dung nào là quan điểm của Đảng, Nhà nước ta về vấn đề tôn giáo hiện nay là gì?", [
    "Đồng bào tôn giáo là một bộ phận quan trọng của khối đại đoàn kết toàn dân tộc.",
    "Tôn giáo có những giá trị văn hoá, đạo đức tích cực phù hợp với xã hội mới.",
    "Tôn giáo còn tồn tại lâu dài, còn là nhu cầu tinh thần của một bộ phận nhân dân.",
    "Tất cả đều đúng."
  ], "D");
  Q("dttg", "Anh (Chị) cho biết có mấy giải pháp cụ thể trong đấu tranh phòng, chống sự lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam của các thế lực thù địch?", [
    "4",
    "5",
    "6",
    "7"
  ], "B");
  Q("dttg", "Anh (Chị) cho biết ở Việt Nam chúng ta hiện nay có mấy tôn giáo lớn hiện nay?", [
    "5 (Phật giáo; Tin Lành; Hồi giáo; Cao Đài; Hoà Hảo).",
    "6 (Phật giáo; Công giáo; Tin Lành; Hồi giáo; Cao Đài; Hoà Hảo).",
    "7 (Phật giáo, Công giáo, Tin Lành, Hồi giáo, Cao Đài, Hoà Hảo; thiên chúa).",
    "8 (Phật giáo, Công giáo, Tin Lành, Hồi giáo, Cao Đài, Hoà Hảo, thiên chúa; minh sư đạo; minh hiếu đạo)."
  ], "B");
  Q("dttg", "Anh (Chị) tìm cụm từ còn thiếu trong dấu 3 chấm thể hiện đúng quan điểm tôn giáo của Đảng, Nhà nước ta hiện nay: “Các tôn giáo được quyền hoạt động trong khuôn khổ của pháp luật và ……”", [
    "Tôn trọng trong xã hội.",
    "Bình đẳng trước tôn giáo.",
    "Đoàn kết giữa tôn giáo.",
    "Bình đẳng trước pháp luật."
  ], "D");
  Q("dttg", "Anh (Chị) cho biết nội dung nào sau đây đúng với giải pháp nâng cao nhận thức xây dựng khối đại đoàn kết dân tộc cho đồng bào dân tộc, tôn giáo?", [
    "Chăm lo nâng cao đời sống vật chất tinh thần của đồng bào các dân tộc, các tôn giáo.",
    "Thực hiện tốt các chính sách về dân tộc, tôn giáo và bảo đảm tự do tín ngưỡng, tôn giáo.",
    "Đồng bào tôn giáo là một bộ phận quan trọng trong khối đại đoàn kết toàn dân tộc.",
    "Tất cả đều đúng."
  ], "A");
  Q("dttg", "Anh (Chị) cho biết nội dung nào sau đây đúng với quan điểm của Đảng ta về tôn giáo ở Việt Nam?", [
    "Tôn giáo phản ánh khát vọng về một xã hội tự do, bình đẳng và bác ái của quần chúng, trở thành nhu cầu tinh thần của một bộ phận đông đảo quần chúng nhân dân.",
    "Tình hình tôn giáo còn có những diễn biến phức tạp, tiềm ẩn những nhân tố gây mất ổn định.",
    "Phân biệt rõ mối quan hệ giữa hai mặt chính trị và tư tưởng trong giải quyết vấn đề tôn giáo.",
    "Công tác tôn giáo vừa quan tâm giải quyết nhu cầu hợp lý tín ngưỡng của quần chúng, vừa đấu tranh chống địch lợi dụng tôn giáo để chống phá cách mạng."
  ], "D");
  Q("dttg", "Anh (Chị) cho biết nội dung nào sau đây đúng với quan điểm về dân tộc của Đảng ta hiện nay?", [
    "Thực hiện chính sách ưu tiên trong đào tạo, bồi dưỡng cán bộ, trí thức là người dân tộc thiểu số.",
    "Phải quan tâm, chăm lo, đào tạo cán bộ cho các dân tộc, có cơ cấu hợp lý về đội ngũ cán bộ làm công tác đảng, quản lý nhà nước ở cơ sở.",
    "Nâng cao đời sống đồng bào các dân tộc thiểu số, giữ gìn và phát huy bản sắc văn hóa các dân tộc.",
    "Có chính sách đầu tư thu hút nhân tài về các địa phương, trẻ hóa đội ngũ cán bộ ở cơ sở."
  ], "C");
  Q("dttg", "Anh (Chị) cho biết nội dung nào sau đây đúng với chính sách dân tộc của Đảng và Nhà nước ta hiện nay?", [
    "Mỗi dân tộc ở Việt Nam đều có sắc thái văn hoá riêng, góp phần làm nên sự đa dạng, phong phú, thống nhất của văn hoá Việt Nam",
    "Quy hoạch, phân bổ, sắp xếp lại dân cư, gắn phát triển kinh tế với bảo đảm an ninh, quốc phòng.",
    "Các dân tộc thiểu số ở Việt Nam cư trú phân tán và xen kẽ trên địa bàn rộng lớn, chủ yếu là miền núi, biên giới, hải đảo.",
    "Nâng cao đời sống đồng bào các dân tộc thiểu số, giữ gìn và phát huy bản sắc văn hóa các dân tộc."
  ], "B");
  Q("dttg", "Anh (Chị) cho biết nội dung nào sau đây đúng với đặc điểm của dân tộc Việt Nam?", [
    "Các dân tộc thiểu số ở Việt Nam cư trú phân tán và xen kẽ trên địa bàn rộng lớn, chủ yếu là miền núi, biên giới, hải đảo.",
    "Các dân tộc thực hiện bình đẳng, đoàn kết, tôn trọng giúp đỡ nhau cùng tiến bộ giữa các dân tộc.",
    "Thực hiện bình đẳng giữa các dân tộc cả về quyền và nghĩa vụ, không phân biệt dân tộc đông người hay dân tộc ít người, miền xuôi hay miền ngược.",
    "Các dân tộc được quy hoạch."
  ], "A");
  Q("dttg", "Anh (Chị) tìm cụm từ còn thiếu trong dấu 3 chấm thể hiện đúng chính sách tôn giáo của Đảng và Nhà nước ta hiện nay: “Đấu tranh ngăn chặn các hoạt động …… làm phương hại đến lợi ích chung của đất nước”", [
    "“Diễn biến hòa bình”, “bạo loạn lật đổ” của các thế lực thù địch lợi dụng tôn giáo.",
    "Của các thế lực thù địch lợi dụng tín ngưỡng tôn giáo và mê tín dị đoan.",
    "Của các tổ chức tôn giáo không được pháp luật Việt Nam thừa nhận.",
    "Mê tín dị đoan, các hành vi lợi dụng tín ngưỡng tôn giáo."
  ], "D");
  Q("dttg", "Anh (Chị) cho biết nội dung nào sau đây đúng với thủ đoạn lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam của các thế lực thù địch?", [
    "Trực tiếp phá hoại khối đại đoàn kết toàn dân tộc, chia rẽ dân tộc đa số với dân tộc thiểu số và giữa các dân tộc thiểu số với nhau.",
    "Chúng tập trung phá hoại các cơ sở kinh tế xã hội; mua chuộc, lôi kéo, ép buộc đồng bào các dân tộc, tôn giáo chống đối chính quyền.",
    "Chia rẽ đồng bào theo tôn giáo và không theo tôn giáo, giữa đồng bào theo các tôn giáo khác nhau, hòng làm suy yếu khối đại đoàn kết dân tộc.",
    "Vô hiệu hoá sự quản lí của Nhà nước đối với các lĩnh vực đời sống xã hội, gây mất ổn định chính trị xã hội, nhất là vùng dân tộc, tôn giáo."
  ], "B");
  Q("dttg", "Anh (Chị) cho biết nội dung nào sau đây đúng với một số giải pháp nâng cao nhận thức xây dựng khối đại đoàn kết dân tộc cho đồng bào dân tộc, tôn giáo?", [
    "Phát huy vai trò của cả hệ thống chính trị; của những người có uy tín trong các dân tộc, tôn giáo tham gia vào tuyên truyền, giám sát, đóng góp tích cực xây dựng hệ thống chính trị ở cơ sở vùng dân tộc, vùng tôn giáo.",
    "Tập trung hoàn thiện và triển khai thực hiện tốt các chính sách dân tộc, tôn giáo; có những chính sách đặc thù giải quyết khó khăn cho đồng bào dân tộc thiểu số; thực hiện tốt đoàn kết tôn giáo, đại đoàn kết toàn dân tộc.",
    "Phát huy những giá trị văn hóa, đạo đức tốt đẹp của các tôn giáo. Động viên, giúp đỡ các đồng bào theo đạo và các chức sắc tôn giáo sống “tốt đời, đẹp đạo”.",
    "Nghiêm trị mọi âm mưu, hành động chia rẽ, phá hoại khối đại đoàn kết toàn dân tộc, lợi dụng vấn đề dân tộc, tôn giáo cản trở sự phát triển của đất nước."
  ], "A");
  Q("dttg", "Anh (Chị) cho biết nội dung nào sau đây đúng với chính sách của Đảng, Nhà nước ta về dân tộc?", [
    "Nâng cao đời sống đồng bào các dân tộc thiểu số, giữ gìn và phát huy bản sắc văn hóa các dân tộc.",
    "Chống tư tưởng dân tộc nước lớn, hẹp hòi, kì thị, chia rẽ dân tộc, lợi dụng vấn đề dân tộc để gây mất ổn định chính trị - xã hội.",
    "Giữ gìn bản sắc văn hóa riêng của các dân tộc, phát triển và làm phong phú thêm nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc.",
    "Củng cố và nâng cao chất lượng hệ thống chính trị ở cơ sở vùng đồng bào dân tộc thiểu số."
  ], "D");
  /* ================= BẢO VỆ MÔI TRƯỜNG, ỨNG PHÓ BIẾN ĐỔI KHÍ HẬU ================= */
  Q("mt", "Theo hướng dẫn kỹ thuật phân loại rác tại nguồn của Bộ Tài nguyên và Môi trường, chất thải rắn sinh hoạt được phân làm mấy loại?", [
    "3 loại gồm: chất thải tái chế, chất thải thực phẩm và chất thải khác",
    "4 loại gồm: chất thải tái chế, chất thải thực phẩm, chất thải nguy hại và chất thải khác",
    "2 loại gồm: chất thải tái chế và chất thải không tái chế",
    "Cả ba đáp án trên"
  ], "A");
  Q("mt", "Những loại chất thải rắn sinh hoạt nào sau đây có thể tái chế được?", [
    "Giấy thải, nhựa thải, kim loại thải",
    "Giấy thải, nhựa thải, kim loại thải, thuỷ tinh thải",
    "Giấy thải, vải, đồ da, đồ gỗ, cao su, thiết bị điện tử thải bỏ",
    "Tất cả các đáp án trên"
  ], "B");
  Q("mt", "Chất thải nguy hại gồm những loại gì?", [
    "Bao bì đựng thuốc bảo vệ thực vật, axit thải, dung môi thải, kiềm thải, dầu mỡ công nghiệp, chất tẩy rửa có thành phần nguy hại, bình gas mini từ hoạt động sinh hoạt; Sơn, mực, chất kết dính (loại có các thành phần nguy hại trong nguyên liệu sản xuất); Găng tay, giẻ lau dính dầu, hóa chất; Kim tiêm, khẩu trang, bông băng bị nhiễm khuẩn từ người bệnh",
    "Các loại bóng đèn huỳnh quang thải; thủy tinh hoạt tính thải; nhiệt kế chứa thủy ngân thải.",
    "Các loại pin, ắc quy thải.",
    "Tất cả các loại trên"
  ], "D");
  Q("mt", "Chất lượng môi trường không khí ở Việt Nam (VN AQI) được phân làm mấy loại?", [
    "4 loại gồm xanh, vàng, đỏ, nâu",
    "5 loại gồm xanh, vàng, đỏ, tím, nâu",
    "6 loại gồm xanh, vàng, cam, đỏ, tím, nâu",
    "7 loại gồm xanh, vàng, cam, hồng, đỏ, tím, nâu"
  ], "C");
  Q("mt", "Các màu sắc nào sau đây được biểu thị cho chất lượng môi trường không khí ô nhiễm?", [
    "Cam, đỏ, tím, nâu",
    "Xanh, cam, tím, nâu",
    "Vàng, đỏ, tím, nâu",
    "Vàng, cam, đỏ, tím"
  ], "A");
  Q("mt", "Mức độ ô nhiễm không khí nghiêm trọng nhất được quy định bằng màu gì?", [
    "Đỏ",
    "Nâu",
    "Cam",
    "Tím"
  ], "B");
  Q("mt", "Theo khuyến cáo của Bộ Y tế, vào những ngày môi trường không khí bị ô nhiễm ở mức đỏ cần làm gì?", [
    "Hạn chế hoạt động ngoài trời, hạn chế mở cửa sổ, cửa ra vào thời điểm không khí bị ô nhiễm nặng, đặc biệt các gia đình gần đường giao thông, gần khu vực bị ô nhiễm không khí.",
    "Đeo khẩu trang khi ra ngoài",
    "Vệ sinh mũi, súc họng sáng tối bằng nước muối sinh lý, đặc biệt sau khi ra đường. Tra rửa mắt bằng nước muối sinh lý vào buổi tối trước khi đi ngủ.",
    "Tất cả các biện pháp trên."
  ], "D");
  Q("mt", "Ngày Môi trường thế giới hàng năm tổ chức vào ngày nào?", [
    "Ngày 4/6",
    "Ngày 5/6",
    "Ngày 6/6",
    "Ngày 7/6"
  ], "B");
  Q("mt", "Chiến dịch Giờ Trái Đất hằng năm được tổ chức vào ngày nào?", [
    "Ngày thứ Bảy cuối cùng của tháng 2",
    "Ngày thứ Bảy cuối cùng của tháng 3",
    "Ngày thứ Bảy cuối cùng của tháng 4",
    "Ngày thứ Bảy cuối cùng của tháng 5"
  ], "B", "Đề gốc in nhầm câu hỏi (chủ đề Ngày Môi trường Thế giới 2024) nhưng các phương án là ngày tổ chức Giờ Trái Đất; đã sửa lại câu hỏi cho khớp đáp án.");
  Q("mt", "Chủ đề sự kiện Giờ Trái Đất 2024 là gì?", [
    "Kiến tạo tương lai, bây giờ hoặc không bao giờ",
    "Tiết kiệm điện – thành thói quen",
    "Lên tiếng vì thiên nhiên",
    "Giảm dấu chân Carbon – hướng tới Net Zero"
  ], "D");
  Q("mt", "Hoạt động chính trong sự kiện Giờ Trái Đất là gì?", [
    "Tắt đèn và các thiết bị điện không cần thiết trong một giờ đồng hồ",
    "Tổ chức nhặt rác, dọn dẹp vệ sinh môi trường sống",
    "Tổ chức các hoạt động trồng cây",
    "Tổ chức hoạt động đổi giấy vụn lấy cây xanh"
  ], "A");
  Q("mt", "Chiến dịch Làm cho thế giới sạch hơn do quốc gia nào khởi xướng?", [
    "Hoa Kỳ",
    "Đức",
    "Nhật",
    "Australia"
  ], "D");
  Q("mt", "Hoạt động nào sau đây gây ô nhiễm không khí?", [
    "Sản xuất công nghiệp",
    "Phun thuốc trừ sâu",
    "Vứt rác bừa bãi",
    "Chặt phá rừng"
  ], "A");
  Q("mt", "Các hoạt động chính trong Chiến dịch làm cho thế giới sạch hơn tại Việt Nam gồm:", [
    "Ra quân làm vệ sinh môi trường",
    "Tổ chức các hoạt động trồng cây",
    "Đẩy mạnh công tác tuyên truyền, phổ biến, giáo dục nhằm nâng cao ý thức, trách nhiệm của người dân, cộng đồng trong việc bảo vệ, giữ gìn, đảm bảo vệ sinh môi trường",
    "Tất cả các hoạt động trên."
  ], "D");
  Q("mt", "Mỗi ngày Việt Nam thải ra môi trường khoảng bao nhiêu tấn rác thải sinh hoạt?", [
    "100.000 tấn",
    "60.000 tấn",
    "90.000 tấn",
    "50.000 tấn"
  ], "B");
  Q("mt", "Nguyên nhân chủ yếu gây ô nhiễm khí thải?", [
    "Do hoạt động phun trào của núi lửa",
    "Do quá trình đốt cháy nguyên liệu",
    "Do hoạt động hô hấp ở thực vật",
    "Do lũ lụt"
  ], "B");
  Q("mt", "Nguyên nhân trực tiếp của biến đổi khí hậu toàn cầu hiện nay là gì?", [
    "Ô nhiễm môi trường",
    "Suy giảm tầng ozon",
    "Hàm lượng các khí nhà kính nhân tạo trong khí quyển tăng lên. Các nguyên nhân địa chất",
    "Tất cả các đáp án trên"
  ], "B", "Đáp án theo đề gốc. Lưu ý: về khoa học, nguyên nhân trực tiếp thường được nêu là sự gia tăng khí nhà kính do con người (phương án C).");
  Q("mt", "Các hoá chất bảo vệ thực vật và chất độc hoá học thường tích tụ ở những môi trường nào?", [
    "Môi trường đất, môi trường không khí.",
    "Môi trường nước. Môi trường không khí.",
    "Môi trường nước",
    "Môi trường đất, môi trường nước, môi trường không khí."
  ], "D");
  Q("mt", "Để bảo vệ thiên nhiên hoang dã cần ngăn chặn hoạt động nào dưới đây?", [
    "Trồng cây, gây rừng để tạo môi trường sống cho động vật hoang dã.",
    "Săn bắt thú hoang dã, quý hiếm.",
    "Xây dựng các khu bảo tồn, rừng đầu nguồn.",
    "Bảo vệ rừng già, rừng đầu nguồn."
  ], "B");
  Q("mt", "Luật bảo vệ môi trường được Nhà nước ta ban hành lần đầu tiên vào?", [
    "Tháng 8-1991.",
    "Tháng 1-1994.",
    "Tháng 12-2003.",
    "Tháng 4-2007"
  ], "B");
  Q("mt", "Nhà nước ban hành Luật bảo vệ môi trường nhằm mục đích?", [
    "Tăng cường công tác quản lí của Nhà nước về bảo vệ môi trường.",
    "Xử phạt các hành vi vi phạm môi trường.",
    "Xây dựng ý thức trách nhiệm bảo vệ môi trường cho người dân.",
    "Thực hiện vai trò quản lí của Nhà nước đối với môi trường."
  ], "A");
  Q("mt", "Hiện nay Việt Nam đang đứng thứ mấy trên thế giới về ô nhiễm rác thải biển, đặc biệt là rác thải nhựa?", [
    "Thứ 2",
    "Thứ 3",
    "Thứ 4",
    "Thứ 5"
  ], "A");
  Q("mt", "Biểu hiện của biến đổi khí hậu là gì?", [
    "Nhiệt độ trung bình tăng cao",
    "Mực nước biển dâng",
    "Thiên tai xảy ra ngày càng nhiều",
    "Cả 3 biểu hiện trên"
  ], "D");
  Q("mt", "Nội dung nào dưới đây là một trong các mục tiêu của chính sách tài nguyên và bảo vệ môi trường?", [
    "Khai thác nhiều tài nguyên để đẩy mạnh phát triển kinh tế",
    "Sử dụng hợp lý tài nguyên.",
    "Ngăn chặn tình trạng huỷ hoại môi trường.",
    "Áp dụng công nghệ hiện đại để xử lí chất thải."
  ], "B");
  /* ================= PHÒNG CHỐNG VI PHẠM PHÁP LUẬT VỀ BẢO ĐẢM TRẬT TỰ, AN TOÀN GIAO THÔNG ================= */
  Q("atgt", "Anh (Chị) cho biết vị trí của pháp luật về bảo đảm trật tự, an toàn giao thông là gì?", [
    "Là một bộ phận của hệ thống pháp luật hành chính Nhà nước, nhằm thực hiện chức năng quản lý của Nhà nước đối với xã hội.",
    "Là một trong lĩnh vực quản lý của Nhà nước về trật tự, an toàn giao thông.",
    "Là một bộ phận của hệ thống pháp luật hành chính Nhà nước.",
    "Cả A và B."
  ], "C");
  Q("atgt", "Anh (Chị) cho biết mục đích của pháp luật về bảo đảm trật tự, an toàn giao thông là gì?", [
    "Nhằm điều chỉnh các quan hệ xã hội phát sinh trong quá trình tổ chức, thực hiện hoạt động chấp hành và điều hành của các cơ quan quản lý nhà nước, tổ chức xã hội và công dân trên lĩnh vực bảo đảm trật tự, an toàn giao thông.",
    "Nhằm ngăn chặn, làm giảm từng bước vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông ở cấp độ thấp nhất.",
    "Nhằm hạn chế tối đa các nguyên nhân, điều kiện dẫn đến vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông.",
    "Nhằm khắc phục triệt để không còn hiện tượng vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông."
  ], "A");
  Q("atgt", "Anh (Chị) cho biết vai trò của pháp luật về bảo đảm trật tự, an toàn giao thông là gì?", [
    "Là ý chí của Nhà nước để chỉ đạo và tổ chức thực hiện bảo đảm trật tự, an toàn giao thông.",
    "Là cơ sở, công cụ pháp lý quan trọng để thực hiện chức năng quản lý Nhà nước về bảo đảm trật tự, an toàn giao thông, trật tự an toàn xã hội.",
    "Là nội dung quan trọng để bảo đảm trật tự, an toàn giao thông, trật tự an toàn xã hội.",
    "Cả A và B."
  ], "D");
  Q("atgt", "Anh (Chị) cho biết chủ thể nào có thẩm quyền ban hành các văn bản quy phạm pháp luật có liên quan đến bảo đảm trật tự, an toàn giao thông?", [
    "Quốc hội.",
    "Các cơ quan hành chính ở trung ương, địa phương, các cơ quan liên ngành, liên bộ.",
    "Các bộ, ngành.",
    "Tất cả các đáp án trên."
  ], "D");
  Q("atgt", "Anh (Chị) cho biết đâu là dạng vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông?", [
    "Vi phạm hành chính.",
    "Vi phạm hình sự.",
    "Vi phạm hợp đồng dân sự.",
    "Cả A và B."
  ], "D");
  Q("atgt", "Anh (Chị) cho biết các dấu hiệu vi phạm hành chính xảy ra trong bảo đảm trật tự, an toàn giao thông là gì?", [
    "Tính nguy hiểm cho xã hội.",
    "Tính trái pháp luật về bảo đảm trật tự, an toàn giao thông.",
    "Tính có lỗi.",
    "Tất cả các đáp án trên."
  ], "D");
  Q("atgt", "Anh (Chị) cho biết đâu là dấu hiệu vi phạm hành chính xảy ra trong bảo đảm trật tự, an toàn giao thông?", [
    "Hành vi phóng nhanh, vượt ẩu khi tham gia giao thông.",
    "Tính chủ quan, lơ là trong tham gia giao thông.",
    "Tính nguy hiểm cho xã hội.",
    "Tất cả các đáp án trên."
  ], "C");
  Q("atgt", "Anh (Chị) cho biết đâu là nguyên nhân, điều kiện cơ bản dẫn đến vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông?", [
    "Quản lý nhà nước về hoạt động giao thông còn nhiều yếu kém, hạn chế.",
    "Ý thức tự giác chấp hành pháp luật trật tự, an toàn giao thông của người tham gia giao thông còn nhiều hạn chế.",
    "Sự không tương thích giữa các yếu tố cơ bản cấu thành hoạt động giao thông vận tải quốc gia.",
    "Tất cả các đáp án trên."
  ], "D");
  Q("atgt", "Anh (Chị) cho biết đâu là nguyên nhân, điều kiện cơ bản dẫn đến vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông?", [
    "Quản lý nhà nước về hoạt động giao thông có nhiều tiến bộ.",
    "Ý thức tự giác chấp hành pháp luật trật tự, an toàn giao thông của người tham gia giao thông đã được nâng lên.",
    "Sự không tương thích giữa các yếu tố cơ bản cấu thành hoạt động giao thông vận tải quốc gia.",
    "Tất cả các đáp án trên."
  ], "C");
  Q("atgt", "Anh (Chị) cho biết một trong những nguyên nhân, điều kiện cơ bản dẫn đến vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông là gì?", [
    "Sự phối hợp giữa các cơ quan chuyên trách chưa tốt.",
    "Vai trò của đội ngũ cán bộ, chiến sĩ công an giao thông còn hạn chế trong duy trì bảo đảm trật tự, an toàn giao thông.",
    "Ý thức tự giác chấp hành pháp luật trật tự, an toàn giao thông của người tham gia giao thông còn nhiều hạn chế.",
    "Tất cả các đáp án trên đều đúng."
  ], "C");
  Q("atgt", "Anh (Chị) cho biết công tác thực hiện phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông là nhiệm vụ của chủ thể nào?", [
    "Công an nhân dân, Quân đội nhân dân.",
    "Của toàn xã hội.",
    "Quốc hội, Chính phủ và ủy ban nhân dân các cấp.",
    "Nhà nước cùng các ngành, các tổ chức đoàn thể và công dân."
  ], "B");
  Q("atgt", "Anh (Chị) cho biết vai trò, trách nhiệm chính của Nhà trường trong đấu tranh phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông?", [
    "Kết hợp với các tổ chức, đoàn thể quần chúng phát hiện phòng chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông.",
    "Tăng cường công tác tuyên truyền, phổ biến, giáo dục pháp luật về trật tự, an toàn giao thông cho học sinh, sinh viên.",
    "Kết hợp với lực lượng công an địa phương phát hiện, đấu tranh xử lí vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông.",
    "Chủ động nghiên cứu các chủ trương, biện pháp để tổ chức phòng chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông."
  ], "B");
  Q("atgt", "Nghị định số 168/2024/NĐ-CP ngày 26 tháng 12 năm 2024 về “Quy định xử phạt vi phạm hành chính về TTATGT trong lĩnh vực giao thông đường bộ; trừ điểm, phục hồi điểm giấy phép lái xe” quy định phạt tiền từ 8.000.000 đồng đến 10.000.000 đồng đối với người điều khiển xe mô tô, xe gắn máy thực hiện hành vi vi phạm nào sau đây?", [
    "Điều khiển xe trên đường mà trong máu hoặc hơi thở có nồng độ cồn vượt quá 80 miligam/100 mililit máu hoặc vượt quá 0,4 miligam/1 lít khí thở.",
    "Điều khiển xe chạy quá tốc độ quy định trên 20 km/h.",
    "Không chấp hành hiệu lệnh của đèn tín hiệu giao thông.",
    "Đi ngược chiều của đường một chiều; đi ngược chiều trên đường có biển “Cấm đi ngược chiều”, trừ hành vi vi phạm quy định tại điểm b khoản này và các trường hợp xe ưu tiên đang đi làm nhiệm vụ khẩn cấp theo quy định; điều khiển xe đi trên vỉa hè, trừ trường hợp điều khiển xe đi qua vỉa hè để vào nhà, cơ quan."
  ], "A");
  Q("atgt", "Anh (Chị) cho biết Nghị định số 168/2024/NĐ-CP ngày 26 tháng 12 năm 2024 về “Quy định xử phạt vi phạm hành chính về trật tự, an toàn giao thông trong lĩnh vực giao thông đường bộ; trừ điểm, phục hồi điểm giấy phép lái xe” quy định phạt tiền từ 6.000.000 đồng đến 8.000.000 đồng đối với người điều khiển xe mô tô, xe gắn máy thực hiện hành vi vi phạm nào sau đây?", [
    "Chưa vượt quá 50 miligam/100 mililit máu hoặc chưa vượt quá 0,25 miligam/1 lít khí thở.",
    "Điều khiển xe trên đường mà trong máu hoặc hơi thở có nồng độ cồn vượt quá 50 miligam đến 80 miligam/100 mililit máu hoặc vượt quá 0,25 miligam đến 0,4 miligam/1 lít khí thở.",
    "Điều khiển xe trên đường mà trong máu hoặc hơi thở có nồng độ cồn vượt quá 80 miligam/100 mililit máu hoặc vượt quá 0,4 miligam/1 lít khí thở.",
    "Tất cả các đáp án trên đều đúng."
  ], "B");
  Q("atgt", "Anh (Chị) cho biết Nghị định số 168/2024/NĐ-CP ngày 26 tháng 12 năm 2024 quy định xử phạt vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông trên các lĩnh vực nào?", [
    "Quy định xử phạt vi phạm hành chính trong lĩnh vực giao thông đường bộ và đường sắt.",
    "Quy định xử phạt vi phạm hành chính trong lĩnh vực giao thông đường bộ.",
    "Quy định xử phạt vi phạm hành chính trong lĩnh vực giao thông đường thủy nội địa.",
    "Cả B và C."
  ], "A", "Đáp án theo đề gốc. Lưu ý: Nghị định 168/2024/NĐ-CP chỉ quy định xử phạt trong lĩnh vực giao thông đường bộ (phương án B).");
  Q("atgt", "Anh (Chị) cho biết theo Nghị định số 168/2024/NĐ-CP ngày 26 tháng 12 năm 2024, người điều khiển xe mô tô, gắn máy trên đường mà trong máu hoặc hơi thở có nồng độ cồn nhưng chưa vượt quá 50 miligam/100 mililit máu hoặc chưa vượt quá 0,25 miligam/1 lít khí thở thì bị phạt tiền là bao nhiêu?", [
    "2 triệu - 3 triệu đồng.",
    "4 triệu - 5 triệu đồng.",
    "6 triệu – 8 triệu đồng.",
    "8 triệu – 10 triệu đồng."
  ], "A");
  Q("atgt", "Anh (Chị) cho biết theo Nghị định số 168/2024/NĐ-CP ngày 26 tháng 12 năm 2024 quy định mức phạt từ 800.000 đồng đến 1.000.000 đồng đối với hành vi nào sau đây?", [
    "Người điều khiển xe chạy quá tốc độ quy định từ 05 km/h đến dưới 10 km/h.",
    "Người điều khiển xe chạy quá tốc độ quy định từ 10 km/h đến 20 km/h.",
    "Người điều khiển xe chạy quá tốc độ quy định trên 20 km/h.",
    "Cả đáp án A và B."
  ], "B");
  Q("atgt", "Anh (Chị) cho biết một trong những nội dung biện pháp phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông?", [
    "Tuyên truyền, phổ biến, giáo dục pháp luật về bảo đảm trật tự, an toàn giao thông để nâng cao ý thức chấp hành pháp luật về trật tự, an toàn giao thông đường sắt cho người dân.",
    "Tuyên truyền, phổ biến, giáo dục pháp luật về bảo đảm trật tự, an toàn giao thông để nâng cao ý thức chấp hành pháp luật về bảo đảm trật tự, an toàn giao thông cho người dân.",
    "Tuyên truyền, phổ biến, giáo dục về bảo đảm trật tự, an toàn giao thông để nâng cao ý thức chấp hành pháp luật về bảo đảm trật tự, an toàn giao thông đường bộ cho người dân.",
    "Tất cả các đáp án trên đều đúng."
  ], "B");
  Q("atgt", "Anh (Chị) cho biết đâu là những nội dung biện pháp phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông?", [
    "Tham mưu, đề xuất với Nhà nước xây dựng và hoàn thiện hệ thống các văn bản pháp luật phục vụ phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông.",
    "Tuyên truyền, phổ biến, giáo dục pháp luật về bảo đảm trật tự, an toàn giao thông để nâng cao ý thức chấp hành pháp luật về bảo đảm trật tự, an toàn giao thông cho sinh viên.",
    "Tổ chức phát động phong trào toàn dân tham gia phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông, gắn với vận động thực hiện phong trào “Toàn dân tham gia bảo vệ an ninh Tổ quốc”.",
    "Cả A và C."
  ], "D");
  Q("atgt", "Anh (Chị) cho biết đâu là những nội dung biện pháp phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông?", [
    "Tham mưu, đề xuất với Nhà nước xây dựng và hoàn thiện hệ thống các văn bản pháp luật phục vụ phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông.",
    "Tuyên truyền, phổ biến, giáo dục pháp luật về bảo đảm trật tự, an toàn giao thông để nâng cao ý thức chấp hành pháp luật về bảo đảm trật tự, an toàn giao thông cho người dân.",
    "Tổ chức phát động phong trào toàn dân tham gia phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông, gắn với vận động thực hiện phong trào “Toàn dân tham gia bảo vệ an ninh Tổ quốc”.",
    "Tất cả các đáp án trên."
  ], "D");
  Q("atgt", "Anh (Chị) cho biết đâu là những nội dung biện pháp phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông?", [
    "Tổ chức phát động phong trào toàn dân tham gia phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn xã hội gắn với vận động thực hiện phong trào “Toàn dân tham gia bảo vệ an ninh Tổ quốc”.",
    "Tuyên truyền, phổ biến, giáo dục pháp luật về bảo đảm trật tự, an toàn giao thông để nâng cao ý thức chấp hành pháp luật về bảo đảm trật tự, an toàn giao thông cho sinh viên.",
    "Tham mưu, đề xuất với Nhà trường xây dựng và hoàn thiện hệ thống các văn bản pháp luật phục vụ phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông.",
    "Tất cả các đáp án đều sai."
  ], "D");
  Q("atgt", "Anh (Chị) cho biết trách nhiệm của Nhà trường trong phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông?", [
    "Tăng cường công tác tuyên truyền, phổ biến, giáo dục pháp luật về trật tự, an toàn giao thông đến mọi đối tượng sinh viên, học sinh.",
    "Tăng cường công tác giáo dục, quản lý giáo viên khi hoạt động tham gia giao thông.",
    "Phối hợp với lực lượng chức năng tăng cường tuần tra, phát hiện và xử lý nghiêm những hành vi vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông.",
    "Quản lý chặt chẽ phương tiện giao thông của giáo viên, sinh viên, học sinh."
  ], "A");
  Q("atgt", "Anh (Chị) cho biết trách nhiệm của sinh viên trong phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông?", [
    "Tuyên truyền phổ biến pháp luật phòng chống vi phạm pháp luật về đảm bảo trật tự, an toàn giao thông cho mọi người.",
    "Phối hợp với lực lượng chức năng tăng cường tuần tra, phát hiện và xử lý nghiêm những hành vi vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông.",
    "Chấp hành nghiêm chỉnh những nội quy, quy định của Nhà trường trong đảm bảo trật tự, an toàn giao thông.",
    "Cả đáp án A và C."
  ], "D");
  Q("atgt", "Anh (Chị) cho biết trách nhiệm của sinh viên trong phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông?", [
    "Tuyên truyền phổ biến pháp luật phòng chống vi phạm pháp luật về đảm bảo trật tự, an toàn giao thông cho học sinh.",
    "Phối hợp với lực lượng chức năng tăng cường tuần tra, phát hiện và xử lý nghiêm những hành vi vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông.",
    "Trực tiếp tham gia các hoạt động phòng ngừa vi phạm pháp luật về đảm bảo trật tự, an toàn giao thông, tham gia vào các tổ chức thanh niên xung kích.",
    "Cả đáp án A và C."
  ], "C");
  Q("atgt", "Anh (Chị) cho biết trách nhiệm của sinh viên trong phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông?", [
    "Khi có vụ việc vi phạm trật tự an toàn giao thông đối với sinh viên của Nhà trường phải kịp thời phát hiện và cung cấp thông tin có liên quan cho lãnh đạo Nhà trường và cho cơ quan chức năng.",
    "Tuyên truyền phổ biến pháp luật phòng chống vi phạm pháp luật về đảm bảo trật tự, an toàn giao thông cho học sinh.",
    "Tham mưu, đề xuất với Nhà trường xây dựng và hoàn thiện hệ thống các văn bản pháp luật phục vụ phòng, chống vi phạm pháp luật về bảo đảm trật tự, an toàn giao thông.",
    "Cả B và C đều đúng."
  ], "A");
  /* ================= PHÒNG CHỐNG TỘI PHẠM XÂM PHẠM DANH DỰ, NHÂN PHẨM CỦA NGƯỜI KHÁC ================= */
  Q("tp", "Anh/chị cho biết chủ thể của tội phạm là ai?", [
    "Người có năng lực trách nhiệm hình sự.",
    "Người có năng lực trách nhiệm hình sự và đạt đến một độ tuổi nhất định.",
    "Pháp nhân thương mại.",
    "Cả A và C."
  ], "D");
  Q("tp", "Anh/chị cho biết có mấy yếu tố để cấu thành tội phạm?", [
    "3 yếu tố.",
    "4 yếu tố.",
    "5 yếu tố.",
    "6 yếu tố."
  ], "B");
  Q("tp", "Anh/chị cho biết chủ thể của tội phạm xâm phạm danh dự, nhân phẩm của con người là ai?", [
    "Người có năng lực trách nhiệm hình sự.",
    "Là pháp nhân thương mại.",
    "Người có năng lực trách nhiệm hình sự và đạt độ tuổi nhất định.",
    "Người có năng lực trách nhiệm hình sự và pháp nhân thương mại."
  ], "D");
  Q("tp", "Anh/chị cho biết mặt chủ quan của tội phạm xâm phạm danh dự, nhân phẩm của con người được thực hiện như thế nào?", [
    "Phần lớn các tội phạm được thực hiện với lỗi vô ý.",
    "Phần lớn các tội phạm được thực hiện với lỗi cố ý.",
    "Phần lớn các tội phạm được thực hiện với lỗi cố ý trực tiếp.",
    "Phần lớn các tội phạm được thực hiện một cách gián tiếp."
  ], "C");
  Q("tp", "Anh/chị cho biết tội phạm xâm phạm danh dự, nhân phẩm của con người được chia thành mấy nhóm chính?", [
    "3 nhóm.",
    "4 nhóm.",
    "5 nhóm.",
    "6 nhóm."
  ], "B");
  Q("tp", "Anh/chị cho biết phòng ngừa tội phạm được thực hiện theo hướng nào?", [
    "Phát hiện, khắc phục, hạn chế và đi đến thủ tiêu các hiện tượng xã hội tiêu cực.",
    "Hạn chế đến mức thấp nhất hậu quả, tác hại khi tội phạm xảy ra.",
    "Các cơ quan chức năng phải phối hợp nhịp nhàng.",
    "A và B."
  ], "D");
  Q("tp", "Anh/chị cho biết có mấy biện pháp phòng ngừa tội phạm xâm phạm danh dự, nhân phẩm của người khác?", [
    "Có 2 biện pháp.",
    "Có 3 biện pháp.",
    "Có 4 biện pháp.",
    "Có 5 biện pháp."
  ], "C");
  Q("tp", "Anh/chị cho biết có mấy nguyên tắc trong phòng ngừa tội phạm xâm phạm danh dự, nhân phẩm người khác?", [
    "Có 3 nguyên tắc.",
    "Có 4 nguyên tắc.",
    "Có 5 nguyên tắc.",
    "Có 6 nguyên tắc."
  ], "D");
  Q("tp", "Anh/chị cho biết chủ thể trong hoạt động phòng ngừa tội phạm xâm phạm danh dự, nhân phẩm của người khác là ai?", [
    "Quốc hội, hội đồng nhân dân các cấp.",
    "Chính phủ, ủy ban nhân dân các cấp.",
    "Các cơ quan bảo vệ pháp luật và công dân.",
    "Cả A, B và C."
  ], "D");
  Q("tp", "Anh/chị cho biết có mấy nội dung hoạt động phòng chống tội phạm xâm phạm danh dự, nhân phẩm người khác?", [
    "Có 2 nội dung.",
    "Có 3 nội dung.",
    "Có 4 nội dung.",
    "Có 5 nội dung."
  ], "A");
  Q("tp", "Anh/chị cho biết, Điều 141 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung năm 2017) quy định về tội hiếp dâm có khung hình phạt nhẹ nhất là bao nhiêu?", [
    "Bị phạt tù từ 02 năm đến 07 năm.",
    "Bị phạt tù từ 02 năm đến 08 năm.",
    "Bị phạt tù từ 03 năm đến 07 năm."
  ], "A");
  Q("tp", "Anh/chị cho biết, Điều 142 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung năm 2017) quy định về tội hiếp dâm người dưới 16 tuổi có khung hình phạt nhẹ nhất là bao nhiêu?", [
    "Bị phạt tù từ 02 năm đến 07 năm.",
    "Bị phạt tù từ 02 năm đến 09 năm.",
    "Bị phạt tù từ 02 năm đến 12 năm.",
    "Bị phạt tù từ 07 năm đến 15 năm."
  ], "D");
  Q("tp", "Anh/chị cho biết, Điều 143 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung năm 2017) quy định về tội cưỡng dâm thì có khung hình phạt nhẹ nhất là bao nhiêu?", [
    "Bị phạt tù từ 01 năm đến 05 năm.",
    "Bị phạt tù từ 02 năm đến 05 năm.",
    "Bị phạt tù từ 01 năm đến 04 năm.",
    "Bị phạt tù từ 02 năm đến 04 năm."
  ], "A");
  Q("tp", "Anh/chị cho biết, Điều 145 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung năm 2017) quy định về tội giao cấu hoặc thực hiện hành vi quan hệ tình dục khác với người từ đủ 13 tuổi đến dưới 16 tuổi thì có khung hình phạt nhẹ nhất là bao nhiêu?", [
    "Bị phạt tù từ 01 năm đến 05 năm.",
    "Bị phạt tù từ 02 năm đến 05 năm.",
    "Bị phạt tù từ 01 năm đến 04 năm.",
    "Bị phạt tù từ 02 năm đến 04 năm."
  ], "A");
  Q("tp", "Anh/chị cho biết, Điều 155 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung năm 2017) quy định về tội làm nhục người khác có khung hình phạt nhẹ nhất là bao nhiêu?", [
    "Bị phạt cảnh cáo, phạt tiền từ 10.000.000 đồng đến 30.000.000 đồng hoặc phạt cải tạo không giam giữ đến 03 năm.",
    "Bị phạt tù từ 02 năm đến 05 năm.",
    "Bị phạt tù từ 01 năm đến 04 năm.",
    "Bị phạt tù từ 02 năm đến 04 năm."
  ], "A");
  Q("tp", "Anh/chị cho biết, Điều 156 Bộ luật Hình sự năm 2015 (sửa đổi, bổ sung năm 2017) quy định về tội vu khống người khác có khung hình phạt nhẹ nhất là bao nhiêu?", [
    "Bị phạt tiền từ 10.000.000 đồng đến 50.000.000 đồng, phạt cải tạo không giam giữ đến 02 năm hoặc phạt tù từ 03 tháng đến 01 năm.",
    "Bị phạt tù từ 01 năm đến 03 năm.",
    "Bị phạt tù từ 01 năm đến 04 năm.",
    "Bị phạt tù từ 02 năm đến 05 năm."
  ], "A");
  Q("tp", "Anh/chị cho biết khi tổ chức hoạt động phòng ngừa tội phạm nào ta cần tuân thủ theo những nguyên tắc nào?", [
    "Nguyên tắc pháp chế.",
    "Nguyên tắc suy đoán.",
    "Nguyên tắc công bằng.",
    "Nguyên tắc đạo đức."
  ], "A");
  Q("tp", "Anh/chị cho biết khi tổ chức hoạt động phòng ngừa tội phạm nào ta cần tuân thủ theo những nguyên tắc nào?", [
    "Nguyên tắc suy đoán.",
    "Nguyên tắc dân chủ xã hội chủ nghĩa.",
    "Nguyên tắc công bằng.",
    "Nguyên tắc đạo đức."
  ], "B");
  Q("tp", "Anh/chị cho biết khi tổ chức hoạt động phòng ngừa tội phạm nào ta cần tuân thủ theo những nguyên tắc nào?", [
    "Nguyên tắc suy đoán.",
    "Nguyên tắc công bằng.",
    "Nguyên tắc nhân đạo.",
    "Nguyên tắc đạo đức."
  ], "C");
  Q("tp", "Anh/chị cho biết khi tổ chức hoạt động phòng ngừa tội phạm nào ta cần tuân thủ theo những nguyên tắc nào?", [
    "Nguyên tắc suy đoán.",
    "Nguyên tắc công bằng.",
    "Nguyên tắc đạo đức.",
    "Nguyên tắc khoa học và tiến bộ."
  ], "D");
  Q("tp", "Anh/chị cho biết có mấy nguyên nhân chính dẫn đến tình trạng phạm tội danh dự, nhân phẩm của người khác?", [
    "Có 6 nguyên nhân.",
    "Có 7 nguyên nhân.",
    "Có 8 nguyên nhân.",
    "Có 9 nguyên nhân."
  ], "D");
  Q("tp", "Theo anh/chị thì tình trạng phạm tội danh dự, nhân phẩm của người khác được xuất phát từ những nguyên nhân nào sau đây?", [
    "Sự tác động bởi sự phát triển của khoa học.",
    "Sự tác động bởi mặt trái của nền kinh tế thị trường.",
    "Sự hiếu thắng, tò mò của tuổi trẻ.",
    "Sự thiếu quan tâm của gia đình."
  ], "B");
  Q("tp", "Theo anh/chị thì tình trạng phạm tội danh dự, nhân phẩm của người khác được xuất phát từ những nguyên nhân nào sau đây?", [
    "Sự tác động bởi sự phát triển của khoa học.",
    "Sự tác động bởi lối sống ích kỷ.",
    "Sự ảnh hưởng của tội phạm và TNXH của các quốc gia khác.",
    "Sự thiếu quan tâm của gia đình."
  ], "C");
  Q("tp", "Theo anh/chị thì tình trạng phạm tội danh dự, nhân phẩm của người khác được xuất phát từ những nguyên nhân nào sau đây?", [
    "Sự thiếu sót trong mặt giáo dục đạo đức, lối sống… của người dân.",
    "Sự tác động bởi lối sống ích kỷ.",
    "Sự ảnh hưởng của tội phạm và TNXH của các quốc gia khác.",
    "Sự thiếu quan tâm của gia đình."
  ], "C");
  Q("tp", "Theo anh/chị thì tình trạng phạm tội danh dự, nhân phẩm của người khác được xuất phát từ những nguyên nhân nào sau đây?", [
    "Công tác quản lí của ngành Công an còn lỏng lẻo.",
    "Công tác giáo dục của Nhà trường còn ít.",
    "Công tác quản lí Nhà nước về an ninh trật tự còn bộc lộ nhiều sơ hở.",
    "Công tác dạy dỗ của gia đình thiếu được quan tâm."
  ], "C");
  Q("tp", "Theo anh/chị thì tình trạng phạm tội danh dự, nhân phẩm của người khác được xuất phát từ những nguyên nhân nào sau đây?", [
    "Phong trào đấu tranh chống tội phạm của quần chúng chưa mạnh mẽ.",
    "Công tác đấu tranh chống tội phạm của các cơ quan chức năng còn bộc lộ nhiều yếu kém.",
    "Hệ thống pháp luật chưa hoàn thiện.",
    "Cả A, B và C."
  ], "D");
  /* ================= AN TOÀN THÔNG TIN, AN NINH MẠNG ================= */
  Q("attt", "Anh (Chị) cho biết an toàn thông tin là gì?", [
    "An toàn thông tin bảo đảm cho các hoạt động của các cơ sở hạ tầng thông tin, trong đó bao gồm an toàn phần cứng và phần mềm theo các tiêu chuẩn kỹ thuật do Nhà nước ban hành; duy trì các tính chất bí mật, toàn vẹn, sẵn sàng của thông tin.",
    "An toàn thông tin là an toàn kỹ thuật cho các hoạt động của các cơ sở hạ tầng thông tin, trong đó bao gồm an toàn phần cứng và phần mềm theo các tiêu chuẩn kỹ thuật do Nhà nước ban hành; duy trì các tính chất bí mật, toàn vẹn, sẵn sàng của thông tin trong lưu trữ, xử lý và truyền dẫn trên mạng.",
    "An toàn thông tin là an toàn kỹ thuật cho các hoạt động của các cơ sở hạ tầng thông tin, trong đó bao gồm an toàn phần cứng và phần mềm theo các tiêu chuẩn kỹ thuật do Nhà nước ban hành.",
    "An toàn thông tin là an toàn kỹ thuật cho các hoạt động của các cơ sở hạ tầng thông tin, duy trì các tính chất bí mật, toàn vẹn, sẵn sàng của thông tin trong lưu trữ, xử lý và truyền dẫn trên mạng."
  ], "B");

  Q("attt", "Anh (Chị) cho biết an ninh mạng là gì?", [
    "Là phòng ngừa và bảo vệ hệ thống thông tin trên mạng tránh bị truy nhập, sử dụng, tiết lộ, gián đoạn, sửa đổi hoặc phá hoại trái phép nhằm bảo đảm tính nguyên vẹn, tính bảo mật và tính khả dụng của thông tin.",
    "Là sự bảo vệ thông tin, hệ thống thông tin trên mạng tránh bị truy nhập, sử dụng, tiết lộ, gián đoạn, sửa đổi hoặc phá hoại trái phép thông tin.",
    "Là sự bảo vệ thông tin, hệ thống thông tin trên mạng tránh bị truy nhập, sử dụng, tiết lộ, gián đoạn, sửa đổi hoặc phá hoại trái phép nhằm bảo đảm tính nguyên vẹn, tính bảo mật và tính khả dụng của thông tin.",
    "Là sự bảo vệ thông tin trên mạng tránh bị truy nhập, sử dụng, tiết lộ, gián đoạn, sửa đổi hoặc phá hoại trái phép nhằm bảo đảm tính nguyên vẹn, tính bảo mật và tính khả dụng của thông tin."
  ], "C");
  Q("attt", "Anh (Chị) cho biết tội phạm sử dụng công nghệ cao là gì?", [
    "Là loại tội phạm sử dụng những thành tựu mới của khoa học – kỹ thuật và công nghệ hiện đại làm công cụ, phương tiện để thực hiện hành vi phạm tội một cách cố ý hoặc vô ý, gây nguy hiểm cho xã hội.",
    "Là loại tội phạm sử dụng những thành tựu mới của khoa học – kỹ thuật và công nghệ hiện đại làm công cụ, phương tiện để thực hiện hành vi phạm tội.",
    "Là loại tội phạm sử dụng những thành tựu mới của công nghệ hiện đại làm công cụ, phương tiện để thực hiện hành vi phạm tội một cách cố ý hoặc vô ý, gây nguy hiểm cho xã hội.",
    "Là loại tội phạm sử dụng những thành tựu mới của khoa học – kỹ thuật và công nghệ hiện đại để thực hiện hành vi phạm tội một cách cố ý hoặc vô ý."
  ], "A");
  Q("attt", "Anh (Chị) cho biết chủ thể tội phạm sử dụng công nghệ cao là người như thế nào?", [
    "Là người có trình độ học vấn, chuyên môn cao.",
    "Là người có thủ đoạn rất tinh vi.",
    "Hành động của họ khó phát hiện.",
    "Cả 3 phương án trên."
  ], "D");
  Q("attt", "Anh (Chị) cho biết thực trạng an toàn thông tin ở Việt Nam như thế nào?", [
    "Tình hình an toàn an ninh mạng tiếp tục diễn biến phức tạp, tồn tại nhiều cơ sở gây nguy cơ bị tấn công.",
    "An toàn thông tin mạng diễn biến phức tạp ảnh hưởng an ninh quốc gia.",
    "Tình hình an toàn an ninh mạng tiếp tục diễn biến phức tạp, tồn tại nhiều cơ sở gây nguy cơ bị tấn công, phá hoại hạ tầng mạng thông tin, ảnh hưởng tới an ninh quốc gia.",
    "Tình hình an toàn an ninh mạng tiếp tục diễn biến phức tạp, ảnh hưởng tới an ninh quốc gia."
  ], "C");
  Q("attt", "Anh (Chị) cho biết thuật ngữ SPAM xuất hiện năm nào?", [
    "1968.",
    "1978.",
    "1980.",
    "1987."
  ], "B");
  Q("attt", "Anh (Chị) cho biết các đối tượng đã sử dụng hình thức gì để tạo ra tin giả?", [
    "Giả hình.",
    "Giả tiếng.",
    "Giả video.",
    "Cả 3 phương án trên."
  ], "D");
  Q("attt", "Anh (Chị) cho biết Bộ Luật hình sự được sửa đổi, bổ sung và có hiệu lực thi hành ngày tháng năm nào?", [
    "Bộ luật hình sự sửa đổi được Quốc hội thông qua ngày 20/6/2016 và có hiệu lực thi hành 01/01/2017.",
    "Bộ luật hình sự sửa đổi được Quốc hội thông qua ngày 20/6/2017 và có hiệu lực thi hành 01/01/2018.",
    "Bộ luật hình sự sửa đổi được Quốc hội thông qua ngày 20/11/2017 và có hiệu lực thi hành 01/7/2018.",
    "Bộ luật hình sự sửa đổi được Quốc hội thông qua ngày 20/6/2018 và có hiệu lực thi hành 01/01/2019."
  ], "B");
  Q("attt", "Anh (Chị) cho biết Bộ Luật hình sự có mấy chương và bao nhiêu điều?", [
    "Bộ luật hình sự có 26 chương và 426 điều.",
    "Bộ luật hình sự có 26 chương và 462 điều.",
    "Bộ luật hình sự có 27 chương và 426 điều.",
    "Bộ luật hình sự có 27 chương và 462 điều."
  ], "A");
  Q("attt", "Anh (Chị) cho biết Mục 2, Chương XXI, Bộ Luật Hình sự quy định tội phạm trong lĩnh vực công nghệ thông tin, mạng viễn thông có mấy điều?", [
    "Có 8 điều.",
    "Có 9 điều.",
    "Có 10 điều.",
    "Có 11 điều."
  ], "C");
  Q("attt", "Anh (Chị) cho biết Luật An toàn thông tin năm 2015 có bao nhiêu chương và bao nhiêu điều?", [
    "Luật An toàn thông tin năm 2015 có 8 chương và 56 điều.",
    "Luật An toàn thông tin năm 2015 có 9 chương và 54 điều.",
    "Luật An toàn thông tin năm 2015 có 9 chương và 56 điều.",
    "Luật An toàn thông tin năm 2015 có 8 chương và 54 điều."
  ], "D");
  Q("attt", "Anh (Chị) cho biết Luật an ninh mạng năm 2018 có bao nhiêu chương?", [
    "6 chương",
    "7 chương",
    "8 chương",
    "9 chương"
  ], "B");
  Q("attt", "Anh (Chị) cho biết Luật an ninh mạng năm 2018 có bao nhiêu điều?", [
    "33 điều",
    "37 điều",
    "40 điều",
    "43 điều"
  ], "D");
  Q("attt", "Anh (Chị) cho biết có bao nhiêu biện pháp phòng, chống vi phạm pháp luật trên không gian mạng?", [
    "Có 3 biện pháp",
    "Có 4 biện pháp",
    "Có 5 biện pháp",
    "Có 6 biện pháp"
  ], "C");
  Q("attt", "Anh (Chị) cho biết cơ quan chuyên trách an ninh mạng là cơ quan nào?", [
    "Cục An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao, Bộ Công an.",
    "Bộ Tư lệnh Tác chiến không gian mạng, Bộ Quốc phòng.",
    "Lực lượng bảo vệ an ninh mạng tại bộ, ngành, UBND tỉnh, cơ quan, tổ chức quản lý trực tiếp hệ thống thông tin quan trọng về an ninh quốc gia.",
    "Cả 3 phương án trên"
  ], "D");
  Q("attt", "Anh (Chị) cho biết nội dung biện pháp thứ nhất phòng, chống vi phạm pháp luật trên không gian mạng?", [
    "Giáo dục nâng cao nhận thức về bảo vệ chủ quyền quốc gia, các lợi ích và sự nguy hại đến từ không gian mạng.",
    "Giáo dục nâng cao nhận thức về các lợi ích và sự nguy hại đến từ không gian mạng.",
    "Giáo dục nâng cao nhận thức về bảo vệ chủ quyền quốc gia trên không gian mạng.",
    "Nâng cao nhận thức về các lợi ích và sự nguy hại đến từ không gian mạng."
  ], "A");
  Q("attt", "Anh (Chị) cho biết đâu là thủ đoạn mà các đối tượng xấu sử dụng để chiếm quyền giám sát Camera IP?", [
    "Tấn công trực tiếp vào thiết bị Camera bằng cách Quét (Scan) IP và Port của Camera rồi sau đó Hacker tìm cách xâm nhập vào hệ thống.",
    "Hacker sẽ dùng một phần mềm gián điệp cài trên Camera quan sát tạo thành một mạng Botnet để tấn công bằng phương thức từ chối dịch vụ phân tán (DDOS).",
    "Cả 2 đều đúng.",
    "Cả 2 đều sai."
  ], "C");
  Q("attt", "Anh (Chị) cho biết đâu là quan niệm về lãnh thổ, chủ quyền, biên giới của một quốc gia?", [
    "Là đất liền, hải đảo, vùng biển và vùng trời.",
    "Là lãnh thổ không gian mạng, chủ quyền không gian mạng.",
    "Là đất liền, hải đảo, vùng biển và vùng trời, lãnh thổ không gian mạng, chủ quyền không gian mạng.",
    "Tất cả đều sai."
  ], "C");
  Q("attt", "Anh (Chị) cho biết thế nào là lãnh thổ không gian mạng?", [
    "Là một bộ phận hợp thành lãnh thổ quốc gia.",
    "Là nơi xác định biên giới mạng.",
    "Là nơi thực thi chủ quyền quốc gia trên không gian mạng.",
    "Cả 3 phương án trên."
  ], "D");
  Q("attt", "Anh (Chị) cho biết đâu là hình thức, thủ đoạn được các đối tượng sử dụng để chiếm đoạt mạng xã hội?", [
    "Sử dụng Trojan, Keylog.",
    "Tạo tin giả.",
    "Sử dụng công nghệ TTP (công cụ chuyển văn bản thành tiếng nói - text to speech) để tạo ra các cuộc gọi tự động với giọng robot thu sẵn.",
    "Cắt ghép tạo hình ảnh người giả y như thật để chiếm đoạt tài khoản mạng xã hội."
  ], "A");
  Q("attt", "Anh (Chị) cho biết Luật An ninh mạng năm 2018 được xây dựng nhằm mục đích gì?", [
    "Nhằm bảo vệ người dùng hợp pháp trên không gian mạng.",
    "Phòng ngừa, đấu tranh, làm thất bại hoạt động sử dụng không gian mạng xâm phạm an ninh quốc gia, chống Nhà nước.",
    "Phòng ngừa, ngăn chặn, ứng phó, khắc phục hậu quả của các đợt tấn công mạng, khủng bố mạng và phòng, chống nguy cơ chiến tranh mạng.",
    "Tất cả các phương án trên."
  ], "D");
  Q("attt", "Anh (Chị) cho biết đâu là nội dung biện pháp thứ 2 trong phòng chống vi phạm pháp luật trên không gian mạng?", [
    "Tuyên truyền, phổ biến, giáo dục các quy định của pháp luật về quản lý không gian mạng.",
    "Giáo dục cho mọi người về các hành vi vi phạm trên không gian mạng.",
    "Phòng ngừa, ngăn chặn, ứng phó, khắc phục hậu quả của các đợt tấn công mạng.",
    "Giáo dục nâng cao nhận thức về bảo vệ chủ quyền quốc gia trên không gian mạng."
  ], "A");
  Q("attt", "Anh (Chị) cho biết đâu là nội dung biện pháp thứ 3 trong phòng chống vi phạm pháp luật trên không gian mạng?", [
    "Giáo dục nâng cao nhận thức về bảo vệ chủ quyền quốc gia, các lợi ích và sự nguy hại đến từ không gian mạng.",
    "Tuyên truyền, phổ biến, giáo dục các quy định của pháp luật về quản lý không gian mạng.",
    "Bồi dưỡng kỹ năng nhận diện các âm mưu, thủ đoạn tấn công mạng và các hình thái phát sinh trên không gian mạng.",
    "Nâng cao ý thức phòng tránh, tự vệ và sử dụng biện pháp kỹ thuật để khắc phục hậu quả trong trường hợp bị tấn công trên không gian mạng."
  ], "C");
  Q("attt", "Anh (Chị) cho biết đâu là nội dung biện pháp thứ 4 trong phòng chống vi phạm pháp luật trên không gian mạng?", [
    "Giáo dục nâng cao nhận thức về bảo vệ chủ quyền quốc gia, các lợi ích và sự nguy hại đến từ không gian mạng.",
    "Tuyên truyền, phổ biến, giáo dục các quy định của pháp luật về quản lý không gian mạng.",
    "Bồi dưỡng kỹ năng nhận diện các âm mưu, thủ đoạn tấn công mạng và các hình thái phát sinh trên không gian mạng.",
    "Nâng cao ý thức phòng tránh, tự vệ và sử dụng biện pháp kỹ thuật để khắc phục hậu quả trong trường hợp bị tấn công trên không gian mạng."
  ], "D");
  Q("attt", "Anh (Chị) cho biết trách nhiệm của sinh viên trong phòng chống vi phạm pháp luật trên không gian mạng?", [
    "Nhận thức đúng và quán triệt sâu sắc pháp luật Nhà nước về những vấn đề có liên quan đến an ninh mạng.",
    "Tích cực tuyên truyền, giáo dục nâng cao nhận thức, trách nhiệm cho mọi người về đấu tranh phòng, chống trên không gian mạng.",
    "Chủ động phát hiện và giải quyết tốt những vấn đề nảy sinh liên quan đến an ninh mạng; kiên quyết, chủ động trong phát hiện, ngăn chặn, đấu tranh phòng chống vi phạm pháp luật trên không gian mạng.",
    "Cả 3 đều đúng."
  ], "D");

  /* ================= AN NINH PHI TRUYỀN THỐNG ================= */
  Q("antt", "Anh (Chị) cho biết thế nào là an ninh phi truyền thống?", [
    "Là an ninh có ảnh hưởng đến mọi mặt của một quốc gia dân tộc.",
    "Là an ninh gây nên sự khủng hoảng toàn diện của đời sống xã hội.",
    "Là an ninh do các thế lực thù địch trong và ngoài nước tạo ra.",
    "Là an ninh do những yếu tố phi chính trị, phi quân sự gây ra."
  ], "D");
  Q("antt", "An ninh phi truyền thống có thể hiểu là một loại hình?", [
    "An toàn xuyên quốc gia.",
    "An ninh trong quốc gia.",
    "An ninh xuyên quốc gia.",
    "An toàn trong hội nhập."
  ], "C");
  Q("antt", "Anh (Chị) cho biết an ninh phi truyền thống xuất hiện từ khi nào?", [
    "Sau chiến tranh thế giới thứ nhất.",
    "Sau chiến tranh thế giới thứ hai.",
    "Sau chiến tranh giải phóng dân tộc ở Việt Nam năm 1975.",
    "Xuất hiện trong vài thập niên gần đây."
  ], "D");
  Q("antt", "Một trong các bối cảnh nảy sinh của an ninh phi truyền thống?", [
    "Khoa học và công nghệ phát triển.",
    "Khoa học và công nghệ chưa phát triển.",
    "Khoa học và công nghệ phát triển ở một số quốc gia phát triển.",
    "Khoa học và công nghệ phát triển ở các nước tư bản."
  ], "A");
  Q("antt", "Một trong các đặc điểm của an ninh phi truyền thống?", [
    "Các mối đe dọa an ninh phi truyền thống gồm hai loại là có bạo lực và phi bạo lực.",
    "Các mối đe dọa an ninh phi truyền thống chỉ có bạo lực.",
    "Các mối đe dọa an ninh phi truyền thống chỉ có phi bạo lực.",
    "Các mối đe dọa an ninh phi truyền thống không hình thành bạo lực và phi bạo lực."
  ], "A");
  Q("antt", "Một trong các đặc điểm của an ninh phi truyền thống?", [
    "Các mối đe dọa an ninh phi truyền thống có quan hệ, tác động, ảnh hưởng lẫn nhau với các mối đe dọa an ninh truyền thống.",
    "Các mối đe dọa an ninh phi truyền thống có quan hệ, tác động, ảnh hưởng lẫn nhau với các mối đe dọa an ninh khu vực.",
    "Các mối đe dọa an ninh phi truyền thống có quan hệ, tác động, ảnh hưởng lẫn nhau với các mối đe dọa an ninh quốc tế.",
    "Các mối đe dọa an ninh phi truyền thống có quan hệ, tác động, ảnh hưởng lẫn nhau với các mối đe dọa an ninh, quốc phòng."
  ], "A");
  Q("antt", "Mối quan hệ giữa an ninh truyền thống và an ninh phi truyền thống là gì?", [
    "An ninh truyền thống có thể chuyển hóa thành an ninh phi truyền thống.",
    "An ninh phi truyền thống có thể chuyển hóa thành an ninh truyền thống.",
    "An ninh truyền thống và an ninh phi truyền thống có thể chuyển hóa lẫn nhau.",
    "An ninh truyền thống và an ninh phi truyền thống không thể chuyển hóa lẫn nhau."
  ], "C");
  Q("antt", "Anh (Chị) cho biết văn kiện đại hội lần thứ mấy của Đảng đưa ra khái niệm an ninh phi truyền thống?", [
    "Văn kiện Đại hội lần thứ X của Đảng.",
    "Văn kiện Đại hội lần thứ XI của Đảng.",
    "Văn kiện Đại hội lần thứ XII của Đảng.",
    "Văn kiện Đại hội lần thứ XIII của Đảng."
  ], "B");
  Q("antt", "Anh (Chị) cho biết an ninh phi truyền thống đe dọa đến ai?", [
    "Đe dọa trực tiếp đến sinh mệnh và đời sống của công dân của các nước trên thế giới.",
    "Đe dọa đến tổ chức nhân quyền thế giới.",
    "Đe dọa đến tổ chức phi chính phủ.",
    "Đe dọa đến tổ chức văn hóa, khoa học, giáo dục của Liên Hiệp Quốc."
  ], "A");
  Q("antt", "Anh (Chị) cho biết một trong những nội dung của an ninh phi truyền thống là gì?", [
    "Phân hóa giàu nghèo ngày càng gia tăng.",
    "Cạn kiệt tài nguyên, ô nhiễm môi trường.",
    "Xuất hiện các loại tệ nạn và tội phạm xã hội.",
    "Gây ra những cuộc khủng hoảng kinh tế - xã hội."
  ], "B");
  Q("antt", "Anh (Chị) cho biết đâu không phải là vấn đề được đề cập an ninh phi truyền thống?", [
    "Chiến tranh công nghệ cao.",
    "Biến đổi khí hậu, thảm họa thiên tai.",
    "Cạn kiệt tài nguyên.",
    "Ô nhiễm môi trường, dịch bệnh."
  ], "A");
  Q("antt", "Anh (Chị) cho biết quá trình toàn cầu hóa quốc tế ảnh hưởng đến an ninh phi truyền thống như thế nào?", [
    "Ngày càng thu hẹp hơn.",
    "Ngày càng kiểm soát tốt hơn.",
    "Ngày càng phức tạp hơn.",
    "Ngày càng đậm nét hơn."
  ], "D");
  Q("antt", "Anh (Chị) cho biết “Tàn phá rừng diễn ra ở nhiều địa phương” là mối đe dọa an ninh phi truyền thống nào?", [
    "Mối đe dọa từ an ninh kinh tế.",
    "Mối đe dọa từ an ninh môi trường.",
    "Mối đe dọa từ an ninh xã hội.",
    "Mối đe dọa từ an ninh biến đổi khí hậu."
  ], "B");
  Q("antt", "Anh (Chị) cho biết để giải quyết các vấn đề của an ninh phi truyền thống là nhiệm vụ của ai?", [
    "Của các nước công nghiệp phát triển.",
    "Của toàn cầu.",
    "Của lực lượng gìn giữ hòa bình thế giới.",
    "Các nước kém phát triển."
  ], "B");
  Q("antt", "Anh (Chị) cho biết an ninh phi truyền thống được biểu hiện ở những phương diện nào?", [
    "Phương diện có tính chất bạo lực.",
    "Phương diện có tính chất phi bạo lực.",
    "Phương diện có tính chất bạo lực và phương diện có tính chất phi bạo lực.",
    "Biểu hiện ở mọi mặt, mọi lĩnh vực của đời sống xã hội."
  ], "C");
  Q("antt", "Anh (Chị) cho biết đâu là ảnh hưởng của an ninh phi truyền thống ở Việt Nam?", [
    "Tác động đến độc lập, chủ quyền và an ninh quốc gia.",
    "Ảnh hưởng đến thể chế chính trị.",
    "Tác động đến việc giữ gìn và phát huy bản sắc văn hóa dân tộc.",
    "Tất cả đều đúng."
  ], "D");
  Q("antt", "Anh (Chị) cho biết những thách thức của an ninh phi truyền thống trong sự nghiệp xây dựng và bảo vệ Tổ quốc ở nước ta hiện nay là gì?", [
    "Làm suy giảm sức mạnh quốc phòng của đất nước.",
    "Gây mất ổn định của quốc gia.",
    "Tác động hình thành nguy cơ xung đột và chiến tranh.",
    "Tất cả đều đúng."
  ], "D");
  Q("antt", "Anh (Chị) cho biết thách thức của an ninh phi truyền thống đối với lĩnh vực quốc phòng, an ninh là gì?", [
    "Đe dọa đến an ninh chính trị đất nước.",
    "Đe dọa trực tiếp đến quốc phòng, an ninh.",
    "Cản trở đến xây dựng nền quốc phòng toàn dân.",
    "Cản trở đến quá trình xây dựng quân đội trong tình hình mới."
  ], "A");
  Q("antt", "Anh (Chị) cho biết an ninh phi truyền thống thường đe dọa đến những quốc gia nào trên thế giới?", [
    "Các nước nghèo kém phát triển.",
    "Các nước đang phát triển.",
    "Các nước phát triển.",
    "Tất cả các quốc gia."
  ], "D");
  Q("antt", "Anh (Chị) cho biết cơ quan chức năng đã đề ra mấy giải pháp đấu tranh, phòng ngừa và ứng phó các mối đe dọa an ninh phi truyền thống ở nước ta hiện nay?", [
    "3",
    "4",
    "5",
    "6"
  ], "C");
  Q("antt", "Anh (Chị) cho biết để chủ động, tích cực phòng ngừa, ứng phó với các mối đe dọa an ninh phi truyền thống chúng ta phải làm gì?", [
    "Tích cực đầu tư phát triển bền vững, chăm lo bảo vệ môi trường…",
    "Phân loại từng lĩnh vực an ninh phi truyền thống.",
    "Hoàn thiện hệ thống thể chế quản trị an ninh phi truyền thống.",
    "Tất cả đều đúng."
  ], "D");
  Q("antt", "Anh (Chị) cho biết quá trình mở rộng và tăng cường hợp tác quốc tế trong phòng ngừa, kiểm soát và ứng phó với các mối đe dọa an ninh phi truyền thống chúng ta dựa trên cơ chế nào?", [
    "Đôi bên cùng có lợi.",
    "Đôi bên cùng tồn tại.",
    "Song phương, đa phương, đa dạng và linh hoạt.",
    "Đôi bên cùng phát triển."
  ], "C");
  Q("antt", "Một trong các giải pháp ứng phó với các mối đe dọa an ninh phi truyền thống ở Việt Nam là gì?", [
    "Huy động nguồn lực Nhà nước để ứng phó các mối đe dọa an ninh phi truyền thống.",
    "Huy động nguồn lực xã hội hóa để ứng phó các mối đe dọa an ninh phi truyền thống.",
    "Huy động nguồn lực nước ngoài để ứng phó các mối đe dọa an ninh phi truyền thống.",
    "Huy động nguồn lực tài chính bằng nhiều kênh khác nhau ứng phó các mối đe dọa an ninh phi truyền thống."
  ], "D");
  Q("antt", "Anh (Chị) cho biết ảnh hưởng của an ninh phi truyền thống đến môi trường sinh thái là gì?", [
    "Cạn kiệt tài nguyên, khan hiếm nguồn nước sạch.",
    "Biến đổi khí hậu, nước biển dâng.",
    "Ô nhiễm nguồn nước, ô nhiễm không khí…",
    "Tất cả đều đúng"
  ], "D");
  Q("antt", "Một trong các giải pháp ứng phó với các mối đe dọa an ninh phi truyền thống ở Việt Nam là gì?", [
    "Nâng cao nhận thức của cả hệ thống chính trị và của toàn dân về các mối đe dọa an ninh phi truyền thống.",
    "Nâng cao nhận thức của cả hệ thống chính trị về các mối đe dọa an ninh phi truyền thống và an ninh truyền thống.",
    "Nâng cao nhận thức của cả hệ thống chính trị về các mối đe dọa an ninh phi truyền thống.",
    "Nâng cao nhận thức của toàn quân về các mối đe dọa an ninh phi truyền thống."
  ], "A");

  /* ================= CHỦ QUYỀN VIỆT NAM ĐỐI VỚI VÙNG ĐẤT TÂY NAM BỘ ================= */
  Q("tnb", "Anh (chị) cho biết vùng đất Tây Nam Bộ có vị trí chiến lược quan trọng về những mặt nào?", [
    "Kinh tế, quốc phòng, an ninh và đối ngoại",
    "Chính trị, kinh tế",
    "Quốc phòng, an ninh và đối ngoại",
    "Chính trị, kinh tế, quốc phòng, an ninh và đối ngoại"
  ], "D");
  Q("tnb", "Anh (chị) cho biết vùng đất Tây Nam Bộ hiện nay có bao nhiêu tỉnh, thành phố?", [
    "11 tỉnh và 2 thành phố",
    "12 tỉnh và 1 thành phố",
    "13 tỉnh và 2 thành phố",
    "14 tỉnh và 1 thành phố"
  ], "B");
  Q("tnb", "Anh (chị) cho biết những tỉnh nào của vùng đất Tây Nam Bộ có đường biên giới giáp với Vương quốc Campuchia?", [
    "Long An, Đồng Tháp, An Giang",
    "Long An, Đồng Tháp, An Giang, Hậu Giang",
    "Đồng Tháp, An Giang, Kiên Giang, Trà Vinh",
    "Long An, Đồng Tháp, An Giang, Kiên Giang"
  ], "D");
  Q("tnb", "Anh (chị) cho biết Tây Nam Bộ có bao nhiêu kilômét đường biên giới chung với Vương quốc Campuchia?", [
    "409 km",
    "544 km",
    "565 km",
    "403 km"
  ], "A");
  Q("tnb", "Anh (chị) cho biết trước khi trở thành lãnh thổ của Việt Nam, vùng đất Tây Nam Bộ do vương quốc nào quản lý?", [
    "Vương quốc Phù Nam",
    "Vương quốc Campuchia",
    "Vương quốc Chân Lạp",
    "Vương quốc Mã Lai"
  ], "A");
  Q("tnb", "Anh (chị) cho biết nền văn hóa nào là đặc trưng của Vương quốc Phù Nam?", [
    "Văn hóa Ăng Co",
    "Văn hóa Óc Eo",
    "Văn hóa Sa Huỳnh",
    "Văn hóa Đông Sơn"
  ], "B");
  Q("tnb", "Anh (chị) cho biết vì sao gần 10 thế kỷ (từ thế kỷ VII – XVI) vùng đất Tây Nam Bộ là vùng đất hoang sơ, chưa có sự quản lý của nước Chân Lạp?", [
    "Vì đây là vùng đất hoang sơ chưa có điều kiện khai thác",
    "Vì không có hiệu quả kinh tế",
    "Vì đây là vùng đất còn ngập nước, thú dữ nhiều, trình độ sản xuất còn thấp kém, manh mún, lại đối phó với quân Xiêm ở phía Tây",
    "Tất cả đều sai"
  ], "C");
  Q("tnb", "Anh (chị) cho biết Vương quốc Phù Nam và nước Chân Lạp có nền văn hóa như thế nào?", [
    "Giống nhau",
    "Khác nhau",
    "Đồng nhất một phần",
    "Tất cả đều đúng"
  ], "B");
  Q("tnb", "Anh (chị) cho biết Nguyễn Hữu Cảnh có công gì đối với vùng đất Nam Bộ nói chung và Tây Nam Bộ nói riêng?", [
    "Thiết lập đơn vị hành chính, lập thôn, xã; đặt chức giám quân, cai bộ và ký lục để cai trị.",
    "Chỉ huy mọi người khai hoang",
    "Thực hiện giao thương với các nước",
    "Cho lập sổ địa bạ"
  ], "A");
  Q("tnb", "Anh (chị) cho biết đến năm bao nhiêu thì việc xác lập chủ quyền của Việt Nam đối với vùng đất Tây Nam Bộ được hoàn thành?", [
    "Năm 1757",
    "Năm 1758",
    "Năm 1759",
    "Năm 1760"
  ], "C");
  Q("tnb", "Anh (chị) cho biết từ khi Đảng Cộng sản Việt Nam ra đời, dưới sự lãnh đạo của Đảng thì vùng đất Tây Nam Bộ như thế nào?", [
    "Ngày càng phát triển",
    "Ngày càng hưng thịnh",
    "Ngày càng thắng lợi",
    "Ngày càng sung túc"
  ], "C");
  Q("tnb", "Anh (chị) cho biết người nào có công lớn nhất trong quá trình chinh phục vùng đất Tây Nam Bộ?", [
    "Người Khơme",
    "Người Việt",
    "Người Chăm",
    "Người Hoa"
  ], "B");
  Q("tnb", "Anh (chị) cho biết những cơ sở pháp lý nào khẳng định chủ quyền của Việt Nam đối với vùng đất Tây Nam Bộ?", [
    "Hiệp ước giữa An Nam - Xiêm - Cao Miên ký tháng 12 năm 1845",
    "Hiệp ước Việt - Xiêm ký năm 1847",
    "Hiệp ước Xiêm - Cao Miên ký năm 1863…",
    "Tất cả đều đúng"
  ], "D");
  Q("tnb", "Anh (chị) cho biết có bao nhiêu tổ chức hoạt động chống phá chủ quyền của Việt Nam đối với vùng đất Tây Nam Bộ?", [
    "3",
    "4",
    "5",
    "6"
  ], "B");
  Q("tnb", "Anh (chị) cho biết nội dung cơ bản trong âm mưu, thủ đoạn chống phá chủ quyền của Việt Nam đối với vùng đất Tây Nam Bộ của các thế lực thù địch là gì?", [
    "Đòi chủ quyền cho tộc người Khơme ở vùng đất Tây Nam Bộ.",
    "Tạo tâm lý hoang mang cho các dân tộc đang sinh sống ở đây.",
    "Gây khó khăn cho Việt Nam trong quá trình hội nhập quốc tế.",
    "Ảnh hưởng ngoại giao giữa Việt Nam và Campuchia."
  ], "A");
  Q("tnb", "Anh (chị) cho biết quan điểm của Đảng và Nhà nước ta về chủ quyền của Việt Nam đối với vùng đất Tây Nam Bộ?", [
    "Kiên quyết đấu tranh làm thất bại âm mưu, thủ đoạn của các thế lực thù địch, cơ hội, phản động nhằm kích động ly khai dân tộc…",
    "Bảo vệ vững chắc độc lập, chủ quyền, toàn vẹn lãnh thổ của Tổ quốc, trong đó có vùng đất Tây Nam Bộ.",
    "Giữ vững môi trường hòa bình, ổn định để phát triển đất nước.",
    "Tất cả đều đúng"
  ], "D");
  Q("tnb", "Anh (chị) cho biết trách nhiệm của bản thân đối với vùng đất Tây Nam Bộ là gì?", [
    "Tin tưởng tuyệt đối vào quan điểm của Đảng và Nhà nước ta trong giải quyết vấn đề chủ quyền của Việt Nam đối với vùng đất Tây Nam Bộ là hoàn toàn đúng đắn, có cơ sở khoa học.",
    "Tuyên truyền, giáo dục cho bạn bè, người thân và nhân dân ở địa phương nhận thức sâu sắc vùng đất Tây Nam Bộ là của Việt Nam.",
    "Đề cao cảnh giác, kiên quyết phản bác những luận điệu xuyên tạc của các thế lực thù địch về chủ quyền của Việt Nam đối với vùng đất Tây Nam Bộ.",
    "Tất cả đều đúng"
  ], "D");
  Q("tnb", "Anh (chị) cho biết chúa Nguyễn Phúc Nguyên chính thức yêu cầu triều đình Chân Lạp để cho dân Việt mở rộng địa bàn khai phá trên những vùng đất thưa dân và dễ quản lý vào năm nào sau đây?", [
    "1634",
    "1623",
    "1721",
    "1624"
  ], "B");
  Q("tnb", "Anh (chị) cho biết ai đã được Triều đình nhà Nguyễn giao nhiệm vụ chỉ huy đào kênh Thoại Hà và kênh Vĩnh Tế?", [
    "Nguyễn Hữu Cảnh",
    "Nguyễn Văn Thoại",
    "Nguyễn Phúc Chu",
    "Nguyễn Phúc Khoát"
  ], "B");
  Q("tnb", "Anh (chị) cho biết từ năm 1732 đến năm 1759 các đời vua Chân Lạp đã nhiều lần tự nguyện cắt đất trao cho chúa Nguyễn vì lý do gì sau đây?", [
    "Chúa Nguyễn đòi hỏi phải chia đất",
    "Chúa Nguyễn đem quân đánh chiếm",
    "Các đời vua Chân Lạp bán đất cho chúa Nguyễn",
    "Do tình hình nội bộ phức tạp, các đời vua Chân Lạp đã nhiều lần tự nguyện cắt đất trao cho chúa Nguyễn để đền ơn dẹp loạn, cứu giúp lúc hoạn nạn"
  ], "D");
  Q("tnb", "Anh (chị) cho biết nhà nước Phù Nam từng tồn tại ở khu vực hạ lưu và châu thổ sông Mê Kông trong khoảng thế kỉ nào?", [
    "Giai đoạn từ thế kỷ II đến thế kỷ VII",
    "Giai đoạn từ thế kỷ III đến thế kỷ VII",
    "Giai đoạn từ thế kỷ I đến thế kỷ VII",
    "Giai đoạn từ thế kỷ I đến thế kỷ VIII"
  ], "C");
  Q("tnb", "Anh (chị) hãy cho biết vùng đất Tây Nam Bộ có đường bờ biển dài bao nhiêu kilômét?", [
    "723",
    "733",
    "743",
    "753"
  ], "C");
  Q("tnb", "Anh (chị) hãy cho biết Vương quốc Phù Nam bị Vương quốc Chân Lạp thôn tính và thuộc về Vương quốc Chân Lạp trong khoảng thời gian nào?", [
    "Từ thế kỷ VI đến thế kỷ XVI",
    "Từ thế kỷ VII đến thế kỷ XVI",
    "Từ thế kỷ VIII đến thế kỷ XVI",
    "Cả ba đáp án trên đều sai"
  ], "B");
  Q("tnb", "Anh (chị) hãy cho biết cơ sở lịch sử để khẳng định chủ quyền của Việt Nam đối với vùng đất Tây Nam Bộ?", [
    "Căn cứ ghi chép Thư tịch cổ Trung Quốc",
    "Từ thế kỷ XVI, chủ quyền thực tế của Việt Nam đối với vùng đất Tây Nam Bộ được xác lập.",
    "Căn cứ kết quả khảo cổ học xác định di chỉ về mặt văn hóa và lịch sử hình thành cộng đồng cư dân trên vùng đất Tây Nam Bộ",
    "Cả ba đáp án trên đều đúng"
  ], "D");
  Q("tnb", "Anh (chị) hãy cho biết chủ quyền thực tế của Việt Nam đối với vùng đất Tây Nam Bộ được xác lập thời gian nào?", [
    "Từ thế kỷ XVI",
    "Từ thế kỷ XVII",
    "Từ thế kỷ XVIII",
    "Từ thế kỷ XIX"
  ], "A");
  Q("tnb", "Anh (chị) hãy cho biết sinh viên có trách nhiệm như thế nào trong đấu tranh làm thất bại âm mưu, thủ đoạn của các thế lực thù địch chống phá chủ quyền của Việt Nam đối với vùng đất Tây Nam Bộ?", [
    "Nhận thức sâu sắc những nội dung cơ bản chủ quyền của Việt Nam đối với vùng đất Tây Nam Bộ.",
    "Tuyên truyền, giáo dục cho bạn bè, người thân và nhân dân ở địa phương nhận thức sâu sắc vùng đất Tây Nam Bộ là của Việt Nam",
    "Thực hiện đoàn kết các dân tộc anh em, chống phân biệt, kỳ thị với bà con dân tộc thiểu số, nhất là đồng bào dân tộc Khơme ở vùng đất Tây Nam Bộ.",
    "Tất cả các ý trên đều đúng"
  ], "D");
  Q("tnb", "Anh (chị) hãy cho biết đâu là tiềm năng, thế mạnh của vùng đất Tây Nam bộ?", [
    "Tiềm năng, thế mạnh về phát triển nông nghiệp.",
    "Tiềm năng, thế mạnh về đánh bắt và nuôi trồng thủy, hải sản",
    "Tiềm năng, thế mạnh về phát triển công nghiệp nặng",
    "Cả ý A và ý B đều đúng"
  ], "D");

  var D = window.QPAN_DATA || (window.QPAN_DATA = { topics: [], bank: [] });
  TOPICS.forEach(function (t) { t.module = "hp2"; D.topics.push(t); });
  BANK.forEach(function (x) { D.bank.push(x); });
})();
