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

// ---------- Profile popup ----------
const PROFILE = {
  name: "Jennelyn A. Tolentino",
  photo: "images/profile.jpg",
  tagline: "BS Computer Science student",
  school: "AISAT SHS &amp; College - Dasmariñas",
  year: "4th Year / BC7DB",
  location: "Philippines",
  bio: "A Computer Science student who learned, one semester at a time, that growth doesn't have to be loud. This blog is my way of looking back at how far I've come.",
  interests: ["Music", "Creative things"],
  links: [
    { label: "GitHub", url: "https://github.com/tolentinojennelyn01-cloud" },
    { label: "Email", url: "mailto:tolentinojennelyn01@gmail.com" }
  ]
};

(function () {
  const initials = PROFILE.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

  // Round avatar button in the menu (shows initials if the photo is missing)
  const avatarBtn = document.createElement("button");
  avatarBtn.className = "avatar-btn";
  avatarBtn.setAttribute("aria-label", "View my profile");
  avatarBtn.innerHTML = `<img src="${PROFILE.photo}" alt="" onerror="this.replaceWith(document.createTextNode('${initials}'))">`;
  nav.insertBefore(avatarBtn, themeBtn);

  // Popup card
  const modal = document.createElement("div");
  modal.className = "profile-modal";
  modal.hidden = true;
  modal.innerHTML = `
    <div class="profile-card" role="dialog" aria-modal="true" aria-label="About me">
      <button class="profile-close" aria-label="Close">&times;</button>
      <img class="profile-photo" src="${PROFILE.photo}" alt="Photo of ${PROFILE.name}" onerror="this.style.display='none'">
      <h2>${PROFILE.name}</h2>
      <p class="profile-tagline">${PROFILE.tagline}</p>
      <ul class="profile-info">
        <li><strong>School</strong> ${PROFILE.school}</li>
        <li><strong>Year</strong> ${PROFILE.year}</li>
        <li><strong>Location</strong> ${PROFILE.location}</li>
      </ul>
      <p>${PROFILE.bio}</p>
      <ul class="tags">${PROFILE.interests.map(i => `<li>${i}</li>`).join("")}</ul>
      <p>${PROFILE.links.map(l => `<a href="${l.url}">${l.label}</a>`).join(" &middot; ")}</p>
    </div>`;
  document.body.appendChild(modal);

  const open = () => { modal.hidden = false; document.body.style.overflow = "hidden"; };
  const close = () => { modal.hidden = true; document.body.style.overflow = ""; };

  avatarBtn.addEventListener("click", open);
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest(".profile-close")) close();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
})();

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();