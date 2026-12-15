/* ==========================================================================
   Aseem Raheem — Portfolio Data & Interactive Controller
   ========================================================================== */

const GITHUB_USER = "aseemraheem";
const REPOS_API = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`;
const USER_API = `https://api.github.com/users/${GITHUB_USER}`;
const CACHE_KEY = "ar_github_sync_v2";
const CACHE_TTL_MS = 15 * 60 * 1000;

const PROFILE = {
  name: "Aseem Raheem",
  email: "aseemraheem10@gmail.com",
  github: "https://github.com/aseemraheem",
  instagram: "https://instagram.com/mr.aseem_raheem",
  devto: "https://dev.to/aseem_raheem",
  resumePdf: "https://github.com/aseemraheem/aseemraheem/blob/main/Aseem_Raheem.pdf"
};

const ROLES = [
  "Computer Science Student",
  "AI & Python Enthusiast",
  "Graphic Designer",
  "Digital Marketing Enthusiast"
];

const SKILL_GROUPS = [
  {
    title: "Programming & CS Fundamentals",
    badge: "Core Code",
    meters: [
      { name: "Python", note: "Primary language (59.7% of GitHub code)", pct: 88 },
      { name: "C++ & Systems (Winsock2 / OOP)", note: "Network & CS coursework", pct: 74 },
      { name: "SQL & Databases (SQLite / PostgreSQL)", note: "App persistence & schemas", pct: 76 }
    ],
    chips: ["Python 3", "C++", "TypeScript", "JavaScript", "SQL", "OOP", "Graph Search (A*, BFS, DFS)"]
  },
  {
    title: "Web & Full-Stack Development",
    badge: "Frontend & APIs",
    meters: [
      { name: "HTML5, CSS3 & Responsive UI", note: "Portfolio, SpendWise & dashboards", pct: 86 },
      { name: "Flask & FastAPI Backends", note: "REST APIs, Jinja2 & auditing tools", pct: 82 },
      { name: "React, Next.js & Tailwind CSS", note: "ThreatPath AI & InfoSecLab 2FA", pct: 75 }
    ],
    chips: ["HTML5", "CSS3", "Flask", "FastAPI", "React 19", "Next.js", "Tailwind CSS", "REST APIs"]
  },
  {
    title: "AI, Computer Vision & Security",
    badge: "Applied Tech",
    meters: [
      { name: "AI Agents & LLM Integration", note: "OpenAI Agents SDK, Groq API, Speech", pct: 80 },
      { name: "Computer Vision & Biometrics", note: "OpenCV, DeepFace, MediaPipe", pct: 76 },
      { name: "Cybersecurity & Auth Systems", note: "TOTP (RFC 6238), bcrypt, JWT, Scapy", pct: 78 }
    ],
    chips: ["OpenAI Agents SDK", "Groq API", "OpenCV", "DeepFace", "MediaPipe", "bcrypt", "JWT", "TOTP", "Scapy"]
  },
  {
    title: "Graphic Design, Marketing & Tools",
    badge: "Creative & Workflow",
    meters: [
      { name: "Adobe Photoshop, Illustrator & Canva", note: "Freelance branding & social media", pct: 86 },
      { name: "SEO & Digital Marketing", note: "On-page audits, PPC & LinkedIn growth", pct: 82 },
      { name: "Git & GitHub Workflows", note: "Version control & GitHub Pages", pct: 84 }
    ],
    chips: ["Adobe Photoshop", "Adobe Illustrator", "Canva", "SEO Auditing", "Social Media Marketing", "Content Strategy", "Git", "GitHub"]
  }
];

/* All 13 verified public repositories from github.com/aseemraheem.
   New public repositories created in the future are automatically merged via the GitHub API. */
