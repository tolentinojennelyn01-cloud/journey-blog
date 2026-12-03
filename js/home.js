// Home page: render post cards, with live search and category filter.

const grid = document.getElementById("postGrid");
const searchInput = document.getElementById("search");
const filterBar = document.getElementById("filters");
const countEl = document.getElementById("count");

let activeFilter = "all";

function readingTime(html) {
  const text = html.replace(/<[^>]+>/g, " ");
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

function render() {
  const q = searchInput.value.trim().toLowerCase();

  const visible = posts.filter((p) => {
    const matchesFilter = activeFilter === "all" || p.category === activeFilter;
    const haystack = (p.title + " " + p.summary + " " + p.body).toLowerCase();
    return matchesFilter && haystack.includes(q);
  });

  grid.innerHTML = visible
    .map(
      (p) => `
      <article class="card">
        <span class="badge">${p.label}</span>
        <h3><a href="post.html?id=${p.id}">${p.title}</a></h3>
        <p>${p.summary}</p>
        <span class="meta">${formatDate(p.date)} &middot; ${readingTime(p.body)} min read</span>
      </article>`
    )
    .join("");

  countEl.textContent = visible.length
    ? `${visible.length} post${visible.length === 1 ? "" : "s"}`
    : "No posts match your search.";
}

searchInput.addEventListener("input", render);

filterBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  activeFilter = btn.dataset.filter;
  filterBar.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === btn));
  render();
});

render();
