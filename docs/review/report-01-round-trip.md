# Report 01: Espanso Round-Trip Audit

- **Model:** Gemini (Antigravity)
- **Effort or thinking level:** High
- **What I checked:** `index.html` (commit `f376ac8`, `main`), `vendor/js-yaml.min.js` (4.1.0), `MVP Espanso Comment Bank 2026-11-05.yaml` (62 comments), and custom test bank `docs/review/report-01-test-bank.yml` (10 tricky matches + `global_vars`). Tested in headless Google Chrome (`Chrome/158.0.8127.36`) served over local HTTP, plus Node.js diff checks using `vendor/js-yaml.min.js`.
- **What I couldn't check:** Live loading inside the desktop Espanso binary (Espanso is not installed in this Linux sandbox VM). YAML validity and Espanso v2 schema rules (`form:` vs `replace:`, `regex:`, `global_vars`, comments) were checked against `js-yaml 4.1.0` and the Espanso match specification.

## Task Results Summary

- **Task 1 (Import sample file → immediate export):** All **62 of 62** triggers and replacement strings parsed back identically, including leading/trailing spaces on `\www`, `\ebi`, `\iw`, `\fe`, emoji, and all repeated `\di` (3×) and `\dii` (3×) pick-list entries. Non-breaking differences: (1) matches are reordered from file order (General → MYP → DP IA) into programme order (MYP Sciences → DP IA → General); (2) single-quoted triggers `'\www'` are written as double-quoted `"\\www"` (identical parsed string in YAML/Espanso); (3) original top-of-file comments (`# MVP Expanso Comment Bank`) and inline comments (`#[cite: 1]`) are stripped and replaced by Espanso Helper's header and `# comment-bank-meta:` line.
- **Task 2 (Re-import export → export again):** Every match line (lines 4–154) matched **byte-for-byte**. Only line 3 (`# comment-bank-meta:`) differed in JSON key order (`e1 !== e2`, while a third pass `e2 === e3` was byte-for-byte identical) because Export 1 builds `meta.items` from the original import order while writing matches in grouped programme order.
- **Task 3 (One edit of each kind):** Adding (`\new1`), changing trigger (`\ebi` → `\ebi2`), moving criterion (`\iw` → General / Strengths), tagging (`\www`), and deleting (`\fe`) modified only the targeted entries — **except** that opening and saving `\www`, `\ebi`, and `\iw` **silently stripped their trailing space** (see Finding 1).
- **Task 4 (`docs/review/report-01-test-bank.yml`):** `global_vars`, leading/trailing spaces (when unedited), multi-line blocks with blank lines/quotes/colons/`#`, accents/emoji, backslash triggers, repeated `\di` triggers, `triggers:` list, `word: true`, `propagate_case: true`, `label`, and `vars:` all round-tripped accurately. **Two failures:** `:formonly` had an empty `replace: ""` injected (Finding 2), and the `regex:` match was silently deleted on export (Finding 3).
- **Task 5 (Valid YAML & metadata comment):** Exported output parses cleanly with `js-yaml 4.1.0`, and `# comment-bank-meta: {...}` stays on a single `#`-prefixed comment line that YAML and Espanso ignore.

## Findings

### 1. Saving any edited comment silently strips trailing spaces (breaks prefix comments in Mike's bank)

- **Severity:** Must fix
- **Evidence:** `index.html:696` runs `replace: $("#fText").value.replace(/\s+$/,"")`. In Mike's real bank (`MVP Espanso Comment Bank 2026-11-05.yaml:6-13`), four prefix comments deliberately end with a trailing space (`\www`: `"✓ what went well (www): "`, `\ebi`: `"⚠️ even better if (ebi): "`, `\iw`: `"🤔 I wonder... (iw): "`, `\fe`: `"✍️ Formatting error (fe): "`). Tested in Chrome: opening `\www` in **Edit**, adding the tag `positive` without touching the comment text, and clicking **Save** silently turned `"✓ what went well (www): "` into `"✓ what went well (www):"`. The same happened when renaming `\ebi` or moving `\iw` to another criterion.
- **Suggested fix:** Do not strip trailing spaces from `#fText` on save (store `$("#fText").value` verbatim, or at most normalize `\r\n` to `\n`). If you want to guard against accidental blank comments, check `value.trim().length > 0` without mutating the saved string.

### 2. `form:` matches have an empty `replace: ""` injected on export and cannot be edited without breaking them

