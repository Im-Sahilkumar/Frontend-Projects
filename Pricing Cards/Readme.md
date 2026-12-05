# CloudHost Pricing Cards

A responsive three-tier SaaS pricing comparison component built purely with HTML and CSS. This project practices Flexbox equal-height card alignment, CSS box-model spacing (`gap` and `padding`), typography hierarchy, and accessible hover/focus interaction states without using JavaScript.

## Features

- **Three Subscription Tiers:** Side-by-side comparison of **Starter** (₹299/mo), **Growth** (₹799/mo), and **Scale** (₹1,899/mo) plans.
- **Highlighted Recommended Plan:** Emphasizes the middle **Growth** tier using `transform: scale(1.03)`, a distinct teal border, elevated shadow, and an absolutely positioned `Most Popular` badge.
- **Equal-Height Cards & Bottom-Aligned CTAs:** Uses `align-items: stretch` on the Flexbox row and `margin-top: auto` on buttons so all action links align horizontally despite differing feature list lengths.
- **Accessible Interaction States:** Distinct `:hover` and `:focus-visible` states combining background color transitions, drop shadows, subtle vertical lift, and keyboard focus outlines.
- **Responsive Layout:** Stacks cleanly into a single centered column on screens below `860px`.

## Tech Stack

- **HTML5:** Semantic `<main>`, `<header>`, `<section>`, and `<article>` elements (`index.html`).
- **CSS3:** Flexbox row/column layouts, box-model spacing with `gap` and `padding`, pseudo-element checkmarks (`::before`), and media queries (`style.css`).

## Project Structure

```text
Pricing-Cards/
├── index.html
├── style.css
└── README.md