# Decision History

A running log of the decisions made while building this portfolio, oldest first. "Why" records only reasons that were stated at the time. Where it says *(add your note)*, no reason was given.

## 2026-12-24

### 1. Build a portfolio site
- **Decision:** one place to host all my projects, plus a little about me, built from a phased plan.
- **Why:** to show my work and who I am.

### 2. First stack: Spring Boot and React, with Maven
- **Decision:** Spring Boot backend (built with Maven) and React frontend.
- **Why:** *(add your note)*
- **Status:** backend replaced by decision 6.

### 3. Content comes from a JSON file, shown as cards
- **Decision:** I provide the data in a JSON file, and it is displayed in "cards".
- **Why:** *(add your note)*

### 4. Audience, message, and design direction
- **Decision:** recorded in [spec.md](spec.md).
  - **Audience:** developers, technical hiring managers, recruiters, and laypeople.
  - **Goals:** clarity, easy first-time navigation, and consistent organization.
  - **Pages:** About Me (home), My Work (Full-stack and Research), and Contact.
  - **Cards:** styled like Pokémon trading cards.
- **Why:** non-technical visitors should quickly grasp what I've done, and technical visitors should understand my design, testing, and CI/CD choices.

### 5. Visitor analytics
- **Question:** how to capture visitor analytics on GitHub hosting.
- **Decision:** Cloudflare Web Analytics (confirmed later, after the plan review).
- **Why:** *(add your note)*. It was suggested as free and cookieless.

### 6. Static site: React with Vite, no backend
- **Decision:** drop the backend and use React with Vite, deployed as static files.
- **Why:** no user information is sent to or from a backend, so a full web framework isn't needed.
- **Replaces:** the Spring Boot and Maven part of decision 2.

### 7. Agree on a plan before building
- **Decision:** write [plan.md](plan.md) and "rally" back and forth on it before building.
- **Why:** *(add your note)*

### 8. Plan review answers
- **Routing:** separate pages.
- **Hosting:** the default github.io domain.
- **Stack and layout:** approved as proposed.
- **Testing:** include a data check. My view was that static content could be checked by eye, and I added the data check after seeing what it covers.

### 9. Card dates include the month
- **Decision:** dates read like `2024 Mar - 2025 Feb`.
- **Why:** *(add your note)*

### 10. Live preview and Git workflow
- **Decision:** run the Vite dev server so changes show live. Keep a `main` branch and a task branch per phase, commit and push with a high-level message, and merge to `main` when I confirm a task is complete.
- **Why:** to see changes as they happen. *(add your note on the branching)*

## 2026-12-25

### 11. Iterative development instead of a strict linear plan
- **Decision:** the scaffold comes first. Each page is then its own loop, switching freely between structure and theme until I'm satisfied.
- **Why:** the theme may change while working on a page but should stay consistent across the project.

### 12. A master style record
- **Decision:** record theme, color, and feel choices in one master document (`design-system.md`) that later pages follow.
- **Why:** so "My Work" and later pages keep the same style as "About Me".

### 13. Pages can be revisited
- **Decision:** the page loops are connected, so later work can reopen an earlier page.
- **Why:** work on a later step can influence previous pages.

### 14. Plan shown as one workflow diagram
- **Decision:** section 4 of [plan.md](plan.md) is a single diagram covering all steps, with the loop explanation at the start of the iterative part. The old "Next step" section was removed.
- **Why:** so a developer can see the linear and iterative parts, and for convenience when reading.

### 15. A branch for every page
- **Decision:** `page/about`, `page/my-work`, and `page/contact`, kept for the whole project.
- **Why:** my workflow is iterative and cyclical. I may change About Me, move to My Work, and then want to change About Me again.
- **Replaces:** the one-branch-per-phase part of decision 10 for the page steps.

## Choices Claude made (not yet reviewed by me)

- **Page branch upkeep:** merge `main` into a page branch before working on it, and merge shared style changes to `main` early.

