import { SITE, NAV_ITEMS } from "../constants/site.js";

export function renderNav() {
  const links = NAV_ITEMS.map(
    (item) => `<li><a href="${item.href}">${item.label}</a></li>`
  ).join("");

  return `
    <div class="nav-row">
      <a href="#home" class="wordmark" aria-label="${SITE.name}, back to top">
        S<span class="dot">.</span>S
      </a>
      <ul class="nav-links" id="navLinks">${links}</ul>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="navLinks">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path d="M2 5H20M2 11H20M2 17H20" stroke="currentColor" stroke-width="1.4"/>
        </svg>
      </button>
    </div>
  `;
}
