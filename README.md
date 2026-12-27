# Allowing

A bilingual, static releasing companion. Serve the directory with `python -m http.server 8000` and open the root page. No build step, analytics or backend.

- Daily offers quick and guided release, morning preview, a daytime pause, evening review and a gains journal.
- Go deeper includes CAP, the three wants, attachment and aversion, and exercises on pride, judgement and habits.
- Life covers goals and action lists, conversations, tasks, money and everyday situations.
- Study contains 39 lessons and a workbook page guide. The primary sources for the new exercises are Larry Crane’s Change Your Life Telecourse Workbook and The Abundance Course. References use PDF pages including the cover. Prompts, examples, navigation and narration are independent adaptations. Receiving money extends the money worksheets. The payment exercise adapts the Check Exercise. Sedona Method exercises are labelled separately.
- The existing explore and learn URLs still open Life and Study. Try `?practice=morning`, `?practice=deep`, `?practice=conversation` or `?practice=journal`.

## Privacy and sound

Goal chart rows, actions and worksheet reactions are temporary. Typed content remains in the current page until the user explicitly saves a focus or note. Saved entries are unencrypted local storage in this browser profile. The bookmark view lets users reopen a focus or delete individual entries. The language preference is stored separately. Only authored prompts go to the browser's speech system, which can use system or network voices depending on device settings.

Eight timed guides use speech synthesis with text fallback and optional locally generated wind. Keep the page active. Screen wake requests are best effort, and background playback is device dependent. Changing language restarts the guide.

## Maintenance

- `sessions.js` defines the guided screens and their choices. `practice.js` handles navigation, rendering and storage.
- `library.js` holds the lessons, topics, source labels and reading links. `workbook.js` defines the new exercises, page references and lessons. `audio.js` contains timed scripts and playback controls.
- Keep authored text pairs in English and Simplified Chinese separated by a vertical bar. User input is kept separate from these pairs.
- Bump asset query versions in `index.html` when deploying changed files.
- Run `python -m pip install playwright`, `python -m playwright install chromium`, then `python tests/flows.py`. Optionally set `CHROMIUM` to an existing Chromium executable. The tests use a temporary browser profile and local HTTP server. Speech cues are simulated, so check actual voice output on target phones.

