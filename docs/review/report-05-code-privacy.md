# Report 05: Web App Code and Privacy Review

- **Model:** Gemini (Antigravity)
- **Effort or thinking level:** High
- **What I checked:** `index.html` (`f901d70`, `main`), `feedback-core.js`, `myp-starter.js`, `task-rubrics.js`, `manifest.webmanifest`, `README.md`, `docs/review/check-01-03.md`, and `MVP Espanso Comment Bank 2026-11-05.yaml`. Tested live in headless Chromium (Playwright) served locally over HTTP at `1440 × 900` (Light and Dark `prefers-color-scheme`) and `390 × 844`, including crafted XSS YAML imports, malformed `# comment-bank-meta:` payloads, Save as PDF DOM output, Reorder Programmes round-trip, Start Over + Undo, network request inspection, keyboard/dialog semantics, and WCAG 2.1 contrast calculation.
- **What I couldn't check:** Actual Espanso binary loading on macOS (checked exported `.yml` syntax via `js-yaml` 4.1.0 and against Espanso match-file grammar instead) and live Safari print-preview rendering (checked Chrome print DOM and `@page` CSS). Note also that **Send to Chrome Panel** (Task 5) was replaced in PR #23 (`944c717`) by **Download MVP Feedback (.zip)**, which was reviewed in its place (alongside clipboard fallback in `copyText()`).

## Task-by-Task Summary

1. **Imported text / XSS:** **Pass for XSS, 1 crash bug on malformed metadata.** Every imported string (comment text, triggers, label, programme, criterion, tags, PDF title/footer) is inserted via `document.createTextNode` inside `h()`. The only `innerHTML` assignment in `index.html` (`:453`, `k === "html"`) is called once (`:943`) with a static trash SVG. Crafted `<script>`, `<img onerror>`, and `<svg onload>` payloads across every field executed `0` scripts in both the main view and `#printView`. However, a crafted `# comment-bank-meta:` with `null` in `programmes` crashes import (Finding 1).
2. **Leaving the browser / Privacy:** **Pass (read-only fetches only, zero uploads).** No analytics, tracking, beacons, or uploads exist anywhere. On page load, the app loads its 4 local scripts plus makes one read-only GET request (`index.html:1664`) to `https://mvpoirier.github.io/mvp-feedback/extension/mvp_espanso.yaml` (`loadShipped()`). Clicking **Download MVP Feedback (.zip)** makes one read-only GET (`:1691`) to `https://mvpoirier.github.io/mvp-feedback/downloads/mvp-feedback.zip` and injects `seed-bank.json` locally in memory. Zero user data leaves the browser.
3. **Save as PDF:** **Pass.** Tested with long unbreakable strings, emoji (`🧪`), multiple programmes, an empty programme (omitted cleanly by `pdfGroups()`), and an unsorted comment (rendered under `"Unsorted"`). Respects custom programme order and restores `document.title` on `afterprint`.
4. **Reorder Programmes:** **Pass with 1 Start Over caveat.** Moving programmes (`moveProgramme`) survives Export → Re-import (`# comment-bank-meta:` stores `programmes` in order), Undo, and Redo. **Start Over** resets `lib.programmes` back to `DEFAULT_PROGRAMMES` (dropping custom order/programmes), though Undo immediately after Start Over restores both comments and custom programme order.
5. **Send to Chrome Panel → Download MVP Feedback (.zip):** Replaced by `downloadMVPFeedback()` in PR #23; offline failure handling and empty-bank sidebar visibility are covered in Report 04 (Findings 1–3). For `copyText()` (`:1611–1615`), if `navigator.clipboard.writeText` is blocked, it falls back cleanly to a temporary `<textarea>` + `execCommand("copy")`.
6. **Accessibility basics:** Light and Dark CSS variables meet WCAG AA contrast (`--muted` on `--bg`: 4.87:1 Light, 6.55:1 Dark; `--accent` on `--bg`: 5.30:1 Light, 8.79:1 Dark), phone width (`390 × 844`) has zero horizontal overflow (`390/390`), and native `<dialog>` elements close on Escape. Three a11y gaps remain (Findings 2–4).
7. **Export `.yml` validity:** **Pass.** Exported YAML parses cleanly in `js-yaml` 4.1.0 with valid Espanso `matches:` entries (`trigger`/`triggers`, `replace`, `label`, preserved `extra` fields) and keeps all Feedback Builder/programme-order/favourites metadata inside the single `# comment-bank-meta:` comment line that Espanso ignores.

## Findings

