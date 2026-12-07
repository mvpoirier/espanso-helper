# Report 09: Ideas for the Programmes Editor and Phone Layout

**Brief:** `brief-09-editor-phone-ideas.md` · **Reviewer:** Gemini (Antigravity) · **Date:** 5 Dec 2026 · **Commit checked:** `b009496`

## Summary

Walked through the **Programmes and Criteria** dialog (`#dlgProgs`, `index.html:323–337, 1380–1445`) and the responsive layout at 390 × 844 and 768 × 1024 (`index.html:224–253`), drafted **4 idea files with interactive-style HTML mock-ups** in `docs/ideas/`, added all four to `docs/ideas/README.md`, and ranked them below for Mike (IB Sciences teacher on a Mac who marks in Google Docs).

## Points of Confusion Found

### 1. Programmes and Criteria Dialog (Task 1)
- **Mini-markup syntax:** Non-coder teachers must remember `- ` for criteria, `|` for levels and strands, and `| years: MYP 3, MYP 5` with zero live validation while typing.
- **Silent failure on a missing dash:** Forgetting `- ` turns a criterion into a separate programme and orphans its comments in *No Criterion* on Save.
- **Simultaneous rename + delete:** Deleting one programme (or criterion) while renaming another in the same Save drops the renamed line's comments into *Unsorted* (or *No Criterion*) because positional matching turns off when the count changes (see Report 08 Finding #1).
- **Reordering & invisible impact:** Reordering needs careful multi-line cut-and-paste, and the dialog doesn't show how many comments are attached to a line before you delete it.

### 2. Phone (390 × 844) and Tablet (768 × 1024) Layout (Task 3)
- **Sidebar eats the phone viewport:** At 390 × 844, the stacked `<aside>` (`max-height: 38vh`, ~320 px) plus the wrapped 2–3 row header (~140 px) leave less than half the screen for comments.
- **768 px tablet squeeze:** At 768 × 1024 (just 8 px above the `760px` breakpoint), the 240 px sidebar leaves only 528 px for the comment cards and Feedback Builder rubric grid (which doesn't become scrollable until 760 px).
- **Feedback Builder copy button buried:** Below 1100 px, `.fb-side` drops below the entire rubric grid, forcing long scrolling to tap **Copy Feedback**.

## Ranking by Value to Mike vs Effort (Tasks 2, 4, 5)

| Rank | Idea File & Mock-Up | Value to Mike | Effort | Why ranked here |
|---|---|---|---|---|
| **1** | [Row-Based Programmes and Criteria Editor](../ideas/2026-12-05-programmes-row-editor.md) ([mock-up](../ideas/2026-12-05-programmes-row-editor.html)) | **High** | Medium | Directly helps a non-coder teacher on a Mac (Mike's primary workflow) set up MYP/DP programmes, grids, and year switches with zero markup syntax, live comment counts, and stable IDs that fix rename + delete permanently. |
| **2** | [Live Preview Beside Programmes Text Editor](../ideas/2026-12-05-programmes-live-preview.md) ([mock-up](../ideas/2026-12-05-programmes-live-preview.html)) | **Medium–High** | Low | Best quick win if Mike prefers not to build a full form editor yet: catches missing `-` dashes and previews exact comment moves before Save in ~60–80 lines. (Alternative to #1 — pick #1 *or* #2.) |
| **3** | [Collapsible Sidebar Drawer on Narrow Screens](../ideas/2026-12-05-phone-sidebar-drawer.md) ([mock-up](../ideas/2026-12-05-phone-sidebar-drawer.html)) | **Medium** | Low | Biggest phone/iPad usability win for minimal code (~25 lines JS + CSS at `820px`), while leaving desktop completely untouched. |
| **4** | [Compact Phone Header and Sticky Copy Bar](../ideas/2026-12-05-phone-compact-toolbar.md) ([mock-up](../ideas/2026-12-05-phone-compact-toolbar.html)) | **Low–Medium** | Low–Medium | Nice follow-up to #3 if Mike or colleagues ever mark or look up comments on a phone; lower priority since Mike marks in Google Docs on a Mac. |
