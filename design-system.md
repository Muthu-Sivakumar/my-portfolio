# Design System

The master style record. Every page loop reads this first. The values live in [src/styles/theme.css](src/styles/theme.css).

## Colors

| Use | Value |
|---|---|
| Page background | [lavender tile](public/images/background-tile-lavender.png) (100x100, repeated), faded by a 67.5% wash of `#ab9db1` |
| Content frame | `#f4f0f6` (pale lavender) |
| Navbar | `#cdbfd6` (lilac) |
| Text and borders | `#231a2b` (deep plum) |

The palette is "E: Lavender", chosen from the comparison page ([palettes.html](palettes.html)).

## Fonts

- Times New Roman, serif, everywhere.
- Site title 36px, page title 26px, body and section headings 16px, navbar 14px.
- Body line spacing 1.5.

## Layout

- One centered frame, up to 1044px wide, with a 1px border. It is centered horizontally. About Me is centered vertically, and every other page starts at the same top position.
- Inside the frame: title header, navbar, then page content.
- Navbar: equal-width cells divided by 1px lines. The current page is bold.
- Section headings: bold, italic, underlined.
- Images: 3px border. The About image is 400 x 400px, 35px from the right edge of the frame, matching the text on the left.
- About text beside the image: "Welcome!" centered at the top of the text column, then the sections in two equal rows, all 6px below the top of the image, with "Welcome!" a further 10px down when beside the image. "Myself" rests at the bottom of its row, 30px above "Portfolio" (the same gap as when stacked). Below 900px wide, the image stacks under the text.
- 35px of space between the navbar and the page content.

## Not decided yet

- Card styles (My Work loop).
