/*
 * Cẩm nang học Học phần I: cách học, gợi ý theo dạng câu hỏi, khung nhớ từng chủ đề và bảng số liệu.
 * Mọi khung nhớ đều rút từ đáp án gốc của đề (js/questions.js). Sửa đáp án ở đó thì sửa cả ở đây.
 * Học phần khác: thêm khoá chủ đề mới vào topics (id trùng với id chủ đề trong ngân hàng).
 */
window.QPAN_GUIDE = {
  /* Cách học: viết cho người học, không phải mẹo đoán đáp án. */
  method: [
    { icon: "book", t: "Hiểu câu chuyện trước, thuộc chữ sau",
      d: "Mỗi chủ đề trả lời một câu hỏi lớn, ví dụ “Ai bảo vệ Tổ quốc, bằng cách nào?”. Đọc phần “Ý chính” của chủ đề trước khi làm câu. Khi đã hiểu vì sao, chữ trong đáp án sẽ tự có nghĩa." },
    { icon: "layers", t: "Học theo bộ, một bộ dùng cho nhiều câu",
      d: "Rất nhiều đáp án là một danh sách: 4 tiềm lực, 3 chức năng, 4 vùng lãnh thổ… Thuộc một bộ là trả lời được 3–5 câu khác nhau. Hãy tự đếm tên từng phần trên đầu ngón tay." },
    { icon: "scan", t: "Gạch chân chữ hỏi trước khi nhìn đáp án",
      d: "Câu hỏi “vị trí”, “nhiệm vụ”, “nội dung” hay “giải pháp” có kiểu trả lời rất khác nhau. Chế độ Học thông minh có nút “Gợi ý cách nghĩ” giải thích từng dạng." },
    { icon: "scale", t: "Đừng tin mẹo “chọn Cả 3” hay “chọn câu dài nhất”",
      d: "Trong 223 câu, chỉ khoảng 15% đáp án là “Cả…”, và đáp án dài nhất chỉ đúng khoảng một nửa. Đề hay đánh tráo một chữ (“có thể huy động” thành “đã huy động”). Muốn chắc điểm, hãy đọc kỹ từng phương án." },
    { icon: "help", t: "Tự hỏi “Vì sao?” sau mỗi câu sai",
      d: "Đọc phần Lời giải và nói lại bằng lời của mình trong một câu. Câu nào chọn “Chắc chắn” mà vẫn sai là kiến thức bị nhớ nhầm. Ưu tiên ôn những câu này trong Sổ câu sai." },
    { icon: "clock", t: "15 phút mỗi ngày tốt hơn 2 tiếng một lần",
      d: "Học thông minh tự hẹn lại câu đúng sau 1, 3, 7, 14 ngày, vì não nhớ lâu khi được nhắc đúng lúc sắp quên. Mỗi ngày làm hết các câu “đến hạn” là đủ." },
    { icon: "shuffle", t: "Trộn chủ đề khi đã quen",
      d: "Học từng chủ đề cho chắc, rồi chuyển sang “Tất cả chủ đề”. Khi các chủ đề trộn lẫn, bạn buộc phải nhận ra câu hỏi thuộc phần nào, giống hệt lúc đi thi." }
  ],

  /* Gợi ý cách nghĩ theo dạng câu hỏi: chỉ hướng tư duy, không lộ đáp án. Xét theo thứ tự, gặp dạng đầu tiên là dừng. */
  qtypes: [
    { id: "neg", re: "trả lời SAI|ý SAI|phương án SAI|câu SAI|KHÔNG đúng|không phải là", t: "Câu hỏi ngược: tìm ý SAI",
      d: "Đánh dấu đúng hoặc sai cho từng phương án. Ý sai thường đi ngược ba trục xuyên suốt môn học: việc của toàn dân, Đảng lãnh đạo, sức mạnh tổng hợp." },
    { id: "fill", re: "Điền vào", t: "Điền vào chỗ trống",
      d: "Ghép từng phương án vào rồi đọc cả câu như một câu văn kiện. Chữ đúng thường là một khái niệm then chốt của chủ đề, không phải từ mô tả chung chung." },
    { id: "num", re: "mấy |bao nhiêu|có mấy", t: "Hỏi con số",
      d: "Đừng học số trơn. Hãy kể tên từng phần (ví dụ các vùng, các bộ phận, các thành phần) rồi đếm. Kể đủ tên là ra số. Các mốc khó nhớ có trong Bảng số liệu của Cẩm nang." },
    { id: "date", re: "ngày nào|năm nào|thời gian nào|vào năm", t: "Hỏi mốc thời gian",
      d: "Gắn mốc với một sự kiện bạn đã biết: ngày truyền thống, ngày ban hành luật hay một trận đánh. Mốc gắn với câu chuyện sẽ nhớ lâu hơn mốc đứng một mình." },
    { id: "thanhphan", re: "bao gồm|gồm:|gồm có|gồm\\?|gồm những|tổ chức thành|cấu thành|tập trung ở|trên các lĩnh vực", t: "Hỏi GỒM NHỮNG GÌ",
      d: "Đây là câu hỏi danh sách. Kể tên đủ từng phần trong khung nhớ của chủ đề, rồi so với từng phương án. Phương án đúng phải đủ phần, không thừa, không thiếu." },
    { id: "quyetdinh", re: "quyết định|quan trọng nhất|hàng đầu|chủ đạo|xuyên suốt|cơ bản nhất", t: "Hỏi CÁI QUAN TRỌNG NHẤT",
      d: "Câu hỏi chỉ cần một yếu tố đứng đầu. Các phương án khác có thể cũng đúng nhưng chỉ là phần phụ. Hãy tự hỏi: bỏ yếu tố nào đi thì những cái còn lại không đứng vững?" },
    { id: "phuonghuong", re: "phương hướng", t: "Hỏi PHƯƠNG HƯỚNG",
      d: "Phương hướng là đích cần đạt, thường là một chuỗi tính từ theo thứ tự cố định và có mốc năm của văn kiện. Nhớ đúng thứ tự và mốc. Đề hay bỏ bớt hoặc tráo một tính từ." },
    { id: "vitri", re: "vị trí", t: "Hỏi VỊ TRÍ",
      d: "Đáp án thường là một cặp từ đánh giá mức độ, như “quan trọng, then chốt”, “chiến lược, nền tảng”, “trọng yếu, thường xuyên”. Đề hay tráo cặp từ giữa các chủ thể, nên hãy nhớ cặp nào đi với chủ thể nào." },
    { id: "vaitro", re: "vai trò", t: "Hỏi VAI TRÒ",
      d: "Nghĩ xem chủ thể này đóng góp gì cho cái lớn hơn: lãnh đạo, quản lý, nòng cốt, lực lượng đầu tiên hay động lực. Mỗi chủ thể có một vai riêng." },
    { id: "nhiemvu", re: "nhiệm vụ", t: "Hỏi NHIỆM VỤ",
      d: "Nhiệm vụ là chuỗi việc phải làm, thường là các động từ nối nhau (phòng ngừa → phát hiện → ngăn chặn → đấu tranh). Phương án thiếu một mắt xích hoặc đảo chủ thể thường là bẫy." },
    { id: "mucdich", re: "mục đích|mục tiêu|nhằm", t: "Hỏi MỤC ĐÍCH, MỤC TIÊU",
      d: "Tự hỏi “làm vậy để cuối cùng được gì?”. Mục đích là kết quả hướng tới, không phải cách làm. Phương án mô tả cách làm thường là bẫy." },
    { id: "bienphap", re: "biện pháp|giải pháp|phương pháp", t: "Hỏi BIỆN PHÁP, GIẢI PHÁP",
      d: "Đây là câu hỏi “làm bằng cách nào”. Đáp án hay mở đầu bằng động từ hành động: tăng cường, xây dựng, bồi dưỡng, thường xuyên… Đừng nhầm với NỘI DUNG (làm những việc gì)." },
    { id: "noidung", re: "nội dung", t: "Hỏi NỘI DUNG",
      d: "Nội dung là “phải làm những việc gì”. Nếu mọi phương án đều là việc đúng của cùng chủ đề, hãy kiểm tra từng cái rồi mới chọn “Cả…”. Chỉ cần một phương án sai thì không được chọn gộp." },
    { id: "dacdiem", re: "đặc điểm|đặc trưng", t: "Hỏi ĐẶC ĐIỂM, ĐẶC TRƯNG",
      d: "Tìm nét riêng giúp phân biệt nó với cái khác. Hỏi “điều gì làm nó khác?” thay vì “điều gì đúng về nó?”." },
    { id: "tinhchat", re: "tính chất", t: "Hỏi TÍNH CHẤT",
      d: "Một cụm ngắn mô tả bản tính, như chính nghĩa, toàn dân hay xã hội sâu sắc. Đọc kỹ chữ nhấn mạnh trong cụm đó." },
    { id: "banchat", re: "bản chất", t: "Hỏi BẢN CHẤT",
      d: "Trả lời câu “thực ra nó là gì, thuộc về ai”. Bản chất nằm ở cái gốc bên trong, không phải hình thức bên ngoài." },
    { id: "nguongoc", re: "nguồn gốc|nguyên nhân|sinh ra", t: "Hỏi NGUỒN GỐC, NGUYÊN NHÂN",
      d: "Đi tìm gốc rễ sâu nhất, không dừng ở biểu hiện bên ngoài. Với câu hỏi theo Mác – Lênin, gốc rễ nằm ở điều kiện vật chất của xã hội, không ở ý muốn của một cá nhân." },
    { id: "quandiem", re: "quan điểm|tư tưởng|nguyên tắc|phương châm|kế sách", t: "Hỏi QUAN ĐIỂM, TƯ TƯỞNG, NGUYÊN TẮC",
      d: "Xem ai là người phát biểu (Mác – Lênin, Hồ Chí Minh hay Đảng). Ý đúng luôn khớp ba trục: toàn dân, Đảng lãnh đạo, sức mạnh tổng hợp. Ý thu hẹp vào “chỉ quân đội” hay “chỉ công an” thường sai." },
    { id: "who", re: "lực lượng nào|của ai|là ai|do ai|tổ chức nào|cơ quan|trách nhiệm", t: "Hỏi AI, LỰC LƯỢNG NÀO",
      d: "Nhớ bảng phân vai: Đảng LÃNH ĐẠO, Nhà nước QUẢN LÝ, Công an hoặc LLVT làm NÒNG CỐT, nhân dân là lực lượng đông đảo và là chủ thể. Đề hay tráo hai vai này với nhau." },
    { id: "concept", re: "là gì|thế nào là|là:", t: "Hỏi ĐỊNH NGHĨA",
      d: "Tìm phương án có đủ mọi “chữ khoá” của khái niệm. Bẫy hay gặp: thiếu một vế, thu hẹp phạm vi, hoặc đổi một chữ (“có thể” thành “đã”, “và” thành “hoặc”)." }
  ],
  fallback: { t: "Đọc chậm câu hỏi",
    d: "Gạch chân chữ hỏi trong đầu: hỏi về ai, làm gì, để làm gì. Sau đó loại phương án sai rõ nhất trước, rồi so hai phương án còn lại theo từng chữ." },

  /* Bảng số liệu: các con số và mốc trong đề. */
  numbers: [
    { v: "4", d: "Học phần GDQP-AN theo Thông tư 05/2020/TT-BGDĐT (18/3/2020)", topic: "nm" },
    { v: "≥ 5 · ≥ 80%", d: "Điều kiện dự thi: mỗi bài kiểm tra từ 5 điểm, có mặt từ 80% thời gian", topic: "nm" },
    { v: "2007", d: "Chỉ thị 12-CT/TW (03/5) và Nghị định 116/2007/NĐ-CP (10/7) về giáo dục QP-AN", topic: "qp" },
    { v: "2", d: "Nguồn gốc chiến tranh: kinh tế (tư hữu) và xã hội (giai cấp đối kháng)", topic: "ml" },
    { v: "19/12/1946", d: "Lời Bác: “Các vua Hùng đã có công dựng nước, Bác cháu ta phải cùng nhau giữ lấy nước”", topic: "ml" },
    { v: "6", d: "Trách nhiệm của sinh viên khi học GDQP-AN", topic: "ml" },
    { v: "3", d: "Tính chất của chiến tranh nhân dân bảo vệ Tổ quốc", topic: "cd4" },
    { v: "6", d: "Quan điểm của Đảng về chiến tranh nhân dân", topic: "cd4" },
    { v: "4", d: "Đặc điểm liên quan đến xây dựng LLVT nhân dân", topic: "cd5" },
    { v: "3", d: "Chức năng của Quân đội: chiến đấu, công tác, lao động sản xuất", topic: "cd5" },
    { v: "2025 · 2030", d: "LLVT: 2025 cơ bản tinh, gọn, mạnh; từ 2030 Quân đội và Công an hiện đại", topic: "cd5" },
    { v: "938", d: "Ngô Quyền thắng trên sông Bạch Đằng, chấm dứt hơn nghìn năm Bắc thuộc", topic: "cd7" },
    { v: "3", d: "Yếu tố cấu thành quốc gia: lãnh thổ, dân cư, nhà nước", topic: "cd8" },
    { v: "4", d: "Vùng lãnh thổ: đất liền, nước, lòng đất, vùng trời", topic: "cd8" },
    { v: "4", d: "Bộ phận biên giới: đất liền, biển, lòng đất, trên không", topic: "cd8" },
    { v: "3", d: "Khu vực biên giới: đất liền, biển, trên không", topic: "cd8" },
    { v: "10 km", d: "Chiều rộng khu vực biên giới trên không", topic: "cd8" },
    { v: "12 hải lý", d: "Lãnh hải, tính từ đường cơ sở", topic: "cd8" },
    { v: "200 hải lý", d: "Vùng đặc quyền kinh tế", topic: "cd8" },
    { v: "2002", d: "DOC: Tuyên bố về cách ứng xử của các bên ở Biển Đông", topic: "cd8" },
    { v: "2003", d: "Luật Biên giới quốc gia", topic: "cd8" },
    { v: "18–45 · 18–40", d: "Tuổi tham gia DQTV: nam đủ 18 đến hết 45, nữ đủ 18 đến hết 40", topic: "cd9" },
    { v: "2 năm", d: "Thời hạn phục vụ của dân quân thường trực", topic: "cd9" },
    { v: "5", d: "Thành phần DQTV: tại chỗ, cơ động, thường trực, biển, phòng không – pháo binh", topic: "cd9" },
    { v: "28/3", d: "Ngày truyền thống Dân quân tự vệ", topic: "cd9" },
    { v: "22/12/1944", d: "Ngày truyền thống Quân đội nhân dân Việt Nam", topic: "cd9" },
    { v: "1989", d: "Năm lấy ngày 22/12 làm Ngày hội Quốc phòng toàn dân", topic: "cd9" }
  ],

  /* Theo chủ đề: core = ý chính bằng lời thường, frames = khung nhớ, confuse = cặp dễ nhầm. */
  topics: {
    nm: {
      core: "Phần mở đầu cho biết môn học là gì, học để làm gì và học thế nào. Câu hỏi ở đây ngắn, chủ yếu kiểm tra vài chữ khoá và con số.",
      frames: [
        { t: "Vị trí môn học", d: "ĐIỀU KIỆN và BẮT BUỘC, thuộc khối môn học chung." },
        { t: "Phương pháp luận", d: "Học thuyết Mác – Lênin và tư tưởng Hồ Chí Minh. Ba quan điểm tiếp cận: hệ thống, lịch sử – logic, thực tiễn." },
        { t: "Mục tiêu", d: "Hình thành, bồi dưỡng nhân cách, phẩm chất, năng lực công dân để xây dựng và bảo vệ Tổ quốc." }
      ],
      confuse: [
        { a: "Phương pháp luận (học thuyết)", b: "Quan điểm tiếp cận (hệ thống, lịch sử – logic, thực tiễn)", tip: "Phương pháp luận là cái nền chung nhất. Quan điểm tiếp cận là cách nhìn khi nghiên cứu." }
      ]
    },
    qp: {
      core: "Nền quốc phòng toàn dân, an ninh nhân dân là sức mạnh của cả nước, không riêng quân đội hay công an. Mục đích duy nhất là tự vệ chính đáng. Muốn mạnh thì phải xây đủ “tiềm lực” (sức mạnh tiềm ẩn) và “thế trận” (cách bố trí sức mạnh đó).",
      frames: [
        { t: "Nền tảng", d: "Nhân lực, vật lực, tinh thần. Tính chất: toàn dân, toàn diện, độc lập, tự chủ, tự cường." },
        { t: "4 tiềm lực", d: "Chính trị tinh thần, kinh tế, khoa học công nghệ, quân sự an ninh. Mẹo nhớ: “Chính – Kinh – Khoa – Quân”." },
        { t: "Tiềm lực là gì", d: "Là khả năng CÓ THỂ HUY ĐỘNG (hoặc khai thác) để tạo sức mạnh. Đề hay đổi thành “đã huy động”." },
        { t: "Lực lượng QP-AN", d: "Con người, tổ chức, cơ sở vật chất và tài chính. Gồm lực lượng chính trị và lực lượng vũ trang." },
        { t: "3 biện pháp chính", d: "Thường xuyên giáo dục QP-AN; Đảng lãnh đạo, Nhà nước quản lý, dân thực hiện; nâng cao ý thức công dân của sinh viên." },
        { t: "Bẫy “Cả 3 đáp án trên”", d: "Hơn nửa cả khóa sai ở đây. CHỌN CẢ 3: an ninh nhân dân là gì; sức mạnh tổng hợp; nội dung bảo vệ độc lập, chủ quyền; bảo vệ Đảng, Nhà nước, chế độ; giữ ổn định chính trị; nội dung tiềm lực chính trị tinh thần; nội dung thế trận. CHỈ MỘT Ý: nền QPTD là gì; mục đích duy nhất; bảo vệ lợi ích quốc gia dân tộc; bảo vệ nền văn hóa; khái niệm và nội dung tiềm lực kinh tế; tiềm lực KH-CN; cả 3 câu biện pháp chính." }
      ],
      confuse: [
        { a: "QPTD–ANND: QUAN TRỌNG, THEN CHỐT", b: "Bảo vệ Tổ quốc: TRỌNG YẾU, THƯỜNG XUYÊN", tip: "Xây dựng nền QP là then chốt. Nhiệm vụ bảo vệ Tổ quốc là trọng yếu, làm thường xuyên." },
        { a: "Tiềm lực (sức mạnh có thể huy động)", b: "Thế trận (cách tổ chức, bố trí sức mạnh)", tip: "Tiềm lực là có gì. Thế trận là đặt ở đâu, xếp thế nào." },
        { a: "Bảo vệ độc lập, Đảng – chế độ, ổn định chính trị: CẢ 3", b: "Bảo vệ lợi ích quốc gia dân tộc, nền văn hóa: MỘT Ý", tip: "Lợi ích quốc gia: chọn ý “vị thế, uy tín… kiên quyết đấu tranh”, vì “bảo vệ tổ chức Đảng, chính quyền” thuộc câu bảo vệ chế độ." },
        { a: "Tiềm lực chính trị tinh thần (nội dung): CẢ 3", b: "Tiềm lực kinh tế, KH-CN: MỘT Ý", tip: "Kinh tế: “có kế hoạch chuyển sản xuất từ thời bình sang thời chiến”. KH-CN: “huy động TỔNG LỰC, KH quân sự làm NÒNG CỐT”. Khái niệm tiềm lực: “CÓ THỂ huy động”, không có “quân sự, vũ khí”." },
        { a: "Biện pháp chính (không ghi chú): giáo dục QP-AN", b: "(về lãnh đạo, quản lý): Đảng lãnh đạo · (về ý thức công dân): ý thức sinh viên", tip: "Ba câu biện pháp chính hỏi tách từng vế, nên không bao giờ chọn “Cả 3”." }
      ]
    },
    pt: {
      core: "Phong trào toàn dân bảo vệ an ninh Tổ quốc dựa trên một ý: nhân dân là tai mắt và là sức mạnh lớn nhất để giữ an ninh. Công an là nòng cốt hướng dẫn, nhưng chính người dân mới phát hiện và ngăn chặn được tội phạm.",
      frames: [
        { t: "Nhân dân là gì", d: "Lực lượng, nền tảng, động lực của bảo vệ an ninh. Vai trò: phát hiện, khắc phục, hỗ trợ." },
        { t: "Nhiệm vụ", d: "Phòng ngừa, phát hiện, ngăn chặn, đấu tranh với tội phạm. Hãy nhớ đủ bốn động từ theo thứ tự." },
        { t: "Hình thức và tính chất", d: "Tự giác CÓ TỔ CHỨC. Tính xã hội sâu sắc. Đối tượng tham gia đa dạng, mọi tầng lớp." },
        { t: "Nòng cốt", d: "Công an nhân dân vận động, hướng dẫn quần chúng." },
        { t: "Hàng đầu", d: "Nội dung hàng đầu của phong trào là vận động toàn dân phòng chống tội phạm. Trong công tác xây dựng phong trào, hàng đầu là giáo dục cảnh giác cách mạng." }
      ],
      confuse: [
        { a: "Trong sự nghiệp cách mạng: QUAN TRỌNG, KHÔNG THỂ THIẾU", b: "Trong bảo vệ ANQG, TTATXH: CHIẾN LƯỢC, NỀN TẢNG CƠ BẢN", tip: "Câu hỏi nhắc tới phạm vi nào thì chọn cặp từ của phạm vi đó." },
        { a: "Với ý thức tự giác: ĐỘNG LỰC QUAN TRỌNG", b: "Với nghiệp vụ: triển khai SÂU RỘNG", tip: "Đọc kỹ đối tượng mà phong trào tác động tới." }
      ]
    },
    an: {
      core: "Chủ đề này tách hai việc: an ninh quốc gia (giữ chế độ, Nhà nước, lãnh thổ) và trật tự an toàn xã hội (giữ cuộc sống bình yên theo pháp luật). Mỗi việc có đối tượng đấu tranh riêng. Công an là nòng cốt của cả hai.",
      frames: [
        { t: "Bảo vệ ANQG", d: "Phòng ngừa, phát hiện, ngăn chặn, đấu tranh làm thất bại các hoạt động xâm hại." },
        { t: "7 biện pháp", d: "Vận động quần chúng, pháp luật, ngoại giao, kinh tế, khoa học kỹ thuật, nghiệp vụ, vũ trang. Mẹo nhớ: “Dân – Luật – Ngoại – Kinh – Khoa – Nghiệp – Vũ”." },
        { t: "Chuyên trách", d: "Quân đội, công an, bộ đội biên phòng, cảnh sát biển." },
        { t: "Quan điểm chung", d: "Sức mạnh tổng hợp cả hệ thống chính trị: Đảng lãnh đạo, Nhà nước quản lý, nhân dân làm chủ, công an nòng cốt." },
        { t: "Đối tác và đối tượng", d: "Đối tác là ai tôn trọng độc lập, chủ quyền và hợp tác cùng có lợi. Đối tượng là thế lực có âm mưu VÀ hành động chống phá." }
      ],
      confuse: [
        { a: "Đối tượng ANQG: gián điệp, phản động, kẻ lợi dụng", b: "Đối tượng TTATXH: tội phạm xã hội, kinh tế – chức vụ, ma túy", tip: "ANQG chống kẻ phá chế độ. TTATXH chống kẻ phá cuộc sống bình yên." },
        { a: "ANQG: chế độ, Nhà nước ổn định; lãnh thổ bất khả xâm phạm", b: "TTATXH: xã hội bình yên trên cơ sở quy phạm pháp luật", tip: "Một bên là quốc gia, một bên là đời sống thường ngày." }
      ]
    },
    ml: {
      core: "Đây là phần lý luận gốc: chiến tranh từ đâu ra, quân đội là gì, và vì sao bảo vệ Tổ quốc là việc của mọi người. Hiểu chuỗi “tư hữu → giai cấp → nhà nước → chiến tranh và quân đội” là trả lời được phần lớn câu hỏi.",
      frames: [
        { t: "Chiến tranh", d: "Hiện tượng lịch sử, đấu tranh vũ trang có tổ chức, vì mục đích chính trị. Bản chất: chính trị được tiếp tục bằng bạo lực." },
        { t: "Gốc rễ", d: "Hai nguồn gốc: kinh tế (chế độ tư hữu) và xã hội (giai cấp đối kháng). Quân đội ra đời từ cùng gốc đó." },
        { t: "Quân đội", d: "Tập đoàn người vũ trang, có tổ chức, do nhà nước xây dựng. Là công cụ bạo lực của giai cấp lập ra nó." },
        { t: "Hồ Chí Minh", d: "Đế quốc như “con đỉa hai vòi”. Chống xâm lược là chính nghĩa. Quân đội ta mang bản chất giai cấp công nhân và lớn lên từ phong trào quần chúng." },
        { t: "Bảo vệ Tổ quốc", d: "Là nghĩa vụ, trách nhiệm của MỌI công dân, dưới sự lãnh đạo của Đảng." }
      ],
      confuse: [
        { a: "Bảo vệ Tổ quốc là việc của mọi công dân", b: "“Chỉ của quân đội và công an”", tip: "Ý thứ hai là ý SAI kinh điển trong câu hỏi ngược." }
      ]
    },
    cd4: {
      core: "Chiến tranh nhân dân là cả nước đánh giặc, lấy LLVT ba thứ quân làm nòng cốt. Ta mạnh vì chính nghĩa và lòng dân. Địch mạnh về tiềm lực nhưng yếu ở chỗ cuộc chiến của chúng phi nghĩa.",
      frames: [
        { t: "Lực lượng", d: "Toàn dân, lấy LLVT ba thứ quân làm nòng cốt. Tổ chức thành lực lượng quần chúng rộng rãi và lực lượng quân sự." },
        { t: "3 tính chất", d: "Chính nghĩa; toàn dân, toàn diện; hiện đại." },
        { t: "Quyết định", d: "Mặt trận quân sự quyết định trong chiến tranh. Trên chiến trường, con người và vũ khí quyết định, trong đó con người quyết định nhất." },
        { t: "Mạnh, yếu của địch", d: "Mạnh: tiềm lực kinh tế, quân sự, khoa học quân sự lớn. Yếu cơ bản: chiến tranh phi nghĩa, bị loài người phản đối." }
      ],
      confuse: [
        { a: "Mặt trận quân sự: QUYẾT ĐỊNH", b: "Chính trị: CƠ SỞ tạo sức mạnh quân sự (Chuyên đề 7)", tip: "Quyết định thắng thua là quân sự, còn nền móng của sức mạnh là chính trị." }
      ]
    },
    cd5: {
      core: "Lực lượng vũ trang là nòng cốt của quốc phòng toàn dân. Ý xuyên suốt: Đảng lãnh đạo tuyệt đối, trực tiếp về mọi mặt, lấy chất lượng làm chính và chính trị làm cơ sở. Phần còn lại là các mốc phương hướng.",
      frames: [
        { t: "LLVT là gì", d: "Các tổ chức vũ trang và bán vũ trang của nhân dân. Vị trí: nòng cốt của quốc phòng toàn dân và chiến tranh nhân dân." },
        { t: "Nguyên tắc lãnh đạo", d: "Đảng lãnh đạo TUYỆT ĐỐI, TRỰC TIẾP, VỀ MỌI MẶT. Nhà nước quản lý. Đây là vấn đề quan trọng nhất." },
        { t: "Phương hướng Quân đội", d: "Cách mạng, chính quy, tinh nhuệ, từng bước hiện đại. Trong đó, CÁCH MẠNG là nội dung hàng đầu." },
        { t: "Chức năng", d: "Chiến đấu, công tác, lao động sản xuất." },
        { t: "Sức mạnh", d: "Chính trị tinh thần quyết định sức mạnh LLVT. Tinh nhuệ trên ba mặt: chính trị, tổ chức, kỹ chiến thuật." }
      ],
      confuse: [
        { a: "Đảng: LÃNH ĐẠO", b: "Nhà nước: QUẢN LÝ", tip: "Câu hỏi có chữ “quản lý” thì chọn Nhà nước, có chữ “lãnh đạo” thì chọn Đảng." },
        { a: "Chất lượng là CHÍNH", b: "Chính trị là CƠ SỞ", tip: "Hai vế hay bị đảo cho nhau, hãy đọc chậm." }
      ]
    },
    cd6: {
      core: "Kinh tế và quốc phòng phải đi cùng nhau: kinh tế, xét đến cùng, quyết định quốc phòng; quốc phòng giữ môi trường để kinh tế phát triển. Câu hỏi ở đây thường bắt bạn phân biệt NỘI DUNG kết hợp với GIẢI PHÁP thực hiện.",
      frames: [
        { t: "Quy luật", d: "Kết hợp kinh tế với quốc phòng là quy luật của MỌI quốc gia độc lập, chủ quyền. Thực chất là thực hiện hai nhiệm vụ chiến lược: xây dựng và bảo vệ Tổ quốc." },
        { t: "Nội dung và giải pháp", d: "Nội dung thường bắt đầu bằng “kết hợp trong…” (chiến lược, vùng lãnh thổ, các ngành). Giải pháp bắt đầu bằng “xây dựng, tăng cường, bồi dưỡng”." },
        { t: "Lưỡng dụng", d: "Mọi công trình phải dùng được cho cả dân sự lẫn quốc phòng. Bố trí phân tán để thời bình dễ quản lý, thời chiến giảm thiệt hại." },
        { t: "Theo vùng", d: "Kinh tế trọng điểm: đông dân, đô thị, khu công nghiệp. Vùng núi, biên giới: dân tộc ít người, dân thưa, còn khó khăn. Nông thôn: “thế trận lòng dân”." }
      ],
      confuse: [
        { a: "NỘI DUNG: “Kết hợp trong…”", b: "GIẢI PHÁP: “Xây dựng chiến lược / Tăng cường lãnh đạo / Bồi dưỡng kiến thức”", tip: "Đây là cặp dễ nhầm nhất của chuyên đề. Nhìn chữ đầu của phương án." },
        { a: "Chống Pháp: vừa kháng chiến, vừa kiến quốc", b: "Đại hội XIII: kết hợp trên từng vùng lãnh thổ, biên giới, biển đảo", tip: "Câu hỏi nhắc tới thời kỳ nào thì chọn phương châm của thời kỳ đó." }
      ]
    },
    cd7: {
      core: "Nghệ thuật quân sự Việt Nam là cách một nước nhỏ thắng kẻ thù lớn: toàn dân đánh giặc, chủ động tiến công, biết dùng mưu và địa hình. Hãy học qua các câu chuyện lịch sử: mỗi trận đánh gắn với một bài học.",
      frames: [
        { t: "Quy luật dân tộc", d: "Dựng nước đi đôi với giữ nước. Ta luôn bị nhòm ngó vì có vị trí chiến lược, làm đầu cầu bành trướng Đông Nam Á." },
        { t: "Câu chuyện lịch sử", d: "Ngô Quyền năm 938 dùng thủy triều và cọc gỗ trên sông Bạch Đằng. Lý Thường Kiệt với “Tiên phát chế nhân”: đánh trước để chế ngự địch. Nhà Trần với “Thanh dã”: vườn không nhà trống." },
        { t: "Tư tưởng và kế sách", d: "Xuyên suốt: tích cực, chủ động tiến công. Kế sách: “Dĩ bất biến, ứng vạn biến”. Lấy nhỏ đánh lớn, lấy ít địch nhiều, lấy yếu chống mạnh." },
        { t: "Từ khi có Đảng", d: "Phát triển về chất nhờ chủ nghĩa Mác – Lênin và tư tưởng Hồ Chí Minh. Ba bộ phận: chiến lược, chiến dịch, chiến thuật. Chiến lược giữ vai trò chủ đạo, quyết định." },
        { t: "Điện Biên Phủ", d: "Đổi phương châm từ “đánh nhanh, thắng nhanh” sang “đánh chắc, tiến chắc”. Với Mỹ, Đảng nhận định: giàu nhưng không mạnh." }
      ],
      confuse: [
        { a: "Tư tưởng chỉ đạo XUYÊN SUỐT: tích cực, chủ động tiến công", b: "KẾ SÁCH: Dĩ bất biến, ứng vạn biến", tip: "Tư tưởng là tinh thần đánh giặc. Kế sách là cách ứng xử trước thay đổi." }
      ]
    },
    cd8: {
      core: "Chủ đề nhiều con số nhất. Hãy vẽ một hình cắt ngang từ bờ biển ra khơi: đường cơ sở, lãnh hải 12 hải lý, đặc quyền kinh tế 200 hải lý. Vẽ một lần là nhớ cả cụm.",
      frames: [
        { t: "Quốc gia", d: "Ba yếu tố cấu thành: lãnh thổ, dân cư, nhà nước. Đặc trưng quan trọng nhất là chủ quyền: quyền làm chủ độc lập, toàn vẹn, đầy đủ về lập pháp, hành pháp, tư pháp." },
        { t: "Lãnh thổ và biên giới", d: "4 vùng lãnh thổ: đất, nước, lòng đất, trời. 4 bộ phận biên giới: đất liền, biển, lòng đất, trên không. 3 khu vực biên giới: đất liền, biển, trên không (không có lòng đất)." },
        { t: "Trên biển", d: "Lãnh hải 12 hải lý tính từ đường cơ sở. Đặc quyền kinh tế 200 hải lý. Tàu nước ngoài được “đi qua không gây hại”. Tàu ngầm phải đi nổi và treo cờ." },
        { t: "Pháp lý", d: "Luật Biên giới quốc gia năm 2003. Biên giới xác định bằng điều ước quốc tế hoặc pháp luật Việt Nam. DOC năm 2002 là Tuyên bố ứng xử ở Biển Đông." },
        { t: "Địa danh", d: "Trường Sa thuộc Khánh Hòa, Hoàng Sa thuộc Đà Nẵng. Việt Nam ở bờ Tây Biển Đông." }
      ],
      confuse: [
        { a: "Bộ phận biên giới: 4 (có lòng đất)", b: "Khu vực biên giới: 3 (không có lòng đất)", tip: "Khu vực là vùng con người quản lý, đi lại. Lòng đất không có “khu vực”." },
        { a: "Lãnh hải: 12 hải lý", b: "Đặc quyền kinh tế: 200 hải lý", tip: "12 là vùng như đất liền. 200 là vùng được khai thác kinh tế." }
      ]
    },
    cd9: {
      core: "Dân quân tự vệ là người dân cầm súng nhưng không rời việc làm, và là lực lượng đầu tiên đánh trả khi có địch. Dự bị động viên là quân nhân sẵn sàng được gọi khi cần. Chủ đề có nhiều tuổi và ngày, nên hãy dùng Bảng số liệu.",
      frames: [
        { t: "DQTV là gì", d: "Lực lượng vũ trang quần chúng KHÔNG thoát ly sản xuất, công tác, ở địa phương. Mang bản chất giai cấp công nhân." },
        { t: "Tổ chức", d: "5 thành phần: tại chỗ, cơ động, thường trực, biển, phòng không – pháo binh. Dân quân thường trực phục vụ 2 năm. Tuổi: nam 18–45, nữ 18–40." },
        { t: "Lãnh đạo", d: "Đảng bộ các cấp lãnh đạo. Doanh nghiệp chưa có tổ chức Đảng thì Đảng ủy quân sự địa phương lãnh đạo." },
        { t: "Tác chiến", d: "Kìm giữ, tiêu hao, quấy rối địch. Là lực lượng đầu tiên ngăn chặn, đánh trả. Trong chiến tranh công nghệ cao, DQTV càng quan trọng." },
        { t: "Ngày truyền thống", d: "DQTV: 28/3. QĐND: 22/12/1944. Ngày hội QPTD (22/12) có từ năm 1989." }
      ],
      confuse: [
        { a: "22/12/1944: thành lập QĐND", b: "1989: lấy 22/12 làm Ngày hội QPTD", tip: "Cùng ngày 22/12 nhưng hỏi “năm nào quyết định” thì là 1989." }
      ]
    }
  }
};
