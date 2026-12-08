// Light / dark mode switcher.
//
// The initial theme is applied by a small inline script in index.html's <head> so the page never
// flashes the wrong colors. This module wires up the toggle button and keeps following the system
// preference until the visitor picks a theme themselves.

const root = document.documentElement;
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

export function initThemeToggle(button) {
  systemDark.addEventListener("change", (event) => {
    if (!localStorage.getItem("theme")) root.classList.toggle("dark", event.matches);
  });

  button?.addEventListener("click", () => {
    const dark = root.classList.toggle("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  });
}
