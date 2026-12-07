# Portfolio — Design Brief

> **Branch `neobrutalism`:** a variant restyled from the typeui.sh neobrutalism guide
> (`.claude/skills/design-system/SKILL.md`): yellow `#FDC800` / violet `#432DD7`, Inter + JetBrains Mono,
> 3px borders, hard offset shadows, cards that lift on hover and press on click. Tokens live in
> `styles/tokens.css`. The System table below describes the `main` branch.

The brief in one line: **dynamic but not distracting, innovative but not ugly, modern but not formulaic.**
Each of those tensions becomes a rule we can check work against.

## 1. Dynamic, not distracting
- **Motion answers the visitor; it never performs on its own.** No autoplay loops, no ambient
  blobs, no scroll-jacking. Things move because you pointed, scrolled, or hovered.
- **One expressive moment per screen.** The hero field is the signature; everything else is
  quiet (fades, small offsets, ≤ 400 ms).
- **`prefers-reduced-motion` is a first-class mode**, not an afterthought: the site must look
  finished with every animation off.

## 2. Innovative, not ugly
- Innovation lives in **interaction and structure**, not decoration: a project index you read
  like a table of contents, a hero that reacts like a material, details that reward attention
  (live local time, current status).
- Any experiment must survive the "screenshot test": a still frame of it should still look
  composed.

## 3. Modern, not formulaic
- Avoid the template tells: gradient-mesh hero, bento grid, glassmorphism cards, "Hi, I'm X 👋",
  three-column skill icons, giant rounded buttons.
- Lean on **typography and editorial layout**: a strong grotesque with a variable width axis,
  a monospace for metadata, generous whitespace, a visible grid.
- One accent color, used sparingly, as a signal — not as fill.

## System
| Token | Light | Dark |
|---|---|---|
| Paper | `#f3f1ec` | `#111110` |
| Ink | `#151513` | `#ecebe6` |
| Muted | `#6d6b64` | `#8f8d85` |
| Rule | `#d9d6ce` | `#2a2927` |
| Signal | `#e5482f` | `#ff6a4d` |

- Display / body: **Bricolage Grotesque** (variable: weight, width, optical size).
- Metadata: system monospace.
- Spacing on a 4 px base; layout on a 12-column grid with a fluid gutter.
- Type scale is fluid (`clamp`) so it never needs breakpoint-by-breakpoint tuning.

## Open decisions (need input)
- Name, discipline, and the one-line positioning statement.
- Which 4–6 projects, and whether each gets a full case-study page.
- Imagery: screenshots, photography, or type-only?
- Hosting/domain (static output works on Netlify, Vercel, GitHub Pages, Cloudflare Pages).
