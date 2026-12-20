/*
 * Ngân hàng câu hỏi Học phần I — Đề, đáp án thi kết thúc học phần (Thông tư 05/2020/TT-BGDĐT).
 * Học phần khác: tạo file js/questions-hp2.js (…hp3, hp4) theo cùng mẫu, đặt t.module = "hp2",
 * id chủ đề không trùng với học phần khác, rồi thêm <script> vào index.html sau file này.
 * Nhập lại từ đề gốc, giữ nguyên đáp án đúng của đề.
 *
 * Cách thêm câu hỏi: gọi Q(chủ_đề, "câu hỏi", ["A", "B", "C", "D"], "chữ cái đáp án đúng", "ghi chú (tuỳ chọn)")
 * - Đáp án có thể dài, nhiều dòng; số phương án từ 2 đến 6.
 * - Câu có phương án kiểu "Cả A và B", "Tất cả đều đúng" sẽ tự động KHÔNG bị xáo trộn thứ tự.
 */
(function () {
  "use strict";

  var TOPICS = [
    { id: "nm", short: "Nhập môn", name: "Đối tượng, nhiệm vụ, phương pháp nghiên cứu môn học", icon: "book", tone: "green" },
    { id: "qp", short: "QPTD – ANND", name: "Xây dựng nền quốc phòng toàn dân, an ninh nhân dân", icon: "shield", tone: "blue" },
    { id: "pt", short: "Phong trào BVANTQ", name: "Phong trào toàn dân bảo vệ an ninh Tổ quốc", icon: "users", tone: "gold" },
    { id: "an", short: "ANQG – TTATXH", name: "An ninh quốc gia, trật tự an toàn xã hội", icon: "landmark", tone: "red" },
    { id: "ml", short: "Mác-Lênin, HCM", name: "Quan điểm Mác – Lênin, tư tưởng Hồ Chí Minh về chiến tranh, quân đội, bảo vệ Tổ quốc", icon: "star", tone: "gold" },
    { id: "cd4", short: "Chuyên đề 4", name: "Chiến tranh nhân dân bảo vệ Tổ quốc", icon: "target", tone: "green" },
    { id: "cd5", short: "Chuyên đề 5", name: "Xây dựng lực lượng vũ trang nhân dân", icon: "shield-check", tone: "blue" },
    { id: "cd6", short: "Chuyên đề 6", name: "Kết hợp phát triển KT-XH với tăng cường QP-AN", icon: "scale", tone: "gold" },
    { id: "cd7", short: "Chuyên đề 7", name: "Nghệ thuật quân sự Việt Nam", icon: "crosshair", tone: "red" },
    { id: "cd8", short: "Chuyên đề 8", name: "Chủ quyền biển, đảo, biên giới quốc gia", icon: "anchor", tone: "blue" },
    { id: "cd9", short: "Chuyên đề 9", name: "Dân quân tự vệ, dự bị động viên, động viên công nghiệp", icon: "medal", tone: "green" }
  ];

  var BANK = [];
  var counters = {};
  function Q(topic, q, options, answer, note) {
    counters[topic] = (counters[topic] || 0) + 1;
    BANK.push({ id: topic + "-" + counters[topic], topic: topic, q: q, options: options, answer: answer, note: note || "" });
  }

  /* ================= CHUYÊN ĐỀ 4 ================= */
  var T = "cd4";
  Q(T, "Tiềm lực quốc phòng – an ninh được thể hiện ở tất cả các lĩnh vực nhưng tập trung ở:", [
    "Tiềm lực chính trị, tinh thần, khoa học và công nghệ.",
    "Tiềm lực kinh tế, quân sự, an ninh.",
    "Tiềm lực công nghiệp quốc phòng, khoa học quân sự.",
    "Cả A và B."
  ], "D");
  Q(T, "Xây dựng tiềm lực kinh tế của nền quốc phòng toàn dân cần đặc biệt quan tâm nội dung nào?", [
    "Đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước.",
    "Phát triển toàn diện tất cả các ngành, các lĩnh vực kinh tế.",
    "Không ngừng cải thiện đời sống vật chất, tinh thần cho các lực lượng vũ trang.",
    "Có kế hoạch chuyển sản xuất từ thời bình sang thời chiến."
  ], "A");
  Q(T, "Xây dựng tiềm lực khoa học công nghệ của nền quốc phòng toàn dân – an ninh nhân dân là:", [
    "Tạo nên khả năng về vũ khí trang bị kỹ thuật để phòng thủ đất nước.",
    "Tạo khả năng về khoa học, công nghệ của quốc gia có thể khai thác, phục vụ QP-AN.",
    "Tạo nên khả năng huy động đội ngũ cán bộ khoa học phục vụ QP-AN.",
    "Tạo khả năng ứng dụng kết quả nghiên cứu khoa học công nghệ vào QP-AN."
  ], "B");
  Q(T, "Tiềm lực chính trị, tinh thần trong nội dung xây dựng nền quốc phòng toàn dân – an ninh nhân dân là:", [
    "Là khả năng về chính trị, tinh thần của xã hội để thực hiện nhiệm vụ QP-AN.",
    "Là khả năng về chính trị, tinh thần chiến đấu chống quân xâm lược của nhân dân.",
    "Là khả năng về chính trị, tinh thần có thể huy động nhằm tạo thành sức mạnh để thực hiện nhiệm vụ quốc phòng – an ninh.",
    "Là khả năng về chính trị, tinh thần tiềm ẩn của nhân dân chưa được huy động để thực hiện nhiệm vụ quốc phòng – an ninh."
  ], "C");
  Q(T, "Một trong các nội dung xây dựng nền quốc phòng toàn dân, an ninh nhân dân là:", [
    "Xây dựng thế trận quốc phòng toàn dân và chiến tranh nhân dân.",
    "Xây dựng thế trận quốc phòng, an ninh nhân dân.",
    "Xây dựng thế trận bố trí lực lượng quốc phòng toàn dân.",
    "Xây dựng thế trận quốc phòng hiện đại của các quân binh chủng."
  ], "B");
  Q(T, "Một trong những nội dung xây dựng tiềm lực quân sự, an ninh là:", [
    "Kết hợp chặt chẽ xây dựng thế trận quốc phòng và chiến tranh nhân dân.",
    "Kết hợp chặt chẽ giữa chống thù trong và diệt giặc bên ngoài.",
    "Kết hợp chặt chẽ xây dựng thế trận an ninh nhân dân với chiến tranh nhân dân.",
    "Gắn công nghiệp hóa, hiện đại hóa đất nước với tăng cường vũ khí trang bị cho LLVT."
  ], "D");
  Q(T, "Một trong những nội dung xây dựng thế trận quốc phòng toàn dân – an ninh nhân dân là:", [
    "Tổ chức phòng thủ dân sự, kết hợp cải tạo địa hình với xây dựng hạ tầng và các công trình QP-AN.",
    "Tổ chức phòng thủ dân sự bảo đảm an toàn cho người.",
    "Tổ chức phòng thủ dân sự, chủ động tiến công tiêu diệt địch.",
    "Tổ chức phòng thủ dân sự đảm bảo an toàn cho người và của cải vật chất."
  ], "A");
  Q(T, "Lực lượng trong chiến tranh bảo vệ Tổ quốc gồm:", [
    "Lực lượng vũ trang gồm ba thứ quân.",
    "Lực lượng toàn dân lấy lực lượng vũ trang ba thứ quân làm nòng cốt.",
    "Lực lượng vũ trang ba thứ quân kết hợp các lực lượng vũ trang khác.",
    "Là sự phối hợp giữa các lực lượng."
  ], "B");
  Q(T, "Lực lượng toàn dân trong chiến tranh nhân dân được tổ chức thành:", [
    "Lực lượng quân đội nhân dân và công an nhân dân.",
    "Lực lượng quân đội nhân dân và dân quân tự vệ.",
    "Lực lượng quần chúng rộng rãi và lực lượng quân sự.",
    "Lực lượng chiến đấu và lực lượng sản xuất."
  ], "C");
  Q(T, "Một trong những mục đích của chiến tranh nhân dân Việt Nam là:", [
    "Bảo vệ vững chắc độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ.",
    "Bảo vệ lợi ích quốc gia dân tộc.",
    "Bảo vệ Đảng, Nhà nước, nhân dân và chế độ xã hội chủ nghĩa.",
    "Tất cả đều đúng."
  ], "D");
  Q(T, "Quan điểm nào mang tính chủ đạo xuyên suốt trong quá trình tiến hành chiến tranh nhân dân?", [
    "Kết hợp vừa kháng chiến vừa kiến quốc.",
    "Kết hợp chặt chẽ giữa đấu tranh quân sự với chính trị, ngoại giao.",
    "Toàn dân đánh giặc lấy lực lượng vũ trang làm nòng cốt.",
    "Chuẩn bị mọi mặt trong cả nước để đánh lâu dài."
  ], "C");
  Q(T, "Điểm mạnh cơ bản của địch khi tiến hành chiến tranh xâm lược nước ta là:", [
    "Vũ khí trang bị tương đối hiện đại.",
    "Tiềm lực kinh tế, quân sự, khoa học quân sự rất lớn.",
    "Có lực lượng đồng minh tham gia.",
    "Có thể cấu kết với bọn phản động trong nước."
  ], "B");
  Q(T, "Chiến tranh nhân dân bảo vệ Tổ quốc của nhân dân ta có mấy tính chất?", [
    "Có 6 tính chất.", "Có 5 tính chất.", "Có 4 tính chất.", "Có 3 tính chất."
  ], "D");
  Q(T, "Quan điểm thực hiện toàn dân đánh giặc trong chiến tranh nhân dân bảo vệ Tổ quốc có nghĩa là:", [
    "Là điều kiện để mỗi người dân được tham gia đánh giặc, giữ nước.",
    "Là điều kiện để phát huy cao nhất yếu tố con người trong chiến tranh.",
    "Là điều kiện phát huy cao nhất sức mạnh tổng hợp trong cuộc chiến tranh.",
    "Là điều kiện để thực hiện đánh giặc rộng khắp."
  ], "C");
  Q(T, "Có mấy quan điểm chính của Đảng ta về chiến tranh nhân dân?", [
    "Có 5 quan điểm.", "Có 4 quan điểm.", "Có 6 quan điểm.", "Có 7 quan điểm."
  ], "C");
  Q(T, "Trong bốn mặt trận sau, mặt trận nào có ý nghĩa quyết định trong chiến tranh?", [
    "Mặt trận kinh tế.", "Mặt trận quân sự.", "Mặt trận ngoại giao.", "Mặt trận chính trị."
  ], "B");
  Q(T, "Theo quan điểm của Đảng ta, yếu tố quyết định thắng lợi trên chiến trường là:", [
    "Vũ khí trang thiết bị hiện đại.",
    "Vũ khí hiện đại, nghệ thuật tác chiến cao.",
    "Con người và vũ khí, con người là quyết định nhất.",
    "Vũ khí hiện đại và người chỉ huy giỏi."
  ], "C");
  Q(T, "Đối tượng của chiến tranh nhân dân bảo vệ Tổ quốc Việt Nam XHCN là:", [
    "Chủ nghĩa đế quốc và chủ nghĩa ly khai.",
    "Chủ nghĩa đế quốc và các thế lực phản động.",
    "Các thế lực phản cách mạng trong và ngoài nước."
  ], "B", "Đề gốc có hai phương án trùng nhau nên đã gộp lại.");
  Q(T, "Trong chiến tranh nhân dân, điểm yếu cơ bản của kẻ thù là:", [
    "Không biết được địa hình, thời tiết của ta.",
    "Cuộc chiến tranh phi nghĩa bị loài người phản đối.",
    "Không phát huy được hiệu quả của vũ khí trang bị.",
    "Tất cả đều đúng."
  ], "B");

  /* ================= CHUYÊN ĐỀ 5 ================= */
  T = "cd5";
  Q(T, "Lực lượng vũ trang nhân dân có nhiệm vụ gì?", [
    "Chiến đấu giành và giữ độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Tổ quốc, bảo vệ an ninh quốc gia và trật tự an toàn xã hội.",
    "Bảo vệ nhân dân, bảo vệ chế độ xã hội chủ nghĩa và những thành quả cách mạng, cùng toàn dân xây dựng đất nước.",
    "Là lực lượng xung kích trong khởi nghĩa toàn dân giành chính quyền, là lực lượng nòng cốt của quốc phòng toàn dân và chiến tranh nhân dân.",
    "Cả A, B và C đều đúng."
  ], "D");
  Q(T, "Những đặc điểm có liên quan đến xây dựng lực lượng vũ trang nhân dân ta hiện nay?", [
    "Cả nước đang thực hiện hai nhiệm vụ chiến lược xây dựng và bảo vệ Tổ quốc xã hội chủ nghĩa, trong khi chủ nghĩa đế quốc và các thế lực thù địch chống phá ta quyết liệt.",
    "Xây dựng lực lượng vũ trang nhân dân trong điều kiện quốc tế đã thay đổi, có nhiều diễn biến phức tạp.",
    "Sự nghiệp đổi mới đã đạt được nhiều thành tựu to lớn, đất nước ta bước sang thời kì đẩy mạnh công nghiệp hoá – hiện đại hoá và hội nhập kinh tế thế giới toàn diện hơn và thực trạng của lực lượng vũ trang nhân dân ta.",
    "Cả A, B và C đều đúng."
  ], "D");
  Q(T, "Những quan điểm, nguyên tắc cơ bản xây dựng lực lượng vũ trang nhân dân trong thời kì mới?", [
    "Giữ vững và tăng cường sự lãnh đạo của Đảng Cộng sản Việt Nam đối với lực lượng vũ trang nhân dân.",
    "Xây dựng lực lượng vũ trang chuyên nghiệp.",
    "Lấy chất lượng là chính, lấy xây dựng chính trị làm cơ sở.",
    "Cả A và C đều đúng."
  ], "D");
  Q(T, "Phương hướng chung xây dựng lực lượng vũ trang nhân dân trong giai đoạn mới được Đại hội lần thứ XIII của Đảng và Nghị quyết Đại hội lần thứ XI Đảng bộ Quân đội xác định?", [
    "… phấn đấu từ năm 2025 xây dựng Quân đội và Công an hiện đại, thực hiện tốt vai trò nòng cốt trong xây dựng nền quốc phòng toàn dân; xây dựng lực lượng DBĐV hùng hậu với chất lượng ngày càng cao, DQTV vững mạnh, rộng khắp…",
    "… phấn đấu từ năm 2030 xây dựng Quân đội và Công an hiện đại, thực hiện tốt vai trò nòng cốt trong xây dựng nền quốc phòng toàn dân; xây dựng lực lượng DBĐV hùng hậu với chất lượng ngày càng cao, DQTV vững mạnh, rộng khắp…",
    "… phấn đấu từ năm 2045 xây dựng Quân đội và Công an hiện đại, thực hiện tốt vai trò nòng cốt trong xây dựng nền quốc phòng toàn dân; xây dựng lực lượng DBĐV hùng hậu với chất lượng ngày càng cao, DQTV vững mạnh, rộng khắp…",
    "Cả A, B và C đều sai."
  ], "B", "Điểm khác nhau duy nhất giữa các phương án là mốc năm: 2025, 2030 hay 2045.");
  Q(T, "Phương hướng cụ thể xây dựng lực lượng vũ trang nhân dân trong giai đoạn mới xác định mục tiêu nào sau đây đúng?", [
    "Đến năm 2025, Quân đội và Công an cơ bản hoàn thành việc điều chỉnh tổ chức biên chế theo hướng tinh, gọn, mạnh.",
    "Đến năm 2030 xây dựng Quân đội nhân dân, Công an nhân dân cách mạng, chính quy, tinh nhuệ, hiện đại.",
    "Đến năm 2045 xây dựng Quân đội nhân dân, Công an nhân dân cách mạng, chính quy, hiện đại.",
    "Cả A và B đều đúng."
  ], "D");
  Q(T, "Mục tiêu xây dựng Quân đội đến năm 2030 được Đại hội lần thứ XIII của Đảng xác định?", [
    "Xây dựng Quân đội nhân dân cách mạng, chính quy, hiện đại; vững mạnh về chính trị, tư tưởng, đạo đức, tổ chức và cán bộ.",
    "Xây dựng Quân đội nhân dân cách mạng, chính quy, tinh nhuệ, hiện đại; vững mạnh về chính trị, tổ chức.",
    "Xây dựng Quân đội nhân dân cách mạng, chính quy, hiện đại; vững mạnh về chính trị, tư tưởng, đạo đức.",
    "Xây dựng Quân đội nhân dân cách mạng, chính quy, tinh nhuệ, từng bước hiện đại."
  ], "A");
  Q(T, "Trong phương hướng cụ thể xây dựng Quân đội “cách mạng, chính quy, tinh nhuệ, từng bước hiện đại”, đâu là nội dung cơ bản hàng đầu?", [
    "Xây dựng Quân đội hiện đại.", "Xây dựng Quân đội chính quy.", "Xây dựng Quân đội tinh nhuệ.", "Xây dựng Quân đội cách mạng."
  ], "D");
  Q(T, "Đảng Cộng sản Việt Nam lãnh đạo lực lượng vũ trang nhân dân theo nguyên tắc nào?", [
    "Tuyệt đối, toàn diện, lãnh đạo về chính trị là quyết định.",
    "Trực tiếp, tuyệt đối và toàn diện.",
    "Tuyệt đối, toàn diện trên mọi lĩnh vực.",
    "Tuyệt đối, trực tiếp về mọi mặt."
  ], "D");
  Q(T, "Nội dung cơ bản hàng đầu trong phương hướng xây dựng Quân đội?", [
    "Xây dựng quân đội hiện đại.", "Xây dựng quân đội tinh nhuệ.", "Xây dựng quân đội chính quy.", "Xây dựng quân đội cách mạng."
  ], "D");
  Q(T, "Theo tư tưởng Hồ Chí Minh, Quân đội nhân dân Việt Nam có những chức năng gì?", [
    "Chiến đấu, sẵn sàng chiến đấu.",
    "Chiến đấu, công tác, lao động sản xuất.",
    "Chiến đấu, lao động, sản xuất, tuyên truyền.",
    "Chiến đấu và tham gia giữ gìn hòa bình khu vực."
  ], "B");
  Q(T, "Lực lượng vũ trang nhân dân Việt Nam là gì?", [
    "Là các tổ chức vũ trang và bán vũ trang của nhân dân Việt Nam.",
    "Là Quân đội nhân dân Việt Nam.",
    "Là Công an nhân dân Việt Nam.",
    "Là Quân đội và Công an."
  ], "A");
  Q(T, "Có bao nhiêu đặc điểm liên quan đến xây dựng lực lượng vũ trang nhân dân?", [
    "Có 3 đặc điểm.", "Có 4 đặc điểm.", "Có 5 đặc điểm.", "Có 7 đặc điểm."
  ], "B");
  Q(T, "Lực lượng vũ trang nhân dân Việt Nam trong bảo vệ Tổ quốc có vị trí gì?", [
    "Là lực lượng xung kích trong các nhiệm vụ.",
    "Là lực lượng nòng cốt của quốc phòng toàn dân và chiến tranh nhân dân.",
    "Là lực lượng chủ yếu của sự nghiệp bảo vệ Tổ quốc.",
    "Là lực lượng quyết định của sự nghiệp bảo vệ Tổ quốc."
  ], "B");
  Q(T, "Một trong những quan điểm của Đảng về xây dựng lực lượng vũ trang nhân dân là:", [
    "Phát huy truyền thống dân tộc để xây dựng lực lượng vũ trang nhân dân.",
    "Độc lập tự chủ để phát triển lực lượng vũ trang nhân dân.",
    "Tự lực, tự cường xây dựng lực lượng vũ trang nhân dân.",
    "Phát huy nội lực kết hợp sức mạnh thời đại."
  ], "C");
  Q(T, "Cơ quan quản lý lực lượng vũ trang nhân dân là:", [
    "Quân đội, công an nhân dân.",
    "Nhà nước Cộng hòa xã hội chủ nghĩa Việt Nam.",
    "Đảng Cộng sản Việt Nam.",
    "Chính quyền địa phương các cấp."
  ], "B");
  Q(T, "Một trong những quan điểm của Đảng về xây dựng lực lượng vũ trang nhân dân (về chất lượng và chính trị) là:", [
    "Xây dựng lực lượng vũ trang nhân dân lấy chất lượng là trọng tâm, lấy chính trị làm chủ yếu.",
    "Xây dựng lực lượng vũ trang nhân dân lấy chất lượng là chính, lấy xây dựng chính trị làm cơ sở.",
    "Xây dựng lực lượng vũ trang nhân dân toàn diện cả về số lượng và chất lượng.",
    "Xây dựng lực lượng vũ trang nhân dân toàn diện, tập trung xây dựng Quân đội."
  ], "B");
  Q(T, "Phương hướng xây dựng Quân đội nhân dân hiện nay?", [
    "Xây dựng Quân đội nhân dân cách mạng, chính quy, hiện đại có tinh thần quốc tế vô sản.",
    "Xây dựng Quân đội nhân dân cách mạng, chính quy, từng bước hiện đại.",
    "Xây dựng Quân đội nhân dân cách mạng, chính quy, tinh nhuệ, từng bước hiện đại.",
    "Xây dựng Quân đội nhân dân chính quy, tinh nhuệ, từng bước hiện đại."
  ], "C");
  Q(T, "Yếu tố nào sau đây quyết định đến sức mạnh của lực lượng vũ trang?", [
    "Chính trị tinh thần.", "Vũ khí trang bị.", "Chỉ huy tác chiến.", "Kinh tế."
  ], "A");
  Q(T, "Xây dựng Quân đội, Công an tinh nhuệ trên các lĩnh vực nào?", [
    "Chính trị, tư tưởng, công tác huấn luyện.",
    "Chính trị, quân sự, hậu cần.",
    "Chính trị, quân sự, hậu cần kỹ thuật.",
    "Chính trị, tổ chức, kỹ chiến thuật."
  ], "D");
  Q(T, "Vấn đề quan trọng nhất trong xây dựng lực lượng vũ trang nhân dân là:", [
    "Phát triển số lượng, chất lượng Đảng viên trong lực lượng vũ trang.",
    "Xây dựng đội ngũ cán bộ làm công tác chính trị trong lực lượng vũ trang.",
    "Giáo dục chủ nghĩa Mác – Lênin, tư tưởng Hồ Chí Minh.",
    "Giữ vững nguyên tắc Đảng lãnh đạo lực lượng vũ trang."
  ], "D");

  /* ================= CHUYÊN ĐỀ 6 ================= */
  T = "cd6";
  var SOLUTION_OPTS = function () { return ["Cơ sở lí luận.", "Nội dung.", "Giải pháp.", "Cơ sở thực tiễn."]; };
  var KTXH = "kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường củng cố quốc phòng và an ninh";
  Q(T, "Điền vào (…) để hoàn chỉnh nội dung: Trong mối quan hệ giữa kinh tế và quốc phòng thì yếu tố (…) suy đến cùng quyết định đến quốc phòng và an ninh.", [
    "Kinh tế.", "Văn hóa.", "Khoa học.", "Ngoại giao."
  ], "A");
  Q(T, "Kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường củng cố quốc phòng và an ninh được xác định là quy luật của:", [
    "Chế độ xã hội chủ nghĩa.",
    "Mọi quốc gia có chủ quyền.",
    "Mọi quốc gia dân tộc có độc lập chủ quyền.",
    "Chế độ tư bản chủ nghĩa."
  ], "C");
  Q(T, "Kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường củng cố quốc phòng và an ninh trên từng vùng lãnh thổ, trên các địa bàn chiến lược, biên giới, biển, đảo, khu kinh tế, khu công nghiệp trọng điểm được xác định trong:", [
    "Văn kiện Đại hội đại biểu Đảng toàn quốc lần thứ X.",
    "Văn kiện Đại hội đại biểu Đảng toàn quốc lần thứ XI.",
    "Văn kiện Đại hội đại biểu Đảng toàn quốc lần thứ XII.",
    "Văn kiện Đại hội đại biểu Đảng toàn quốc lần thứ XIII."
  ], "D");
  Q(T, "Điền vào (…) để hoàn chỉnh nội dung: Để thực hiện thắng lợi hai nhiệm vụ chiến lược của cách mạng Việt Nam, chúng ta phải kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường củng cố quốc phòng và an ninh trong một (…)", [
    "Chủ trương thống nhất.", "Quy hoạch thống nhất.", "Kế hoạch thống nhất.", "Chỉnh thể thống nhất."
  ], "D");
  Q(T, "Trong kháng chiến chống thực dân Pháp, để thực hiện tốt sự kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường củng cố quốc phòng và an ninh, Đảng ta đã đề ra một trong những chủ trương là:", [
    "Vừa kháng chiến, vừa kiến quốc.",
    "Vừa đánh, vừa đàm.",
    "Thóc không thiếu một cân, quân không thiếu một người.",
    "Tất cả cho tiền tuyến."
  ], "A");
  Q(T, "Xây dựng chiến lược tổng thể " + KTXH + " trong thời kì mới được xác định là một trong những:", SOLUTION_OPTS(), "C");
  Q(T, "Kinh tế và quốc phòng có mối quan hệ chặt chẽ và tác động qua lại lẫn nhau, trong đó lĩnh vực nào sau đây giữ vai trò quyết định?", [
    "Kinh tế.", "Chính trị.", "Văn hóa.", "Quốc phòng."
  ], "A");
  Q(T, "Một trong những giải pháp chủ yếu thực hiện kết hợp phát triển kinh tế, văn hóa, xã hội với quốc phòng và an ninh là:", [
    "Kết hợp trong chiến lược bảo vệ Tổ quốc.",
    "Kết hợp trong các ngành, lĩnh vực chủ yếu.",
    "Kết hợp trong giao thông vận tải, bưu điện, y tế, khoa học, giáo dục và xây dựng cơ bản.",
    "Xây dựng chiến lược tổng thể kết hợp phát triển kinh tế, văn hóa, xã hội với quốc phòng và an ninh trong thời kỳ mới."
  ], "D");
  Q(T, "Trong xây dựng các công trình quốc phòng, quân sự, phòng thủ dân sự, thiết bị chiến trường phải bảo đảm tính:", [
    "Cạnh tranh.", "Thị trường.", "Lưỡng dụng.", "Thẩm mỹ."
  ], "C");
  Q(T, "Tăng cường sự lãnh đạo của Đảng và hiệu lực quản lý nhà nước của chính quyền các cấp trong thực hiện " + KTXH + " được xác định là một trong những:", SOLUTION_OPTS(), "C");
  Q(T, "Nơi có mật độ dân cư và tính chất đô thị hóa cao, gắn liền với các khu công nghiệp lớn, đặc khu kinh tế, các liên doanh có vốn đầu tư nước ngoài… được xác định là một trong những:", [
    "Đặc điểm về khoa học công nghệ của vùng kinh tế biển đảo.",
    "Đặc điểm về an ninh của vùng kinh tế biên giới.",
    "Đặc điểm về quốc phòng của vùng kinh tế vùng núi.",
    "Đặc điểm về kinh tế của vùng kinh tế trọng điểm."
  ], "D");
  Q(T, "Là địa bàn sinh sống chủ yếu của đồng bào dân tộc ít người, mật độ dân số thấp, kinh tế chậm phát triển, trình độ dân trí thấp, đời sống dân cư còn nhiều khó khăn. Được xác định là một trong những:", [
    "Đặc điểm của đồng bằng sông Cửu Long.",
    "Đặc điểm của các vùng miền.",
    "Đặc điểm của các dân tộc thiểu số.",
    "Đặc điểm của vùng núi, biên giới."
  ], "D");
  Q(T, "Bồi dưỡng, nâng cao kiến thức, kinh nghiệm " + KTXH + " cho các đối tượng được xác định là một trong những:", SOLUTION_OPTS(), "C");
  Q(T, "Điền vào (…) để hoàn chỉnh nội dung: Gắn phát triển nông nghiệp với việc giải quyết tốt các vấn đề xã hội, xây dựng nông thôn mới bảo đảm an ninh lương thực và an ninh nông thôn, góp phần tạo thế trận phòng thủ, (…)", [
    "“thế trận biển, đảo” vững chắc.",
    "“thế trận lòng dân” vững chắc.",
    "“thế trận an ninh nhân dân” vững chắc.",
    "“thế trận quốc phòng” vững chắc."
  ], "B");
  Q(T, "Khi xây dựng bất cứ công trình nào, ở đâu, quy mô nào cũng phải tính đến yếu tố tự bảo vệ và có thể chuyển hóa phục vụ được cho cả quốc phòng, an ninh, cho phòng thủ tác chiến và phòng thủ dân sự. Được xác định là một trong những nội dung:", [
    "Kết hợp kinh tế với quốc phòng trong giao thông vận tải.",
    "Kết hợp kinh tế với quốc phòng trong xây dựng cơ bản.",
    "Kết hợp kinh tế với quốc phòng trong công nghiệp.",
    "Kết hợp kinh tế với quốc phòng trong bưu chính viễn thông."
  ], "B");
  Q(T, "Trong quy hoạch, kế hoạch xây dựng các thành phố, các khu công nghiệp cần lựa chọn quy mô trung bình, bố trí phân tán, trải dài trên diện rộng, không nên xây dựng thành những siêu đô thị lớn. Để làm gì?", [
    "Để thuận lợi cho quản lý, giữ gìn an ninh chính trị trong thời bình và hạn chế hậu quả tiến công hỏa lực của địch khi có chiến tranh.",
    "Để thuận lợi cho quản lý, giữ gìn an ninh, thu hút các nhà đầu tư nước ngoài.",
    "Để thuận lợi cho quản lý, giữ gìn an ninh, khai thác tiềm năng của từng địa phương.",
    "Để thuận lợi cho quản lý, giữ gìn an ninh, điều chỉnh mật độ dân cư."
  ], "A");
  Q(T, "“Kết hợp chặt chẽ phát triển kinh tế, văn hóa, xã hội với củng cố tăng cường quốc phòng, an ninh trên từng vùng lãnh thổ, trên các địa bàn chiến lược, biên giới, biển, đảo, khu kinh tế, khu công nghiệp trọng điểm”. Đảng ta xác định trong:", [
    "Văn kiện Đại hội đại biểu Đảng toàn quốc lần thứ X.",
    "Văn kiện Đại hội đại biểu Đảng toàn quốc lần thứ XI.",
    "Văn kiện Đại hội đại biểu Đảng toàn quốc lần thứ XII.",
    "Văn kiện Đại hội đại biểu Đảng toàn quốc lần thứ XIII."
  ], "D");
  Q(T, "Thực chất kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường quốc phòng và an ninh nhằm:", [
    "Đẩy mạnh, thu hút nguồn vốn đầu tư từ nước ngoài.",
    "Tạo điều kiện thuận lợi cho doanh nghiệp nước ngoài đầu tư kinh tế.",
    "Xây dựng vùng kinh tế biên giới, biển, đảo của đất nước.",
    "Thực hiện thắng lợi hai nhiệm vụ chiến lược xây dựng và bảo vệ Tổ quốc."
  ], "D");
  Q(T, "Đâu là một trong những NỘI DUNG của kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường quốc phòng và an ninh?", [
    "Kết hợp trong xác định chiến lược phát triển kinh tế, văn hóa, xã hội.",
    "Xây dựng chiến lược tổng thể kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường quốc phòng và an ninh trong thời kỳ mới.",
    "Tăng cường sự lãnh đạo của Đảng và hiệu lực quản lý Nhà nước của chính quyền các cấp trong thực hiện kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường quốc phòng và an ninh.",
    "Bồi dưỡng nâng cao kiến thức, kinh nghiệm kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường quốc phòng và an ninh cho các đối tượng."
  ], "A", "Các phương án B, C, D là GIẢI PHÁP, không phải nội dung.");
  Q(T, "Đâu là một trong những NỘI DUNG của kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường quốc phòng và an ninh (theo vùng lãnh thổ)?", [
    "Kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường quốc phòng và an ninh trong phát triển các vùng lãnh thổ.",
    "Bồi dưỡng nâng cao kiến thức, kinh nghiệm kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường quốc phòng và an ninh cho các đối tượng.",
    "Tăng cường sự lãnh đạo của Đảng và hiệu lực quản lý Nhà nước của chính quyền các cấp trong thực hiện kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường quốc phòng và an ninh.",
    "Xây dựng chiến lược tổng thể kết hợp phát triển kinh tế, văn hóa, xã hội với tăng cường quốc phòng và an ninh trong thời kỳ mới."
  ], "A", "Các phương án B, C, D là GIẢI PHÁP, không phải nội dung.");

  /* ================= CHUYÊN ĐỀ 7 ================= */
  T = "cd7";
  Q(T, "Quy luật tồn tại và phát triển của dân tộc Việt Nam là gì?", [
    "Chống kẻ thù.", "Chống thiên tai.", "Dựng nước đi đôi với giữ nước.", "Phát triển kinh tế."
  ], "C");
  Q(T, "Chiến thắng nào của dân tộc ta đã chấm dứt hơn một nghìn năm Bắc thuộc, mở ra kỷ nguyên độc lập, tự chủ?", [
    "Chiến thắng trên sông Như Nguyệt của Lý Thường Kiệt năm 1077.",
    "Chiến thắng trên sông Bạch Đằng của Trần Hưng Đạo năm 1288.",
    "Chiến thắng trên sông Bạch Đằng của Ngô Quyền năm 938.",
    "Chiến thắng trên sông Bạch Đằng của Lê Hoàn năm 981."
  ], "C");
  Q(T, "Nguyên nhân chủ yếu nào mà nước ta luôn bị các thế lực ngoại xâm nhòm ngó?", [
    "Do giàu có.", "Do đất rộng người đông.", "Do có nền văn hóa đa dạng.", "Do có vị trí chiến lược."
  ], "D");
  Q(T, "Kẻ thù muốn xâm lược Việt Nam ta nhằm mục đích gì?", [
    "Làm đầu cầu để bành trướng khắp vùng Đông Nam Á.", "Làm khu tự trị.", "Làm khu đặc quyền kinh tế.", "Tất cả đều đúng."
  ], "A");
  Q(T, "Tư tưởng chỉ đạo tác chiến “Tiên phát chế nhân” ở nước ta do ai khởi xướng?", [
    "Trần Hưng Đạo.", "Nguyễn Trãi.", "Lý Thường Kiệt.", "Lê Hoàn."
  ], "C");
  Q(T, "Quân, dân thời kỳ nào ở nước ta đã tổ chức cho toàn dân thực hiện kế “Thanh dã” (vườn không, nhà trống)?", [
    "Nhà Lý.", "Nhà Trần.", "Nhà Hồ.", "Nhà Hậu Lê."
  ], "B");
  Q(T, "Lực lượng đánh giặc trong nghệ thuật chiến tranh nhân dân của ông cha ta là lực lượng nào?", [
    "Lực lượng vũ trang.", "Toàn thể thanh niên.", "Toàn dân.", "Những người đủ tuổi quy định."
  ], "C");
  Q(T, "Trong những chiến thắng trên sông Bạch Đằng, ông cha ta đã tận dụng hiện tượng tự nhiên gì để chống giặc?", [
    "Gió.", "Lốc xoáy.", "Thủy triều.", "Mưa."
  ], "C");
  Q(T, "Tư tưởng chỉ đạo xuyên suốt trong nghệ thuật đánh giặc của dân tộc Việt Nam là gì?", [
    "Chủ động phòng thủ.", "Tích cực, chủ động tiến công.", "Nghi binh lừa địch.", "Đánh nhanh thắng nhanh."
  ], "B");
  Q(T, "Kế sách cơ bản trong nghệ thuật đánh giặc của dân tộc Việt Nam là gì?", [
    "“Ngụ binh ư nông”.", "“Tiên phát chế nhân”.", "“Dĩ bất biến, ứng vạn biến”.", "“Khoan thư sức dân”."
  ], "C");
  Q(T, "Trong chống giặc ngoại xâm, ông cha ta đã biết kết hợp chặt chẽ các mặt trận quân sự, chính trị, ngoại giao và binh vận nhằm mục đích gì?", [
    "Tạo niềm tin đánh giặc.", "Tạo động lực cho hậu phương.", "Tạo ra sức mạnh tổng hợp.", "Tạo ra thời gian và không gian chống giặc."
  ], "C");
  Q(T, "Nghệ thuật quân sự Việt Nam từ khi có Đảng lãnh đạo đã có bước phát triển về chất so với nghệ thuật quân sự truyền thống. Cơ sở nào quyết định điều đó?", [
    "Chủ nghĩa Mác – Lênin, tư tưởng Hồ Chí Minh.",
    "Đấu tranh quân sự, chính trị, ngoại giao và binh vận.",
    "Truyền thống đánh giặc, lấy ít địch nhiều, lấy yếu chống mạnh.",
    "Nghệ thuật vừa đánh vừa nghi binh và đánh vu hồi."
  ], "A");
  Q(T, "Cơ sở hình thành nghệ thuật quân sự Việt Nam từ khi có Đảng lãnh đạo?", [
    "Tư tưởng quân sự Hồ Chí Minh.",
    "Truyền thống đánh giặc của tổ tiên.",
    "Chủ nghĩa Mác – Lênin về chiến tranh, quân đội và bảo vệ Tổ quốc.",
    "Tất cả đều đúng."
  ], "D");
  Q(T, "Các bộ phận hợp thành nghệ thuật quân sự Việt Nam từ khi có Đảng lãnh đạo?", [
    "Chiến thuật; phương thức tiến hành chiến tranh và chiến lược quân sự.",
    "Chiến lược quân sự, nghệ thuật chiến dịch và chiến thuật.",
    "Phương châm tiến hành chiến tranh; chiến thuật và nghệ thuật chiến dịch.",
    "Nghệ thuật chiến dịch; phương thức tiến hành chiến tranh và chiến lược quân sự."
  ], "B");
  Q(T, "Bộ phận nào đóng vai trò chủ đạo và quyết định trong nghệ thuật quân sự Việt Nam từ khi có Đảng lãnh đạo?", [
    "Chiến thuật.", "Phương châm và phương thức tiến hành chiến tranh.", "Chiến lược quân sự.", "Nghệ thuật chiến dịch."
  ], "C");
  Q(T, "Lý Thường Kiệt sử dụng biện pháp “Tiên phát chế nhân” nghĩa là gì?", [
    "Chuẩn bị chu đáo, chặn đánh địch từ khi mới xâm lược.",
    "Chuẩn bị thế trận phòng thủ, chống địch làm địch bị động.",
    "Chuẩn bị đầy đủ vũ khí trang bị để giành thế chủ động đánh địch.",
    "Chủ động tiến công trước để đẩy kẻ thù vào thế bị động."
  ], "D");
  Q(T, "Một trong những nội dung nghệ thuật đánh giặc của ông cha ta là gì?", [
    "Lấy nhỏ địch lớn, lấy ít địch nhiều, lấy yếu địch mạnh.",
    "Lấy nhỏ đánh lớn, lấy ít đánh nhiều, lấy yếu đánh mạnh.",
    "Lấy nhỏ đánh lớn, lấy ít địch nhiều, lấy yếu chống mạnh.",
    "Lấy nhỏ thắng lớn, lấy ít thắng nhiều, lấy yếu thắng mạnh."
  ], "C");
  Q(T, "Trong nghệ thuật kết hợp đấu tranh giữa các mặt trận thì chính trị được xác định là gì?", [
    "Là mặt trận quan trọng nhất, chủ yếu nhất.",
    "Là mặt trận quyết định thắng lợi trực tiếp.",
    "Là cơ sở để tạo ra sức mạnh quân sự."
  ], "C", "Đề gốc có hai phương án trùng nhau nên đã gộp lại.");
  Q(T, "Sau Cách mạng tháng Tám năm 1945, đối tượng tác chiến của quân và dân ta là?", [
    "Quân đội Anh, quân đội Tưởng.", "Quân đội Nhật, quân đội Pháp.", "Quân đội Nhật, quân đội Tưởng.", "Quân đội Pháp xâm lược."
  ], "D");
  Q(T, "Khi Mỹ xâm lược Việt Nam, Đảng ta nhận định thế nào?", [
    "Mỹ rất giàu và rất mạnh.", "Mỹ giàu nhưng không mạnh.", "Mỹ không giàu nhưng rất mạnh.", "Mỹ tuy giàu nhưng rất yếu."
  ], "B");
  Q(T, "Một số loại hình chiến dịch cơ bản trong nghệ thuật quân sự Việt Nam?", [
    "Chiến dịch tiến công, phản công, vận động, phục kích, tập kích.",
    "Chiến dịch tiến công, phản công, phòng ngự, phòng không, tiến công tổng hợp.",
    "Chiến dịch tiến công, phòng ngự, phục kích, tập kích.",
    "Chiến dịch tiến công, phục kích, phòng không, tiến công tổng hợp."
  ], "D", "Đáp án theo đề gốc. Lưu ý: giáo trình thường liệt kê “tiến công, phản công, phòng ngự, phòng không, tiến công tổng hợp”.");
  Q(T, "Trong chiến dịch Điện Biên Phủ, chúng ta đã thay đổi phương châm tác chiến. Đó là?", [
    "Từ đánh lâu dài sang đánh nhanh, thắng nhanh.",
    "Từ đánh nhanh, thắng nhanh sang đánh lâu dài.",
    "Từ đánh lâu dài sang đánh chắc, tiến chắc.",
    "Từ đánh nhanh, thắng nhanh sang đánh chắc, tiến chắc."
  ], "D");

  /* ================= CHUYÊN ĐỀ 8 ================= */
  T = "cd8";
  Q(T, "Có mấy yếu tố để cấu thành quốc gia?", ["2", "3", "4", "5"], "B");
  Q(T, "Lãnh thổ quốc gia Việt Nam có bao nhiêu vùng?", ["2", "3", "4", "5"], "C");
  Q(T, "Biên giới quốc gia của nước Cộng hòa xã hội chủ nghĩa Việt Nam “là đường và mặt thẳng đứng theo đường đó để xác định giới hạn lãnh thổ đất liền, các đảo, các quần đảo trong đó có quần đảo Hoàng Sa và quần đảo Trường Sa, vùng biển, lòng đất, vùng trời của nước Cộng hòa xã hội chủ nghĩa Việt Nam” được thể hiện tại văn bản nào?", [
    "Luật Biên giới quốc gia năm 2003.", "Luật Biển Việt Nam năm 2012.", "Luật Biên phòng Việt Nam năm 2020.", "Luật Đất đai năm 2024."
  ], "A");
  Q(T, "Biên giới quốc gia Việt Nam được xác định trên cơ sở pháp lý nào?", [
    "Biên giới quốc gia được xác định bằng văn bản ký kết giữa Việt Nam và các nước có chung đường biên giới và tuân thủ các điều ước quốc tế về biên giới trên đất liền và trên biển.",
    "Biên giới quốc gia được xác định bằng điều ước quốc tế mà Việt Nam ký kết hoặc gia nhập.",
    "Biên giới quốc gia được xác định bằng điều ước quốc tế mà Việt Nam ký kết hoặc gia nhập hoặc do pháp luật Việt Nam quy định.",
    "Biên giới quốc gia Việt Nam được pháp luật Việt Nam quy định."
  ], "C");
  Q(T, "Biên giới quốc gia Việt Nam gồm mấy bộ phận?", ["3", "4", "5", "6"], "B");
  Q(T, "Khu vực biên giới Việt Nam gồm mấy khu vực?", ["5", "4", "3", "2"], "C");
  Q(T, "Khu vực biên giới trên không của Việt Nam có chiều rộng bao nhiêu kilômét?", [
    "08 kilômét.", "10 kilômét.", "12 kilômét.", "14 kilômét."
  ], "B");
  Q(T, "Khi phát hiện mốc quốc giới bị hư hại, bị mất, bị sai lệch vị trí làm chệch hướng đi của đường biên giới quốc gia, người phát hiện phải báo ngay cho cơ quan nào?", [
    "Báo ngay cho cơ quan Công an huyện biết.",
    "Báo ngay cho Bộ Chỉ huy Bộ đội Biên phòng biết.",
    "Báo ngay cho chính quyền địa phương biết.",
    "Báo ngay cho Bộ đội Biên phòng, chính quyền địa phương, cơ quan nơi gần nhất biết."
  ], "D");
  Q(T, "Từ viết tắt DOC là gì?", [
    "DOC là tên viết tắt tiếng Anh của Tuyên bố về cách ứng xử của các bên trên Biển Đông năm 2002.",
    "DOC là tên viết tắt tiếng Anh của quyền tài phán trên Biển Đông.",
    "DOC là tên viết tắt tiếng Anh của Bộ Quy tắc ứng xử ở Biển Đông.",
    "Tất cả đều sai."
  ], "A");
  Q(T, "Tàu ngầm nước ngoài khi thực hiện quyền đi qua không gây hại trong lãnh hải Việt Nam phải tuân theo quy định nào?", [
    "Được phép đi ngầm nhưng phải báo cáo với chính quyền Việt Nam đường đi (hành trình), thời điểm qua lãnh hải Việt Nam.",
    "Được phép đi ngầm nhưng phải tuân theo quy định của pháp luật Việt Nam và điều ước quốc tế mà Việt Nam ký kết hoặc gia nhập.",
    "Phải tuân theo quy định của pháp luật Việt Nam và điều ước quốc tế mà Việt Nam ký kết hoặc gia nhập; phải đi nổi và treo cờ quốc tịch.",
    "Phải đi nổi và báo cáo với chính quyền Việt Nam đường đi (hành trình), thời điểm qua lãnh hải Việt Nam."
  ], "C");
  Q(T, "Huyện đảo Trường Sa thuộc quyền quản lý hành chính của tỉnh (thành phố) nào?", [
    "Tỉnh Bình Định.", "Tỉnh Khánh Hòa.", "Tỉnh Phú Yên.", "Thành phố Đà Nẵng."
  ], "B", "Từ 01/7/2025, huyện đảo Trường Sa được tổ chức thành đặc khu Trường Sa, vẫn thuộc tỉnh Khánh Hòa.");
  Q(T, "Vùng đặc quyền kinh tế của nước CHXHCN Việt Nam có chiều rộng bao nhiêu hải lý?", [
    "12 hải lý.", "100 hải lý.", "200 hải lý.", "350 hải lý."
  ], "C");
  Q(T, "Lãnh hải của nước CHXHCN Việt Nam rộng bao nhiêu hải lý?", [
    "8 hải lý.", "10 hải lý.", "12 hải lý.", "14 hải lý."
  ], "C");
  Q(T, "Bờ biển nước ta nằm ở phía nào của Biển Đông?", [
    "Phía Nam của Biển Đông.", "Phía Tây của Biển Đông.", "Phía Đông của Biển Đông.", "Phía Bắc của Biển Đông."
  ], "B");
  Q(T, "Lãnh hải là gì?", [
    "Là vùng biển có chiều rộng 12 hải lý tính từ đường cơ sở ra phía biển.",
    "Là vùng biển có chiều rộng 12 hải lý tính từ bờ ra phía biển.",
    "Là vùng biển có chiều rộng 13 hải lý tính từ đường cơ sở ra phía biển.",
    "Là vùng biển có chiều rộng 14 hải lý tính từ đường cơ sở ra phía biển."
  ], "A");
  Q(T, "Vùng nước lãnh hải của lãnh thổ quốc gia là gì?", [
    "Là vùng biển nằm bên ngoài và tiếp liền với vùng tiếp giáp lãnh hải.",
    "Là vùng biển có chiều rộng 12 hải lý tính từ đường cơ sở.",
    "Là vùng biển có chiều rộng 12 hải lý tính từ đường cơ sở vào trong.",
    "Là vùng biển nằm bên ngoài vùng nội thủy có chiều rộng 24 hải lý."
  ], "B");
  Q(T, "Tàu thuyền của các quốc gia khác có được đi lại trong vùng lãnh hải của Việt Nam không?", [
    "Không được phép đi lại.",
    "Được phép đi lại tự do.",
    "Được phép đi lại khi Chính phủ Việt Nam cho phép.",
    "Được phép đi lại không gây hại."
  ], "D");
  Q(T, "Thế nào là chủ quyền quốc gia?", [
    "Là quyền tối cao của một quốc gia trong phạm vi lãnh thổ của mình.",
    "Là quyền làm chủ một cách độc lập, toàn vẹn và đầy đủ về mọi mặt lập pháp, hành pháp và tư pháp.",
    "Là quyền thiêng liêng mọi vấn đề chính trị, kinh tế, văn hóa – xã hội do quốc gia quyết định.",
    "Là quyền tự quyết định mọi vấn đề đối nội, đối ngoại của quốc gia."
  ], "B");
  Q(T, "Đặc trưng cơ bản, quan trọng nhất của một quốc gia là gì?", [
    "Chủ quyền lãnh thổ quốc gia.", "Chủ quyền quốc gia.", "Hòa bình, độc lập, tự chủ.", "Quyền lực cộng đồng."
  ], "B");
  Q(T, "Biên giới quốc gia được cấu thành bởi bộ phận nào sau đây?", [
    "Biên giới quốc gia trên đất liền, biên giới quốc gia trên biển và trên không.",
    "Biên giới quốc gia trong lòng đất và biên giới quốc gia trên biển.",
    "Biên giới quốc gia trên không, biên giới quốc gia trên biển và trong lòng đất.",
    "Biên giới quốc gia trên đất liền, trên biển, trên không và trong lòng đất."
  ], "D");

  /* ================= CHUYÊN ĐỀ 9 ================= */
  T = "cd9";
  Q(T, "Chọn ý đúng nhất: “Dân quân tự vệ” là gì?", [
    "Là lực lượng phòng thủ dân sự.",
    "Là một bộ phận của Quân đội nhân dân Việt Nam.",
    "Là lực lượng vũ trang quần chúng không thoát ly sản xuất, công tác.",
    "Là một bộ phận của lực lượng vũ trang không thoát ly sản xuất, công tác."
  ], "C");
  Q(T, "Chọn ý đúng nhất: “Đặc điểm của dân quân tự vệ”?", [
    "Là lực lượng phòng thủ dân sự.",
    "Là lực lượng vũ trang quần chúng ở địa phương.",
    "Là lực lượng vũ trang chuyên nghiệp.",
    "Là một bộ phận của quân đội."
  ], "B");
  Q(T, "Độ tuổi tham gia dân quân tự vệ?", [
    "Nam từ đủ 18 đến hết 45 tuổi, nữ từ đủ 18 đến hết 40 tuổi, phẩm chất chính trị tốt.",
    "Nam 18 đến hết 45 tuổi, nữ 18 đến hết 40 tuổi, phẩm chất chính trị tốt.",
    "Nam đủ 18 đến 45 tuổi, nữ đủ 18 đến 40 tuổi, phẩm chất chính trị tốt.",
    "Mọi công dân của nước Cộng hòa xã hội chủ nghĩa Việt Nam."
  ], "A");
  Q(T, "Thời hạn phục vụ của dân quân thường trực là mấy năm?", ["2 năm.", "3 năm.", "4 năm.", "5 năm."], "A");
  Q(T, "Lực lượng dân quân tự vệ được tổ chức gồm mấy thành phần?", ["3", "4", "5", "6"], "C");
  Q(T, "Ai lãnh đạo lực lượng dân quân tự vệ?", [
    "Đảng bộ các cấp.",
    "Giám đốc các doanh nghiệp, thủ trưởng các cơ quan.",
    "Chỉ huy quân sự các cấp.",
    "Chủ tịch Ủy ban nhân dân các cấp."
  ], "A");
  Q(T, "Khi chưa có tổ chức Đảng, doanh nghiệp được xây dựng tự vệ thì do ai lãnh đạo?", [
    "Đảng ủy quân sự địa phương (cấp huyện, cấp tỉnh).",
    "Ủy ban nhân dân các cấp.",
    "Cấp ủy Đảng địa phương.",
    "Giám đốc doanh nghiệp."
  ], "A");
  Q(T, "Hình thức tác chiến của dân quân tự vệ là?", [
    "Tác chiến theo đội hình chính quy.",
    "Tổ chức các chiến dịch lớn.",
    "Kìm giữ, tiêu hao, quấy rối địch.",
    "Tiến hành chiến tranh công nghệ cao."
  ], "C");
  Q(T, "Vai trò của dân quân tự vệ trong khu vực phòng thủ?", [
    "Là lực lượng đầu tiên ngăn chặn, đánh trả địch.",
    "Là lực lượng phục vụ cho bộ đội chủ lực.",
    "Là lực lượng bảo đảm hậu cần cho bộ đội chủ lực.",
    "Là lực lượng hiệp đồng của bộ đội chủ lực."
  ], "A");
  Q(T, "Khi doanh nghiệp chưa đủ điều kiện để xây dựng lực lượng tự vệ, giám đốc phải làm gì?", [
    "Cho nhân viên chờ đợi.",
    "Bảo đảm thời gian và kinh phí để nhân viên tham gia dân quân tại địa phương.",
    "Cho tự lo liệu việc tham gia dân quân tại địa phương.",
    "Không cho phép tham gia dân quân tại địa phương."
  ], "B");
  Q(T, "Trong chống chiến tranh công nghệ cao, dân quân tự vệ có vai trò gì không?", [
    "Không còn tác dụng gì.", "Để răn đe địch.", "Càng quan trọng hơn.", "Vẫn như trước."
  ], "C");
  Q(T, "Dân quân tự vệ mang bản chất giai cấp nào?", [
    "Mang bản chất giai cấp công nông.",
    "Mang bản chất giai cấp nông dân.",
    "Mang bản chất cách mạng.",
    "Mang bản chất giai cấp công nhân."
  ], "D");
  Q(T, "Lực lượng quân nhân dự bị gồm?", [
    "Sĩ quan dự bị.",
    "Dân quân tự vệ.",
    "Quân nhân chuyên nghiệp và hạ sĩ quan, binh sĩ dự bị.",
    "Cả A và C đều đúng."
  ], "D");
  Q(T, "Những quan điểm, nguyên tắc xây dựng lực lượng dự bị động viên?", [
    "Bảo đảm số lượng, chất lượng cao, xây dựng toàn diện nhưng có trọng tâm, trọng điểm.",
    "Phát huy sức mạnh tổng hợp cả hệ thống chính trị.",
    "Phải đặt dưới sự lãnh đạo của Đảng Cộng sản Việt Nam.",
    "Cả 3 đều đúng."
  ], "D");
  Q(T, "Xây dựng lực lượng dự bị động viên phải phát huy sức mạnh tổng hợp của…?", [
    "Mặt trận dân tộc thống nhất.",
    "Khối liên minh công nông và trí thức.",
    "Hệ thống chính trị.",
    "Cả hệ thống chính trị và khối đại đoàn kết toàn dân."
  ], "D");
  Q(T, "Ngày truyền thống của lực lượng dân quân tự vệ là ngày nào?", ["26/3", "27/3", "28/3", "29/3"], "C");
  Q(T, "Ngày truyền thống của Quân đội nhân dân Việt Nam là ngày nào?", ["19/12", "20/12", "21/12", "22/12"], "D");
  Q(T, "Việt Nam quyết định lấy ngày 22/12 làm Ngày hội Quốc phòng toàn dân vào năm nào?", [
    "22/12/1988", "22/12/1989", "22/12/1990", "22/12/1991"
  ], "B");

  /* ================= BỘ 104 CÂU — HỌC PHẦN 1 ================= */
  var CA3 = "Cả 3 đáp án trên.";
  T = "nm";
  Q(T, "Vị trí môn học Giáo dục quốc phòng và an ninh là gì?", [
    "Là môn học điều kiện thuộc khối các môn học chung trong chương trình đào tạo trung cấp, cao đẳng.",
    "Là môn học bắt buộc thuộc khối các môn học chung trong chương trình đào tạo trung cấp, cao đẳng.",
    "Là môn học điều kiện, bắt buộc thuộc khối các môn học chung trong chương trình đào tạo trung cấp, cao đẳng.",
    CA3
  ], "C");
  Q(T, "Đối tượng nghiên cứu của môn học Giáo dục quốc phòng – an ninh là gì?", [
    "Nghiên cứu về quan điểm cơ bản có tính lí luận của Đảng về đường lối quân sự.",
    "Nghiên cứu xây dựng thế trận quốc phòng toàn dân gắn với thế trận an ninh nhân dân, xây dựng lực lượng vũ trang nhân dân.",
    "Nghiên cứu kiến thức cơ bản về phòng thủ dân sự, rèn luyện kỹ năng quân sự, sẵn sàng tham gia bảo vệ Tổ quốc.",
    CA3
  ], "D");
  Q(T, "Quá trình nghiên cứu, phát triển Giáo dục quốc phòng, an ninh phải nắm vững và vận dụng đúng đắn các quan điểm tiếp cận khoa học nào?", [
    "Quan điểm hệ thống, quan điểm lịch sử, logic, quan điểm thực tiễn.",
    "Quan điểm khách quan, quan điểm lịch sử, logic, quan điểm thực tiễn.",
    "Quan điểm khách quan, toàn diện; quan điểm lịch sử, logic, quan điểm thực tiễn.",
    "Cả 3 đáp án trên đều sai."
  ], "A");
  Q(T, "Cơ sở phương pháp luận chung nhất của việc nghiên cứu Giáo dục quốc phòng – an ninh là gì?", [
    "Lý luận chủ nghĩa Mác – Lênin và tư tưởng Hồ Chí Minh.",
    "Lý luận chủ nghĩa Mác – Lênin và tư tưởng Hồ Chí Minh, đường lối, quan điểm của Đảng ta.",
    "Học thuyết Mác – Lênin và tư tưởng Hồ Chí Minh.",
    "Tư tưởng Mác – Lênin và Chủ tịch Hồ Chí Minh."
  ], "C");
  Q(T, "Trong nghiên cứu xây dựng, phát triển nội dung Giáo dục quốc phòng – an ninh với tư cách là một bộ môn khoa học cần chú ý sử dụng kết hợp mấy phương pháp nghiên cứu?", ["2", "3", "4", "5"], "B");
  Q(T, "Môn học Giáo dục quốc phòng – an ninh nhằm giúp sinh viên thực hiện mục tiêu nào?", [
    "“Hoàn thiện và bồi dưỡng nhân cách, nhân cách của công dân, đáp ứng yêu cầu của sự nghiệp xây dựng và bảo vệ Tổ quốc”.",
    "“Hình thành và bồi dưỡng nhân cách, đạo đức của công dân, đáp ứng yêu cầu của sự nghiệp cách mạng”.",
    "“Hình thành và bồi dưỡng nhân cách, năng lực của công dân, đáp ứng yêu cầu của sự nghiệp đổi mới, CNH, HĐH đất nước”.",
    "“Hình thành và bồi dưỡng nhân cách, phẩm chất và năng lực của công dân, đáp ứng yêu cầu của sự nghiệp xây dựng và bảo vệ Tổ quốc”."
  ], "D");
  Q(T, "Nội dung chương trình môn học Giáo dục quốc phòng – an ninh theo Thông tư số 05/2020/TT-BGDĐT ngày 18/03/2020 cho sinh viên gồm có mấy học phần?", ["3", "4", "5", "6"], "B");
  Q(T, "Chương trình Giáo dục quốc phòng – an ninh trình độ trung cấp, cao đẳng ban hành theo Thông tư nào hiện nay?", [
    "Thông tư số 29/2012/TT-BGDĐT ngày 12-9-2012 của Bộ trưởng Bộ Giáo dục và Đào tạo.",
    "Thông tư số 30/2012/TT-BGDĐT ngày 12-9-2012 của Bộ trưởng Bộ Giáo dục và Đào tạo.",
    "Thông tư số 31/2012/TT-BGDĐT ngày 12-9-2012 của Bộ trưởng Bộ Giáo dục và Đào tạo.",
    "Thông tư số 05/2020/TT-BGDĐT ngày 18-03-2020 của Bộ trưởng Bộ Giáo dục và Đào tạo."
  ], "D");
  Q(T, "Điều kiện nào để sinh viên được dự thi kết thúc học phần?", [
    "Sinh viên có đủ số lần kiểm tra đạt từ 5 điểm trở lên và chấp hành nghiêm kỷ luật của Nhà trường.",
    "Sinh viên có đủ số lần kiểm tra; mỗi lần kiểm tra đạt từ 5 điểm trở lên và có đủ 80% thời gian có mặt trên lớp sẽ được dự thi kết thúc học phần lần thứ nhất.",
    "Có đủ 80% thời gian có mặt trên lớp và chấp hành nghiêm kỷ luật của Nhà trường.",
    "Mỗi lần kiểm tra đạt từ 5 điểm trở lên và chấp hành nghiêm kỷ luật của Nhà trường."
  ], "B");
  Q(T, "Sau khi học xong môn học Giáo dục quốc phòng – an ninh, người học cần đạt được về kiến thức là gì?", [
    "Trình bày được những nội dung cơ bản về chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ của các thế lực thù địch đối với Việt Nam; xây dựng lực lượng dân quân tự vệ, dự bị động viên; xây dựng và bảo vệ chủ quyền lãnh thổ, biên giới quốc gia.",
    "Trình bày được một số nội dung cơ bản về dân tộc và tôn giáo; phòng chống tội phạm và tệ nạn xã hội; đường lối quan điểm của Đảng, chính sách, pháp luật của Nhà nước về bảo vệ an ninh chính trị, kinh tế, văn hóa, tư tưởng; xây dựng lực lượng vũ trang nhân dân Việt Nam.",
    "Trình bày được một số nội dung cơ bản về đội ngũ đơn vị cấp tiểu đội, trung đội; tác dụng, tính năng, cấu tạo và cách thức sử dụng của một số loại vũ khí bộ binh thông thường; kỹ thuật cấp cứu chuyển thương; đường lối chủ trương của Đảng và Nhà nước về kết hợp phát triển kinh tế – xã hội với tăng cường, củng cố QP và AN.",
    CA3
  ], "D");

  T = "qp";
  Q(T, "Nền quốc phòng toàn dân là gì?", [
    "Là sức mạnh quốc phòng của đất nước được xây dựng trên nền tảng nhân lực, vật lực, tinh thần mang tính chất toàn dân, toàn diện, độc lập, tự chủ, tự cường.",
    "Là sức mạnh quốc phòng của đất nước được xây dựng trên nền tảng nhân lực, vật lực mang tính chất toàn dân, toàn diện, độc lập, tự chủ, tự cường.",
    "Là sức mạnh quốc phòng của đất nước được xây dựng trên nền tảng tinh thần mang tính chất toàn dân, toàn diện, độc lập, tự chủ, tự cường.",
    "Cả 3 đáp án trên đều sai."
  ], "A");
  Q(T, "An ninh nhân dân là gì?", [
    "Là sự nghiệp của toàn dân, do nhân dân tiến hành, lực lượng an ninh nhân dân (công an nhân dân) làm nòng cốt dưới sự lãnh đạo của Đảng và sự quản lí của Nhà nước.",
    "Kết hợp phong trào toàn dân bảo vệ an ninh Tổ quốc với các biện pháp nghiệp vụ của lực lượng chuyên trách, nhằm đập tan mọi âm mưu và hành động xâm phạm an ninh quốc gia và trật tự an toàn xã hội, cùng với quốc phòng toàn dân bảo vệ vững chắc Tổ quốc Việt Nam xã hội chủ nghĩa.",
    "Là bộ phận của lực lượng vũ trang Việt Nam có vai trò nòng cốt trong sự nghiệp bảo vệ an ninh quốc gia, có nhiệm vụ: đấu tranh làm thất bại mọi âm mưu hoạt động xâm phạm an ninh quốc gia, bảo vệ chế độ xã hội chủ nghĩa, bảo vệ Đảng, chính quyền, các lực lượng vũ trang và nhân dân.",
    CA3
  ], "D");
  Q(T, "Xây dựng nền quốc phòng toàn dân, an ninh nhân dân có vị trí như thế nào trong sự nghiệp xây dựng và bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa?", [
    "Quan trọng.", "Quan trọng, trung tâm.", "Quan trọng, then chốt.", "Cả 3 đáp án trên đều sai."
  ], "C");
  Q(T, "Củng cố quốc phòng, an ninh, bảo vệ Tổ quốc là nhiệm vụ gì của Đảng, Nhà nước và Nhân dân ta?", [
    "Trọng yếu.", "Cơ bản, lâu dài.", "Trọng yếu, thường xuyên.", "Cả A và B đều đúng."
  ], "C");
  Q(T, "Nền quốc phòng toàn dân, an ninh nhân dân của ta có những đặc trưng gì?", [
    "Nền quốc phòng toàn dân, an ninh nhân dân chỉ có mục đích duy nhất là tự vệ chính đáng. Đó là nền quốc phòng, an ninh vì dân, của dân và do toàn thể nhân dân tiến hành.",
    "Nền quốc phòng toàn dân, an ninh nhân dân chỉ có mục đích duy nhất là tự vệ chính đáng. Đó là nền quốc phòng, an ninh có sức mạnh tổng hợp do nhiều yếu tố tạo thành.",
    "Đó là nền quốc phòng, an ninh vì dân, của dân và do toàn thể nhân dân tiến hành. Đó là nền quốc phòng, an ninh có sức mạnh tổng hợp do nhiều yếu tố tạo thành. Nền quốc phòng, an ninh nhân dân được xây dựng toàn diện và từng bước hiện đại.",
    "Nền quốc phòng toàn dân, an ninh nhân dân chỉ có mục đích duy nhất là tự vệ chính đáng. Đó là nền quốc phòng, an ninh có sức mạnh tổng hợp do nhiều yếu tố tạo thành. Đó là nền quốc phòng, an ninh vì dân, của dân và do toàn thể nhân dân tiến hành. Nền quốc phòng, an ninh nhân dân được xây dựng toàn diện và từng bước hiện đại."
  ], "D");
  Q(T, "Mục đích duy nhất của nền quốc phòng toàn dân, an ninh nhân dân là gì?", [
    "Tự vệ chính đáng.", "Đánh bại mọi kẻ thù xâm lược.", "Bảo vệ toàn dân.", CA3
  ], "A");
  Q(T, "Sức mạnh tổng hợp của nền quốc phòng toàn dân, an ninh nhân dân do những yếu tố nào tạo thành?", [
    "Yếu tố chính trị.", "Yếu tố kinh tế.", "Yếu tố văn hóa, tư tưởng, khoa học, quân sự.", CA3
  ], "D");
  Q(T, "Xây dựng nền quốc phòng, an ninh toàn diện phải đi đôi với xây dựng nền quốc phòng, an ninh hiện đại là yêu cầu như thế nào?", [
    "Thường xuyên, liên tục.", "Tất yếu khách quan.", "Cơ bản, thiết thực.", "Mang tính chủ quan."
  ], "B");
  Q(T, "Mục đích xây dựng nền quốc phòng toàn dân, an ninh nhân dân vững mạnh hiện nay?", [
    "Tạo sức mạnh tổng hợp của đất nước cả về chính trị, quân sự, an ninh để giữ vững hòa bình, ổn định, đẩy lùi, ngăn chặn nguy cơ chiến tranh, sẵn sàng đánh thắng chiến tranh xâm lược dưới mọi hình thức và quy mô.",
    "Tạo sức mạnh tổng hợp của đất nước cả về chính trị, quân sự, an ninh, kinh tế, văn hóa xã hội, khoa học, công nghệ để giữ vững hòa bình, ổn định, đẩy lùi, ngăn chặn nguy cơ chiến tranh, sẵn sàng đánh thắng chiến tranh xâm lược dưới mọi hình thức và quy mô. Đồng thời, tạo thế chủ động cho sự nghiệp xây dựng và bảo vệ Tổ quốc.",
    "Tạo sức mạnh tổng hợp của đất nước cả về chính trị, quân sự, an ninh, kinh tế để giữ vững hòa bình, ổn định, đẩy lùi, ngăn chặn nguy cơ chiến tranh, sẵn sàng đánh thắng chiến tranh xâm lược dưới mọi hình thức và quy mô. Đồng thời, tạo thế chủ động cho sự nghiệp xây dựng và bảo vệ Tổ quốc.",
    "Tạo sức mạnh tổng hợp của đất nước cả về chính trị, quân sự, an ninh, kinh tế, văn hóa xã hội, khoa học, công nghệ để giữ vững hòa bình, ổn định, đẩy lùi, ngăn chặn nguy cơ chiến tranh, sẵn sàng đánh thắng chiến tranh xâm lược dưới mọi hình thức và quy mô."
  ], "D", "Đáp án theo đề gốc là phương án không có vế “Đồng thời…”.");
  Q(T, "Nội dung bảo vệ vững chắc độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ là gì?", [
    "Bảo vệ chủ quyền mọi vùng đất, vùng trời, vùng biển, hải đảo và thềm lục địa thiêng liêng của Tổ quốc, kiên quyết đập tan mọi âm mưu và hành động xâm phạm chủ quyền, thống nhất và toàn vẹn lãnh thổ của Tổ quốc.",
    "Bảo vệ mục tiêu, con đường đi lên chủ nghĩa xã hội.",
    "Kiên quyết đấu tranh chống lại và làm vô hiệu hóa mọi âm mưu và hành động chống phá của các thế lực phản động ở trong nước và thế giới đi ngược lại mục tiêu nguyện vọng của nhân dân.",
    CA3
  ], "D");
  Q(T, "Nội dung bảo vệ Đảng, Nhà nước, nhân dân và chế độ xã hội chủ nghĩa là gì?", [
    "Bảo vệ nền tảng tư tưởng chủ nghĩa Mác – Lênin, tư tưởng Hồ Chí Minh, cương lĩnh, đường lối, nguyên tắc, Điều lệ Đảng; bảo vệ Hiến pháp, pháp luật, chính sách của Nhà nước.",
    "Bảo vệ các tổ chức Đảng, chính quyền, đoàn thể chính trị xã hội; bảo vệ tính mạng, tài sản, quyền làm chủ của nhân dân.",
    "Kiên định với mục tiêu độc lập dân tộc gắn liền với chủ nghĩa xã hội mà Đảng, Bác Hồ và nhân dân ta đã lựa chọn.",
    CA3
  ], "D");
  Q(T, "Nội dung cơ bản bảo vệ lợi ích quốc gia dân tộc là gì?", [
    "Bảo vệ vị thế, uy tín, quyền bình đẳng của nước ta trên trường quốc tế; bảo vệ lợi ích quốc gia dân tộc trên tất cả các lĩnh vực và trong tất cả các mối quan hệ quốc tế. Kiên quyết đấu tranh không khoan nhượng với tất cả những lực lượng và những hành động làm tổn hại đến lợi ích quốc gia dân tộc.",
    "Bảo vệ vị thế, uy tín, quyền bình đẳng của nước ta trên trường quốc tế; bảo vệ lợi ích quốc gia dân tộc trên tất cả các lĩnh vực và trong tất cả các mối quan hệ quốc tế. Bảo vệ các tổ chức Đảng, chính quyền, đoàn thể chính trị xã hội; bảo vệ tính mạng, tài sản, quyền làm chủ của nhân dân.",
    "Bảo vệ các tổ chức Đảng, chính quyền, đoàn thể chính trị xã hội; bảo vệ tính mạng, tài sản, quyền làm chủ của nhân dân. Kiên quyết đấu tranh không khoan nhượng với tất cả những lực lượng và những hành động làm tổn hại đến lợi ích quốc gia dân tộc.",
    CA3
  ], "A");
  Q(T, "Nội dung bảo vệ nền văn hóa tiên tiến đậm đà bản sắc dân tộc là gì?", [
    "Là giữ gìn, phát huy các di sản văn hóa, các giá trị văn học, nghệ thuật, thuần phong, mỹ tục.",
    "Là giữ gìn, phát huy tiếng nói, chữ viết của các dân tộc.",
    "Là giữ gìn, phát huy các di sản văn hóa, các giá trị văn học, nghệ thuật, thuần phong, mỹ tục, đồng thời làm phong phú thêm truyền thống, bản sắc văn hóa tốt đẹp của dân tộc ta.",
    CA3
  ], "C");
  Q(T, "Nội dung giữ vững ổn định chính trị để phát triển đất nước theo định hướng xã hội chủ nghĩa là gì?", [
    "Phải bảo vệ, giữ vững môi trường ổn định chính trị lâu dài từ bên trong để phát triển kinh tế – xã hội.",
    "Xử lý nghiêm minh, kiên quyết với những người cố tình chống đối, đi ngược lại lợi ích quốc gia dân tộc.",
    "Không để xảy ra bạo loạn chính trị và “tự diễn biến”.",
    CA3
  ], "D");
  Q(T, "Nhiệm vụ xây dựng nền quốc phòng toàn dân, an ninh nhân dân vững mạnh hiện nay là gì?", [
    "Xây dựng lực lượng quốc phòng, an ninh đáp ứng yêu cầu bảo vệ vững chắc Tổ quốc Việt Nam xã hội chủ nghĩa. Đồng thời, là xây dựng lực lượng chính trị và lực lượng vũ trang nhân dân đáp ứng yêu cầu của quốc phòng an ninh, bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa.",
    "Xây dựng lực lượng quốc phòng, an ninh đáp ứng yêu cầu bảo vệ vững chắc Tổ quốc Việt Nam xã hội chủ nghĩa. Đồng thời, xây dựng lực lượng chính trị đáp ứng yêu cầu của quốc phòng an ninh, bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa.",
    "Xây dựng lực lượng quốc phòng, an ninh là xây dựng lực lượng chính trị và lực lượng vũ trang nhân dân đáp ứng yêu cầu của quốc phòng an ninh, bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa.",
    "Xây dựng lực lượng quốc phòng, an ninh đáp ứng yêu cầu bảo vệ vững chắc Tổ quốc Việt Nam xã hội chủ nghĩa."
  ], "A");
  Q(T, "Lực lượng quốc phòng, an ninh là những lực lượng nào?", [
    "Là lực lượng Quân đội và Công an nhân dân.",
    "Những con người, tổ chức và những cơ sở vật chất, tài chính đáp ứng yêu cầu của quốc phòng, an ninh.",
    "Là lực lượng của toàn dân, không phân biệt.",
    "Những con người, tổ chức phục vụ yêu cầu quốc phòng, an ninh."
  ], "B");
  Q(T, "Nội dung cơ bản xây dựng tiềm lực quốc phòng, an ninh ngày càng vững mạnh là gì?", [
    "Xây dựng tiềm lực chính trị, tinh thần và tiềm lực kinh tế, khoa học công nghệ.",
    "Xây dựng tiềm lực chính trị, tinh thần, tiềm lực kinh tế và tiềm lực quân sự, an ninh.",
    "Xây dựng tiềm lực chính trị, tinh thần, kinh tế, quân sự, an ninh và tiềm lực khoa học, công nghệ.",
    "Xây dựng tiềm lực chính trị, tinh thần, tiềm lực quân sự, an ninh và tiềm lực khoa học, công nghệ."
  ], "C");
  Q(T, "Khái niệm tiềm lực chính trị, tinh thần trong xây dựng tiềm lực quốc phòng, an ninh ngày càng vững mạnh là gì?", [
    "Là khả năng về chính trị, tinh thần có thể huy động tạo nên sức mạnh để thực hiện nhiệm vụ quốc phòng, an ninh.",
    "Là khả năng về chính trị, tinh thần sẵn có tạo nên sức mạnh để thực hiện nhiệm vụ quốc phòng, an ninh.",
    "Là khả năng về chính trị, tinh thần, quân sự sẵn có tạo nên sức mạnh để thực hiện nhiệm vụ quốc phòng, an ninh.",
    "Là khả năng về chính trị, tinh thần, quân sự và vũ khí trang bị có thể huy động tạo nên sức mạnh để thực hiện nhiệm vụ quốc phòng, an ninh."
  ], "A");
  Q(T, "Nội dung xây dựng tiềm lực chính trị, tinh thần của nền quốc phòng toàn dân, an ninh nhân dân là gì?", [
    "Xây dựng tình yêu quê hương đất nước, niềm tin đối với sự lãnh đạo của Đảng, quản lí của nhà nước, đối với chế độ xã hội chủ nghĩa.",
    "Xây dựng hệ thống chính trị trong sạch vững mạnh, phát huy quyền làm chủ của nhân dân.",
    "Xây dựng khối đại đoàn kết toàn dân; nâng cao cảnh giác cách mạng; giữ vững ổn định chính trị, trật tự an toàn xã hội.",
    CA3
  ], "D");
  Q(T, "Khái niệm xây dựng tiềm lực kinh tế trong xây dựng tiềm lực quốc phòng, an ninh ngày càng vững mạnh là gì?", [
    "Là khả năng về kinh tế của đất nước có thể khai thác nhằm phục vụ cho quốc phòng, an ninh.",
    "Là khả năng về kinh tế của đất nước có thể khai thác, huy động nhằm phục vụ cho quốc phòng, an ninh.",
    "Là khả năng về kinh tế của đất nước sẵn có phục vụ cho quốc phòng, an ninh.",
    CA3
  ], "B");
  Q(T, "Nội dung xây dựng tiềm lực kinh tế trong xây dựng tiềm lực quốc phòng, an ninh ngày càng vững mạnh là gì?", [
    "Đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước, xây dựng nền kinh tế độc lập, tự chủ. Kết hợp chặt chẽ phát triển kinh tế – xã hội với tăng cường QP-AN; phát triển công nghiệp quốc phòng, trang bị kỹ thuật hiện đại cho Quân đội và Công an.",
    "Kết hợp xây dựng hạ tầng cơ sở kinh tế với cơ sở hạ tầng quốc phòng; không ngừng cải thiện đời sống vật chất, tinh thần cho các lực lượng vũ trang nhân dân.",
    "Có kế hoạch chuyển sản xuất từ thời bình sang thời chiến và duy trì sự phát triển của nền kinh tế.",
    CA3
  ], "C", "Đáp án theo đề gốc.");
  Q(T, "Nội dung xây dựng tiềm lực khoa học, công nghệ trong xây dựng tiềm lực quốc phòng, an ninh ngày càng vững mạnh là gì?", [
    "Huy động tổng lực các khoa học, công nghệ quốc gia, trong đó khoa học quân sự, an ninh làm nòng cốt để nghiên cứu các vấn đề về quân sự, an ninh, về sửa chữa, cải tiến, sản xuất các loại vũ khí trang bị. Thực hiện tốt công tác đào tạo, bồi dưỡng, sử dụng có hiệu quả đội ngũ cán bộ khoa học kỹ thuật.",
    "Phối hợp giữa các ngành KH-CN trong và ngoài quân đội nghiên cứu các vấn đề về: chiến lược BVTQ, xây dựng LLVT, phát triển công nghiệp quốc phòng, khoa học quân sự Việt Nam trong điều kiện chiến tranh công nghệ cao.",
    "Ứng dụng, cải tiến, bảo quản, thiết kế chế tạo các loại vũ khí, phương tiện kỹ thuật quân sự theo hướng ngày càng hiện đại phù hợp với đối tượng tác chiến, địa hình thời tiết và cách đánh của chiến tranh nhân dân Việt Nam. Nghiên cứu phòng, chống các thủ đoạn sử dụng KH-CN phá hoại của địch…",
    CA3
  ], "A");
  Q(T, "Nội dung xây dựng tiềm lực quân sự, an ninh trong xây dựng tiềm lực quốc phòng, an ninh ngày càng vững mạnh là gì?", [
    "Xây dựng lực lượng vũ trang nhân dân vững mạnh toàn diện. Gắn quá trình công nghiệp hóa, hiện đại hóa đất nước với quá trình tăng cường vũ khí trang bị cho các lực lượng vũ trang nhân dân.",
    "Xây dựng đội ngũ cán bộ trong lực lượng vũ trang nhân dân đáp ứng yêu cầu nhiệm vụ bảo vệ Tổ quốc trong tình hình mới. Bố trí lực lượng luôn đáp ứng yêu cầu chuẩn bị cho đất nước về mọi mặt, sẵn sàng động viên thời chiến. Tăng cường nghiên cứu khoa học quân sự, nghệ thuật quân sự trong chiến tranh nhân dân bảo vệ Tổ quốc hiện nay và nâng cao chất lượng giáo dục quốc phòng.",
    "Cả A và B đều đúng.",
    "Cả A và B đều sai."
  ], "C");
  Q(T, "Nội dung xây dựng thế trận quốc phòng toàn dân, an ninh nhân dân vững chắc là gì?", [
    "Phân vùng chiến lược về quốc phòng, an ninh kết hợp với vùng kinh tế trên cơ sở quy hoạch các vùng dân cư theo nguyên tắc bảo vệ đi đôi với xây dựng đất nước.",
    "Xây dựng hậu phương, tạo chỗ dựa vững chắc cho thế trận quốc phòng, an ninh. Xây dựng khu vực phòng thủ tỉnh (thành phố) tạo nền tảng của thế trận quốc phòng toàn dân, an ninh nhân dân.",
    "Triển khai các lực lượng trong thế trận, tổ chức phòng thủ dân sự kết hợp cải tạo địa hình với xây dựng hạ tầng và các công trình quốc phòng, an ninh.",
    CA3
  ], "D");
  Q(T, "Biện pháp chính xây dựng nền quốc phòng toàn dân, an ninh nhân dân hiện nay là gì?", [
    "Thường xuyên thực hiện giáo dục quốc phòng – an ninh.",
    "Tăng cường đầu tư, xây dựng các trung tâm giáo dục quốc phòng – an ninh trong cả nước.",
    "Tăng cường giáo dục lòng yêu nước cho sinh viên trong xây dựng nền quốc phòng toàn dân, an ninh nhân dân.",
    CA3
  ], "A");
  Q(T, "Biện pháp chính xây dựng nền quốc phòng toàn dân, an ninh nhân dân hiện nay là gì? (về lãnh đạo, quản lý)", [
    "Thường xuyên tổ chức bồi dưỡng cho lực lượng làm công tác giáo dục quốc phòng – an ninh.",
    "Tăng cường sự lãnh đạo của Đảng, sự quản lý của Nhà nước, trách nhiệm triển khai thực hiện của các cơ quan, tổ chức và nhân dân đối với xây dựng nền quốc phòng toàn dân, an ninh nhân dân.",
    "Tổ chức tuyên truyền, phổ biến pháp luật, luật an ninh quốc gia, an ninh mạng cho toàn dân.",
    CA3
  ], "B");
  Q(T, "Biện pháp chính xây dựng nền quốc phòng toàn dân, an ninh nhân dân hiện nay là gì? (về ý thức công dân)", [
    "Thường xuyên quán triệt một số quan điểm cơ bản của Chủ nghĩa Mác – Lênin, tư tưởng Hồ Chí Minh về chiến tranh, quân đội, BVTQ; quan điểm, tư tưởng cơ bản của Đảng, Nhà nước về xây dựng nền QPTD, ANND, xây dựng LLVTND, tiến hành CTND BVTQ XHCN… và những kiến thức quốc phòng, quân sự cần thiết…",
    "Tăng cường đầu tư xây dựng, trang bị vũ khí hiện đại cho lực lượng Quân đội và Công an nhân dân.",
    "Nâng cao ý thức, trách nhiệm công dân cho sinh viên trong xây dựng nền quốc phòng toàn dân, an ninh nhân dân.",
    CA3
  ], "C");
  Q(T, "Xây dựng nền quốc phòng toàn dân, an ninh nhân dân là trách nhiệm của ai?", [
    "Toàn dân.", "Quân đội nhân dân.", "Công an nhân dân.", "Hệ thống chính trị."
  ], "A");
  Q(T, "Văn bản nào sau đây đề cập đến vấn đề giáo dục quốc phòng – an ninh?", [
    "Chỉ thị 12-CT/TW ngày 03/5/2007 của Bộ Chính trị và Nghị định 116/2007/NĐ-CP ngày 10/7/2007 của Thủ tướng Chính phủ.",
    "Chỉ thị 13-CT/TW ngày 03/5/2007 của Bộ Chính trị và Nghị định 116/2007/NĐ-CP ngày 10/7/2007 của Thủ tướng Chính phủ.",
    "Chỉ thị 12-CT/TW ngày 03/5/2007 của Bộ Chính trị và Nghị định 118/2007/NĐ-CP ngày 10/7/2007 của Thủ tướng Chính phủ.",
    "Chỉ thị 12-CT/TW ngày 03/5/2017 của Bộ Chính trị và Nghị định 118/2017/NĐ-CP ngày 10/7/2017 của Thủ tướng Chính phủ."
  ], "A");

  T = "pt";
  var CA3PA = "Cả 3 phương án.";
  var TCPA = "Tất cả các phương án.";
  Q(T, "Nội dung cơ bản, quan trọng hàng đầu của phong trào toàn dân bảo vệ an ninh Tổ quốc nhằm là gì?", [
    "Vận động toàn dân tham gia chương trình phòng chống tội phạm.",
    "Giáo dục cảnh giác cách mạng, truyền thống yêu nước, đấu tranh với kẻ thù.",
    "Nâng cao nhận thức cho nhân dân về âm mưu, thủ đoạn của kẻ thù.",
    "Vận động nhân dân chấp hành và tham gia giữ gìn trật tự xã hội."
  ], "A");
  Q(T, "Quan điểm của Đảng ta về quần chúng nhân dân trong bảo vệ an ninh Tổ quốc là gì?", [
    "Là lực lượng cách mạng đông đảo.", "Nền tảng của đất nước, gốc rễ của dân tộc.", "Động lực cho sự phát triển của xã hội.", CA3PA
  ], "D");
  Q(T, "Theo quan điểm của Đảng ta, tầng lớp nào là động lực chính để thúc đẩy sự thay đổi và phát triển của xã hội?", [
    "Quần chúng nhân dân.", "Giai cấp công nông.", "Tầng lớp trí thức.", "Các thành phần kinh tế."
  ], "A");
  Q(T, "Vai trò của quần chúng nhân dân trong bảo vệ an ninh Tổ quốc là gì?", [
    "Phát hiện, quản lý, giáo dục đối tượng phạm tội để thu hẹp tội phạm.",
    "Phát hiện, khắc phục sơ hở, thiếu sót mà địch và tội phạm hay lợi dụng.",
    "Tham gia bảo vệ an ninh trật tự, giúp cơ quan chuyên trách hoàn thành tốt nhiệm vụ.",
    CA3PA
  ], "D");
  Q(T, "Phong trào toàn dân bảo vệ an ninh Tổ quốc hoạt động trên hình thức nào?", [
    "Tự giác có tổ chức.", "Tự phát có sự tham gia của chuyên môn.", "Tự phát có tổ chức.", "Tự giác có sự tham gia của CAND."
  ], "A");
  Q(T, "Nhiệm vụ của phong trào toàn dân bảo vệ ANTQ là gì?", [
    "Phòng ngừa, phát hiện, đấu tranh tội phạm.", "Giáo dục, quản lý đối tượng phạm tội.", "Giải quyết các mâu thuẫn trên địa bàn.", "Duy trì các phong trào của Đảng, Nhà nước."
  ], "A");
  Q(T, "Mục tiêu của phong trào toàn dân bảo vệ ANTQ là gì?", [
    "Bảo vệ an ninh chính trị, trật tự an toàn xã hội, tài sản nhà nước, tính mạng và tài sản của nhân dân.",
    "Bảo vệ an ninh chính trị, nền kinh tế, văn hóa, tính mạng, tài sản của nhân dân.",
    "Bảo vệ an ninh chính trị, quốc phòng an ninh, đối ngoại, đoàn kết dân tộc, tôn giáo.",
    "Bảo vệ an ninh chính trị, kinh tế, văn hóa, đại đoàn kết các dân tộc, các tôn giáo."
  ], "A");
  Q(T, "Phong trào toàn dân bảo vệ ANTQ giữ vị trí như thế nào trong sự nghiệp cách mạng?", [
    "Quan trọng, không thể thiếu.", "Tiên phong, không thể thiếu.", "Trọng tâm, trọng điểm.", "Là điều kiện để nhân dân làm chủ."
  ], "A");
  Q(T, "Phong trào toàn dân bảo vệ ANTQ và các phong trào cách mạng khác của Đảng ở địa phương, đơn vị có quan hệ như thế nào?", [
    "Khăng khít, tác động hỗ trợ nhau.", "Mật thiết để xây dựng kinh tế phát triển.", "Chặt chẽ, gắn bó nhau.", "Cùng vận động nhân dân tham gia công tác xã hội."
  ], "A");
  Q(T, "Phong trào toàn dân bảo vệ ANTQ có tác dụng với các phong trào khác của Đảng và địa phương như thế nào?", [
    "Là điều kiện phát triển các phong trào cách mạng, nhân dân.",
    "Là điều kiện thắng lợi cho phong trào đền ơn đáp nghĩa ở cơ sở.",
    "Là điều kiện thắng lợi cho phong trào xóa đói, giảm nghèo.",
    "Là điều kiện thắng lợi cho kinh tế, xã hội phát triển."
  ], "A");
  Q(T, "Phong trào toàn dân bảo vệ ANTQ giữ vị trí như thế nào trong sự nghiệp bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội?", [
    "Chiến lược, là nền tảng cơ bản.", "Chiến lược quan trọng, là tiền đề cơ bản.", "Chiến lược, là điều kiện tiên quyết."
  ], "A", "Đề gốc có hai phương án trùng nhau nên đã gộp lại.");
  Q(T, "Lực lượng nào giữ vai trò nòng cốt vận động, hướng dẫn quần chúng nhân dân thực hiện phong trào toàn dân bảo vệ an ninh Tổ quốc?", [
    "Công an nhân dân.", "Lực lượng vũ trang nhân dân.", "Quân đội nhân dân.", "Lực lượng vũ trang và DQTV."
  ], "A");
  Q(T, "Phong trào toàn dân bảo vệ ANTQ có vai trò quan trọng như thế nào tác động đến việc nâng cao ý thức tự giác của đại bộ phận quần chúng nhân dân?", [
    "Là động lực quan trọng.", "Là hoạt động quan trọng.", "Sự hỗ trợ đắc lực tinh thần tự giác.", "Cổ vũ cho ý thức của quần chúng."
  ], "A");
  Q(T, "Phong trào toàn dân bảo vệ ANTQ giúp lực lượng chức năng có điều kiện triển khai hiệu quả các mặt công tác nghiệp vụ thế nào?", [
    "Triển khai công tác sâu rộng.", "Triển khai đấu tranh rộng rãi.", "Thuận lợi vận động tuyên truyền.", "Thống nhất cao chuyên môn, nghiệp vụ."
  ], "A");
  Q(T, "Hình thức hoạt động của phong trào toàn dân bảo vệ ANTQ có ý nghĩa, tác dụng như thế nào trong nhiệm vụ bảo vệ ANTT xã hội?", [
    "Tập hợp, thu hút, phát huy quyền làm chủ quần chúng bảo vệ ANTT.",
    "Tập hợp, thu hút, phát huy khả năng của quần chúng nhân dân bảo vệ ANTT.",
    "Tập hợp lực lượng phòng ngừa, phát hiện đấu tranh trấn áp tội phạm.",
    "Tạo thế chủ động phát huy quyền làm chủ quần chúng nhân dân bảo vệ ANTT."
  ], "A");
  Q(T, "Mục đích của công tác xây dựng phong trào toàn dân bảo vệ ANTQ để làm gì?", [
    "Phát huy sức mạnh quần chúng bảo vệ an ninh chính trị, giữ gìn trật tự an toàn xã hội.",
    "Phòng ngừa, phát hiện và đấu tranh với âm mưu của kẻ thù.",
    "Phát huy quyền làm chủ của quần chúng nhân dân ở cơ sở.",
    "Vận động, hướng dẫn quần chúng nhân dân bảo vệ ANTT."
  ], "A");
  Q(T, "Nhiệm vụ chủ yếu của phong trào bảo vệ ANTQ là gì?", [
    "Phòng ngừa, phát hiện, ngăn chặn, đấu tranh với tội phạm.",
    "Tập hợp lực lượng quần chúng tham gia bảo vệ ANTQ.",
    "Tạo điều kiện để quần chúng nhân dân thực hiện quyền làm chủ.",
    "Vận động quần chúng nhân dân tích cực tham gia các phong trào."
  ], "A");
  Q(T, "Đặc điểm của phong trào toàn dân bảo vệ ANTQ là gì?", [
    "Phong trào gắn với phong trào khác của Đảng, việc thực hiện chính sách địa phương.",
    "Đối tượng tham gia đa dạng, liên quan đến nhiều người và mọi tầng lớp xã hội.",
    "Nội dung, hình thức, phương pháp phụ thuộc vào đặc điểm, tình hình địa phương.",
    TCPA
  ], "D");
  Q(T, "Một trong những đặc điểm của phong trào toàn dân bảo vệ ANTQ là gì?", [
    "Đối tượng tham gia đa dạng, liên quan đến nhiều người và mọi tầng lớp xã hội.",
    "Sức mạnh và khả năng sáng tạo của quần chúng nhân dân là rất to lớn.",
    "Quần chúng nhân dân được tổ chức thành phong trào hoạt động cụ thể.",
    "Quần chúng tự giác tham gia phong trào nhiều hơn, trực tiếp và tốt hơn."
  ], "A");
  Q(T, "Phong trào toàn dân bảo vệ ANTQ mang tính chất gì?", [
    "Tính xã hội sâu sắc.", "Tính chính trị ổn định.", "Tính kinh tế to lớn.", "Tính nhân dân, tính dân tộc."
  ], "A");
  Q(T, "Phương pháp xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc bao gồm?", [
    "Nắm tình hình và xây dựng kế hoạch phát động phong trào toàn dân bảo vệ an ninh Tổ quốc.",
    "Tuyên truyền, giáo dục và hướng dẫn quần chúng nhân dân thực hiện nhiệm vụ bảo vệ an ninh – trật tự.",
    "Phối hợp chặt chẽ các lực lượng, các ngành, các cơ quan nhà nước, các tổ chức xã hội ở địa phương để tổ chức vận động toàn dân bảo vệ an ninh trật tự.",
    TCPA
  ], "D");
  Q(T, "Yêu cầu trong công tác vận động phong trào bảo vệ ANTQ?", [
    "Trang bị kiến thức chính trị, pháp luật, cảnh giác trước âm mưu, thủ đoạn của tội phạm.",
    "Phổ biến cho quần chúng nhân dân biết rõ kế hoạch của phong trào.",
    "Tuyên truyền cho nhân dân tích cực tự giác tham gia phong trào BVANTQ.",
    TCPA
  ], "D");
  Q(T, "Nội dung cơ bản hàng đầu trong công tác xây dựng phong trào toàn dân bảo vệ ANTQ là gì?", [
    "Giáo dục cảnh giác cách mạng, truyền thống.", "Xây dựng và mở rộng liên kết.", "Xây dựng Đảng, chính quyền, đoàn thể.", "Vận động toàn dân tự giác phòng chống tội phạm."
  ], "A");
  Q(T, "Sức mạnh to lớn của quần chúng nhân dân trong nhiệm vụ bảo vệ ANTT ở địa phương sẽ được phát huy khi nào?", [
    "Quần chúng được tổ chức thành phong trào cụ thể.",
    "Cơ quan, đơn vị, địa phương, gia đình được ổn định.",
    "Nhân dân được tuyên truyền, vận động hướng dẫn.",
    "Các tổ chức Đảng, chính quyền, đoàn thể vững mạnh."
  ], "D");
  Q(T, "Để đề ra nội dung công tác thích hợp, hiệu quả trong phong trào toàn dân bảo vệ ANTQ cần căn cứ vào đâu?", [
    "Yêu cầu, nhiệm vụ phát triển kinh tế, bảo đảm QPAN ở cơ sở.",
    "Mục tiêu xây dựng kinh tế, phát triển xã hội đơn vị ở cơ sở.",
    "Vị trí, vai trò công tác xây dựng phong trào toàn dân BVANTQ.",
    "Tính chất, đặc điểm của phong trào cách mạng ở địa phương."
  ], "A");

  T = "an";
  var CA3PAT = "Cả 3 phương án trên.";
  Q(T, "An ninh quốc gia là gì?", [
    "Là sự bất khả xâm phạm độc lập, chủ quyền, thống nhất toàn vẹn lãnh thổ của Tổ quốc.",
    "Là sự ổn định, phát triển bền vững, sự bất khả xâm phạm độc lập, chủ quyền, thống nhất toàn vẹn lãnh thổ của Tổ quốc.",
    "Là sự ổn định, phát triển bền vững của chế độ xã hội chủ nghĩa và Nhà nước Cộng hòa xã hội chủ nghĩa Việt Nam, sự bất khả xâm phạm độc lập, chủ quyền, thống nhất toàn vẹn lãnh thổ của Tổ quốc.",
    "Là sự ổn định, phát triển bền vững của chế độ xã hội chủ nghĩa và Nhà nước Cộng hòa xã hội chủ nghĩa Việt Nam."
  ], "C");
  Q(T, "Bảo vệ an ninh quốc gia là gì?", [
    "Phòng ngừa và đấu tranh với các hoạt động xâm phạm an ninh quốc gia.",
    "Phòng ngừa, phát hiện, ngăn chặn, đấu tranh làm thất bại các hoạt động xâm hại an ninh quốc gia.",
    "Phát hiện, ngăn chặn, đấu tranh với các hoạt động xâm phạm trật tự an toàn xã hội.",
    "Phòng ngừa, phát hiện, ngăn chặn, đấu tranh về tội phạm kinh tế và chức vụ."
  ], "B");
  Q(T, "Những thuận lợi trong công tác bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội là gì?", [
    "Tiềm lực và vị thế quốc tế của nước ta được tăng cường.",
    "Đảng Cộng sản Việt Nam có bản lĩnh chính trị vững vàng, có kinh nghiệm và đường lối lãnh đạo đúng đắn.",
    "Nhân dân Việt Nam có truyền thống yêu nước, đoàn kết, tin tưởng vào Đảng.",
    CA3PAT
  ], "D");
  Q(T, "Mục tiêu quan trọng về bảo vệ an ninh quốc gia là gì?", [
    "Là các cơ quan ban ngành từ trung ương đến địa phương.",
    "Là các công trình quan trọng về quốc phòng – an ninh.",
    "Là những đối tượng, địa điểm, công trình, cơ sở về chính trị, an ninh, quốc phòng, kinh tế…",
    "Là các mục tiêu trọng điểm, các cơ sở về chính trị, quốc phòng, kinh tế, khoa học kỹ thuật, văn hóa xã hội."
  ], "C");
  Q(T, "Đâu là nhiệm vụ bảo vệ an ninh quốc gia?", [
    "Bảo vệ bí mật nhà nước và các mục tiêu quan trọng về an ninh quốc gia.",
    "Bảo vệ các công trình trọng điểm quốc gia trên đất liền, trên biển và trên lĩnh vực thông tin.",
    "Bảo vệ an ninh biên giới, phối hợp có hiệu quả hoạt động bảo vệ an ninh quốc phòng với an ninh đối ngoại.",
    "Bảo vệ sự an nguy của đất nước và các mục tiêu quan trọng về an ninh của các địa phương, các bộ, ngành."
  ], "A");
  Q(T, "Nguyên tắc bảo vệ an ninh quốc gia là gì?", [
    "Tuân thủ Hiến pháp, pháp luật, bảo đảm lợi ích của Nhà nước, quyền và lợi ích hợp pháp của tổ chức, cá nhân.",
    "Đặt dưới sự lãnh đạo của Đảng Cộng sản Việt Nam, sự quản lí thống nhất của Nhà nước; huy động sức mạnh tổng hợp của hệ thống chính trị và toàn dân tộc, lực lượng chuyên trách bảo vệ an ninh quốc gia làm nòng cốt.",
    "Chủ động phòng ngừa, đấu tranh làm thất bại mọi âm mưu và hoạt động xâm phạm an ninh quốc gia.",
    CA3PAT
  ], "D");
  Q(T, "Biện pháp bảo vệ an ninh quốc gia là gì?", [
    "Vận động quần chúng, pháp luật, ngoại giao, kinh tế, khoa học kỹ thuật, nghiệp vụ, vũ trang.",
    "Vận động quần chúng, pháp luật, ngoại giao, kinh tế, khoa học kỹ thuật, nghệ thuật quân sự, vũ trang.",
    "Vận động quần chúng, pháp luật, ngoại giao, kinh tế, kỹ thuật hình sự, gián điệp, vũ trang.",
    "Vận động quần chúng, pháp luật, ngoại giao, an ninh tư tưởng văn hóa, nghiệp vụ, vũ trang."
  ], "A");
  Q(T, "Lực lượng chuyên trách bảo vệ an ninh quốc gia là gì?", [
    "Quân đội, công an, dân quân tự vệ và bộ đội biên phòng.",
    "Quân đội, công an, bộ đội biên phòng và cảnh sát biển.",
    "Quân đội, công an, lực lượng dự bị động viên và cảnh sát biển.",
    "Quân đội, công an, bộ đội biên phòng và lực lượng an ninh quốc gia."
  ], "B");
  Q(T, "Nội dung bảo vệ an ninh quốc gia là gì?", [
    "Bảo vệ an ninh chính trị nội bộ.", "Bảo vệ đội ngũ cán bộ, các nhà khoa học.", "Bảo vệ vững chắc chủ quyền quốc gia.", "Bảo vệ bản sắc văn hóa dân tộc."
  ], "A");
  Q(T, "Đối tượng đấu tranh trong công tác bảo vệ an ninh quốc gia là gì?", [
    "Gián điệp, phản động.", "Các tổ chức phản động ở nước ngoài.", "Bọn lợi dụng dân tộc, tôn giáo và bọn cơ hội bất mãn.", CA3PAT
  ], "D");
  Q(T, "Nội dung giữ gìn trật tự an toàn xã hội là gì?", [
    "Đấu tranh có hiệu quả với phản động ở trong nước.",
    "Đấu tranh phòng chống tội phạm.",
    "Đấu tranh chống gián điệp nước ngoài.",
    "Đấu tranh với các đối tượng xâm phạm trật tự xã hội."
  ], "D");
  Q(T, "Quan điểm của Đảng và Nhà nước ta trong công tác bảo vệ an ninh quốc gia và giữ gìn trật tự an toàn xã hội?", [
    "Phát huy vai trò trách nhiệm của quần chúng nhân dân trong công tác bảo vệ an ninh quốc gia và giữ gìn trật tự an toàn xã hội.",
    "Phát huy vai trò tác dụng của hội đồng nhân dân và ủy ban nhân dân trong công tác bảo vệ an ninh quốc gia và trật tự an toàn xã hội.",
    "Phát huy sức mạnh tổng hợp của cả hệ thống chính trị đặt dưới sự lãnh đạo của Đảng, sự quản lý của Nhà nước, nhân dân làm chủ, công an là lực lượng nòng cốt trong sự nghiệp bảo vệ an ninh quốc gia và giữ gìn trật tự, an toàn xã hội.",
    "Phát huy trách nhiệm của các cơ quan nhà nước, các tổ chức đoàn thể trong công tác bảo vệ an ninh quốc gia và giữ gìn trật tự an toàn xã hội."
  ], "C");
  Q(T, "Đối tượng đấu tranh trong công tác giữ gìn trật tự an toàn xã hội là gì?", [
    "Các đối tượng xâm phạm trật tự xã hội.", "Các đối tượng xâm phạm trật tự quản lý kinh tế và chức vụ.", "Các đối tượng về ma túy.", CA3PAT
  ], "D");
  Q(T, "Lực lượng nòng cốt trong bảo vệ an ninh quốc gia và trật tự an toàn xã hội là lực lượng nào?", [
    "Bộ đội.", "Công an.", "Dân quân tự vệ.", "Cảnh sát biển."
  ], "B");
  Q(T, "Những khó khăn trong công tác bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội là gì?", [
    "Những yếu kém trong công tác xây dựng Đảng, xây dựng hệ thống chính trị, các vấn đề kinh tế, xã hội bức xúc, mâu thuẫn trong nội bộ nhân dân…",
    "Các thế lực thù địch đang dùng chiến lược “Diễn biến hòa bình”, bạo loạn lật đổ chống phá cách mạng nước ta.",
    "Hoạt động xâm hại độc lập, chủ quyền, toàn vẹn lãnh thổ nước ta vẫn sẽ tiếp diễn, đặc biệt trên Biển Đông.",
    CA3PAT
  ], "D");
  Q(T, "Trật tự an toàn xã hội là gì?", [
    "Trật tự, an toàn xã hội là trạng thái xã hội trong đó mọi người được sống bình yên trên các quy phạm pháp luật.",
    "Là trạng thái bình yên, trong đó mọi người được bình yên theo các quy định của pháp luật.",
    "Trật tự, an toàn xã hội là trạng thái xã hội bình yên, trong đó mọi người được sống bình yên trên cơ sở các quy phạm pháp luật.",
    "Là trạng thái xã hội không bình yên, trong đó mọi người được sống trên cơ sở các quy định của pháp luật."
  ], "C");
  Q(T, "Đấu tranh giữ gìn trật tự an toàn xã hội gồm những nội dung gì?", [
    "Chống tội phạm.", "Giữ gìn trật tự nơi công cộng.", "Bảo đảm trật tự an toàn giao thông.", CA3PAT
  ], "D");
  Q(T, "Quan điểm của Đảng và Nhà nước ta về đối tác?", [
    "Những ai chủ trương tôn trọng độc lập, chủ quyền, thiết lập và mở rộng quan hệ hữu nghị và hợp tác bình đẳng, cùng có lợi với Việt Nam.",
    "Những ai tôn trọng độc lập, thiết lập và mở rộng quan hệ hữu nghị và hợp tác bình đẳng, cùng có lợi với Việt Nam.",
    "Những ai chủ trương tôn trọng chủ quyền, thiết lập và mở rộng quan hệ hữu nghị và hợp tác bình đẳng với Việt Nam.",
    "Những ai chủ trương thiết lập và mở rộng quan hệ hữu nghị và hợp tác bình đẳng, cùng có lợi với Việt Nam."
  ], "A");
  Q(T, "Quan điểm của Đảng và Nhà nước ta về đối tượng?", [
    "Bất kể thế lực nào có âm mưu chống phá mục tiêu của nước ta trong sự nghiệp xây dựng và bảo vệ Tổ quốc.",
    "Bất kể thế lực nào có âm mưu và hành động chống phá mục tiêu của nước ta trong sự nghiệp xây dựng và bảo vệ Tổ quốc.",
    "Bất kể thế lực nào có hành động chống phá mục tiêu của nước ta trong sự nghiệp xây dựng và bảo vệ Tổ quốc.",
    "Bất kể thế lực nào có âm mưu và hành động chống phá mục tiêu của nước ta trong sự nghiệp bảo vệ Tổ quốc."
  ], "B");
  Q(T, "Tệ nạn xã hội là gì?", [
    "Là hiện tượng xã hội bao gồm những hành vi đúng chuẩn mực xã hội, có tính phổ biến ảnh hưởng tốt về đạo đức và gây hậu quả không nghiêm trọng trong đời sống cộng đồng.",
    "Là hiện tượng xã hội bao gồm những hành vi ít sai lệch chuẩn mực, có tính phổ biến chưa ảnh hưởng xấu về đạo đức và gây hậu quả nghiêm trọng trong đời sống cộng đồng.",
    "Là hiện tượng xã hội bao gồm những hành vi sai lệch chuẩn mực xã hội, có tính phổ biến ảnh hưởng xấu về đạo đức và gây hậu quả nghiêm trọng trong đời sống cộng đồng.",
    "Là hiện tượng xã hội những hành vi sai phạm chuẩn mực xã hội, có tính phổ biến ảnh hưởng xấu về đạo đức và gây hậu quả đặc biệt nghiêm trọng trong đời sống cộng đồng."
  ], "C");

  T = "ml";
  Q(T, "Theo quan điểm của chủ nghĩa Mác – Lênin, chiến tranh là gì?", [
    "Là hiện tượng chính trị xã hội có tính lịch sử.",
    "Là cuộc đấu tranh vũ trang có tổ chức giữa các giai cấp, nhà nước.",
    "Nhằm đạt mục đích chính trị nhất định.",
    "Cả A, B, C đều đúng."
  ], "D");
  Q(T, "Theo quan điểm của chủ nghĩa Mác – Lênin, nguyên nhân nào sinh ra chiến tranh?", [
    "Sự bùng nổ dân số.",
    "Chế độ tư hữu về tư liệu sản xuất và đối kháng giai cấp.",
    "Bản năng sinh vật của con người.",
    "Do định mệnh của loài người."
  ], "B");
  Q(T, "Theo quan điểm của chủ nghĩa Mác – Lênin, nguyên nhân nào sinh ra chiến tranh? (cách hỏi khác)", [
    "Sự bùng nổ dân số.",
    "Do định mệnh của loài người.",
    "Bản năng sinh vật của con người.",
    "Sự xuất hiện và tồn tại của giai cấp và đối kháng giai cấp."
  ], "D");
  Q(T, "Theo quan điểm của chủ nghĩa Mác – Lênin, có mấy nguồn gốc sinh ra chiến tranh?", ["2", "3", "4", "5"], "A");
  Q(T, "Theo quan điểm của chủ nghĩa Mác – Lênin, bản chất của chiến tranh là gì?", [
    "Là bạo lực của giai cấp cầm quyền.",
    "Là nhiệm vụ bảo vệ Tổ quốc.",
    "Là lực lượng nòng cốt cho toàn dân đánh giặc.",
    "Là sự tiếp tục của chính trị bằng những biện pháp khác (cụ thể là bằng bạo lực)."
  ], "D");
  Q(T, "Theo quan điểm của chủ nghĩa Mác – Lênin, quân đội là gì?", [
    "Là công cụ bạo lực của giai cấp cầm quyền.",
    "Là lực lượng duy nhất có nhiệm vụ bảo vệ Tổ quốc.",
    "Là một tập đoàn người vũ trang, có tổ chức do nhà nước xây dựng.",
    "Là lực lượng phòng thủ dân sự."
  ], "C");
  Q(T, "Theo quan điểm của chủ nghĩa Mác – Lênin, nguồn gốc ra đời của quân đội?", [
    "Sự bùng nổ dân số.",
    "Do xã hội có đối kháng giai cấp.",
    "Chế độ tư hữu về tư liệu sản xuất và sự phân chia xã hội thành giai cấp đối kháng.",
    "Do định mệnh của loài người."
  ], "C");
  Q(T, "Theo quan điểm của chủ nghĩa Mác – Lênin, bản chất giai cấp của quân đội?", [
    "Là công cụ bạo lực vũ trang của một giai cấp, nhà nước nhất định.",
    "Là lực lượng duy nhất có nhiệm vụ bảo vệ Tổ quốc.",
    "Là lực lượng nòng cốt cho toàn dân đánh giặc.",
    "Là lực lượng phòng thủ dân sự."
  ], "A");
  Q(T, "Hồ Chí Minh đã khái quát bản chất của chủ nghĩa đế quốc bằng hình ảnh gì?", [
    "Con bạch tuộc hút máu.", "Con voi biết hút máu.", "Con đỉa biết hút máu.", "Con đỉa hai vòi."
  ], "D");
  Q(T, "Hồ Chí Minh đã xác định tính chất xã hội của chiến tranh như thế nào?", [
    "Chiến tranh chống xâm lược là chính nghĩa, chiến tranh xâm lược là phi nghĩa.",
    "Chiến tranh chống bạo lực cách mạng.",
    "Chiến tranh chống bạo lực phản cách mạng.",
    "Là chiến tranh toàn dân, lực lượng vũ trang là nòng cốt."
  ], "A");
  Q(T, "Tư tưởng Hồ Chí Minh về chiến tranh giải phóng dân tộc của nhân dân ta là?", [
    "Chiến tranh chống xâm lược là chính nghĩa.",
    "Chiến tranh nhân dân dưới sự lãnh đạo của Đảng Cộng sản Việt Nam.",
    "Cuộc chiến tranh chống bạo lực phản cách mạng.",
    "Cuộc chiến tranh toàn dân, lực lượng vũ trang là nòng cốt."
  ], "B");
  Q(T, "Tư tưởng Hồ Chí Minh về quá trình xây dựng, chiến đấu và trưởng thành của Quân đội ta luôn luôn gắn liền với?", [
    "Chiến tranh chống xâm lược, dưới sự lãnh đạo của Đảng Cộng sản Việt Nam.",
    "Chiến tranh nhân dân dưới sự lãnh đạo của Đảng Cộng sản Việt Nam.",
    "Phong trào cách mạng của quần chúng, với các cuộc chiến tranh giải phóng dân tộc, bảo vệ Tổ quốc XHCN.",
    "Cuộc chiến tranh nhân dân, toàn dân, toàn diện."
  ], "C");
  Q(T, "Tư tưởng Hồ Chí Minh về bản chất của Quân đội nhân dân Việt Nam?", [
    "Quân đội nhân dân Việt Nam mang bản chất của các tầng lớp nhân dân Việt Nam.",
    "Quân đội nhân dân Việt Nam mang bản chất của nhân dân lao động Việt Nam.",
    "Quân đội nhân dân Việt Nam mang bản chất của đội ngũ trí thức Việt Nam.",
    "Quân đội nhân dân Việt Nam mang bản chất của giai cấp công nhân Việt Nam."
  ], "D");
  Q(T, "Theo quan điểm của chủ nghĩa Mác – Lênin về bảo vệ Tổ quốc XHCN?", [
    "Bảo vệ Tổ quốc XHCN là một tất yếu khách quan.",
    "Bảo vệ Tổ quốc XHCN là nghĩa vụ, trách nhiệm của toàn dân tộc, toàn thể giai cấp công nhân và nhân dân lao động.",
    "Bảo vệ Tổ quốc XHCN, phải thường xuyên tăng cường tiềm lực quốc phòng gắn với phát triển kinh tế, xã hội.",
    "Cả ý A, B, C đều đúng."
  ], "D");
  Q(T, "Tư tưởng Hồ Chí Minh về bảo vệ Tổ quốc XHCN?", [
    "Mục tiêu bảo vệ Tổ quốc là độc lập dân tộc và CNXH, là nghĩa vụ và trách nhiệm của mọi công dân.",
    "Sức mạnh bảo vệ Tổ quốc là sức mạnh tổng hợp của cả dân tộc, cả nước, kết hợp với sức mạnh thời đại.",
    "Đảng Cộng sản Việt Nam lãnh đạo sự nghiệp bảo vệ Tổ quốc Việt Nam XHCN.",
    "Cả ý A, B, C đều đúng."
  ], "D");
  Q(T, "Sinh viên có mấy trách nhiệm trong học tập và sau khi hoàn thành khóa học Giáo dục QP-AN?", ["3", "5", "6", "7"], "C");
  Q(T, "Chọn câu trả lời SAI. Tư tưởng Hồ Chí Minh về bảo vệ Tổ quốc XHCN?", [
    "Bảo vệ Tổ quốc là tất yếu khách quan.",
    "Mục tiêu là bảo vệ độc lập dân tộc và CNXH.",
    "Bảo vệ Tổ quốc là trách nhiệm của quân đội và công an.",
    "Sức mạnh bảo vệ Tổ quốc là sức mạnh tổng hợp của cả dân tộc, cả nước, kết hợp với sức mạnh thời đại."
  ], "C");
  Q(T, "Tư tưởng Hồ Chí Minh về mục tiêu bảo vệ Tổ quốc là của ai?", [
    "Là nghĩa vụ và trách nhiệm của mọi công dân.",
    "Là của Quân đội nhân dân và Công an nhân dân.",
    "Là của lực lượng vũ trang nhân dân.",
    "Là của dân quân tự vệ và dự bị động viên trên cả nước."
  ], "A");
  Q(T, "Câu nói “Các vua Hùng đã có công dựng nước, Bác cháu ta phải cùng nhau giữ lấy nước” là của ai, nói vào thời gian nào?", [
    "Của Chủ tịch Hồ Chí Minh, nói vào ngày 19/12/1947.",
    "Của Chủ tịch Tôn Đức Thắng, nói vào ngày 19/12/1946.",
    "Của Chủ tịch Hồ Chí Minh, nói vào ngày 19/12/1946.",
    "Của Chủ tịch Tôn Đức Thắng, nói vào ngày 19/12/1947."
  ], "C", "Đáp án theo đề gốc. Lưu ý: theo tư liệu lịch sử, Bác Hồ nói câu này ngày 19/9/1954 tại Đền Hùng khi gặp cán bộ, chiến sĩ Đại đoàn Quân Tiên Phong.");
  Q(T, "Vai trò lãnh đạo trong bảo vệ Tổ quốc xã hội chủ nghĩa thuộc về tổ chức nào?", [
    "Các đoàn thể, các tổ chức chính trị xã hội.", "Quần chúng nhân dân.", "Đảng Cộng sản Việt Nam.", "Hệ thống chính trị."
  ], "C");

  // Each học phần file adds its topics (tagged with the module id) and questions to the shared bank.
  var D = window.QPAN_DATA || (window.QPAN_DATA = { topics: [], bank: [] });
  TOPICS.forEach(function (t) { t.module = "hp1"; D.topics.push(t); });
  BANK.forEach(function (x) { D.bank.push(x); });
})();
