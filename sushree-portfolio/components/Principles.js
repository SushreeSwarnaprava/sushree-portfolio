import { PRINCIPLES } from "../data/principles.js";

export function renderPrinciples() {
  const cards = PRINCIPLES.map(
    (p, i) => `
      <div class="principle-card">
        <p class="principle-index">0${i + 1}</p>
        <h3 class="principle-title">${p.title}</h3>
        <p class="principle-copy">${p.copy}</p>
      </div>
    `
  ).join("");

  return `
    <div class="container">
      <p class="eyebrow">Principles</p>
      <h2 class="section-title">How I work</h2>
      <div class="principles-grid">${cards}</div>
    </div>
  `;
}
