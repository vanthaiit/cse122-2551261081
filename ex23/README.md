# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Mô tả bài
Trang web xây dựng **Thư viện ảnh — Hiệu ứng Hover** trưng bày 6 danh thắng nổi tiếng của Việt Nam trên lưới 3 cột hiện đại, hỗ trợ **Responsive** và **Dark Mode**:
- **Lưới ảnh 3 cột (`.luoi-anh`):** Bố trí 6 bức ảnh danh thắng (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*, *Fansipan*, *Đồng bằng sông Cửu Long*, *Động Phong Nha*) bằng CSS Grid (`repeat(3, 1fr)`).
- **Ô ảnh & hiệu ứng Hover Zoom (`.o-anh`):** Mỗi ô ảnh bo góc `12px`, đổ bóng mềm, cắt tràn khung bằng `overflow: hidden`; ảnh bên trong có chiều cao `180px` (`object-fit: cover`), khai báo đầy đủ thuộc tính `width` và `height` khớp kích thước gốc để tránh giật bố cục (CLS), và phóng to mượt mà khi rê chuột (`.o-anh:hover img { transform: scale(1.12); }`).
- **Lớp phủ đáy ảnh (`.lop-phu`):** Định vị bằng `position: absolute` ở đáy mỗi ô ảnh với nền chuyển sắc `linear-gradient` từ trong suốt sang đen mờ giúp tên địa danh hiển thị rõ nét trên mọi bức ảnh.
- **Thẻ ngữ nghĩa HTML5:** Sử dụng chuẩn các thẻ `<header>`, `<main>`, `<section>`, `<figure>`, `<figcaption>`, `<footer>`, `<h1>`, `<p>`, `<button>`.
- **Responsive & Dark Mode:** Tự động thu gọn thành 2 cột trên tablet (`<= 768px`) và 1 cột trên điện thoại (`<= 480px`); nhận diện giao diện hệ thống qua `prefers-color-scheme: dark` và cho phép chuyển đổi sáng/tối lưu trạng thái bằng `localStorage`.

## Cấu trúc thư mục
```text
ex23/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa và script chuyển đổi Dark Mode
├── css/
│   └── style.css               # Lưới CSS Grid 3 cột, hiệu ứng Hover Zoom, lớp phủ gradient, responsive & Dark Mode
├── images/
│   ├── 1-vinh-ha-long.jpg      # Ảnh Vịnh Hạ Long (547 × 365)
│   ├── 2-hang-son-doong.jpg    # Ảnh Hang Sơn Đoòng (209 × 148)
│   ├── 3-thac-ban-gioc.jpg     # Ảnh Thác Bản Giốc (552 × 362)
│   ├── 4-fansipan.jpg          # Ảnh Fansipan (597 × 335)
│   ├── 5-mekong.jpg            # Ảnh Đồng bằng sông Cửu Long (270 × 148)
│   └── 6-dong-phong-nha.jpg    # Ảnh Động Phong Nha (270 × 148)
└── README.md                   # Tài liệu mô tả bài tập
```

## Cách chạy
1. **Mở trực tiếp:** Nhấp đúp vào file `index.html` để mở trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
2. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex23/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng
- **HTML5:** Cấu trúc thẻ ngữ nghĩa chuẩn (`<figure>`, `<figcaption>`, `<section>`), khai báo `width`/`height` cho tất cả hình ảnh và thuộc tính hỗ trợ truy cập (`tabindex`, `aria-label`, `aria-pressed`).
- **CSS3:** CSS Grid, `overflow: hidden`, `object-fit: cover`, `transform: scale(1.12)`, `transition`, `position: absolute`, `linear-gradient`, CSS Custom Properties cho Light/Dark Mode và `@media` responsive.
- **JavaScript (Vanilla JS):** Xử lý nút chuyển đổi Dark Mode và lưu lựa chọn người dùng qua `localStorage`.

## Ảnh chụp giao diện
![Giao diện Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom](../screenshots/ex23-screenshot.png)

## Thông tin tác giả
- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
