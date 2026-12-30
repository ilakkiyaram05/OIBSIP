// small extras for my portfolio. the page works without this file too.

const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");
const header = document.getElementById("top");

// open / close the menu on phones
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
  toggle.textContent = open ? "close" : "menu";
});

function closeMenu() {
  menu.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "menu";
}

// smooth scroll that also leaves room for the sticky header
// (CSS scroll-behavior already does most of this, this is just more exact)
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: y, behavior: calm ? "auto" : "smooth" });
    closeMenu();
  });
});

// underline the menu item for whatever section you're looking at
const sections = document.querySelectorAll("main section[id]");
const menuLinks = menu.querySelectorAll("a");

function markCurrent() {
  let current = "";
  sections.forEach((s) => {
    if (window.scrollY + header.offsetHeight + 120 >= s.offsetTop) current = s.id;
  });
  // at the very bottom the last section wins even if it's short
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
    current = sections[sections.length - 1].id;
  }
  menuLinks.forEach((a) => a.classList.toggle("here", a.getAttribute("href") === "#" + current));
}
window.addEventListener("scroll", markCurrent);
markCurrent();

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

document.getElementById("year").textContent = new Date().getFullYear();
