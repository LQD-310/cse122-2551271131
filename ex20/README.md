# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter (`ex20`)

## Mô tả
Ứng dụng thử nghiệm 13 hiệu ứng ảnh CSS3 & inline SVG Filter (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`):
- Khung trưng bày `.khung-anh` (`.showcase-box`) nền `#1c2226` bo góc `12px`, chữ nghệ thuật vàng kim *"Special For You"* dùng `linear-gradient` + `background-clip: text`.
- Thanh điều khiển `.thanh-nut` (`.control-bar`) hỗ trợ chọn bằng chuột và điều hướng phím mũi tên (`ArrowLeft`/`ArrowRight`/`Home`/`End`), nút đang chọn màu `#0d6efd`.
- Hỗ trợ responsive (`<= 720px`, `<= 480px`) và `prefers-reduced-motion: reduce`.

## Cách chạy
Mở trực tiếp `index.html` bằng trình duyệt hoặc chạy `npm run dev:ex20` từ thư mục gốc repository.
