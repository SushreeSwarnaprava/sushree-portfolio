import { PROJECT } from "../data/project.js";

export function renderSignatureProject() {
  const tags = PROJECT.features
    .map((f) => `<span class="tag tag--outline">${f}</span>`)
    .join("");

  return `
    <div class="container">
      <p class="eyebrow">Signature Project</p>
      <h2 class="section-title">${PROJECT.name} — ${PROJECT.subtitle}</h2>

      <div class="project-panel">
        <div class="project-grid">
          <div>
            <h3 style="font-size:16px;font-family:var(--font-body);font-weight:600;letter-spacing:0.3px;">Why I built it</h3>
            <p style="margin-top:8px;color:var(--color-text-soft);font-size:15px;">${PROJECT.why}</p>

            <h3 style="font-size:16px;font-family:var(--font-body);font-weight:600;letter-spacing:0.3px;margin-top:22px;">What problem it solves</h3>
            <p style="margin-top:8px;color:var(--color-text-soft);font-size:15px;">${PROJECT.problem}</p>
          </div>
          <div>
            <h3 style="font-size:16px;font-family:var(--font-body);font-weight:600;letter-spacing:0.3px;">What it demonstrates</h3>
            <p style="margin-top:8px;color:var(--color-text-soft);font-size:15px;">${PROJECT.demonstrates}</p>

            <div class="project-tags">${tags}</div>
          </div>
        </div>

        <div class="project-actions">
          <a class="btn btn--accent" href="${PROJECT.liveDemo}" target="_blank" rel="noopener">Live Demo →</a>
          <a class="btn" href="${PROJECT.github}" target="_blank" rel="noopener">GitHub</a>
        </div>
      </div>
    </div>
  `;
}
