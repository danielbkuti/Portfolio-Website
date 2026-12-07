// Hero line field: fine horizontal lines that part around the pointer like a lens.
// It only animates while the pointer is moving or settling, then the loop stops.

const GAP = 14;        // px between lines
const STEP = 8;        // px between samples along a line
const RADIUS = 160;    // lens radius
const STRENGTH = 0.55; // how far lines spread near the pointer

export function initField(canvas) {
  const ctx = canvas.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const scheme = matchMedia("(prefers-color-scheme: dark)");

  let w = 0, h = 0, dpr = 1;
  let stroke = "#d9d6ce";
  let raf = 0;

  const target = { x: -9999, y: -9999, a: 0 };
  const lens = { x: -9999, y: -9999, a: 0 };

  function readColors() {
    stroke = getComputedStyle(document.documentElement).getPropertyValue("--rule").trim();
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    const r2 = RADIUS * RADIUS;

    ctx.beginPath();
    for (let y = GAP / 2; y < h; y += GAP) {
      for (let x = 0; x <= w + STEP; x += STEP) {
        let yy = y;
        if (lens.a > 0.001) {
          const dx = x - lens.x, dy = y - lens.y;
          const fall = Math.exp(-(dx * dx + dy * dy) / r2);
          yy += dy * STRENGTH * fall * lens.a;
        }
        x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy);
      }
    }
    ctx.stroke();
  }

  function tick() {
    lens.x += (target.x - lens.x) * 0.12;
    lens.y += (target.y - lens.y) * 0.12;
    lens.a += (target.a - lens.a) * 0.08;
    draw();

    const settled =
      Math.abs(target.x - lens.x) < 0.3 &&
      Math.abs(target.y - lens.y) < 0.3 &&
      Math.abs(target.a - lens.a) < 0.002;
    raf = settled ? 0 : requestAnimationFrame(tick);
  }

  function wake() { if (!raf && !reduced.matches) raf = requestAnimationFrame(tick); }

  const host = canvas.parentElement;
  host.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const r = canvas.getBoundingClientRect();
    target.x = e.clientX - r.left;
    target.y = e.clientY - r.top;
    if (lens.a < 0.01) { lens.x = target.x; lens.y = target.y; } // appear where the pointer enters
    target.a = 1;
    wake();
  });
  host.addEventListener("pointerleave", () => { target.a = 0; wake(); });

  scheme.addEventListener("change", () => { readColors(); draw(); });
  reduced.addEventListener("change", () => { target.a = lens.a = 0; draw(); });
  new ResizeObserver(resize).observe(canvas);

  readColors();
  resize();
}
