# Espanso Helper

A lightweight helper for organising, editing and creating [Espanso](https://espanso.org) comment bank files, without having to edit YAML by hand.

**Open it:** https://mvpoirier.github.io/espanso-helper/

Built for teacher feedback comment banks (IB MYP and DP Sciences, DP Internal Assessment, Extended Essay), but it works with any Espanso match file.

## What It Does

- **Starts with the MVP Comment Bank:** on your first visit it loads [Mike Poirier](https://mvpoirier.github.io/)'s comment bank (MYP Sciences with MYP 3 / MYP 5, DP IA, General and the Y9 U2 Lab Design task rubric), the same file MVP Feedback ships with. If you already have a bank, a newer MVP Comment Bank is offered in a banner: **Add to My Bank** (adds new comments and any new criteria or grids, and keeps a backup), **Replace My Bank** (your old one is kept as a backup) or **Ignore**. Undo straight after brings the offer back. After Start Over, **Load the MVP Comment Bank** brings it back.
- **Import** an existing Espanso `.yml` file (button, or drag the file onto the window).
- **Organise** comments by programme and criterion, and add tags (tags you've used before show as chips under the Tags box: click one to add it). On first import it sorts comments using the headings already in your file.
- **Search** every comment, trigger and tag as you type (⌘K).
- **Add and edit** comments in a simple form. It warns about triggers that clash or overlap.
- **Copy** any comment to the clipboard with one click.
- **Delete** a comment with its trash button, and **undo or redo** any change (⌘Z / ⇧⌘Z, or the arrows at the top).
- **Start Over (Clear All)** at the bottom of the sidebar clears every comment (also undoable). If you tried the sample comments, **Clear Sample Comments** removes them.
- **Restore Previous Bank** brings back the comments you had before your last Start Over or Replace My Bank, even after closing the page.
- **Export for Espanso** to get a clean `.yml` file to put in your Espanso match folder.
- **Favourites:** click the ☆ on any comment. Your favourites have their own list in the sidebar, sit one click away in the Feedback Builder, and go into MVP Feedback with your bank when you download it.
- **Recently Used** lists the last 10 comments you copied (kept in this browser only).
- **Same Wording** appears in the sidebar when two comments say exactly the same thing, or differ by just one word. Only the wording is checked, so triggers you repeat on purpose (like `\di`) are never flagged. Click **Keep Both** to stop flagging a pair.
- **Save as PDF** to get a readable copy of your bank, grouped by programme and criterion, with each shortcut beside its comment. Choose a title, an optional footer, portrait or landscape, and which programmes to include, then pick **PDF → Save as PDF** in the print window.

## Feedback Builder

Click **✚ Feedback Builder** at the top of the sidebar to turn several comments into one block of feedback.

- **Grid:** for a programme with a grid, each criterion has one row per strand and one column per level. Click one comment per strand (click it again, or **–**, to leave the strand out). Empty cells have **+ Write One**, so the grid also shows which comments are still missing.
- **MYP Sciences comes ready:** its grid (criteria A to D with their strands, levels 1–2 to 7–8) and the MYP 3 / MYP 5 switch are already set up. In the Feedback Builder, **Add MYP Starter Comments** fills every cell with an original starter comment for both years (127 in all, written in plain feedback language, not the IB rubric wording), with triggers such as `\m5bii56` (MYP 5, Bii, 5–6) and the tag `myp starter`. Edit them to suit; the button can be undone.
- **Setting up a grid:** the builder offers two ready-made grids. **Use the Codes in Your Comments** reads codes such as `D1M` at the start of your DP IA comments (strand D1, level M) and files every coded comment in one click. **Use the MYP Grid** gives criteria A to D their strands (A i–iii, B i–iv, C i–v, D i–iv) and the levels 1–2, 3–4, 5–6 and 7–8. Both can be undone, and both can be changed in **Programmes → Edit** (see the example there). Edit Comment has **Strand** and **Level** boxes to put a comment in its cell.
- **MYP 3 / MYP 5:** the MYP grid comes with a year switch, shown in the sidebar, the comment list, the Feedback Builder and MVP Feedback. Give a comment a **Year** in Edit Comment; comments without one show in both years.
- **Other comments** without a strand or level appear as a tick list under the grid, and programmes without a grid use the tick list only.
- **Your Feedback** (right) puts everything in criterion and strand order. Add an optional opening line, a level line per criterion (for example "MYP 5 · Criterion B (Inquiring and designing): 5–6"; the builder only hints at the most common level, you decide), and extra lines such as www and ebi from your favourites, a search, or typed. Choose one per line or one paragraph, then **Copy Feedback**.
- Strand, level, year and favourites are saved in the same `# comment-bank-meta:` line as programmes and tags, so the exported file still loads in Espanso unchanged.

## Privacy

Everything runs in your browser. Your comments are never uploaded anywhere (the app only downloads the MVP Comment Bank and the MVP Feedback add-on from Mike's site). They are kept in the browser's local storage on your computer, and the exported `.yml` file is your backup. If the browser can't save (for example, its storage is full), a red banner asks you to export straight away.

## Installing the Exported File

1. Click **Export for Espanso**, then **Download**.
2. In Finder press ⌘⇧G, paste `~/Library/Application Support/espanso/match/` and press Return.
3. Drag the downloaded file in, replacing the old one. Espanso reloads by itself.

In Chrome or Edge, if you opened the file with **Import .yml**, you can instead choose **Save Over** to write straight back to it.

The exported file keeps your programmes, criteria and tags on a single comment line (`# comment-bank-meta: ...`) that Espanso ignores, so importing it again restores everything. Advanced Espanso settings such as forms, regex matches and variables are kept exactly as they are. If you open Espanso Helper in two tabs and change the bank in one, the other shows a banner asking you to reload.

## Use It Like a Mac App

In Safari, open the page and choose **File → Add to Dock**. It then opens in its own window with its own icon. Note that the Dock version keeps its own separate copy of your comments, so import your `.yml` there once.

## MVP Feedback for Chrome

**MVP Feedback** (formerly MVPraise) is a free Chrome add-on for marking, made by [Mike Poirier](https://mvpoirier.github.io/): your IB comment bank down the side of Chrome, with rubric toggles for MYP and DP. Click a comment and it goes in at your cursor, such as a Google Docs comment, ManageBac or Toddle. Espanso Helper is the workshop for writing, organising and exporting comments; MVP Feedback is the marking tool.

To get it, click **Get MVP Feedback for Chrome** (bottom of the sidebar), then **Download MVP Feedback (.zip)**. Your current bank goes inside the download, built in your browser and never uploaded. MVP Feedback now has its own repo, with install steps and everything it does: [github.com/mvpoirier/mvp-feedback](https://github.com/mvpoirier/mvp-feedback).

## Files

- `index.html`: the whole app (HTML, CSS and JavaScript in one file).
- `vendor/js-yaml.min.js`: [js-yaml](https://github.com/nodeca/js-yaml) 4.1.0 (MIT), used to read and write YAML.
- `myp-starter.js`: the original MYP Sciences starter comments.
- `task-rubrics.js`: built-in task rubrics (Mike's Y9 U2 Lab Design, MYP 3 Criterion B), added once to a bank. MVP Feedback has its own copy; keep the two the same.
- `feedback-core.js`: the Feedback Builder's rules (grids, years, ordering, level lines). MVP Feedback has its own copy; keep the two the same.
- `MVP Espanso Comment Bank 2026-11-05.yaml`: Mike's comment bank, handy for testing.

It also works offline: download the repository and double-click `index.html`.

Made by [Mike Poirier](https://mvpoirier.github.io/).

## For AI Agents

AI agents read [AGENTS.md](AGENTS.md) first. Reviewers follow [REVIEWER.md](REVIEWER.md) and take work from [docs/review/QUEUE.md](docs/review/QUEUE.md); the builder follows [CLAUDE.md](CLAUDE.md). Current state and open work: [docs/handoff.md](docs/handoff.md).
