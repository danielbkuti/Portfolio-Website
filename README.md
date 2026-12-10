# Portfolio

A zero-dependency static site: plain HTML, CSS and ES modules. No build step yet — it can move
to Astro or similar later without rewriting the design system.

## Run locally
```bash
node serve.mjs
```
Then open http://localhost:4321.

## Structure
```
portfolio/
├── index.html            # homepage
├── DESIGN.md             # design brief and rules — read before changing visuals
├── styles/
│   ├── tokens.css        # colors, type scale, spacing, motion (single source of truth)
│   ├── base.css          # reset + element defaults
│   └── main.css          # layout and components
├── scripts/
│   ├── main.js           # entry: wires up modules
│   ├── field.js          # hero line field (pointer-reactive canvas)
│   ├── clock.js          # live local time
│   ├── motion.js         # scroll motion: heading wipe, blocks dropping, build log line
│   ├── build-projects.mjs # makes work/<slug>/ pages from projects.js + GitHub READMEs
│   ├── copy-workbook.mjs # makes tools/copy-workbook.html from the site's current words
│   ├── apply-copy.mjs    # writes the workbook's words back into the site
│   └── copy-lib.mjs      # shared by the two above: where each message lives
├── content/
│   ├── projects.js       # project data (edit this, not the HTML); planned: true = dashed
│   └── journey.js        # build log: experience & education
├── work/                 # one page per project (generated: do not edit by hand)
├── tools/                # copy workbook (generated, not deployed: see .vercelignore)
└── assets/               # profile photo, icon, share image; signature is inlined in index.html
```

## Project pages
Each built project in `content/projects.js` has a `slug`, a `repo` and `links`. Its page at
`/work/<slug>/` shows the summary, the links and the repository's README. After changing a
project or one of its READMEs on GitHub, rebuild the pages and commit `work/`:
```bash
node scripts/build-projects.mjs
```

## Writing the site's words
Every message on the site (homepage text marked `data-copy`, project and build log text in
`content/`) can be rewritten in one place: the copy workbook.
```bash
node scripts/copy-workbook.mjs      # refresh tools/copy-workbook.html, then open it in a browser
```
Write in the boxes (they save in the browser as you type), press **Download my words**, then:
```bash
node scripts/apply-copy.mjs ~/Downloads/portfolio-copy.json
```
Empty boxes keep the current words. The script rebuilds the project pages afterwards.
