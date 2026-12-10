// The opening banner's moves:
//  1. Bricks: the first name is laid letter by letter, each letter a brick that
//     drops in and lands. "Pronunciation help" flips the bricks over to the other name.
//  2. Hand-off: as you scroll, the big name reaches the top bar, shrinks toward the
//     bar's name chip and tucks under the bar, and the chip pops in to take over.
//  3. Depth: a pointer light shows hidden blueprint notes while the layers drift (initDepth).
// Both only move when html.motion is set (motion.js leaves it off for visitors who
// prefer reduced motion); otherwise the name simply changes and the bar stays put.

const moving = () => document.documentElement.classList.contains("motion");
const TILT = [-5, 3, -2, 6, -4, 2, -6, 4, -3, 5, -1, 3]; // a hand-laid look, the same every visit

function bricksHTML(name, kind) {
  const letters = [...name].map((ch, i) =>
    `<span class="brick" style="--i:${i};--r:${TILT[i % TILT.length]}deg">${ch}</span>`).join("");
  return `<span class="visually-hidden">${name}</span><span class="bricks bricks--${kind}" aria-hidden="true">${letters}</span>`;
}

let token = 0;
/** Writes the name as bricks. kind: "drop" on first load, "flip" when the switch is used. */
export function layBricks(el, name, kind) {
  const run = ++token;
  const old = el.querySelectorAll(".bricks .brick");
  if (kind !== "flip" || !old.length || !moving()) {
    el.innerHTML = bricksHTML(name, moving() ? kind : "still");
    return;
  }
  // flip the old bricks away one by one, then flip the new ones in
  el.querySelector(".bricks").classList.add("bricks--out");
  const wait = (old.length - 1) * 28 + 200;
  setTimeout(() => { if (run === token) el.innerHTML = bricksHTML(name, "flip"); }, wait);
}

/** Scroll hand-off from the banner's name to the bar's name chip. */
export function initHandoff() {
  const title = document.querySelector(".hero__title");
  const bar = document.querySelector(".bar");
  const chip = document.querySelector(".bar__name");
  if (!title || !bar || !chip || !moving()) return;
  const root = document.documentElement;
  root.classList.add("handoff");

  let y0, range, dyEnd, dxEnd, sEnd;
  const docTop = (el) => { let y = 0; for (; el; el = el.offsetParent) y += el.offsetTop; return y; };
  const docLeft = (el) => { let x = 0; for (; el; el = el.offsetParent) x += el.offsetLeft; return x; };

  // The name scrolls with the page until it meets the bar; over the last stretch
  // (about its own height) it shrinks toward the chip and tucks under the bar's edge.
  function measure() {
    const barH = bar.offsetHeight;
    const chipR = chip.getBoundingClientRect();
    const top = docTop(title), left = docLeft(title), h = title.offsetHeight;
    sEnd = Math.min(1, (chipR.height * 1.1) / h);
    range = Math.max(80, Math.min(h, top - barH));
    y0 = Math.max(0, top - barH - range);
    dyEnd = -(h * sEnd) / 2;           // half tucked under the bar's lower edge
    dxEnd = chipR.left - left;
    draw();
  }

  const ease = (t) => t * t * (3 - 2 * t);
  const clamp = (t) => Math.min(1, Math.max(0, t));
  let queued = false;
  function draw() {
    queued = false;
    const p = clamp((scrollY - y0) / range);
    const e = ease(p);
    title.style.translate = p ? `${(dxEnd * e).toFixed(1)}px ${(dyEnd * e).toFixed(1)}px` : "";
    title.style.scale = p ? (1 - (1 - sEnd) * e).toFixed(4) : "";
    const chipIn = ease(clamp((p - 0.7) / 0.3));
    title.style.opacity = p ? (1 - chipIn).toFixed(3) : "";  // the two names cross-fade as they meet
    root.style.setProperty("--chip-in", chipIn.toFixed(3));
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };

  measure();
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", measure);
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(title);
  document.fonts?.ready.then(measure);
}

