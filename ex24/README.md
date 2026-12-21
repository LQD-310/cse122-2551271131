# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (`ex24`)

## Mô tả
Bảng giá khoá học 3 gói (**Starter**, **Pro**, **Team**) sử dụng HTML5 và CSS3 thuần (không dùng Bootstrap):
- Lưới 3 cột (`repeat(3, 1fr)`), các thẻ cao bằng nhau và nút CTA thẳng hàng nhờ Flexbox dọc (`flex: 1` cho danh sách quyền lợi).
- Gói nổi bật `.plan.hot` (`.plan-card.is-featured`) viền `#4f46e5`, nâng nhẹ `translateY(-10px)` và đổ bóng `rgba(79, 70, 229, 0.22)`.
- Responsive 1 cột tại `<= 768px` (bỏ `translateY(-10px)`), tối ưu màn hình nhỏ `<= 480px`, hỗ trợ Dark Mode và `prefers-reduced-motion: reduce`.

## Cách chạy
Mở trực tiếp `index.html` bằng trình duyệt hoặc chạy `npm run dev:ex24` từ thư mục gốc repository.
