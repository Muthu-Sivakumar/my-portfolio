# Design System

The master style record. Every page loop reads this first. The values live in [src/styles/theme.css](src/styles/theme.css).

## Colors

| Use | Value |
|---|---|
| Page background | [lavender tile](public/images/background-tile-lavender.png) (100x100, repeated), faded by a 67.5% wash of `#ab9db1` |
| Content frame | `#ede7f0` (lavender off-white) |
| Top strip | `#cdbfd6` (lilac) |
| Text and borders | `#231a2b` (deep plum) |

The palette is "E: Lavender".

## Fonts

- Times New Roman, serif, everywhere.
- Site title 24px, page title 26px, section headings 16px, navbar 16px, body 18px.
- Body line spacing 1.65.

## Layout

- One centered frame, up to 1140px wide, with a 1px border and 28px rounded corners. It is centered horizontally. About is centered vertically, and every other page starts at the same top position.
- Top strip: the site title on the left and the navbar on the right, on lilac, with a 1px dark line below. Up to 800px wide, the title sits above the navbar, both centered, so it stays on one line down to phone widths, where it wraps centered. Up to 700px, the navbar tabs sit closer.
- Navbar: pill links. The current page is filled with the text color; hover is off-white.
- Page padding: 56px top and sides, 48px bottom (40px and 32px up to 900px wide, 16px sides up to 700px).
- Section headings: bold, italic, underlined.
- Images: 3px border and 28px rounded corners. The About image is 460 x 460px.
- About text beside the image: "Welcome!" centered at the top of the text column, then the two sections. Up to 1000px wide, the image stacks under the text.

## Contact

- LinkedIn, GitHub and X icons (30px, 24px up to 600px wide) in a centered row, with bold names below.
- Under them, the email address in a box (`#ddd3e3`, 1px border, 8px radius) with a copy button. Copying shows a green check mark and "Copied!" for 2 seconds, without changing the page's size.
- Icons: Bootstrap Icons and GitHub Octicons, MIT; notices in [public/licenses/icons.txt](public/licenses/icons.txt).

## Not decided yet

- Card styles (My Work loop). Built with placeholders, awaiting review:
  - 300px wide, 3px border, 22px rounded corners; rows wrap and are centered, 48px between cards and 32px between rows.
  - 32px between the "Full-Stack Projects" heading and the first row.
  - Above the card: the project title in bold 17px, then the numeric dates in brackets at 16px.
  - Top strip lilac (`#cdbfd6`): the "Live site", "Source code" and "Writeup" links, with equal gaps between and around them. Without a live site, its place reads "Link N/A", underlined, not bold, in muted `#4f4457`. Any other missing link leaves its place blank.
  - Media 4:3, with a see-through circle holding the play or pause symbol. No other hover effect.
  - Description box muted lavender (`#ddd3e3`).
  - Below the card: up to six tags as outlined pills, centered, on two rows.
  - Links 15px (14px up to 700px wide, 12px up to 340px), description 15px, tags 13px.
  - When the title and dates don't fit on one line, the dates wrap as a whole to a centered second line.
