# CSE122 – Bài tập Thực hành Thiết kế Web

## 1. Giới thiệu

Repository này lưu trữ toàn bộ các bài tập thực hành môn **Thiết kế Web (CSE122)** được xây dựng bằng HTML5, CSS3 và JavaScript. Mỗi bài tập nằm trong một thư mục riêng biệt (`ex01` – `ex19`), bao gồm cấu trúc tệp HTML, bảng định kiểu CSS, mã JavaScript và tài nguyên hình ảnh đi kèm.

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

### Ghi chú kỹ thuật Chương 3 (`ex18` – `ex19`)
- **`ex18` (Bông điên điển):** Sử dụng CSS Grid `2fr 1fr`, hiệu ứng Drop Cap (`::first-letter`), danh sách 2 cột (`columns: 2`), hỗ trợ chế độ tối (`prefers-color-scheme: dark`) và responsive 1 cột trên màn hình nhỏ (`<= 720px`).
- **`ex19` (Mũi Né):** Sử dụng CSS Grid `300px 1fr`, hiệu ứng chữ nổi khối bằng `text-shadow` kép, khung nội dung viền nét đứt `#e07b00`, hỗ trợ chế độ tối (`prefers-color-scheme: dark`) và responsive 1 cột trên mobile.

## 3. Cấu trúc thư mục

```text
cse122-2551271131/
├── .gitignore
├── package.json
├── README.md
├── screenshots/
│   ├── ex18.png
│   └── ex19.png
├── ex01/
│   ├── index.html
│   └── css/style.css
├── ...
├── ex18/
│   ├── index.html
│   ├── css/style.css
│   └── images/Diendien.jpg
└── ex19/
    ├── index.html
    ├── css/style.css
    └── images/muine.jpg
```

## 4. Cách chạy

1. Tải repository về máy (hoặc clone bằng Git):
   ```bash
   git clone https://github.com/LQD-310/cse122-2551271131.git
   cd cse122-2551271131
   ```
2. Mở dự án bằng **VS Code**, **npm script** hoặc trình duyệt web bất kỳ:
   - **Cách 1 (Trực tiếp):** Mở trực tiếp tệp `ex01/index.html`, …, `ex19/index.html` bằng trình duyệt (Chrome, Edge, Firefox).
   - **Cách 2 (VS Code Live Server):** Cài tiện ích **Live Server**, nhấn chuột phải vào tệp `exXX/index.html` và chọn **Open with Live Server**.
   - **Cách 3 (npm script):** Chạy `npm start` (hoặc `npm run dev:ex18`, `npm run dev:ex19`) để khởi động máy chủ cục bộ bằng `live-server`.

## 5. Ảnh chụp giao diện

### Bài 18 — Bông điên điển & Danh sách ẩm thực 2 cột
![Giao diện Bài 18 - Bông điên điển](screenshots/ex18.png)

### Bài 19 — Mũi Né – Huyền bí và quyến rũ
![Giao diện Bài 19 - Mũi Né](screenshots/ex19.png)

## 6. Thông tin tác giả

- **Họ và tên:** Lưu Quốc Đạt
- **Mã sinh viên:** `2551271131`
- **Lớp:** `67ANM1`
- **GitHub:** [https://github.com/LQD-310](https://github.com/LQD-310)
