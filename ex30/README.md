# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Mô tả bài

Trang **Bảng điều khiển quản trị — CSE.TLU Admin** khép lại chuỗi 30 bài thực hành thiết kế giao diện Web, xây dựng bố cục **Admin Dashboard** toàn màn hình bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp **Sidebar**, **Stat Cards (KPI)**, **Progress Bar**, **List Group**, **Responsive** và **Dark Mode**:

- **Khung toàn màn hình (`.container-fluid.px-0 > .row.g-0.min-vh-100`):** Nền xám nhạt `body.bg-1`, trải rộng 100% chiều ngang và cao tối thiểu `100vh`, không khe hở giữa thanh bên và vùng nội dung chính.
- **Thanh bên trái (`aside.sidebar.bg-inverse.fg-white.p-5`):**
  - Cố định chiều rộng `230px` trên desktop (`.sidebar { width: 230px; }`), tiêu đề quản trị *CSE.TLU Admin* kèm đường kẻ đáy `.border-bottom.pb-3`.
  - Menu dọc `ul.nav.flex-column.gap-1.mt-5` với 4 mục (*Tổng quan* đang chọn `.active.bg-primary.fg-white.rounded`, *Sinh viên*, *Bài tập*, *Báo cáo* dùng `.fg-white.fg-opacity-50`), hỗ trợ bấm chuyển mục đang chọn bằng JavaScript.
- **Khu vực nội dung chính (`main.col.p-7`):**
  - **Thanh tiêu đề đầu trang:** Tiêu đề `h1.h3.fw-bold.mb-0` *"Bảng điều khiển học phần Web"* bên trái; nút chuyển đổi **Dark Mode** và nút `button.btn-solid.theme-primary.btn-sm` *"+ Thêm bài tập"* bên phải.
  - **Hàng 4 thẻ chỉ số thống kê (`.row.g-5.mb-7` + `4 × md:col-3`):** Mỗi thẻ `.card.shadow-sm.border-0.h-100` hiển thị nhãn `.fg-3.text-sm`, số liệu nổi bật và thanh tiến độ cao `6px` (`--bs-progress-height: 6px`):
    - **Sinh viên:** `128` (`.fg-primary`) — thanh `.progress-bar.theme-primary` đạt `80%`.
    - **Đã nộp:** `96` (`.fg-success`) — thanh `.progress-bar.theme-success` đạt `75%`.
    - **Chưa nộp:** `32` (`.fg-warning`) — thanh `.progress-bar.theme-warning` đạt `25%`.
    - **Điểm TB:** `7.8` (`.fg-danger`) — thanh `.progress-bar.theme-danger` đạt `78%`.
  - **Khối Tiến độ theo chương (`.card.shadow-sm.border-0`):** Đầu thẻ `.card-header.bg-white.fw-bold` *"Tiến độ theo chương"* và danh sách phẳng `ul.list-group.list-group-flush` gồm 4 chương kèm huy hiệu `.badge.theme-*` (*Hoàn thành 100%*, *Đang học 85%*, *Đang học 70%*, *Mới mở 50%*).
- **Thẻ ngữ nghĩa HTML5, Responsive & Dark Mode:** Sử dụng chuẩn `<aside>`, `<nav>`, `<main>`, `<header>`, `<section>`, `<article>`, `<h1>`, `<h2>`, `<ul>`, `<li>`; tự động chuyển thanh bên thành thanh điều hướng ngang trên màn hình nhỏ (`< 768px`) và xếp 4 thẻ KPI theo 1 cột gọn gàng, lưu lựa chọn Dark Mode (`data-bs-theme`) qua `localStorage`. *(Bài tập không sử dụng tài nguyên ảnh ngoài theo đúng yêu cầu đề bài).*

## Cấu trúc thư mục

```text
ex30/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa, Admin Dashboard Bootstrap 6 (CDN), JS menu & Dark Mode
├── css/
│   └── style.css       # Quy định .sidebar (230px), --bs-progress-height (6px), Dark Mode & responsive
└── README.md           # Tài liệu mô tả bài tập
```

## Cách chạy

1. Đảm bảo máy tính có kết nối Internet để nạp **Bootstrap 6 (`6.0.0-alpha.2`)** từ CDN.
2. **Mở trực tiếp:** Nhấp đúp vào tệp `index.html` để mở trực tiếp trên trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
3. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex30/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng

- **HTML5:** Cấu trúc thẻ ngữ nghĩa chuẩn (`<aside>`, `<nav>`, `<main>`, `<header>`, `<section>`, `<article>`) cùng thuộc tính trợ năng (`role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, `aria-current="page"`, `aria-pressed`).
- **Bootstrap 6 (`6.0.0-alpha.2`):** Khung toàn màn hình (`.container-fluid.px-0 > .row.g-0.min-vh-100`), màu nền đảo (`.bg-inverse`, `.fg-white`, `.fg-opacity-50`), hệ thống lưới responsive (`row g-5`, `md:col-3`), lớp chủ đề thống nhất (`theme-primary`, `theme-success`, `theme-info`, `theme-warning`, `theme-danger`) cho nút, huy hiệu và thanh tiến độ, `list-group-flush`, và JS dạng ES Module (`type="module"`).
- **CSS3 & JavaScript (ES Module):** Tận dụng `@layer` của Bootstrap 6 để ghi đè gọn `.sidebar` và `--bs-progress-height`, responsive trên thiết bị di động, tương tác chọn mục menu và chuyển đổi chế độ Sáng/Tối (`data-bs-theme="dark" | "light"`) lưu bằng `localStorage`.

## Ảnh chụp giao diện

![Giao diện Bài 30 — Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)](../screenshots/ex30-screenshot.png)

## Thông tin tác giả

- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
