# Bài 25: Trang du lịch với Navbar & Grid (`ex25`)

## Mô tả
Trang giới thiệu du lịch **CSE.TLU Travel** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** qua jsDelivr CDN:
- Navbar `lg:navbar-expand bg-primary` (`data-bs-theme="dark"`) kèm `<dialog class="drawer drawer-end">` cho màn hình nhỏ (`< 1024px`), nạp `bootstrap.bundle.min.js` dạng `type="module"`.
- Hero Banner và lưới 12 cột `.row.g-7` với 3 thẻ điểm đến `.md:col-4` (**Vịnh Hạ Long**, **Thác Bản Giốc**, **Đỉnh Fansipan**).
- CSS tùy chỉnh riêng `css/style.css` cho `.card-img-top`, breakpoint `< 720px` / `< 480px` và `prefers-reduced-motion: reduce`.

## Cách chạy
Mở trực tiếp `index.html` bằng trình duyệt (cần kết nối mạng để tải Bootstrap 6 CDN) hoặc chạy `npm run dev:ex25` từ thư mục gốc repository.
