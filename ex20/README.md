# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Mô tả bài
Trang web xây dựng **Phòng thí nghiệm hiệu ứng ảnh** nâng cấp từ bộ lọc IE Filter cũ sang chuẩn **CSS3 Filter, Transform & SVG Filter** hiện đại, hỗ trợ **Responsive** và **Dark / Light Mode**:
- **Khung trưng bày ảnh (`.khung-anh`):** Nền tối `#1c2226`, bo góc `12px`, hiển thị hình ảnh `images/hoahong.gif` (khai báo đầy đủ `width="260"` và `height="180"` để tránh giật bố cục CLS) cùng dòng chữ nghệ thuật *"Special For You"* in nghiêng có hiệu ứng vàng ánh kim chuyển sắc bằng `linear-gradient` và `background-clip: text`.
- **Thanh điều khiển 13 nút hiệu ứng (`.thanh-nut`):** Gồm đầy đủ 13 nút *Gray*, *Xray*, *Invert*, *FlipH*, *FlipV*, *Glow*, *Shadow*, *Bold Shadow*, *DropShadow*, *Blur*, *Wave*, *Mask*, *Alpha*.
- **Tương tác mượt mà:** Mặc định chọn nút **Gray** (`filter: grayscale(1)`). Khi bấm vào bất kỳ nút nào, nút đó nổi bật với màu xanh (`#0d6efd`), cập nhật dòng trạng thái hiệu ứng hiện hành và áp dụng hiệu ứng lên ảnh với chuyển động mượt `transition`.
- **Bộ lọc SVG (`<filter id="song">`):** Sử dụng `feTurbulence` kết hợp `feDisplacementMap` để tạo hiệu ứng gợn sóng **Wave**.
- **Thẻ ngữ nghĩa HTML5, Responsive & Dark Mode:** Sử dụng chuẩn `<header>`, `<main>`, `<section>`, `<figure>`, `<figcaption>`, `<nav>`, `<footer>`, `<h1>`, `<button>`; tự động thích ứng bố cục trên tablet/mobile (`<= 768px`, `<= 480px`) và cho phép chuyển đổi linh hoạt giữa Dark Mode / Light Mode lưu bằng `localStorage`.

## Cấu trúc thư mục
```text
ex20/
├── index.html            # Cấu trúc HTML5 ngữ nghĩa, bộ lọc SVG #song và script điều khiển hiệu ứng
├── css/
│   └── style.css         # Định dạng 13 hiệu ứng CSS3 Filter/Transform, chữ ánh kim, responsive & Dark Mode
├── images/
│   └── hoahong.gif       # Ảnh hoa hồng mẫu (260 × 180)
└── README.md             # Tài liệu mô tả bài tập
```

## Cách chạy
1. **Mở trực tiếp:** Nhấp đúp vào file `index.html` để mở trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
2. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex20/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng
- **HTML5 & SVG:** Cấu trúc thẻ ngữ nghĩa chuẩn, khai báo `width`/`height` cho hình ảnh, thuộc tính trợ năng (`aria-pressed`, `aria-live`) và bộ lọc SVG `<filter id="song">`.
- **CSS3:** `filter` (`grayscale`, `invert`, `drop-shadow`, `blur`, `opacity`, `url(#song)`), `transform` (`scaleX(-1)`, `scaleY(-1)`), `mask-image`, `background-clip: text`, CSS Custom Properties cho Dark/Light Mode và `@media` responsive.
- **JavaScript (Vanilla JS):** Xử lý chuyển đổi 13 hiệu ứng ảnh, cập nhật trạng thái nút đang chọn và lưu chế độ sáng/tối qua `localStorage`.

## Ảnh chụp giao diện
![Giao diện Bài 20 — Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter](<C:\Users\Admin\OneDrive\Hình ảnh\pic\ex20-screenshot.png>)

## Thông tin tác giả
- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
