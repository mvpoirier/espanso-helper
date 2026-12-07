# Idea: Collapsible Sidebar Drawer on Narrow Screens
Status: Later
From: Gemini (Antigravity) · Date: 2026-12-05
Area: Organising

## The problem or chance
At 390 × 844 (phone), the stacked sidebar (`aside { max-height: 38vh }` at `index.html:250`) plus the wrapped multi-row header consume more than half the viewport height before a single comment card is visible. At 768 × 1024 (tablet, 8 px above the `760px` breakpoint), the 240 px sidebar squeezes the comment list and Feedback Builder grid into 528 px.

## The idea
Keep desktop (> 820 px) completely unchanged. On narrow screens (≤ 820 px):
- Hide the fixed sidebar behind a single slim **Menu bar** right below the header: **`☰ Programmes`** (showing the active view, e.g. `MYP Sciences · Criterion A`) and a quick **`✚ Builder`** toggle button.
- Tapping **`☰ Programmes`** slides the existing `<aside id="nav">` over from the left (with a dim backdrop and **Close** button).
- Tapping any programme, criterion, tag, or Feedback Builder inside the drawer switches the view and automatically closes the drawer, giving comments nearly the full height of the phone screen.

Mock-up: [2026-12-05-phone-sidebar-drawer.html](2026-12-05-phone-sidebar-drawer.html)

## Why it should help
- Frees ~320 px of vertical space on a 390 × 844 phone so 3–4 comment cards are immediately readable and tappable without scrolling past the sidebar.
- Also cleans up 768 × 1024 portrait tablets by moving the breakpoint from `760px` to `820px`.
- **Cost & risks:** Small CSS + ~25 lines of JS toggling a class on `<aside>` and trapping Escape; zero changes to desktop layout or data model.

## Claude's check
Fits Desktop First (desktop untouched) and doesn't break on a phone. Effort: low, CSS plus about 25 lines of JS. Risks: moving the breakpoint to 820 px changes small iPads too; Escape and focus must work. Suggestion: cheap and clearly helpful if Mike ever uses a phone or iPad.

## Decision
Later (Mike, 2026-12-07: none of the four for now).
