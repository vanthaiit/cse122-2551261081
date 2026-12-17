# Bài 15: Máy tính bỏ túi (Calculator)

## Mô tả
Trang mô phỏng **máy tính bỏ túi** hoạt động thực tế với:
- **Vỏ máy tính** (`.may-tinh`): rộng `320px`, nền `#111827`, bo góc `16px`, đổ bóng sâu.
- **Màn hình hiển thị** (`.man-hinh`): nền xanh rêu tối (`#022c22`), chữ xanh lá sáng (`#4ade80`), phông monospace, căn phải, gồm dòng biểu thức (`.phep-tinh`) và dòng kết quả cỡ `34px` (`.ket-qua`).
- **Bàn phím lưới 4 cột × 5 hàng** (`.ban-phim`): kết xuất tự động bằng JavaScript từ mảng đối tượng `nutBamList`, hỗ trợ nút `0` rộng 2 cột (`grid-column: span 2`), các phép tính `+`, `−`, `×`, `÷`, `%`, `( )`, nút xóa `C` và nút `=`. Hỗ trợ cả bấm chuột và nhập từ bàn phím.

## Cấu trúc thư mục
- `index.html` — Cấu trúc vỏ máy tính, màn hình hiển thị và vùng chứa bàn phím (`#ban-phim`).
- `css/style.css` — Định dạng vỏ máy tính, màn hình hiển thị và lưới nút bấm 4×5.
- `js/script.js` — Mảng dữ liệu nút bấm `nutBamList`, hàm kết xuất bàn phím và bộ xử lý tính toán biểu thức.

## Cách chạy
1. Mở trực tiếp file `index.html` bằng trình duyệt web (Chrome, Edge, Firefox...).
2. Hoặc mở trong VS Code và dùng tiện ích **Live Server** (*Open with Live Server*).

## Tác giả
- **Tác giả:** vanthaiit
- **MSSV:** 2551261081
- **Email:** quachthai2k7nb@gmail.com
