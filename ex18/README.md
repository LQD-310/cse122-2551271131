# Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột (`ex18`)

## Mô tả
Trang bài viết ẩm thực miền Tây xây dựng bằng HTML5 ngữ nghĩa và CSS3 thuần:
- Tiêu đề chính `<h1>` hai dòng màu cam `#e65100` (`Bông điên điển` / `Món ngon mùa nước nổi`).
- Khung bài báo `.cot-bai` (`.article-grid`) 2 cột (`2fr 1fr`), chữ cái đầu thả dòng (Drop Cap `::first-letter` `3rem`), ảnh `images/Diendien.jpg` bo góc `8px` kèm `<figcaption>`.
- Hộp phụ `<aside>` “Hương vị miền Nam” viền xanh `#2e7d32`, nền `#f4fbf4`, danh sách 7 món đặc sản chia 2 cột (`columns: 2`).
- Hỗ trợ responsive (`<= 720px`, `<= 480px`) và chế độ tối (`prefers-color-scheme: dark`) giữ nguyên màu thương hiệu của đề.

## Cách chạy
Mở trực tiếp `index.html` bằng trình duyệt hoặc chạy `npm run dev:ex18` từ thư mục gốc repository.
