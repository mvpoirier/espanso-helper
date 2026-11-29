# Report 03: Non-Coder Teacher Walkthrough

- **Model:** Gemini (Antigravity)
- **Effort or thinking level:** High
- **What I checked:** `index.html` (commit `f376ac8`, `main`), `README.md`, and `MVP Espanso Comment Bank 2026-11-05.yaml`. Walked through every task in headless Google Chrome (`Chrome/158.0.8127.36`) at large desktop (`1470 × 956`), laptop (`1280 × 800`), and phone (`390 × 844`, 2× DPR), plus dark mode (`prefers-color-scheme: dark`) and keyboard/dialog navigation.
- **What I couldn't check:** Testing on a physical phone touchscreen, Safari on macOS (including File → Add to Dock), and Windows/Linux Espanso folder workflows.

## Task 1: First-Visit Colleague Walkthrough

Walking through from a blank browser to an exported file ready for Espanso using only the page and `README.md`:

1. **Empty landing screen:** Friendly and clear (`"Your comment bank lives here"`), with three obvious paths. **Hesitation #1:** The body says `"Import your existing Espanso .yml file"` — a colleague who only installed Espanso once may not know *where* their Espanso file lives on their computer until they reach the Export dialog! The folder path (`~/Library/Application Support/espanso/match/`) is only shown on Export, not on Import.
2. **Importing the file:** Clicking `Import .yml` opens the file picker; after picking a file, the Import dialog clearly summarizes how many comments were found and auto-sorts them. **Hesitation #2:** Teachers who haven't seen `.yml` before have to guess that `.yml` / `.yaml` means their Espanso comment file.
3. **Browsing & editing:** Clean two-pane layout; immediately understandable. **Hesitation #3:** Opening **Programmes → Edit** drops the teacher into a monospace code-like text area with dash-indentation rules (`"Put each criterion underneath it on its own line, starting with a dash"`). A non-coder expects form rows or `+ Add Programme` / `+ Add Criterion` buttons, not a Markdown-style text buffer.
4. **Exporting:** The **Export for Espanso** dialog has clear step-by-step instructions, **but** they are **macOS-only** (`Finder`, `⌘⇧G`, `~/Library/Application Support/espanso/match/`). A colleague on Windows or a Chromebook/Linux machine gets stuck here. Also, there is no in-app Help button — someone visiting https://mvpoirier.github.io/espanso-helper/ directly from a shared link never sees `README.md`.

## Task 2: Everyday Jobs Rating

| Job | Rating | Reason |
|---|---|---|
| Find a comment by search | **Easy** | Instant search across text, triggers, tags, and criteria with yellow highlights and `⌘K` shortcut. |
| Add a comment | **OK** | Simple modal form and smart auto-suggested trigger, but `"Trigger"` and `"Short name"` are Espanso jargon for beginners, and clicking `+ New comment` when viewing a tag pre-fills only one tag. |
| Edit a comment | **Easy** | One click on **Edit** (or double-clicking any card) opens the comment with clear **Save** / **Cancel** buttons. |
| Move a comment to another criterion | **OK** | Easy once you know to open **Edit** and use the Programme/Criterion dropdowns, though there is no quick move control on the card itself, and editing the list of programmes/criteria requires dash-formatted plain text. |
| Tag a comment | **OK** | Typing comma-separated tags works, **but** `<input list="tagList">` (`index.html:163`) only autocompletes the *first* tag — after typing a comma, the browser stops offering existing tag suggestions, inviting accidental typos/duplicates. |
| Copy a comment | **Easy** | Single **Copy** button on every card with immediate `"Copied to clipboard"` toast feedback. |
| Delete and undo | **Easy** | Trash icon deletes cleanly and shows a 6-second toast with a clickable **Undo** button, backed up by header Undo/Redo buttons and `⌘Z`. |

## Task 3: Title Case, Unclear Labels, and Jargon Audit

Per `AGENTS.md` / Brief 03, **headings and buttons must use Title Case**. Almost every button and heading currently uses sentence case:

