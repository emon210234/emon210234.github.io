// <site-case>: one case-study page per project, picked by project.html?p=<slug>
// Order matters: "Next project" follows it, and it matches the rows in Selected work.
const CASES = [
  {
    slug: "core-banking",
    name: "Core-banking bots",
    kind: "RPA, two banks",
    when: "Mar to May 2026",
    role: "RPA Developer, Tech Novelty (full time)",
    stack: "UiPath Studio, Visual Basic, Excel",
    lead: "UiPath bots that take over repetitive core-banking work for two Bangladeshi banks, from the branch's entry screen to the checker's approval.",
    did: [
      "United Commercial Bank: automated end-to-end customer creation in the core banking system from Excel input, covering branch maker entry and checker authorisation.",
      "Dhaka Bank: automated the full DPS (deposit pension scheme) account-closing workflow.",
      "Built a web-scraping workflow that collects bank tender notices.",
      "Worked on the banks' own machines under their security rules, then handed finished bots to their production teams.",
    ],
    note: "This was client work, so there's no code or screenshot to show.",
    links: [],
  },
  {
    slug: "okta-scim-lab",
    name: "Okta SCIM lab",
    kind: "Identity, Python",
    when: "Dec 2026",
    role: "Solo lab",
    stack: "Okta, SCIM 2.0, Python, Flask, Cloudflare Tunnel",
    lead: "I connected a free Okta org to a small SCIM 2.0 server on my PC, so Okta creates, updates and deactivates users on its own. Then I broke it on purpose and traced every failure.",
    did: [
      "Ran a Flask SCIM server behind a Cloudflare tunnel and set it up as an Okta provisioning app with a bearer token.",
      "Broke it five ways: a wrong token, the tunnel down, a changed base URL, usernames that differ only in capitals, and duplicate accounts.",
      "Traced each failure from Okta's task errors and the server log, and wrote up what Okta did in each case.",
    ],
    note: "An AI coding assistant wrote most of the server code. The setup, the breaking and the debugging were mine.",
    links: [["Code and write-up on GitHub", "https://github.com/emon210234/okta-scim-lab"]],
    img: [1600, 790, "Okta's task list showing a failed profile push: the server rejected the bearer token."],
  },
  {
    slug: "cpp-lexer",
    name: "C++ lexer",
    kind: "Compiler, Python",
    when: "2024",
    role: "Compiler Design course lab",
    stack: "Python (no libraries), Pyodide in the browser",
    lead: "A hand-written lexical analyser for a subset of C++. It strips comments, splits code into tokens, and lists the variables and constants. You can try it in your browser.",
    did: [
      "Wrote the lexer in plain Python: comment removal, tokenising and a symbol table with lexeme, token name and attribute value.",
      "It sorts keywords, identifiers, numbers, string and char literals, operators and special symbols.",
      "The live page runs the same main.py in the browser, so the demo and the code can't drift apart.",
    ],
    links: [
      ["Try it live", "https://emon210234.github.io/compiler_design/"],
      ["Code on GitHub", "https://github.com/emon210234/compiler_design"],
    ],
    img: [1600, 793, "The live demo: C++ code on the left, the token table on the right."],
  },
  {
    slug: "red-light",
    name: "Red Light, Green Light",
    kind: "Vision game, Python",
    when: "2024",
    role: "Solo project, Microcontrollers Lab",
    stack: "Python, OpenCV, MediaPipe, pygame, Arduino Uno, Raspberry Pi",
    lead: "Move on green, freeze on red: the camera catches you if you move. It started as a lab robot with an Arduino and a Raspberry Pi camera. The Pi couldn't run the vision code, so the game moved to a laptop.",
    did: [
      "Single player: MediaPipe Pose tracks your body, and any landmark that moves more than 10% of the frame on a red light loses.",
      "Multiplayer: OpenCV compares every frame with a snapshot taken when the light turns red. If too many pixels change, everyone loses.",
      "Built the menu, rules, win and game-over screens in pygame, with a sound cue for each light.",
    ],
    note: "It needs a webcam, so there's no browser demo. The code runs on any laptop with Python.",
    links: [["Code on GitHub", "https://github.com/emon210234/red_light_green_light_game"]],
  },
  {
    slug: "productivitycraft",
    name: "ProductivityCraft",
    kind: "Desktop app, Java",
    when: "2024",
    role: "Team of two, with Sandesh Sapkota, Khulna University",
    stack: "Java 11, Swing, NetBeans, JUnit 4",
    lead: "A Java Swing desktop app that puts a task list, a Pomodoro timer and a budget tracker behind a login screen.",
    did: [
      "Tasks with a time, a date and an estimated length. The table shows the time remaining and sorts by time.",
      "A Pomodoro timer with your own work and break lengths.",
      "Income and expense tables with running totals.",
      "All data lives in plain text files next to the app. There's no database.",
    ],
    links: [
      ["Download the app (Java 11+)", "https://github.com/emon210234/ProductivityCraft/releases/tag/v1.0.0"],
      ["Code on GitHub", "https://github.com/emon210234/ProductivityCraft"],
    ],
    img: [1600, 486, "The login window next to the dashboard's task list."],
  },
  {
    slug: "landing-pages",
    name: "Landing pages",
    kind: "Front-end, five pages",
    when: "2025",
    role: "Front-end Web Intern, Code Prophet",
    stack: "HTML, CSS, Tailwind CSS, daisyUI",
    lead: "Five landing pages I built by hand from design mockups, to practise turning a design into a working page.",
    did: [
      "Three pages in plain HTML and CSS: a developer portfolio, a tea house and a fashion shop.",
      "The Odin Project's landing page, responsive with Flexbox and media queries.",
      "Biker Zone, responsive, with Tailwind CSS and daisyUI.",
    ],
    note: "The first three are desktop layouts. They don't adapt to phones yet.",
    links: [
      ["See them live", "https://emon210234.github.io/landing-page-collection/"],
      ["Code on GitHub", "https://github.com/emon210234/landing-page-collection"],
    ],
    img: [1200, 750, "The Biker Zone landing page: a red motorbike next to the headline."],
  },
  {
    slug: "graveland",
    name: "Graveland",
    kind: "Game jam, Unreal",
    when: "2023",
    role: "Game developer in a paid team of five",
    stack: "Unreal Engine, Blueprints",
    lead: "Graveland: The Nightmare Abyss, a game made for the Lv. 99 Game Jam. I built the power-ups and the scythe mechanics.",
    did: [
      "Built the power-ups and the scythe mechanics in Unreal Engine Blueprints.",
      "Placed #208 overall in the Lv. 99 Game Jam.",
    ],
    links: [
      ["Play on itch.io", "https://muntaseer-sazid.itch.io/graveland-a-knightmare-abyss"],
      ["Jam results", "https://itch.io/jam/lv-99-game-jam/rate/2032592"],
    ],
  },
];

