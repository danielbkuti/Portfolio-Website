// Writes tools/copy-workbook.html: every message on the site, each with a box for
// your own words. Open it in a browser, write, press "Download my words", then:
//
//   node scripts/apply-copy.mjs ~/Downloads/portfolio-copy.json
//
// Re-run this script after the site's words change, so the workbook shows them.
// What you typed in the workbook is kept in the browser and survives a rebuild.
// Answers saved in tools/portfolio-copy.json are built into the page, so it opens with them filled in.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { readFields, ROOT } from "./copy-lib.mjs";

const groups = await readFields();
const data = JSON.stringify(groups).replace(/</g, "\\u003c");
let answers = {};
try {
  const { fields } = JSON.parse(await readFile(`${ROOT}tools/portfolio-copy.json`, "utf8"));
  for (const [k, v] of Object.entries(fields)) answers[k] = Array.isArray(v) ? v.join("\n") : String(v);
} catch {}
const answersData = JSON.stringify(answers).replace(/</g, "\\u003c");
const total = groups.reduce((n, g) => n + g.fields.length, 0);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Copy workbook — portfolio</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..900&family=JetBrains+Mono:wght@400..700&display=swap">
<style>
  :root {
    --paper: #d8eaf6; --card: #ffffff; --ink: #0a1f3a; --muted: #4a5d75; --line: #13294a;
    --sage: #6b8760; --sage-tint: #b6cdab; --sky: #d0eefa; --todo: #fff4c2;
    --mono: "JetBrains Mono", ui-monospace, monospace;
    --sans: "Inter", system-ui, sans-serif;
  }
  @media (prefers-color-scheme: dark) {
    :root { --paper: #0b1b2e; --card: #12263f; --ink: #e8f1fb; --muted: #a3b6cc; --line: #000814;
            --sky: #1a3554; --sage-tint: #3c5235; --todo: #4a4220; }
  }
  * { box-sizing: border-box; margin: 0; }
  body { background: var(--paper); color: var(--ink); font: 500 16px/1.55 var(--sans); }
  button, textarea, input { font: inherit; color: inherit; }

  .top { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; gap: 12px 20px;
         align-items: center; padding: 14px 24px; background: var(--paper); border-bottom: 3px solid var(--line); }
  .top h1 { font-size: 20px; font-weight: 900; letter-spacing: -0.02em; margin-right: auto; }
  .progress { display: flex; align-items: center; gap: 10px; font: 700 13px var(--mono); text-transform: uppercase; }
  .meter { width: 160px; height: 14px; border: 2px solid var(--line); border-radius: 999px; background: var(--card); overflow: hidden; }
  .meter span { display: block; height: 100%; width: 0; background: var(--sage); transition: width .3s; }
  .actions { display: flex; flex-wrap: wrap; gap: 10px; }

  .btn { display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; cursor: pointer;
         background: var(--card); border: 3px solid var(--line); border-radius: 10px; box-shadow: 4px 4px 0 var(--line);
         font-weight: 800; font-size: 14px; transition: transform .12s, box-shadow .12s; }
  .btn:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--line); }
  .btn:active { transform: translate(3px, 3px); box-shadow: 0 0 0 var(--line); }
  .btn--primary { background: var(--sage); color: #050d1a; }
  .btn--small { padding: 4px 10px; font-size: 13px; box-shadow: 3px 3px 0 var(--line); border-width: 2px; }
  .btn:focus-visible, textarea:focus-visible { outline: 3px solid var(--sage); outline-offset: 3px; }

  .layout { display: grid; grid-template-columns: 240px minmax(0, 1fr); gap: 40px; max-width: 1180px; margin: 0 auto; padding: 32px 24px 96px; }
  nav { position: sticky; top: 96px; align-self: start; display: grid; gap: 6px; }
  nav a { display: flex; justify-content: space-between; gap: 8px; padding: 6px 10px; border-radius: 8px;
          color: inherit; text-decoration: none; font-weight: 700; font-size: 14px; border: 2px solid transparent; }
  nav a:hover { border-color: var(--line); background: var(--card); }
  nav a small { font: 700 12px var(--mono); color: var(--muted); }
  nav a.done small { color: var(--sage); }

  .intro { padding: 24px; background: var(--sky); border: 3px solid var(--line); border-radius: 14px; box-shadow: 6px 6px 0 var(--line); margin-bottom: 40px; }
  .intro h2 { font-size: 28px; font-weight: 900; letter-spacing: -0.03em; line-height: 1.1; margin-bottom: 10px; }
  .intro ol { padding-left: 1.3em; display: grid; gap: 4px; margin-top: 10px; }
  .intro code { font: 600 13px var(--mono); background: var(--card); padding: 2px 6px; border-radius: 6px; border: 1px solid var(--line); }

  section { margin-bottom: 56px; scroll-margin-top: 90px; }
  section > h2 { font-size: 32px; font-weight: 900; letter-spacing: -0.04em; margin-bottom: 20px; display: inline-block;
                 background: linear-gradient(transparent 58%, var(--sage-tint) 58%, var(--sage-tint) 92%, transparent 92%); }
  .field { display: grid; gap: 12px; padding: 20px; margin-bottom: 20px; background: var(--card);
           border: 3px solid var(--line); border-radius: 14px; box-shadow: 6px 6px 0 var(--line); }
  .field__head { display: flex; justify-content: space-between; gap: 12px; align-items: start; }
  .field__where { font-size: 18px; font-weight: 900; letter-spacing: -0.01em; line-height: 1.25; }
  .field__prompt { color: var(--muted); }
  .chip { flex: none; padding: 2px 10px; border: 2px solid var(--line); border-radius: 999px; font: 700 11px var(--mono); text-transform: uppercase; background: var(--todo); }
  .chip[data-state="yours"] { background: var(--sage); color: #050d1a; }
  .chip[data-state="kept"] { background: var(--sky); }
  .draft { padding: 12px 14px; border: 2px dashed var(--line); border-radius: 10px; color: var(--muted); font-size: 15px; }
  .draft b { display: block; font: 700 11px var(--mono); text-transform: uppercase; color: var(--ink); margin-bottom: 4px; }
  .draft ul { padding-left: 1.2em; }
  label.mine { font: 700 11px var(--mono); text-transform: uppercase; }
  textarea { width: 100%; min-height: 3.2em; resize: vertical; padding: 12px 14px; background: var(--paper);
             border: 3px solid var(--line); border-radius: 10px; line-height: 1.5; field-sizing: content; }
  .field[data-kind="line"] textarea { min-height: 2.8em; }
  .field__foot { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
  .count { margin-right: auto; font: 600 12px var(--mono); color: var(--muted); }
  .toast { position: fixed; bottom: 24px; left: 50%; translate: -50% 0; padding: 10px 18px; background: var(--ink); color: var(--paper);
           border-radius: 10px; font-weight: 700; opacity: 0; transition: opacity .2s; pointer-events: none; }
  .toast.on { opacity: 1; }
  @media (max-width: 860px) { .layout { grid-template-columns: 1fr; } nav { display: none; } .meter { width: 100px; } }
  @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
</style>
</head>
<body>
<header class="top">
  <h1>Copy workbook</h1>
  <div class="progress"><span class="meter"><span data-meter></span></span><span data-progress>0 / ${total} done</span></div>
  <div class="actions">
    <button class="btn btn--primary" type="button" data-download>Download my words ↓</button>
    <button class="btn" type="button" data-copy-all>Copy for Claude</button>
    <button class="btn" type="button" data-load>Load a file</button>
    <input type="file" accept="application/json,.json" hidden data-file>
  </div>
</header>

<div class="layout">
  <nav aria-label="Sections" data-nav></nav>
  <main>
    <div class="intro">
      <h2>Every message on your site, in your words.</h2>
      <p>Each box below is one piece of text on the site. The dashed box shows the words there now, which Claude drafted. Write your own underneath.</p>
      <ol>
        <li>Write as much or as little as you like. A box you leave empty keeps the current words.</li>
        <li>Happy with a draft as it is? Press <b>Keep this</b> so you know you've read it.</li>
        <li>Your writing saves in this browser as you type, so you can close the page and come back.</li>
        <li>When you're done, press <b>Download my words</b> and run <code>node scripts/apply-copy.mjs ~/Downloads/portfolio-copy.json</code>, or press <b>Copy for Claude</b> and paste it into the chat.</li>
      </ol>
    </div>
    <div data-groups></div>
  </main>
</div>
<p class="toast" role="status" data-toast></p>

<script type="application/json" id="fields">${data}</script>
<script type="application/json" id="answers">${answersData}</script>
<script>
  const STORE = "portfolio-copy-workbook";
  const groups = JSON.parse(document.getElementById("fields").textContent);
  const all = groups.flatMap((g) => g.fields);
  // answers saved to tools/portfolio-copy.json first, then anything newer typed in this browser
  let saved = JSON.parse(document.getElementById("answers").textContent);
  try { saved = { ...saved, ...JSON.parse(localStorage.getItem(STORE) || "{}") }; } catch {}

  const asText = (f, v) => Array.isArray(v) ? v.join("\\n") : (v ?? "");
  const draftText = (f) => asText(f, f.current);
  const words = (s) => (s.trim().match(/\\S+/g) || []).length;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  // Build the page
  document.querySelector("[data-groups]").innerHTML = groups.map((g) => \`
    <section id="\${slug(g.group)}" aria-labelledby="h-\${slug(g.group)}">
      <h2 id="h-\${slug(g.group)}">\${esc(g.group)}</h2>
      \${g.fields.map((f) => \`
      <div class="field" data-key="\${f.key}" data-kind="\${f.kind}">
        <div class="field__head">
          <div>
            <p class="field__where">\${esc(f.where)}</p>
            <p class="field__prompt">\${esc(f.prompt)}</p>
          </div>
          <span class="chip" data-chip>To do</span>
        </div>
        <div class="draft"><b>On the site now</b>\${Array.isArray(f.current)
          ? \`<ul>\${f.current.map((c) => \`<li>\${esc(c)}</li>\`).join("")}</ul>\`
          : esc(f.current || "(empty)")}</div>
        <label class="mine" for="t-\${f.key}">Your words\${f.kind === "list" ? " (one per line)" : ""}</label>
        <textarea id="t-\${f.key}" rows="\${f.kind === "line" ? 1 : f.kind === "list" ? 5 : 3}" spellcheck="true"></textarea>
        <div class="field__foot">
          <span class="count" data-count></span>
          <button class="btn btn--small" type="button" data-keep>Keep this</button>
          <button class="btn btn--small" type="button" data-start>Edit the draft</button>
          <button class="btn btn--small" type="button" data-clear>Clear</button>
        </div>
      </div>\`).join("")}
    </section>\`).join("");

  const nav = document.querySelector("[data-nav]");
  function refresh() {
    let done = 0;
    for (const f of all) {
      const el = document.querySelector(\`[data-key="\${CSS.escape(f.key)}"]\`);
      const v = el.querySelector("textarea").value;
      const state = !v.trim() ? "todo" : v.trim() === draftText(f).trim() ? "kept" : "yours";
      if (state !== "todo") done++;
      const chip = el.querySelector("[data-chip]");
      chip.dataset.state = state;
      chip.textContent = { todo: "To do", kept: "Kept", yours: "Your words" }[state];
      el.querySelector("[data-count]").textContent = v.trim()
        ? \`\${words(v)} words · \${v.trim().length} characters · now on the site: \${words(draftText(f))} words\`
        : \`Now on the site: \${words(draftText(f))} words\`;
    }
    document.querySelector("[data-progress]").textContent = \`\${done} / \${all.length} done\`;
    document.querySelector("[data-meter]").style.width = \`\${(done / all.length) * 100}%\`;
    nav.innerHTML = groups.map((g) => {
      const n = g.fields.filter((f) => saved[f.key]?.trim()).length;
      return \`<a href="#\${slug(g.group)}" class="\${n === g.fields.length ? "done" : ""}">\${esc(g.group)} <small>\${n}/\${g.fields.length}</small></a>\`;
    }).join("");
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch {}
    refresh();
  }
  function setField(key, value) {
    const box = document.getElementById(\`t-\${key}\`);
    box.value = value;
    if (value.trim()) saved[key] = value; else delete saved[key];
  }

  for (const f of all) {
    const el = document.querySelector(\`[data-key="\${CSS.escape(f.key)}"]\`);
    const box = el.querySelector("textarea");
    box.value = saved[f.key] ?? "";
    box.addEventListener("input", () => { if (box.value.trim()) saved[f.key] = box.value; else delete saved[f.key]; save(); });
    el.querySelector("[data-keep]").addEventListener("click", () => { setField(f.key, draftText(f)); save(); });
    el.querySelector("[data-start]").addEventListener("click", () => {
      if (!box.value.trim()) setField(f.key, draftText(f));
      save(); box.focus(); box.setSelectionRange(box.value.length, box.value.length);
    });
    el.querySelector("[data-clear]").addEventListener("click", () => { setField(f.key, ""); save(); box.focus(); });
  }

  // Export: only the fields that have words, lists as arrays
  function exportData() {
    const fields = {};
    for (const f of all) {
      const v = (saved[f.key] || "").trim();
      if (!v) continue;
      fields[f.key] = f.kind === "list" ? v.split("\\n").map((s) => s.trim()).filter(Boolean) : v;
    }
    return { version: 1, exported: new Date().toISOString(), fields };
  }
  const toast = (msg) => {
    const t = document.querySelector("[data-toast]");
    t.textContent = msg; t.classList.add("on");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2200);
  };
  document.querySelector("[data-download]").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(exportData(), null, 2)], { type: "application/json" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "portfolio-copy.json" });
    a.click(); URL.revokeObjectURL(a.href);
    toast("Saved portfolio-copy.json to your downloads");
  });
  document.querySelector("[data-copy-all]").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(JSON.stringify(exportData(), null, 2)); toast("Copied. Paste it into the chat with Claude"); }
    catch { toast("Couldn't copy here. Use Download instead"); }
  });
  const file = document.querySelector("[data-file]");
  document.querySelector("[data-load]").addEventListener("click", () => file.click());
  file.addEventListener("change", async () => {
    try {
      const data = JSON.parse(await file.files[0].text());
      const fields = data.fields ?? data;
      let n = 0;
      for (const f of all) if (fields[f.key] != null) { setField(f.key, asText(f, fields[f.key])); n++; }
      save(); toast(\`Loaded \${n} field\${n === 1 ? "" : "s"}\`);
    } catch { toast("That file isn't a workbook export"); }
    file.value = "";
  });
  refresh();
</script>
</body>
</html>
`;

await mkdir(`${ROOT}tools`, { recursive: true });
await writeFile(`${ROOT}tools/copy-workbook.html`, html);
console.log(`✓ tools/copy-workbook.html (${total} fields)`);
