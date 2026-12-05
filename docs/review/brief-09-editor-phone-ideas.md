# Brief 09: Ideas for the Programmes Editor and Phone Layout

## Goal

Suggest better ways for a teacher who doesn't code to (a) set up programmes, criteria and rubric grids, and (b) use Espanso Helper on a phone. The output is idea files with mock-ups, not code.

## Context

- `index.html`: the **Programmes and Criteria** dialog (`#dlgProgs`, one programme per line, criteria start with a dash, `|` adds levels, strands and `years:`), the side panel, the Feedback Builder, and the layout at narrow widths (`@media (max-width:760px)`).
- `docs/review/check-01-03.md`, Report 03 findings 2 and 3 (the phone sidebar takes most of the screen; a forgotten dash silently turns a criterion into a programme).
- `README.md`, `AGENTS.md` (Desktop first, the page must not break on a phone, Title Case, no uploads).
- `docs/ideas/README.md` (template and index).

## Tasks

1. Try the Programmes and Criteria dialog as a new teacher: add a programme with criteria, add a grid with levels and strands, add the MYP 3 / MYP 5 switch, rename and delete. Note every point of confusion.
2. Suggest 2 or 3 designs for it (for example a live preview beside the text, a form with rows, drag to reorder). For each, say what it costs and what it risks.
3. Use the app at 390 × 844 and 768 × 1024. Note what's hard to reach or tap.
4. Suggest 1 or 2 phone layouts (for example a sidebar that folds into a menu), keeping desktop first.
5. Rank all your ideas by value to Mike (an IB Sciences teacher on a Mac who marks in Google Docs) against effort.

## Out of Scope

- Code changes. Windows. MVP Feedback (the Chrome extension).

## Tools Needed

A desktop browser with device emulation. A tool for simple mock-ups (`.png` or a small `.html`).

## Output

One idea file per design in `docs/ideas/` (`2026-12-DD-short-name.md` from the template, Status **Proposed**, with a mock-up of the same name), rows in the `docs/ideas/README.md` index, and a short summary with the ranking in `docs/review/report-09-editor-phone-ideas.md`.

## Done When

Tasks 1 to 5 are covered, the idea files and index rows exist, and the queue row says **Done (PR #n)**.
