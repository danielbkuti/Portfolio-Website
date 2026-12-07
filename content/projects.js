// Projects shown in the homepage index, in this order.
// Summaries are drafted from each repo's description; refine them with outcomes where you can.
export const projects = [
  {
    title: "Fauxcus",
    year: 2026,
    role: "Full-stack",
    summary:
      "A task manager for tasks, subtasks and deadlines: a Django REST Framework API behind a React (Vite) frontend with a state-driven UI.",
    tags: ["Django", "React", "REST"],
    href: "https://github.com/danielbkuti/fauxcus",
  },
  {
    title: "Sonic Charger Buddy",
    year: 2026,
    role: "iOS",
    summary:
      "An iPhone app that puts animated Sonic character sprites in the Dynamic Island.",
    tags: ["Swift", "iOS", "Live Activities"],
    href: "https://github.com/danielbkuti/Sonic-Charger-Buddy",
  },
  {
    title: "OJ Shortlets",
    year: 2026,
    role: "Web",
    summary:
      "A one-page website for a short-let apartment business in Lagos, built with plain HTML, CSS and JavaScript.",
    tags: ["HTML", "CSS", "JS"],
    href: null, // repo is private: add the live site URL here
  },
  {
    title: "Ederson, in numbers",
    year: 2026,
    role: "Data analysis",
    summary:
      "An analysis of Manchester City goalkeeper Ederson Moraes's performance data from 2017 to 2025.",
    tags: ["Python", "Jupyter", "Pandas"],
    href: "https://github.com/danielbkuti/Soccer_Analysis",
  },
  // Planned blocks show as dashed outlines: on the blueprint, not built yet.
  {
    title: "Next block: AI engineering",
    year: "Next",
    role: "On the blueprint",
    summary:
      "Intelligent, interactive, meaningful software, wrapped in designs that are my own. The next part of Rome.",
    tags: ["AI", "Machine learning", "Design"],
    href: null,
    planned: true,
  },
];
