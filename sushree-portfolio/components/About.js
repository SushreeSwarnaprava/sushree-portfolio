import { ABOUT } from "../data/about.js";
import { JOURNEY } from "../data/experience.js";

export function renderAbout() {
  const paragraphs = ABOUT.paragraphs
    .map((p) => `<p style="color:var(--color-text-soft);font-size:16.5px;">${p}</p>`)
    .join(`<div style="height:16px;"></div>`);

  const nodes = JOURNEY.map((step, i) => {
    const isLast = i === JOURNEY.length - 1;
    const dot = `<span class="journey-node"><span class="journey-dot"></span><span class="journey-label">${step}</span></span>`;
    return isLast ? dot : dot + `<span class="journey-line" aria-hidden="true"></span>`;
  }).join("");

  return `
    <div class="container">
      <p class="eyebrow">About</p>
      <h2 class="section-title">A career built on understanding customers</h2>
      <div class="about-grid" style="margin-top:var(--space-5);">
        <div>${paragraphs}</div>
        <div>
          <p style="font-size:11.5px;letter-spacing:1.4px;text-transform:uppercase;color:var(--color-accent);margin-bottom:8px;">The Arc</p>
          <nav class="journey" aria-label="Career evolution">${nodes}</nav>
        </div>
      </div>
    </div>
  `;
}
