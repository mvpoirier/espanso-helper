# Idea: Live Preview Beside Programmes Text Editor
Status: Later
From: Gemini (Antigravity) · Date: 2026-12-05
Area: Organising

## The problem or chance
In `#dlgProgs`, teachers type plain text with `- ` dashes and `|` pipes, but get zero feedback while typing. If they forget a dash before a criterion, accidentally delete a programme that has 40 comments, or mis-type `years:`, they only discover the mistake *after* clicking Save.

## The idea
Keep the fast plain-text `<textarea>` on the left of `#dlgProgs` and add a **Live Preview** panel on the right that updates as the teacher types:
- Shows each parsed **Programme** in bold with its detected **Levels** and **Years** pills, and indented **Criteria** with their **Strands** underneath.
- Highlights suspicious lines inline — for example, a new top-level programme with 0 comments and a name like `"C: Processing"` gets a yellow hint: *"Did you mean `- C: Processing` (a criterion under MYP Sciences)?"*
- Shows a clear **Changes on Save** footer before clicking Save: e.g. `"1 renamed · 1 deleted (12 comments → Unsorted)"`, so there are never surprises.

Mock-up: [2026-12-05-programmes-live-preview.html](2026-12-05-programmes-live-preview.html)

## Why it should help
- Lowest-effort improvement (~60–80 lines of JS/CSS) that keeps power-user copy/paste speed while catching missing dashes and accidental deletions *before* Save.
- **Cost & risks:** Small effort, low risk, zero changes to the storage format. Still relies on dash/pipe syntax (unlike the Row-Based Editor), and still cannot tell apart a simultaneous rename + delete in the same save unless a hint warns the teacher.

## Claude's check
Fits the rules (plain language, Title Case, nothing leaves the browser, no storage change). Effort: low, about 80 lines in `index.html` (`#dlgProgs` only). Risks: the preview must parse exactly like Save does, so it should reuse the same parsing code. Suggestion: the best quick win of the four; it also makes the rename and delete rules visible before Save.

## Decision
Later (Mike, 2026-12-07: none of the four for now).
