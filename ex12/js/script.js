const Ten_thu = [
  "Chủ nhật",
  "Thứ Hai",
  "Thứ Ba",
  "Thứ Tư",
  "Thứ Năm",
  "Thứ Sáu",
  "Thứ Bảy",
];
function inLich(d) {
  const o = document.querySelectorAll("#ket-qua div");
  o[0].textContent = d.getFullYear();
  o[1].textContent = "Tháng " + (d.getMonth() + 1);
  o[2].textContent = d.getDate();
  o[3].textContent = Ten_thu[d.getDay()];
}

// Lời chào theo giờ máy tính
function chaoTheoGio() {
  const gio = new Date().getHours();
  let cau = "Chào buổi tối!";
  if (gio < 12) cau = "Chào buổi sáng!";
  else if (gio < 18) cau = "Chào buổi chiều!";
  document.getElementById("loi-chao").textContent = cau;
}
document.getElementById("form-lich").addEventListener("submit", function (e) {
  e.preventDefault(); // Ngăn chặn việc trình duyệt tự động tải lại trang
  const ngay = +document.getElementById("o-ngay").value; // Lấy giá trị của thẻ có id là o-ngay, .value trả về string nên cần dấu + ở trước để ép kiểu
  const thang = +document.getElementById("o-thang").value;
  const nam = +document.getElementById("o-nam").value;
  const d = new Date(nam, thang - 1, ngay); // Hàm date có thể xử lý được năm nhuận...
  // người dùng có thể nhập sai lịch, min max không xử lý được tình huống đó, ví dụ 31/02 là sai, Js sẽ không báo lỗi mà tự động cập nhật những giá trị của biến d thành ngày tháng gần nhất.
  // Kiểm tra ngày hợp lệ (ví dụ 31/02 là sai)
  if (
    d.getFullYear() !== nam ||
    d.getMonth() !== thang - 1 ||
    d.getDate() !== ngay
  ) {
    alert("Ngày tháng không hợp lệ, bạn kiểm tra lại nhé!");
    return;
  }
  inLich(d);
});

// Khi mở trang: hiện ngày hôm nay
inLich(new Date());
chaoTheoGio();
