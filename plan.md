# Build Plan (draft for review)

Status: **proposal, not agreed.** Nothing has been built yet. Reply with changes, questions, or "agreed" to move on.

Written for: you, to review and push back on before any code is written.

## 1. Decisions so far

- **Site type:** static. No backend receives or sends user data.
- **Framework:** React with Vite, built to static files and hosted on GitHub Pages.
- **Content source:** [data/portfolio.template.json](data/portfolio.template.json) (you will replace the placeholder values with your own).
- **Spec:** [spec.md](spec.md) defines the audience, message, visuals, and page structure.
- **Analytics:** a privacy-friendly, cookieless provider (suggested: Cloudflare Web Analytics), added as one script in `index.html`. Not decided yet.

## 2. Proposed changes to earlier decisions

- **Spring Boot and Maven: drop.** A static site has no server logic, and GitHub Pages can't run Spring Boot. Nothing from that stack would go into the repo.
- **Keep the JSON as the single content source.** The React app imports it at build time, so the site needs no runtime data fetching.

## 3. Proposed project layout

```
My portfolio/
├── data/
│   └── portfolio.template.json   (your content; rename to portfolio.json when filled in)
├── public/                       (static assets: profile photo, project images, resume)
├── src/
│   ├── components/               (Navbar, Card, HeroSection, ContactBox)
│   ├── pages/                    (About, MyWork, Contact)
│   ├── styles/                   (theme and shared styles)
│   ├── App.jsx                   (routing and layout shell)
│   └── main.jsx                  (entry point)
├── index.html                    (Vite entry; analytics snippet goes here)
├── package.json
├── vite.config.js
├── spec.md
└── plan.md
```

## 4. Proposed phases

1. **Scaffold:** create the Vite React app, confirm it builds and runs locally, and add the navbar and shared background so every page matches.
2. **About page:** hero section with paragraph and image, sized to fit one screen without scrolling.
3. **My Work page:** two sections (Full-stack, Research) and the Pokémon-style card component, driven by the JSON. Checked against the card layout in `spec.md`.
4. **Contact page:** email, LinkedIn, GitHub, and X.
5. **Theme and polish:** colors, fonts, and spacing; mobile check.
6. **Deploy:** GitHub Actions workflow that builds and publishes to GitHub Pages, then analytics snippet.

Each phase ends with a local check before moving to the next.

## 5. Decisions from review (round 1)

1. **Routing:** separate pages (`/`, `/work`, `/contact`).
2. **Analytics:** Cloudflare Web Analytics (agreed). Added as one script in `index.html` during the deploy phase.
3. **Hosting URL:** default `github.io` address. No custom domain for now.
4. **Testing:** open. Proposed below for review.
5. **Stack and layout:** no changes requested. Content is approved.

### Proposed testing (for review)

The content is static, so visual review stays with you. Automated checks would be limited to:

- **Build check:** the site builds without errors. Runs on every push.
- **Data check:** the JSON has every field the cards and pages need (for example, each project has a title, dates, image, description, tags, and write-up link). Catches missing or misspelled fields before they show up as blank cards. Dates must use the format `YYYY Mon - YYYY Mon` (for example, `2024 Mar - 2025 Feb`), or a single `YYYY Mon` date.

Skipping tests is also reasonable for a site this small. Your call.

## 6. Next step

Open items: analytics provider (question 2) and whether to add the data check (question 4). Once you answer these, I'll mark the plan agreed and start Phase 1 (scaffold).
