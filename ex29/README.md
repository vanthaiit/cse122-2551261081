# Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

## Mô tả bài

Trang quản trị **Bảng kết quả học tập** được thiết kế bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp CSS tùy chỉnh và JavaScript (ES Module), trình bày bảng dữ liệu sinh viên đáp ứng kèm huy hiệu trạng thái, thanh phân trang tương tác và **Dark Mode**:

- **Khung thẻ nội dung (`.container > .card.shadow-sm > .card-body.p-7`):** Đặt trên nền xám nhạt `body.bg-1.py-7`.
- **Thanh tiêu đề & huy hiệu học kỳ (`.d-flex.justify-content-between.align-items-center.mb-5`):**
  - Bên trái là tiêu đề `<h1 class="h4 fw-bold mb-0">` *"Bảng kết quả học tập"*.
  - Bên phải là huy hiệu `span.badge.badge-lg.theme-primary` *"Học kỳ 2 - 2026"* kết hợp nút chuyển đổi chế độ **Sáng/Tối (Dark Mode)**.
- **Bảng dữ liệu đáp ứng (`.table-responsive > table.table.table-striped.table-hover.align-middle`):**
  - Đầu bảng dùng `<thead data-bs-theme="dark">` (thay cho `.table-dark` ở Bootstrap 6) gồm 6 cột `<th scope="col">`: `#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`.
  - Thân bảng `<tbody>` hiển thị danh sách 5 sinh viên kèm huy hiệu `.badge.theme-success` (*Đạt*) và `.badge.theme-warning` (*Thi lại*):
    1. `2251172001` — Nguyễn Văn An — `64KTPM1` — `8.6` — **Đạt**
    2. `2251172002` — Trần Thị Bình — `64KTPM1` — `7.9` — **Đạt**
    3. `2251172003` — Lê Hoàng Cường — `64KTPM2` — `6.5` — **Đạt**
    4. `2251172004` — Phạm Minh Dũng — `64KTPM2` — `4.2` — **Thi lại**
    5. `2251172005` — Hoàng Thu Hà — `64CNTT1` — `9.1` — **Đạt**
- **Thanh phân trang tương tác (`<nav aria-label="..."> > ul.pagination.justify-content-center.mb-0`):** Gồm nút *Trước* (`.page-item.disabled`), trang `1` (`.page-item.active`, `aria-current="page"`), trang `2`, trang `3` và nút *Sau*. Đoạn `<script type="module">` cho phép bấm chuyển đổi trạng thái `.active` giữa các trang `1`, `2`, `3` cũng như cập nhật trạng thái nút *Trước* / *Sau*.
- **Thẻ ngữ nghĩa HTML5, Responsive & Dark Mode:** Sử dụng chuẩn `<main>`, `<section>`, `<header>`, `<h1>`, `<table>`, `<thead>`, `<tbody>`, `<th scope="col|row">`, `<nav>`, `<ul>`, `<li>`; tự động bật thanh cuộn ngang cho bảng trên màn hình nhỏ (`375px` / `< 576px`) và lưu lựa chọn Dark Mode (`data-bs-theme`) qua `localStorage`. *(Bài tập không sử dụng tài nguyên ảnh ngoài theo đúng yêu cầu đề bài).*

## Cấu trúc thư mục

```text
ex29/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa, bảng Bootstrap 6, phân trang tương tác & Dark Mode
├── css/
│   └── style.css       # Định dạng chống vỡ cột bảng, giao diện Dark Mode & responsive mobile
└── README.md           # Tài liệu mô tả bài tập
```

## Cách chạy

1. Đảm bảo máy tính có kết nối Internet để nạp **Bootstrap 6 (`6.0.0-alpha.2`)** từ CDN.
2. **Mở trực tiếp:** Nhấp đúp vào tệp `index.html` để mở trực tiếp trên trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
3. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex29/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng

- **HTML5:** Cấu trúc thẻ ngữ nghĩa chuẩn (`<main>`, `<section>`, `<header>`, `<table>`, `<thead>`, `<tbody>`, `<th scope="col|row">`, `<nav>`) và thuộc tính trợ năng (`aria-label`, `aria-current="page"`, `aria-disabled`, `aria-pressed`).
- **Bootstrap 6 (`6.0.0-alpha.2`):** Bảng đáp ứng (`.table-responsive`, `.table-striped`, `.table-hover`, `.align-middle`), đầu bảng tối (`<thead data-bs-theme="dark">`), huy hiệu theo chủ đề (`.badge.theme-primary`, `.badge.badge-lg`, `.theme-success`, `.theme-warning`), phân trang (`.pagination`) và JS dạng ES Module (`type="module"`).
- **CSS3 & JavaScript (ES Module):** Tùy chỉnh responsive cho thanh tiêu đề trên mobile, xử lý chuyển trạng thái phân trang `.active` / `.disabled` và chuyển đổi chế độ Sáng/Tối (`data-bs-theme="dark" | "light"`) lưu qua `localStorage`.

## Ảnh chụp giao diện

![Giao diện Bài 29 — Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)](../screenshots/ex29-screenshot.png)

## Thông tin tác giả

- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