const CURATED_REPOS = [
  {
    name: "ThreatPath-AI",
    title: "ThreatPath AI",
    category: "AI & Vision",
    img: "assets/projects/threatpath-ai.svg",
    desc: "Enterprise textile production failure analysis and recovery system using A*, BFS, and DFS search algorithms paired with FastAPI, Next.js, and OpenAI Agents SDK.",
    tags: ["Python", "FastAPI", "Next.js", "TypeScript", "A* / BFS / DFS"],
    stars: 1,
    forks: 0,
    featured: true
  },
  {
    name: "2FA-Security-System-",
    title: "InfoSecLab 2FA Security System",
    category: "Security & Systems",
    img: "assets/projects/2fa-security.svg",
    desc: "Full-stack Two-Factor Authentication web app implementing RFC 6238 TOTP QR enrollment, bcrypt password hashing, signed HTTP-only JWT cookies, rate limiting, and audit logs.",
    tags: ["TypeScript", "Next.js", "React", "TOTP / JWT", "PostgreSQL"],
    demo: "https://2fa-security-system.vercel.app",
    stars: 1,
    forks: 0,
    featured: true
  },
  {
    name: "SentinelX",
    title: "SentinelX Network Monitor",
    category: "Security & Systems",
    img: "assets/projects/sentinelx.svg",
    desc: "Local network monitoring and device access control dashboard built with Python, Flask, Scapy, and SQLite to observe connected LAN devices and manage access.",
    tags: ["Python", "Flask", "Scapy", "SQLite", "Cybersecurity"],
    stars: 1,
    forks: 0
  },
  {
    name: "FaceGuard-AI",
    title: "FaceGuard AI",
    category: "AI & Vision",
    img: "assets/projects/faceguard-ai.svg",
    desc: "Biometric facial recognition and access control desktop application with camera registration, blink/head-movement liveness checks, and encrypted biometric storage.",
    tags: ["Python", "OpenCV", "DeepFace", "MediaPipe", "CustomTkinter"],
    stars: 1,
    forks: 0
  },
  {
    name: "Smart-AI-Chatbot",
    title: "Smart AI Chatbot",
    category: "AI & Vision",
    img: "assets/projects/smart-ai-chatbot.svg",
    desc: "Conversational AI assistant built with Python, Flask, and Groq / OpenAI-compatible APIs featuring a clean web chat interface and real-time response handling.",
    tags: ["Python", "Flask", "JavaScript", "Groq API", "HTML/CSS"],
    stars: 1,
    forks: 0
  },
  {
    name: "spendwise-expense-tracker",
    title: "SpendWise Expense Tracker",
    category: "Web & Full-Stack",
    img: "assets/projects/spendwise-demo.svg",
    desc: "Single-page personal finance ledger for tracking income, expenses, monthly category budgets, interactive Chart.js analytics, multi-currency display, and CSV export.",
    tags: ["HTML5", "CSS3", "JavaScript", "Chart.js", "LocalStorage"],
    demo: "https://spendwisebudget.netlify.app",
    stars: 2,
    forks: 0,
    pinned: true
  },
  {
    name: "resume-analyzer",
    title: "Scanline Resume Analyzer",
    category: "Python Tools",
    img: "assets/projects/resume-analyzer.svg",
    desc: "Offline Flask application that parses PDF/DOCX resumes and compares them against job descriptions using rule-based analysis for ATS score, missing skills, and Markdown reports.",
    tags: ["Python", "Flask", "SQLite", "JavaScript", "ATS Analysis"],
    stars: 1,
    forks: 0,
    pinned: true
  },
  {
    name: "Website-SEO-Auditor",
    title: "Website SEO Auditor",
    category: "Python Tools",
    img: "assets/projects/seo-auditor.svg",
    desc: "Lightweight Flask web auditing tool powered by BeautifulSoup and Requests to inspect URLs for meta tags, headings, HTTPS status, and on-page SEO fundamentals.",
    tags: ["Python", "Flask", "BeautifulSoup", "HTML/CSS", "SEO"],
    stars: 1,
    forks: 0,
    pinned: true
  },
  {
    name: "Jarvis-2.0",
    title: "JARVIS 2.0 Voice Assistant",
    category: "AI & Vision",
    img: "assets/projects/jarvis-2.svg",
    desc: "Python voice assistant combining SpeechRecognition, pyttsx3 text-to-speech, Wikipedia lookup, and browser automation for hands-free everyday commands.",
    tags: ["Python", "SpeechRecognition", "pyttsx3", "Automation"],
    stars: 1,
    forks: 0,
    pinned: true
  },
  {
    name: "Smart-Public-Safety-Alert",
    title: "Smart Public Safety Alert",
    category: "Python Tools",
    img: "assets/projects/smart-public-safety-demo.png",
    desc: "Object-oriented Python 4-way traffic controller simulation featuring AI density-based green prioritization alongside instant emergency and priority vehicle overrides.",
    tags: ["Python", "OOP", "Colorama", "Simulation"],
    stars: 2,
    forks: 0,
    pinned: true
  },
  {
    name: "Computer-Network-Client-Server",
    title: "Client-Server Screen Sharing",
    category: "Security & Systems",
    img: "assets/projects/client-server.svg",
    desc: "C++ Computer Networks application using Winsock2 and full-duplex TCP sockets to capture and transmit live client screen frames to a remote server.",
    tags: ["C++", "Winsock2", "TCP/IP", "Sockets"],
    stars: 1,
    forks: 0,
    pinned: true
  },
  {
    name: "Aseemraheem.github.io",
    title: "Personal Developer Portfolio",
    category: "Web & Full-Stack",
    img: "assets/projects/portfolio-site.svg",
    desc: "This responsive Graphite, Teal & Cyan personal portfolio hosted on GitHub Pages with dynamic repository syncing, interactive filtering, and GitHub contribution analytics.",
    tags: ["HTML5", "CSS3", "JavaScript", "GitHub API", "GitHub Pages"],
    demo: "https://aseemraheem.github.io",
    stars: 1,
    forks: 0
  },
  {
    name: "aseemraheem",
    title: "GitHub Profile & Showcase",
    category: "Web & Full-Stack",
    img: "assets/projects/github-profile.svg",
    desc: "Central GitHub profile README documenting my Computer Science learning path, tech stack badges, featured projects, analytics, and downloadable CV.",
    tags: ["Markdown", "GitHub Actions", "Documentation"],
    stars: 2,
    forks: 0
  }
];

