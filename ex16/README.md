# Bài 16: Danh sách việc cần làm (To-do App)

## Mô tả bài
Trang web xây dựng ứng dụng **Danh sách việc cần làm (To-do App)** bằng HTML5, CSS3 thuần (không dùng `color-mix()`) và JavaScript, hỗ trợ **Responsive**, **Dark Mode** và lưu dữ liệu qua `localStorage`:
- **Khung ứng dụng (`<article class="ung-dung">`):** Rộng tối đa `600px`, nền `#FFFFFF`, bo góc `12px`, `overflow: hidden` và đổ bóng `0 14px 34px rgba(0, 0, 0, 0.1)`.
- **Phần đầu (`<header>`):** Nền tím đậm `#6d28d9`, chữ trắng, `padding: 18px 24px`, hiển thị tiêu đề *"Danh sách việc cần làm"*, mô tả phụ và nút chuyển đổi **Dark Mode**.
- **Thanh nhập công việc (`<form class="thanh-nhap">`):** Gồm ô `<input>` (`flex: 1`) và nút **"Thêm"** (`#6d28d9`), hỗ trợ thêm công việc bằng cả phím **Enter** lẫn nút bấm và tự động xoá trắng ô nhập sau khi thêm.
- **Danh sách công việc (`<ul>` / `<li>` / `li.done`):**
  - Viền dưới `1px dashed #ede9fe`, mỗi dòng gồm ô đánh dấu vuông bo góc (`.o-kiem`), tên công việc (`.ten-viec`) và nút **"Xoá"** (`.nut-xoa`, nền `#fde2e2`, chữ `#b91c1c`, bo góc `6px`).
  - Bấm vào dòng hoặc ô kiểm để đánh dấu hoàn thành (`.o-kiem` tô tím `#6d28d9` kèm dấu `✓`, `.ten-viec` gạch ngang `line-through` và chuyển màu xám `#9ca3af`).
- **Chân danh sách (`<footer class="chan-trang">`):** Tự động cập nhật thống kê *"Còn X việc chưa hoàn thành"* sau mỗi thao tác thêm, xoá hoặc đánh dấu.
- **Thẻ ngữ nghĩa HTML5, Responsive & Dark Mode:** Sử dụng chuẩn `<main>`, `<article>`, `<header>`, `<form>`, `<section>`, `<ul>`, `<li>`, `<footer>`; tối ưu giao diện trên mobile (`<= 540px`) và lưu lựa chọn sáng/tối bằng `localStorage`.

## Cấu trúc thư mục
```text
ex16/
├── index.html            # Cấu trúc HTML5 ngữ nghĩa cho ứng dụng To-do App
├── css/
│   └── style.css         # Định dạng khung ứng dụng, danh sách, trạng thái .done, responsive & Dark Mode
├── js/
│   └── script.js         # Xử lý thêm/đánh dấu/xoá công việc, thống kê, lưu localStorage & Dark Mode
└── README.md             # Tài liệu mô tả bài tập
```

## Cách chạy
1. **Mở trực tiếp:** Nhấp đúp vào file `index.html` để mở trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
2. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex16/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng
- **HTML5:** Cấu trúc thẻ ngữ nghĩa chuẩn (`<article>`, `<header>`, `<form>`, `<section>`, `<footer>`) và thuộc tính trợ năng (`role="checkbox"`, `aria-checked`, `aria-live="polite"`).
- **CSS3:** Flexbox, viền nét đứt (`1px dashed #ede9fe`), CSS Custom Properties cho Light/Dark Mode (dùng mã màu hex và `rgba`, không dùng `color-mix()`) và Media Queries (`@media`) cho responsive.
- **JavaScript (Vanilla JS):** Thao tác DOM, quản lý mảng công việc, xử lý sự kiện `submit`/`click` (kèm `stopPropagation`), cập nhật thống kê và lưu dữ liệu bằng `localStorage`.

## Ảnh chụp giao diện
![Giao diện Bài 16 — Danh sách việc cần làm (To-do App)](../screenshots/ex16-screenshot.png)

## Thông tin tác giả
- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
