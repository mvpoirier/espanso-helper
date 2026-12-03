# Espanso Helper

A lightweight helper for organizing, editing and creating [Espanso](https://espanso.org) comment bank files, without having to edit YAML by hand.

**Open it:** https://mvpoirier.github.io/espanso-helper/

Built for teacher feedback comment banks (IB MYP and DP Sciences, DP Internal Assessment, Extended Essay), but it works with any Espanso match file.

## What it does

- **Import** an existing Espanso `.yml` file (button, or drag the file onto the window).
- **Organize** comments by programme and criterion, and add tags. On first import it sorts comments using the headings already in your file.
- **Search** every comment, trigger and tag as you type (⌘K).
- **Add and edit** comments in a simple form. It warns about triggers that clash or overlap.
- **Copy** any comment to the clipboard with one click.
- **Delete** a comment with its trash button, and **undo or redo** any change (⌘Z / ⇧⌘Z, or the arrows at the top).
- **Start Over (Clear All)** at the bottom of the sidebar clears every comment (also undoable). If you tried the sample comments, **Clear Samples** removes them.
- **Restore Previous Bank** brings back the comments you had before your last Start Over or Replace My Bank, even after closing the page.
- **Export for Espanso** to get a clean `.yml` file to put in your Espanso match folder.
- **Favourites:** click the ☆ on any comment. Your favourites have their own list in the sidebar, sit one click away in the Feedback Builder, and go into MVPraise with your bank when you download it.
- **Recently Used** lists the last 10 comments you copied (kept in this browser only).
- **Same Wording** appears in the sidebar when two comments say exactly the same thing, or differ by just one word. Only the wording is checked, so triggers you repeat on purpose (like `\di`) are never flagged. Click **Keep Both** to stop flagging a pair.
- **Save as PDF** to get a readable copy of your bank, grouped by programme and criterion, with each shortcut beside its comment. Choose a title, an optional footer, portrait or landscape, and which programmes to include, then pick **PDF → Save as PDF** in the print window.

## Feedback Builder

Click **✚ Feedback Builder** at the top of the sidebar to turn several comments into one block of feedback.

- **Grid:** for a programme with a grid, each criterion has one row per strand and one column per level. Click one comment per strand (click it again, or **–**, to leave the strand out). Empty cells have **+ Write One**, so the grid also shows which comments are still missing.
- **MYP Sciences comes ready:** its grid (criteria A to D with their strands, levels 1–2 to 7–8) and the MYP 3 / MYP 5 switch are already set up. In the Feedback Builder, **Add MYP Starter Comments** fills every cell with an original starter comment for both years (128 in all, written in plain feedback language, not the IB rubric wording), with triggers such as `\m5bii56` (MYP 5, Bii, 5–6) and the tag `myp starter`. Edit them to suit; the button can be undone.
- **Setting up a grid:** the builder offers two ready-made grids. **Use the Codes in Your Comments** reads codes such as `D1M` at the start of your DP IA comments (strand D1, level M) and files every coded comment in one click. **Use the MYP Grid** gives criteria A to D their strands (A i–iii, B i–iv, C i–v, D i–iv) and the levels 1–2, 3–4, 5–6 and 7–8. Both can be undone, and both can be changed in **Programmes → Edit** (see the example there). Edit Comment has **Strand** and **Level** boxes to put a comment in its cell.
- **MYP 3 / MYP 5:** the MYP grid comes with a year switch, shown in the sidebar, the comment list, the Feedback Builder and MVPraise. Give a comment a **Year** in Edit Comment; comments without one show in both years.
- **Other comments** without a strand or level appear as a tick list under the grid, and programmes without a grid use the tick list only.
- **Your Feedback** (right) puts everything in criterion and strand order. Add an optional opening line, a level line per criterion (for example "MYP 5 · Criterion B (Inquiring and designing): 5–6"; the builder only hints at the most common level, you decide), and extra lines such as www and ebi from your favourites, a search, or typed. Choose one per line or one paragraph, then **Copy Feedback**.
- Strand, level, year and favourites are saved in the same `# comment-bank-meta:` line as programmes and tags, so the exported file still loads in Espanso unchanged.

## Privacy

Everything runs in your browser. Your comments are never uploaded anywhere. They are kept in the browser's local storage on your computer, and the exported `.yml` file is your backup. If the browser can't save (for example, its storage is full), a red banner asks you to export straight away.

## Installing the exported file

1. Click **Export for Espanso**, then **Download**.
2. In Finder press ⌘⇧G, paste `~/Library/Application Support/espanso/match/` and press Return.
3. Drag the downloaded file in, replacing the old one. Espanso reloads by itself.

In Chrome or Edge, if you opened the file with **Import .yml**, you can instead choose **Save Over** to write straight back to it.

The exported file keeps your programmes, criteria and tags on a single comment line (`# comment-bank-meta: ...`) that Espanso ignores, so importing it again restores everything. Advanced Espanso settings such as forms and variables are kept exactly as they are.

## Use it like a Mac app

In Safari, open the page and choose **File → Add to Dock**. It then opens in its own window with its own icon. Note that the Dock version keeps its own separate copy of your comments, so import your `.yml` there once.

## MVPraise for Chrome

**MVPraise** is a free Chrome add-on for marking, made by [Mike Poirier](https://mvpoirier.github.io/): your IB comment bank down the side of Chrome, with rubric toggles for MYP and DP. Click a comment and it goes in at your cursor, such as a Google Docs comment, ManageBac or Toddle. It isn't on the Chrome Web Store, so you install it from a folder. Espanso Helper is the workshop for writing, organising and exporting comments; MVPraise is the marking tool, and it can also run on its own.

- **Install (once):** in the web app, click **Get MVPraise for Chrome** (bottom of the sidebar), then **Download MVPraise (.zip)**. Your current bank goes inside the download (built in your browser, never uploaded), so MVPraise opens with your comments ready. Unzip it and move the **MVPraise** folder somewhere it can stay, such as Documents. In Chrome go to `chrome://extensions`, turn on **Developer mode** (top right), click **Load unpacked** and choose that folder. Pin the icon from the puzzle-piece menu.
- **Open it:** click the icon, or press ⌘⇧E. There are three tabs: Comments, Rubrics and Setup.
- **Comments:** search (⌘K), click a comment to insert it, ✎ to edit, ⧉ to copy. **★ Favourites** is a group pinned at the top; star any comment to add it. Groups fold open and shut, and so does each criterion inside a group. Rubric grid comments (ones with a strand and level, such as the MYP starters and coded DP IA comments) stay out of Comments and live in Rubrics; **Setup → Also show rubric grid comments in Comments** brings them back. Drag the ⋮⋮ handle to reorder comments, move them to another group, reorder favourites, or reorder whole groups. **+ Add** makes a new comment or group; a group's ⋯ menu renames it, edits its criteria, sets up its rubric grid or deletes it (with Undo). Shortcuts (triggers) aren't shown: they stay with Espanso.
- **Rubrics:** pick a rubric (for example MYP Sciences, with the MYP 3 / MYP 5 switch, or DP Internal Assessment, whose grid MVPraise sets up by itself from codes such as `D1M` at the start of your comments: strand D1, level 🟢 M) and a criterion, then tap a level on each strand to turn its comment on; tap again to turn it off. An empty cell shows **+** to write its comment, and ✎ beside a comment that's on edits it. **Task rubrics** (📋 in the dropdown) are rubrics for one task, with a column per mark: **Y9 U2 Lab Design** (MYP 3, Criterion B, marks 1–8) comes built in. The ⋯ menu beside the dropdown duplicates a rubric for a new task (or makes a task rubric from MYP Sciences), edits its rows and columns, renames it or deletes it. Task rubrics stay out of the Comments tab. The comments you turned on gather at the bottom: **Insert** puts them in, one per line, **Copy** copies them, and **✕ Clear** turns them all off. Toggles clear after Insert (you can change this in Setup).
- **Setup:** **Export Backup (.json)** keeps everything (groups, order, stars, grids). **Export for Espanso (.yml)** gives a file Espanso and this web app can read (comments written in MVPraise get a shortcut like `\mvp1`). **Import** takes a backup or a .yml and asks **Merge (Keep Mine)** or **Replace All**. Also: rubric grids, settings, and Sites Allowed to Insert.
- **Where Insert works:** ManageBac, Toddle, and boxes in Google Docs such as comments. Add other sites under **Setup → Sites Allowed to Insert**. Anywhere else, or if a box refuses, the comment is copied and MVPraise tells you to press ⌘V. In the body of a Google Doc it copies.
- **Update it:** download again, replace the files in your MVPraise folder, and click the reload arrow on MVPraise at `chrome://extensions`. Your comments, order and stars in MVPraise are kept. If the download carries a newer bank, the Setup tab offers to merge it in, replace yours, or ignore it.
- **Privacy:** MVPraise keeps your comments in Chrome on your Mac. Nothing is uploaded.

## Files

- `index.html`: the whole app (HTML, CSS and JavaScript in one file).
- `vendor/js-yaml.min.js`: [js-yaml](https://github.com/nodeca/js-yaml) 4.1.0 (MIT), used to read and write YAML.
- `extension/`: MVPraise, the Chrome add-on (its own copy of js-yaml is in `extension/vendor/`).
- `myp-starter.js`: the original MYP Sciences starter comments.
- `extension/task-rubrics.js`: built-in task rubrics (Mike's Y9 U2 Lab Design, MYP 3 Criterion B), added once to a bank by the web app and MVPraise.
- `extension/feedback-core.js`: the Feedback Builder's shared rules (grids, years, ordering, level lines), used by both the web app and MVPraise.
- `downloads/mvpraise.zip`: MVPraise zipped with no comments in it. The download button adds the teacher's bank to it in the browser. Rebuild it with `sh tools/zip-extension.sh` whenever `extension/` changes.
- `MVP Espanso Comment Bank 2026-11-05.yaml`: Mike's comment bank, handy for testing.

It also works offline: download the repository and double-click `index.html`.

Made by [Mike Poirier](https://mvpoirier.github.io/).

## For AI Agents

AI agents read [AGENTS.md](AGENTS.md) first. Reviewers follow [REVIEWER.md](REVIEWER.md) and take work from [docs/review/QUEUE.md](docs/review/QUEUE.md); the builder follows [CLAUDE.md](CLAUDE.md). Current state and open work: [docs/handoff.md](docs/handoff.md).
