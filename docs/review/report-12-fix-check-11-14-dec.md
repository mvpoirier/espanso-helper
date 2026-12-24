# Report 12: Fix Check of the 11 to 14 December Changes

- **Brief:** [brief-12-fix-check-11-14-dec.md](brief-12-fix-check-11-14-dec.md)
- **Model:** Gemini (Antigravity) · **Effort:** High · **Date:** 2026-12-15
- **Version reviewed:** `main` at `01426ea`

## What I Checked

- Read `index.html` (`isMYPSciGrid`, `starterMissing`, `addMYPStarter`, `exportRubric`, `isMYPStrand`, `pairRenames`, `moveComment`, `moveCommentTo`, `openExport`, `loadShipped`, `useShipped`, CSS for `.reorder` and `@media (max-width:760px)`), `mvp_espanso.yaml`, `README.md`, `docs/handoff.md`, `docs/review/check-10.md`, and `docs/review/check-11.md`.
- Ran headless Chromium (Playwright) against a local HTTP server (`python3 -m http.server`) at `1470 × 956` desktop and `390 × 844` phone widths, watching console and page errors throughout:
  1. **Task 1 (First visit & newer bank):** Checked empty `localStorage` first load (loads **64** comments from `mvp_espanso.yaml`, 0 MYP strand comments, Undo disabled; note the brief wrote 63 while `README.md` and `mvp_espanso.yaml` have 64). Exported `.yml`, clicked Start Over, re-imported with Replace My Bank (64 restored), re-imported again with Add to My Bank (0 new, 64 already present). Served a temporary copy in scratch with one extra comment added to `mvp_espanso.yaml` (`65 comments`) and one personal comment (`\mine`): tested **Add to My Bank** (66 comments, kept `\mine` + added new) + **Undo** (65, banner returns), **Replace My Bank** (65, dropped `\mine`) + **Undo** (65, `\mine` and banner return), and **Ignore** (banner dismissed and stayed hidden across reload).
  2. **Task 2 (Reorder comments):** Tested `MYP Sciences · B: Inquiring and designing` (7 comments): first card shows only `▼`, last card shows only `▲`, clicking `▼`/`▲` swaps neighbours and keeps focus on the moved card's arrow, dragging `⠿` moves a card before/after a target, Undo/Redo restores/reapplies moves, Compact mode shows and works with reorder controls (`docs/review/shots/12/compact-reorder-desktop.png`), reload keeps order, `.yml` export (`toEspansoYaml`) and Print/PDF table (`buildPrintView`) follow the new order, search results (`#q`) hide reorder controls, a single-item criterion (`General · Presentation` with 1 comment) hides reorder controls, and `No Criterion` with multiple comments shows reorder controls. Also tested dragging a card onto the same position (see Finding 1).
  3. **Task 3 (Strand export):** Imported `MVP Espanso Comment Bank 2026-11-05.yaml` (62 comments), clicked **Add MYP Starter Comments** on `MYP Sciences` (+127 comments, 189 total). Verified default export leaves out the 127 MYP strand comments (`62 comments ready`, footer says *"This file leaves out the MYP rubric strand comments. To use it as a full backup, tick Include MYP Rubric Strand Comments above."*). Ticking **Include MYP Rubric Strand Comments (127)** restores all 189 matches and changes the footer to *"This same file is also your backup..."* (see Finding 2 on reopen state). Gave `Extended Essay` a rubric grid by hand (`Extended Essay | 1–2, 3–4, 5–6`, `- A: Framework for the essay | i, ii`) and added a comment with strand `i` and level `1–2`: confirmed `Add MYP Starter Comments` was not offered and the EE comment stayed in the default export.
  4. **Task 4 (Starter offer):** After adding all 127 starter comments, the offer hides; calling `addMYPStarter` again shows *"Nothing new to add: those starter comments are already here"* and pushes no Undo step. After removing the `myp starter` tag from all 127 comments, the offer stays hidden (`0`) and `addMYPStarter` again adds 0 with no Undo step. When 1 starter comment is missing and tags are removed from the rest, the offer appears, adds only 1 comment (+Undo), and hides again.
  5. **Task 5 (Renames):** Renamed two neighbouring programmes (`DP Sciences` → `IB Physics`, `DP Internal Assessment` → `IA Physics`) and two neighbouring criteria (`Research design` → `Lab design`, `Data analysis` → `Graphing`) in one edit: all 30 IA comments (including 9 + 9 in the renamed criteria) stayed attached with 0 moved to Unsorted, and Undo restored all original names and comment links. Also tested a shared-prefix rename tie (`DP Sciences` → `Sci A`, `DP Internal Assessment` → `Sci B`): all 30 IA comments stayed on `Sci B` with 0 in Unsorted.
  6. **Task 6 (Console & 390 px phone):** Zero console errors and zero uncaught page errors across all runs. Tested Cards and Compact at `390 × 844` (`docs/review/shots/12/phone-390-cards-scrolled.png`, `docs/review/shots/12/phone-390-compact-scrolled.png`): zero horizontal overflow (`390 px`) and `▲`/`▼` work cleanly (see Finding 3 on phone tap size).

