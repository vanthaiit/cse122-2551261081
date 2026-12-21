(function () {
  // 1. Đồng hồ điện tử thời gian thực bằng setInterval
  const gioChucEl = document.getElementById("gio-chuc");
  const gioDonViEl = document.getElementById("gio-donvi");
  const phutChucEl = document.getElementById("phut-chuc");
  const phutDonViEl = document.getElementById("phut-donvi");
  const giayChucEl = document.getElementById("giay-chuc");
  const giayDonViEl = document.getElementById("giay-donvi");
  const timeEl = document.getElementById("thoi-gian-he-thong");
  const loiChaoEl = document.getElementById("loi-chao");

  function duongDanSo(chuSo) {
    return "images/0" + chuSo + ".gif";
  }

  function datAnhSo(imgEl, chuSo, nhan) {
    const srcMoi = duongDanSo(chuSo);
    if (imgEl.getAttribute("src") !== srcMoi) {
      imgEl.setAttribute("src", srcMoi);
    }
    imgEl.setAttribute("alt", nhan + ": " + chuSo);
  }

  function layLoiChao(gio) {
    if (gio < 12) {
      return "Chào buổi sáng";
    }
    if (gio < 17) {
      return "Chào buổi chiều";
    }
    return "Chào buổi tối";
  }

  function capNhat() {
    const now = new Date();
    const gio = now.getHours();
    const phut = now.getMinutes();
    const giay = now.getSeconds();

    // Tách hàng chục (Math.floor(n / 10)) và hàng đơn vị (n % 10)
    const gChuc = Math.floor(gio / 10);
    const gDonVi = gio % 10;
    const pChuc = Math.floor(phut / 10);
    const pDonVi = phut % 10;
    const sChuc = Math.floor(giay / 10);
    const sDonVi = giay % 10;

    datAnhSo(gioChucEl, gChuc, "Giờ hàng chục");
    datAnhSo(gioDonViEl, gDonVi, "Giờ hàng đơn vị");
    datAnhSo(phutChucEl, pChuc, "Phút hàng chục");
    datAnhSo(phutDonViEl, pDonVi, "Phút hàng đơn vị");
    datAnhSo(giayChucEl, sChuc, "Giây hàng chục");
    datAnhSo(giayDonViEl, sDonVi, "Giây hàng đơn vị");

    const chuoiGio =
      String(gChuc) +
      String(gDonVi) +
      ":" +
      String(pChuc) +
      String(pDonVi) +
      ":" +
      String(sChuc) +
      String(sDonVi);
    timeEl.setAttribute("datetime", chuoiGio);
    timeEl.setAttribute("aria-label", "Thời gian hiện tại " + chuoiGio);

    loiChaoEl.textContent = layLoiChao(gio);
  }

  capNhat();
  setInterval(capNhat, 1000);

  // 2. Chuyển đổi Dark Mode với localStorage & prefers-color-scheme
  const STORAGE_KEY = "ex13-theme";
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

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  toggleBtn.addEventListener("click", function () {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
  });
})();
