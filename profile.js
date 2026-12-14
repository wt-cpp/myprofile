const themeButton = document.querySelector(".theme");
function setTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.querySelector("use").setAttribute("href", dark ? "#sun" : "#moon");
}

let darkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
try {
  const choice = localStorage.getItem("profile-theme");
  if (choice) darkMode = choice === "dark";
} catch { /* Storage may be disabled. */ }
setTheme(darkMode);
themeButton.hidden = false;
themeButton.addEventListener("click", () => {
  darkMode = !darkMode;
  setTheme(darkMode);
  try {
    localStorage.setItem("profile-theme", darkMode ? "dark" : "light");
  } catch { /* The current page still follows the selected theme. */ }
});

const dialog = document.querySelector("dialog");
const details = document.querySelector("#details");
details.hidden = false;
details.addEventListener("click", () => dialog.showModal());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

const navLinks = [...document.querySelectorAll("nav a")];
const sections = navLinks.map(link => document.querySelector(link.hash));
function highlightSection() {
  const marker = window.innerHeight * 0.35;
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let active = sections.findLastIndex(section => section.getBoundingClientRect().top <= marker);
  if (atEnd && window.scrollY > 0) {
    // Both anchors can share the last scroll position on tall screens.
    const projectsAtTop = sections[1].getBoundingClientRect().top >= document.querySelector("header").offsetHeight - 2;
    active = projectsAtTop && location.hash === "#projects" ? 1 : 2;
  }
  navLinks.forEach((link, index) => {
    if (index === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
highlightSection();
for (const event of ["scroll", "resize", "hashchange"]) {
  window.addEventListener(event, highlightSection, { passive: true });
}
