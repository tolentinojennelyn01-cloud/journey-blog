// Shared behavior for every page: mobile menu, dark mode toggle, footer year.

const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");
const themeBtn = document.getElementById("themeBtn");

// Mobile menu
navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

// Dark mode
function updateThemeIcon() {
  const dark = document.documentElement.getAttribute("data-theme") === "dark";
  themeBtn.innerHTML = dark ? "&#9728;" : "&#9790;"; // sun or moon
}

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
  updateThemeIcon();
});
updateThemeIcon();

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
