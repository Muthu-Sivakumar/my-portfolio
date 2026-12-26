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

## 4. Development approach

```
═══ LINEAR ════════════════════════════════════════════════════════

        ┌──────────────────────────────┐
        │ Step 1: Scaffold             │
        └──────────────┬───────────────┘
    create vite react app scaffold. ensure it runs locally.
                       │ merge to main
                       ▼
        ┌──────────────────────────────┐
        │ Step 2: GitHub Actions to    │
        │ automate build on push       │
        └──────────────┬───────────────┘
                       │ merge to main
                       ▼
═══ ITERATIVE ═════════════════════════════════════════════════════

        ┌──────────────────────────────┐        How each page loop (steps 3–5) works. Each page goes
        │ design-system.md             │        from scaffold to final product in its own loop.
        │ (master style record)        │
        └──────────────┬───────────────┘          ┌──────────────┐    either order,    ┌──────────────┐
                       │ read before a loop,      │ Structure &  │ ◄─ switch freely ─► │ Theme, color │
                       │ updated during it        │ proportions  │                     │ & feel       │
                       ▼                          └──────┬───────┘                     └──────┬───────┘
        ┌──────────────────────────────┐                 └─────────────────┬──────────────────┘
   ┌──► │ Step 3: About Me     ↻ loop  │                                   ▼
   │    └──────────────┬───────────────┘                     Owner makes changes to the project  ◄───┐
   │                   ▲                                                   ▼                         │
   │                   ▼                                     Review on dev server + npm test         │
   │    ┌──────────────────────────────┐                                   ▼                         │
   │    │ Step 4: My Work      ↻ loop  │                        Record theme changes in              │ adjust
   │    └──────────────┬───────────────┘                            design-system.md                 │
   │                   ▲                                                   ▼                         │
   │                   ▼                                           Owner satisfied? ──── no ─────────┘
   │    ┌──────────────────────────────┐                                   │ yes
   └──► │ Step 5: Contact      ↻ loop  │                                   ▼
        └──────────────┬───────────────┘                         Build + data test pass
                       |                                                   ▼
                       │                                             merge to main
                       │                                                                     
                       │ all three pages approved
                       ▼

    Loop:

        The three page loops are connected. Work starts in the
        order 3 → 4 → 5, but a later page can send you back to
        an earlier one.
        
        Structure & proportions: element layout, sizing, spacing,
        and responsiveness. The About page must fit on one screen
        without scrolling.
        
        Theme, color & feel: palette, fonts, and visual tone.
        A page is done when the owner approves it, the build
        passes, and the data test passes.

        Master style record (design-system.md): created when the first
        theme decisions are made in step 2. Holds the palette, fonts,
        spacing, and card and navbar styles. When a shared style changes,
        check that approved pages still match, and update them if needed.

    Pages:

        About: hero section with paragraph and image, sized to one screen.
        My Work: two sections (Full-stack, Research) and the Pokémon-style
        card component, driven by the JSON. Checked against the card layout in spec.md.
        Contact: email, LinkedIn, GitHub, and X.

═══ LINEAR ════════════════════════════════════════════════════════

        ┌──────────────────────────────┐
        │ Step 6: Consistency & polish │
        └──────────────┬───────────────┘
                       │ merge to main
                       ▼
        ┌──────────────────────────────┐
        │ Step 7: Setup visitor        │
        │ analytics                    │
        └──────────────────────────────┘

    Step 2: GitHub Actions workflow that tests, builds and publishes
    to GitHub Pages on every push to main (done).
    Step 6: check the whole site against design-system.md, fix any
    drift between pages, and run a mobile and responsive check on
    every page.
    Step 7: add the Cloudflare analytics snippet.

═══ EVERY STEP ════════════════════════════════════════════════════

    Each step runs on its own task branch. Each iteration gets a
    commit with a high-level summary of the change. When the owner
    confirms a step is complete, its branch is merged into main.

    Page branches: one per page, kept for the whole project so any
    page can be reopened at any time.

        page/about      page/my-work      page/contact

          main ──► page branch ──► approved ──► merge to main
           ▲                                        │
           └────────────────────────────────────────┘

    • Before working on a page, merge main into its branch, so it
      has the latest changes from the other pages.
    • Commit the current page's work before switching branches.
    • Shared styles (theme.css, design-system.md, navbar) reach the
      other pages only through main, so merge them there early.
```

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
