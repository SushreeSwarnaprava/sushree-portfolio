import { EXPERIENCE } from "../data/experience.js";

export function renderExperience() {
  const entries = EXPERIENCE.map(
    (job) => `
      <div class="timeline-entry">
        <div class="timeline-head">
          <span class="entry-company">${job.company}</span>
          <span class="entry-dates">${job.dates.toUpperCase()}</span>
        </div>
        <p class="entry-role">${job.role}</p>
        <ul class="entry-list">
          ${job.achievements.map((a) => `<li>${a}</li>`).join("")}
        </ul>
      </div>
    `
  ).join("");

  return `
    <div class="container">
      <p class="eyebrow">Career</p>
      <h2 class="section-title">Experience</h2>
      <div class="timeline">${entries}</div>
    </div>
  `;
}
