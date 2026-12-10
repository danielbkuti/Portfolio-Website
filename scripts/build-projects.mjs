// Builds one page per project at /work/<slug>/index.html, from content/projects.js
// and each project's GitHub README. Run it after changing a project or its README:
//
//   node scripts/build-projects.mjs
//
// It reads READMEs with the GitHub CLI (`gh`, signed in) when it is installed, else with
// the public API (set GITHUB_TOKEN to raise the rate limit). The pages it writes are plain
// HTML, committed like the rest of the site, so Vercel still needs no build step.
import { execFileSync } from "node:child_process";
import { mkdir, writeFile, readFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { projects } from "../content/projects.js";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SITE = "https://portfolio-website-ashen-iota.vercel.app";

// The contact link is copied from the homepage, so it is edited in one place.
const home = await readFile(`${ROOT}index.html`, "utf8");
const contactLink = home.match(/<a class="contact__mail"[^>]*>[^<]*<\/a>/)?.[0] ?? "";
const contactLead = home.match(/<p class="contact__lead"[^>]*>([\s\S]*?)<\/p>/)?.[1].trim() ?? "";

// Shown on a project page when its code is private. Edited through the copy workbook.
const PRIVATE_NOTE = "The code for this block is private, so there is no README to show here.";

const esc = (s) => String(s ?? "")
  .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

function hasGh() {
  try { execFileSync("gh", ["--version"], { stdio: "ignore" }); return true; } catch { return false; }
}
const GH = hasGh();

async function github(path, accept) {
  if (GH) {
    return execFileSync("gh", ["api", "-H", `Accept: ${accept}`, path], { encoding: "utf8", maxBuffer: 32 << 20 });
  }
  const headers = { Accept: accept, "User-Agent": "portfolio-build" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com/${path}`, { headers });
  if (!res.ok) throw new Error(`${path}: ${res.status} ${res.statusText}`);
  return res.text();
}

// GitHub renders the README for us (already sanitised); we only fix it up for this site.
async function readme(repo) {
  const branch = JSON.parse(await github(`repos/${repo}`, "application/vnd.github+json")).default_branch;
  let html = await github(`repos/${repo}/readme`, "application/vnd.github.html+json");
  const isRelative = (u) => !/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(u);
  const clean = (u) => u.replace(/^\.?\//, "");

  html = html
    // Unwrap GitHub's outer <div id="readme"><article ...> wrapper
    .replace(/^\s*<div id="readme"[^>]*>\s*<article[^>]*>/, "")
    .replace(/<\/article>\s*<\/div>\s*$/, "")
    // Put each heading's anchor id on the heading itself and drop the link icon
    .replace(/(<h[1-6]\b[^>]*?)(>[\s\S]*?<\/h[1-6]>)\s*<a id="([^"]+)" class="anchor"[\s\S]*?<\/a>/g, '$1 id="$3"$2')
    // README headings sit under this page's h1 and h2, so shift them down two levels
    .replace(/<(\/?)h([1-6])\b/g, (_, slash, n) => `<${slash}h${Math.min(Number(n) + 2, 6)}`)
    // In-page links point at the ids GitHub gave the headings
    .replace(/href="#(?!user-content-)([^"]+)"/g, 'href="#user-content-$1"')
    // Repo-relative images and links point back at GitHub
    .replace(/(<img\b[^>]*?\bsrc=")([^"]+)"/g, (m, pre, u) =>
      isRelative(u) ? `${pre}https://raw.githubusercontent.com/${repo}/${branch}/${clean(u)}"` : m)
    .replace(/(<a\b[^>]*?\bhref=")([^"]+)"/g, (m, pre, u) =>
      isRelative(u) ? `${pre}https://github.com/${repo}/blob/${branch}/${clean(u)}"` : m)
    // Images load lazily; the README is long
    .replace(/<img\b(?![^>]*\bloading=)/g, '<img loading="lazy"');
  return html.trim();
}

function page(p, i, built, readmeHtml) {
  const num = String(i + 1).padStart(2, "0");
  const next = built[(i + 1) % built.length];
  const url = `${SITE}/work/${p.slug}/`;
  const title = `${p.title} — Daniel Biodun-Kuti`;
  const links = (p.links || []).map((l, k) => `
          <a class="btn${k === 0 ? " btn--primary" : ""}" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join("");

  const details = p.details?.length
    ? `<div class="readme">
          <ul>${p.details.map((d) => `
            <li>${esc(d)}</li>`).join("")}
          </ul>
        </div>
        `
    : "";
  const body = readmeHtml
    ? `<div class="readme">
${readmeHtml}
        </div>`
    : `${details}<p class="project__private">${esc(PRIVATE_NOTE)}${p.links?.length ? " The links above go to what is public." : ""}</p>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <script>document.documentElement.classList.add("js");try{if(sessionStorage.getItem("name")==="easy")document.documentElement.classList.add("name-swap")}catch(e){}</script>
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(p.summary)}">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
  <meta name="theme-color" content="#d8eaf6" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0b1b2e" media="(prefers-color-scheme: dark)">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(p.summary)}">
  <meta property="og:image" content="${SITE}/assets/share.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..900&family=JetBrains+Mono:wght@400..700&display=swap">
  <link rel="stylesheet" href="/styles/tokens.css">
  <link rel="stylesheet" href="/styles/base.css">
  <link rel="stylesheet" href="/styles/main.css">
  <script type="module" src="/scripts/main.js"></script>
</head>
<body>
  <!-- Generated by scripts/build-projects.mjs from content/projects.js. Edit those, not this file. -->
  <a class="skip" href="#details">Skip to details</a>

  <header class="bar">
    <a class="bar__name" href="/"><span><span data-name>Tirenioluwa</span> Biodun-Kuti</span></a>
    <nav class="bar__nav" aria-label="Primary">
      <a href="/#foundations">Foundations</a>
      <a href="/#work" aria-current="page">Work</a>
      <a href="/#about">About</a>
      <a href="#contact">Contact</a>
    </nav>
    <p class="bar__meta chip"><span class="dot" aria-hidden="true"></span><span data-clock>--:--</span></p>
  </header>

  <main>
    <article class="project">
      <header class="section project__head">
        <a class="project__back" href="/#work"><span aria-hidden="true">←</span> All blocks</a>
        <p class="eyebrow chip">Block ${num} · ${esc(p.role)} · ${esc(p.year)}</p>
        <h1 class="project__title" style="view-transition-name: project-${p.slug}">${esc(p.title)}</h1>
        <p class="project__summary">${esc(p.summary)}</p>
        <ul class="index__tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>${links ? `
        <div class="project__links">${links}
        </div>` : ""}
      </header>

      <section class="section project__body" id="details" aria-labelledby="details-title">
        <div class="section__head">
          <h2 class="section__title" id="details-title">${readmeHtml ? "From the README" : "Details"}</h2>${p.repo ? `
          <a class="section__count project__source" href="https://github.com/${esc(p.repo)}" target="_blank" rel="noopener">${esc(p.repo)} <span aria-hidden="true">↗</span></a>` : ""}
        </div>
        ${body}
      </section>

      <nav class="section project__next" aria-label="Next project">
        <a class="index__link" href="/work/${next.slug}/">
          <span class="index__num">→</span>
          <span class="index__title">${esc(next.title)}</span>
          <span class="index__meta"><span>Next block</span></span>
        </a>
      </nav>
    </article>
  </main>

  <footer id="contact" class="contact" aria-labelledby="contact-title">
    <div class="contact__card">
      <h2 id="contact-title" class="eyebrow">Contact</h2>
      <p class="contact__lead">${contactLead}</p>
      ${contactLink}
    </div>
  </footer>
</body>
</html>
`;
}

const built = projects.filter((p) => !p.planned && p.slug);
await rm(new URL("../work/", import.meta.url), { recursive: true, force: true });

for (const [i, p] of built.entries()) {
  let html = null;
  if (p.repo) {
    try { html = await readme(p.repo); }
    catch (e) { console.warn(`! ${p.title}: README not loaded (${e.message.split("\n")[0]})`); }
  }
  const dir = `${ROOT}work/${p.slug}/`;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}index.html`, page(p, i, built, html));
  console.log(`✓ /work/${p.slug}/${html ? "" : " (no README)"}`);
}
