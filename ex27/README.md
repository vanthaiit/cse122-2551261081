# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion (Bootstrap 6)

## Mô tả bài

Trang **Danh lam thắng cảnh** kết hợp 3 thành phần tương tác cốt lõi của **Bootstrap 6 (`6.0.0-alpha.2`)** gồm **Card**, **Dialog** (`<dialog>` gốc của trình duyệt) và **Accordion** dựng trên thẻ `<details>`, đồng thời hỗ trợ **Responsive** và **Dark Mode**:

- **Tiêu đề & Nút Dark Mode (`<header class="container page-header">`):** Tiêu đề *"Danh lam thắng cảnh"* căn giữa màu đỏ (`.text-center.fg-danger`) đi kèm nút chuyển đổi chế độ **Sáng/Tối** ở góc phải.
- **Lưới 3 thẻ địa danh (`.row.g-7` + `sm:col-6 lg:col-4`):**
  - **Hang Sơn Đoòng** (`images/2-son-doong.jpg`, `209 × 148`) — *"Hang động tự nhiên lớn nhất thế giới tại Quảng Bình."*
  - **Đồng bằng sông Cửu Long** (`images/5-mekong.jpg`, `270 × 148`) — *"Chợ nổi, miệt vườn trái cây và văn hóa sông nước miền Tây."*
  - **Động Phong Nha** (`images/6-phong-nha.jpg`, `270 × 148`) — *"Hệ thống thạch nhũ kỳ ảo bên dòng sông Son xanh biếc."*
  - Mỗi thẻ dùng `<article class="card h-100 shadow-sm">`, ảnh `.card-img-top` cao `175px` (`object-fit: cover`) có đầy đủ `width` và `height`, cùng nút `button.btn-solid.theme-danger.mt-auto.w-100` *"Chi tiết"* gắn `data-bs-toggle="dialog"`, `data-bs-target="#md"`, `data-title` và `data-info`.
- **Khối Câu hỏi thường gặp (`#ac.accordion.theme-primary.shadow-sm`):** Dựng bằng 2 thẻ `<details class="accordion-item" name="ac">` với `<summary class="accordion-header">` kèm biểu tượng `svg.accordion-icon` và `.accordion-body`:
  - *Kinh nghiệm du lịch* (mặc định mở với thuộc tính `open`): *"Nên đặt vé trước 2 tuần và chuẩn bị trang phục phù hợp theo mùa."*
  - *Chi phí dự kiến* (mặc định đóng): *"Chi phí trung bình từ 2.500.000đ đến 5.500.000đ/người."*
  - Nhờ dùng chung `name="ac"`, khi mở mục này thì mục kia tự động đóng mà không cần JavaScript.
- **Hộp thoại chi tiết (`<dialog class="dialog" id="md">`):** Gồm `.dialog-header` (`#mdTitle` và `.btn-close`), `.dialog-body#mdBody` và `.dialog-footer` (nút *"Đóng"* `data-bs-dismiss="dialog"`). Lắng nghe sự kiện `show.bs.dialog` trong `<script type="module">` để đọc `data-title` và `data-info` từ `event.relatedTarget` cập nhật động theo địa danh vừa bấm.
- **Thẻ ngữ nghĩa HTML5, Responsive & Dark Mode:** Sử dụng chuẩn `<header>`, `<main>`, `<section>`, `<article>`, `<details>`, `<summary>`, `<dialog>`; bố cục tự động co giãn 1 cột (`< 576px`), 2 cột (`>= 576px`) và 3 cột (`>= 1024px`), lưu lựa chọn Dark Mode (`data-bs-theme`) qua `localStorage`.

## Cấu trúc thư mục

```text
ex27/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa, Card, Accordion, Dialog (Bootstrap 6) & JS module
├── css/
│   └── style.css               # Định dạng .card-img-top (175px, object-fit: cover), Dark Mode & responsive
├── images/
│   ├── 2-son-doong.jpg         # Ảnh Hang Sơn Đoòng (209 × 148)
│   ├── 5-mekong.jpg            # Ảnh Đồng bằng sông Cửu Long (270 × 148)
│   └── 6-phong-nha.jpg         # Ảnh Động Phong Nha (270 × 148)
└── README.md                   # Tài liệu mô tả bài tập
```

## Cách chạy

1. Đảm bảo máy tính có kết nối Internet để nạp **Bootstrap 6 (`6.0.0-alpha.2`)** từ CDN.
2. **Mở trực tiếp:** Nhấp đúp vào tệp `index.html` để mở trực tiếp trên trình duyệt web bất kỳ (Chrome, Edge, Firefox...).
3. **Dùng Live Server:** Mở thư mục dự án bằng VS Code, nhấp chuột phải vào `ex27/index.html` và chọn **Open with Live Server**.

## Công nghệ sử dụng

- **HTML5:** Cấu trúc thẻ ngữ nghĩa chuẩn (`<header>`, `<main>`, `<section>`, `<article>`, `<details>`, `<summary>`, `<dialog>`), khai báo rõ `width`/`height` cho mọi hình ảnh và thuộc tính trợ năng (`aria-label`, `aria-labelledby`, `aria-pressed`).
- **Bootstrap 6 (`6.0.0-alpha.2`):** Hệ thống lưới responsive (`row g-7`, `sm:col-6`, `lg:col-4`), Card đồng chiều cao (`card h-100`), nút `btn-solid theme-danger` / `theme-secondary`, Accordion gốc trên `<details>`, Dialog gốc trên `<dialog>` (`show.bs.dialog`), và JS dạng ES Module (`type="module"`).
- **CSS3 & JavaScript (ES Module):** Tùy chỉnh `.card-img-top`, cập nhật nội dung hộp thoại động qua `event.relatedTarget` và hỗ trợ chuyển đổi chế độ Sáng/Tối (`data-bs-theme="dark" | "light"`) lưu bằng `localStorage`.

## Ảnh chụp giao diện

![Giao diện Bài 27 — Trang sản phẩm du lịch với Card, Modal & Accordion (Bootstrap 6)](../screenshots/ex27-screenshot.png)

## Thông tin tác giả

- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
