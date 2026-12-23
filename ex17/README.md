# Bài 17: Biểu mẫu Đăng ký tài khoản & Kiểm tra hợp lệ dữ liệu

## Mô tả bài
Trang web xây dựng biểu mẫu **Đăng ký tài khoản** có kiểm tra hợp lệ dữ liệu trực tiếp bằng JavaScript (realtime `input` và `submit`), hỗ trợ **Responsive** và **Dark Mode**:
- **Khung biểu mẫu (`<form class="the-dk">`):** Rộng tối đa `560px`, nền `#FFFFFF`, viền `#fed7aa`, bo góc `12px`, đặt trên nền trang kem cam `#fff7ed`.
- **4 trường dữ liệu được kiểm tra chặt chẽ:**
  1. **Họ và tên:** Không được để trống, tối thiểu 2 ký tự.
  2. **Email:** Đúng định dạng thư điện tử chuẩn (có `@` và tên miền phía sau, ví dụ `an.nv@tlu.edu.vn`).
  3. **Mật khẩu:** Phải có ít nhất 6 ký tự.
  4. **Xác nhận mật khẩu:** Không rỗng và phải khớp chính xác với ô Mật khẩu phía trên.
- **Phản hồi trực quan tức thời:**
  - Khi **không hợp lệ (`input.loi` + `.tb.loi`):** Viền đỏ `2px solid #dc2626`, nền hồng nhạt `#fef2f2`, thông báo `✗ [Lý do lỗi cụ thể]` màu `#dc2626`.
  - Khi **hợp lệ (`input.ok` + `.tb.ok`):** Viền xanh lá `2px solid #16a34a`, nền `#ffffff`, thông báo `✓ Hợp lệ.` màu `#16a34a`.
  - Kiểm tra ngay khi bấm nút **Đăng ký** (nền `#c2410c`, chữ trắng, rộng `100%`, bo góc `8px`) lẫn khi người dùng gõ sửa (`input` event).
- **Thẻ ngữ nghĩa HTML5, Responsive & Dark Mode:** Sử dụng chuẩn `<header>`, `<main>`, `<form>`, `<label>`, `<input>`, `<button>`, `<footer>` (không sử dụng ảnh ngoài); tối ưu hiển thị trên mobile (`<= 540px`) và hỗ trợ chuyển đổi sáng/tối lưu qua `localStorage`.

## Cấu trúc thư mục
```text
ex17/
├── index.html            # Cấu trúc biểu mẫu HTML5 ngữ nghĩa gồm 4 trường đăng ký
├── css/
│   └── style.css         # Định dạng khung .the-dk, trạng thái .loi / .ok, responsive & Dark Mode
├── js/
│   └── script.js         # Kiểm tra hợp lệ 4 trường (input & submit) và chuyển đổi Dark Mode
└── README.md             # Tài liệu mô tả bài tập
```

## Cách chạy
1. **Mở trực tiếp:** Nhấp đúp vào file `index.html` để mở trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
2. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex17/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng
- **HTML5:** Cấu trúc thẻ ngữ nghĩa chuẩn (`<header>`, `<main>`, `<form novalidate>`, `<footer>`) và thuộc tính trợ năng (`aria-describedby`, `aria-invalid`, `aria-live="polite"`, `role="status"`).
- **CSS3:** Flexbox, CSS Custom Properties cho Light/Dark Mode (dùng mã màu hex và `rgba`, không dùng `color-mix()`), hiệu ứng chuyển đổi trạng thái `.loi`/`.ok` và Media Queries (`@media`) cho responsive.
- **JavaScript (Vanilla JS):** Biểu thức chính quy kiểm tra email, xử lý sự kiện `input` và `submit`, đồng bộ xác nhận mật khẩu và lưu lựa chọn Dark Mode vào `localStorage`.

## Ảnh chụp giao diện
![Giao diện Bài 17 — Biểu mẫu Đăng ký tài khoản](../screenshots/ex17-screenshot.png)

## Thông tin tác giả
- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
