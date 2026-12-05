# Testimonial Cards

A responsive collection of four distinct testimonial card layouts built purely with HTML and CSS. This project focuses on CSS positioning techniques, asymmetric grid layouts, and pseudo-element styling without using JavaScript or external CSS frameworks.

## Card Layouts Included

1. **Dark Floating-Badge Card:** High-contrast dark card featuring an absolutely positioned quotation badge (`top: -14px`) overlapping the top border.
2. **Speech Bubble Card:** Clean bordered quote box with a rotated 45-degree CSS pointer (`::after`) linking to an external author profile row.
3. **Left-Accent Rating Card:** Light testimonial card highlighted with a thick left accent border and a 5-star rating header.
4. **Full-Width Featured Card:** Horizontal split layout combining a square portrait with an overlapping centered `Verified` pill badge and company tag.

## Tech Stack

- **HTML5:** Semantic `<main>`, `<header>`, `<section>`, and `<article>` elements (`index.html`).
- **CSS3:** Asymmetric CSS Grid (`1.2fr 1fr`), Flexbox alignment, absolute positioning, `::after` pseudo-elements, and mobile media queries (`style.css`).

## Project Structure

```text
Testimonial-Cards/
├── index.html
├── style.css
└── README.md