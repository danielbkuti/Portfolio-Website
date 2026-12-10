import { projects } from "../content/projects.js";
import { journey } from "../content/journey.js";
import { initField } from "./field.js";
import { initClock } from "./clock.js";
import { initMotion } from "./motion.js";
import { layBricks, initHandoff, initDepth, initSticker } from "./hero.js";

const SITE = {
  timeZone: "Africa/Lagos", // undefined would show the visitor's own time
  clockLabel: "Lagos",
};

function renderIndex(list) {
  const ol = document.querySelector("[data-index]");
  const count = document.querySelector("[data-count]");
  if (!ol) return;

  // Built projects open their own page (/work/<slug>/, made by scripts/build-projects.mjs)
  ol.innerHTML = list.map((p, i) => {
    const href = p.slug ? `/work/${p.slug}/` : null;
    return `
    <li class="index__row${p.planned ? " is-planned" : ""}">
      <${href ? "a" : "div"} class="index__link"${href ? ` href="${href}"` : ' tabindex="0"'}>
        <span class="index__num">${p.planned ? "+" : String(i + 1).padStart(2, "0")}</span>
        <span class="index__title"${p.slug ? ` style="view-transition-name: project-${p.slug}"` : ""}>${p.title}</span>
        <span class="index__meta"><span>${p.role}</span><span>${p.year}</span></span>
        <div class="index__detail">
          <p>${p.summary}</p>
          <ul class="index__tags">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
        </div>
      </${href ? "a" : "div"}>
    </li>`;
  }).join("");

  const built = list.filter((p) => !p.planned).length;
  if (count) count.textContent = `${String(built).padStart(2, "0")} blocks laid`;
}

function renderLog(list) {
  const ol = document.querySelector("[data-log]");
  if (!ol) return;
  if (!list.length) { ol.closest("section").hidden = true; return; }
  ol.innerHTML = list.map((e) => `
    <li class="log__entry${e.placeholder ? " is-planned" : ""}">
      <p class="log__when">${e.when}</p>
      <div class="log__card">
        <p class="log__kind">${e.kind === "education" ? "Education" : "Experience"}</p>
        <h3 class="log__title">${e.title}</h3>
        <p class="log__place">${e.place}</p>
        ${e.note ? `<p class="log__note">${e.note}</p>` : ""}
      </div>
    </li>`).join("");
}

renderIndex(projects);
renderLog(journey);
initMotion();

// The name joke: the page says Tirenioluwa until "Pronunciation help" swaps every
// [data-name] to Daniel. The choice lasts for the visit, across pages.
const NAMES = { full: "Tirenioluwa", easy: "Daniel" };
// The banner's first name is laid as bricks (scripts/hero.js); every other [data-name] is plain text.
const heroName = document.querySelector(".hero__title [data-name]");
if (heroName) heroName.parentElement.classList.add("has-bricks");
function setName(easy, kind = "drop") {
  const name = easy ? NAMES.easy : NAMES.full;
  document.querySelectorAll("[data-name]").forEach((el) => {
    if (el === heroName) layBricks(el, name, kind);
    else el.textContent = name;
  });
  document.querySelectorAll("[data-name-alt]").forEach((el) => {
    el.alt = el.alt.replace(/Tirenioluwa|Daniel/, name);
  });
  document.querySelectorAll("[data-name-toggle]").forEach((b) => b.setAttribute("aria-checked", String(easy)));
  try { easy ? sessionStorage.setItem("name", "easy") : sessionStorage.removeItem("name"); } catch {}
  document.documentElement.classList.remove("name-swap");
}
let easyName = false;
try { easyName = sessionStorage.getItem("name") === "easy"; } catch {}
setName(easyName);
document.querySelectorAll("[data-name-toggle]").forEach((b) => b.addEventListener("click", () => {
  easyName = !easyName;
  setName(easyName, "flip");
}));
initHandoff();
initSticker();
const heroPanel = document.querySelector(".hero__panel");
if (heroPanel) initDepth(heroPanel);

const field = document.querySelector(".hero__field");
if (field) initField(field);

const clock = document.querySelector("[data-clock]");
if (clock) initClock(clock, { timeZone: SITE.timeZone, label: SITE.clockLabel });

const year = document.querySelector("[data-year]");
if (year) year.textContent = new Date().getFullYear();

// Underline the nav link of the section on screen
const navLinks = [...document.querySelectorAll(".bar__nav a[href^='#']")];
const targets = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
if (targets.length && "IntersectionObserver" in window) {
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const link = navLinks.find((a) => a.getAttribute("href") === `#${e.target.id}`);
      if (!link) continue;
      if (e.isIntersecting) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  targets.forEach((t) => spy.observe(t));
}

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
