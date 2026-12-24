(function () {
  "use strict";

  // 1. Xử lý chuyển đổi chế độ Sáng / Tối (Dark Mode)
  const STORAGE_KEY = "ex26-theme";
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");

  if (toggleBtn) {
    const iconEl = toggleBtn.querySelector(".theme-icon");
    const labelEl = toggleBtn.querySelector(".theme-label");

    function applyTheme(theme) {
      root.setAttribute("data-bs-theme", theme);
      const isDark = theme === "dark";
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      if (iconEl) iconEl.textContent = isDark ? "☀️" : "🌙";
      if (labelEl) labelEl.textContent = isDark ? "Sáng" : "Tối";
    }

    const savedTheme = localStorage.getItem(STORAGE_KEY);
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;

    applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

    toggleBtn.addEventListener("click", function () {
      const current = root.getAttribute("data-bs-theme");
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem(STORAGE_KEY, next);
      applyTheme(next);
    });
  }

  // 2. Xử lý gửi và đặt lại biểu mẫu đăng ký CLB
  const form = document.getElementById("frmClb");
  const ketQua = document.getElementById("ketQua");

  if (!form || !ketQua) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const hoTen = document.getElementById("hoTen").value.trim();
    const maSv = document.getElementById("maSv").value.trim();
    const lop = document.getElementById("lop").value;
    const knChecked = form.querySelector('input[name="kn"]:checked');
    const kyNang = knChecked ? knChecked.value : "";

    ketQua.textContent =
      "Đăng ký thành công: " +
      hoTen +
      " (" +
      maSv +
      " - " +
      lop +
      ") | Kỹ năng: " +
      kyNang;
    ketQua.classList.remove("d-none");
  });

  form.addEventListener("reset", function () {
    ketQua.classList.add("d-none");
    ketQua.textContent = "";
  });
})();