const caseLinks = links => links.length
  ? `<ul class="links">${links.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul>`
  : '';

customElements.define('site-case', class extends HTMLElement {
  connectedCallback() {
    const p = new URLSearchParams(location.search).get('p');
    const i = CASES.findIndex(c => c.slug === p);
    if (i < 0) {
      document.title = 'Not found: Emon Hossain';
      this.innerHTML = `
        <p class="kind">Selected work</p>
        <h1><span>No such project</span></h1>
        <p class="lead"></p>
        ${caseLinks([['See the selected work', 'index.html#work']])}`;
      // p comes from the URL, so it only ever goes in as text
      this.querySelector('.lead').textContent = p ? `There's no project called "${p}" here.` : 'No project was named.';
      return;
    }
    const c = CASES[i];
    const next = CASES[(i + 1) % CASES.length];
    document.title = `${c.name}: Emon Hossain`;
    this.innerHTML = `
      <p class="back"><a href="index.html#work">Back to selected work</a></p>
      <p class="kind">${c.kind}</p>
      <h1><span>${c.name}</span></h1>
      <p class="lead">${c.lead}</p>
      ${caseLinks(c.links)}
      ${c.img ? `<img src="features/case/img/${c.slug}.jpg" width="${c.img[0]}" height="${c.img[1]}" alt="${c.img[2]}" loading="lazy">` : ''}
      <div class="details">
        <dl>
          <dt>When</dt><dd>${c.when}</dd>
          <dt>Role</dt><dd>${c.role}</dd>
          <dt>Stack</dt><dd>${c.stack}</dd>
        </dl>
        <div>
          <h2>What I did</h2>
          <ul>${c.did.map(d => `<li>${d}</li>`).join('')}</ul>
          ${c.note ? `<p class="note">${c.note}</p>` : ''}
        </div>
      </div>
      <div class="next">
        <p>Next project</p>
        <a href="project.html?p=${next.slug}">${next.name}</a>
      </div>`;
  }
});
