# Vương Kỳ • King of Chess

Cờ vua 3D trên trình duyệt. Bạn có thể đấu máy ở ba mức độ khó hoặc chơi hai người trên cùng thiết bị. Mỗi ván mới tự chọn một trong ba cảnh quan khác với ván trước. Game lưu ván hiện tại trong trình duyệt và cho phép tải biên bản PGN.

## Chơi ngay trên máy

Thư mục `dist` đã có đủ mô hình, phông chữ, cảnh nền và mã chạy. Từ thư mục gốc, khởi động máy chủ tĩnh bằng lệnh sau.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Mở [localhost trên cổng 8000](http://127.0.0.1:8000/). Trình duyệt cần tải dữ liệu mô hình và chạy Web Worker qua HTTP. Nên bật tăng tốc đồ họa WebGL 2. Chế độ dự phòng trên CPU chậm hơn. Xem tốc độ dựng hình trong **Cài đặt → Hiển thị FPS**.

## Điều khiển

| Thao tác | Cách thực hiện |
| --- | --- |
| Đi quân | Chọn quân, rồi chọn ô đích |
| Xoay và nghiêng | Kéo chuột trái, vuốt một ngón hoặc nhấn phím mũi tên |
| Dịch bàn cờ | Kéo chuột phải, vuốt hai ngón hoặc nhấn W A S D |
| Thu phóng | Cuộn chuột, chụm hai ngón hoặc nhấn + và − |
| Đặt lại góc nhìn hoặc đổi phía | R hoặc F |
| Xem thử đòn đánh | Nút bảng phim trên thanh camera, chọn phe và quân rồi bấm **Xem thử** |
| Tạm dừng hoặc bỏ qua cảnh | Phím cách hoặc Esc |
| Đi lại hoặc xem lịch sử | U hoặc H |

Trong **Cài đặt** có thể bật hoặc tắt cận cảnh khi bắt quân, đổi chất lượng hình ảnh và tốc độ hoạt ảnh. Chế độ diễn tập giữ nguyên thế cờ.

## Mã nguồn và kiểm thử

Đã thử với Node.js 24 và Blender 4.3.2. Lệnh build cập nhật các gói JavaScript và phông chữ trong `dist`. Giữ lại các tài nguyên tĩnh đã có trong thư mục này.

```sh
npm ci
node build.mjs
node test.mjs
```

Các bài kiểm thử kiểm tra luật cờ, nước đi của máy, dữ liệu 12 mô hình, chuyển động khớp và phép chiếu camera. Mô phỏng ở bước thời gian 1/60 giây dùng để kiểm tra toán học. FPS thực tế phụ thuộc vào thiết bị và độ phân giải.

## Làm việc với Blender

Mở [VuongKy-Cinematic.blend](models/VuongKy-Cinematic.blend) để xem hai đội và chỉnh sửa chuyển động trên timeline 125 khung hình. Hai phe có hình dáng và vật liệu riêng. Camera bám đòn đánh, hiệu ứng va chạm và âm thanh chạy trong game.

Để tái tạo tài nguyên từ đầu trên macOS hoặc Linux, chạy tại thư mục gốc sau khi cài các gói Node. Các lệnh sau ghi lại `dist/army.bin` và `src/rig.json`, đồng thời lưu bản dựng Blender mới vào `models/Preview.blend`.

```sh
blender -b -t 6 -P models/forge.py
node models/pose.mjs
blender -b models/VuongKy.blend -P models/exhibit.py -- "$PWD/models/Preview.blend"
node build.mjs
node test.mjs
```

Mã chuyển động nằm ở `src/motion.js`, camera ở `src/cinematic.js`, hiệu ứng ở `src/effects.js` và hai chế độ dựng hình ở `src/render.js`. Xem [thông tin thư viện](dist/credits.txt) và [giấy phép biểu tượng quân cờ](src/icons/LICENSE).
