# Prompt tạo asset: lửa chuỗi và linh vật

App hiện có sẵn một ngọn lửa 2.5D vẽ bằng SVG và CSS: 3 lớp lửa cháy lệch nhịp, có điểm sáng bóng, tàn lửa bay lên, và 3 cấp màu (cam, cam rực, lửa xanh). Ngọn lửa này không cần ảnh ngoài nên tải nhanh và chạy được khi offline.

Nếu muốn một ngọn lửa hoặc linh vật "xịn" hơn, dùng các prompt dưới đây. Prompt viết bằng tiếng Anh vì các công cụ tạo ảnh hiểu tiếng Anh tốt hơn. Làm xong, gửi file cho Claude để gắn vào app.

## Yêu cầu file (để app nhẹ và mượt)

| Asset | Định dạng | Kích thước | Dung lượng tối đa |
|---|---|---|---|
| Lửa chuỗi (động) | WebP động có nền trong suốt, lặp vô hạn, 24–30 khung hình | 256×320 px | 300 KB |
| Lửa chuỗi (dự phòng) | Sprite sheet PNG trong suốt, 12 khung xếp ngang | 12 × 256×320 px | 400 KB |
| Linh vật | PNG nền trong suốt, mỗi tư thế một file | 512×512 px | 150 KB mỗi file |

## 1. Lửa chuỗi 2.5D

**Bước 1 – tạo khung hình gốc** (Midjourney, Ideogram, Leonardo, Bing Image Creator…):

```
A single stylized 2.5D game flame icon, chunky layered tongues of fire, glossy cel-shaded
look with soft gradients, deep red base, bright orange middle, pale yellow-white core,
small glossy highlight on the left, subtle warm glow under it, centered, front view,
isolated on a pure black background, no text, no border, mobile game UI asset,
clean vector-like edges, high detail --ar 4:5
```

Bản lửa xanh cho chuỗi từ 10 câu: thay màu bằng `deep indigo base, electric blue middle, icy white core, cyan glow`.

**Bước 2 – cho lửa chuyển động**: đưa ảnh vào công cụ image-to-video (Kling, Runway, Pika, Luma…) với prompt:

```
The flame flickers and sways gently in place, seamless loop, tongues of fire rise and
curl upward, core pulses softly, a few tiny embers float up, camera locked, no zoom,
no camera movement, black background stays pure black, 2 seconds
```

**Bước 3 – tách nền và xuất file**:
- Dùng unscreen.com hoặc tính năng Remove Background của CapCut, rồi xuất WebP động có nền trong suốt.
- Hoặc gửi video nền đen cho Claude: Claude có thể tách nền đen và nén thành WebP động bằng ffmpeg.

**Cách nhanh hơn**: tìm sẵn trên LottieFiles với từ khoá "fire streak", "flame loop", lọc theo giấy phép miễn phí (Lottie Simple License). Lưu ý: dùng Lottie phải tải thêm thư viện khoảng 60–250 KB, nên WebP động vẫn nhẹ hơn.

## 2. Linh vật Quốc phòng

Nên tạo một ảnh "character sheet" trước để nhân vật giữ nguyên dáng vẻ, rồi mới tạo từng tư thế bằng cách đưa ảnh sheet vào làm tham chiếu (Character Reference / Image prompt).

**Character sheet:**

```
Character design sheet of a cute chibi mascot for a Vietnamese national defense
education quiz app: a cheerful young cadet with big expressive eyes, wearing an olive
green military student uniform with a small red star badge on a soft olive cap, rounded
friendly proportions, 2.5D stylized 3D render, soft studio lighting, glossy toy-like
materials, clay/vinyl figure style, front view, side view and back view, plain white
background, no text, no weapons, wholesome and friendly
```

**Các tư thế cần cho app** (thêm vào cuối prompt: `same character as reference, full body, transparent background, centered, no text`):

| Tên file | Dùng ở đâu trong app | Prompt tư thế |
|---|---|---|
| `mascot-idle.png` | Trang chủ, màn chào | `standing and waving hello, warm smile` |
| `mascot-fire.png` | Chuỗi 5 và 10 câu đúng | `cheering with both fists raised, determined grin, small stylized flames around the feet` |
| `mascot-sad.png` | Đứt chuỗi, hết mạng | `slightly sad but encouraging, scratching head, small sweat drop` |
| `mascot-scan.png` | Chế độ Soi bẫy | `holding a big magnifying glass up to one eye, curious focused expression` |
| `mascot-trophy.png` | Sổ câu sai đã sạch, kỷ lục mới | `holding a golden trophy overhead, joyful, confetti` |
| `mascot-study.png` | Học thông minh | `reading an open book, light bulb glowing above head` |

Lưu ý:
- Không đưa quân hàm, quân hiệu thật hay quốc huy vào linh vật, để tránh sai quy định. Ngôi sao đỏ đơn giản trên mũ là đủ.
- Tạo xong, chọn những ảnh cùng một gương mặt và cùng tỉ lệ thân, rồi tách nền nếu công cụ chưa xuất được nền trong suốt.

## Gắn vào app

Gửi các file cho Claude, kèm ghi chú file nào là file nào. Claude sẽ:
- thay ngọn lửa SVG bằng ảnh động ở huy hiệu chuỗi và bảng chúc mừng (vẫn giữ SVG làm dự phòng nếu ảnh không tải được);
- gắn linh vật vào màn chào, màn kết quả, hiệu ứng chuỗi và màn Sổ câu sai đã sạch.
