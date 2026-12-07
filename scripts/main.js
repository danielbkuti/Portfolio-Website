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
      <a class="index__link" href="work/${p.slug}/">
        <span class="index__num">${String(i + 1).padStart(2, "0")}</span>
        <span class="index__title">${p.title}</span>
        <span class="index__meta"><span>${p.role}</span><span>${p.year}</span></span>
        <div class="index__detail">
          <p>${p.summary}</p>
          <ul class="index__tags">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
        </div>
      </a>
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
