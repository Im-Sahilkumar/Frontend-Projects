# 3D Weather Forecast

A zero-build, interactive 3D weather forecast dashboard built with plain `index.html`, `style.css`, `script.js`, and a single Three.js CDN `<script>` tag. Double-click `index.html` to run directly in any modern browser—no React, Vite, Node.js, or build tools required.

## Features

- **Dynamic 3D Atmospheric Scenes (Three.js):**
  - **Sunny / Clear:** Glowing rotating 3D solar sphere with custom plasma shader, tilted volumetric light rings, and floating golden dust particles.
  - **Raining / Thunderstorms:** Layered 3D storm clouds, diagonal falling rain streaks, and lightning flashes with dynamic point-light illumination.
  - **Cloudy / Foggy:** Multi-depth drifting 3D cloud clusters with cursor-tracked parallax and soft mist layers.
  - **Night Mode:** Twinkling 3D starfield and illuminated 3D crescent moon with atmospheric halo.
- **Core Weather Dashboard:**
  - City, state, or country search (submit button or `Enter`) plus featured location chips.
  - Automatic geolocation detection on load with smooth fallback to **New Delhi / Noida**.
  - Current temperature with animated counter and instant **`°C` / `°F`** toggle.
  - Wind speed & compass direction indicator, precipitation probability, Feels Like temperature, Humidity, UV Index, and Sunrise / Sunset times.
- **Continuous 48-Hour Timeline:**
  - Horizontally scrollable & draggable timeline covering the **previous 24 hours** and **next 24 hours**, anchored around a highlighted **`Now`** badge with quick jump controls.
- **Frosted Glassmorphism & 3D Tilt:**
  - Mouse-tracked 3D perspective tilt (`perspective(1000px)`) with specular glare on the hero card and hourly cards, staggered fade-ins, spinning refresh control with `"Last updated"` timestamp, and a skeleton shimmer loader.
- **Built-in Demo Fallback Mode:**
  - Works out of the box even without an API key or while offline, synthesizing consistent 48-hour timelines for any searched city.

## Adding Your Visual Crossing API Key

1. Get a free API key from [Visual Crossing Weather](https://www.visualcrossing.com/weather-api).
2. Open `script.js` and replace the placeholder on line 1:

   ```js
   const API_KEY = "YOUR_API_KEY_HERE";
   ```

   with your actual Visual Crossing key:

   ```js
   const API_KEY = "YOUR_ACTUAL_KEY";
   ```

3. Save the file and reload `index.html`. The header badge automatically switches from **Demo Mode** to **Live API**.

## How to Run

1. Open the `Weather-App-3D/` folder.
2. Double-click `index.html` (or drag it into Chrome, Edge, Firefox, or Safari).
3. Allow location access when prompted to see your local forecast, or deny/skip to view **New Delhi / Noida** and search any city worldwide.

## Project Files

```text
Weather-App-3D/
├── index.html
├── style.css
├── script.js
└── README.md
```
