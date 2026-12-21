# Ôn luyện Quốc phòng – An ninh

Ứng dụng web trắc nghiệm tối ưu cho điện thoại. Không cần cài đặt, mở bằng trình duyệt là dùng được; có thể "Thêm vào màn hình chính" để dùng như app.

## Chế độ chơi
- **Học thông minh**: lặp lại ngắt quãng (10 phút → 1 → 3 → 7 → 21 ngày). Ưu tiên câu hay sai, câu đến hạn ôn; câu sai được hỏi lại trong buổi học. Đúng 3 lần liên tiếp là "đã thuộc". Câu đang sai nằm trong **Sổ câu sai**; làm lại đúng một lần là được gỡ khỏi sổ.
  Trước khi chọn, người học báo **Chắc chắn** hay **Đoán thử**: đoán trúng chưa tính là thuộc, chắc chắn mà sai được đánh dấu "Chắc mà sai" và hỏi lại sớm.
- **Soi bẫy**: mỗi câu chỉ còn 2 phương án, gồm đáp án đúng và phương án nhiễu giống nó nhất (tự tính bằng độ trùng chữ). Chọn xong hiện ngay chữ khác nhau; trả lời đúng thì tự sang câu sau.
- **Học phần**: chọn ở thẻ đầu trang chủ. Học phần I (223 câu) và II (202 câu, `js/questions-hp2.js`) là trắc nghiệm, mỗi câu có lời giải vì sao đúng/sai trong `js/explanations.js`. Học phần III là ôn vấn đáp (8 đề, 16 câu, `js/oral-hp3.js`): tự trả lời thành tiếng, mở đáp án mẫu rồi tự chấm. Bảng xếp hạng Thi thử/Sinh tồn chỉ tính Học phần I.
- **Hiệu ứng chuỗi**: ảnh lửa động 2.5D (assets/fire-1/2/3.webp, nền trong suốt), 3 cấp: cam từ 2 câu, cam rực từ 5 câu, lửa xanh từ 10 câu. Prompt tạo asset lửa động và linh vật: [docs/asset-prompts.md](docs/asset-prompts.md). Hiệu ứng bật mặc định; người chơi có thể chọn Nhẹ hoặc Tắt trong Cài đặt.
- **Lưu bộ đang làm dở**: mọi lượt Luyện tập, Học thông minh, Soi bẫy được lưu sau mỗi câu. Lỡ tải lại trang hay tắt app thì mở lại là vào đúng câu đang làm (trong 12 giờ). Bộ từ 11 câu trở lên còn có thẻ “Đang làm dở” ở trang chủ sau khi bấm “Lưu và thoát”. Thi thử và Sinh tồn không lưu vì tính giờ và xếp hạng.
- **Đã thuộc / đang nhớ**: đúng 1–2 lần là “đang nhớ”, đúng 3 lần liên tiếp qua các lần ôn mới là “đã thuộc”; trang chủ và màn kết quả hiện cả hai.
- **Cẩm nang học** (js/guide.js): cách học bảy bước, ý chính và khung nhớ từng chủ đề, các cặp dễ nhầm, bảng số liệu. Trong Học thông minh và Luyện tập có nút “Gợi ý cách nghĩ” theo dạng câu hỏi (vị trí, nhiệm vụ, nội dung, giải pháp…), chỉ gợi hướng suy nghĩ, không lộ đáp án.
- **Luyện tập**: chọn chủ đề và số câu, không tính giờ, có đáp án đúng sau mỗi câu.
- **Thi thử**: 25 câu như đề thật, trải đều các chủ đề và xoay vòng để ít lặp, 30 giây/câu, trả lời nhanh và liên tiếp đúng được thưởng điểm. Có xếp hạng.
- **Chiến sĩ chăm chỉ**: mọi câu trả lời ở mọi chế độ đều được điểm chăm chỉ (1 điểm, đúng thêm 2, thuộc hẳn một câu thêm 5). Điểm dồn lại để lên quân hàm từ Binh nhì tới Đại tá, có bảng xếp hạng Tuần này và Mọi lúc, đếm số ngày học liền. Máy chủ giới hạn 3000 điểm mỗi ngày. Cần chạy `server/duty.sql` (hoặc mở `server/duty.html` để sao chép) trong Supabase SQL Editor.
- **Sinh tồn**: 3 mạng, 20 giây/câu, có vật phẩm x2 Điểm, 50:50, +10 giây, Khiên, Bỏ qua. Có xếp hạng.

Sau mỗi câu sai, app hiện phương án đã chọn và đáp án đúng, tô rõ những chữ khác nhau giữa hai phương án.

Bảng xếp hạng chung dùng Supabase (`js/config.js`, `server/supabase.sql`); khi không cấu hình thì chỉ lưu trên từng thiết bị.

## Thêm / sửa câu hỏi
Mở `js/questions.js`, thêm dòng theo mẫu:

```js
Q("cd4", "Nội dung câu hỏi?", ["Phương án A", "Phương án B", "Phương án C", "Phương án D"], "B", "Ghi chú (không bắt buộc)");
```

Mã chủ đề: `nm`, `qp`, `pt`, `an`, `ml`, `cd4` … `cd9`. Ứng dụng tự kiểm tra dữ liệu khi khởi động và bỏ qua câu bị lỗi hoặc trùng.

## Xuất bản
Trang được phục vụ bằng GitHub Pages trực tiếp từ nhánh này (không cần build).
