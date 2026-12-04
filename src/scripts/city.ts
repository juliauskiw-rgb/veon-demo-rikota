// City switch (Lviv / Warsaw), open-now hint, mobile bottom bar and mobile menu.
// Without JS: both cities' numbers stay visible, the bar is shown, the menu still opens (<details>).
type City = "lviv" | "waw";
const root = document.documentElement;
const TZ: Record<City, string> = { lviv: "Europe/Kyiv", waw: "Europe/Warsaw" };

function current(): City {
  return root.getAttribute("data-city") === "waw" ? "waw" : "lviv";
}

function replay(): void {
  document.querySelectorAll<HTMLElement>(".city-swap").forEach((el) => {
    el.classList.remove("city-swap");
    void el.offsetWidth;
    el.classList.add("city-swap");
  });
}

function setCity(city: City, animate = true): void {
  root.setAttribute("data-city", city);
  try { sessionStorage.setItem("rikota-city", city); } catch { /* private mode */ }
  document.querySelectorAll<HTMLButtonElement>("[data-city-set]").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.citySet === city));
  });
  if (animate) replay();
  updateStatus();
}

function isOpen(city: City, now = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: TZ[city], weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  return get("weekday") !== "Sun" && minutes >= 9 * 60 && minutes < 20 * 60; // Пн–Сб 09:00–20:00
}

function updateStatus(): void {
  const open = isOpen(current());
  document.querySelectorAll<HTMLElement>("[data-hero-actions]").forEach((el) => el.setAttribute("data-open", String(open)));
  document.querySelectorAll<HTMLElement>("[data-open-status]").forEach((el) => {
    el.textContent = open ? "Зараз відчинено" : "Зараз зачинено, напишіть у Telegram";
  });
}

document.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-city-set]");
  if (btn && (btn.dataset.citySet === "lviv" || btn.dataset.citySet === "waw")) setCity(btn.dataset.citySet as City);
});
setCity(current(), false);
window.setInterval(updateStatus, 60_000);

// Mobile bottom bar appears once the hero buttons leave the screen (R-UX-04).
const bar = document.querySelector<HTMLElement>("[data-mobile-bar]");
const heroActions = document.querySelector<HTMLElement>("[data-hero-actions]");
if (bar && heroActions && "IntersectionObserver" in window) {
  bar.classList.add("is-armed");
  new IntersectionObserver(([entry]) => {
    const past = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    bar.classList.toggle("is-shown", past);
  }).observe(heroActions);
}

// Mobile menu: close after choosing an anchor and on Escape.
const menu = document.querySelector<HTMLDetailsElement>("[data-mmenu]");
if (menu) {
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) menu.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector<HTMLElement>("summary")?.focus();
    }
  });
}
