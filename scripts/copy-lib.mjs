// Shared by copy-workbook.mjs (reads every message on the site into the workbook) and
// apply-copy.mjs (writes your own words back). A field's key says where it lives:
//   meta.* hero.* foundations.* work.* log.* about.* contact.*  → index.html [data-copy="key"]
//   marquee                                                     → index.html [data-copy-list]
//   project.<slug>.title|summary|details   project.next.*       → content/projects.js
//   journey.<n>.title|note                                      → content/journey.js
//   projectpage.private                                         → scripts/build-projects.mjs
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

export const ROOT = fileURLToPath(new URL("..", import.meta.url));
const FILES = {
  home: `${ROOT}index.html`,
  projects: `${ROOT}content/projects.js`,
  journey: `${ROOT}content/journey.js`,
  builder: `${ROOT}scripts/build-projects.mjs`,
};

// ---------- What each field is, where it shows, and a nudge for writing it ----------
// kind: "line" (a few words), "text" (sentences), "list" (one item per line)
const HOME = [
  { group: "Top of the page", fields: [
    ["hero.eyebrow", "line", "The small badge above your name", "Your role and where you are, in a few words."],
    ["hero.switch", "line", "The switch under your name", "The joke label for the switch that swaps Tirenioluwa for Daniel."],
    ["hero.lede", "text", "The paragraph under your name", "Two or three sentences: who you are and what this site is. Say it the way you'd introduce yourself to someone you're happy to meet."],
    ["hero.sticker", "line", "The little sticker on \"Kuti\"", "Your qualification, as short as it gets."],
    ["hero.stickerUnder", "line", "Under the sticker (shown when it's peeled back)", "Where and when you earned it, as short as it gets."],
    ["hero.cta", "line", "The main button", "A few words that send people to your projects."],
    ["hero.notes", "list", "Hidden notes in the banner (seen under the mouse's light)", "Up to 7 short handwritten-style notes, one per line, in order: top middle, upper right, middle, lower right, bottom middle, top left corner, bottom right corner."],
    ["marquee", "list", "The scrolling sage band", "Short phrases, one per line. Slogans, skills, places, things you'd shout about."],
  ]},
  { group: "The foundations", fields: [
    ["foundations.title", "line", "Section heading", "What you call the values section."],
    ["foundations.intro", "text", "Paragraph under the heading", "Introduce your values and your daily questions in your own words."],
    ...[1, 2, 3, 4].flatMap((n) => [
      [`foundations.c${n}.name`, "line", `Tile ${n}: the value`, "The word on the tile."],
      [`foundations.c${n}.question`, "line", `Tile ${n}: the question`, "The question you ask yourself for this value."],
      [`foundations.c${n}.body`, "text", `Tile ${n}: what it means`, "What this value looks like in how you work. A real example beats a general statement."],
    ]),
  ]},
  { group: "Section headings", fields: [
    ["work.title", "line", "Projects heading", "What you call the projects section."],
    ["log.title", "line", "Experience heading", "What you call the experience and education section."],
    ["log.tagline", "line", "Small text beside the experience heading", "A short tag line."],
    ["about.title", "line", "About heading", "What you call the section about you."],
  ]},
  { group: "About you", fields: [
    ["about.lead", "text", "The large opening sentence", "The one thing you most want people to know about you."],
    ["about.story", "text", "The paragraph under it", "Who you are off the clock: teams, interests, what shaped how you build."],
    ["about.now", "line", "Fact: Now", "What you're doing now."],
    ["about.next", "line", "Fact: Next", "Where you're heading."],
    ["about.core", "line", "Fact: Core", "Your core languages or tools."],
    ["about.based", "line", "Fact: Based", "Where you're based."],
  ]},
  { group: "Contact", fields: [
    ["contact.lead", "text", "The line above your email (also on every project page)", "Invite people to get in touch."],
  ]},
  { group: "Search and sharing", fields: [
    ["meta.title", "line", "Browser tab and link previews", "Your name and what you do."],
    ["meta.description", "text", "Google's description of the site", "One or two sentences on who you are, around 150 characters."],
    ["meta.share", "text", "Description when the link is shared (WhatsApp, LinkedIn, X)", "One or two sentences that make someone want to open the link."],
  ]},
];

