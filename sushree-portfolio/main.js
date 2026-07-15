import { renderNav } from "./components/Nav.js";
import { renderHero } from "./components/Hero.js";
import { renderAbout } from "./components/About.js";
import { renderExperience } from "./components/Experience.js";
import { renderSignatureProject } from "./components/SignatureProject.js";
import { renderPrinciples } from "./components/Principles.js";
import { renderConnect } from "./components/Connect.js";
import { renderFooter } from "./components/Footer.js";

function mount() {
  document.getElementById("nav-root").innerHTML = renderNav();

  document.getElementById("home").innerHTML = renderHero();
  document.getElementById("about").innerHTML = renderAbout();
  document.getElementById("experience").innerHTML = renderExperience();
  document.getElementById("project").innerHTML = renderSignatureProject();
  document.getElementById("principles").innerHTML = renderPrinciples();
  document.getElementById("connect").innerHTML = renderConnect();
  document.getElementById("footer-root").innerHTML = renderFooter();
}

function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

function initScrollReveal() {
  const sections = document.querySelectorAll("main > section");
  sections.forEach((s) => s.classList.add("reveal"));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  sections.forEach((s) => io.observe(s));
}

document.addEventListener("DOMContentLoaded", () => {
  mount();
  initMobileNav();
  initScrollReveal();
});
