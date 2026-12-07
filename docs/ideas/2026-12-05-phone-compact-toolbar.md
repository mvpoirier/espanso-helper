# Idea: Compact Phone Header and Sticky Copy Bar
Status: Later
From: Gemini (Antigravity) · Date: 2026-12-05
Area: Editing

## The problem or chance
On a 390 px phone, the header wraps all six toolbar buttons (`+ Add Comment`, `Import .yml`, `Export for Espanso`, `Save as PDF`, `Undo`, `Redo`) plus the search input into 2–3 rows (~140 px tall), pushing content further down. Inside the Feedback Builder on narrow screens, the assembled preview and **Copy Feedback** button sit below the entire rubric grid, so teachers must scroll past dozens of cells to copy or check how many comments they picked.

## The idea
Keep the desktop header and Feedback Builder untouched. Below 760 px:
- Keep the phone header to **one compact row**: Search input, **`+ Add`**, and a **`⋯ More`** menu button holding `Import .yml`, `Export for Espanso`, `Save as PDF`, `Undo`, and `Redo` (with disabled states preserved).
- In Feedback Builder on narrow screens, pin a slim **sticky bottom bar** showing **`3 Selected · Copy Feedback`** plus a **`Preview`** button that scrolls smoothly to the full preview box (and hides once the preview box is in view).

Mock-up: [2026-12-05-phone-compact-toolbar.html](2026-12-05-phone-compact-toolbar.html)

## Why it should help
- Keeps the most common phone actions (search, copy a comment, add a quick comment, copy assembled feedback) one tap away without multi-row header clutter.
- **Cost & risks:** Small-to-medium CSS + JS (~45 lines for the `⋯ More` disclosure and sticky bar). Must ensure the sticky bar never covers the last comment card (solved with bottom padding on `.content`).

## Claude's check
Fits the rules. Effort: low to medium. Risks: a More menu hides Import and Export one tap deeper; the sticky bar must not cover the last card. Suggestion: lower value for Mike, who marks on a Mac; do it only after the drawer, if phone use grows.

## Decision
Later (Mike, 2026-12-07: none of the four for now).