const GITHUB_BASELINE = {
  repos: 13,
  stars: 16,
  contributions: 100,
  followers: 5,
  contribStartDate: "2025-12-14",
  contribLevels:
    "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000344201000000000000000000000000000000000000000000010000000000000000040001000000000000000000000000000100001000031300013000",
  languages: [
    { name: "Python", pct: 59.7, color: "#16C7C2" },
    { name: "TypeScript", pct: 27.2, color: "#64E8E0" },
    { name: "HTML", pct: 4.7, color: "#4EA8DE" },
    { name: "JavaScript", pct: 3.2, color: "#93C5FD" },
    { name: "C++", pct: 2.9, color: "#818CF8" },
    { name: "CSS", pct: 2.4, color: "#34D399" }
  ],
  achievements: [
    {
      code: "PS",
      name: "Pull Shark",
      desc: "Earned on GitHub for successfully merging pull requests into repositories."
    },
    {
      code: "QD",
      name: "Quickdraw",
      desc: "Earned on GitHub for closing an issue or pull request within five minutes of opening."
    }
  ]
};

const EXPERIENCE = [
  {
    period: "2023 – Present",
    role: "Freelance Graphic Designer",
    org: "Local & Online Clients",
    bullets: [
      "Design social media posts, posters, banners, promotional graphics, and branding assets.",
      "Translate client briefs into cohesive, publication-ready visual layouts on schedule."
    ]
  },
  {
    period: "2024 – Present",
    role: "Freelance Digital Marketer",
    org: "LinkedIn & Local Clients",
    bullets: [
      "Manage social media content calendars, online brand presence, and audience engagement.",
      "Support SEO fundamentals, campaign messaging, and LinkedIn profile positioning."
    ]
  },
  {
    period: "Completed",
    role: "Diploma in Information Technology (DIT)",
    org: "Technical Training",
    bullets: [
      "Completed foundational training in IT systems, MS Office productivity, and programming concepts.",
      "Applied core computing workflows across academic and freelance technical projects."
    ]
  }
];

