# Allowing

A bilingual, static releasing companion. Serve the directory with `python -m http.server 8000` and open the root page. No build step, analytics or backend.

- Practice offers a quick pause, guided release, CAP and help with stuckness.
- Explore covers goals, self-approval, attachment and aversion, everyday situations and other practices.
- Learn contains 28 short lessons with examples and direct links to exercises. The Six Steps are adapted from Lester Levenson's framework using three wants. Open **Methods and sources** in Learn for the readings behind each method. Labels distinguish adaptations of Larry Crane’s Release Technique, The Sedona Method and the Six Steps from Allowing’s own exercises. All prompts and narration are independently written.

## Privacy and sound

Typed content remains in the current page until the user explicitly saves a focus or note. Saved entries are unencrypted local storage in this browser profile. The bookmark view lets users reopen a focus or delete individual entries. The language preference is stored separately. Only authored prompts go to the browser's speech system, which can use system or network voices depending on device settings.

Six timed guides use speech synthesis with text fallback and optional locally generated wind. Keep the page active. Screen wake requests are best effort, and background playback is device dependent. Changing language restarts the guide.

## Maintenance

- `sessions.js` defines the guided screens and their choices. `practice.js` handles navigation, rendering and storage.
- `library.js` holds the lessons, topics, source labels and reading links. `audio.js` contains timed scripts and playback controls.
- Keep authored text pairs in English and Simplified Chinese separated by a vertical bar. User input is kept separate from these pairs.
- Bump asset query versions in `index.html` when deploying changed files.
- Run `python -m pip install playwright`, `python -m playwright install chromium`, then `python tests/flows.py`. Optionally set `CHROMIUM` to an existing Chromium executable. The tests use a temporary browser profile and local HTTP server. Speech cues are simulated, so check actual voice output on target phones.

