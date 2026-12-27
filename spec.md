# Portfolio Spec

## 1. Audience

- Other developers
- Technical hiring managers
- Recruiters (non-technical; scan for keywords)
- Laypeople

## 2. Message to Convey

- **Non-technical visitors** should quickly grasp what I am about and what I have done.
- **Technical visitors** should understand my frontend, backend, and system design choices. The site should also share my testing and CI/CD process.
- **Feedback record:** a short document on what went well and what went poorly, as feedback for myself and other developers.

## 3. What Visitors Should Feel

- **Clarity**
- **Easy first-time navigation**
- **Consistent organization**

## 4. How Each Is Logically Achieved

- **Clarity:** logical page routing, and only enough page elements to send the message without needing to scroll page.
- **Easy first-time navigation:** visitors expect to learn five things: who this person is, what they have done, whether their work is legitimate, what kind of collaborator they are, and how to contact them. Therefore:
  - The home page is a brief "About Me" page. All content fits on a single screen with no scrolling.
  - The navigation includes a "My Work" page.
  - "My Work" shows one card per endeavor. Each card has a video preview, a plain-language description, technology tags, and links to the live site, source code and write-up.
  - "Contact" page contains my contact information
- **Consistent organization:** every card in "My Work" uses the same layout. Visuals and page elements are reused across the whole site.

## 5. How Each Is Visually Achieved

### Across All Pages

- A navbar at the top of every page.
- The same background color on every page.
- One theme across the site. Colors for individual elements are chosen by the owner.

### Clarity

**About Me**
- Below the navbar, a box containing a hero section.
- The hero section has a paragraph about me on the left and an image of me on the right.
- All content is short enough to fit on a full-screen view without scrolling.

**My Work**
- Below the navbar, a box containing the work endeavors, headed "Full-Stack Projects".
- The box has two sections, each with a main title and its cards below:
  1. Full-stack work
  2. Research
- Every project gets a card, newest first by end date. The Research section is left for later, and the page heading names the full-stack section.
- Each endeavor is a card styled like a Pokémon trading card:
  - **Heading** above the card: `Project title (03/2024 - 02/2025)`, with the dates written as month/year and "Present" for ongoing work.
  - **Top strip** in its own color, holding the links: "Live site", "Source code" and "Writeup". Each keeps the same place on every card, with equal gaps. A missing live site reads "Link N/A"; any other link that is not ready leaves its place blank.
  - **Video** below the strip: a still image with a see-through play button. A silent 5 to 7.5 second MP4 plays only when clicked, one at a time. Clicking again pauses it and shows a see-through pause symbol. It returns to the still image at the end. No other hover effect.
  - **Description box** sits below the video in a different color. Format: `(2–3 word phrase): 1–2 sentence description`.
  - **Tags** beneath the card: up to six technologies, most job-relevant first.
- Write-ups are pages on this portfolio, covering design decisions and what went well and poorly. Each repo's README links to its page.

**Contact**
- Below the navbar, LinkedIn, GitHub and X icons in a row, each named, with the email address and a copy button in a box underneath.

### Consistent Organization

- Every card in "My Work" uses the same format.
- The whole site follows one theme. The navbar and background are identical on all pages.

## 6. Data Source

Page content is loaded from [data/portfolio.template.json](data/portfolio.template.json). Its structure (`about`, `work.fullStack`, `work.research`, `contact`) mirrors the sections above.