### 1. Crafted `# comment-bank-meta:` with a `null` entry in `programmes` crashes import with an uncaught `TypeError`

- **Severity:** Should fix
- **Evidence:** `index.html:585` (`ensureMYPGrid`) and `index.html:1485` (`applyImport`). Importing a `.yml` starting with `# comment-bank-meta: {"programmes": [null, {"name": 42, "criteria": "bad"}], "meta": {"a": null}}` throws `TypeError: Cannot read properties of null (reading 'name')` at `index.html:585` and leaves the import half-applied.
- **Suggested fix:** When reading `meta.programmes` in `parseEspanso()` (and before storing it in `applyImport()`), validate that `programmes` is an array and filter/normalise each entry so only objects with a non-empty string `name` and string-array `criteria` are kept.

### 2. Three dialogs' `✕` close buttons have no `aria-label`

- **Severity:** Should fix
- **Evidence:** `index.html:324` (`#dlgProgs`), `index.html:340` (`#dlgExport`), and `index.html:348` (`#dlgImport`) render `<button class="btn ghost" value="...">✕</button>` with no `aria-label="Close"` (whereas `#dlgEdit:284`, `#dlgPdf:360`, and `#dlgPanel:382` do include `aria-label="Close"`). Screen readers announce `"multiplication X button"` instead of `"Close"`.
- **Suggested fix:** Add `aria-label="Close"` (and `type="button"` / `data-close` where appropriate) to the `✕` buttons in `#dlgProgs`, `#dlgExport`, and `#dlgImport`.

### 3. `#toast` notifications have no ARIA live region

- **Severity:** Should fix
- **Evidence:** `index.html:405` defines `<div class="toast" id="toast"></div>` without `role="status"` or `aria-live="polite"`. Screen-reader users receive no announcement when copying a comment, saving, undoing, or hitting `"Nothing to save yet"` / `"Nothing to export yet"`.
- **Suggested fix:** Add `role="status" aria-live="polite" aria-atomic="true"` to `#toast`.

### 4. Keyboard focus ring is still missing on buttons, links, and sidebar items (still open from Report 03 #5)

- **Severity:** Should fix
- **Evidence:** `index.html:44` only defines `.search input:focus{outline:2px solid var(--accent);outline-offset:-1px}`. No global `:focus-visible` style exists anywhere in the stylesheet, so keyboard users tabbing through toolbar buttons, sidebar items, programme reorder arrows, or Feedback Builder grid cells get only faint or browser-default outlines.
- **Suggested fix:** Add a clear global `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }` rule (already noted in `docs/review/check-01-03.md` Report 03 #5).

### 5. `Replace My Bank` silently adds Mike's 32-comment `Y9 U2 Lab Design` task rubric into any fresh imported bank

- **Severity:** Should fix
- **Evidence:** `index.html:575` (`ensureTaskRubrics`) runs on `applyImport(..., "replace")` because `lib` is reset without `tasksAdded`. Importing a 1-comment personal `.yml` and clicking **Replace My Bank** produced 33 comments (`1` user comment + `32` `"Y9 U2 Lab Design"` comments) in our Playwright test. A non-MYP teacher importing their own bank unexpectedly receives 32 Y9 Science comments.
- **Suggested fix:** Only auto-add built-in task rubrics when loading the MVP Comment Bank (or offer them via an opt-in button like **Add MYP Starter Comments**), not when a teacher imports their own `.yml` file with **Replace My Bank**.

### 6. `Start Over (Clear All)` resets custom programme order back to `DEFAULT_PROGRAMMES`

- **Severity:** Idea
- **Evidence:** `index.html:496` (`startOver`) resets `lib` to `emptyLib()`, which replaces custom programme order and custom programme names with `DEFAULT_PROGRAMMES` (Undo brings them back).
- **Suggested fix:** Either keep the teacher's programme list/order on Start Over (clearing only comments) or mention in the Start Over confirmation prompt that custom programmes and order will also reset.

## Questions for the Builder

- Is auto-injecting `Y9 U2 Lab Design` (`task-rubrics.js`) into every user-imported bank intentional, or was it only meant for the shipped MVP Comment Bank / Mike's own bank?

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed / Rejected / Needs Mike | |
| 2 | Confirmed / Rejected / Needs Mike | |
| 3 | Confirmed / Rejected / Needs Mike | |
| 4 | Confirmed / Rejected / Needs Mike | |
| 5 | Confirmed / Rejected / Needs Mike | |
| 6 | Confirmed / Rejected / Needs Mike | |
