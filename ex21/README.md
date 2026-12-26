# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas (`ex21`)

## Mô tả
Cổng thông tin bài tập Lập trình Web xây dựng bằng `grid-template-areas: "banner banner banner" "menu main qc"`:
- Cột trái `menu` rộng `200px` (gradient `#C62828` → `#8E0000`, đánh dấu `aria-current="page"`), vùng chính `main` co giãn (`1fr`) kèm thanh menu con màu vàng `#FFE082`, cột phải `qc` rộng `160px` chứa 2 ảnh quảng cáo.
- Responsive gộp 1 cột ở `<= 720px` và `<= 480px`, hỗ trợ Dark Mode giữ nguyên màu thương hiệu `#C62828`/`#8E0000`.

## Cách chạy
Mở trực tiếp `index.html` bằng trình duyệt hoặc chạy `npm run dev:ex21` từ thư mục gốc repository.
