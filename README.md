Journey Blog

A responsive blog about my journey as a Computer Science student, from 1st year to OJT.
Built for SE101 (Software Engineering 1) with plain HTML, CSS, and JavaScript. No frameworks, builders, or templates.

**Live site:** [https://journey-blog-plum.vercel.app](https://journey-blog-plum.vercel.app)
**Repository:** [https://github.com/tolentinojennelyn01-cloud/journey-blog](https://github.com/tolentinojennelyn01-cloud/journey-blog)

Features

- One post per year level (1st to 4th year), three OJT posts, and a final reflection
- Responsive layout with a mobile hamburger menu
- Dark mode that remembers your choice and respects your system setting
- Live search and category filters on the home page
- Reading-time estimate and reading-progress bar
- Contact form with validation

Project structure

```
journey-blog/
├── index.html        Home: hero, search, filters, post cards
├── post.html         One template that renders any post (?id=...)
├── about.html        About page
├── contact.html      Contact page with validated form
├── css/
│   └── style.css     All styles, design tokens, responsive rules
├── js/
│   ├── theme-init.js Sets light/dark before first paint
│   ├── main.js       Mobile menu, theme toggle, footer year
│   ├── posts.js      All blog content as data
│   ├── home.js       Renders cards, search, filters
│   ├── post.js       Renders a single post, progress bar
│   └── contact.js    Form validation and mailto
└── README.md
```

How it works

Posts are stored as objects in `js/posts.js`. The home page renders them as cards, and `post.html` reads the `id` from the URL (`post.html?id=year-1`) and renders the matching post. To add a post, copy an object in `posts.js` and edit it.

## Run locally

Open `index.html` in a browser, or run a local server:

```
npx serve .
```

## Deploy

1. Push this repo to GitHub.
2. On Vercel, import the repo.
3. Framework preset: **Other**. Build command: none. Output directory: `.` (root).
4. Deploy. The live URL is listed at the top of this README.

## Author

Tolentino, Jennelyn A, BS Computer Science
