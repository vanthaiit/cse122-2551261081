# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Mô tả bài
Trang web minh họa kỹ thuật **Dark / Light Theme** hiện đại bằng **CSS Custom Properties (Biến CSS)** kết hợp **JavaScript** và hiệu ứng chuyển màu mượt `transition`, không sử dụng hình ảnh ngoài:
- **Hệ thống biến màu CSS:**
  - **Chế độ Sáng (`:root`):** `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`.
  - **Chế độ Tối (`body.toi`):** `--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`.
- **Thanh đầu trang (`.thanh-dau`):** Bên trái là tiêu đề *"Chế độ Tối / Sáng"*, bên phải là nút gạt hình viên thuốc (`.cong-gat`, kích thước `64px × 32px`) với chấm tròn trắng trượt mượt mà khi bật/tắt chế độ tối.
- **3 thẻ nội dung (`.the`):** Giải thích trực quan về Biến CSS (`:root` / `.toi`), chuyển đổi bằng JavaScript (thêm/bỏ class `.toi` trên `<body>`) và hiệu ứng chuyển màu mượt `transition`.
- **Dòng trạng thái & lưu cài đặt:** Tự động cập nhật thông báo trạng thái chế độ Sáng/Tối ở chân trang, nhận diện cài đặt hệ thống qua `prefers-color-scheme: dark` và lưu lựa chọn người dùng bằng `localStorage`.
- **Thẻ ngữ nghĩa & Responsive:** Sử dụng đúng chuẩn HTML5 (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<h1>`, `<h2>`, `<p>`, `<code>`, `<button role="switch">`) và tối ưu bố cục cho tablet/mobile (`<= 768px`, `<= 480px`).

## Cấu trúc thư mục
```text
ex22/
├── index.html            # Cấu trúc trang HTML5 ngữ nghĩa
├── css/
│   └── style.css         # Hệ thống biến CSS (:root & body.toi), nút gạt, transition và responsive
├── js/
│   └── script.js         # Xử lý bật/tắt class .toi, cập nhật trạng thái và lưu localStorage
└── README.md             # Tài liệu mô tả bài tập
```

## Cách chạy
1. **Mở trực tiếp:** Nhấp đúp vào file `index.html` để mở trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
2. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex22/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng
- **HTML5:** Cấu trúc thẻ ngữ nghĩa chuẩn và thuộc tính trợ năng (`role="switch"`, `aria-checked`, `aria-label`, `aria-live="polite"`).
- **CSS3:** CSS Custom Properties (`:root`, `body.toi`), Flexbox, `transition`, `transform: translateX()`, và Media Queries (`@media`) cho responsive.
- **JavaScript (Vanilla JS):** Điều khiển nút gạt thêm/bỏ class `.toi` trên `<body>`, đọc `prefers-color-scheme: dark` và lưu trạng thái vào `localStorage`.

## Ảnh chụp giao diện
![Giao diện Bài 22 — Chế độ Sáng / Tối sử dụng biến CSS và nút gạt chuyển đổi](../screenshots/ex22-screenshot.png)

## Thông tin tác giả
- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
