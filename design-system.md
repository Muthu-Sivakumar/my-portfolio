# Design System

The master style record. Every page loop reads this first. The values live in [src/styles/theme.css](src/styles/theme.css).

## Colors

| Use | Value |
|---|---|
| Page background | [lavender tile](public/images/background-tile-lavender.png) (100x100, repeated), faded by a 67.5% wash of `#ab9db1` |
| Content frame | `#ede7f0` (lavender off-white) |
| Top strip | `#cdbfd6` (lilac) |
| Text and borders | `#231a2b` (deep plum) |

The palette is "E: Lavender", chosen from the comparison page ([palettes.html](palettes.html)).

## Fonts

- Times New Roman, serif, everywhere.
- Site title 24px, page title 26px, section headings 16px, navbar 16px, body 18px.
- Body line spacing 1.65.

## Layout

- One centered frame, up to 1140px wide, with a 1px border and 28px rounded corners. It is centered horizontally. About is centered vertically, and every other page starts at the same top position.
- Top strip: the site title on the left and the navbar on the right, on lilac, with a 1px dark line below. Up to 700px wide, the title sits above the navbar.
- Navbar: pill links. The current page is filled with the text color; hover is off-white.
- Page padding: 56px top and sides, 48px bottom (40px and 32px up to 900px wide).
- Section headings: bold, italic, underlined.
- Images: 3px border and 28px rounded corners. The About image is 460 x 460px.
- About text beside the image: "Welcome!" centered at the top of the text column, then the two sections. Up to 1000px wide, the image stacks under the text.

## Not decided yet

- Card styles (My Work loop). Built with placeholders, awaiting review:
  - 300px wide, 3px border, 22px rounded corners; rows wrap and are centered, 48px between cards and 32px between rows.
  - 32px between the "My Work" title and the first row.
  - Top strip lilac (`#cdbfd6`): title at the left, status at the right. Green dot (`#2e9e4f`) "Live", light blue dot (`#8fd0f5`) "In progress", no dot "Completed".
  - Media 4:3, with a see-through circle holding the play or pause symbol. No other hover effect.
  - Description box white, up to six tags as outlined pills, centered, on two rows.
  - Below the card: dates, a filled "Live site" button, then "Source code" and "How I built it" links.
  - Title 15px, status 12px, description 14px, tags 12px (11px with tighter spacing up to 700px wide), dates 13px, links 14px.
