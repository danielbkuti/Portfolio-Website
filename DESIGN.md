# Portfolio — Design Brief

The brief in one line: **dynamic but not distracting, innovative but not ugly, modern but not formulaic.**
The visual language is **neobrutalism**, from the typeui.sh guide kept in
`.claude/skills/design-system/SKILL.md`, which Claude Code applies to design work here.

## Rules
- **One recipe for anything raised:** 3px border in `--line`, `--radius` corners, a hard offset
  shadow (`--shadow-sm`, `--shadow`, `--shadow-lg`). No blur, no gradients, no glass.
- **Flat fills used with intent:** the pale-blue highlight marks "you are here" (hero panel, nav
  current, hovered card); yellow marks the main action and the contact card. Everything else
  is paper and card white.
- **Motion answers the visitor, mechanically:** hover lifts (translate −2/−3px, bigger shadow),
  click presses flat (translate +3/+4px, no shadow). The hero enters once on load; the line
  lens reacts to the pointer; the signature draws once. No scroll fade-ins, no ambient loops.
- **Reduced motion and no-JS show the finished page.** Hidden states live only under `.js`.
- **Text on the highlight and on white chips stays dark** (`--on-primary`) in both colour schemes;
  components on fixed fills pin `--line` to dark.

## System
Palette: **Blueprint × Sage** (cyanotype blues, sage action colour, violet used once on the hero
badge and the third foundation tile). Brief for new palettes: `docs/colour-brief.md`. All values
live in `styles/tokens.css`.

| Token | Light | Dark |
|---|---|---|
| Paper `--paper` | `#d8eaf6` | `#0b1b2e` |
| Card `--card` | `#e8f4fc` | `#15345a` |
| Ink `--ink` | `#13294a` | `#e2f4fd` |
| Line `--line` | `#13294a` | `#9fd0ee` |
| Muted | `#2c4a68` | `#b5cfe2` |
| Highlight `--primary` | `#d0eefa` (text `#0a1f3a`) | `#d4f1ff` |
| Action `--secondary` (sage) | `#6b8760` (text `#050d1a`) | `#739068` |
| Violet (once) | `#7d3a9a` (text `#fbe6ef`) | same |
| Status | `#2f5fd0` | `#8fd3a0` |
| Highlighter bar | `#b6cdab` | `#24507f` |
| Focus ring | sage | sage |

- Type: **Inter** 400–900 (headings 900, tight tracking); **JetBrains Mono** for labels and meta.
- Spacing on a 4px base (4/8/12/16/24/32 and up); fluid type scale via `clamp`.
- Desktop margins 64–80px; phones 20px. Tap targets 44px+ on phones.
- Shared components: `.btn` (+ `.btn--primary`), `.chip`, project cards (`.index__link`).

## Open items
- OJ Shortlets has no link (private repo); add the live site URL to `content/projects.js`.
- Project summaries could say what changed because of each project.
