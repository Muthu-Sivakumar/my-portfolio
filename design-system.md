# Design System

The master style record. Every page loop reads this first. The values live in [src/styles/theme.css](src/styles/theme.css).

## Colors

| Use | Value |
|---|---|
| Page background | [lavender tile](public/images/background-tile-lavender.png) (100x100, repeated), faded by a 67.5% wash of `#ab9db1` |
| Content card | `#f4f0f6` (pale lavender) |
| Navbar hover | `#cdbfd6` (lilac) |
| Text and current nav pill | `#231a2b` (deep plum) |
| Section labels | `#6b5a78` (muted plum) |

The palette is "E: Lavender", chosen from the comparison page ([palettes.html](palettes.html)).

## Fonts

- Outfit everywhere, hosted with the site ([public/fonts/outfit.woff2](public/fonts/outfit.woff2), SIL Open Font License).
- Sizes: "Welcome!" 52px (40px when stacked), page title 26px, body 17px, site title 18px, navbar 14px, section labels 12px.
- Body line spacing 1.65.

## Layout

- One centered card, up to 1044px wide, with 20px rounded corners and a soft shadow, no border. About is centered vertically, and every other page starts at the same top position.
- Wide windows: sizes above 1280x720 grow together, up to 1.6 times.
- Top row: the site title on the left and the navbar on the right. A faint line separates it from the page. Up to 700px wide, the navbar sits below the title.
- Navbar: pill links. The current page is filled with the text color; hover is lilac.
- Section labels: small, bold, spaced capitals in muted plum `#6b5a78`.
- Links: bold, underlined in the background color, darkening on hover.
- About image: 420px square, rounded corners, soft shadow, no border.
- About text sits left of the image, centered against its height: "Welcome!" left-aligned, then the two sections 28px apart. Up to 900px wide, the image stacks under the text.

## Not decided yet

- Card styles (My Work loop).