const EDUCATION = [
  {
    degree: "Bachelor in Computer Science",
    school: "Sindh Madressatul Islam University (SMIU), Karachi, Pakistan",
    years: "2025 – Expected 2029",
    detail: "Undergraduate Computer Science coursework alongside independent builds in Python, AI, cybersecurity, and web engineering."
  },
  {
    degree: "Intermediate in Computer Science",
    school: "Govt. Islamia Science College, Sukkur",
    years: "2022 – 2024",
    detail: "Pre-engineering and foundational computer science studies."
  },
  {
    degree: "Matriculation in Science",
    school: "Hira Grammar Public High School",
    years: "2021 – 2022",
    detail: "Secondary school certificate in science subjects."
  }
];

/* ==========================================================================
   DOM Helpers & State
   ========================================================================== */
const $ = (selector, root = document) => root.querySelector(selector);

const esc = (str) =>
  String(str ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));

let allProjects = CURATED_REPOS.map((repo) => ({
  ...repo,
  url: `https://github.com/${GITHUB_USER}/${repo.name}`
}));
let activeCategory = "All";
let searchQuery = "";
let observer = null;

function observeReveals(root = document) {
  const nodes = root.querySelectorAll(".reveal:not(.in)");
  if (!nodes.length) return;
  if ("IntersectionObserver" in window) {
    if (!observer) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
    }
    nodes.forEach((n) => observer.observe(n));
  } else {
    nodes.forEach((n) => n.classList.add("in"));
  }
}

/* ==========================================================================
   Render Sections
   ========================================================================== */
function renderSkills() {
  const grid = $("#skills-grid");
  if (!grid) return;

  grid.innerHTML = SKILL_GROUPS.map(
    (group, idx) => `
      <article class="card reveal" style="--stagger:${idx}">
        <div class="skill-card-head">
          <h3>${esc(group.title)}</h3>
          <span class="skill-cat-tag">${esc(group.badge)}</span>
        </div>
        <div class="skill-bars">
          ${group.meters
            .map(
              (m) => `
              <div>
                <div class="skill-meter-top">
                  <span>${esc(m.name)}</span>
                  <span>${esc(m.note)}</span>
                </div>
                <div class="skill-track" role="progressbar" aria-valuenow="${m.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(m.name)} focus">
                  <div class="skill-fill" style="width:${m.pct}%"></div>
                </div>
              </div>`
            )
            .join("")}
        </div>
        <div class="skill-chips">
          ${group.chips.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}
        </div>
      </article>`
  ).join("");
}

function makeFallbackThumb(name, lang) {
  const label = esc((name || "Repository").slice(0, 22));
  const sub = esc((lang || "GitHub Repository").toUpperCase());
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270"><rect width="480" height="270" fill="#111820"/><rect x="44" y="42" width="392" height="186" rx="14" fill="#202B33" stroke="#16C7C2" stroke-opacity=".5"/><text x="240" y="130" fill="#64E8E0" font-family="system-ui,sans-serif" font-size="22" font-weight="700" text-anchor="middle">${label}</text><text x="240" y="162" fill="#AAB8C0" font-family="monospace" font-size="12" text-anchor="middle">${sub}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function renderProjectFilters() {
  const container = $("#project-filters");
  if (!container) return;

  const categories = ["All", "AI & Vision", "Security & Systems", "Web & Full-Stack", "Python Tools"];
  container.innerHTML = categories
    .map((cat) => {
      const count = cat === "All" ? allProjects.length : allProjects.filter((p) => p.category === cat).length;
      const isActive = activeCategory === cat;
      return `<button class="filter-btn ${isActive ? "active" : ""}" type="button" role="tab" aria-selected="${isActive}" data-category="${esc(cat)}">${esc(cat)} (${count})</button>`;
    })
    .join("");
}

