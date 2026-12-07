import { projects } from "../content/projects.js";
import { initField } from "./field.js";
import { initClock } from "./clock.js";
import { initReveal } from "./reveal.js";

const SITE = {
  timeZone: undefined, // e.g. "Africa/Lagos" — undefined shows the visitor's own time
  clockLabel: "Local",
};

function renderIndex(list) {
  const ol = document.querySelector("[data-index]");
  const count = document.querySelector("[data-count]");
  if (!ol) return;

  ol.innerHTML = list.map((p, i) => `
    <li class="index__row" data-reveal style="transition-delay:${i * 60}ms">
      <${p.href ? "a" : "div"} class="index__link"${p.href ? ` href="${p.href}" target="_blank" rel="noopener"` : ' tabindex="0"'}>
        <span class="index__num">${String(i + 1).padStart(2, "0")}</span>
        <span class="index__title">${p.title}</span>
        <span class="index__meta"><span>${p.role}</span><span>${p.year}</span></span>
        <div class="index__detail">
          <p>${p.summary}</p>
          <ul class="index__tags">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
        </div>
      </${p.href ? "a" : "div"}>
    </li>`).join("");

  if (count) count.textContent = `${String(list.length).padStart(2, "0")} projects`;
}

renderIndex(projects);

const field = document.querySelector(".hero__field");
if (field) initField(field);

const clock = document.querySelector("[data-clock]");
if (clock) initClock(clock, { timeZone: SITE.timeZone, label: SITE.clockLabel });

const year = document.querySelector("[data-year]");
if (year) year.textContent = new Date().getFullYear();

initReveal();

// Sign the footer once, the first time it comes into view
const sign = document.querySelector("[data-sign]");
if (sign && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    sign.classList.add("is-signed");
    io.disconnect();
  }, { threshold: 0.6 });
  io.observe(sign);
} else if (sign) {
  sign.classList.add("is-signed");
}
