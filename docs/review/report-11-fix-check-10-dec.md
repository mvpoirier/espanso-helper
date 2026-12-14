# Report 11: Fix Check of the 10 December Changes (Feedback Builder Removed, Compact List)

- **Brief:** [brief-11-fix-check-10-dec.md](brief-11-fix-check-10-dec.md)
- **Model:** Gemini (Antigravity) · **Effort:** High · **Date:** 2026-12-14
- **Version reviewed:** `main` at `82c484f`

## What I Checked

- **Live browser tests (Playwright headless Chrome, `1280 × 800` desktop and `390 × 844` phone)** serving `index.html` over local HTTP:
  - **Task 1 (Old data):** Loaded the live MVP Comment Bank (`https://mvpoirier.github.io/mvp-feedback/extension/mvp_espanso.yaml`, HTTP 200: 293 raw comments filtered to 221 after excluding the 2 task rubrics `Y9 U2 Lab Design` and `Y11 U2 Physics Criteria D Research Project`), and imported `MVP Espanso Comment Bank 2026-11-05.yaml` (62 comments). Verified export/re-import round-trip via `toEspansoYaml()` and `parseEspanso()` both with the "Include MYP Rubric Strand Comments" checkbox unticked (default: 62 comments + DP IA grid cells preserved) and ticked (189 comments including all 127 MYP grid cells preserved). Verified no screen or button leads to the removed Feedback Builder.
  - **Task 2 (Set-up offers):** Tested **Add MYP Starter Comments** on MYP Sciences (+127 comments, offer hides, Undo removes all 127 and restores the offer, Redo brings them back) and **Use the Codes in Your Comments** on DP Internal Assessment (creates grid with levels `D, R, M` and strands `D1–E2` for 30 comments, Undo clears grid and restores offer). Also tested edge cases: removing the `myp starter` tag while keeping starter comment texts, and adding a rubric grid to Extended Essay (`A:`–`E:` criteria).
  - **Task 3 (Compact List):** Switched between **Cards** and **Compact** on All Comments, search results, MYP Sciences, MYP Sciences · Criterion A, and General; verified `localStorage` persistence across reload; checked clicking truncated text to expand, double-clicking to edit, Star, Copy, Edit, Delete + Undo, and sidebar programme ▲/▼ reorder; verified `.in-prog` hides `.pill` only when both programme and criterion are selected, while keeping `.pill.cell` visible, and that `Show All` is hidden in Compact mode.
  - **Task 4 (Words):** Searched `index.html`, `README.md`, `feedback-core.js`, and `myp-starter.js` for `"Feedback Builder"`, `"builder"`, and outdated rubric wording; inspected all rendered button labels for Title Case.
  - **Task 5 (Phone and keyboard):** Inspected layout and overflow at `390 × 844` in both Compact and Cards modes (All Comments and MYP Sciences with Year switch), and tested Tab focus / `focus-visible` clipping on `.seg` and Compact list rows.
  - **Task 6 (Console):** Monitored console errors and page errors across all interactions (0 errors, 0 warnings).

## Could Not Check

Nothing. (Note: comment-row drag-to-reorder does not exist in this app; sidebar programme ▲/▼ reorder buttons and `.yml` drag-and-drop import were both checked.)

## Quick Summary of Passed Checks

- **Task 1 (Old data & round-trip):** Task rubrics are excluded cleanly on load, 0 duplicate comments are shown, all grid metadata (`levels`, `strands`, `years`, `strand`, `level`) survives `.yml` export and re-import when full backup is ticked, and no UI links or buttons remain for the removed Feedback Builder.
- **Task 2 (Set-up offers):** Both **Add MYP Starter Comments** and **Use the Codes in Your Comments** work on first click, hide once applied, undo cleanly, and do not duplicate comments if already present.
- **Task 3 (Compact List):** Choice persists across reload (`commentBank.v1.listView`); clicking a compact line expands it (`card.open`); double-clicking opens Edit; Star, Copy, Edit, Delete, and sidebar programme ▲/▼ move buttons all work; `.in-prog` hides the programme pill only where a criterion is also chosen; `Show All` hides cleanly.
- **Task 4 (Words & Title Case):** All user-facing UI, dialogs, and `README.md` are free of "Feedback Builder", and all new buttons (**Cards**, **Compact**, **Add MYP Starter Comments**, **Use the Codes in Your Comments**, **Set It Up Myself**, **Include MYP Rubric Strand Comments**) use Title Case.
- **Task 6 (Console):** 0 console errors and 0 warnings throughout.

## Findings

### 1. Non-MYP programmes with A–D criteria (such as Extended Essay) are offered "Add MYP Starter Comments" and have their rubric comments dropped from default Espanso export

- **Severity:** Must fix
- **Confidence:** Certain
- **Where:** `index.html` lines 1054 (`gridSetup`) and 688 (`isMYPStrand`); `feedback-core.js` lines 60–64 (`FB.gridMYP`).
- **Evidence:** `FB.gridMYP(p)` only checks whether any criterion starts with `A:`, `B:`, `C:`, or `D:` (unlike `ensureMYPGrid` at `index.html:544`, which also checks `/\bMYP\b/i` and `/scien/i`). When `Extended Essay` (which has criteria `A:`–`E:`) is given any rubric grid (`levels` and `strands`), opening the Extended Essay page shows `"Fill the rubric grid? Add 127 starter comments, one for every strand and level, for MYP 3 and MYP 5."` with the **Add MYP Starter Comments** button. Even worse, `isMYPStrand(c)` evaluates to `true` for Extended Essay rubric comments, silently dropping them from the default Espanso export under the MYP checkbox.
- **Suggested fix:** Require the programme to actually be an MYP Sciences grid (matching `/\bMYP\b/i` and `/scien/i` on `p.name`, or checking `p.levels` against `FB.MYP_LEVELS`) in `gridSetup` and `isMYPStrand`, or add a dedicated MYP-Sciences grid check in `feedback-core.js`.