function renderProjects() {
  const grid = $("#projects-grid");
  const empty = $("#projects-empty");
  const countLabel = $("#repo-count-label");
  const heroCount = $("#hero-repo-count");
  if (!grid) return;

  if (heroCount) heroCount.textContent = String(allProjects.length);

  const q = searchQuery.trim().toLowerCase();
  const filtered = allProjects.filter((p) => {
    const catOk = activeCategory === "All" || p.category === activeCategory;
    if (!catOk) return false;
    if (!q) return true;
    const hay = `${p.title} ${p.name} ${p.desc} ${(p.tags || []).join(" ")} ${p.category}`.toLowerCase();
    return hay.includes(q);
  });

  if (countLabel) {
    countLabel.textContent =
      filtered.length === allProjects.length
        ? `${allProjects.length} Public Repositories`
        : `Showing ${filtered.length} of ${allProjects.length} Repositories`;
  }

  if (!filtered.length) {
    grid.innerHTML = "";
    if (empty) empty.hidden = false;
    return;
  }

  if (empty) empty.hidden = true;

  const ghIcon = `<svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.1c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`;
  const demoIcon = `<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg>`;

  grid.innerHTML = filtered
    .map((p, idx) => {
      const thumbSrc = p.img || makeFallbackThumb(p.title, (p.tags && p.tags[0]) || "Repo");
      const starText = typeof p.stars === "number" ? `&#9733; ${p.stars}` : "";
      const liveBadge = p.demo ? `<span class="pill-badge live">Live Demo</span>` : `<span class="pill-badge">${esc(p.category)}</span>`;
      const demoBtn = p.demo
        ? `<a class="btn btn-gold btn-demo sm" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">${demoIcon}Live Demo</a>`
        : "";

      return `
        <article class="card proj reveal" style="--stagger:${idx % 6}">
          <div class="proj-thumb">
            <img src="${esc(thumbSrc)}" alt="${esc(p.title)} visual preview" decoding="async">
            <div class="proj-badges">
              ${liveBadge}
              ${starText ? `<span class="pill-badge">${starText}</span>` : ""}
            </div>
          </div>
          <div class="proj-body">
            <div class="proj-title-row">
              <h3>${esc(p.title)}</h3>
            </div>
            <p class="repo-slug">${esc(GITHUB_USER)}/${esc(p.name)}</p>
            <p class="proj-desc">${esc(p.desc)}</p>
            <div class="tags">
              ${(p.tags || []).slice(0, 5).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
            </div>
            <div class="proj-btns">
              <a class="btn btn-line btn-repo sm" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${ghIcon}GitHub Repo</a>
              ${demoBtn}
            </div>
          </div>
        </article>`;
    })
    .join("");

  observeReveals(grid);
}

