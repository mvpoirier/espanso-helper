# Report 06: README and In-App Help Proofread

- **Model:** Gemini (Antigravity)
- **Effort or thinking level:** Medium
- **What I checked:** All visible text in `README.md` (lines 1–78) and `index.html` (all headings, buttons, dialogs, banners, tooltips, toasts, Feedback Builder copy, Save as PDF dialog, and MVP Feedback dialog) at `main` (`f901d70`), cross-checked against live app behaviour in headless Chromium and `myp-starter.js`.
- **What I couldn't check:** `extension/sidepanel.html` and `extension/sidepanel.js` were moved to `mvpoirier/mvp-feedback` in PR #23 (`944c717`) and are no longer in this repository.

## Summary of Edits

| Where | Current text | Suggested text | Why | Severity |
|---|---|---|---|---|
| `README.md:9` | `## What it does` | `## What It Does` | Hard rule (`AGENTS.md`): Title Case for headings and buttons. | **Must fix** |
| `README.md:42` | `## Installing the exported file` | `## Installing the Exported File` | Hard rule (`AGENTS.md`): Title Case for headings and buttons. | **Must fix** |
| `README.md:52` | `## Use it like a Mac app` | `## Use It Like a Mac App` | Hard rule (`AGENTS.md`): Title Case for headings and buttons. | **Must fix** |
| `README.md:31` | `(128 in all, written in plain feedback language, not the IB rubric wording)` | `(127 in all, written in plain feedback language, not the IB rubric wording)` | Fact mismatch: PR #25 (`f901d70`) merged MYP 3 and MYP 5 A i 1–2 into one shared comment (`MYP_STARTER.length` is now 127, not 128). | **Should fix** |
| `index.html:858` vs `index.html:913` & `README.md:18` | Sidebar button: `Clear Sample Comments`; sample banner button & README: `Clear Samples` | Use `Clear Sample Comments` (or `Clear Samples`) in all three places | Same action has two different names on screen at the same time. | **Should fix** |
| `index.html:387` | `<p><strong>First time</strong></p>` | `<p><strong>First Time</strong></p>` | Acts as a subheading inside `#dlgPanel` (matches Title Case rule). | **Should fix** |
| `README.md:3, 13` vs `README.md:58` | `organizing`, `Organize` vs `organising` | Pick one spelling (`organizing`/`Organize` or `organising`/`Organise`) consistently throughout `README.md` | Mixes US (`-iz-`) and UK (`-is-`) spelling in the same document. | **Should fix** |
| `README.md:35` | `extra lines such as www and ebi` | `extra lines such as WWW and EBI` | Acronyms (`What Went Well`, `Even Better If`) read more clearly in caps for teachers. | **Idea** |
| `README.md:40` | `Everything runs in your browser. Your comments are never uploaded anywhere.` | `Everything runs in your browser. Your comments are never uploaded anywhere (the app only downloads Mike's starter bank and the blank Chrome add-on from this site).` | Clarifies why a network request happens on load / download without undermining the privacy guarantee. | **Idea** |
| `index.html:1168` | `Level line for ${FB.critShort(cr)}` | `Level Line for ${FB.critShort(cr)}` | Consistent with Title Case form labels elsewhere (`Page Orientation`, `Programmes to Include`). | **Idea** |
| `index.html:1569` | `regex: ` + `c.extra.regex` (in Save as PDF) | `pattern: ` (or keep `regex:` with a short note) | `regex` is programmer jargon if a teacher ever prints a bank containing a regex match. | **Idea** |
| `index.html:371` | `Your Mac's print window opens next. Choose **PDF → Save as PDF** at the bottom left (in Chrome, set Destination to **Save as PDF**). If the pages come out the wrong way round, change the orientation there too.` | `Your Mac's print window opens next. Choose **PDF → Save as PDF** (in Chrome, set Destination to **Save as PDF**). If the page turns the wrong way, switch portrait/landscape there too.` | Slightly tighter wording (~10 words shorter, same meaning). | **Idea** |

## Findings

### 1. Three `README.md` headings violate the Title Case hard rule

- **Severity:** Must fix
- **Evidence:** `README.md:9` (`## What it does`), `README.md:42` (`## Installing the exported file`), `README.md:52` (`## Use it like a Mac app`). `AGENTS.md` lists **Title Case for headings and buttons** as a hard rule.
- **Suggested fix:** Change them to `## What It Does`, `## Installing the Exported File`, and `## Use It Like a Mac App`.

### 2. `README.md` still says 128 MYP starter comments after PR #25 merged two into 127

- **Severity:** Should fix
- **Evidence:** `README.md:31` says `(128 in all, ...)` (and `docs/handoff.md:15` also says 128), while `myp-starter.js` contains 127 items since PR #25 (`f901d70`, *"MYP starter: one A i 1–2 comment for both years"*).
- **Suggested fix:** Update `128` to `127` in `README.md:31`.

### 3. Inconsistent button naming (`Clear Sample Comments` vs `Clear Samples`) and mixed US/UK spelling

- **Severity:** Should fix
- **Evidence:** `index.html:858` labels the sidebar button `Clear Sample Comments` while the top sample banner (`index.html:913`) and `README.md:18` call the exact same action `Clear Samples`. Separately, `README.md:3, 13` use `organizing` / `Organize`, while `README.md:58` uses `organising`. Also `index.html:387` uses lowercase `First time` as a subheading inside `#dlgPanel`.
- **Suggested fix:** Standardize the button label across sidebar, banner, and README; unify `organizing`/`organising`; and capitalize `First Time` at `index.html:387`.

### 4. Minor clarity, jargon, and conciseness polish

- **Severity:** Idea
- **Evidence:** See the last five rows of the summary table (`WWW and EBI`, clarifying read-only downloads in `README.md:40`, `Level Line for ...`, `regex:` in PDF output, tightening `index.html:371`).
- **Suggested fix:** Apply whichever of these minor phrasing tweaks Mike likes.

## Questions for the Builder

- Does Mike prefer UK spelling (`organising`, matching `favourites` and `licence` already used in `index.html` and `README.md`) across `README.md`?

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed / Rejected / Needs Mike | |
| 2 | Confirmed / Rejected / Needs Mike | |
| 3 | Confirmed / Rejected / Needs Mike | |
| 4 | Confirmed / Rejected / Needs Mike | |
