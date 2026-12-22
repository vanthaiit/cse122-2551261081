(function () {
  // 1. Ứng dụng To-do App
  const TODO_KEY = "ex16-todos";
  const formEl = document.getElementById("form-them-viec");
  const inputEl = document.getElementById("o-nhap-viec");
  const listEl = document.getElementById("danh-sach-viec");
  const statsEl = document.getElementById("thong-ke");

  const defaultTodos = [
    { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, text: "Làm bài tập CSS Grid", done: false },
    { id: 3, text: "Quay video OBS nộp bài", done: false },
  ];

  function loadTodos() {
    try {
      const raw = localStorage.getItem(TODO_KEY);
      if (!raw) return defaultTodos.slice();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : defaultTodos.slice();
    } catch {
      return defaultTodos.slice();
    }
  }

  let todos = loadTodos();

  function saveTodos() {
    localStorage.setItem(TODO_KEY, JSON.stringify(todos));
  }

  function capNhatThongKe() {
    const chuaXong = todos.filter(function (item) {
      return !item.done;
    }).length;
    statsEl.textContent = "Còn " + chuaXong + " việc chưa hoàn thành";
  }

  function render() {
    listEl.innerHTML = "";

    if (todos.length === 0) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "danh-sach-trong";
      emptyLi.textContent = "Chưa có công việc nào. Hãy thêm việc đầu tiên!";
      listEl.appendChild(emptyLi);
      capNhatThongKe();
      return;
    }

    todos.forEach(function (item) {
      const li = document.createElement("li");
      if (item.done) {
        li.className = "done";
      }

      const checkBox = document.createElement("span");
      checkBox.className = "o-kiem";
      checkBox.setAttribute("role", "checkbox");
      checkBox.setAttribute("aria-checked", String(item.done));
      checkBox.setAttribute("aria-label", "Đánh dấu hoàn thành: " + item.text);

      const textSpan = document.createElement("span");
      textSpan.className = "ten-viec";
      textSpan.textContent = item.text;

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "nut-xoa";
      deleteBtn.textContent = "Xoá";
      deleteBtn.setAttribute("aria-label", "Xoá công việc: " + item.text);

      li.addEventListener("click", function () {
        item.done = !item.done;
        saveTodos();
        render();
      });

      deleteBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        todos = todos.filter(function (t) {
          return t.id !== item.id;
        });
        saveTodos();
        render();
      });

      li.appendChild(checkBox);
      li.appendChild(textSpan);
      li.appendChild(deleteBtn);
      listEl.appendChild(li);
    });

    capNhatThongKe();
  }

  formEl.addEventListener("submit", function (event) {
    event.preventDefault();
    const text = inputEl.value.trim();
    if (!text) return;

    todos.push({
      id: Date.now(),
      text: text,
      done: false,
    });
    saveTodos();
    render();
    inputEl.value = "";
    inputEl.focus();
  });

  render();

  // 2. Chuyển đổi Dark Mode
  const THEME_KEY = "ex16-theme";
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const iconEl = toggleBtn.querySelector(".theme-icon");
  const labelEl = toggleBtn.querySelector(".theme-label");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    iconEl.textContent = isDark ? "☀️" : "🌙";
    labelEl.textContent = isDark ? "Sáng" : "Tối";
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
