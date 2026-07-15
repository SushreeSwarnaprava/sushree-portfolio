import { CONTACT } from "../data/contact.js";

export function renderConnect() {
  return `
    <div class="container">
      <p class="eyebrow">Let's Connect</p>
      <h2 class="section-title">I'd like to hear from you</h2>

      <div class="connect-grid">
        <div class="connect-item">
          <span class="connect-label">Location</span>
          ${CONTACT.location}
        </div>
        <div class="connect-item">
          <span class="connect-label">Phone</span>
          <a href="${CONTACT.phone.href}">${CONTACT.phone.label}</a>
        </div>
        <div class="connect-item">
          <span class="connect-label">Email</span>
          <a href="${CONTACT.email.href}">${CONTACT.email.label}</a>
        </div>
        <div class="connect-item">
          <span class="connect-label">LinkedIn</span>
          <a href="${CONTACT.linkedin.href}" target="_blank" rel="noopener">${CONTACT.linkedin.label}</a>
        </div>
        <div class="connect-item">
          <span class="connect-label">GitHub</span>
          <a href="${CONTACT.github.href}" target="_blank" rel="noopener">${CONTACT.github.label}</a>
        </div>
      </div>
    </div>
  `;
}
