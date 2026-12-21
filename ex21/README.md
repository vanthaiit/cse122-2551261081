# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Mô tả bài
Trang web xây dựng **Cổng thông tin Hệ thống bài tập Lập trình Web** với bố cục **4 vùng rõ rệt** bằng `grid-template-areas` (`"banner banner banner" "menu main qc"`), thay thế hoàn toàn thẻ `<frameset>` lỗi thời, đồng thời hỗ trợ **Responsive** và **Dark Mode**:
- **Vùng Banner (`grid-area: banner`):** Kéo dài suốt 3 cột, nền đỏ `#C62828` kết hợp ảnh nền `images/Nen_banner.jpg`, hiển thị logo `images/LogoTT.gif` bên trái, tiêu đề *"Hệ thống bài tập Lập trình Web"* và nút chuyển đổi chế độ sáng/tối ở bên phải.
- **Vùng Menu dọc (`grid-area: menu`, rộng `200px`):** Nền chuyển sắc đỏ `#C62828 → #8E0000`, gồm 4 mục liên kết (*Ngôn ngữ HTML*, *Ngôn ngữ JavaScript*, *Các đối tượng trong JavaScript*, *CSS và bố cục hiện đại*) hỗ trợ tương tác chuyển đổi nội dung bài tập tương ứng.
- **Vùng Nội dung chính (`grid-area: main`):** Hiển thị tiêu đề bài tập, thanh chủ đề nền vàng nổi bật (*Đảo chuỗi*, *Phân tích chuỗi*, *Tìm và thay thế*) và khung bài thực hành (*Trung Tâm Tin học – ĐH KHTN*).
- **Vùng Quảng cáo (`grid-area: qc`):** Hiển thị 2 banner quảng cáo (`images/Qcao01.gif`, `images/Qcao02.gif`) có khai báo đầy đủ thuộc tính `width` và `height` giúp tránh giật bố cục (CLS).
- **Thẻ ngữ nghĩa HTML5:** Sử dụng đúng chuẩn các thẻ `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<figure>`, `<figcaption>`, `<h1>`, `<h2>`, `<ul>`, `<li>`, `<a>`, `<p>`.
- **Responsive & Dark Mode:** Tự động chuyển thành bố cục 2 cột trên tablet (`<= 960px`) và gộp về **1 cột** trên thiết bị di động (`<= 768px`, `<= 480px`); nhận diện giao diện hệ thống qua `prefers-color-scheme: dark` và lưu lựa chọn Dark Mode bằng `localStorage`.

## Cấu trúc thư mục
```text
ex21/
├── index.html            # Cấu trúc trang HTML5 ngữ nghĩa, Dark Mode và script chuyển mục bài tập
├── css/
│   └── style.css         # Định dạng CSS Grid Areas 4 vùng, responsive @media và Dark Mode
├── images/
│   ├── LogoTT.gif        # Logo Trung Tâm Tin học (108 × 44)
│   ├── Nen_banner.jpg    # Ảnh nền vùng Banner (1200 × 88)
│   ├── Qcao01.gif        # Ảnh quảng cáo 1 (200 × 120)
│   └── Qcao02.gif        # Ảnh quảng cáo 2 (200 × 120)
└── README.md             # Tài liệu mô tả bài tập
```

## Cách chạy
1. **Mở trực tiếp:** Nhấp đúp vào file `index.html` để mở trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
2. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex21/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng
- **HTML5:** Cấu trúc thẻ ngữ nghĩa chuẩn (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<figure>`), khai báo rõ `width`/`height` cho mọi hình ảnh và các thuộc tính trợ năng (`aria-label`, `aria-current`, `aria-pressed`).
- **CSS3:** CSS Grid (`grid-template-areas`, `grid-area`), Flexbox, Linear Gradient, CSS Custom Properties (biến màu Light/Dark Mode), và Media Queries (`@media`) cho responsive trên tablet/mobile.
- **JavaScript (Vanilla JS):** Xử lý nút chuyển đổi Dark Mode (lưu qua `localStorage`) và chuyển đổi nội dung bài tập khi chọn mục trên thanh menu dọc.

## Ảnh chụp giao diện
![Giao diện Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid Areas](<C:\Users\Admin\OneDrive\Hình ảnh\pic\ex21-screenshot.png>)

## Thông tin tác giả
- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
