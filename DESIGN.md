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
Palette: **Blueprint** (cyanotype blues, yellow `#ffd23f` accent). Brief for new palettes:
`docs/colour-brief.md`. All values live in `styles/tokens.css`.

| Token | Light | Dark |
|---|---|---|
| Paper `--paper` | `#f4f8fb` | `#0b1d33` |
| Card `--card` | `#ffffff` | `#132b47` |
| Ink / line | `#0e2a47` | `#f4f8fb` |
| Muted | `#2e4a66` | `#c3d4e6` |
| Highlight `--primary` | `#cdeeff` | same |
| Accent `--secondary` | `#ffd23f` (navy text on it) | same |
| Status | `#2f9e6a` | `#5cc596` |
| Highlighter bar | `#a8dcf7` | `#1f4a73` |
| Focus ring | `#0e2a47` | `#ffd23f` |

- Type: **Inter** 400–900 (headings 900, tight tracking); **JetBrains Mono** for labels and meta.
- Spacing on a 4px base (4/8/12/16/24/32 and up); fluid type scale via `clamp`.
- Desktop margins 64–80px; phones 20px. Tap targets 44px+ on phones.
- Shared components: `.btn` (+ `.btn--primary`), `.chip`, project cards (`.index__link`).

## Open items
- OJ Shortlets has no link (private repo); add the live site URL to `content/projects.js`.
- Project summaries could say what changed because of each project.
