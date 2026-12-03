// Single post page: reads ?id=... from the URL and renders that post.

const article = document.getElementById("article");
const progress = document.getElementById("progress");

const params = new URLSearchParams(window.location.search);
const index = posts.findIndex((p) => p.id === params.get("id"));

if (index === -1) {
  document.title = "Post not found | Journey Blog";
  article.innerHTML = `<h1>Post not found</h1><p><a href="index.html#posts">Back to all posts</a></p>`;
} else {
  const post = posts[index];
  const prev = posts[index - 1];
  const next = posts[index + 1];
  const date = new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  document.title = `${post.title} | Journey Blog`;
  article.innerHTML = `
    <span class="badge">${post.label}</span>
    <h1>${post.title}</h1>
    <p class="meta">${date}</p>
    ${post.body}
    <div class="post-nav">
      ${prev ? `<a class="btn" href="post.html?id=${prev.id}">&larr; ${prev.label}</a>` : "<span></span>"}
      ${next ? `<a class="btn" href="post.html?id=${next.id}">${next.label} &rarr;</a>` : "<span></span>"}
    </div>`;
}

// Reading progress bar
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = max > 0 ? (window.scrollY / max) * 100 + "%" : "0";
});