- **HashRouter:** page links look like `/#/work`, so they keep working on GitHub Pages.
- **Vite `base: "./"`:** asset paths work on a github.io project page.
- **Placeholder theme colors** in `src/styles/theme.css`, to be replaced. *(Replaced by decision 25.)*
- **Lavender's colors:** I gave the tile. Claude picked the frame, navbar, and text colors to go with it.

### 16. Scaffold complete
- **Decision:** merge `task/1-scaffold` into `main` and create the three page branches.
- **Why:** *(add your note)*

## 2026-12-25 (About Me loop)

### 17. About Me follows a screenshot
- **Decision:** lay out About Me like the screenshot I provided (framed column, title header, boxed navbar, sections, image beside one section), with the image left blank for now.
- **Why:** *(add your note)*
- **Replaces:** the single hero paragraph layout in [spec.md](spec.md).

### 18. Wider, centered layout
- **Decision:** make the content box 50% wider on all pages and center it in the middle of the screen.
- **Why:** *(add your note)*

### 19. Every page starts at the same top
- **Decision:** "My Work" and "Contact" start at the same position as the top of the "About Me" box.
- **Why:** *(add your note)*

### 20. About Me layout refinements
- **Decision:** raise the image to match the "Who am I?" section, remove the "How I Started" section, center the image on the two text sections, and make the image larger.
- **Why:** *(add your note)*

## 2026-12-25 (Look and feel experiment)

Options were compared side by side on [palettes.html](palettes.html).

### 21. Compare before choosing
- **Decision:** view the same page in several color palettes side by side.
- **Why:** to see what works best for the portfolio.

### 22. Narrow the first palettes
- **Decision:** try a tiled background image on option D (Clean slate), and remove options B (Forest sage) and C (Night sky).
- **Why:** *(add your note)*

### 23. Try lavender and mauve
- **Decision:** add option E with a lavender tile, and option F with a plain `#c2b6c2` background.
- **Why:** *(add your note)*

### 24. Try "modern" designs
- **Decision:** ask for four designs with free choice of colors and elements: G (Minimal), H (Midnight glass), I (Soft bento), and J (Neo-brutalist).
- **Why:** *(add your note)*

### 25. Choose option E: Lavender
- **Decision:** move forward with the lavender tile and its matching colors, recorded in [design-system.md](design-system.md). The layout stays as it was.
- **Why:** *(add your note)*
- **Replaces:** the tan and terracotta colors used for the first About Me layout.

### 26. Larger text and wider line spacing
- **Decision:** raise body text and section headings from 13px to 16px, and line spacing from 1.25 to 1.5, after comparing both on [experimental.html](experimental.html).
- **Why:** to reduce eye strain when looking at the site.

### 27. Larger navbar links
- **Decision:** raise the navbar links from 12px to 14px.
- **Why:** *(add your note)*

### 28. Fade the background tile
- **Decision:** fade the lavender tile with a 65% wash of its background color, after comparing it with a flat color and a larger tile on [experimental.html](experimental.html).
- **Why:** the tiled pattern was too contrasting, and I want to reduce eye strain.

### 29. Fade the tile further
- **Decision:** add a second 65% wash over the tile (about 88% together).
- **Why:** *(add your note)*

### 30. Lighten the second wash
- **Decision:** replace the second 65% wash with a 15% wash (about 70% together), and compare it with a single 65% wash on [experimental.html](experimental.html).
- **Why:** *(add your note)*
- **Replaces:** decision 29.

### 31. Set the wash to 67.5%
- **Decision:** make the total coverage 67.5%, and compare it with 65% on [experimental.html](experimental.html).
- **Why:** *(add your note)*
- **Status:** confirmed. I like the 67.5% coverage.
- **Replaces:** decision 30.

### 32. About Me wording
- **Decision:** title the site "Muthuraman Sivakumar", shorten the closing line to "Thanks for visiting!", rename the "About Me" page to "About", and rename the "Who am I?" section to "About Myself".
- **Why:** *(add your note)*

