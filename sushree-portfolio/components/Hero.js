import { SITE } from "../constants/site.js";

export function renderHero() {
  const identity = SITE.identity.join(" &middot; ");

  return `
    <div class="container hero-identity">
      <p class="eyebrow">Portfolio</p>
      <h1 style="font-size:var(--size-h1);">${SITE.name}</h1>
      <p style="font-family:var(--font-display);font-style:italic;font-size:clamp(19px,2.2vw,25px);color:var(--color-accent-deep);max-width:34ch;margin-top:4px;">
        ${SITE.tagline}
      </p>
      <p style="font-size:13.5px;letter-spacing:1.4px;text-transform:uppercase;color:var(--color-text-soft);margin-top:8px;">
        ${identity}
      </p>
      <div class="hero-actions">
        <a class="btn btn--accent" href="${SITE.heroCta.href}">${SITE.heroCta.label}</a>
      </div>
    </div>
  `;
}
