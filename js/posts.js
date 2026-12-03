// All blog content lives here. To add a post, copy one object and edit it.
//
// category: "year" | "ojt" | "reflection"
// body: HTML string (use <p>, <h2>, <ul>, <pre><code>)
//
// IMPORTANT: Every body below is a PROMPT, not finished writing.
// Replace each one with your own experience. Graders look for original,
// specific, honest reflection, so use real subjects, real bugs, real people.

const posts = [
  {
    id: "year-1",
    title: "Learning to Think Like a Programmer",
    category: "year",
    label: "1st Year",
    date: "2023-06-01",
    summary: "I started 1st year with no coding background from my TVL strand, and learned to keep going even when I felt lost.",
    body: `
      <h2>Subjects</h2>
      <p>Coming from the TVL strand in senior high school, I had no real background in coding, so almost everything in 1st year was new to me. Some subjects were hard, but I managed to get through them.</p>
      <p>My favorite was <strong>PL101</strong>. It worked for me because of how Sir Noel taught it. He explained each concept through real-life scenarios, which made the ideas easier to picture and understand.</p>

      <h2>Projects</h2>
      <p>I don't remember a big project from this year. What I remember instead are the hours in the computer lab, where I was learning to write code for the first time.</p>

      <h2>Challenges</h2>
      <p>The hardest part was the actual coding in the computer lab. Every subject used a different programming language, so I had to keep switching from one to another. Honestly, I often felt like I was floating, unsure which rules belonged to which language.</p>

      <h2>Lessons learned</h2>
      <p>I learned a lot in 1st year, and I'm still learning more. Understanding the idea first, the way real-life scenarios helped me in PL101, makes the code easier to follow. I also learned that starting with no background is okay, and that feeling lost at the beginning doesn't mean I can't do it.</p>`
  },
  {
    id: "year-2",
    title: "2nd Year: Data Structures and Late Nights",
    category: "year",
    label: "2nd Year",
    date: "2024-06-01",
    summary: "TODO: One or two sentences about your second year.",
    body: `
      <h2>Subjects</h2><p>TODO</p>
      <h2>Projects</h2><p>TODO</p>
      <h2>Challenges</h2><p>TODO</p>
      <h2>Lessons learned</h2><p>TODO</p>`
  },
  {
    id: "year-3",
    title: "3rd Year: Building Real Systems",
    category: "year",
    label: "3rd Year",
    date: "2025-06-01",
    summary: "TODO: One or two sentences about your third year.",
    body: `
      <h2>Subjects</h2><p>TODO</p>
      <h2>Projects</h2><p>TODO</p>
      <h2>Challenges</h2><p>TODO</p>
      <h2>Lessons learned</h2><p>TODO</p>`
  },
  {
    id: "year-4",
    title: "4th Year: Capstone and Getting Ready",
    category: "year",
    label: "4th Year",
    date: "2026-06-01",
    summary: "TODO: One or two sentences about your fourth year.",
    body: `
      <h2>Subjects</h2><p>TODO</p>
      <h2>Projects</h2><p>TODO</p>
      <h2>Challenges</h2><p>TODO</p>
      <h2>Lessons learned</h2><p>TODO</p>`
  },
  {
    id: "ojt-1",
    title: "OJT Week 1: First Day at the Company",
    category: "ojt",
    label: "OJT",
    date: "2026-07-01",
    summary: "TODO: Your first impressions of the workplace.",
    body: `
      <h2>The company and my role</h2><p>TODO</p>
      <h2>What I did this week</h2><p>TODO</p>
      <h2>What surprised me</h2><p>TODO</p>`
  },
  {
    id: "ojt-2",
    title: "OJT Midpoint: Tools, Tickets, and Teamwork",
    category: "ojt",
    label: "OJT",
    date: "2026-08-15",
    summary: "TODO: What you learned working with a real team.",
    body: `
      <h2>Tools and workflow</h2><p>TODO (e.g. Git flow, code review, Jira, standups)</p>
      <h2>A task I'm proud of</h2><p>TODO</p>
      <h2>A mistake I learned from</h2><p>TODO</p>`
  },
  {
    id: "ojt-3",
    title: "OJT Final Weeks: What I Take Away",
    category: "ojt",
    label: "OJT",
    date: "2026-10-01",
    summary: "TODO: How OJT compared with what school prepared you for.",
    body: `
      <h2>What school prepared me for</h2><p>TODO</p>
      <h2>What school didn't</h2><p>TODO</p>
      <h2>Skills I gained</h2><p>TODO</p>`
  },
  {
    id: "reflection",
    title: "Final Reflection: Looking Back, Looking Ahead",
    category: "reflection",
    label: "Reflection",
    date: "2026-11-15",
    summary: "TODO: The big picture of your four-plus years.",
    body: `
      <h2>How I've changed</h2><p>TODO</p>
      <h2>My proudest moment</h2><p>TODO</p>
      <h2>What's next</h2><p>TODO</p>`
  }
];