## Could Not Check

- Real Mac Safari drag-and-drop and native Safari PDF print dialog (checked in headless Chromium on Linux; `.mv-tbl` print DOM order was verified via `buildPrintView`).

## Findings

### 1. Dragging a comment onto its current spot pushes an empty Undo step

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html:939-946` (`moveCommentTo`)
- **Evidence:** On `MYP Sciences · B: Inquiring and designing`, dragging the first card (`\bi`) onto the top half of the second card (`\rq`, `after = false`) kept the order unchanged (`\bi, \rq, ...`), yet `undoStack.length` grew from `3` to `4` (adding a `"move comment"` step) and marked the bank dirty. Dragging row `k` onto the bottom half of row `k - 1` (`after = true`) does the same because `checkpoint("move comment")` runs before checking whether the array index actually changes.
- **Suggested fix:** In `moveCommentTo`, work out the source index `from = cs.indexOf(a)` and the adjusted destination index `to = cs.indexOf(t) + (after ? 1 : 0)` (subtracting `1` from `to` when `from < to`), and return early without calling `checkpoint`, `save`, or `render` when `from === to`.

### 2. "Include MYP Rubric Strand Comments" stays ticked if you reopen Export

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html:699, 1506` (`exportRubric`, `openExport`)
- **Evidence:** In Playwright with 62 general/IA comments + 127 MYP starter comments, ticking **Include MYP Rubric Strand Comments (127)** in Export for Espanso, clicking **Close**, and opening **Export for Espanso** again showed the box still ticked (`189 comments ready`), even though its text says *"Off by default: MVP Feedback uses them, Espanso doesn't."* If a teacher exports a full backup first and later exports for Espanso in the same tab without reloading, all 127 rubric strand comments are silently included in the Espanso file.
- **Suggested fix:** Reset `exportRubric = false` when opening Export from `#btnExport` or `#btnWarnExport` (while keeping `openExport()`'s internal re-render when the checkbox itself changes).

### 3. Reorder arrow buttons (`22 × 20 px`) are small to tap on a 390 px phone

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** `index.html:65` (`.reorder button`) and `docs/review/shots/12/phone-390-cards-scrolled.png`, `docs/review/shots/12/phone-390-compact-scrolled.png`
- **Evidence:** At `390 × 844`, cards and compact rows fit cleanly (`scrollWidth === 390`) and `▲`/`▼` work, but `.reorder button` measures `22 × 20 px` and `.reorder .grip` measures `16 × 20 px`. On touch phones, HTML5 `draggable="true"` on the grip also does not initiate drag, so phone users rely on those small `▲`/`▼` buttons.
- **Suggested fix:** Inside `@media (max-width:760px)`, give `.reorder button` a slightly larger tap area (such as `28 × 28 px` and `font-size: 12px`) while keeping the compact `22 × 20 px` size on desktop.

## Questions for the Builder

- None. (Note: `brief-12` mentions 63 comments in the default bank, while `mvp_espanso.yaml` and `README.md` have 64.)

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed / Rejected / Needs Mike | |
| 2 | Confirmed / Rejected / Needs Mike | |
| 3 | Confirmed / Rejected / Needs Mike | |
