# Bài 13: Đồng hồ số điện tử thời gian thực (`setInterval`)

## Mô tả bài
Trang web xây dựng **Đồng hồ số điện tử LED 7 thanh thời gian thực** theo định dạng `hh:mm:ss` kèm khung lời chào tự động theo giờ hệ thống, ứng dụng hàm **`color-mix()`** trong CSS hiện đại, hỗ trợ **Responsive** và **Dark Mode**:
- **Khung đồng hồ nền đen (`#000000`):** Hiển thị 6 chữ số (Giờ, Phút, Giây) bằng các ảnh LED 7 thanh `images/00.gif` → `images/09.gif` (`64 × 104`) ngăn cách bởi 2 dấu hai chấm nhấp nháy `images/haicham.gif` (`28 × 104`), tất cả khai báo đầy đủ thuộc tính `width` và `height`.
- **Thuật toán tách số & cập nhật mỗi giây:** Tách chữ số hàng chục (`Math.floor(n / 10)`) và hàng đơn vị (`n % 10`) để ánh xạ sang ảnh tương ứng, kết hợp `setInterval(capNhat, 1000)` giúp đồng hồ nhảy chính xác theo thời gian thực.
- **Lời chào theo giờ hệ thống:** Tự động hiển thị *"Chào buổi sáng"* (`0h–11h`), *"Chào buổi chiều"* (`12h–16h`) hoặc *"Chào buổi tối"* (`17h–23h`).
- **Ứng dụng `color-mix()` trong CSS3:** Toàn bộ màu phụ (`--muted`), viền (`--border`, `--greeting-border`, `--clock-border`), nền pha nhẹ (`--greeting-bg`, `--btn-bg`, `--btn-hover`) và bóng đổ (`--greeting-shadow`, `--clock-shadow`) đều được tính tự động từ 4 biến màu gốc (`--bg`, `--surface`, `--text`, `--accent`) bằng `color-mix(in srgb, ...)`, giúp chuyển đổi Light/Dark Mode đồng bộ mà không cần khai báo lại hàng loạt biến màu.
- **Thẻ ngữ nghĩa HTML5 & Responsive:** Sử dụng chuẩn `<header>`, `<main>`, `<section>`, `<time datetime="...">`, `<article>`, `<footer>`, `<h1>`, `<p>`, `<button>` và tự động co giãn kích thước chữ số LED trên tablet/mobile (`<= 768px`, `<= 480px`).

## Cấu trúc thư mục
```text
ex13/
├── index.html            # Cấu trúc HTML5 ngữ nghĩa với thẻ <time> và ảnh LED có width/height
├── css/
│   └── style.css         # Hệ thống màu dùng color-mix(), hiệu ứng nhấp nháy, responsive & Dark Mode
├── js/
│   └── script.js         # Logic tách hàng chục/đơn vị, setInterval(capNhat, 1000) & Dark Mode
├── images/
│   ├── 00.gif ... 09.gif # 10 ảnh chữ số LED 7 thanh (64 × 104)
│   └── haicham.gif       # Ảnh dấu hai chấm LED (28 × 104)
└── README.md             # Tài liệu mô tả bài tập
```

## Cách chạy
1. **Mở trực tiếp:** Nhấp đúp vào file `index.html` để mở trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
2. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex13/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng
- **HTML5:** Cấu trúc thẻ ngữ nghĩa chuẩn (`<time datetime="...">`, `<section>`, `<article>`), khai báo `width`/`height` cho toàn bộ ảnh LED và thuộc tính trợ năng (`aria-label`, `aria-live`, `aria-pressed`).
- **CSS3:** Hàm `color-mix(in srgb, ...)`, CSS Custom Properties cho Light/Dark Mode, `@keyframes` nhấp nháy dấu hai chấm, Flexbox và Media Queries (`@media`) cho responsive.
- **JavaScript (Vanilla JS):** Đối tượng `Date`, phép tách số `Math.floor(n / 10)` và `n % 10`, `setInterval(capNhat, 1000)` và lưu chế độ sáng/tối bằng `localStorage`.

## Ảnh chụp giao diện
![Giao diện Bài 13 — Đồng hồ số điện tử thời gian thực](../screenshots/ex13-screenshot.png)

## Thông tin tác giả
- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
