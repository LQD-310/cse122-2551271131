# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS (`ex22`)

## Mô tả
Ứng dụng chuyển đổi chế độ Sáng / Tối bằng CSS Custom Properties (`--nen`, `--chu`, `--the`, `--vien`, `--nhan`) và JavaScript:
- Thanh đầu `.thanh-dau` (`.theme-header`) có nút gạt `.cong-gat` (`.theme-toggle`, `64px × 32px`) kèm biểu tượng `☀` / `☾`, bật/tắt class `body.toi` (`.dark-theme`) và lưu trạng thái vào `localStorage`.
- 3 thẻ `.the` (`.feature-card`) chuyển màu mượt bằng `transition`, hỗ trợ fallback `prefers-color-scheme: dark`, responsive (`<= 720px`, `<= 480px`) và `prefers-reduced-motion: reduce`.

## Cách chạy
Mở trực tiếp `index.html` bằng trình duyệt hoặc chạy `npm run dev:ex22` từ thư mục gốc repository.
