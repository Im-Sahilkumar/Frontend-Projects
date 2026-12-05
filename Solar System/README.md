# Interactive 3D Solar System Explorer

An interactive 3D Solar System showcase built purely with HTML and CSS—without any JavaScript or WebGL libraries. Users can switch between Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune, and Pluto to explore orbital paths, rotating planet textures, and detailed astronomical facts.

## Features

- **Pure CSS 3D Scene:** Uses CSS `perspective`, `preserve-3d`, and Z-axis layering (`translateZ`) to create depth across all nine celestial bodies.
- **No-JavaScript Navigation:** Uses hidden radio inputs (`<input type="radio">`) paired with `:checked` selectors to switch camera focus between planets and open their detail panels.
- **Planet & Moon Orbits:** Includes rotating surface textures (`@keyframes`) and dashed orbital trajectory rings for major moons.
- **Planet Info Panels:** Slide-out reading panels covering distance from the Sun (in AU), surface details, discovery history, and fun facts for each planet.

## Tech Stack

- **HTML5:** Radio input controls, sidebar navigation labels, and planet info panels (`index.html`).
- **CSS3:** 3D transforms, keyframe animations, custom scrollbars, and `:checked` state transitions (`style.css`).

## Project Structure

```text
Our-Solar-System/
├── index.html
├── style.css
└── README.md