# Portfolio — Design Brief

The brief in one line: **dynamic but not distracting, innovative but not ugly, modern but not formulaic.**
The visual language is **neobrutalism**, from the typeui.sh guide kept in
`.claude/skills/design-system/SKILL.md`, which Claude Code applies to design work here.

## Rules
- **One recipe for anything raised:** 3px border in `--line`, `--radius` corners, a hard offset
  shadow (`--shadow-sm`, `--shadow`, `--shadow-lg`). No blur, no gradients, no glass.
- **Flat, vivid fills used with intent:** yellow marks "you are here / act here" (hero panel, nav
  current, hovered card); violet marks the main action and the contact card. Everything else
  is paper and card white.
- **Motion answers the visitor, mechanically:** hover lifts (translate −2/−3px, bigger shadow),
  click presses flat (translate +3/+4px, no shadow). The hero enters once on load; the line
  lens reacts to the pointer; the signature draws once. No scroll fade-ins, no ambient loops.
- **Reduced motion and no-JS show the finished page.** Hidden states live only under `.js`.
- **Text on yellow and on white chips stays dark** (`#1c293c`) in both colour schemes;
  components on fixed fills pin `--line` to dark.

## System
| Token | Light | Dark |
|---|---|---|
| Paper `--paper` | `#fbfbf9` | `#12161d` |
| Card `--card` | `#ffffff` | `#1e2430` |
| Ink / line | `#1c293c` | `#fbfbf9` |
| Muted | `#3b4657` (9:1) | `#c9ced6` |
| Primary (yellow) | `#fdc800` | `#fdc800` |
| Secondary (violet) | `#432dd7` | `#5b47e0` |

- Type: **Inter** 400–900 (headings 900, tight tracking); **JetBrains Mono** for labels and meta.
- Spacing on a 4px base (4/8/12/16/24/32 and up); fluid type scale via `clamp`.
- Desktop margins 64–80px; phones 20px. Tap targets 44px+ on phones.
- Shared components: `.btn` (+ `.btn--primary`), `.chip`, project cards (`.index__link`).

## Open items
- OJ Shortlets has no link (private repo); add the live site URL to `content/projects.js`.
- Project summaries could say what changed because of each project.
