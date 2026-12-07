// Live local time in the top bar. Set timeZone to your own (e.g. "Europe/London");
// leave it undefined to show the visitor's time.
export function initClock(el, { timeZone, label } = {}) {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  });
  const update = () => { el.textContent = `${label ? label + " " : ""}${fmt.format(new Date())}`; };
  update();
  // Align updates to the start of each minute
  setTimeout(() => { update(); setInterval(update, 60_000); }, 60_000 - (Date.now() % 60_000));
}
