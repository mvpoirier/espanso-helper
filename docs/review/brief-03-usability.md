# Brief 03: Non-Coder Teacher Walkthrough

## Goal

Find what would confuse a teacher who has never seen YAML. "No coding needed" is the whole point of the app.

## Context

- `AGENTS.md` (hard rules: Title Case for headings and buttons; desktop first, phone must not break).
- `README.md`: the only help a new user has.
- `MVP Espanso Comment Bank 2026-11-05.yaml` for test data.
- Live page: https://mvpoirier.github.io/espanso-helper/ (or serve the repo folder locally).

## Tasks

1. Act as a colleague who uses Espanso but can't code. Using only the README and the page, go from a first visit to an exported file ready for Espanso's match folder. Note every step where you hesitate, guess or get stuck, and what you expected instead.
2. Do the everyday jobs: find a comment by search, add one, edit one, move one to another criterion, tag one, copy one, delete one and undo it. Rate each as easy, OK or confusing, with the reason.
3. List every button, heading and message that is unclear, uses jargon (YAML, trigger, match) without explanation, or isn't in Title Case.
4. Check the layout on a laptop screen, a large screen and a phone-width window (about 390 px wide). On the phone, list anything that overlaps, is cut off or can't be tapped.
5. Check dark mode, and basic keyboard use (Tab order, visible focus, Escape closes dialogs).
6. Suggest at most five improvements, most valuable first.

## Out of Scope

Code quality, export accuracy (brief 01) and data loss (brief 02). Don't change any file outside `docs/review/`.

## Tools Needed

A desktop browser that can resize to phone width (developer tools device mode is fine).

## Output

`docs/review/report-03-usability.md`, using `report-template.md`. Describe screenshots in words, or add image files beside the report.

## Done When

Every task has a result, and the queue row says **Done (PR #n)**.