function renderGitHubStats(stats = GITHUB_BASELINE) {
  const statsGrid = $("#github-stats");
  if (statsGrid) {
    const items = [
      { value: stats.repos, label: "Public Repositories" },
      { value: stats.stars, label: "Total Repository Stars" },
      { value: stats.contributions, label: "Contributions (Last Year)" },
      { value: stats.followers, label: "GitHub Followers" }
    ];
    statsGrid.innerHTML = items
      .map(
        (item, idx) => `
        <div class="stat-card reveal" style="--stagger:${idx}">
          <strong>${esc(item.value)}</strong>
          <span>${esc(item.label)}</span>
        </div>`
      )
      .join("");
  }

  const heatmap = $("#contrib-heatmap");
  const tooltip = $("#heatmap-tooltip");
  if (heatmap && !heatmap.dataset.ready) {
    const start = new Date(`${GITHUB_BASELINE.contribStartDate}T00:00:00Z`);
    const levels = GITHUB_BASELINE.contribLevels;
    const frag = document.createDocumentFragment();
    const levelDesc = ["No recorded", "Low", "Moderate", "High", "Peak"];

    for (let i = 0; i < levels.length; i++) {
      const d = new Date(start.getTime() + i * 86400000);
      const dateStr = d.toISOString().slice(0, 10);
      const lvl = Number(levels[i]) || 0;
      const cell = document.createElement("span");
      cell.className = `hm-cell lvl-${lvl}`;
      cell.dataset.date = dateStr;
      cell.dataset.level = String(lvl);
      cell.title = `${dateStr}: ${levelDesc[lvl] || "Recorded"} activity`;
      frag.appendChild(cell);
    }
    heatmap.appendChild(frag);
    heatmap.dataset.ready = "true";

    if (tooltip) {
      heatmap.addEventListener("mouseover", (e) => {
        const cell = e.target.closest(".hm-cell");
        if (!cell) return;
        const lvl = Number(cell.dataset.level) || 0;
        tooltip.textContent = `${cell.dataset.date} — ${levelDesc[lvl]} contribution activity`;
      });
    }
  }

  const langBar = $("#lang-bar");
  const langList = $("#lang-list");
  if (langBar && langList) {
    langBar.innerHTML = GITHUB_BASELINE.languages
      .map((l) => `<span style="width:${l.pct}%;background:${l.color}" title="${esc(l.name)} ${l.pct}%"></span>`)
      .join("");

    langList.innerHTML = GITHUB_BASELINE.languages
      .map(
        (l) => `
        <li>
          <span class="lang-name"><i class="lang-dot" style="background:${l.color}"></i>${esc(l.name)}</span>
          <span class="muted">${l.pct}%</span>
        </li>`
      )
      .join("");
  }

  const achList = $("#achievements-list");
  if (achList) {
    achList.innerHTML = GITHUB_BASELINE.achievements
      .map(
        (a) => `
        <div class="achievement">
          <div class="ach-icon" aria-hidden="true">${esc(a.code)}</div>
          <div>
            <h4>${esc(a.name)}</h4>
            <p>${esc(a.desc)}</p>
          </div>
        </div>`
      )
      .join("");
  }

  observeReveals();
}

function renderExperienceAndEducation() {
  const expGrid = $("#exp-grid");
  if (expGrid) {
    expGrid.innerHTML = EXPERIENCE.map(
      (item, idx) => `
        <article class="card exp-card reveal" style="--stagger:${idx}">
          <span class="exp-period">${esc(item.period)}</span>
          <h3>${esc(item.role)}</h3>
          <p class="exp-org">${esc(item.org)}</p>
          <ul>
            ${item.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
          </ul>
        </article>`
    ).join("");
  }

  const eduGrid = $("#edu-grid");
  if (eduGrid) {
    eduGrid.innerHTML = EDUCATION.map(
      (item, idx) => `
        <article class="card edu-item reveal" style="--stagger:${idx}">
          <div>
            <h3>${esc(item.degree)}</h3>
            <p><strong>${esc(item.school)}</strong></p>
            <p>${esc(item.detail)}</p>
          </div>
          <span class="edu-years">${esc(item.years)}</span>
        </article>`
    ).join("");
  }
}

function renderContactLinks() {
  const container = $("#contact-links");
  if (!container) return;

  const links = [
    { label: "GitHub Profile", url: PROFILE.github, primary: true },
    { label: "Instagram", url: PROFILE.instagram },
    { label: "DEV Community", url: PROFILE.devto },
    { label: "Resume (PDF)", url: PROFILE.resumePdf }
  ];

  container.innerHTML = links
    .map(
      (l) =>
        `<a class="btn ${l.primary ? "btn-gold" : "btn-line"} sm" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`
    )
    .join("");
}

/* ==========================================================================
   Scalable Live GitHub Sync (merges any new public repositories automatically)
   ========================================================================== */
function inferCategory(repo) {
  const text = `${repo.name} ${repo.description || ""} ${(repo.topics || []).join(" ")} ${repo.language || ""}`.toLowerCase();
  if (/(ai|vision|face|bot|ml|search|jarvis|speech)/.test(text)) return "AI & Vision";
  if (/(security|2fa|auth|network|socket|sentinel|cyber)/.test(text)) return "Security & Systems";
  if (repo.language === "Python") return "Python Tools";
  return "Web & Full-Stack";
}

