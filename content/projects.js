// Projects shown in the homepage index, in this order.
// Summaries are drafted from each repo's description; refine them with outcomes where you can.
//
// Each built project gets its own page at /work/<slug>/, made from its GitHub README.
//   slug:   the page's address (lowercase, dashes)
//   repo:   "owner/name" on GitHub; its README fills the page. null = no README shown
//   links:  buttons on the page: [{ label, href }]
//   details: bullet points shown on the page when there is no README to show
// After changing this file, run:  node scripts/build-projects.mjs
export const projects = [
  {
    title: "Prisms Clinic Operations",
    year: 2026,
    role: "Full-stack",
    summary:
      "A full-stack clinic management app I built for a diagnostic lab and imaging centre in Nigeria. It covers patient intake, payments, lab and imaging reports and patient results, and it posts sales to QuickBooks Online automatically.",
    tags: ["FastAPI", "React", "PostgreSQL"],
    slug: "prisms-clinic",
    repo: null, // client system: the code is private
    links: [],
    details: [
      "Built and deployed a patient intake, worklist and reporting system for a Lagos diagnostic clinic, replacing Airtable forms and manual QuickBooks entry.",
      "Automated QuickBooks Online billing through an OAuth 2.0 sync queue with idempotent retries, and per-payer price lists for walk-in, HMO and corporate patients.",
      "Generated signed lab and imaging PDF reports with age- and sex-specific reference ranges.",
      "Secured patient data with role-based access, idle locks and an audit log.",
      "Stack: Python, FastAPI, PostgreSQL, React, the QuickBooks API and Docker.",
    ],
  },
  {
    title: "Fauxcus",
    year: 2026,
    role: "Full-stack",
    summary:
      "A full-stack task and goal manager. It's built with Django REST Framework and React, and deployed on Render with Neon Postgres. Tasks, subtasks and long-term goals share one deadline-driven visual system. Goals come with an AI-assisted \"Suggest steps\" planner, and a Progress page charts your completion history.",
    tags: ["Django", "React", "REST"],
    slug: "fauxcus",
    repo: "danielbkuti/fauxcus",
    links: [
      { label: "Live demo", href: "https://fauxcus-api.onrender.com" },
      { label: "Repository", href: "https://github.com/danielbkuti/fauxcus" },
    ],
  },
  {
    title: "Sonic Charger Buddy",
    year: 2026,
    role: "iOS",
    summary:
      "An iPhone app that puts animated Sonic character sprites in the Dynamic Island. Not much functionality except it looks cool",
    tags: ["Swift", "iOS", "Live Activities"],
    slug: "sonic-charger-buddy",
    repo: "danielbkuti/Sonic-Charger-Buddy",
    links: [
      { label: "Repository", href: "https://github.com/danielbkuti/Sonic-Charger-Buddy" },
    ],
  },
  {
    title: "OJ Shortlets",
    year: 2026,
    role: "Web",
    summary:
      "A one-page website for a short-let apartment business in Lagos for a client, built with plain HTML, CSS and JavaScript. A work in progress",
    tags: ["HTML", "CSS", "JS"],
    slug: "oj-shortlets",
    repo: null, // private repo: its README stays private
    links: [
      // add the live site here, e.g. { label: "Live site", href: "https://..." },
    ],
  },
  {
    title: "Premier League Analytics: Corners Prediction & RAG Q&A",
    year: 2026,
    role: "Data analysis",
    summary:
      "Two projects built on three-plus seasons of Manchester City match data. One is a PyTorch Poisson model that predicts City's corners and reports how far to trust its own answer. The other is a question-answering service that sends exact-number questions to real pandas queries, so it can't make up a statistic. The Q&A system scores 90% on a 20-question eval with checked answers.",
    tags: ["Python", "Pandas", "scikit-learn"],
    slug: "ederson-in-numbers",
    repo: "danielbkuti/Soccer_Analysis",
    links: [
      { label: "Repository", href: "https://github.com/danielbkuti/Soccer_Analysis" },
    ],
  },
  // Planned blocks show as dashed outlines: on the blueprint, not built yet.
  {
    title: "Next block: AI engineering",
    year: "Next",
    role: "On the blueprint",
    summary:
      "Intelligent, interactive, meaningful software, wrapped in designs that are my own. The next part of Rome.",
    tags: ["AI", "Machine learning", "Design"],
    planned: true,
  },
];
