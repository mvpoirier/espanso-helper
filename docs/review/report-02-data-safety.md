# Report 02: Data Safety Playtest

- **Model:** Gemini (Antigravity)
- **Effort or thinking level:** High
- **What I checked:** `index.html` (commit `f376ac8`, `main`), `MVP Espanso Comment Bank 2026-11-05.yaml`, and synthetic test files (`empty.yml`, `not-yaml.yml`, `no-matches.yml`, `null-match.yml`, `syntax-error.yml`, and a 5,000-comment file). Tested in headless Google Chrome (`Chrome/158.0.8127.36`) served over local HTTP, including multi-tab sessions, page reloads, and simulated `QuotaExceededError`.
- **What I couldn't check:** Safari (macOS Safari is not available on this Linux VM) and clicking through the native OS file picker for Chrome's File System Access API (`showOpenFilePicker` / `Save over`), which cannot be driven interactively in headless Chrome; `Save over` behavior (`index.html:753-761, 853-858`) was audited from code instead.

## Task Results Summary (`Chrome/158.0.8127.36`)

1. **Import, edit, reload:** Imported the 62-comment sample file, added `\reload1`, and reloaded. All **63** comments and the `"Changes not yet exported"` status survived in `localStorage`. However, `undoStack` dropped to `0` and `fileHandle` (for Chrome/Edge **Save over**) does not survive reloads.
2. **Start Over, Clear Samples, delete, undo/redo:** Deleting 3 comments, undoing 2, redoing 1, and undoing **Start Over** / **Clear Samples** all worked cleanly within one session with no duplicates (`63 → 60 → 62 → 61 → 0 → 61`; samples `8 → 0 → 8`). **Risk:** **Start Over** immediately writes `[]` to `localStorage`, while undo history is in-memory only — reloading or closing the tab after **Start Over** makes the loss permanent.
3. **Two tabs editing:** Opened Tab 1 and Tab 2 with the same bank, added `\tab1` in Tab 1, then added `\tab2` in Tab 2, and reloaded. **Tab 1's edit (`\tab1`) was silently lost** (`hasTab1: false, hasTab2: true`), with zero warning.
4. **Importing a second file:** Shows the Import dialog with **Add to my bank** and **Replace my bank** (good), and is undoable in the same session, but **Replace my bank** is styled as the primary button (default submit) with no extra warning when unexported edits exist.
5. **Bad files & huge file (5,000 comments):**
   - `empty.yml` (`""`) and `no-matches.yml` (`title: Hello`) produced **no error** and offered to **Replace my bank** with 0 comments (Finding 2).
   - `not-yaml.yml` (plain text) showed a clear error and left the bank untouched.
   - `null-match.yml` (`matches:\n  -`) showed a raw JS `TypeError` (`Cannot read properties of null (reading 'triggers')`), bank untouched.
   - `syntax-error.yml` showed js-yaml's parser error with line pointer, bank untouched.
   - `huge5000.yml` (5,000 comments): parsed in `102 ms`, stored `1.04 MB` in `localStorage`, and froze the UI for **`2,002 ms`** rendering 5,000 DOM cards at once.
6. **Storage failure (`QuotaExceededError`):** Simulated by making `Storage.prototype.setItem` throw `QuotaExceededError`. **Silent failure** — zero alert, zero toast, zero status warning (`saveFailedSilently: true`) while the new comment appeared saved in memory.
7. **Save Over (`index.html:853-858`):** Audited from code: writes `yaml` via `fileHandle.createWritable()`, catches write failures (e.g. moved/deleted file or revoked permission) and advises `"Use Download instead"`, but does not check whether the file was modified externally since import, so it silently overwrites outside changes.
8. **Browser console:** **0 uncaught JavaScript errors** across all tests.

## Findings

### 1. Storage failures (full, blocked, or Safari Private Mode) are swallowed silently

- **Severity:** Must fix
- **Evidence:** `index.html:321`: `try { localStorage.setItem(STORE_KEY, JSON.stringify(lib)); } catch(e){}`. Verified in Chrome `158.0.8127.36`: when `setItem` threw `QuotaExceededError` while adding `\quota1`, no alert or banner appeared, the comment showed in the list as normal, and `#status` stayed `"Changes not yet exported"`. Closing or reloading the tab would lose every edit made after storage failed.
- **Suggested fix:** Catch storage errors in `save()`, set a visible warning banner (e.g. `"Browser storage is full or blocked — export your file now so you don't lose changes"`), and show a toast so the teacher immediately knows autosave failed.

### 2. Editing in two open tabs silently overwrites one tab's work

- **Severity:** Must fix
- **Evidence:** `index.html:319-329` has no `window.addEventListener("storage", ...)` listener and writes the full `lib` object blindly on every edit. Verified in Chrome `158.0.8127.36`: opening two tabs, adding `\tab1` in Tab 1, then adding `\tab2` in Tab 2, permanently erased `\tab1` with no notice to the teacher.
- **Suggested fix:** Listen for the browser's `storage` event on `STORE_KEY`. When another tab saves changes, either reload the updated bank automatically (if no edit dialog is open) or show a prominent banner warning `"This bank was updated in another tab — reload before editing to avoid overwriting changes."`

