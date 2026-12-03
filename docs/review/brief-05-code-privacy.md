# Brief 05: Web App Code and Privacy Review

## Goal

Review `index.html` for unsafe handling of imported text, anything that could send data out of the browser, data loss risks in the newer features, and accessibility basics.

## Context

- `AGENTS.md` (rules, especially Privacy and the exported `.yml` rule), `README.md`, `docs/review/check-01-03.md` (findings already known; don't repeat them unless they're still present and worse).
- `index.html` (the whole app), `vendor/js-yaml.min.js` (version 4.1.0, don't review its internals).
- Features added since the last reviews: **Save as PDF** (PR #8), **Reorder Programmes** (PR #10), **Send to Chrome Panel** and the **Chrome Side Panel** dialog (PR #16).
- Sample bank: `MVP Espanso Comment Bank 2026-11-05.yaml`.

## Tasks

1. **Imported text:** can a crafted `.yml` file (comment text, triggers, labels, programme or criterion names, tags, the `# comment-bank-meta:` line) run script or break the page? Check every place imported text reaches the page, including the PDF print view and the Send to Chrome Panel text.
2. **Leaving the browser:** confirm nothing is uploaded, fetched or tracked. List every network request the page makes.
3. **Save as PDF:** check the print view with long comments, emoji, many programmes, an empty programme and an unsorted comment. Does the PDF match the bank?
4. **Reorder Programmes:** check the order survives export, re-import, undo and redo, and Start Over.
5. **Send to Chrome Panel:** check it copies the same text as Export for Espanso, what happens with an empty bank, and when the clipboard is blocked.
6. **Accessibility basics:** keyboard-only use of the main tasks, focus visible, labels on buttons and fields, dialogs closing with Escape, colour contrast in light and dark mode.
7. **Export:** confirm the exported `.yml` still loads unchanged in Espanso syntax after the new features (if you can't run Espanso, check against Espanso's match file format).

## Out of Scope

- The Chrome extension folder (`extension/`), covered by brief 04.
- Windows, and phone layout beyond "nothing breaks".
- Rewriting the code. Describe fixes in words.

## Tools Needed

A desktop browser and the repository (serve it with `python3 -m http.server` or open `index.html`). Espanso is helpful but optional.

## Output

`docs/review/report-05-code-privacy.md`, using `report-template.md`.

## Done When

The report covers all 7 tasks, and the queue row says **Done (PR #n)**.
