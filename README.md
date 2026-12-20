# CSE122 – Bài tập Thực hành Thiết kế Web

## 1. Giới thiệu

Repository này lưu trữ toàn bộ các bài tập thực hành môn **Thiết kế Web (CSE122)** được xây dựng bằng HTML5, CSS3 và JavaScript. Mỗi bài tập nằm trong một thư mục riêng biệt (`ex01` – `ex22`), bao gồm cấu trúc tệp HTML, bảng định kiểu CSS, mã JavaScript và tài nguyên hình ảnh đi kèm.

## 2. Danh sách bài tập

| Thư mục | Chủ đề bài tập | Tệp chính |
| :--- | :--- | :--- |
| `ex01` | Bốn mùa | `ex01/index.html` |
| `ex02` | Hành trình Trung Hoa | `ex02/index.html` |
| `ex03` | Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới | `ex03/index.html` |
| `ex04` | Đà Nẵng – Thành phố đáng sống | `ex04/index.html` |
| `ex05` | Công ty Hoa tươi Nhân Ái | `ex05/index.html` |
| `ex06` | Các món ngon Hà Nội | `ex06/index.html` |
| `ex07` | Chương trình khuyến mãi dầu gội Double Rich | `ex07/index.html` |
| `ex08` | Ai? Cái gì? Ở đâu? ... | `ex08/index.html` |
| `ex09` | Hồ sơ cá nhân – Nguyễn Văn An | `ex09/index.html` |
| `ex10` | Liên hệ với chúng tôi | `ex10/index.html` |
| `ex11` | Thư viện ảnh Việt Nam | `ex11/index.html` |
| `ex12` | Ứng dụng In lịch tờ theo Ngày - Tháng - Năm | `ex12/index.html` |
| `ex13` | Đồng hồ số điện tử thời gian thực (`setInterval`) | `ex13/index.html` |
| `ex14` | Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” | `ex14/index.html` |
| `ex15` | Ứng dụng Máy tính bỏ túi đơn giản (Calculator) | `ex15/index.html` |
| `ex16` | Ứng dụng Quản lý danh sách việc cần làm (To-do List) | `ex16/index.html` |
| `ex17` | Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation) | `ex17/index.html` |
| `ex18` | Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột | `ex18/index.html` |
| `ex19` | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” | `ex19/index.html` |
| `ex20` | Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter | `ex20/index.html` |
| `ex21` | Bố cục cổng thông tin 4 vùng với CSS Grid Areas | `ex21/index.html` |
| `ex22` | Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS | `ex22/index.html` |

### Ghi chú kỹ thuật nổi bật (`ex20` – `ex22`)
- **`ex20` (Phòng thí nghiệm hiệu ứng ảnh):** 13 nút hiệu ứng (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave` dùng inline SVG `<filter>`, `Mask`, `Alpha`), tiêu đề vàng kim `background-clip: text`, chuyển hiệu ứng mượt bằng `transition`.
- **`ex21` (Cổng thông tin 4 vùng):** Sử dụng `grid-template-areas: "banner banner banner" "menu main qc"`, giữ nguyên màu thương hiệu `#C62828`/`#8E0000` khi hỗ trợ Dark Mode, 4 liên kết điều hướng hoạt động đến từng phần nội dung và tự gộp 1 cột trên mobile.
- **`ex22` (Chuyển đổi Sáng / Tối):** Khai báo đầy đủ biến màu trong `:root` và `body.dark-theme`, nút gạt pill `64px × 32px` chuyển đổi mượt bằng `transition`, cập nhật trạng thái trực tiếp và lưu lựa chọn trong `localStorage`.

## 3. Cấu trúc thư mục

```text
cse122-2551271131/
├── .gitignore
├── package.json
├── README.md
├── ex01/ … ex19/
├── ex20/
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── images/hoahong.gif
├── ex21/
│   ├── index.html
│   ├── css/style.css
│   └── images/
└── ex22/
    ├── index.html
    ├── css/style.css
    └── js/script.js
```

## 4. Cài đặt (Installation)

```bash
git clone https://github.com/LQD-310/cse122-2551271131.git
cd cse122-2551271131
```

## 5. Cách sử dụng (Usage)

- **Cách 1 (Mở trực tiếp):** Mở trực tiếp tệp `ex01/index.html`, …, `ex22/index.html` bằng trình duyệt (Chrome, Edge, Firefox).
- **Cách 2 (VS Code Live Server):** Cài tiện ích **Live Server**, nhấn chuột phải vào `exXX/index.html` và chọn **Open with Live Server**.
- **Cách 3 (npm script):** Chạy `npm start` hoặc `npm run dev:ex20`, `npm run dev:ex21`, `npm run dev:ex22`.

## 6. Thông tin tác giả

- **Họ và tên:** Lưu Quốc Đạt
- **Mã sinh viên:** `2551271131`
- **Lớp:** `67ANM1`
- **GitHub:** [https://github.com/LQD-310](https://github.com/LQD-310)
