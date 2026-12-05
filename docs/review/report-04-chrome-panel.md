# Report 04: Chrome Panel Audit (Moved to `mvpoirier/mvp-feedback`)

- **Model:** Gemini (Antigravity)
- **Effort or thinking level:** High
- **What I checked:** `main` at `f901d70` (including PR #23 `944c717`, *"Rename MVPraise to MVP Feedback and move it to its own repo"*). Checked the remaining Chrome add-on handoff in `index.html` (`#dlgPanel` lines 380–400, sidebar button lines 853–856, `zipAddFile()` lines 1627–1651, `loadShipped()` lines 1652–1682, `downloadMVPFeedback()` lines 1684–1706), `README.md` (lines 56–60), and `docs/handoff.md`.
- **What I couldn't check:** **Tasks 1, 2 (extension side), 3, 5 (install/reload in Chrome), 6, and 7 (zip contents vs `extension/`)** could not be run in this repo because PR #23 (`944c717`) removed `extension/`, `downloads/espanso-helper-chrome-panel.zip`, `tools/zip-extension.sh`, and `sendToPanel()` from `espanso-helper` and moved the Chrome extension (now **MVP Feedback**) to its own separate repository (`mvpoirier/mvp-feedback`), which is not mounted in this review workspace. Additionally, headless Chromium here cannot load Chrome side-panel extensions interactively or fetch `mvpoirier.github.io` live. All remaining Chrome-panel integration inside `espanso-helper` (Task 4's replacement: **Download MVP Feedback (.zip)** with embedded `seed-bank.json`, plus `#dlgPanel` install/update steps) was audited in full below.

## Findings

### 1. Offline or failed zip download shows a misleading alert claiming MVP Feedback downloaded without comments

- **Severity:** Should fix
- **Evidence:** `index.html:1686–1706` (`downloadMVPFeedback`). When `fetch(MVPF_ZIP)` throws (for example, offline, or when `index.html` is opened via `file://` and CORS blocks the cross-origin fetch), the `catch` block calls `plain()` (which clicks a direct `<a href="https://mvpoirier.github.io/mvp-feedback/downloads/mvp-feedback.zip" download>` link) and immediately pops up `alertBox("Couldn't put your comments inside the download, so MVP Feedback came without them...")`. If the user is offline, `plain()` also fails to download anything, so the message falsely states that MVP Feedback downloaded.
- **Suggested fix:** Check `navigator.onLine` (or tell the user honestly when offline that downloading MVP Feedback requires an internet connection, and when online that the fallback link was started without their comments).

### 2. `Get MVP Feedback for Chrome` is hidden in the sidebar when the bank is empty and there is no backup

- **Severity:** Should fix
- **Evidence:** `index.html:853–859` wraps the `"Get MVP Feedback for Chrome"` button inside `if (lib.comments.length || restore)`. If a teacher opens Espanso Helper offline for the first time (so `loadShipped()` cannot load the default bank) or clears their bank with no backup, the button disappears from the sidebar, even though `README.md:60` says *"click Get MVP Feedback for Chrome (bottom of the sidebar)"* and `downloadMVPFeedback()` already handles an empty bank gracefully (`:1689`).
- **Suggested fix:** Render `"Get MVP Feedback for Chrome"` unconditionally at the bottom of the sidebar, outside the `if (lib.comments.length || restore)` guard.

### 3. `downloadMVPFeedback()` silently drops `form:` matches (`replace: ""`) from `seed-bank.json`

- **Severity:** Should fix
- **Evidence:** `index.html:1688` filters `const real = lib.comments.filter(c => c.replace.trim())`. Any Espanso comment that uses `form:` instead of `replace:` (or has an empty `replace`) is omitted when building `MVP Feedback/seed-bank.json`, and the toast reports the smaller `real.length` count without explaining why some comments were left out.
- **Suggested fix:** Either include comments that carry `extra.form` (or note in the toast/dialog that form-only Espanso matches are not included in MVP Feedback).

### 4. `zipAddFile()` appends `MVP Feedback/seed-bank.json` without checking if an older entry of that name already exists in the upstream zip

- **Severity:** Idea
- **Evidence:** `index.html:1629–1651` appends a new local file header and central directory entry for `"MVP Feedback/seed-bank.json"`. The comment on `:1626` notes that the published zip has no `seed-bank.json`, so this works cleanly today; if a future release of `mvp-feedback.zip` ever accidentally ships with a `seed-bank.json`, macOS Archive Utility would produce a duplicate-entry conflict or overwrite silently.
- **Suggested fix:** Keep a check in `mvp-feedback`'s release script (or check central directory filenames in `zipAddFile`) to guarantee `mvp-feedback.zip` never contains a pre-existing `seed-bank.json`.

### 5. Brief 04 is superseded by the move to `mvpoirier/mvp-feedback`

- **Severity:** Idea
- **Evidence:** `docs/review/brief-04-chrome-panel.md` still references the deleted `extension/` folder, `sendToPanel()`, `Paste Bank`, and `downloads/espanso-helper-chrome-panel.zip`, all removed in PR #23 (`944c717`).
- **Suggested fix:** Move the extension audit (Tasks 1–3 and 5–7: manifest permissions, `insert.js`, `focus-tracker.js`, side panel UI, and zip contents) into `mvpoirier/mvp-feedback`'s review queue.

## Questions for the Builder

- Should the full Chrome extension audit (manifest permissions, Insert, dark mode, keyboard, and zip verification) be re-queued inside `mvpoirier/mvp-feedback`?

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed / Rejected / Needs Mike | |
| 2 | Confirmed / Rejected / Needs Mike | |
| 3 | Confirmed / Rejected / Needs Mike | |
| 4 | Confirmed / Rejected / Needs Mike | |
| 5 | Confirmed / Rejected / Needs Mike | |