function applyGitHubSync(userData, reposData) {
  if (!Array.isArray(reposData) || !reposData.length) return;

  const curatedMap = new Map(CURATED_REPOS.map((r) => [r.name.toLowerCase(), r]));
  const merged = [];

  // Keep curated ordering first, enriched with live GitHub stars/forks/urls
  CURATED_REPOS.forEach((cur) => {
    const live = reposData.find((r) => r.name.toLowerCase() === cur.name.toLowerCase());
    if (live) {
      merged.push({
        ...cur,
        url: live.html_url || `https://github.com/${GITHUB_USER}/${cur.name}`,
        stars: typeof live.stargazers_count === "number" ? live.stargazers_count : cur.stars,
        forks: typeof live.forks_count === "number" ? live.forks_count : cur.forks,
        demo: cur.demo || (live.homepage && /^https?:\/\//i.test(live.homepage) ? live.homepage : undefined)
      });
    } else {
      merged.push({ ...cur, url: `https://github.com/${GITHUB_USER}/${cur.name}` });
    }
  });

  // Automatically include any newly published public repository
  reposData.forEach((live) => {
    if (live.private || curatedMap.has(live.name.toLowerCase())) return;
    const tags = [];
    if (live.language) tags.push(live.language);
    if (Array.isArray(live.topics)) {
      live.topics.slice(0, 4).forEach((t) => {
        if (!tags.includes(t)) tags.push(t);
      });
    }
    if (!tags.length) tags.push("GitHub");

    let liveDemo;
    if (live.homepage && /^https?:\/\//i.test(live.homepage)) {
      liveDemo = live.homepage;
    } else if (live.has_pages) {
      liveDemo = `https://${GITHUB_USER}.github.io/${live.name}/`;
    }

    merged.push({
      name: live.name,
      title: live.name.replace(/[-_]+/g, " ").trim(),
      category: inferCategory(live),
      desc: live.description || "Public GitHub repository by Aseem Raheem.",
      tags,
      url: live.html_url,
      demo: liveDemo,
      stars: live.stargazers_count || 0,
      forks: live.forks_count || 0
    });
  });

  allProjects = merged;
  const totalStars = merged.reduce((sum, r) => sum + (r.stars || 0), 0);

  renderProjectFilters();
  renderProjects();
  renderGitHubStats({
    ...GITHUB_BASELINE,
    repos: userData && typeof userData.public_repos === "number" ? userData.public_repos : merged.length,
    stars: totalStars,
    followers: userData && typeof userData.followers === "number" ? userData.followers : GITHUB_BASELINE.followers
  });
}

async function syncGitHubLive() {
  try {
    const cachedRaw = sessionStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (Date.now() - cached.ts < CACHE_TTL_MS) {
        applyGitHubSync(cached.user, cached.repos);
        return;
      }
    }

    const [userRes, reposRes] = await Promise.all([fetch(USER_API), fetch(REPOS_API)]);
    if (!reposRes.ok) return;
    const repos = await reposRes.json();
    const user = userRes.ok ? await userRes.json() : null;

    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), user, repos }));
    applyGitHubSync(user, repos);
  } catch {
    // Graceful silent fallback to verified baseline data when offline or rate-limited
  }
}

/* ==========================================================================
   Interactions & Initialization
   ========================================================================== */
function initPreloader() {
  const preloader = $("#preloader");
  const finish = () => {
    document.body.classList.add("is-loaded");
    if (preloader) preloader.classList.add("done");
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    finish();
    return;
  }

  requestAnimationFrame(() => {
    setTimeout(finish, 340);
  });
}

function initParticles() {
  const canvas = $("#particle-bg");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const count = width < 640 ? 18 : 34;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.8 + 0.7,
    vx: (Math.random() - 0.5) * 0.24,
    vy: (Math.random() - 0.5) * 0.24 - 0.06,
    alpha: Math.random() * 0.28 + 0.1,
    cyan: Math.random() > 0.45
  }));

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.cyan ? `rgba(100, 232, 224, ${p.alpha})` : `rgba(22, 199, 194, ${p.alpha})`;
      ctx.fill();
    }
    rafId = requestAnimationFrame(draw);
  };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      rafId = requestAnimationFrame(draw);
    }
  });

  rafId = requestAnimationFrame(draw);
}

