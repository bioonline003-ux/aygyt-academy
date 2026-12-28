/* Aygyt Academy */

/* ---------- Languages ---------- */

// English is read from the page itself, so index.html is its only source.
const english = { pageTitle: document.title, partnerSubject: "Partnership inquiry" };
document.querySelectorAll("[data-i18n]").forEach(el => { english[el.dataset.i18n] = el.textContent; });
document.querySelectorAll("[data-i18n-alt]").forEach(el => { english[el.dataset.i18nAlt] = el.alt; });

const texts = { en: english, ru: translations.ru, tk: translations.tk };
let language = "en";
const text = key => texts[language][key] ?? english[key] ?? "";

function savedLanguage() {
  try { return localStorage.getItem("aygytLanguage"); } catch { return null; }
}

function setLanguage(next) {
  language = texts[next] ? next : "en";
  document.documentElement.lang = language;
  document.title = text("pageTitle");
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = text(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => { el.alt = text(el.dataset.i18nAlt); });
  document.querySelectorAll("[data-lang]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  });
  showCountdowns();
}

document.querySelectorAll("[data-lang]").forEach(button => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    try { localStorage.setItem("aygytLanguage", language); } catch { /* storage is off */ }
  });
});

/* ---------- Days until an event ---------- */

const countdownText = {
  en: { days: n => (n === 1 ? "1 day to go" : `${n} days to go`), now: "Happening now", over: "Finished" },
  ru: {
    days: n => {
      const form = new Intl.PluralRules("ru").select(n);
      const word = { one: "день", few: "дня" }[form] ?? "дней";
      return `${form === "one" ? "Остался" : "Осталось"} ${n} ${word}`;
    },
    now: "Идёт сейчас",
    over: "Завершено"
  },
  tk: { days: n => `${n} gün galdy`, now: "Häzir geçirilýär", over: "Tamamlandy" }
};

// Whole calendar days, free of time zones and clock changes.
function dayNumber(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return Date.UTC(year, month - 1, day) / 86400000;
}

function showCountdowns() {
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
  document.querySelectorAll(".event[data-start]").forEach(event => {
    const label = event.querySelector(".countdown");
    if (!label) return;
    const start = dayNumber(event.dataset.start);
    const end = dayNumber(event.dataset.end || event.dataset.start);
    const words = countdownText[language];
    label.textContent = today < start ? words.days(start - today) : today <= end ? words.now : words.over;
    label.hidden = false;
  });
}

/* ---------- Mobile menu ---------- */

const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");

function toggleMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));
menu.addEventListener("click", event => { if (event.target.closest("a")) toggleMenu(false); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    toggleMenu(false);
    menuButton.focus();
  }
});

/* ---------- Contact form ---------- */

const form = document.querySelector(".contact form");
const subject = document.getElementById("subject");

// Links such as "Ask about taking part" fill in the subject, but never replace what a visitor typed.
let filledSubject = "";
document.querySelectorAll("[data-subject]").forEach(link => {
  link.addEventListener("click", () => {
    if (subject.value && subject.value !== filledSubject) return;
    filledSubject = subject.value = text(link.dataset.subject);
  });
});

// FormSubmit sends the visitor back to this address after a message goes through.
if (location.protocol.startsWith("http")) {
  const next = document.createElement("input");
  next.type = "hidden";
  next.name = "_next";
  next.value = `${location.origin}${location.pathname}?sent=1#contact`;
  form.append(next);
}
const query = new URLSearchParams(location.search);
if (query.has("sent")) {
  form.querySelector(".sent").hidden = false;
  history.replaceState(null, "", `${location.pathname}#contact`);
}

/* ---------- Start ---------- */

document.getElementById("year").textContent = Math.max(2026, new Date().getFullYear());

// Order: a link such as ?lang=ru, the visitor's last choice, then the browser's language.
setLanguage(query.get("lang") || savedLanguage() || navigator.language.slice(0, 2));
