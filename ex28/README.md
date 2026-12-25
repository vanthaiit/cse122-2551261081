# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## Mô tả bài

Trang giới thiệu hành trình du lịch **Khám phá điểm đến** kết hợp **Carousel** (dựng trên CSS `scroll-snap` của Bootstrap 6) và **Nav Pills / Tab Content** với **Bootstrap 6 (`6.0.0-alpha.2`)**, đồng thời hỗ trợ **Responsive** và **Dark Mode**:

- **Khung trang & Tiêu đề (`<header class="container page-header">`):** Nền `.bg-1`, giới hạn `.container { max-width: 900px; }`, tiêu đề `h1.text-center.fg-primary.fw-bold` *"Khám phá điểm đến"* căn giữa kèm nút chuyển đổi chế độ **Sáng/Tối (Dark Mode)**.
- **Bộ trình chiếu ảnh (`div#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow`):**
  - Tự động phát khi mở trang với `data-bs-autoplay="true"` (Bootstrap 6 thay cho `data-bs-ride`).
  - Khối `.carousel-inner` gồm 3 slide `<figure class="carousel-item position-relative">`, ảnh cao cố định `360px` (`object-fit: cover`) có đầy đủ thuộc tính `width` và `height`, cùng hộp chú thích `<figcaption>` nền đen mờ 50% (`.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3`):
    - **Slide 1 (`.active`):** *Vịnh Hạ Long* (`images/1-vinh-ha-long.jpg`, `547 × 365`) — *"Kỳ quan thiên nhiên thế giới"*.
    - **Slide 2:** *Hang Sơn Đoòng* (`images/2-son-doong.jpg`, `209 × 148`) — *"Khám phá lòng đất kỳ vĩ"*.
    - **Slide 3:** *Thác Bản Giốc* (`images/3-thac-ban-gioc.jpg`, `552 × 362`) — *"Vẻ đẹp biên cương Việt Nam"*.
  - Hàng điều khiển phủ trên ảnh `.carousel-overlay-controls` gồm nút lùi (`data-bs-slide="prev"`), thanh chỉ mục `.carousel-indicators` (3 nút `data-bs-slide-to="0|1|2"`) và nút tiến (`data-bs-slide="next"`).
- **Thanh chuyển đổi 3 Tab (`ul.nav.nav-pills` + `.tab-content`):**
  - Căn giữa dưới Carousel bằng `.d-flex.justify-content-center.mt-9`, dùng `data-bs-toggle="tab"` chuyển đổi mượt giữa 3 khung nội dung trong `.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm`:
    - **Giới thiệu (`#t1`, `.show.active`):** *"Hành trình khám phá các danh thắng nổi tiếng Việt Nam với dịch vụ tiêu chuẩn 4 sao."*
    - **Lịch trình (`#t2`):** *"Ngày 1: Hà Nội - Hạ Long. Ngày 2: Quảng Bình - Sơn Đoòng. Ngày 3: Cao Bằng - Bản Giốc."*
    - **Chi phí (`#t3`):** *"Trọn gói 4.900.000đ/người (đã bao gồm vé tham quan, khách sạn và xe đưa đón)."*
- **Thẻ ngữ nghĩa HTML5, Responsive & Dark Mode:** Sử dụng chuẩn `<header>`, `<main>`, `<section>`, `<figure>`, `<figcaption>`, `<ul>`, `<li>`; tự động thu gọn chiều cao ảnh trình chiếu (`240px`) và căn lại tiêu đề trên màn hình di động (`< 576px`), lưu lựa chọn Dark Mode (`data-bs-theme`) qua `localStorage`.

## Cấu trúc thư mục

```text
ex28/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa, Carousel, Nav Pills/Tabs (Bootstrap 6) & Dark Mode
├── css/
│   └── style.css               # Giới hạn .container (900px), ảnh Carousel (360px), Dark Mode & responsive
├── images/
│   ├── 1-vinh-ha-long.jpg      # Ảnh Vịnh Hạ Long (547 × 365)
│   ├── 2-son-doong.jpg         # Ảnh Hang Sơn Đoòng (209 × 148)
│   └── 3-thac-ban-gioc.jpg     # Ảnh Thác Bản Giốc (552 × 362)
└── README.md                   # Tài liệu mô tả bài tập
```

## Cách chạy

1. Đảm bảo máy tính có kết nối Internet để nạp **Bootstrap 6 (`6.0.0-alpha.2`)** từ CDN.
2. **Mở trực tiếp:** Nhấp đúp vào tệp `index.html` để mở trực tiếp trên trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
3. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex28/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng

- **HTML5:** Cấu trúc thẻ ngữ nghĩa chuẩn (`<header>`, `<main>`, `<section>`, `<figure>`, `<figcaption>`), khai báo rõ `width`/`height` cho mọi hình ảnh và thuộc tính trợ năng (`role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-controls`, `aria-selected`, `aria-current`).
- **Bootstrap 6 (`6.0.0-alpha.2`):** Carousel `scroll-snap` (`.carousel-overlay`, `data-bs-autoplay="true"`, `.carousel-overlay-controls`), hộp chú thích dựng bằng utility classes (`.position-absolute`, `.bg-black.bg-opacity-50`), Nav Pills & Tab Content (`data-bs-toggle="tab"`, `.tab-pane`), thang khoảng cách 0–12 (`py-3`, `mt-5`, `p-7`, `mt-9`, `mb-12`) và JS dạng ES Module (`type="module"`).
- **CSS3 & JavaScript (ES Module):** Tùy chỉnh chiều rộng khung nội dung, chiều cao ảnh slide, responsive mobile và chuyển đổi chế độ Sáng/Tối (`data-bs-theme="dark" | "light"`) lưu bằng `localStorage`.

## Ảnh chụp giao diện

![Giao diện Bài 28 — Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)](../screenshots/ex28-screenshot.png)

## Thông tin tác giả

- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