### 2. Keyboard focus outline on Cards / Compact switch (and Year switch) is clipped by `overflow: hidden`

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html` lines 45 (`:focus-visible`), 162 (`.yr-switch`), 171 (`.seg`), and 177 (`.list.compact`).
- **Evidence:** Global `:focus-visible` draws an outward `2px` outline with `outline-offset: 2px`. Inside `.seg` (`overflow: hidden`), the **Cards** and **Compact** buttons sit `1px` inside the wrapper (`top/left/bottom` offset = `1px`), so their outward focus outline is clipped off along the top, bottom, and outer edges. The same clipping affects `.yr-switch` and the outer edge of buttons on the first and last rows of `.list.compact`.
- **Suggested fix:** Use an inset focus ring (for example `outline-offset: -2px` or `box-shadow: inset 0 0 0 2px var(--accent)`) on `.seg button:focus-visible`, `.yr-switch button:focus-visible`, and buttons inside `.list.compact`, or replace `overflow: hidden` on the container with rounded corners on `:first-child` and `:last-child`.

### 3. Truncated long comments in Compact List cannot be expanded with the keyboard

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html` lines 929–930 (`renderCard`).
- **Evidence:** In Compact mode, `<div class="text">` expands on mouse click (`card.classList.toggle("open")`), but has `tabindex=null` and `role=null` with no keyboard handler. Tabbing through a compact row visits only the Star, Copy, Edit, and Delete buttons, skipping `.text` so keyboard users cannot read truncated comments without opening the Edit dialog.
- **Suggested fix:** Give compact `.text` elements `tabindex="0"`, `role="button"`, `aria-expanded` synced with `.open`, and an `Enter`/`Space` keydown listener (or add a keyboard-focusable expand toggle).

### 4. At 390 px phone width, Compact List clips the rubric cell badge (`.pill.cell`) on comments with longer triggers or programme pills

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html` lines 181–184 and 191 (`@media (max-width:760px)`).
- **Evidence:** At `390 × 844` px in Compact mode with the shipped bank, `.card-top` shares the top row with `.card-actions` (`130px` wide), leaving `198px` for `.card-top` (`overflow: hidden; flex-wrap: nowrap`). On 32 rows in All Comments and 16 rows in MYP Sciences (for example `\m5aiii12` + `MYP Sciences · MYP 5 · A: Knowing and understanding` + `Aiii 1–2`), `scrollWidth` is `205px` inside `198px`, cutting off the right edge of the `Aiii 1–2` cell pill. (There is no page-level horizontal overflow in either Cards or Compact mode.)
- **Suggested fix:** Inside `@media (max-width:760px)`, allow `.list.compact .card-top` to wrap or cap `.pill:not(.cell):not(.none)` smaller on phones so `.pill.cell` is never clipped.

### 5. Export dialog footer contradicts the unchecked "Include MYP Rubric Strand Comments" checkbox

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html` lines 1443–1445 vs line 1453 (`openExport`).
- **Evidence:** When `nStrand > 0` (127 comments in the shipped bank) and the checkbox is unchecked by default, line 1445 warns `"Off by default: MVP Feedback uses them, Espanso doesn't. Tick it for a full backup."`, yet line 1453 still reads unconditionally `"This same file is also your backup: import it here any time and everything, including programmes and tags, comes back."` A teacher exporting with default settings is told the file restores everything even though 127 MYP strand comments were omitted.
- **Suggested fix:** When `nStrand > 0 && !exportRubric`, update line 1453 to remind the user to tick the checkbox above if they want a full backup that includes MYP rubric strand comments.

### 6. Clicking "Add MYP Starter Comments" when starter texts exist without the `myp starter` tag creates a no-op Undo step and leaves the offer stuck on screen

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html` lines 553 (`hasStarter`) and 555–576 (`addMYPStarter`).
- **Evidence:** `hasStarter(p)` checks only for the `myp starter` tag, while `addMYPStarter(p)` skips comments whose wording already exists (`texts.has(s.text)`). When the `myp starter` tag is removed from existing starter comments, the set-up box reappears; clicking it records an Undo step, pushes 0 comments, shows `"Added 0 MYP starter comments"`, and keeps the offer on screen on every click.
- **Suggested fix:** Skip `checkpoint()` when `n === 0` (and in `gridSetup`, hide the offer if all starter texts already exist in the bank).

### 7. Leftover "Feedback Builder" comments and unused `tasksAdded` field in internal code

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** `feedback-core.js` line 2, `myp-starter.js` line 2, and `index.html` lines 433–434 (`snapshot`).
- **Evidence:** No user-facing text mentions "Feedback Builder", but those two file header comments still refer to it and `snapshot()` still serializes an unused `tasksAdded` field.
- **Suggested fix:** Update the file header comments (keeping `feedback-core.js` in sync with `mvp-feedback`) and remove `tasksAdded` from `snapshot()` during the next code touch.

## Questions for the Builder

1. Brief Task 3 mentions checking whether "drag reorder still works": Espanso Helper uses sidebar ▲/▼ move buttons to reorder programmes and drag-and-drop onto the window to import `.yml` files, rather than dragging individual comment rows. Confirming this matches the intended behaviour.
2. On a programme-only page (`view.prog` set, `view.crit == null`), `.in-prog` is omitted (`index.html:905`) so each row still shows its criterion pill, and is only applied once a criterion (or No Criterion) is also selected. Confirming this is intentional despite the CSS comment at line 183 (`/* the page heading already names the programme */`).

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
