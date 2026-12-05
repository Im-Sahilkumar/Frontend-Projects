# GlobalRate — Currency Converter

A responsive currency converter web application built with HTML, CSS, and vanilla JavaScript. It fetches live exchange rates and country flags from public APIs to convert amounts across global currencies in real time.

## Features

- **Multi-Currency Support:** Populates source and target currency dropdowns dynamically with country flags, currency codes, and full currency names (defaulting to USD → INR).
- **Live Exchange Rates:** Fetches up-to-date conversion rates on load, currency switch, or `Enter` key press, and recalculates instantly as you type.
- **One-Click Currency Swap:** Swap source and target currencies along with their flags and rates with a single click.
- **Light & Dark Theme:** Includes a persistent theme toggle saved in `localStorage`.
- **Responsive Design:** Clean card-based layout styled with CSS variables and Plus Jakarta Sans typography.

## APIs Used

- **Exchange Rates:** `@fawazahmed0/currency-api` via jsDelivr CDN
- **Country Flags & Currency Metadata:** REST Countries API (`restcountries.com/v3.1/all`)

## Tech Stack

- **HTML5:** Semantic card layout, custom dropdown markup, and inline SVG icons (`index.html`).
- **CSS3:** Custom CSS variables for light/dark theming, Flexbox layout, and keyframe transitions (`style.css`).
- **JavaScript (ES6):** Async API fetching, custom dropdown state handling, live input calculation, and `localStorage` theme persistence (`script.js`).

## Project Structure

```text
Currency-Converter/
├── index.html
├── style.css
├── script.js
└── README.md