// Scroll motion: section headings wipe in, blocks drop into place, the build log
// draws its spine as you scroll. Nothing runs when the visitor prefers reduced
// motion; the page is then fully visible from the start.

// The build log's spine stops at the last entry's dot. Measured in JS (with or
// without motion) because CSS can't see where the last dot sits.
function fitSpine(log) {
  const dots = log.querySelectorAll(".log__entry");
  const last = dots[dots.length - 1];
  if (!last) return 0;
  const logTop = log.getBoundingClientRect().top;
  const dotTop = last.getBoundingClientRect().top;
  const dotCentre = parseFloat(getComputedStyle(last, "::before").top) + 9; // dot is 18px tall
  const end = dotTop - logTop + dotCentre;
  log.style.setProperty("--spine-end", `${Math.max(0, log.offsetHeight - end)}px`);
  return end;
}

export function initMotion() {
  const root = document.documentElement;
  const log = document.querySelector(".log");
  if (log) {
    fitSpine(log);
    // re-measure when the log changes size (resize, fonts arriving, text wrapping)
    if ("ResizeObserver" in window) new ResizeObserver(() => fitSpine(log)).observe(log);
  }
  if (!("IntersectionObserver" in window)) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.classList.add("motion");

  // Each target gets .is-in once, the first time it is on screen
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.15 });

  document.querySelectorAll(".section__title").forEach((el) => io.observe(el));

  // Blocks fall in one after another within their group
  for (const group of document.querySelectorAll(".index, .stones")) {
    [...group.children].forEach((el, i) => {
      el.style.setProperty("--i", i);
      io.observe(el);
    });
  }

  // Build log: the spine grows with scroll, and each dot stamps when the spine reaches it
  if (!log) return;
  const entries = [...log.querySelectorAll(".log__entry")];
  let queued = false;
  const draw = () => {
    queued = false;
    const r = log.getBoundingClientRect();
    const reach = innerHeight * 0.65; // the point on screen the spine is drawn down to
    const length = fitSpine(log) || r.height;
    const p = Math.min(1, Math.max(0, (reach - r.top) / length));
    log.style.setProperty("--progress", p.toFixed(4));
    for (const el of entries) {
      if (el.getBoundingClientRect().top + 24 <= reach) el.classList.add("is-in");
    }
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  draw();
}
