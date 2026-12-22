# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Mô tả bài
Trang web xây dựng **Bảng giá khoá học** gồm 3 gói dịch vụ bằng **100% CSS thuần** (không nạp Bootstrap), hỗ trợ **Responsive** và **Dark Mode**:
- **Lưới 3 cột bằng CSS Grid (`repeat(3, 1fr)`):** Trưng bày đồng đều 3 gói dịch vụ:
  - **Gói 1 — Starter (`CƠ BẢN`):** Giá `0 đ`, gồm *12 bài HTML/CSS*, *Video hướng dẫn*, *Hỗ trợ qua email*, nút *"Bắt đầu"*.
  - **Gói 2 — Pro (`PHỔ BIẾN NHẤT`, `.plan.hot`):** Giá `499 k/tháng`, gồm *30 bài HTML/CSS/JS*, *Bootstrap 6*, *Chấm bài + phản hồi*, *Hỗ trợ 1-1*, nút *"Đăng ký ngay"* nền tím chàm `#4f46e5` chữ trắng. Gói giữa được làm nổi bật bằng viền `2px solid #4f46e5`, nâng cao bằng `transform: translateY(-10px)` và đổ bóng `rgba(79, 70, 229, 0.22)`.
  - **Gói 3 — Team (`NÂNG CAO`):** Giá `1.2 tr/tháng`, gồm *Mọi quyền lợi gói Pro*, *Dự án nhóm*, *Mentor riêng*, nút *"Liên hệ"*.
- **Căn đều chiều cao & thẳng hàng nút đáy:** Mỗi thẻ `.plan` sử dụng Flexbox dọc (`flex-direction: column`) kết hợp danh sách quyền lợi `flex: 1` giúp 3 thẻ cao bằng nhau và các nút hành động luôn thẳng hàng ở đáy.
- **Thẻ ngữ nghĩa HTML5:** Sử dụng chuẩn `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<h1>`, `<h2>`, `<ul>`, `<li>`, `<p>`, `<a>`, `<button>`, không sử dụng hình ảnh ngoài.
- **Responsive & Dark Mode:** Trên màn hình hẹp (`<= 768px`), lưới tự chuyển về **1 cột** và bỏ `translateY` của gói Pro; hỗ trợ nhận diện giao diện hệ thống (`prefers-color-scheme: dark`) và nút chuyển đổi Sáng/Tối lưu bằng `localStorage`.

## Cấu trúc thư mục
```text
ex24/
├── index.html            # Cấu trúc HTML5 ngữ nghĩa và script chuyển đổi Dark Mode
├── css/
│   └── style.css         # CSS thuần: Grid 3 cột, Flexbox dọc, hiệu ứng .plan.hot, responsive & Dark Mode
└── README.md             # Tài liệu mô tả bài tập
```

## Cách chạy
1. **Mở trực tiếp:** Nhấp đúp vào file `index.html` để mở trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
2. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex24/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng
- **HTML5:** Cấu trúc thẻ ngữ nghĩa chuẩn và thuộc tính hỗ trợ truy cập (`aria-label`, `aria-pressed`).
- **CSS3 (thuần, không dùng Bootstrap):** CSS Grid (`repeat(3, 1fr)`), Flexbox (`flex-direction: column`, `flex: 1`), `transform: translateY()`, `box-shadow`, CSS Custom Properties cho Light/Dark Mode và Media Queries (`@media`).
- **JavaScript (Vanilla JS):** Xử lý nút chuyển đổi Dark Mode và lưu lựa chọn người dùng qua `localStorage`.

## Ảnh chụp giao diện
![Giao diện Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp](../screenshots/ex24-screenshot.png)

## Thông tin tác giả
- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
