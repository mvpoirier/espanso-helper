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
- **Favourites:** click the ☆ on any comment. Your favourites have their own list in the sidebar, sit one click away in the Feedback Builder, and are added to the Chrome panel's favourites when you send your bank to it.
- **Recently Used** lists the last 10 comments you copied (kept in this browser only).
- **Same Wording** appears in the sidebar when two comments say exactly the same thing, or differ by just one word. Only the wording is checked, so triggers you repeat on purpose (like `\di`) are never flagged. Click **Keep Both** to stop flagging a pair.
- **Save as PDF** to get a readable copy of your bank, grouped by programme and criterion, with each shortcut beside its comment. Choose a title, an optional footer, portrait or landscape, and which programmes to include, then pick **PDF → Save as PDF** in the print window.

## Feedback Builder

Click **✚ Feedback Builder** at the top of the sidebar to turn several comments into one block of feedback.

- **Grid:** for a programme with a grid, each criterion has one row per strand and one column per level. Click one comment per strand (click it again, or **–**, to leave the strand out). Empty cells have **+ Write One**, so the grid also shows which comments are still missing.
- **MYP Sciences comes ready:** its grid (criteria A to D with their strands, levels 1–2 to 7–8) and the MYP 3 / MYP 5 switch are already set up. In the Feedback Builder, **Add MYP Starter Comments** fills every cell with an original starter comment for both years (128 in all, written in plain feedback language, not the IB rubric wording), with triggers such as `\m5bii56` (MYP 5, Bii, 5–6) and the tag `myp starter`. Edit them to suit; the button can be undone.
- **Setting up a grid:** the builder offers two ready-made grids. **Use the Codes in Your Comments** reads codes such as `D1M` at the start of your DP IA comments (strand D1, level M) and files every coded comment in one click. **Use the MYP Grid** gives criteria A to D their strands (A i–iii, B i–iv, C i–v, D i–iv) and the levels 1–2, 3–4, 5–6 and 7–8. Both can be undone, and both can be changed in **Programmes → Edit** (see the example there). Edit Comment has **Strand** and **Level** boxes to put a comment in its cell.
- **MYP 3 / MYP 5:** the MYP grid comes with a year switch, shown in the sidebar, the comment list, the Feedback Builder and the Chrome panel. Give a comment a **Year** in Edit Comment; comments without one show in both years.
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

## Chrome Side Panel (Beta)

A free Chrome add-on that shows your comment bank down the side of Chrome while you mark. Click a comment (or its **Insert** button) and it goes in at your cursor in the box you were typing in, such as a Google Docs comment, ManageBac or Toddle. **Copy** copies it instead. It isn't on the Chrome Web Store, so you install it from a folder.

- **Install (once):** in the web app, click **Get the Chrome Panel** (bottom of the sidebar) and **Download Chrome Panel (.zip)**. Unzip it and move the **Espanso Helper Chrome Panel** folder somewhere it can stay, such as Documents. In Chrome go to `chrome://extensions`, turn on **Developer mode** (top right), click **Load unpacked** and choose that folder. Pin the icon from the puzzle-piece menu.
- **Open it:** click the icon, or press ⌘⇧E.
- **Get your comments in:** click **Send to Chrome Panel** at the top of the web app (in Safari or Chrome), then **Paste Bank** in the panel. Do it again after you change your bank. If the web app is open in Chrome, the panel also updates by itself. You can still use **Settings → Import .yml…** with your exported file.
- **Where Insert works:** ManageBac, Toddle, and boxes in Google Docs such as comments. Add other sites under **Settings → Sites Allowed to Insert**. Anywhere else, or if a box refuses, the comment is copied and the panel tells you to press ⌘V. In the body of a Google Doc it copies for now.
- **Search and favourites:** type to search (⌘K), filter by programme (with the MYP 3 / MYP 5 switch for MYP), and star comments to keep them at the top.
- **Build tab:** the Feedback Builder grid in the panel. Pick a level for each strand (click again for the next comment in that cell, then none), tick other comments, add favourite or typed lines, and choose a level line. **Insert All** puts the whole block into the Google Docs comment or box you were typing in; **Copy** is the backup.
- **Triggers** such as `\www` keep working through Espanso itself. The panel shows them as reminders but doesn't expand them, so nothing is typed twice.
- **Privacy:** the panel keeps its copy of your comments in Chrome on your Mac. Nothing is uploaded. Paste Bank reads the clipboard only when you click it.
- **Update it:** download the zip again, replace the files in your folder with the new ones, and click the reload arrow on Espanso Helper at `chrome://extensions`. Keep the same folder so Chrome keeps your favourites and settings. The panel's Settings shows its version.

## Files

- `index.html`: the whole app (HTML, CSS and JavaScript in one file).
- `vendor/js-yaml.min.js`: [js-yaml](https://github.com/nodeca/js-yaml) 4.1.0 (MIT), used to read and write YAML.
- `extension/`: the Chrome side panel add-on (its own copy of js-yaml is in `extension/vendor/`).
- `myp-starter.js`: the original MYP Sciences starter comments.
- `extension/feedback-core.js`: the Feedback Builder's shared rules (grids, years, ordering, level lines), used by both the web app and the panel.
- `downloads/espanso-helper-chrome-panel.zip`: the same add-on, zipped for the download button. Rebuild it with `sh tools/zip-extension.sh` whenever `extension/` changes.
- `MVP Espanso Comment Bank 2026-11-05.yaml`: Mike's comment bank, handy for testing.

It also works offline: download the repository and double-click `index.html`.

Made by [Mike Poirier](https://mvpoirier.github.io/).

## For AI Agents

AI agents read [AGENTS.md](AGENTS.md) first. Reviewers follow [REVIEWER.md](REVIEWER.md) and take work from [docs/review/QUEUE.md](docs/review/QUEUE.md); the builder follows [CLAUDE.md](CLAUDE.md). Current state and open work: [docs/handoff.md](docs/handoff.md).
