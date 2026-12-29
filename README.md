# Espanso Helper

A lightweight helper for organising, editing and creating [Espanso](https://espanso.org) comment bank files, without having to edit YAML by hand.

**Open it:** https://mvpoirier.github.io/espanso-helper/

Built for teacher feedback comment banks (IB MYP and DP Sciences, DP Internal Assessment, Extended Essay), but it works with any Espanso match file.

## What It Does

- **Starts with the MVP Comment Bank:** on your first visit it loads [Mike Poirier](https://mvpoirier.github.io/)'s own Espanso comment bank (64 everyday comments, kept in this app). The rubric comments and task rubrics belong to MVP Feedback, which keeps its own separate bank, so they are left out here. If the bank file changes, a banner offers **Add to My Bank** (adds new comments and any missing programmes or criteria, and keeps a backup), **Replace My Bank** (your old one is kept as a backup) or **Ignore**. Pressing Undo straight after **Add to My Bank** or **Replace My Bank** brings the offer back. After Start Over, **Load the MVP Comment Bank** brings it back.
- **Reorder comments:** open a criterion and use the ▲/▼ buttons, or drag the ⠿ handle, to move a comment within its group. The order is kept in the exported file and in Save as PDF. Undo works.
- **Import** an existing Espanso `.yml` file (**More → Import .yml**, or drag the file onto the window).
- **Organise** comments by programme and criterion, and add tags (tags you've used before show as chips under the Tags box: click one to add it). On first import it sorts comments using the headings already in your file.
- **Search** comments, triggers and tags as you type (⌘K). It also looks inside Markdown, HTML, form and image comments, and `#graphs` finds that tag. Inside a programme it searches that programme, and offers **Search All Comments** when there are matches elsewhere.
- **Add and edit** comments in a simple form. Strand, level, year and short name are under **More Options**, which says what is already set. It warns about triggers that clash or overlap. ⌘Return saves from any box. If you close the form with unsaved typing, **Keep Editing** brings it back, and if a new comment is filed on another page, **Show** takes you there.
- **Select** (above the list) puts a tick box on every comment. Tick the ones you want (Shift-click ticks everything in between), then use the bar at the bottom to move them, add or remove a tag, or delete them. Each action is one Undo. Only comments on show can be selected.
- **Tag list:** **Edit** beside Tags renames a tag on every comment, joins two tags into one, or removes a tag.
- **Copy** any comment to the clipboard with one click.
- **Delete** a comment with its trash button, and **undo or redo** any change (⌘Z / ⇧⌘Z, or the arrows at the top).
- **Start Over (Clear All)** at the bottom of the sidebar clears every comment (also undoable). If you tried the sample comments, **Clear Sample Comments** removes them.
- **Restore Previous Bank** opens **Backups**: the last three banks from before a Start Over, Replace My Bank, Add to My Bank or Restore, kept even after closing the page. Look Inside shows a backup's first comments, and Restore swaps it with the bank you have. Undo puts the backups back as they were too, and the app says so if a backup couldn't be kept.
- **Export for Espanso** to get a clean `.yml` file to put in your Espanso match folder. MYP rubric strand comments (used only by MVP Feedback) are left out unless you tick **Include MYP Rubric Strand Comments**; tick it for a full backup. The box starts off each time, unless the file you opened already has those comments (so **Save Over** never removes them without telling you), and the line at the top right says when your last export left some out.
- **Fill-In Blanks:** in New Comment or Edit Comment, **Add Blank** puts a blank in the text (select a word first to turn it into one), and **Today's Date** puts in the date. Each blank is Type Anything, Type Several Lines or Pick from a List, and a preview shows the window Espanso will open when you type the trigger. These are Espanso's own forms, so the exported file needs nothing extra, and forms already in your file open in the same editor. A blank's name can have letters, numbers and _ only (the box says so if one won't work), and a comment with both blanks and a date is written the longer way Espanso needs to keep both. MVP Feedback can't fill in blanks, so its download leaves these comments out.
- **Find and Replace** (under More): change wording across the comments on show. It lists every comment that would change with the old and new words, each with a tick box, and changes them as one Undo step. Triggers, tags and short names are never changed, and comments that use an Espanso form, Markdown, HTML or an image are skipped.
- **Changes Since Your Last Export:** click the count at the top right to see which comments were added, reworded, moved, retagged or deleted since the file Espanso last got, with the old and new words side by side. **Show** goes to a comment and **Put Back** returns a deleted one. The copy it compares with stays in your browser, and also appears in Backups as Last Export.
- **Export reminder:** the top right shows how many changes are waiting and when you last exported. It is highlighted after 20 changes, or two weeks with changes waiting, because the exported file is your backup.
- **Cards or Compact:** the switch above the list shows a card for each comment, or one line each (about three times as many per screen; click a line to read the whole comment). Your choice is remembered.
- **Favourites:** click the ☆ on any comment. Your favourites have their own list in the sidebar, and go into MVP Feedback with your bank when you download it.
- **Recently Used** lists the last 10 comments you copied (kept in this browser only).
- **Same Wording** appears in the sidebar when two comments say exactly the same thing, or differ by just one word. Only the wording is checked, so triggers you repeat on purpose (like `\di`) are never flagged. Click **Keep Both** to stop flagging a pair.
- **Save as PDF** (in the **More** menu) to get a readable copy of your bank, grouped by programme and criterion, with each shortcut beside its comment. Choose a title, an optional footer, portrait or landscape, and which programmes to include, then pick **PDF → Save as PDF** in the print window. ⌘P prints the whole bank with the same settings.

## Rubric Grids

Marking with rubrics (picking a comment per strand and inserting the lot) is done in [MVP Feedback](https://mvpoirier.github.io/mvp-feedback/), the Chrome add-on. Espanso Helper keeps the grid behind it, so your bank carries every comment's strand and level.

- **Grid:** a programme with a grid gives each criterion its strands (rows) and levels (columns). Edit Comment has **Strand** and **Level** boxes to put a comment in its cell, and each comment shows its place, such as `Bii 5–6`.
- **MYP Sciences comes ready:** its grid (criteria A to D with their strands, levels 1–2 to 7–8) and the MYP 3 / MYP 5 switch are already set up. On the MYP Sciences page, **Add MYP Starter Comments** fills every cell with an original starter comment for both years (127 in all, written in plain feedback language, not the IB rubric wording), with triggers such as `\m5bii56` (MYP 5, Bii, 5–6) and the tag `myp starter`. Edit them to suit; the button can be undone.
- **Setting up a grid:** when a programme's comments start with codes such as `D1M` (strand D1, level M), its page offers **Use the Codes in Your Comments**, which files every coded comment in one click (it can be undone). Any grid can be changed in **Programmes → Edit** (see the example there).
- **MYP 3 / MYP 5:** the MYP grid comes with a year switch, shown in the sidebar, the comment list and MVP Feedback. Give a comment a **Year** in Edit Comment; comments without one show in both years.
- Strand, level, year and favourites are saved in the same `# comment-bank-meta:` line as programmes and tags, so the exported file still loads in Espanso unchanged.

## Privacy

Everything runs in your browser. Your comments are never uploaded anywhere (the app only downloads the MVP Feedback add-on from Mike's site). They are kept in the browser's local storage on your computer, and the exported `.yml` file is your backup. If the browser can't save (for example, its storage is full), a red banner asks you to export straight away.

## Installing the Exported File

1. Click **Export for Espanso**, then **Download** (or **Download a Copy**).
2. In Finder press ⌘⇧G, paste `~/Library/Application Support/espanso/match/` and press Return.
3. Drag the downloaded file in, replacing the old one. Espanso reloads by itself.

In Chrome or Edge, if you opened the file with **More → Import .yml**, you can instead choose **Save Over (file name)** to write straight back to it. If the file was changed somewhere else since you opened it, Espanso Helper warns you first.

The exported file keeps your programmes, criteria and tags on a single comment line (`# comment-bank-meta: ...`) that Espanso ignores, so importing it again restores everything. Advanced Espanso settings such as forms, images, Markdown, HTML, regex matches and variables are kept exactly as they are. **Add to My Bank** also brings in a file's shared variables (`global_vars`); if you both have one with the same name, yours is kept. If you open Espanso Helper in two tabs and change the bank in one, the other shows a banner asking you to reload.

## Use It Like a Mac App

In Safari, open the page and choose **File → Add to Dock**. It then opens in its own window with its own icon. Note that the Dock version keeps its own separate copy of your comments, so import your `.yml` there once.

## MVP Feedback for Chrome

**MVP Feedback** (formerly MVPraise) is a free Chrome add-on for marking, made by [Mike Poirier](https://mvpoirier.github.io/): your IB comment bank down the side of Chrome, with rubric toggles for MYP and DP. Click a comment and it goes in at your cursor, such as a Google Docs comment, ManageBac or Toddle. Espanso Helper is the workshop for writing, organising and exporting comments; MVP Feedback is the marking tool.

To get it, click **Get MVP Feedback for Chrome** (bottom of the sidebar), then **Download MVP Feedback (.zip)**. Your current bank goes inside the download, built in your browser and never uploaded. MVP Feedback now has its own repo, with install steps and everything it does: [github.com/mvpoirier/mvp-feedback](https://github.com/mvpoirier/mvp-feedback).

## Files

- `index.html`: the whole app (HTML, CSS and JavaScript in one file).
- `vendor/js-yaml.min.js`: [js-yaml](https://github.com/nodeca/js-yaml) 4.1.1 (MIT), used to read and write YAML.
- `myp-starter.js`: the original MYP Sciences starter comments.
- `feedback-core.js`: the rubric grid rules (grids, years, ordering). MVP Feedback has its own copy; keep the two the same.
- `mvp_espanso.yaml`: the built-in default comment bank (64 everyday comments, loaded on your first visit).
- `sw.js`: keeps a copy of the app's files so it opens offline. It never handles your comments.
- `test/browser.js`: automatic browser tests (`node test/browser.js`, needs Playwright).
- `MVP Espanso Comment Bank 2026-11-05.yaml`: Mike's comment bank, handy for testing.

After one visit the live page and the Dock app also open without the internet. Online, you get the newest version, unless the site takes more than a few seconds to answer. You can also download the repository and double-click `index.html`.

Made by [Mike Poirier](https://mvpoirier.github.io/).

## For AI Agents

AI agents read [AGENTS.md](AGENTS.md) first. Reviewers follow [REVIEWER.md](REVIEWER.md) and take work from [docs/review/QUEUE.md](docs/review/QUEUE.md); the builder follows [CLAUDE.md](CLAUDE.md). Current state and open work: [docs/handoff.md](docs/handoff.md).
