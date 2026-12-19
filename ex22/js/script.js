(() => {
  "use strict";

  const STORAGE_KEY = "cse122-ex22-theme";
  const toggleBtn = document.getElementById("theme-toggle");
  const statusEl = document.getElementById("theme-status");

  function applyTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);
    toggleBtn.setAttribute("aria-checked", String(isDark));
    statusEl.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  }

  function loadInitialTheme() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "dark") {
        return true;
      }
      if (saved === "light") {
        return false;
      }
    } catch {
      // Ignore storage access restrictions
    }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function saveTheme(isDark) {
    try {
      window.localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // Ignore storage access restrictions
    }
  }

  let isDarkMode = loadInitialTheme();
  applyTheme(isDarkMode);

  toggleBtn.addEventListener("click", () => {
    isDarkMode = !isDarkMode;
    applyTheme(isDarkMode);
    saveTheme(isDarkMode);
  });
})();
