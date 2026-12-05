# JARVIS Voice Assistant

A browser-based voice assistant built with HTML, CSS, and vanilla JavaScript using the Web Speech API (`SpeechRecognition` and `SpeechSynthesis`). It listens to English and Hindi voice commands, displays a live chat log, and responds with spoken audio.

## Features

- **Voice Recognition & Speech Synthesis:** Uses `webkitSpeechRecognition` / `SpeechRecognition` to capture voice input and `speechSynthesis` to reply in English (`en-US`) or Hindi (`hi-IN`).
- **Bilingual Commands:** Understands both English and Hindi triggers (such as `"What's the time"` / `"Time bata"` and `"Open YouTube"` / `"YouTube khol"`).
- **Spacebar Shortcut:** Start or stop listening by clicking the microphone button or pressing the `Space` key.
- **Live Conversation Log:** Displays spoken user commands and JARVIS responses in a scrollable chat panel with status indicators and error handling.
- **Responsive Neon Interface:** Styled with Orbitron and Rajdhani fonts, glowing animations, and mobile-friendly breakpoints.

## Supported Voice Commands

- **Greeting:** `"Hello JARVIS"` / `"Hi JARVIS"` / `"Hey JARVIS"`
- **Current Time:** `"What's the time"` / `"Time bata"`
- **Open YouTube:** `"Open YouTube"` / `"YouTube khol"`
- **Open Google:** `"Open Google"` / `"Search kar"`
- **Stop Listening:** `"Stop"` / `"Band"`

## Tech Stack

- **HTML5:** Layout structure, microphone button, chat output container, and command guide (`index.html`).
- **CSS3:** Dark neon theme, backdrop blur, keyframe pulse/glow animations, and responsive media queries (`style.css`).
- **JavaScript (ES6):** Web Speech API integration, command parser, DOM updates, and keyboard event listeners (`script.js`).

## Project Structure

```text
Jarvis_Assistant/
├── index.html
├── style.css
├── script.js
└── README.md