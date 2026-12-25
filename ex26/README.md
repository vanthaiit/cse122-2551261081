# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap 6

## Mô tả bài

Trang biểu mẫu **Đăng ký Câu lạc bộ Lập trình Web** được xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp CSS tùy chỉnh và JavaScript, hỗ trợ **Responsive**, **Dark Mode** và kiểm tra hợp lệ trực tiếp trên biểu mẫu:

- **Khung thẻ căn giữa (`.card.club-card.shadow-sm.mx-auto`):** Giới hạn chiều rộng tối đa `720px` trong `.container` trên nền `body.bg-1.py-7`.
- **Tiêu đề biểu mẫu (`.card-header`):** Nền xanh lá `.bg-success.fg-contrast-success.fw-bold.fs-lg` hiển thị tiêu đề *"Đăng ký Câu lạc bộ Lập trình Web"* kèm nút chuyển đổi chế độ **Sáng/Tối (Dark Mode)**.
- **Lưới biểu mẫu (`<form id="frmClb" class="row g-5" data-bs-validate>`):**
  - **Hàng 1 (2 cột `md:col-6`):** *Họ và tên* (`#hoTen`, bắt buộc) và *Mã sinh viên* (`#maSv`, bắt buộc) sử dụng `.form-field` và `input.form-control`.
  - **Hàng 2 (2 cột `md:col-6`):** *Email* (`#email`, `type="email"`, bắt buộc) và danh sách chọn *Lớp* (`<select id="lop" class="form-control">`) gồm `64KTPM1`, `64KTPM2`, `64CNTT1`, `64HTTT1`.
  - **Hàng 3 (`col-12`):** Nhóm radio *Kỹ năng yêu thích* bọc bằng `<fieldset>` / `<legend>`, sắp xếp nằm ngang với `.d-flex.flex-wrap.gap-7` gồm 3 lựa chọn `input.radio` (*HTML5 / CSS3* mặc định chọn, *JavaScript*, *Bootstrap 6*).
  - **Hàng 4 (`col-12`):** Ô văn bản *Mục tiêu tham gia* (`textarea.form-control`, `rows="3"`).
  - **Hàng 5 (`col-12 form-field`):** Ô đánh dấu `input.check` (`checked`, `required`) kèm nhãn *"Tôi cam kết tham gia đầy đủ các buổi sinh hoạt CLB"*.
  - **Hàng 6 (`col-12 text-end`):** Hai nút `button.btn-solid.theme-secondary` (*Nhập lại*) và `button.btn-solid.theme-success` (*Đăng ký ngay*).
- **Hộp thông báo kết quả & tương tác JS (`js/script.js`):** Khi nhấn *"Đăng ký ngay"*, chặn tải lại trang (`e.preventDefault()`), kiểm tra hợp lệ (`checkValidity()`), nếu đạt sẽ hiển thị `#ketQua` (`.alert.theme-success`) với nội dung `"Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ..."`. Khi nhấn *"Nhập lại"*, tự động ẩn lại thông báo.
- **Thẻ ngữ nghĩa HTML5, Responsive & Dark Mode:** Sử dụng chuẩn `<main>`, `<section>`, `<header>`, `<h1>`, `<form>`, `<fieldset>`, `<legend>`, `<label>`; tự động xếp 1 cột gọn gàng trên màn hình nhỏ (`< 768px` và `< 576px`), lưu lựa chọn Dark Mode (`data-bs-theme`) qua `localStorage`. *(Bài tập không sử dụng tài nguyên ảnh ngoài theo đúng yêu cầu đề bài).*

## Cấu trúc thư mục

```text
ex26/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa, biểu mẫu Bootstrap 6 (CDN) & nút Dark Mode
├── css/
│   └── style.css       # Quy định .club-card (max-width: 720px), Dark Mode & responsive mobile
├── js/
│   └── script.js       # Xử lý submit/reset biểu mẫu, hiển thị #ketQua và chuyển đổi Dark Mode
└── README.md           # Tài liệu mô tả bài tập
```

## Cách chạy

1. Đảm bảo máy tính có kết nối Internet để nạp **Bootstrap 6 (`6.0.0-alpha.2`)** từ CDN.
2. **Mở trực tiếp:** Nhấp đúp vào tệp `index.html` để mở trực tiếp trên trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
3. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex26/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng

- **HTML5:** Cấu trúc thẻ ngữ nghĩa chuẩn (`<main>`, `<section>`, `<header>`, `<form>`, `<fieldset>`, `<legend>`, `<label>`) cùng thuộc tính trợ năng (`role="alert"`, `aria-live="polite"`, `aria-labelledby`, `aria-pressed`).
- **Bootstrap 6 (`6.0.0-alpha.2`):** Hệ thống lưới 12 cột tiền tố breakpoint (`row g-5`, `md:col-6`, `col-12`), bố cục trường `.form-field`, điều khiển `.form-control` / `.radio` / `.check`, nút `.btn-solid.theme-*`, thông báo `.alert.theme-success`, xác thực `:user-invalid` qua `data-bs-validate`, và JS dạng ES Module (`type="module"`).
- **CSS3 & JavaScript (Vanilla JS):** Tùy chỉnh `.club-card`, responsive trên mobile, chuyển đổi chế độ Sáng/Tối (`data-bs-theme="dark" | "light"`) lưu qua `localStorage` và xử lý xác thực/hiển thị kết quả biểu mẫu.

## Ảnh chụp giao diện

![Giao diện Bài 26 — Form đăng ký CLB Lập trình Web với Bootstrap 6](../screenshots/ex26-screenshot.png)

## Thông tin tác giả

- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
