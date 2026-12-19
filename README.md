# Ôn luyện Quốc phòng – An ninh (Học phần 1)

Ứng dụng web trắc nghiệm tối ưu cho điện thoại. Không cần cài đặt, mở bằng trình duyệt là dùng được; có thể "Thêm vào màn hình chính" để dùng như app.

## Chế độ chơi
- **Luyện tập**: chọn chủ đề và số câu, không tính giờ, có đáp án đúng sau mỗi câu.
- **Thi thử**: 30 câu ngẫu nhiên, 30 giây/câu, trả lời nhanh và liên tiếp đúng được thưởng điểm. Có xếp hạng.
- **Sinh tồn**: 3 mạng, 20 giây/câu, có vật phẩm x2 Điểm, 50:50, +10 giây, Khiên, Bỏ qua. Có xếp hạng.

Bảng xếp hạng được lưu trên từng thiết bị (localStorage).

## Thêm / sửa câu hỏi
Mở `js/questions.js`, thêm dòng theo mẫu:

```js
Q("cd4", "Nội dung câu hỏi?", ["Phương án A", "Phương án B", "Phương án C", "Phương án D"], "B", "Ghi chú (không bắt buộc)");
```

Mã chủ đề: `nm`, `qp`, `pt`, `an`, `ml`, `cd4` … `cd9`. Ứng dụng tự kiểm tra dữ liệu khi khởi động và bỏ qua câu bị lỗi hoặc trùng.

## Xuất bản
Trang được phục vụ bằng GitHub Pages trực tiếp từ nhánh này (không cần build).
