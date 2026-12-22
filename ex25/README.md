# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 6)

## Mô tả bài
Trang chủ du lịch **CSE.TLU Travel** được xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp CSS tùy chỉnh, hỗ trợ **Responsive** (Navbar Drawer & lưới 12 cột) và **Dark Mode**:
- **Thanh điều hướng (`.navbar`):** Dùng `<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">` gồm thương hiệu **CSE.TLU Travel**, nút thu gọn `button.btn-icon.navbar-toggler` mở menu trượt `<dialog class="drawer drawer-end" id="menu">` trên màn hình dưới `1024px`, danh sách `ul.nav.navbar-nav.ms-auto` (*Trang chủ*, *Điểm đến*, *Liên hệ*) và nút chuyển đổi **Dark Mode**.
- **Khối tiêu đề mở đầu (Hero Banner):** Đặt trong `.container.py-7` với khối `.p-7.mb-7.bg-white.rounded-5.shadow-sm`, tiêu đề `h1.fs-3xl.fw-bold` *"Khám phá Việt Nam"* và mô tả *"Giao diện sử dụng Bootstrap Navbar và Grid 12 cột"*.
- **Danh sách 3 địa danh trên lưới 12 cột (`.row.g-7` + `.md:col-4`):**
  - **Vịnh Hạ Long** (`images/1-vinh-ha-long.jpg`, `547 × 365`) — *"Kỳ quan thiên nhiên thế giới với hàng nghìn đảo đá vôi."*
  - **Thác Bản Giốc** (`images/3-thac-ban-gioc.jpg`, `552 × 362`) — *"Thác nước hùng vĩ bậc nhất vùng biên giới phía Bắc."*
  - **Đỉnh Fansipan** (`images/4-fansipan.jpg`, `597 × 335`) — *"Nóc nhà Đông Dương giữa biển mây Tây Bắc."*
  - Cả 3 thẻ dùng `.card.h-100.shadow-sm` đồng chiều cao, ảnh `.card-img-top` cao `180px` (`object-fit: cover`) có đầy đủ `width` và `height`, cùng nút `a.btn-outline.theme-primary.btn-sm.align-self-start` *"Xem thêm"* thẳng hàng ở đáy.
- **Chân trang (`<footer>`):** Nền đen chữ trắng `.bg-black.fg-white.text-center.py-5.mt-7` hiển thị `© 2026 CSE.TLU - Bootstrap 6`.
- **Thẻ ngữ nghĩa HTML5, Responsive & Dark Mode:** Sử dụng chuẩn `<header>`, `<nav>`, `<dialog>`, `<main>`, `<section>`, `<article>`, `<footer>`; nạp JS Bootstrap 6 dưới dạng `type="module"` và lưu lựa chọn Dark Mode (`data-bs-theme`) qua `localStorage`.

## Cấu trúc thư mục
```text
ex25/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa sử dụng Bootstrap 6 (CDN) & Dark Mode
├── css/
│   └── style.css               # Định dạng .card-img-top (180px, object-fit: cover), Dark Mode & responsive
├── images/
│   ├── 1-vinh-ha-long.jpg      # Ảnh Vịnh Hạ Long (547 × 365)
│   ├── 3-thac-ban-gioc.jpg     # Ảnh Thác Bản Giốc (552 × 362)
│   └── 4-fansipan.jpg          # Ảnh Đỉnh Fansipan (597 × 335)
└── README.md                   # Tài liệu mô tả bài tập
```

## Cách chạy
1. Đảm bảo máy tính có kết nối Internet để tải **Bootstrap 6 (`6.0.0-alpha.2`)** từ CDN.
2. **Mở trực tiếp:** Nhấp đúp vào file `index.html` để mở trực tiếp bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
3. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex25/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng
- **HTML5:** Cấu trúc thẻ ngữ nghĩa chuẩn (`<header>`, `<nav>`, `<dialog>`, `<main>`, `<section>`, `<article>`, `<footer>`), khai báo rõ `width`/`height` cho mọi hình ảnh và thuộc tính trợ năng (`aria-label`, `aria-current`, `aria-pressed`).
- **Bootstrap 6 (`6.0.0-alpha.2`):** Navbar với Drawer (`lg:navbar-expand`, `<dialog class="drawer">`), hệ thống lưới 12 cột tiền tố breakpoint (`row g-7`, `md:col-4`), thang khoảng cách 13 bậc (`py-7`, `p-7`, `mb-7`, `py-5`), thẻ đồng chiều cao (`card h-100`) và JS dạng ES Module (`type="module"`).
- **CSS3 & JavaScript (Vanilla JS):** Tùy chỉnh `.card-img-top`, hỗ trợ chuyển đổi chế độ sáng/tối (`data-bs-theme="dark" | "light"`) lưu bằng `localStorage`.

## Ảnh chụp giao diện
![Giao diện Bài 25 — Trang du lịch với Navbar & Grid (Bootstrap 6)](../screenshots/ex25-screenshot.png)

## Thông tin tác giả
- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
