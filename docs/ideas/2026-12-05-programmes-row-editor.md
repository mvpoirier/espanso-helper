# Idea: Row-Based Programmes and Criteria Editor
Status: Later
From: Gemini (Antigravity) · Date: 2026-12-05
Area: Organising

## The problem or chance
The current **Programmes and Criteria** dialog (`#dlgProgs`) asks non-coder teachers to edit a mini-markup language inside one `<textarea>`: dashes (`- `) for criteria, pipes (`|`) for levels and strands, and `| years: MYP 3, MYP 5` for year switches. Forgetting one dash silently turns a criterion into a top-level programme, renaming one line while deleting another drops the renamed line's comments into Unsorted / No Criterion, and reordering requires careful cut-and-paste.

## The idea
Replace the plain-text box with a structured form of **Programme cards**, each with:
- A programme name box, **↑ / ↓** reorder buttons, a comment-count badge (e.g. `127 comments`), and a **Delete** button (showing how many comments will move to Unsorted).
- A list of **Criterion rows** underneath, each with its name box, optional strands box (when the grid is turned on), **↑ / ↓** buttons, and **✕** remove button, plus **+ Add Criterion**.
- A collapsible **Rubric Grid & Years** section per programme with plain inputs for **Levels** (e.g. `1–2, 3–4, 5–6, 7–8`) and **Years** (e.g. `MYP 3, MYP 5`), plus one-click presets (**Use MYP Grid**).
- Stable internal keys while the dialog is open, so renaming one programme or criterion while deleting another always carries the right comments along.
- An optional **Edit as Text (Advanced)** disclosure at the bottom for power users who want to paste a whole list.

Mock-up: [2026-12-05-programmes-row-editor.html](2026-12-05-programmes-row-editor.html)

## Why it should help
- Eliminates syntax errors completely (no missing dashes, no misplaced `|` pipes).
- Fixes the simultaneous rename + delete and reorder bugs at the root because each row remembers its original programme/criterion name.
- Matches the plain-language, non-coder goal in `AGENTS.md` and keeps Title Case buttons throughout.
- **Cost & risks:** Medium build effort (~150–200 lines of JS/CSS in `index.html`); more vertical scrolling for banks with many programmes (solved by keeping Rubric Grid & Years collapsed unless ticked).

## Claude's check
Fits the rules. Effort: medium, about 200 lines, and it replaces the whole `#dlgProgs` body, so it needs a careful check with Mike's grids and year switch. Risks: more scrolling with many programmes; the text box stays useful for pasting. Suggestion: the stronger fix long term; do it after the preview if the text box still confuses.

## Decision
Later (Mike, 2026-12-07: none of the four for now).
