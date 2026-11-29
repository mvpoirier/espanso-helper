# Brief 02: Data Safety Playtest

## Goal

Find any way a teacher can lose comments without noticing. Comments live only in the browser's local storage until they export, so silent loss is the biggest risk.

## Context

- `AGENTS.md`, `README.md` (Privacy, Start Over, undo/redo, Save Over).
- `index.html`: local storage save and load, undo/redo history, Start Over and Clear Samples, import and Save Over.
- `MVP Espanso Comment Bank 2026-11-05.yaml` for test data.
- Live page: https://mvpoirier.github.io/espanso-helper/ (or serve the repo folder locally).

## Tasks

1. Import the sample file, make edits, reload the page and close and reopen the browser. Is everything still there?
2. Try Start Over and Clear Samples, then undo. Try delete, undo, redo, and many undos in a row. Does undo survive a reload? Is anything lost or duplicated?
3. Open the app in two tabs, edit in both and reload each. Which edits survive? Is the teacher warned?
4. Import a second file over an existing bank. Is the teacher warned before their comments are replaced?
5. Import bad files: empty, not YAML, YAML with no `matches`, a huge file (about 5,000 comments), and a file with a syntax error. Check that each one gives a clear message and leaves the current bank untouched.
6. Where your browser allows it, make storage fail (private window, storage blocked, storage full). Does the app say so, or does it look as if it saved?
7. In Chrome or Edge, use Save Over. Check it writes the right file, and what happens if that file was moved or changed outside the app.
8. Check the browser console during all of the above and list any errors.

## Out of Scope

Export accuracy (brief 01) and wording or layout (brief 03). Don't change any file outside `docs/review/`.

## Tools Needed

A desktop browser with developer tools. Chrome or Edge for Save Over; Safari too if you can, because the owner uses a Mac.

## Output

`docs/review/report-02-data-safety.md`, using `report-template.md`. Name the browser and version for each result.

## Done When

Every task has a result with steps to reproduce any problem, and the queue row says **Done (PR #n)**.
