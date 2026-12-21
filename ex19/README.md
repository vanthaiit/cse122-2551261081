# Bài 19: Mũi Né – Huyền bí và quyến rũ

## Mô tả bài
Trang web giới thiệu **đồi cát Mũi Né (Phan Thiết, Bình Thuận)** được xây dựng theo bố cục 2 cột hiện đại, hỗ trợ hiển thị linh hoạt (responsive) trên nhiều kích thước màn hình và tích hợp chế độ tối (**Dark Mode**):
- **Cột trái (`300px`):** Hình ảnh đồi cát Mũi Né (`images/muine.jpg`) khai báo đầy đủ thuộc tính `width` và `height` giúp tránh giật bố cục (CLS), bo góc `8px` và có hiệu ứng bóng đổ (`box-shadow`).
- **Cột phải:**
  - Tiêu đề **"Mũi Né – Huyền bí và quyến rũ"** màu vàng đồng (`#C9A227`), cỡ chữ `28px`, có hiệu ứng bóng đổ nổi khối (`text-shadow`).
  - Khung nội dung viền nét đứt màu cam (`2px dashed #E07B00`), bo góc `8px`, gồm 2 đoạn văn giới thiệu khí hậu Phan Thiết và vẻ đẹp đồi cát Mũi Né – bờ biển Hòn Rơm với các từ khóa nổi bật.
- **Thẻ ngữ nghĩa HTML5:** Sử dụng chuẩn các thẻ `<header>`, `<main>`, `<article>`, `<figure>`, `<figcaption>`, `<section>`, `<footer>`, `<h1>`, `<p>`, `<strong>`.
- **Responsive & Dark Mode:** Tự động chuyển thành bố cục 1 cột trên thiết bị tablet/mobile (`<= 768px`, `<= 500px`); hỗ trợ nhận diện giao diện hệ thống (`prefers-color-scheme: dark`) và nút chuyển đổi sáng/tối lưu trạng thái bằng `localStorage`.

## Cấu trúc thư mục
```text
ex19/
├── index.html            # Cấu trúc trang HTML5 ngữ nghĩa và script chuyển Dark Mode
├── css/
│   └── style.css         # Định dạng bố cục 2 cột, hiệu ứng đổ bóng, responsive và dark mode
├── images/
│   ├── muine.jpg         # Ảnh đồi cát Mũi Né (864 × 1152)
│   └── screenshot.png    # Ảnh chụp giao diện kết quả
└── README.md             # Tài liệu mô tả bài tập
```

## Cách chạy
1. **Mở trực tiếp:** Nhấp đúp vào file `index.html` để mở bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
2. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex19/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng
- **HTML5:** Cấu trúc thẻ ngữ nghĩa chuẩn, khai báo `width`/`height` cho hình ảnh và thuộc tính hỗ trợ truy cập (`aria-label`, `aria-pressed`).
- **CSS3:** CSS Grid, CSS Custom Properties (biến màu cho Light/Dark Mode), `text-shadow`, `box-shadow`, `border: dashed`, và Media Queries (`@media`) cho responsive.
- **JavaScript (Vanilla JS):** Xử lý nút chuyển đổi Dark Mode và lưu lựa chọn người dùng qua `localStorage`.

## Ảnh chụp giao diện
![Giao diện Bài 19 — Mũi Né – Huyền bí và quyến rũ](images/screenshot.png)

## Thông tin tác giả
- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
