# Plan and Decisions

Decisions with the date and who decided. Newest at the bottom.

| Date | Decision | Decided by |
|---|---|---|
| 2026-11-28 | Host the app on GitHub Pages; a Mac app is covered by Safari "Add to Dock". | Mike |
| 2026-11-28 | Repeated triggers stay allowed (used for Espanso pick lists). | Mike |
| 2026-11-29 | Reviews go through briefs and a queue in `docs/review/`, and any model can review. | Mike |
| 2026-11-29 | Export drops the imported file's own top notes (such as "# by Mike Poirier") and writes Espanso Helper's header instead. This is the current behaviour, so nothing needs building. (Review 01, finding 6.) | Mike |
| 2026-11-29 | The app is Mac only for now. Windows paths and Ctrl shortcuts are out of scope. A "where is my Espanso file" hint for Mac is still wanted. (Review 03, finding 4.) | Mike |
| 2026-12-02 | Build a Chrome side panel add-on in two steps: (1) panel with search, favourites, Insert and Copy, import .yml and sync from the web app in Chrome; (2) insert into the Google Docs page. Triggers stay with Espanso. Mike edits in Safari and marks in Chrome. | Mike |
| 2026-12-03 | Chrome panel gets the bank by clipboard: web app **Send to Chrome Panel**, panel **Paste Bank** (works from Safari). Website offers a zip of just the extension (no Chrome Web Store, no fee); updates are by hand. Docs body insert parked; Doc comments (Mike's main use) work. | Mike |
| 2026-12-03 | Two programs: Espanso Helper (web app) is the workshop for writing, organising and exporting; the Chrome add-on becomes **MVPraise**, "a Chrome extension for my IB Comment Bank to support student feedback, MYP rubrics, and DP rubrics". No triggers shown in MVPraise. Replaces Send to Chrome Panel / Paste Bank / auto-sync. | Mike |
| 2026-12-03 | MVPraise tabs: Comments (Favourites as a pinned group on top, drag to reorder, add/edit comments and groups), Rubrics (toggle a strand's comment on by level, then Copy or Insert; replaces the Build tab), Setup (export, import, settings), so it can run on its own. Stars stay in MVPraise and survive updates. | Mike |
| 2026-12-03 | The web app's download puts the current bank inside MVPraise for the first install only; later changes come in through Setup → Import (Merge or Replace). MVPraise stays in this repo for now; it may get its own repo later. | Mike |
| 2026-12-03 | MVPraise: rubric grid comments stay out of Comments (Setup switch); criteria fold; DP IA grid set up from D1M-style codes. Task rubrics: Mike's Y9 U2 Bi–iv task-specific clarifications (Dec 2024) become a built-in, customisable task rubric for MYP 3 Criterion B with marks 1–8 (Mike chose built in for everyone, in the public repo). | Mike |
| 2026-12-03 | MVPraise is renamed **MVP Feedback** and moves to its own repo, `mvpoirier/mvp-feedback` (v1.0.2, same extension ID). The web app downloads its zip from that repo's GitHub Pages site and keeps its own copies of `feedback-core.js` and `task-rubrics.js`. | Mike |
| 2026-12-07 | Reviewer ideas from brief 09 (Live Preview and Row-Based Programmes editor, phone sidebar drawer, compact phone header) are all Later for now. Fixes from reports 07 and 08 are approved. | Mike |
| 2026-12-09 | UI and UX review: remove the Feedback Builder from Espanso Helper (marking is MVP Feedback's job); add a Compact List switch; keep the two apps' own colours and names (Programme and Group, Trigger and Shortcut). | Mike |
| 2026-12-24 | Audit: build the data-safety, everyday and upkeep fixes now; the look changes (New Comment box, cards, header, backup reminder, phone, Programmes preview) go to mock-ups first. | Mike |
| 2026-12-24 | Look: option A, Tidy Cards, desktop only (card buttons on the top row, Import and Save as PDF under More, trigger near the top of New Comment with More Options, export reminder). The phone menu, bigger phone arrows and Programmes preview stay Later. Side Editor (B) not chosen. | Mike |
| 2026-12-24 | From mock-ups: Select and Act for editing many comments at once (not the Table view), and a Tag List behind an Edit button beside Tags (not renaming on the tag's page). | Mike |
| 2026-12-29 | Fill-In Blanks and Find and Replace (`docs/ideas/`) wait: Mike decides after seeing Fable's mock-up. | Mike |
| 2026-12-29 | Build all four ideas in order, one release each: Backup History, Changes Since Last Export, Find and Replace, Fill-In Blanks. Each merge still needs Mike's tap; Fill-In Blanks needs his try in Espanso first. | Mike |
