import { SITE } from "../constants/site.js";

export function renderFooter() {
  const year = new Date().getFullYear();
  return `
    <div class="container footer-row">
      <p style="font-family:var(--font-display);font-size:18px;font-style:italic;color:var(--color-text-soft);">
        ${SITE.tagline}
      </p>
      <p style="font-size:12px;color:var(--color-text-soft);opacity:0.7;">
        © ${year} ${SITE.name}
      </p>
    </div>
  `;
}
