# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom (`ex23`)

## Mô tả
Trang thư viện 6 danh thắng Việt Nam xây dựng bằng HTML5 ngữ nghĩa (`<figure>`, `<figcaption>`) và CSS3 thuần:
- Lưới 3 cột (`repeat(3, 1fr)`), tự chuyển 2 cột (`<= 900px`) và 1 cột (`<= 720px`, tối ưu màn hình nhỏ `<= 480px`).
- Khung ảnh `.o-anh` (`.photo-card`) bo góc `12px`, `overflow: hidden`, hiệu ứng phóng to mượt `scale(1.12)` khi rê chuột.
- Lớp phủ chú thích `.lop-phu` (`.photo-overlay`) chuyển sắc ở đáy ảnh, hỗ trợ `prefers-color-scheme: dark` và `prefers-reduced-motion: reduce`.

## Cách chạy
Mở trực tiếp `index.html` bằng trình duyệt hoặc chạy `npm run dev:ex23` từ thư mục gốc repository.
