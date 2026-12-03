# Brief 04: Chrome Panel Audit

## Goal

Check the Chrome side panel add-on (`extension/`) for privacy, permissions, and whether Insert, Copy, Paste Bank and the install and update steps work as a teacher would expect. Report what is broken, risky or confusing.

## Context

- `AGENTS.md` (rules, especially Privacy), `README.md` section "Chrome Side Panel (Beta)".
- `extension/manifest.json`, `background.js`, `insert.js`, `sidepanel.html`, `sidepanel.js`, `sidepanel.css`, `content/focus-tracker.js`, `content/webapp-sync.js`.
- In the web app (`index.html`): `sendToPanel()` and the `#dlgPanel` dialog ("Get the Chrome Panel" at the bottom of the sidebar).
- `downloads/espanso-helper-chrome-panel.zip` and `tools/zip-extension.sh`.
- Sample bank: `MVP Espanso Comment Bank 2026-11-05.yaml`.
- Known and accepted: in the body of a Google Doc, Insert copies instead (direct insert is parked). Insert works in Google Docs comments (Mike tested). Triggers are deliberately not expanded by the panel (Espanso does that).

## Tasks

1. **Permissions:** list every permission and host permission in the manifest. Is each one needed? Is any broader than it has to be? Is anything missing for the features described in the README?
2. **Privacy:** confirm nothing is sent off the computer (no network requests, no remote code). Check what `webapp-sync.js` reads from the web page and what `Paste Bank` reads from the clipboard, and when.
3. **Insert:** load the extension (Load unpacked), open a page with an input, a textarea, a rich text box (`contenteditable`) and one inside an iframe on an allowed site (or a site added under Settings). Check Insert goes to the last box used, at the cursor, and that ⌘Z undoes it. Check the messages when no box was selected, when the site isn't allowed, and on a Chrome page such as `chrome://extensions`.
4. **Getting the bank in:** try Send to Chrome Panel in the web app then Paste Bank; ⌘V in the panel; Import .yml; a clipboard that holds ordinary text. Check that comments, programmes, criteria and favourites come through and nothing is lost.
5. **Install and update:** follow the steps in the web app dialog and the README exactly, from the zip. Is anything unclear for a non-programmer? Does updating (replace the folder's files, reload) keep favourites and settings?
6. **Panel use:** search, programme chips, favourites, keyboard use (⌘K, Enter, Escape, Tab), dark mode, very long comments, an empty bank. Note anything confusing or not in Title Case.
7. **Zip:** does `downloads/espanso-helper-chrome-panel.zip` match the current `extension/` folder and its version?

## Out of Scope

- Inserting into the Google Docs document body (parked).
- Publishing to the Chrome Web Store (Mike decided no).
- Windows and other browsers (Mac and Chrome only).
- Rewriting the code. Describe fixes in words.

## Tools Needed

Chrome (or Chromium) on a desktop, the repository, the sample `.yaml`. A Mac is best for the ⌘ shortcuts; say if you used something else.

## Output

`docs/review/report-04-chrome-panel.md`, using `report-template.md`.

## Done When

The report covers all 7 tasks (saying which you couldn't do and why), and the queue row says **Done (PR #n)**.
