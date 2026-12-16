# Report 13: README and In-App Help Proofread (14 December Changes)

- **Brief:** [brief-13-proofread-14-dec.md](brief-13-proofread-14-dec.md)
- **Model:** Gemini (Antigravity) · **Effort:** Medium · **Date:** 2026-12-15
- **Version reviewed:** `main` at `01426ea`

## What I Checked

- Read `README.md` end-to-end against the live app behaviour tested in Chromium (`espanso-helper` `main` at `01426ea`).
- Extracted and inspected every visible string in `index.html`: `<title>`, `<meta name="description">`, header buttons and search placeholder, sidebar items and credit, empty-state buttons, banners, grid set-up offers, Cards/Compact controls, card buttons and tooltips, Same Wording view, all five dialogs (`#dlgEdit`, `#dlgProgs`, `#dlgImport`, `#dlgExport`, `#dlgPdf`, `#dlgPanel`), toasts, alerts, and confirmation prompts.
- Checked every heading (`<h1>`, `<h2>`, `<h3>`, `<legend>`) and button for Title Case, checked for leftover mentions of the Feedback Builder or a shared bank with MVP Feedback, and read the Export for Espanso steps and Espanso folder path wording.

## Could Not Check

Nothing.

## Findings

### 1. Export dialog Step 1 always says "Click Download below" even when the buttons are "Download a Copy" and "Save Over"

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html:1510, 1526-1531` (Export for Espanso dialog)
- **Current text:** `Click Download below. The file lands in your Downloads folder.`
- **Problem:** When a teacher opens an existing file via `Import .yml` in Chrome or Edge (`fileHandle && fileHandle.createWritable`), the Export dialog buttons are **Download a Copy** and **Save Over \<file name\>** — there is no **Download** button, and **Save Over** writes directly back to the original file without using Downloads.
- **Suggested fix:** When **Save Over** is available (`fileHandle && fileHandle.createWritable`), show Step 1 as `Click Save Over <file name> below to update your file directly, or click Download a Copy to save a new copy in your Downloads folder.` (and keep the existing text when only **Download** is shown).

### 2. `README.md` omits `mvp_espanso.yaml` under Files

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `README.md:62-68` (`## Files`)
- **Current text:** Lists `index.html`, `vendor/js-yaml.min.js`, `myp-starter.js`, `feedback-core.js`, and `MVP Espanso Comment Bank 2026-11-05.yaml`.
- **Problem:** `mvp_espanso.yaml` is now the app's own built-in default bank (64 comments, loaded on first visit and checked for updates), while `MVP Espanso Comment Bank 2026-11-05.yaml` is the 62-comment sample file. Leaving `mvp_espanso.yaml` out of `## Files` makes it easy to confuse the two.
- **Suggested fix:** Add `- \`mvp_espanso.yaml\`: the built-in default comment bank (64 everyday comments, loaded on first visit).` to `## Files`.

### 3. `README.md` default-bank bullet omits new programmes in Add to My Bank and implies Ignore can be undone

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `README.md:11` (`## What It Does`, first bullet)
- **Current text:** `If the bank file changes, a banner offers **Add to My Bank** (adds new comments and any new criteria, and keeps a backup), **Replace My Bank** (your old one is kept as a backup) or **Ignore**. Undo straight after brings the offer back.`
- **Problem:** Two minor mismatches with live behaviour (`index.html:1447-1457, 1697`): (a) **Add to My Bank** also brings in any new programmes from the updated file, not only criteria; (b) **Ignore** has no Undo step, so putting `Undo straight after brings the offer back.` right after `or **Ignore**` reads as if **Ignore** can be undone too.
- **Suggested fix:** Update to: `If the bank file changes, a banner offers **Add to My Bank** (adds new comments and any missing programmes or criteria, and keeps a backup), **Replace My Bank** (your old one is kept as a backup) or **Ignore**. Pressing Undo straight after **Add to My Bank** or **Replace My Bank** brings the offer back.`

### 4. `README.md` Export instructions only name `Download` and `Save Over`

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** `README.md:44` and `README.md:48` (`## Installing the Exported File`)
- **Current text:** Line 44: `1. Click **Export for Espanso**, then **Download**.` Line 48: `In Chrome or Edge, if you opened the file with **Import .yml**, you can instead choose **Save Over** to write straight back to it.`
- **Suggested fix:** Update line 44 to `1. Click **Export for Espanso**, then **Download** (or **Download a Copy**).` and line 48 to `**Save Over \<file name\>**` so the names match the buttons on screen.

### 5. UK/US spelling mix ("organized" vs "organising" / "programme" / "Favourites")

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** `index.html:7` (page `<meta name="description">`) and `index.html:883` (empty-state paragraph)
- **Current text:** `index.html:7`: `Organize, search and edit an Espanso comment bank without touching YAML.`; `index.html:883`: `see all your comments organized by programme and criterion.`
- **Suggested fix:** Change `Organize` / `organized` to `Organise` / `organised` to match `programme`, `Favourites`, and `README.md` (`organising`).

## Notes on Tasks 2, 3, and 4

- **Leftover Builder / shared-bank wording (Task 2):** None found in any visible string in `index.html` or `README.md`.
- **Title Case (Task 3):** All headings and buttons (including the newer ones: `Load the MVP Comment Bank (N)`, `Add to My Bank`, `Replace My Bank`, `Ignore`, `Include MYP Rubric Strand Comments`, `Download a Copy`, `Copy Path`, `Cards` / `Compact`, `Add MYP Starter Comments`, `Set It Up Myself`) follow Title Case.
- **Espanso folder path and export steps (Task 4):** The path `~/Library/Application Support/espanso/match/`, the inline **Copy Path** button, and Steps 2–4 (including the note about moving old files out to avoid duplicate triggers) read clearly.

## Questions for the Builder

- None.

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed / Rejected / Needs Mike | |
| 2 | Confirmed / Rejected / Needs Mike | |
| 3 | Confirmed / Rejected / Needs Mike | |
| 4 | Confirmed / Rejected / Needs Mike | |
| 5 | Confirmed / Rejected / Needs Mike | |
