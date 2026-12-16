# Lemoria — Design System (Master)

Source of truth for every page. Implemented in `src/site/site.css` (tokens on `.ls`).

## Concept
Warm, human accounting. A **paperwork motif** runs through the site: a receipt (hero), file folders
(services), postage stamps (process), a desk calculator (time calculator) and pinned notes (reviews).
Use these instead of generic stock-photo sections.

## Logo
Official logo from `lemoria-website/src/components/Logo.jsx`, copied to `src/site/BrandLogo.jsx`.
Gold triangle mark + "LEMORIA" (Cormorant Garamond) + "BEYOND NUMBERS" (Montserrat Light).
- Always place it on **forest green** (`tone="original"`): header and footer are forest for this reason.
- Do not put the logo on cream or white; the pale gold loses contrast.
- Responsive size (`--lh`): 42px desktop → 38px laptop/tablet → 32px phone → 28px small phone.

## Colour tokens (contrast-checked, WCAG AA)
| Token | Hex | Use |
|---|---|---|
| cream | #fbf6ee | page background |
| cream-2 | #f4ecdf | soft section background |
| forest | #1f3d2f | headings, dark panels, primary nav state |
| forest-2 | #2c5440 | secondary dark |
| clay-ink | #b5502a | **buttons and accent text** (5.07:1 vs white) |
| clay | #e07a4f | **decoration only**: fails as a text/button colour (2.97:1) |
| butter | #f3d58a | highlights, sticky notes, secondary CTA on dark |
| sage | #c9d8c5 | chips, icon tiles |
| peach | #f8dccb | soft card tone |
| muted | #5e584e | body text on cream (6.55:1) |

## Typography
- Headings: **Bricolage Grotesque** 700–800, tight tracking (-0.025em)
- Body: **Figtree** 17px / 1.6
- Receipts, labels, numbers: **IBM Plex Mono** 500–600

## UX rules
- Touch targets ≥ 44px (buttons 48–56px)
- Visible focus ring: 3px clay-ink
- Every form field has a visible label; errors appear beside the field
- Hero topic choice pre-fills the contact form (one connected journey)
- Sticky nav with scroll-spy; mobile bottom bar (Call / Book) appears after scrolling
- Honour `prefers-reduced-motion`
- No emoji as icons; SVG icons only

## Placeholders to replace
Contact details, stats, testimonial names and the three extra services in `src/content.js`.

## Laptop fit rule
On laptops (width ≥ 1081px) every section must fit in one screen below the sticky header.
Tested browser viewports: 1920×952, 1718×690, 1536×730, 1440×900, 1440×789, 1366×768, 1366×657.
- Height tiers in `site.css`: ≤1000px, ≤920px, ≤820px/800px tighten spacing only moderately.
- Below 760px tall, `main` scales proportionally with `zoom` (0.94 / 0.88 / 0.84) instead of squeezing spacing.
- Phones and tablets scroll naturally; content must still never overflow its section (no sideways scroll).
- QA scripts (axe-core, responsive, functional, fit) live outside the repo in the session scratchpad.

## Section framing rule (client feedback)
Do not box every section. Boxes are only for interactive tools:
- **Boxed:** tax calculator (`#tax`), contact form (`#contact`), and small cards inside sections.
- **Open on the page:** Services, What we do, How it works, About, Numbers, FAQ, separated by space and a fine
  gradient divider line where two open sections meet.
- **Full-width colour bands (edge to edge, no rounded box):** Who we help (cream), Reviews (forest).
