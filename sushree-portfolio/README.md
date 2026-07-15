# Sushree Portfolio

A minimal, editorial personal site for Sushree Swarnaprava — Key Account
Manager, Customer Success Enthusiast, AI Explorer.

No build step, no framework, no dependencies. Plain HTML, CSS and
ES modules, structured so content and presentation stay separate.

## Structure

```
index.html          Page shell — mounts every section
main.js              Bootstraps components, handles nav + scroll reveal

theme/
  tokens.css          Design tokens: color, type, spacing (the ONLY place
                       hex values should live)

css/
  base.css            Reset, global typography, accessibility defaults
  layout.css           Section/grid layout rules
  components.css       Nav, buttons, tags, timeline, cards

constants/
  site.js             Site-wide structural values: nav items, hero CTA

data/
  about.js            About-section narrative copy
  contact.js           Phone / email / LinkedIn / GitHub
  experience.js         Companies, roles, dates, achievements + career arc
  principles.js         The four "How I work" cards
  project.js            Pulse360 signature project copy + links

components/
  Nav.js, Hero.js, About.js, Experience.js,
  SignatureProject.js, Principles.js, Connect.js, Footer.js
                        Pure render functions — no hardcoded content
```

To change any text on the site, edit a file in `data/` or `constants/`.
You should never need to touch a `components/*.js` file just to update
copy, and you should never need to touch CSS to change a color — that
lives only in `theme/tokens.css`.

## Running locally

Because `main.js` uses ES modules, opening `index.html` directly via
`file://` will be blocked by the browser's module CORS policy. Serve it
over HTTP instead:

```bash
# from the project folder
python3 -m http.server 8000
# then open http://localhost:8000
```

Any static server works (`npx serve`, VS Code's Live Server, etc.).

## Deploying

This is a static site — no build step required. Drag the whole folder
into Vercel or Netlify, or push it to GitHub and connect the repo:

- **Vercel:** `vercel` in this folder, or import the GitHub repo in the
  dashboard. Framework preset: "Other" / static.
- **Netlify:** drag-and-drop the folder in the Netlify dashboard, or
  connect the repo with build command left empty and publish directory
  set to `/`.
- **GitHub Pages:** push to a repo, enable Pages on the `main` branch,
  root directory.

## Updating content

| To change...                     | Edit...                     |
|-----------------------------------|------------------------------|
| Name, tagline, nav items          | `constants/site.js`          |
| Phone, email, LinkedIn, GitHub    | `data/contact.js`             |
| Work history                      | `data/experience.js`          |
| Career arc ("The Arc" path)       | `data/experience.js` (`JOURNEY`) |
| About-section story                | `data/about.js`                |
| Pulse360 project copy/links        | `data/project.js`               |
| "How I work" cards                 | `data/principles.js`             |
| Colors, fonts, spacing              | `theme/tokens.css`                |

## Notes

- Fonts (Cormorant Garamond, Inter) load from Google Fonts and require
  an internet connection — this is normal and works once deployed.
- All experience content (companies, titles, dates, achievements) is
  carried over exactly from the source resume — nothing was invented,
  reworded, or removed.
- The phone number here is **+91 88844 49296**, matching the resume.
  A recent brief referenced +91 88844 9296 (missing a digit) — flag if
  that was intentional and I'll update `data/contact.js`.