// ---------- Small helpers ----------
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const encode = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const encodeAttr = (s) => encode(s).replace(/"/g, "&quot;");
// In page text, the name becomes a [data-name] span so the "Pronunciation help" switch can swap it
// to Daniel (writing "Tirenioluwa/Daniel" means the same), and long joined words may wrap after a slash.
// <title> can't hold tags, so it gets the plain words.
const encodeText = (s, tag) => tag === "title" ? encode(s) : encode(s)
  .replace(/\bTirenioluwa(?:\s*\/\s*Daniel)?\b/g, "<span data-name>Tirenioluwa</span>")
  .replace(/\/(?![^<]*>)/g, "/<wbr>");
const tidy = (s) => decode(s.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Every element carrying data-copy="key": the tag, its attributes and its contents
function elements(html, key) {
  const re = new RegExp(`<(\\w+)([^>]*\\sdata-copy="${escRe(key)}"[^>]*)>`, "g");
  const out = [];
  for (let m; (m = re.exec(html)); ) {
    const [open, tag, attrs] = m;
    const start = m.index;
    if (tag === "meta") { out.push({ start, end: start + open.length, tag, attrs, open, inner: null }); continue; }
    const close = html.indexOf(`</${tag}>`, start + open.length);
    out.push({ start, end: close + tag.length + 3, tag, attrs, open, inner: html.slice(start + open.length, close) });
  }
  return out;
}

async function freshImport(path) {
  return import(`${pathToFileURL(path).href}?t=${Date.now()}-${Math.random()}`);
}

// The object literal of one entry in a `[ {...}, {...} ]` export, found by a marker inside it
function entryBounds(src, marker) {
  const at = src.indexOf(marker);
  if (at < 0) return null;
  const start = src.lastIndexOf("\n  {", at);
  const end = src.indexOf("\n  },", at);
  return { start, end };
}
function nthEntryBounds(src, n) {
  let start = -1;
  for (let i = 0; i <= n; i++) { start = src.indexOf("\n  {", start + 1); if (start < 0) return null; }
  return { start, end: src.indexOf("\n  },", start) };
}

// ---------- Read: every field with its current words ----------
export async function readFields() {
  const home = await readFile(FILES.home, "utf8");
  const groups = HOME.map(({ group, fields }) => ({
    group,
    fields: fields.map(([key, kind, where, prompt]) => {
      let current;
      if (kind === "list") {
        const track = home.match(new RegExp(`data-copy-list="${key}"[^>]*>([\\s\\S]*?)</div>`))?.[1] ?? "";
        const items = [...track.matchAll(/<span(?: style="[^"]*")?>([\s\S]*?)<\/span>/g)].map((m) => tidy(m[1]));
        // the marquee band repeats once for a seamless loop
        current = key === "marquee" ? items.slice(0, items.length / 2) : items;
      } else {
        const [el] = elements(home, key);
        if (!el) throw new Error(`index.html has no data-copy="${key}"`);
        current = el.tag === "meta" ? decode(el.attrs.match(/content="([^"]*)"/)[1]) : tidy(el.inner);
      }
      return { key, kind, where, prompt, current };
    }),
  }));

  const { projects } = await freshImport(FILES.projects);
  groups.push({
    group: "Projects",
    fields: projects.flatMap((p) => {
      const id = p.slug ?? "next";
      const name = p.planned ? "The planned block" : p.title;
      const f = [
        { key: `project.${id}.title`, kind: "line", where: `${name}: card and page title`, prompt: "The project's name as you want it shown.", current: p.title },
        { key: `project.${id}.summary`, kind: "text", where: `${name}: card summary and page intro`, prompt: "What it is, why you built it, and what came of it. Numbers and outcomes help.", current: p.summary },
      ];
      if (p.details?.length) f.push({ key: `project.${id}.details`, kind: "list", where: `${name}: bullet points on its page`, prompt: "One point per line: what you built and what it did.", current: p.details });
      return f;
    }),
  });
  const builder = await readFile(FILES.builder, "utf8");
  groups.at(-1).fields.push({
    key: "projectpage.private", kind: "text", where: "Project pages whose code is private", prompt: "A line explaining why there is no code to show.",
    current: builder.match(/const PRIVATE_NOTE = (".*?");/)?.[1] ? JSON.parse(builder.match(/const PRIVATE_NOTE = (".*?");/)[1]) : "",
  });

  const { journey } = await freshImport(FILES.journey);
  groups.push({
    group: "Experience and education",
    fields: journey.flatMap((e, n) => [
      { key: `journey.${n}.title`, kind: "line", where: `${e.when}, ${e.place}: title`, prompt: "Your title in this role or programme.", current: e.title },
      { key: `journey.${n}.note`, kind: "text", where: `${e.when}, ${e.place}: description`, prompt: "What you did there and what you took from it, in a sentence or two.", current: e.note ?? "" },
    ]),
  });
  return groups;
}

// ---------- Write: put new words into the source files ----------
export async function applyFields(values) {
  const changed = [], skipped = [];
  const fields = Object.fromEntries((await readFields()).flatMap((g) => g.fields).map((f) => [f.key, f]));
  let home = await readFile(FILES.home, "utf8");
  let projects = await readFile(FILES.projects, "utf8");
  let journey = await readFile(FILES.journey, "utf8");
  let builder = await readFile(FILES.builder, "utf8");

  for (const [key, raw] of Object.entries(values)) {
    const field = fields[key];
    if (!field) { skipped.push(`${key} (no longer on the site)`); continue; }
    const value = field.kind === "list"
      ? (Array.isArray(raw) ? raw : String(raw).split("\n")).map((s) => s.trim()).filter(Boolean)
      : String(raw).replace(/\s+/g, " ").trim();
    if (!value.length) { skipped.push(`${key} (empty)`); continue; }
    if (JSON.stringify(value) === JSON.stringify(field.current)) continue;

    if (key === "hero.notes") {
      // keep each note's place on the banner; only the words change, and unused places are dropped
      let n = 0;
      home = home.replace(/(data-copy-list="hero\.notes"[^>]*>)([\s\S]*?)(<\/div>)/, (_, open, inner, close) =>
        open + inner.replace(/<span( style="[^"]*")>[\s\S]*?<\/span>/g, (m, style) =>
          n < value.length ? `<span${style}>${encode(value[n++])}</span>` : "") + close);
      if (value.length > n) skipped.push(`hero.notes (only ${n} places, so the last ${value.length - n} were left out)`);
    } else if (key === "marquee") {
      const run = value.map((t) => `<span>${encode(t)}</span><span class="marquee__sep">✦</span>`).join("");
      home = home.replace(/(data-copy-list="marquee"[^>]*>)[\s\S]*?(<\/div>)/, `$1${run}${run}$2`);
    } else if (/^(meta|hero|foundations|work|log|about|contact)\./.test(key)) {
      // last element first, so earlier offsets stay valid
      for (const el of elements(home, key).reverse()) {
        const next = el.tag === "meta"
          ? el.open.replace(/content="[^"]*"/, `content="${encodeAttr(value)}"`)
          : /^\s*\n/.test(el.inner) // the words sit on their own lines: keep that layout
            ? `${el.open}\n${" ".repeat((el.inner.match(/\n( *)\S/)?.[1] ?? "").length)}${encodeText(value, el.tag)}\n${el.inner.match(/\n( *)$/)?.[1] ?? ""}</${el.tag}>`
            : `${el.open}${encodeText(value, el.tag)}</${el.tag}>`;
        home = home.slice(0, el.start) + next + home.slice(el.end);
      }
    } else if (key.startsWith("project.")) {
      const [, id, prop] = key.split(".");
      const b = entryBounds(projects, id === "next" ? "planned: true" : `slug: ${JSON.stringify(id)}`);
      if (!b) { skipped.push(`${key} (project not found)`); continue; }
      let entry = projects.slice(b.start, b.end);
      if (prop === "details") {
        const list = value.map((d) => `      ${JSON.stringify(d)},`).join("\n");
        entry = entry.replace(/details: \[[\s\S]*?\n    \],/, `details: [\n${list}\n    ],`);
      } else {
        entry = entry.replace(JSON.stringify(field.current), JSON.stringify(value));
      }
      projects = projects.slice(0, b.start) + entry + projects.slice(b.end);
    } else if (key.startsWith("journey.")) {
      const [, n, prop] = key.split(".");
      const b = nthEntryBounds(journey, Number(n));
      let entry = journey.slice(b.start, b.end);
      entry = field.current
        ? entry.replace(`${prop}: ${JSON.stringify(field.current)}`, `${prop}: ${JSON.stringify(value)}`)
        : entry.replace(/\n    place: (.*),/, `\n    place: $1,\n    ${prop}: ${JSON.stringify(value)},`);
      journey = journey.slice(0, b.start) + entry + journey.slice(b.end);
    } else if (key === "projectpage.private") {
      builder = builder.replace(/const PRIVATE_NOTE = ".*?";/, `const PRIVATE_NOTE = ${JSON.stringify(value)};`);
    }
    changed.push(key);
  }

  await writeFile(FILES.home, home);
  await writeFile(FILES.projects, projects);
  await writeFile(FILES.journey, journey);
  await writeFile(FILES.builder, builder);
  return { changed, skipped };
}
