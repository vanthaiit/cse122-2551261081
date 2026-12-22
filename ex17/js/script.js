(function () {
  // 1. Kiểm tra hợp lệ biểu mẫu Đăng ký tài khoản
  const formEl = document.getElementById("form-dang-ky");
  const hoTenEl = document.getElementById("ho-ten");
  const emailEl = document.getElementById("email");
  const matKhauEl = document.getElementById("mat-khau");
  const xacNhanEl = document.getElementById("xac-nhan-mk");

  const tbHoTen = document.getElementById("tb-ho-ten");
  const tbEmail = document.getElementById("tb-email");
  const tbMatKhau = document.getElementById("tb-mat-khau");
  const tbXacNhan = document.getElementById("tb-xac-nhan-mk");
  const ketQuaEl = document.getElementById("ket-qua-dk");

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function datTrangThai(inputEl, tbEl, hopLe, thongBaoLoi) {
    inputEl.classList.remove("loi", "ok");
    tbEl.classList.remove("loi", "ok");

    if (hopLe) {
      inputEl.classList.add("ok");
      inputEl.setAttribute("aria-invalid", "false");
      tbEl.classList.add("ok");
      tbEl.textContent = "✓ Hợp lệ.";
      return true;
    } else {
      inputEl.classList.add("loi");
      inputEl.setAttribute("aria-invalid", "true");
      tbEl.classList.add("loi");
      tbEl.textContent = "✗ " + thongBaoLoi;
      return false;
    }
  }

  function kiemTraHoTen() {
    const val = hoTenEl.value.trim();
    if (!val) {
      return datTrangThai(hoTenEl, tbHoTen, false, "Họ và tên không được để trống.");
    }
    if (val.length < 2) {
      return datTrangThai(hoTenEl, tbHoTen, false, "Họ và tên phải có tối thiểu 2 ký tự.");
    }
    return datTrangThai(hoTenEl, tbHoTen, true);
  }

  function kiemTraEmail() {
    const val = emailEl.value.trim();
    const baoLoi = function (tenLoi) {
      return datTrangThai(
        emailEl,
        tbEmail,
        false,
        "Email không hợp lệ (" + tenLoi + ")"
      );
    };

    if (!val) {
      return baoLoi("không được để trống");
    }
    if (/\s/.test(val)) {
      return baoLoi("không được chứa khoảng trắng");
    }
    if (!val.includes("@")) {
      return baoLoi("thiếu ký tự @");
    }

    const parts = val.split("@");
    if (parts.length > 2) {
      return baoLoi("chỉ được chứa một ký tự @");
    }

    const [tenNguoiDung, tenMien] = parts;
    if (!tenNguoiDung) {
      return baoLoi("thiếu tên người dùng trước @");
    }
    if (!tenMien) {
      return baoLoi("thiếu tên miền sau @");
    }
    if (!tenMien.includes(".")) {
      return baoLoi("thiếu tên miền mở rộng như .com, .edu.vn");
    }
    if (
      tenMien.startsWith(".") ||
      tenMien.endsWith(".") ||
      tenMien.includes("..")
    ) {
      return baoLoi("dấu chấm trong tên miền không đúng vị trí");
    }

    const tld = tenMien.split(".").pop();
    if (!tld || tld.length < 2) {
      return baoLoi("đuôi tên miền phải có ít nhất 2 ký tự");
    }
    if (!EMAIL_REGEX.test(val)) {
      return baoLoi("sai định dạng, ví dụ an.nv@tlu.edu.vn");
    }
    return datTrangThai(emailEl, tbEmail, true);
  }

  function kiemTraMatKhau() {
    const val = matKhauEl.value;
    if (!val) {
      return datTrangThai(matKhauEl, tbMatKhau, false, "Mật khẩu không được để trống.");
    }
    if (val.length < 6) {
      return datTrangThai(matKhauEl, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự.");
    }
    return datTrangThai(matKhauEl, tbMatKhau, true);
  }

  function kiemTraXacNhan() {
    const val = xacNhanEl.value;
    if (!val) {
      return datTrangThai(
        xacNhanEl,
        tbXacNhan,
        false,
        "Vui lòng nhập lại mật khẩu xác nhận."
      );
    }
    if (val !== matKhauEl.value) {
      return datTrangThai(
        xacNhanEl,
        tbXacNhan,
        false,
        "Mật khẩu xác nhận không khớp với mật khẩu ở trên."
      );
    }
    return datTrangThai(xacNhanEl, tbXacNhan, true);
  }

  function anKetQua() {
    ketQuaEl.classList.remove("hien");
    ketQuaEl.textContent = "";
  }

  // Kiểm tra ngay khi người dùng gõ sửa (input event)
  hoTenEl.addEventListener("input", function () {
    anKetQua();
    kiemTraHoTen();
  });

  emailEl.addEventListener("input", function () {
    anKetQua();
    kiemTraEmail();
  });

  matKhauEl.addEventListener("input", function () {
    anKetQua();
    kiemTraMatKhau();
    if (xacNhanEl.value.length > 0 || xacNhanEl.classList.contains("loi")) {
      kiemTraXacNhan();
    }
  });

  xacNhanEl.addEventListener("input", function () {
    anKetQua();
    kiemTraXacNhan();
  });

  // Kiểm tra toàn bộ khi bấm nút Đăng ký
  formEl.addEventListener("submit", function (event) {
    event.preventDefault();
    const okHoTen = kiemTraHoTen();
    const okEmail = kiemTraEmail();
    const okMatKhau = kiemTraMatKhau();
    const okXacNhan = kiemTraXacNhan();

    if (okHoTen && okEmail && okMatKhau && okXacNhan) {
      ketQuaEl.textContent =
        "✓ Đăng ký tài khoản thành công cho " + hoTenEl.value.trim() + "!";
      ketQuaEl.classList.add("hien");
    } else {
      anKetQua();
      const firstError = formEl.querySelector("input.loi");
      if (firstError) firstError.focus();
    }
  });

  // 2. Chuyển đổi Dark Mode
  const THEME_KEY = "ex17-theme";
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const iconEl = toggleBtn.querySelector(".theme-icon");
  const labelEl = toggleBtn.querySelector(".theme-label");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    iconEl.textContent = isDark ? "☀️" : "🌙";
    labelEl.textContent = isDark ? "Chế độ sáng" : "Chế độ tối";
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  toggleBtn.addEventListener("click", function () {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });
})();
