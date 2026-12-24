# Builder's Check: Reports 12 and 13, and the 24 December Audit

Checked by Claude (builder, Opus 5.6) on 2026-12-24 against `index.html` on `main` (`679a569`). Findings 12-1 and 12-2 were reproduced in Chromium; the rest were traced in the code and README.

| # | Finding | Verdict | Outcome |
|---|---|---|---|
| 12-1 | Dropping a comment where it was adds an empty Undo step | Confirmed | Built |
| 12-2 | Include MYP Rubric Strand Comments stays ticked | Confirmed | Built: starts off each time Export opens |
| 12-3 | Reorder arrows are small on a phone | Confirmed (Idea) | Later (Mike, 24 Dec: polish is desktop only) |
| 13-1 | Export step 1 says Download when Save Over is offered | Confirmed | Built |
| 13-2 | README leaves `mvp_espanso.yaml` out of Files | Confirmed | Built |
| 13-3 | README default-bank wording | Confirmed | Built |
| 13-4 | README button names in the export steps | Confirmed (Idea) | Built |
| 13-5 | "Organize" next to "programme" | Confirmed (Idea) | Built |

## Claude's Own Audit (Not Independent), Built After Mike's Go on 2026-12-24

**Data safety and export**
- Esc after an earlier Save or Replace repeated it in Safari (from WebKit's source; imitated in Chromium, not run in Safari).
- Image, Markdown and HTML matches were exported with an empty `replace:`, which Espanso uses first.
- Undo after Replace left Save Over pointing at the other file.
- Add to My Bank dropped `global_vars`.
- Saving the Programmes box dropped `task` and `critLevels`.
- The status said "All changes exported" when strand comments were left out.

**Everyday**
- Stray "null" in Export; double-clicking a button opened Edit; search only covered the open page; blank or stale ⌘P; Undo removed later stars; form and regex comments couldn't be saved; samples mixed into an import; long messages vanished too soon; blank and repeated programme names; empty page after undoing a rename; a comment repeated in two programmes lost one place; a removed MYP grid came back on import; Duplicate dropped a comment's variables; wrong word named in Same Wording; Strand, Level and Year boxes showed for every programme, even without a grid.

**Known and left:** a 1,000-comment bank takes about 0.3 s to redraw, nearly all of it the Same Wording check.

`meta.items` keys can now end in `~2`, `~3` for a repeated trigger and wording. MVP Feedback ignores those and uses the first place.
