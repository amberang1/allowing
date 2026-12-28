# Allowing

An English-language companion for guided releasing. Serve this directory with `python -m http.server 8000` and open the root page. No build step, analytics or backend.

- **Practice** opens a short guide. Choose a situation, notice what stands out, then follow the suggested prompt. Repeat in place, check in or stop. The help dialog preserves the current question and typed text. A single daily suggestion changes with local time.
- **Library** contains longer exercises, 39 lessons, a workbook page guide and eight audio guides. Use **About this practice** inside a supported exercise to pin it to Library on this device.
- **Journal** groups goals, situations and gains. Existing local entries use the same storage key. Each entry can be deleted individually.

Choose **Open the door** on Practice for the illustrated steps. The **Play audio** button starts the two-minute guide. Direct links include `?practice=door` and `?practice=listen&guide=door`.

Older links still work. For example, `?practice=deep` opens Library, `?practice=saved` opens Journal and `?practice=morning` opens the morning exercise.

## Sources

Larry Crane’s Change Your Life Telecourse Workbook and The Abundance Course are the primary references for the workbook exercises. Page numbers count the PDF cover. Prompts, examples, suggested paths and audio scripts are independent adaptations. Receiving money extends the money worksheets. The payment exercise adapts the Check Exercise. Sedona Method exercises are labelled separately.

The optional **Practise with Larry Crane** section in Guided audio opens with timestamped Bilibili community uploads for Open the door, Enter CAP and Release from CAP. The same links appear in those players, with related Release Technique YouTube clips under **About this guide**. Use `?practice=listen&videos=larry` to open the list directly. Each audio player shows a related passage or video. The links describe related subject matter and do not imply that the app’s scripts are transcripts. The tabs open externally and pause active playback. No video player or tracking script is embedded.

## Privacy and sound

The guide branches on button selections. Goal chart rows, actions and worksheet reactions stay in the current session. Only explicitly saved goals, situations and notes go to the journal. These entries are unencrypted in this browser profile. Pinned practice IDs are stored separately.

Each of the eight guides uses its own prerecorded English narration generated for Allowing. The player requests the selected AAC file only. Prompts follow the file’s playback position. With narration unchecked, the same prompts follow a local timer. Keep the script, cue times and audio file in sync. A failed recording offers a retry or a direct link to that guide. Each guide also has optional locally generated wind. Keep the page active. Screen wake requests are best effort and background playback varies by device.

Link to a guide using `?practice=listen&guide=morning` or replace `morning` with the filename excluding the extension. The original `guide=door` link still works.

## Maintenance

- `practice.js` handles the short guide, navigation, rendering and storage. `sessions.js` defines the longer guided paths.
- `library.js` holds lessons, topics, source labels and reading links. `workbook.js` defines worksheets, references and additional lessons. `audio.js` provides timed scripts and playback controls.
- Existing paired strings keep the English text before the vertical bar. The interface uses only English. Always escape user text separately.
- Bump asset query versions in `index.html` and `feelings.html` when deploying changes.
- Run `python -m pip install playwright`, `python -m playwright install chromium`, then `python tests/flows.py`. Optionally set `CHROMIUM` to an existing Chromium executable. The tests use a temporary browser profile and a local HTTP server. The tests play all eight AAC files with device speech disabled. Check actual voice output on target phones.