/**
 * Spotlight and layers, on one pointer:
 *  - a soft light follows the pointer and shows the hidden blueprint notes (.hero__notes);
 *  - the photo, the line field, the notes, the text and the "Kuti" tile drift by
 *    different amounts, so the banner has depth; scrolling makes the photo lag behind.
 * Mouse and pen only. With reduced motion the light still shows the notes, without easing,
 * and nothing drifts.
 */
export function initDepth(panel) {
  const notes = panel.querySelector(".hero__notes");
  const still = !moving();
  const root = document.documentElement;
  if (!still) root.classList.add("depth");

  // light: position in px and strength 0–1; tilt: pointer position from -1 to 1
  const now = { x: 0, y: 0, a: 0, px: 0, py: 0 };
  const goal = { ...now };
  let raf = 0;

  function tick() {
    const k = still ? 1 : 0.16, kt = still ? 1 : 0.08, ka = still ? 1 : 0.12;
    now.x += (goal.x - now.x) * k; now.y += (goal.y - now.y) * k;
    now.a += (goal.a - now.a) * ka;
    now.px += (goal.px - now.px) * kt; now.py += (goal.py - now.py) * kt;
    if (notes) {
      notes.style.setProperty("--mx", `${now.x.toFixed(1)}px`);
      notes.style.setProperty("--my", `${now.y.toFixed(1)}px`);
      notes.style.setProperty("--ma", now.a.toFixed(3));
    }
    if (!still) {
      panel.style.setProperty("--px", now.px.toFixed(4));
      panel.style.setProperty("--py", now.py.toFixed(4));
    }
    const close = { x: 0.4, y: 0.4, a: 0.005, px: 0.001, py: 0.001 };
    const done = Object.keys(close).every((p) => Math.abs(goal[p] - now[p]) < close[p]);
    raf = done ? 0 : requestAnimationFrame(tick);
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

  panel.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const r = panel.getBoundingClientRect();
    goal.x = e.clientX - r.left; goal.y = e.clientY - r.top; goal.a = 1;
    // notes sit in the layer that drifts, so aim the light at where they are now
    goal.x -= now.px * 12; goal.y -= now.py * 9;
    if (now.a < 0.02) { now.x = goal.x; now.y = goal.y; } // the light appears where the pointer enters
    goal.px = ((e.clientX - r.left) / r.width) * 2 - 1;
    goal.py = ((e.clientY - r.top) / r.height) * 2 - 1;
    wake();
  });
  panel.addEventListener("pointerleave", () => { goal.a = 0; goal.px = 0; goal.py = 0; wake(); });

  if (!still) {
    const scroll = () => panel.style.setProperty("--sy", Math.min(scrollY, innerHeight).toFixed(0));
    addEventListener("scroll", scroll, { passive: true });
    scroll();
  }
}

// ---------- The degree sticker: click to peel it back from its corner and show the school; click again or scroll away to stick it down ----------
export function initSticker() {
  const sticker = document.querySelector("[data-sticker]");
  if (!sticker) return;
  // the fold rests just past the bottom-right corner, so the sticker starts whole and the peel starts straight away
  const face = sticker.querySelector(".sticker__face");
  const rest = () => sticker.style.setProperty("--c-rest", `${face.offsetWidth + face.offsetHeight + 6}px`);
  rest();
  new ResizeObserver(rest).observe(face);
  let peeledAt = 0;
  const peel = (on) => {
    sticker.classList.toggle("is-peeled", on);
    if (on) peeledAt = window.scrollY;
  };
  sticker.addEventListener("click", () => peel(!sticker.classList.contains("is-peeled")));
  window.addEventListener("scroll", () => {
    if (sticker.classList.contains("is-peeled") && Math.abs(window.scrollY - peeledAt) > 80) peel(false);
  }, { passive: true });
}