### 3. Empty files and YAML files without a `matches:` section do not error and let the user wipe their bank with 0 comments

- **Severity:** Must fix
- **Evidence:** `index.html:335-337`: `const doc = jsyaml.load(text) || {};` followed by `const matches = Array.isArray(doc.matches) ? doc.matches : [];`. Verified in Chrome `158.0.8127.36`: importing `empty.yml` or `no-matches.yml` (`title: Hello\nauthor: Mike`) did **not** trigger an error; instead it opened the Import dialog saying `"Found 0 comments... I sorted all 0 into a programme and criterion"` with **Replace my bank** highlighted as the primary action.
- **Suggested fix:** Reject empty files and require `Array.isArray(doc.matches)` (throwing `"This file has no 'matches:' list of Espanso comments."`), and if `doc.matches.length === 0`, warn the user instead of offering **Replace my bank**.

### 4. Undo history is lost on page reload, making an accidental reload after "Start over" permanent

- **Severity:** Must fix
- **Evidence:** `index.html:271, 306-316`. `undoStack` lives only in RAM, while `startOver()` immediately overwrites `localStorage` with `comments: []` (`:314`). Verified in Chrome `158.0.8127.36`: after reload, `undoStack.length === 0`. If a teacher hits **Start over** and refreshes or accidentally closes the tab, their entire bank is unrecoverable unless previously exported.
- **Suggested fix:** Either keep the last backup snapshot in a separate `localStorage` key (e.g. `commentBank.v1.lastBackup`) before destructive actions (**Start over** and **Replace my bank**) with a `"Restore previous bank"` link on the empty screen, or persist the last few undo steps in `sessionStorage`/`localStorage`.

### 5. "Save over" silently overwrites external edits and disappears after a page reload

- **Severity:** Should fix
- **Evidence:** `index.html:247, 756-758, 853-858`. `fileHandle` is stored only in memory (lost on reload), and `Save over` calls `fileHandle.createWritable()` without comparing `file.lastModified` (or content hash) against the file as imported. If a teacher edited their `.yml` in a text editor or synced it via iCloud/Dropbox while Espanso Helper was open, clicking **Save over** silently clobbers those external edits.
- **Suggested fix:** Record `(await fileHandle.getFile()).lastModified` on import and after each save; before writing in **Save over**, re-read `lastModified` and ask for confirmation if the file changed on disk since it was opened.

### 6. No warning when closing the tab with unexported edits, and "Replace my bank" is the default primary button on re-import

- **Severity:** Should fix
- **Evidence:** `index.html:214-216` makes **Replace my bank** `.btn.primary` even when `lib.comments.length > 0` and `lib.dirty === true`. Also there is no `beforeunload` warning when `lib.dirty` is true (though `localStorage` normally preserves edits, a teacher who hasn't exported yet — especially if storage fails or in a private window — gets zero reminder before closing).
- **Suggested fix:** When importing into a non-empty bank, make **Add to my bank** the primary button (or make neither primary so the teacher consciously picks), and warn clearly if `lib.dirty` is true before replacing. Consider a `beforeunload` prompt whenever `localStorage` save has failed.

### 7. Null entries in `matches:` throw a raw JavaScript `TypeError` instead of a plain-language message

- **Severity:** Should fix
- **Evidence:** `index.html:349-350`. Importing `matches:\n  -\n` (`null-match.yml`) alerted `"null-match.yml: Cannot read properties of null (reading 'triggers')"`.
- **Suggested fix:** Skip or report non-object entries in `doc.matches` with a plain-language message (e.g. `"Entry #1 in matches is empty and was skipped"`).

### 8. Large banks (5,000 comments) stall the browser for ~2 seconds on render and use ~1 MB per undo snapshot

- **Severity:** Idea
- **Evidence:** Tested in Chrome `158.0.8127.36` with 5,000 comments: parsing took `102 ms`, `localStorage` used `1.04 MB`, and rendering all 5,000 `.card` elements at once blocked the UI for `2,002 ms` on every search/filter/edit.
- **Suggested fix:** Render cards in pages or batches (e.g. first 100 comments with a "Show more" button) and cap `HISTORY_LIMIT` dynamically when a bank exceeds ~1,000 comments.

## Questions for the Builder

- Should `Save over` persist `fileHandle` in IndexedDB across reloads (supported in Chrome/Edge), or is requiring a fresh import after reload preferred for simplicity?
- If two tabs are open, would you prefer automatic live sync via the `storage` event, or a simple "Reload from other tab" warning banner?

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed / Rejected / Needs Mike | |
| 2 | Confirmed / Rejected / Needs Mike | |
| 3 | Confirmed / Rejected / Needs Mike | |
| 4 | Confirmed / Rejected / Needs Mike | |
| 5 | Confirmed / Rejected / Needs Mike | |
| 6 | Confirmed / Rejected / Needs Mike | |
| 7 | Confirmed / Rejected / Needs Mike | |
| 8 | Confirmed / Rejected / Needs Mike | |