- **Severity:** Must fix
- **Evidence:** `index.html:354` sets `replace: m.replace != null ? String(m.replace) : ""` and `index.html:456` unconditionally writes `m.replace = c.replace;`. In `report-01-test-bank.yml`, `:formonly` has `form:` and `form_fields:` with no `replace:` key. After round-tripping in Chrome, the exported match became `{ trigger: ":formonly", replace: "", form: "Strength: [[good]]\nNext step: [[next]]\n", form_fields: { good: { multiline: true } } }`. Espanso v2 rejects matches that specify both `replace` and `form`. Furthermore, opening `:formonly` in the Edit dialog shows an empty `Comment text` box with `required="true"` (`index.html:156`), blocking Save unless the user enters dummy `replace` text. The same applies to Espanso `image_path:`, `markdown:`, and `html:` matches that omit `replace:`.
- **Suggested fix:** Track whether a match actually had a `replace` field (e.g. `hasReplace` or keeping `replace: null` when absent). On export, only write `m.replace` when `replace != null` (or when no `form` / `image_path` / `markdown` / `html` key is present in `extra`). In the Edit dialog, do not require `#fText` for non-`replace` matches and explain that the output comes from the advanced `form` setting below.

### 3. `regex:` matches are silently dropped on export while the Export dialog falsely reports success

- **Severity:** Must fix
- **Evidence:** `index.html:350` only reads `m.trigger` and `m.triggers`, leaving `triggers: []` for Espanso `regex:` matches. On export, `index.html:453` skips any item with `!c.triggers.length`, and `index.html:829` validates `back.matches.length === lib.comments.filter(c=>c.triggers.length).length`. Tested with `report-01-test-bank.yml` (10 input matches including `- regex: ":grade(?P<level>[1-8])"`): only **9** matches were exported (`regex:` disappeared completely), yet the Export dialog still displayed `"10 comments ready. The file has been checked and reads back correctly."`
- **Suggested fix:** Preserve `regex:` matches (either by treating `regex` as a supported trigger type or exporting items that have `c.extra.regex` even when `c.triggers` is empty), and make the export sanity check compare against the full `lib.comments.length` so dropped entries can never pass silently.

### 4. First-to-second export changes `# comment-bank-meta:` key order (breaks exact idempotency until pass 3)

- **Severity:** Should fix
- **Evidence:** `index.html:419-422` iterates `lib.comments` (which is still in original file order after first import) to build `meta.items`, while lines 448–462 write `matches:` in grouped programme/criterion order. As a result, Export 1 and Export 2 differ on line 3 (`# comment-bank-meta:`) — e.g. Export 1 starts with `\\www#nk4oi2`, whereas Export 2 starts with `\\bi#vnnkvs` (Export 2 and Export 3 then match identically).
- **Suggested fix:** Build `meta.items` inside the sorted `for (const key of keys)` export loop (or sort `items` keys) so Export 1 and Export 2 are byte-for-byte identical.

### 5. Triggers containing a comma get split into multiple triggers if edited

- **Severity:** Should fix
- **Evidence:** `index.html:628, 663` joins triggers with `", "` in `#fTrigger` and splits on `,` on save. A literal trigger containing a comma (e.g. `,note`) would split into two triggers (`""` filtered out → `note`) when saved in the Edit dialog.
- **Suggested fix:** Either warn if a trigger contains a comma or edit multiple triggers as separate chips/lines rather than comma-splitting a single input.

### 6. Reordering across programmes could change pick-list order for shared triggers

- **Severity:** Idea
- **Evidence:** `index.html:440-462` sorts exported matches by programme and criterion. In Mike's current bank all `\di` entries sit in MYP D and all `\dii` entries sit in MYP D, so their relative order stayed intact; however, if a teacher ever puts two comments with the same trigger in different programmes/criteria, Espanso's pick-list order will change to match programme order.
- **Suggested fix:** No change required unless teachers rely on custom pick-list ordering across programmes; mentioning in a short note that export groups comments by programme and criterion is enough.

## Questions for the Builder

- Do you want `Espanso Helper` to support editing `form:` and `regex:` matches directly, or just preserve them read-only without corrupting or dropping them on export?
- Should original top-of-file user comments (like `# MVP Expanso Comment Bank / # by Mike Poirier`) be preserved above `matches:`, or is replacing them with Espanso Helper's standard header intentional?

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed / Rejected / Needs Mike | |
| 2 | Confirmed / Rejected / Needs Mike | |
| 3 | Confirmed / Rejected / Needs Mike | |
| 4 | Confirmed / Rejected / Needs Mike | |
| 5 | Confirmed / Rejected / Needs Mike | |
| 6 | Confirmed / Rejected / Needs Mike | |
