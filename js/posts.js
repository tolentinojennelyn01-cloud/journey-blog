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
    date: "2024-09-04",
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
    title: "Feeling the Pressure, Learning Anyway",
    category: "year",
    label: "2nd Year",
    date: "2025-06-11",
    summary: "2nd year was the year I felt the most pressure, but I found small wins in group projects and in the basics of HTML.",
    body: `
      <h2>Subjects</h2>
      <p>In 2nd year, my subjects introduced me to several programming languages, including Visual Basic, JavaScript, and Python. This was also the year I felt the most pressure, because I wasn't sure I could keep up with my classmates.</p>

      <h2>Projects</h2>
      <p>The project I remember best is the motherboard we built out of recycled materials. Many of us worked on it together, and that made it fun instead of stressful. It was a welcome change from the pressure I felt in my coding subjects.</p>

      <h2>Challenges</h2>
      <p>The most challenging part was exploring so many different languages, such as Visual Basic, JavaScript, and Python. On top of that, I kept wondering if I could keep up with my classmates. The pressure was heavy, and there were times I doubted myself.</p>

      <h2>Lessons learned</h2>
      <p>What stayed with me from this year are the basics of HTML. It may not be much, but it showed me that something was sticking in my head, and that small progress still counts. I'm also learning that I don't have to compare myself to my classmates, because I'm moving at my own pace.</p>`
  },
  {
    id: "year-3",
    title: "Building Real Systems",
    category: "year",
    label: "3rd Year",
    date: "2026-08-01",
    summary: "3rd year nearly made me give up, but building my own system showed me I could keep going, errors and all.",
    body: `
      <h2>Subjects</h2>
      <p>Third year was the year I almost gave up. Some of the things I had to study were things I never expected to learn, and I had no choice but to face them. It was hard, but I'm still here, and I never gave up.</p>
      <p>My favorite subject was <strong>CC106</strong>. Our class and our professor got along really well, and I could see how much effort went into delivering each discussion so that all of us would learn something.</p>

      <h2>Projects</h2>
      <p>For our project, we built our own system. That's when I realized how truly hard it is, because I didn't know how far my own learning could take me. My system still had errors, but our proctor still considered my work, and that made me really happy.</p>

      <h2>Challenges</h2>
      <p>The hardest part was facing topics I never expected to study, with no choice but to learn them. While building my system, I also couldn't tell how much I really knew, and every error made me doubt myself a little more.</p>

      <h2>Lessons learned</h2>
      <p>I learned how to build a system with the guidance of AI, which helped me understand more along the way. Most of all, I learned that even when I wanted to give up, I could keep going, and that a system with errors can still be something to be proud of.</p>`
  },
  {
    id: "year-4",
    title: "Capstone and Getting Ready",
    category: "year",
    label: "4th Year",
    date: "2027-06-01",
    summary: "4th year turned out to be fun because of my friends, and I'm making the most of every day I can still be a student.",
    body: `
      <h2>Subjects</h2>
      <p>My favorite subjects this year are <strong>HCI102</strong> and <strong>SE</strong>. They're not easy, but I'm learning something from them, and that makes the effort worth it.</p>
      <p>After my OJT, thesis was added to the list. It feels like the finish line is getting closer, and I can sense that the hardest part is almost over.</p>

      <h2>Projects</h2>
      <p>One of my projects this year is this blog, my project for SE. It pushed me to learn many new things and helped me enhance the knowledge I already have.</p>
      <p>The other big one is our thesis, which I'm working on with my group.</p>

      <h2>Challenges</h2>
      <p>The most challenging part is the thesis. There is a lot of paperwork, many revisions, and a lot of errors to fix. Still, it feels lighter because all of my thesis mates are reliable, and I'm very thankful for that.</p>

      <h2>Lessons learned</h2>
      <p>Fourth year taught me that even the hard days can be fun when your friends are there to help each other. People say that studying is one of the happiest journeys in life, and that you'll miss being a student once you've graduated. That's why I try to make the most of every day I can still go to school.</p>
      <p>I've learned a lot, but what I'll treasure most will become some of my core memories. Being a student only happens once in a lifetime, and I'm proud of it.</p>`
  },
  {
    id: "ojt-1",
    title: "OJT Week 1: First Day at the Company",
    category: "ojt",
    label: "OJT",
    date: "2026-07-01",
    summary: "My first week as a web developer at Helpline was clean, organized, and full of learning, starting with Laravel and PHP.",
    body: `
      <h2>The company and my role</h2>
      <p>My first impression of the company was good. The workplace was clean and organized, and the people knew how to communicate well. That made it easier for me to feel comfortable on my first days.</p>
      <p>I did my OJT at <strong>Helpline</strong> as a web developer. The company has been a big help in building my knowledge and experience, and I'm grateful for the chance to learn in a real work setting.</p>

      <h2>What I did this week</h2>
      <p>For the first week, we were given time to familiarize ourselves with the programming languages the company uses, which are <strong>Laravel</strong> and <strong>PHP</strong>. We were given one full week to study how their system actually runs with Laravel.</p>

      <h2>What surprised me</h2>
      <p>I was surprised when I slowly started to understand how to code. I used AI to help me, but only to ask questions when I was stuck. I'm happy, because even though I was mostly watching YouTube tutorials, I still learned something.</p>`
  },
  {
    id: "ojt-2",
    title: "OJT Midpoint: Tools, Tickets, and Teamwork",
    category: "ojt",
    label: "OJT",
    date: "2026-08-15",
    summary: "I learned how important systems are to a company, and how much I can grow by learning step by step.",
    body: `
      <h2>Tools and workflow</h2>
      <p>The tools we used to build our system were <strong>Visual Studio Code</strong>, <strong>Laravel</strong>, and <strong>PHP</strong>. To me, the way the team writes code is very organized.</p>
      <p>This experience taught me how important systems are for companies, because they make work easier and faster. It meant a lot to me, because I finally saw how a system is really built inside a company.</p>

      <h2>A task I'm proud of</h2>
      <p>I'm really proud that I'm learning how to code, even if it's only little by little. It's not easy, but I'm managing.</p>

      <h2>A mistake I learned from</h2>
      <p>The lesson I learned from my mistakes at the company is that not being able to do something yet is not a reason to give up. There will be times when we make mistakes, and that's life. What matters is that I didn't give up, even when I didn't know how to start at the beginning.</p>`
  },
  {
    id: "ojt-3",
    title: "OJT Final Weeks: What I Take Away",
    category: "ojt",
    label: "OJT",
    date: "2026-10-01",
    summary: "I learned more during my OJT than I did in school, because school gave me the foundation and the company showed me how to actually use it.",
    body: `
      <h2>What school prepared me for</h2>
      <p>If I compare school and OJT, I can honestly say I learned more during my OJT. That doesn't mean school wasn't useful. School prepared me to widen my knowledge further. It gave me the basic ideas and the way of thinking that I needed, so I wasn't starting from zero when I entered the company.</p>

      <h2>What school didn't</h2>
      <p>Coding in a computer lab only happened in 1st year. After that, there were no more comlab sessions where we wrote code, and most of our subjects became discussion-based. Because of that, I didn't get much hands-on practice, and I felt the gap when I started working on real systems at the company.</p>
      <p>At the start of my OJT, a lot of things were new to me, and I had to learn them on the spot instead of relying only on what I studied in class.</p>

      <h2>Skills I gained</h2>
      <p>The skills I gained are the things I was actually able to finish inside the company. Each task I completed taught me something I couldn't have learned just by listening to a lecture.</p>
      <p>I also picked up a lot from watching random videos on YouTube. Even though it wasn't a formal way of studying, it gave me a background to work with, and that helped me understand what I was doing instead of just guessing.</p>
      <p>More than any single technical skill, OJT taught me how to learn on my own, how to look for answers when I'm stuck, and how to keep going even when I don't know everything yet.</p>`
  },
  {
    id: "reflection",
    title: "Final Reflection: Looking Back, Looking Ahead",
    category: "reflection",
    label: "Reflection",
    date: "2026-11-15",
    summary: "I never thought I'd come this far. It wasn't easy, but I'm still here with my friends, and I'm proud that the finish line is close.",
    body: `
      <h2>How I've changed</h2>
      <p>I've changed in the way the world taught me, and in the way time prepared me for moments like this. When I look back, I'm far from who I was before. I started 1st year with no coding background and often felt lost, and now I've learned so many things that I once thought were out of reach.</p>
      <p>I never expected that I had already come this far. I know there's still a long way to go, but I can honestly say that I've already gone a long way.</p>

      <h2>My proudest moment</h2>
      <p>My proudest moment is right now. Everything I struggled through, all the hard work I thought I could never handle before I entered the world of computer science, is almost behind me. It wasn't easy, but I'm still here, and I'm still here with my friends.</p>
      <p>I'm proud of myself because I made it this far, and I know I can keep going. It's our last semester, and the end is close. Thank God for everything.</p>

      <h2>What's next</h2>
      <p>This journey gave me many experiences that I'll carry as I step into the modern world and into the real fight of life. It taught me to keep going even when I feel lost, to stop comparing myself to others, and to keep learning even when nobody is teaching me.</p>
      <p>What's next for me is finishing my last semester and our thesis, and then taking everything I've learned into the next chapter. I don't know exactly what it will look like yet, but I know I won't be starting from zero this time.</p>`
  }
];
