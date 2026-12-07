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
│   └── clock.js          # live local time
├── content/
│   ├── projects.js       # project data (edit this, not the HTML); planned: true = dashed
│   └── journey.js        # build log: experience & education
└── assets/               # profile photo, icon, share image; signature is inlined in index.html
```
