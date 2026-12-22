(function () {
  const STORAGE_KEY = "ex22-theme";
  const body = document.body;
  const toggleBtn = document.getElementById("nut-chuyen-che-do");
  const statusEl = document.getElementById("trang-thai-che-do");

  function apDungCheDo(isDark) {
    body.classList.toggle("toi", isDark);
    toggleBtn.setAttribute("aria-checked", String(isDark));
    statusEl.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (mặc định).";
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const initialDark = savedTheme ? savedTheme === "dark" : prefersDark;
  apDungCheDo(initialDark);

  toggleBtn.addEventListener("click", function () {
    const nextDark = !body.classList.contains("toi");
    localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
    apDungCheDo(nextDark);
  });
})();
