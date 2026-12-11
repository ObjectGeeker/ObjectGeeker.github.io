const themeRoot = document.documentElement;
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const themeKey = "personal-blog-theme";

try {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === "light" || savedTheme === "dark") {
    themeRoot.dataset.theme = savedTheme;
  }
} catch {
  // The system preference still applies when browser storage is unavailable.
}

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("theme-toggle");
  const isDark = () => (themeRoot.dataset.theme ?? (systemTheme.matches ? "dark" : "light")) === "dark";
  const update = () => toggle.setAttribute("aria-pressed", String(isDark()));

  toggle.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    themeRoot.dataset.theme = next;
    try {
      localStorage.setItem(themeKey, next);
    } catch {
      // The current page still uses the chosen theme.
    }
    update();
  });
  systemTheme.addEventListener("change", update);
  update();
  toggle.hidden = false;
});