### 33. Rename the first section
- **Decision:** change the "About Myself" heading to "Brief Intro".
- **Why:** *(add your note)*

### 34. About text and section names
- **Decision:** write my own intro, rename the sections to "Myself" and "Portfolio", and describe my work under "Portfolio" with a "here" link to My Work.
- **Why:** *(add your note)*

### 35. About photo
- **Decision:** use the outdoor photo, in a 320 x 320 box, after comparing two photos and several box sizes on [experimental.html](experimental.html).
- **Why:** I prefer the outdoor image.

### 36. Equal side margins
- **Decision:** move the About photo so its margin to the box matches the text's margin on the left.
- **Why:** *(add your note)*

### 37. Larger photo, text aligned to it
- **Decision:** enlarge the photo to 400 x 400, start "Myself" near the top of the photo and "Portfolio" at its halfway point, and move the text down by 7.5% (30px).
- **Why:** level with the top of the photo, the text looked too high.

### 38. Keep the photo on the right
- **Decision:** keep the text on the left and the photo on the right, after comparing with the two swapped.
- **Why:** *(add your note)*

### 39. Site title
- **Decision:** change the title to "Muthuraman Sivakumar's Full-Stack Portfolio", in the page header and the browser tab.
- **Why:** *(add your note)*

### 40. Choose the shorter title
- **Decision:** use "Muthuraman Sivakumar's Portfolio", after comparing four titles on [experimental.html](experimental.html).
- **Why:** I like it best.
- **Replaces:** decision 39.

### 41. Remove the closing line
- **Decision:** remove "Thanks for visiting!" from the About page.
- **Why:** *(add your note)*

### 42. Shorter intro
- **Decision:** remove "Hello!" from the start of the first paragraph.
- **Why:** *(add your note)*

### 43. Welcome heading in the text column
- **Decision:** go with version 9 on [experimental.html](experimental.html): "Welcome!" centered in the left column, more space below the navbar, and the text 6px below the top of the photo.
- **Why:** *(add your note)*

### 44. Space between the two sections
- **Decision:** keep "Myself" and "Portfolio" 30px apart, both beside the photo and stacked above it. "Welcome!" and "Portfolio" keep their places beside the photo.
- **Why:** *(add your note)*

### 45. Lower "Welcome!"
- **Decision:** move "Welcome!" down 6px (tried 10px first) beside the photo, leaving the sections in place.
- **Why:** *(add your note)*

### 46. Modern design with the Outfit font
- **Decision:** replace the boxed, Times New Roman layout with the modern draft (rounded card, pill navbar, large left-aligned "Welcome!", small capital section labels, sizes that grow in wide windows), using font F4, Outfit, from [experimental.html](experimental.html). Replaces the layout choices in entries 43-45 and the earlier fonts and borders.
- **Why:** the earlier version of the draft looked too generic without a distinct font. *(add your note)*

### 47. Back to the original design
- **Decision:** make the original (non-modern) design the live site again, replacing entry 46. Keep the modern design with Outfit for future experimentation, on the branch `design/modern-f4` and on [modern-preview.html](modern-preview.html).
- **Why:** *(add your note)*

### 48. Spacious design with a purple top strip
- **Decision:** make version 4b from [experimental.html](experimental.html) the live site: 18px body text, more space around everything, title and pill navbar on one purple strip with a dark line below, and a deeper off-white (`#ede7f0`). The previous design is saved on the branch `design/classic`.
- **Why:** *(add your note)*

### 49. Rounded corners
- **Decision:** make the rounded draft on [experimental.html](experimental.html) the live site: a 28px radius on the frame (including the purple strip) and on the photo.
- **Why:** *(add your note)*

## Still pending

- Finish the About Me loop and confirm it, so `page/about` can be merged into `main`.
- "My Work" and "Contact" page loops.

## Entry template

### N. Short title
- **Decision:**
- **Why:**
- **Replaces:** (if it changes an earlier decision)