- **Sentence-case headings & buttons (violate Title Case):**
  - Header (`index.html:140-142`): `+ New comment` → `+ New Comment`; `Import .yml` → `Import File` (or `Import Bank`); `Export for Espanso` (OK, minor preposition lowercase).
  - Sidebar (`index.html:520, 534, 546`): `All comments` → `All Comments`; `No criterion` → `No Criterion`; `Clear sample comments` → `Clear Sample Comments`; `Start over (clear all)` → `Start Over (Clear All)`.
  - Empty screen & sample banner (`index.html:560-576`): `Your comment bank lives here` → `Your Comment Bank Lives Here`; `Import my Espanso file` → `Import Espanso File`; `Start from scratch` → `Start From Scratch`; `Try with sample comments` → `Try Sample Comments`; `Clear samples` → `Clear Samples`; `Import my file` → `Import My File`.
  - Cards (`index.html:596`): `Show all` / `Show less` → `Show All` / `Show Less`.
  - Dialogs (`index.html:153, 188, 215-216, 623, 854, 858`): `Edit comment` / `New comment` → `Edit Comment` / `New Comment`; `Programmes and criteria` → `Programmes and Criteria`; `Add to my bank` → `Add to My Bank`; `Replace my bank` → `Replace My Bank`; `Download a copy` → `Download a Copy`; `Save over <file>` → `Save Over <file>`.
- **Jargon without explanation:**
  - `Import .yml` (`:141`) and `Espanso .yml file` (`:561`): `.yml` is developer file-extension jargon; explain or say `"Espanso comment file (.yml)"`.
  - `triggers` in search placeholder (`:134`: `"Search comments, triggers and tags (⌘K)"`) — never explained until a user opens the Edit dialog (`"What you type to expand it"`). Saying `"shortcuts (triggers)"` is clearer for non-coders.
  - `Advanced Espanso settings` (`:636-637`): displays raw YAML (`vars:`, `form:`) in a monospace block with no plain-English summary of what it does.
  - `⌘K`, `⌘Z`, `⇧⌘Z`, `⌘⇧G` (`:134, 137, 138, 840`): macOS-only symbols with no `Ctrl` note for Windows teachers.

## Task 4 & 5: Layout (Desktop, Laptop, Phone), Dark Mode & Keyboard

- **Large (`1470 × 956`) and Laptop (`1280 × 800`):** Clean two-column layout, zero horizontal overflow (`scrollWidth = 1470` / `1280`), compact `63 px` header, comfortable `260 px` sidebar, readable card width (`max-width: 900px`).
- **Phone (`390 × 844`):** Zero horizontal overflow (`scrollWidth = 390`), **but two usability problems**:
  - The wrapping `<header>` (`194 px` tall) plus the open `<aside>` (`321 px` tall) eat **`515 px`** of the `844 px` screen, leaving only **`329 px`** (less than 40% of the screen — barely one comment card) for the comments list!
  - Card action buttons (`Copy`, `Edit`, trash icon) are `29 px` tall and tag chips are **`21 px` tall**, smaller than comfortable mobile tap targets (`40–44 px`).
- **Dark mode (`prefers-color-scheme: dark`):** Verified in Chrome: switches cleanly to dark charcoal (`rgb(24, 25, 26)` background, `rgb(35, 36, 38)` cards, `rgb(236, 236, 238)` text) with good contrast. No manual light/dark toggle exists if a user wants to override OS settings.
- **Keyboard:** Native `<dialog>` elements open and close cleanly on `Escape`; `⌘K` focuses search; `⌘N` opens New Comment; `⌘Z`/`⇧⌘Z` undo/redo outside text inputs. However, buttons, nav items, and tags lack explicit `:focus-visible` styling (only `.search input:focus` defines a custom accent ring at `index.html:44`).

## Findings

### 1. Nearly all headings and buttons use sentence case instead of Title Case

- **Severity:** Must fix
- **Evidence:** `index.html:140, 153, 188, 215-216, 520, 534, 546, 560-576, 596, 623, 854, 858` (20+ headings and buttons listed in Task 3 above) violate Mike's Title Case rule.
- **Suggested fix:** Convert every heading and button label in `index.html` (and matching button names in `README.md`) to Title Case.

### 2. Phone layout leaves less than 40% of the screen for comments, with small tap targets

