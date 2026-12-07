# Colour brief: Daniel Biodun-Kuti portfolio

Use this brief to propose **alternative colour palettes** for a personal portfolio website.
The current palette works but feels flat and predictable. We want options with more character,
while keeping the structure and rules below.

---

## 1. Who and what this is for

- **Owner:** Daniel Biodun-Kuti, a software engineer in Lagos, Nigeria, working towards AI engineering.
- **Big idea:** *"Rome wasn't built in a day."* The portfolio is the **blueprint** of a career being
  built one block at a time. Sections are framed as foundations, blocks laid, a build log and the
  next block. Unbuilt things are shown as dashed outlines.
- **Values (the 4Cs):** Commitment, Competence, Confidence, Consistency. The tone is disciplined,
  confident and warm, not corporate.
- **Personality:** a fan of Manchester City, Borussia Dortmund and the LA Rams; loves cartoons,
  animation and the craft of filmmaking; cares about attention to detail.
- **Audience:** recruiters, hiring managers, collaborators, and clients for AI and software work.

## 2. Visual style (fixed; do not change)

**Neobrutalism:** flat, vivid fills; **3px solid borders**; **hard offset shadows with no blur**
(3px, 6px and 10px offsets); 8px corner radius; heavy type (Inter 900 for headings,
JetBrains Mono for labels). No gradients, glass or soft shadows.

Motion is mechanical. A hovered card **lifts** and turns the highlight colour; a clicked button
**presses flat**.

## 3. Colour roles (what we need a value for)

Please propose a value for **every role, in light and dark mode**.

| Role | Token | Current light | Current dark | Where it shows |
|---|---|---|---|---|
| Page background | `--paper` | `#fbfbf9` | `#12161d` | Page ground, inner chips, the background of planned (dashed) blocks |
| Raised surface | `--card` | `#ffffff` | `#1e2430` | Project cards, foundation blocks, build-log cards, facts table, chips |
| Text | `--ink` | `#1c293c` | `#fbfbf9` | All main text |
| Borders and shadows | `--line` | `#1c293c` | `#fbfbf9` | Every 3px border and every hard shadow (the most-used colour on the page) |
| Secondary text | `--muted` | `#3b4657` | `#c9ced6` | Body paragraphs, project summaries, meta labels |
| **Highlight** | `--primary` | `#fdc800` yellow | same | Hero panel (the largest coloured area), name badge, active nav link, **hovered project card**, highlighter bar under section headings, first foundation letter, contact email text |
| Text on highlight | `--on-primary` | `#1c293c` | same | Everything placed on the highlight |
| **Action / accent** | `--secondary` | `#432dd7` violet | `#5b47e0` | Main buttons, the tilted name sticker, project tags, the whole contact card, second foundation letter, focus ring, small labels, the tint on planned blocks |
| Text on accent | `--on-secondary` | `#ffffff` | same | Button labels, contact card text and signature |
| Status | (fixed) | `#16a34a` green | same | "Available" dot by the clock, fourth foundation letter |

The **four foundation blocks** (Commitment, Competence, Confidence, Consistency) each have a
coloured letter tile: currently highlight, accent, white and green. A palette may give them
**four distinct colours**, but they must still belong together.

## 4. Rules every palette must follow

1. **Two loud colours, not more.** One highlight (large areas, "you are here") and one accent
   (actions, "do this"). Optionally a third colour for the foundation tiles and status. Everything
   else is neutral.
2. **The highlight must work as a big area.** The hero panel fills most of the first screen. A
   black-and-white portrait is blended into it (multiply, about 28% opacity) and faint lines in the
   text colour (16% opacity) run across it. Very dark or very saturated highlights will swallow
   the photo.
3. **Contrast (WCAG):**
   - Body text on `--paper` and `--card`: **7:1 or more** (the current value is 14:1)
   - `--muted` on `--paper`: **7:1 or more**
   - `--on-primary` on `--primary`: **7:1 or more** (the current value is 9.4:1)
   - `--on-secondary` on `--secondary`: **4.5:1 or more** (the current value is 8.1:1)
   - `--primary` used as large text on `--secondary` (the contact email): **3:1 or more**
     (the current value is 5.2:1)
   - The focus ring (`--secondary`) must be visible on `--paper`, `--card` **and** `--primary`.
4. **Borders and shadows are one colour** and must be the darkest (light mode) or lightest
   (dark mode) value on the page. They hold the whole style together.
5. **Text on highlight and accent fills stays the same in both modes.** The highlight and
   accent can shift slightly in dark mode, but the text on them doesn't flip.
6. **Dark mode is a real theme,** not inverted colours. The page and cards go dark, the
   borders go light, and the highlight and accent fills stay recognisable.
7. **Avoid:** gradients, neon on black, low-contrast pastels for text, and more than one shade of
   the same hue fighting for attention.

## 5. Directions worth exploring

These are suggestions, not requirements; surprise us too.

- **Blueprint:** cyanotype blue grounds, white line work and a warm construction-orange
  accent. This fits the "this site is the blueprint" idea.
- **Rome and stone:** terracotta, travertine cream, imperial red or Tyrian purple, with
  bronze or laurel-green status colours.
- **Matchday:** inspired by the three clubs without copying any badge: sky blue (City), black and
  yellow (Dortmund), royal blue and sol gold (Rams).
- **Animation studio:** cel-animation primaries and storyboard paper, like a cartoon title card.
- **Film:** film-stock tones (Kodak gold, slate black, clapperboard white) with a projector-light
  highlight.
- **Lagos:** the warmth of the city: sunset coral, danfo-bus yellow, lagoon teal.

## 6. What to send back

For each palette (3–5 please):

1. A **name** and one line on the idea behind it.
2. A **token table** filled in for light and dark: `--paper`, `--card`, `--ink`, `--line`,
   `--muted`, `--primary`, `--on-primary`, `--secondary`, `--on-secondary`, status, plus the
   four foundation-tile colours.
3. The **contrast ratios** for every pair in rule 3.
4. A **swatch row** or a quick mock of the hero panel and one project card, if you can.
5. Any rule from section 4 the palette bends, and why.

The values go into `styles/tokens.css` as CSS custom properties. (A few fixed values in
`styles/main.css`, such as the dark text on the highlight and the white on buttons, will be
switched over to the new tokens when a palette is chosen.)