function initMagneticButtons() {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !window.matchMedia("(pointer: fine)").matches
  ) {
    return;
  }

  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

function initNavigation() {
  const header = $("#top");
  const burger = $("#burger");
  const menu = $("#menu");
  if (!burger || !menu) return;

  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  };

  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  const navLinks = [...menu.querySelectorAll('a[href^="#"]')];
  const sections = navLinks.map((a) => $(a.getAttribute("href")));

  const onScroll = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
    let cur = 0;
    sections.forEach((sec, idx) => {
      if (sec && sec.getBoundingClientRect().top < 160) cur = idx;
    });
    navLinks.forEach((a, idx) => a.classList.toggle("active", idx === cur));
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initBackToTop() {
  const toTop = $("#totop");
  if (!toTop) return;
  const toggle = () => {
    const visible = window.scrollY >= 520;
    toTop.classList.toggle("is-visible", visible);
    toTop.setAttribute("aria-hidden", String(!visible));
    toTop.tabIndex = visible ? 0 : -1;
  };
  window.addEventListener("scroll", toggle, { passive: true });
  toggle();
}

function initRoleTyping() {
  const roleEl = $("#role");
  if (!roleEl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let roleIdx = 0;
  let charIdx = ROLES[0].length;
  let deleting = true;

  const tick = () => {
    const word = ROLES[roleIdx];
    roleEl.textContent = word.slice(0, charIdx);
    if (deleting && charIdx > 0) {
      charIdx--;
      setTimeout(tick, 38);
    } else if (deleting) {
      deleting = false;
      roleIdx = (roleIdx + 1) % ROLES.length;
      setTimeout(tick, 280);
    } else if (charIdx < ROLES[roleIdx].length) {
      charIdx++;
      setTimeout(tick, 65);
    } else {
      deleting = true;
      setTimeout(tick, 1700);
    }
  };

  setTimeout(tick, 1700);
}

function initProjectControls() {
  const filterWrap = $("#project-filters");
  const searchInput = $("#project-search");

  if (filterWrap) {
    filterWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      activeCategory = btn.dataset.category;
      renderProjectFilters();
      renderProjects();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProjects();
    });
  }
}

function initContactActions() {
  const copyEmailBtn = $("#copy-email");
  const form = $("#contact-form");
  const copyMsgBtn = $("#copy-message");
  const note = $("#form-note");

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy Email";
        }, 2000);
      } catch {
        copyEmailBtn.textContent = PROFILE.email;
      }
    });
  }

  const readForm = () => {
    if (!form) return null;
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    if (!name || !email || !message) {
      note.textContent = "Please fill in your name, email, and message.";
      return null;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      note.textContent = "Please enter a valid email address.";
      return null;
    }
    return { name, email, message };
  };

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = readForm();
      if (!data) return;
      const subject = encodeURIComponent(`Portfolio Inquiry from ${data.name}`);
      const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
      note.textContent = "Opening your default email app...";
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    });
  }

  if (copyMsgBtn) {
    copyMsgBtn.addEventListener("click", async () => {
      const data = readForm();
      if (!data) return;
      const fullText = `To: ${PROFILE.email}\nFrom: ${data.name} (${data.email})\n\n${data.message}`;
      try {
        await navigator.clipboard.writeText(fullText);
        note.textContent = "Message copied to clipboard! Paste it into any email client.";
      } catch {
        note.textContent = `Please email ${PROFILE.email} directly.`;
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initPreloader();
  initParticles();

  renderSkills();
  renderProjectFilters();
  renderProjects();
  renderGitHubStats();
  renderExperienceAndEducation();
  renderContactLinks();

  observeReveals();
  initNavigation();
  initBackToTop();
  initRoleTyping();
  initProjectControls();
  initContactActions();
  initMagneticButtons();

  syncGitHubLive();
});
