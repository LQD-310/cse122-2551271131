(() => {
  "use strict";

  const STORAGE_KEY = "cse122-ex22-theme";
  const toggleBtn = document.getElementById("theme-toggle");
  const statusEl = document.getElementById("theme-status");

  function applyTheme(isDark) {
    document.body.classList.toggle("toi", isDark);
    document.body.classList.toggle("dark-theme", isDark);
    document.body.classList.toggle("light-theme", !isDark);
    toggleBtn.setAttribute("aria-checked", String(isDark));
    statusEl.textContent = isDark
      ? "Giao diện hiện tại: Chế độ TỐI."
      : "Giao diện hiện tại: Chế độ SÁNG.";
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