- **Severity:** Should fix
- **Evidence:** Measured in Chrome at `390 × 844`: `<header>` wraps to `194 px` and `<aside>` occupies `321 px`, leaving only `329 px` for `#content`. `197` interactive buttons/chips (with 62 comments loaded) measure `21–29 px` tall (`Copy`: `50 × 29`, `Edit`: `42 × 29`, tags: `21 px` tall).
- **Suggested fix:** On screens `≤ 760 px`, collapse the sidebar behind a `"Filters / Programmes"` toggle button (or `<details>`) so comments get the full screen height, compact header actions onto fewer rows, and bump mobile button/tag min-height to at least `36–40 px`.

### 3. Editing programmes and criteria uses a raw dash-syntax text box that feels like coding

- **Severity:** Should fix
- **Evidence:** `index.html:186-199` (`#dlgProgs`): asks non-coders to type plain text with leading `-` dashes on separate lines (`"One programme per line. Put each criterion underneath it on its own line, starting with a dash."`), with no live preview or warning if a dash is forgotten (which turns a criterion into a brand-new programme!).
- **Suggested fix:** Replace the raw text area with a simple list editor (`+ Add Programme`, `+ Add Criterion`, inline rename/delete buttons), or at least show a live structured preview beside the text box before saving.

### 4. First-time import doesn't tell teachers where to find their Espanso file, and export instructions are macOS-only

- **Severity:** Should fix
- **Evidence:** `index.html:561` (empty state) and `index.html:141` (`Import .yml`) never mention where Espanso stores match files; `index.html:838-843` and `README.md:27` only give macOS Finder instructions (`⌘⇧G`, `~/Library/Application Support/espanso/match/`).
- **Suggested fix:** Add a short `"Where is my Espanso file?"` collapsible hint on the welcome screen and Import dialog (with both Mac and Windows paths: `%APPDATA%\espanso\match\` on Windows, `~/Library/Application Support/espanso/match/` on Mac), and include a brief Windows tab/line in the Export steps.

### 5. Tag input autocomplete stops working after the first comma, and keyboard focus rings are inconsistent

- **Severity:** Should fix
- **Evidence:** `index.html:162-165` uses a single `<input list="tagList">` for comma-separated tags (HTML `<datalist>` matches the whole input string, so once the teacher types `"graphs, "`, no suggestions appear). `index.html:44` styles `:focus` only for `.search input`, leaving buttons, nav items, and tags without a matching `:focus-visible` accent ring.
- **Suggested fix:** Show clickable existing-tag chips directly below the Tags input in the Edit dialog so teachers can tap to add/remove tags without spelling mistakes, and add a global `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }` rule.

## Top 5 Most Valuable Improvements (Ranked)

1. **Make the import/export flow truly beginner-friendly and cross-platform:** Rename `Import .yml` to `Import File`, add a `"Where is my Espanso file?"` helper on the start screen (Mac + Windows paths), and add a small `? Help` dialog inside the app so teachers don't need GitHub's `README.md`.
2. **Replace the dash-syntax `Programmes and Criteria` text area** with simple form inputs (`+ Add Programme`, `+ Add Criterion`, rename/delete) so non-coders can't accidentally turn criteria into programmes.
3. **Add clickable existing-tag chips inside the Edit Comment dialog** so tagging stays consistent and fast without relying on broken multi-tag `<datalist>` autocomplete.
4. **Collapse the sidebar on phone widths (`≤ 760 px`)** behind a toggle button and enlarge card buttons/tags so comments get full screen space on mobile.
5. **Apply Title Case across every heading and button** and add consistent `:focus-visible` keyboard focus outlines across the whole app.

## Questions for the Builder

- Is Espanso Helper aimed exclusively at macOS teachers (like Mike), or should Windows paths and `Ctrl` shortcuts also be shown?
- Would you like an in-app **Help** button/modal mirroring the key steps of `README.md` for colleagues who only receive the GitHub Pages link?

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed / Rejected / Needs Mike | |
| 2 | Confirmed / Rejected / Needs Mike | |
| 3 | Confirmed / Rejected / Needs Mike | |
| 4 | Confirmed / Rejected / Needs Mike | |
| 5 | Confirmed / Rejected / Needs Mike | |
