"use strict";
/* Browser tests for Espanso Helper. Run from anywhere: node test/browser.js
 * Needs Playwright with Chromium (npm i -g playwright && npx playwright install chromium; already there in Claude's cloud sessions).
 * Each test opens the app fresh, on its default bank, in its own private browser window. Takes about 10 seconds. */
const {chromium} = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path"), assert = require("assert/strict");
const ROOT = path.join(__dirname, "..");
const TYPES = {".html":"text/html", ".js":"text/javascript", ".svg":"image/svg+xml", ".png":"image/png"};

const tests = [];
const test = (name, run, opts) => tests.push({name, run, opts});
const Y = (t, r) => `matches:\n  - trigger: "${t}"\n    replace: "${r}"\n`;
const bank = p => p.evaluate(() => lib.comments.map(c => c.triggers[0]));
const settle = p => p.waitForTimeout(80);   // dialogs report their answer just after they close
const offer = (p, yaml, handle) => p.evaluate(([y, hn]) => handleFiles([new File([y], hn || "x.yml")], hn ? {name:hn, createWritable(){}} : null), [yaml, handle]);
const load = async (p, yaml, button, handle) => { await offer(p, yaml, handle); await p.click(button); await settle(p); };
const roundTrip = async p => { await load(p, await p.evaluate(() => { exportRubric = true; return toEspansoYaml(); }), "#btnReplace"); };

test("first visit loads the default bank with nothing to undo", async p => {
  assert.equal((await bank(p)).length, await p.evaluate(() => shipped.n));
  assert.ok(await p.isDisabled("#btnUndo"));
});
test("export and import give back the same bank", async p => {
  const get = () => p.evaluate(() => JSON.stringify([lib.programmes, lib.comments.map(({id, ...c}) => c)]));
  await p.evaluate(() => { addMYPStarter(lib.programmes.find(x => x.name === "MYP Sciences")); toggleFav(lib.comments[2]); });
  const before = JSON.parse(await get()); await roundTrip(p); const after = JSON.parse(await get());
  const byKey = l => l.map(c => JSON.stringify(Object.entries(c).filter(([, v]) => v !== undefined).sort())).sort();
  assert.deepEqual(after[0], before[0]); assert.deepEqual(byKey(after[1]), byKey(before[1]));
});
// Safari leaves returnValue alone on Esc, which close() with no answer imitates
test("Esc after an earlier Save cancels (as Safari closes it)", async p => {
  await p.evaluate(() => openEdit(lib.comments[0].id)); await p.click("#btnSave"); await settle(p);
  await p.evaluate(() => openEdit(lib.comments[1].id)); await p.fill("#fText", "OOPS");
  await p.evaluate(() => dlgEdit.close()); await settle(p);
  assert.notEqual(await p.evaluate(() => lib.comments[1].replace), "OOPS");
});
test("Esc after an earlier Replace cancels the import", async p => {
  await load(p, Y(":one", "one"), "#btnReplace");
  await offer(p, Y(":two", "two")); await p.evaluate(() => dlgImport.close()); await settle(p);
  assert.deepEqual(await bank(p), [":one"]);
});
const ADV = `global_vars:\n  - {name: g1, type: echo, params: {echo: hi}}\nmatches:\n  - {trigger: ":img", image_path: "/a.png"}\n  - {trigger: ":md", markdown: "**x**"}\n  - {trigger: ":h", html: "<b>x</b>"}\n  - {trigger: ":f", form: "n [[a]]"}\n  - {regex: "a(b)", replace: "R"}\n  - {trigger: ":g", replace: "{{g1}}"}\n  - {trigger: ":e", replace: ""}\n`;
test("image, Markdown, HTML, form and regex comments export unchanged", async p => {
  await load(p, ADV, "#btnReplace");
  const back = await p.evaluate(() => jsyaml.load(toEspansoYaml())), src = await p.evaluate(y => jsyaml.load(y), ADV);
  const s = l => l.map(m => JSON.stringify(Object.entries(m).sort())).sort();
  assert.deepEqual(s(back.matches), s(src.matches)); assert.deepEqual(back.global_vars, src.global_vars);
});
test("form and regex comments can be filed in a programme", async p => {
  await load(p, ADV, "#btnReplace");
  for (const k of ["form", "regex", "image_path"]){
    await p.evaluate(k => openEdit(lib.comments.find(c => c.extra[k] != null).id), k);
    await p.selectOption("#fProg", "General"); await p.click("#btnSave"); await settle(p);
    assert.equal(await p.evaluate(k => lib.comments.find(c => c.extra[k] != null).programme, k), "General");
  }
});
test("Duplicate keeps a comment's variables", async p => {
  await load(p, 'matches:\n  - trigger: ":d"\n    replace: "Hi {{x}}"\n    vars: [{name: x, type: date}]\n', "#btnReplace");
  await p.evaluate(() => openEdit(lib.comments[0].id)); await p.click("#btnDuplicate"); await p.click("#btnSave"); await settle(p);
  assert.equal(await p.evaluate(() => lib.comments.filter(c => c.extra.vars).length), 2);
});
test("Add to My Bank brings shared variables, and yours win a clash", async p => {
  await load(p, ADV, "#btnMerge");
  assert.equal(await p.evaluate(() => lib.top.global_vars.length), 1);
  await load(p, 'global_vars:\n  - {name: g1, type: echo, params: {echo: other}}\n  - {name: g2, type: echo, params: {echo: b}}\n' + Y(":n", "n"), "#btnMerge");
  assert.deepEqual(await p.evaluate(() => lib.top.global_vars.map(v => v.name + v.params.echo)), ["g1hi", "g2b"]);
  assert.match(await p.textContent("#toast"), /own version of g1/);
});
test("Undo after opening another file goes back to the file you had", async p => {
  await load(p, Y(":a", "a"), "#btnReplace", "A.yml"); await load(p, Y(":b", "b"), "#btnReplace", "B.yml");
  await p.click("#btnUndo"); await p.click("#btnExport");
  assert.match(await p.textContent("#exportFoot"), /Save Over A\.yml/); assert.match(await p.textContent("#exportBody"), /Click Save Over A\.yml/);
  await p.click("#dlgExport [data-close]"); await p.click("#btnRedo"); await p.click("#btnExport");
  assert.match(await p.textContent("#exportFoot"), /Save Over B\.yml/);
});
test("Programmes box keeps a task rubric's settings, through a rename too", async p => {
  const meta = {v:1, programmes:[{name:"T", criteria:["B: x"], task:true, levels:["1–2"], critLevels:{"B: x":["1","2"]}, strands:{"B: x":["i"]}}], items:{}};
  await load(p, "# comment-bank-meta: " + JSON.stringify(meta) + "\n" + Y(":z", "z"), "#btnReplace");
  await p.evaluate(() => openProgs()); await p.fill("#progText", (await p.inputValue("#progText")).replace("B: x", "B: new")); await p.click("#btnProgSave"); await settle(p);
  const g = await p.evaluate(() => lib.programmes[0]); assert.equal(g.task, true); assert.deepEqual(g.critLevels, {"B: new":["1","2"]});
});
test("Programmes box refuses blank and repeated names", async p => {
  const before = await p.evaluate(() => JSON.stringify(lib.programmes));
  for (const [bad, msg] of [["General\n\nGeneral", /two programmes/], ["General\n- ", /no name/], ["| 1, 2", /no name/], ["- A", /no programme above/], ["G\n- A\n- A", /listed twice/]]){
    await p.evaluate(() => openProgs()); await p.fill("#progText", bad); await p.click("#btnProgSave"); await settle(p);
    assert.match(await p.textContent("#progWarn"), msg); await p.click("#dlgProgs [data-close]"); await settle(p);
  }
  assert.equal(await p.evaluate(() => JSON.stringify(lib.programmes)), before);
});
test("deleting a programme offers Undo, which brings its comments back", async p => {
  const n = await p.evaluate(() => lib.comments.filter(c => c.programme === "General").length);
  await p.evaluate(() => openProgs()); await p.fill("#progText", (await p.inputValue("#progText")).replace(/^General\n(- .*\n)+/, "")); await p.click("#btnProgSave"); await settle(p);
  assert.equal(await p.evaluate(() => lib.comments.filter(c => !c.programme).length), n);
  await p.click("#toast button"); assert.equal(await p.evaluate(() => lib.comments.filter(c => c.programme === "General").length), n);
});
test("undoing a rename while viewing that programme shows All Comments", async p => {
  await p.evaluate(() => openProgs()); await p.fill("#progText", (await p.inputValue("#progText")).replace("DP Sciences", "IB Physics")); await p.click("#btnProgSave"); await settle(p);
  await p.evaluate(() => setView({prog:"IB Physics"})); await p.click("#btnUndo");
  assert.equal(await p.textContent(".toolbar h2"), "All Comments");
});
test("a partial export says so, and the strand box starts off each time", async p => {
  await p.evaluate(() => addMYPStarter(lib.programmes.find(x => x.name === "MYP Sciences")));
  await p.click("#btnExport"); await p.click("#exportFoot .primary"); assert.equal(await p.textContent("#status strong"), "Exported without 127 strand comments");
  await p.click("#btnExport"); await p.check("#exportBody input[type=checkbox]"); await p.click("#exportFoot .primary"); assert.equal(await p.textContent("#status strong"), "All changes exported");
  await p.click("#btnExport"); assert.equal(await p.isChecked("#exportBody input[type=checkbox]"), false);
});
test("Export box has no stray text", async p => {
  await p.click("#btnExport"); assert.doesNotMatch(await p.textContent("#exportBody"), /null|undefined/);
});
test("double-clicking a button doesn't open Edit; double-clicking the comment does", async p => {
  await p.evaluate(() => setView({prog:"DP Internal Assessment", crit:"Research design"}));
  const open = () => p.evaluate(() => dlgEdit.open), order = () => p.evaluate(() => lib.comments.filter(c => c.criterion === "Research design").map(c => c.triggers[0]));
  await p.locator(".card").first().getByText("Copy").dblclick(); await p.locator(".star").first().dblclick(); assert.equal(await open(), false);
  await p.locator(".text").first().dblclick(); assert.equal(await open(), true);
  await p.click("#dlgEdit [data-close]");
  await p.evaluate(() => { document.querySelector("#content").scrollTop = 200; });
  const was = await order(), b = await p.locator('.reorder button[data-dir="1"]').nth(3).boundingBox();
  await p.mouse.dblclick(b.x + 5, b.y + 5); assert.equal(await open(), false);
  assert.equal((await order()).indexOf(was[3]), 5);   // moved two places
});
test("search inside a programme points to matches elsewhere", async p => {
  await p.evaluate(() => setView({prog:"General"})); await p.fill("#q", "uncertaint");
  await p.getByRole("button", {name:"Search All Comments"}).click();
  assert.match(await p.textContent(".toolbar .sub"), /^4 comments/); assert.equal(await p.locator(".grid-setup").count(), 0);
});
test("stars have their own Undo step", async p => {
  await p.evaluate(() => { toggleFav(lib.comments[3]); toggleFav(lib.comments[4]); }); await p.click("#btnUndo");
  assert.deepEqual(await p.evaluate(() => [3, 4].map(i => !!lib.comments[i].fav)), [true, false]);
});
test("dropping a comment where it was adds no Undo step", async p => {
  const n = await p.evaluate(() => { setView({prog:"DP Internal Assessment", crit:"Data analysis"}); const g = lib.comments.filter(c => c.criterion === "Data analysis");
    moveCommentTo(g[0].id, g[1].id, false); moveCommentTo(g[1].id, g[0].id, true); const none = undoStack.length; moveCommentTo(g[0].id, g[2].id, true);
    return [none, undoStack.length, lib.comments.filter(c => c.criterion === "Data analysis").indexOf(g[0])]; });
  assert.deepEqual(n, [0, 1, 2]);
});
test("importing over the samples doesn't keep them", async p => {
  await p.evaluate(() => { lib.comments = []; loadSample(); }); await offer(p, Y(":mine", "mine"));
  assert.equal(await p.isVisible("#btnMerge"), false); await p.click("#btnReplace"); await settle(p); assert.deepEqual(await bank(p), [":mine"]);
});
test("⌘P prints the bank as it is now", async p => {
  const printed = () => p.evaluate(() => { dispatchEvent(new Event("beforeprint")); const t = printView.textContent; dispatchEvent(new Event("afterprint")); return t; });
  assert.match(await printed(), /what went well/); await p.evaluate(() => { lib.comments[0].replace = "CHANGED"; }); assert.match(await printed(), /CHANGED/);
});
test("Save as PDF prints only the ticked programmes", async p => {
  await p.evaluate(() => { window.print = () => { dispatchEvent(new Event("beforeprint")); window.got = printView.textContent; dispatchEvent(new Event("afterprint")); }; });
  await p.click("#btnMore"); await p.click("#btnPdf"); for (const c of await p.locator("#pdfProgs input").all()) if (await c.getAttribute("value") !== "General") await c.uncheck();
  await p.click("#btnPdfGo"); await p.waitForFunction(() => window.got); const t = await p.evaluate(() => got);
  assert.match(t, /what went well/); assert.doesNotMatch(t, /D1D/);
});
test("the same comment in two programmes keeps both places", async p => {
  await p.evaluate(() => { const c = (programme, criterion) => ({id:uid(), triggers:[":q"], replace:"same", label:"", programme, criterion, tags:[], extra:{}}); lib.comments = [c("Extended Essay", "E: Reflection"), c("General", "Strengths")]; });
  await roundTrip(p); assert.deepEqual(await p.evaluate(() => lib.comments.map(c => c.programme).sort()), ["Extended Essay", "General"]);
});
test("a grid you removed stays removed after export and import", async p => {
  await p.evaluate(() => { for (const q of lib.programmes){ delete q.levels; delete q.strands; delete q.years; } }); await roundTrip(p);
  assert.equal(await p.evaluate(() => lib.programmes.filter(q => q.strands).length), 0);
});
test("Strand, Level and Year show only for a programme that has them", async p => {
  const seen = () => p.evaluate(() => ["fGridRow", "fYearRow"].map(i => document.getElementById(i).offsetHeight > 0));
  await p.evaluate(() => { setView({prog:"DP Sciences"}); openEdit(null); }); await p.evaluate(() => { fMore.open = true; }); assert.deepEqual(await seen(), [false, false]);
  await p.selectOption("#fProg", "MYP Sciences"); assert.deepEqual(await seen(), [true, true]);
});
test("the top right counts changes since the last export, through Undo and Redo", async p => {
  const st = () => p.textContent("#status strong"), all = () => p.textContent("#status"), dl = async () => { await p.click("#btnExport"); await p.click("#exportFoot .primary"); };
  const star = i => p.evaluate(i => toggleFav(lib.comments[i]), i);
  assert.equal(await st(), "All changes exported");
  await star(0); await star(1); assert.equal(await all(), "2 changes to exportNot exported yet");
  await p.click("#btnUndo"); assert.equal(await st(), "1 change to export"); await p.click("#btnRedo");
  await dl(); assert.equal(await all(), "All changes exportedLast exported just now");
  await p.click("#btnUndo"); assert.equal(await st(), "1 change to export"); await p.click("#btnRedo"); assert.equal(await st(), "All changes exported");
  await p.click("#btnUndo"); await star(5); assert.equal(await st(), "2 changes to export");
  await load(p, Y(":z", "z"), "#btnReplace"); await p.click("#btnUndo"); assert.equal(await all(), "2 changes to exportLast exported just now");
  await p.reload(); await p.waitForFunction(() => lib.comments.length > 0); assert.equal(await st(), "2 changes to export");
  await p.evaluate(() => { lib.lastExport = new Date(Date.now() - 15 * 864e5).toISOString(); renderStatus(); });
  assert.match(await all(), /15 days ago/); assert.ok(await p.evaluate(() => document.querySelector("#status").classList.contains("nudge")));
  await p.evaluate(() => { delete lib.changes; renderStatus(); }); assert.equal(await st(), "Changes to export");
});
test("the More menu opens, closes on Esc and on a click elsewhere", async p => {
  const open = () => p.isVisible("#btnImport");
  assert.equal(await open(), false); await p.click("#btnMore"); assert.equal(await open(), true);
  await p.keyboard.press("Escape"); assert.equal(await open(), false);
  await p.click("#btnMore"); await p.click(".toolbar h2"); assert.equal(await open(), false);
});
test("More Options says what is set, and New Comment fits a small laptop", async p => {
  await p.evaluate(() => { setView({prog:"MYP Sciences"}); openEdit(null); });
  assert.equal(await p.textContent("#fMoreSet"), ": MYP 5"); assert.equal(await p.evaluate(() => fMore.open), false);
  assert.ok(await p.evaluate(() => fMore.getBoundingClientRect().bottom <= document.querySelector("#dlgEdit .dlg-foot").getBoundingClientRect().top));
  await p.selectOption("#fProg", "General"); assert.equal(await p.textContent("#fMoreSet"), ": Short Name");
  await p.fill("#fText", "Hello"); await p.click("#btnSave"); await settle(p); assert.equal(await p.evaluate(() => lib.comments[0].replace), "Hello");
}, {viewport:{width:1280, height:800}});
test("odd text survives export and import, and the file reads as plain YAML", async p => {
  const odd = ["ends in a blank line\n\n", "\n", "line\u2028separator", "next\u0085line", "yes", "1e3", "- a: # b", " spaces ", "\t{{x}} \\www", "👩‍🏫"];
  await p.evaluate(odd => { lib.comments = odd.map((t, i) => ({id:"i"+i, triggers:[":" + i + (t.trim() || "x")], replace:t, label:"", programme:"General", criterion:"Strengths", tags:["a\u2028b"], extra:{}})); }, odd);
  const yaml = await p.evaluate(() => toEspansoYaml()); assert.doesNotMatch(yaml, /[\u2028\u0085]/);
  await roundTrip(p); await roundTrip(p);
  assert.deepEqual((await p.evaluate(() => lib.comments.map(c => c.replace))).sort(), [...odd].sort());
  assert.ok(await p.evaluate(() => lib.comments.every(c => c.criterion === "Strengths")));
});
test("a cancelled edit can be picked up again", async p => {
  await p.click("#btnAdd"); await p.fill("#fText", "half written"); await p.selectOption("#fProg", "General"); await p.keyboard.press("Escape"); await settle(p);
  await p.getByRole("button", {name:"Keep Editing"}).click(); assert.equal(await p.inputValue("#fText"), "half written"); assert.equal(await p.inputValue("#fProg"), "General");
  await p.keyboard.press("ControlOrMeta+Enter"); await settle(p); assert.equal(await p.evaluate(() => lib.comments[0].replace), "half written");
  await p.evaluate(() => { toast("x"); openEdit(lib.comments[1].id); }); await p.keyboard.press("Escape"); await settle(p); assert.equal(await p.locator("#toast button").count(), 0);
});
test("a comment added elsewhere says where, and Show goes there", async p => {
  await p.evaluate(() => { setView({prog:"General"}); openEdit(null); }); await p.fill("#fText", "new one"); await p.selectOption("#fProg", "Extended Essay"); await p.click("#btnSave"); await settle(p);
  assert.match(await p.textContent("#toast"), /added to Extended Essay/); await p.click("#toast button"); assert.equal(await p.textContent(".toolbar h2"), "Extended Essay"); assert.equal(await p.locator(".card").count(), 1);
});
test("import warns when a trigger comes back with other wording", async p => {
  await offer(p, Y("\\\\www", "reworded")); assert.match(await p.textContent("#importBody"), /1 trigger in this file already has different wording in your bank: \\www/);
  await p.click("#dlgImport [data-close]"); await settle(p); await offer(p, await p.evaluate(() => toEspansoYaml())); assert.doesNotMatch(await p.textContent("#importBody"), /different wording/);
});
test("the count mentions comments for another year", async p => {
  await p.evaluate(() => { setView({prog:"MYP Sciences"}); setYear(lib.programmes.find(x => x.name === "MYP Sciences"), "MYP 3"); });
  assert.equal(await p.textContent(".toolbar .sub"), "23 comments, and 2 for another year");
});
test("the app opens offline after one visit, and online always loads the newest page", async p => {
  await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForFunction(() => navigator.serviceWorker.controller);
  const app = p.url(); await p.goto(new URL("manifest.webmanifest", app).href); await p.goto(app);   // visiting another file mustn't replace the app's copy
  await p.context().setOffline(true); await p.reload(); assert.equal(await p.evaluate(() => lib.comments.length), 64);
  await p.context().setOffline(false);
  await p.context().route("**/index.html", r => r.fulfill({contentType:"text/html", body:"<title>Newer</title><script>var lib={comments:[1]}</script>"})); await p.reload(); assert.equal(await p.title(), "Newer");
});
test("several files imported at once all bring their programmes", async p => {
  const file = (name, trig) => p.evaluate(([name, trig]) => { const was = lib; lib = Object.assign(emptyLib(), {programmes:[{name, criteria:["C"]}], comments:[{id:"x", triggers:[trig], replace:trig, label:"", programme:name, criterion:"C", tags:[], extra:{}}]}); const y = toEspansoYaml(); lib = was; return y; }, [name, trig]);
  const a = await file("Alpha", ":a"), b = await file("Beta", ":b"), plain = "matches:\n  # General\n" + Y(":c", "c").split("\n").slice(1).join("\n");
  const both = async (list, button) => { await p.evaluate(l => handleFiles(l.map((y, i) => new File([y], i + ".yml")), null), list); await p.click(button); await settle(p); };
  await both([a, b], "#btnMerge"); assert.deepEqual(await p.evaluate(() => lib.programmes.map(x => x.name).slice(-2)), ["Alpha", "Beta"]);
  await both([a, b, plain], "#btnReplace"); assert.deepEqual(await p.evaluate(() => lib.programmes.map(x => x.name)), ["Alpha", "Beta", "General"]);
  assert.equal(await p.evaluate(() => lib.comments.find(c => c.triggers[0] === ":c").programme), "General");
  assert.match(await p.textContent("#status"), /1 change to export/);
});
test("Save Over keeps strand comments in a file that has them", async p => {
  await p.evaluate(() => addMYPStarter(lib.programmes.find(x => x.name === "MYP Sciences")));
  const full = await p.evaluate(() => { exportRubric = true; return toEspansoYaml(); });
  await p.evaluate(y => handleFiles([new File([y], "full.yml")], {name:"full.yml", createWritable: async () => ({write: async t => { window.written = t; }, close: async () => {}})}), full);
  await p.click("#btnReplace"); await settle(p);
  const box = "#exportBody input[type=checkbox]", n = () => p.evaluate(() => jsyaml.load(written).matches.length);
  await p.click("#btnExport"); assert.ok(await p.isChecked(box)); assert.match(await p.textContent("#exportBody"), /full\.yml already has them/);
  await p.click("#exportFoot .primary"); await settle(p); const all = await n(); assert.equal(all, 191);
  await p.click("#btnExport"); await p.uncheck(box); assert.match(await p.textContent("#exportBody"), /Save Over would take them out/); await p.click("#exportFoot .primary"); await settle(p); assert.equal(await n(), all - 127);
  await p.click("#btnExport"); assert.equal(await p.isChecked(box), false);
});
test("Duplicate takes unsaved typing into the copy", async p => {
  const was = await p.evaluate(() => { openEdit(lib.comments[0].id); return lib.comments[0].replace; });
  await p.fill("#fText", "typed first"); await p.click("#btnDuplicate"); assert.equal(await p.inputValue("#fText"), "typed first");
  await p.click("#btnSave"); await settle(p); assert.deepEqual(await p.evaluate(() => lib.comments.slice(0, 2).map(c => c.replace)), ["typed first", was]);
});
test("control characters in tags and headings stay out of the notes", async p => {
  await p.evaluate(() => { lib.programmes[0].criteria.push("odd\u0007name"); Object.assign(lib.comments[0], {tags:["a\u0007b"], programme:lib.programmes[0].name, criterion:"odd\u0007name"}); });
  const y = await p.evaluate(() => toEspansoYaml()); assert.doesNotMatch(y, /\u0007/);
  await roundTrip(p); assert.ok(await p.evaluate(() => lib.comments.some(c => c.tags[0] === "a\u0007b" && c.criterion === "odd\u0007name")));
});
test("saving with nothing changed isn't a change; a closed Programmes box can be picked up again", async p => {
  for (const open of ["openEdit(lib.comments[0].id)", "openProgs()"]){ await p.evaluate(open); await p.click("dialog[open] [value=save]"); await settle(p); assert.ok(await p.isDisabled("#btnUndo")); }
  await p.evaluate(() => openProgs()); await p.fill("#progText", "Only\n- One"); await p.keyboard.press("Escape"); await settle(p);
  await p.click("#toast button"); assert.equal(await p.inputValue("#progText"), "Only\n- One");
});
test("a connection that hangs opens the saved copy", async p => {
  await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForFunction(() => navigator.serviceWorker.controller);
  await p.context().route("**/*", () => {}); await p.reload({timeout:8000}); assert.equal(await p.evaluate(() => lib.comments.length), 64);
});
test("the grid box fits a phone", async p => {
  await p.setViewportSize({width:390, height:800});
  await p.evaluate(() => setView({prog:"DP Internal Assessment"}));
  const right = await p.locator(".grid-setup .btn").evaluateAll(l => l.map(b => b.getBoundingClientRect().right)); assert.ok(right.length && Math.max(...right) <= 390, String(right));
});
const pickN = async (p, n) => { await p.click("#btnSelect"); for (let i = 0; i < n; i++) await p.locator("#content .card .text").nth(i).click(); };
const barBtn = (p, name) => p.locator("#pickBar").getByRole("button", {name, exact:true});
test("Select moves several comments at once, in one Undo step", async p => {
  await p.evaluate(() => { const c = lib.comments.find(c => c.programme === "MYP Sciences"); Object.assign(c, {year:"MYP 5", strand:"i", level:"1–2"}); setView({prog:"MYP Sciences"}); setYear(lib.programmes.find(x => x.name === "MYP Sciences"), "MYP 5"); });
  const before = await p.evaluate(() => JSON.stringify(lib.comments)); await pickN(p, 3);
  assert.equal(await p.textContent("#pickBar strong"), "3 selected"); const ids = await p.evaluate(() => [...picked]);
  await barBtn(p, "Move To ▾").click(); assert.ok(await barBtn(p, "Move 3 Comments").isDisabled()); await p.selectOption(".pick-pop select >> nth=0", "Extended Essay"); await p.selectOption(".pick-pop select >> nth=1", {index:1}); await barBtn(p, "Move 3 Comments").click();
  assert.ok(await p.evaluate(ids => ids.every(id => { const c = lib.comments.find(c => c.id === id); return c.programme === "Extended Essay" && c.criterion && !c.year && !c.strand && !c.level; }), ids));
  assert.equal(await p.textContent("#pickBar strong"), "0 selected"); assert.ok(await barBtn(p, "Delete").isDisabled());
  await p.click("#btnUndo"); assert.equal(await p.evaluate(() => JSON.stringify(lib.comments)), before); assert.ok(await p.isDisabled("#btnUndo"));
});
test("Select adds and removes tags, and deletes", async p => {
  await pickN(p, 2); await p.locator("#content .card .text").nth(5).click({modifiers:["Shift"]}); assert.equal(await p.textContent("#pickBar strong"), "6 selected");
  await barBtn(p, "Add Tag").click(); await p.keyboard.type("#Draft"); await p.keyboard.press("Enter"); assert.equal(await p.evaluate(() => lib.comments.filter(c => c.tags.includes("draft")).length), 6);
  await barBtn(p, "Add Tag").click(); await p.locator(".pick-pop .tag", {hasText:"#draft"}).click(); assert.match(await p.textContent("#toast"), /Nothing changed/);
  assert.equal(await p.evaluate(() => undoStack.length), 1); assert.match(await p.textContent("#status"), /1 change to export/);
  await barBtn(p, "Remove Tag").click(); await p.locator(".pick-pop .tag", {hasText:"#draft (6)"}).click(); assert.equal(await p.evaluate(() => lib.comments.filter(c => c.tags.includes("draft")).length), 0);
  await barBtn(p, "Delete").click(); assert.equal((await bank(p)).length, 58); await p.click("#toast button"); assert.equal((await bank(p)).length, 64);
});
test("only comments on show stay selected, and Esc ends selecting", async p => {
  await p.click("#btnSelect"); await barBtn(p, "Select All 64").click(); await p.fill("#q", "hypothesis"); await p.waitForTimeout(150);
  const n = await p.locator("#content .card").count(); assert.ok(n > 0 && n < 64); assert.equal(await p.textContent("#pickBar strong"), n + " selected");
  await p.evaluate(() => { $("#q").value = view.q = ""; setView({}); }); assert.equal(await p.textContent("#pickBar strong"), "0 selected");
  await p.locator("#content .card .pick").first().click(); assert.equal(await p.textContent("#pickBar strong"), "1 selected"); await barBtn(p, "Add Tag").click();
  await p.keyboard.press("Escape"); assert.ok(await p.isVisible("#pickBar")); await p.keyboard.press("Escape"); assert.ok(await p.isHidden("#pickBar")); assert.equal(await p.locator(".pick").count(), 0);
});
test("the Tag List renames, joins and removes tags everywhere", async p => {
  await p.evaluate(() => { lib.comments.forEach(c => c.tags = []); [["method"],["methods","method"],["methods","Keep Me"],["old"]].forEach((t, i) => lib.comments[i].tags = t); setView({tag:"methods"}); });
  const box = t => p.getByRole("textbox", {name:"Name for " + t, exact:true}), tags = () => p.evaluate(() => lib.comments.slice(0, 4).map(c => c.tags.join("+")));
  const open = () => p.getByRole("button", {name:"Edit tags"}).click();
  await open(); await box("methods").fill("Method"); assert.match(await p.textContent("#tagRows"), /Joins with “method”: 3 comments in all/);
  await p.getByRole("button", {name:"Remove old"}).click(); await box("Keep Me").fill(" "); await p.keyboard.press("Escape"); await settle(p); await p.click("#toast button"); assert.equal(await box("methods").inputValue(), "Method");
  await p.click("#dlgTags [value=save]"); await settle(p); assert.deepEqual(await tags(), ["method", "method", "method+Keep Me", ""]); assert.equal(await p.evaluate(() => view.tag), "method");
  await p.click("#btnUndo"); assert.deepEqual(await tags(), ["method", "methods+method", "methods+Keep Me", "old"]);
});
test("numbers and dates in a hand-written file stay as typed", async p => {
  await load(p, 'matches:\n  - trigger: 007\n    replace: 2026-12-28\n  - triggers: [":s", 1.0]\n    replace: 8.50\n    vars:\n      - {name: x, type: echo, params: {echo: 2026-12-28, n: 3}}\n', "#btnReplace");
  const get = () => p.evaluate(() => lib.comments.map(c => [c.triggers, c.replace, c.extra.vars?.[0].params]));
  const want = [[["007"], "2026-12-28", undefined], [[":s", "1.0"], "8.50", {echo:"2026-12-28", n:3}]];
  assert.deepEqual(await get(), want); await roundTrip(p); assert.deepEqual(await get(), want);
});
test("editing the text keeps a trigger that holds a comma or a space", async p => {
  await load(p, Y(",date", "hi") + '  - trigger: ",b c"\n    replace: "yo"\n', "#btnReplace");
  for (const i of [0, 1]){ await p.evaluate(i => openEdit(lib.comments[i].id), i); await p.fill("#fText", "new"); await p.click("#btnSave"); await settle(p); }
  assert.deepEqual(await p.evaluate(() => lib.comments.map(c => [c.triggers, c.replace])), [[[",date"], "new"], [[",b c"], "new"]]);
  await p.click("#btnAdd"); assert.equal(await p.inputValue("#fTrigger"), ":c1");
});
test("Add to My Bank keeps every form and regex", async p => {
  await load(p, Y(":one", "one"), "#btnReplace");
  const y = 'matches:\n  - regex: "a(x)"\n    replace: "same"\n  - regex: "b(x)"\n    replace: "same"\n  - trigger: ":f"\n    form: "one [[a]]"\n  - trigger: ":f"\n    form: "two [[a]]"\n';
  await load(p, y, "#btnMerge"); assert.equal((await bank(p)).length, 5);
  await load(p, y, "#btnMerge"); assert.equal((await bank(p)).length, 5);
});
test("Markdown and image comments can be searched and print their content", async p => {
  await load(p, 'matches:\n  - trigger: ":m"\n    markdown: "**Great** graph"\n' + Y(":t", "cafe\\u0301 good now").slice(9), "#btnReplace");
  await p.fill("#q", "great"); await p.waitForTimeout(150); assert.equal(await p.locator("#content .card").count(), 1); assert.equal(await p.textContent("#content mark"), "Great");
  await p.fill("#q", "good"); await p.waitForTimeout(150); assert.equal(await p.textContent("#content mark"), "good");
  await p.evaluate(() => { lib.comments[1].tags = ["graphs"]; }); await p.fill("#q", "#graphs"); await p.waitForTimeout(150); assert.equal(await p.locator("#content .card").count(), 1);
  assert.match(await p.evaluate(() => { buildPrintView("t", "", [""]); return document.querySelector("#printView").textContent; }), /Markdown: \*\*Great\*\* graph/);
});
test("a # line inside a comment's text isn't taken for a heading", async p => {
  assert.deepEqual(await p.evaluate(() => findHeadings("matches:\n  # Real\n  - trigger: a\n    replace: |\n      # Inside\n\n      text\n  - trigger: b\n    replace: x\n  # Next\n  - replace: >-\n      # In\n    trigger: c\n  - trigger: d\n")), ["Real", "Real", "Next", "Next"]);
});
test("a comment filed somewhere the file doesn't list still gets a page", async p => {
  const y = await p.evaluate(() => { lib.comments.length = 1; Object.assign(lib.comments[0], {programme:"Lost", criterion:"Place"}); return toEspansoYaml(); });
  await load(p, y, "#btnReplace"); assert.ok(await p.evaluate(() => lib.programmes.some(x => x.name === "Lost" && x.criteria.includes("Place"))));
});
test("a tag already in the Tags box isn't suggested again", async p => {
  await p.evaluate(() => { lib.comments[0].tags = ["graph"]; lib.comments[1].tags = ["graphs"]; openEdit(lib.comments[0].id); });
  assert.equal(await p.textContent("#tagSuggest"), "+ graphs");
});
test("a file dropped while a box is open waits", async p => {
  await p.click("#btnAdd");
  await p.evaluate(() => { const d = new DataTransfer(); d.items.add(new File(["matches:\n  - trigger: x\n    replace: y\n"], "x.yml")); document.dispatchEvent(new DragEvent("drop", {dataTransfer:d, bubbles:true, cancelable:true})); });
  await settle(p); assert.ok(!await p.evaluate(() => dlgImport.open)); assert.match(await p.textContent("#toast"), /Close this box first/);
});
const backup = p => p.evaluate(() => { const b = getBackup(); return b ? b.lib.comments.map(c => c.triggers[0]) : null; });
test("Undo puts the older backup back, and Redo the newer one", async p => {
  await load(p, Y(":x", "x"), "#btnReplace"); assert.equal((await backup(p)).length, 64);
  await p.evaluate(() => restoreBackup()); assert.deepEqual(await backup(p), [":x"]);
  await p.click("#btnUndo"); assert.deepEqual(await bank(p), [":x"]); assert.equal((await backup(p)).length, 64);
  await p.reload(); await p.waitForFunction(() => lib.comments.length > 0); assert.equal((await backup(p)).length, 64);
  await load(p, Y(":y", "y"), "#btnReplace"); assert.deepEqual(await backup(p), [":x"]);
  await p.click("#btnUndo"); assert.equal((await backup(p)).length, 64); await p.click("#btnRedo"); assert.deepEqual(await backup(p), [":x"]);
  await p.click("#btnUndo"); await p.evaluate(() => startOver()); assert.deepEqual(await backup(p), [":x"]); await p.click("#btnUndo"); assert.equal((await backup(p)).length, 64);
});
test("a backup that can't be saved is said, not hidden", async p => {
  await p.evaluate(() => { const set = Storage.prototype.setItem; Storage.prototype.setItem = function(k, v){ if (k === BACKUP_KEY) throw new Error("full"); return set.call(this, k, v); }; });
  await load(p, Y(":x", "x"), "#btnReplace"); assert.match(await p.textContent("#toast"), /couldn't be kept as a backup/);
  await p.click("#toast button"); assert.equal((await bank(p)).length, 64);
  await p.evaluate(() => startOver()); assert.match(await p.textContent("#toast"), /couldn't be kept as a backup/);
});
test("a saved bank with damaged parts still opens", async p => {
  await p.evaluate(() => localStorage.setItem(STORE_KEY, JSON.stringify({programmes:[{name:"P"}, "x", null], top:null,
    comments:[null, "x", {triggers:[":a"], replace:"A"}, {trigger:":b", replace:7, tags:"t", extra:[]}, {id:"c", triggers:[":c", 5], tags:["ok", 3], extra:{word:true}, programme:"P"}]})));
  await p.reload(); await p.waitForFunction(() => lib.comments.length > 0);
  assert.deepEqual(await p.evaluate(() => lib.comments.map(c => [c.triggers, c.replace, c.tags, c.extra, c.programme])), [[[":a"], "A", [], {}, ""], [[":b"], "7", [], {}, ""], [[":c"], "", ["ok"], {word:true}, "P"]]);
  assert.equal(await p.locator("#content .card").count(), 3); assert.equal(await p.evaluate(() => new Set(lib.comments.map(c => c.id)).size), 3);
  await p.evaluate(() => openEdit(lib.comments[0].id)); await p.fill("#fText", "edited"); await p.click("#btnSave"); await settle(p);
  assert.equal(await p.evaluate(() => jsyaml.load(toEspansoYaml()).matches.length), 3);
});
test("Save Over warns when the file was changed after it was opened", async p => {
  await p.evaluate(async y => { window.disk = y; const hn = {name:"A.yml", getFile:async () => new File([disk], "A.yml"), createWritable:async () => ({write:async t => { disk = t; }, close:async () => {}})}; await handleFiles([await hn.getFile()], hn); }, Y(":a", "one"));
  await p.click("#btnReplace"); await settle(p); const save = async () => { await p.click("#btnExport"); await p.click("#exportFoot .primary"); await settle(p); };
  await save(); assert.match(await p.textContent("#toast"), /Saved to A\.yml/); await save(); assert.match(await p.textContent("#toast"), /Saved to A\.yml/);
  await p.evaluate(() => { disk += "# edited elsewhere\n"; }); await save();
  assert.match(await p.textContent("#exportBody"), /changed somewhere else/); assert.match(await p.evaluate(() => disk), /edited elsewhere/);
  await p.getByRole("button", {name:"Save Over Anyway"}).click(); await settle(p); assert.ok(!/edited elsewhere/.test(await p.evaluate(() => disk)));
});
test("deleting a programme clears its strands and says what joins the export", async p => {
  await p.evaluate(() => { addMYPStarter(lib.programmes.find(x => x.name === "MYP Sciences")); openProgs(); $("#progText").value = $("#progText").value.split("\n\n").filter(x => !x.startsWith("MYP Sciences")).join("\n\n"); });
  await p.click("#btnProgSave"); await settle(p);
  assert.equal(await p.evaluate(() => lib.comments.filter(c => !c.programme && (c.strand || c.level || c.year)).length), 0); assert.match(await p.textContent("#toast"), /127 comments that used to be left out/);
  await p.click("#toast button"); assert.equal(await p.evaluate(() => lib.comments.filter(isMYPStrand).length), 127);
});
test("the search box has a name for screen readers", async p => { assert.equal(await p.getByRole("searchbox", {name:"Search comments, triggers and tags", exact:true}).count(), 1); });
test("Add to My Bank keeps comments that differ, and says when yours were kept", async p => {
  const v = (trig, rest = "") => `  - triggers: [${trig}]\n    replace: "hi {{x}}"\n${rest}`, y = f => `    vars: [{name: x, type: date, params: {format: "${f}"}}]\n`;
  await load(p, "matches:\n" + v('":a", ":b"', y("%d")), "#btnReplace");
  const file = "matches:\n" + v('":b", ":a"', y("%d")) + v('":a", ":b"', y("%Y")) + v('":a", ":c"', y("%d")) + v('":a", ":b"', y("%d") + "    word: true\n");
  await load(p, file, "#btnMerge"); assert.equal((await bank(p)).length, 4); assert.match(await p.textContent("#toast"), /Added 3 new comments \(1 was already in your bank\)/);
  await load(p, file, "#btnMerge"); assert.equal((await bank(p)).length, 4);
  // one comment in two places: both come in once; other tags or places are mentioned, not doubled
  const two = await p.evaluate(() => { const c = {triggers:[":t"], replace:"t", label:"", tags:[], extra:{}, criterion:""}; lib.comments = [{...c, id:"1", programme:"General"}, {...c, id:"2", programme:"DP Sciences"}]; return toEspansoYaml(); });
  await p.evaluate(() => { lib.comments.length = 1; }); await load(p, two, "#btnMerge");
  assert.deepEqual(await p.evaluate(() => lib.comments.map(c => c.programme)), ["General", "DP Sciences"]);
  await p.evaluate(() => { lib.comments[0].tags = ["mine"]; lib.comments[1].programme = "Extended Essay"; }); await load(p, two, "#btnMerge");
  assert.equal((await bank(p)).length, 2); assert.match(await p.textContent("#toast"), /2 were already in your bank, with other tags/);
});
test("numbers stay as typed in Markdown, HTML, form and regex, with type marks and merges", async p => {
  await load(p, 'x: &b {replace: 8.50}\nmatches:\n  - {trigger: a, markdown: 8.50}\n  - {trigger: b, html: 007}\n  - {trigger: c, form: 1.0}\n  - {regex: 1.10, replace: r}\n  - {trigger: d, replace: 2.50, word: !!bool true}\n  - {trigger: e, <<: *b}\n', "#btnReplace");
  const get = () => p.evaluate(() => lib.comments.map(c => c.replace + "|" + JSON.stringify(c.extra)));
  const want = ['|{"markdown":"8.50"}', '|{"html":"007"}', '|{"form":"1.0"}', 'r|{"regex":"1.10"}', '2.50|{"word":true}', '8.50|{}'];
  assert.deepEqual(await get(), want); await roundTrip(p); assert.deepEqual(await get(), want);
});
test("moving strand comments says they join the export", async p => {
  await p.evaluate(() => { addMYPStarter(lib.programmes.find(x => x.name === "MYP Sciences")); setPicking(true); picked = new Set([...strandIds()].slice(0, 3)); movePicked("General", ""); });
  assert.match(await p.textContent("#toast"), /Moved 3 comments to General\. 3 comments that used to be left out/);
});
test("Select keeps the keyboard's place", async p => {
  const at = () => p.evaluate(() => document.activeElement.dataset.k);
  await p.click("#btnSelect"); await p.locator(".pick").nth(5).focus(); await p.keyboard.press("Space"); await p.keyboard.press("Enter"); assert.equal(await at(), "move");
  await p.keyboard.press("Tab"); await p.keyboard.press("Enter"); await p.keyboard.type("zz"); await p.keyboard.press("Enter"); assert.equal(await at(), "add");
  await p.locator('[data-k="delete"]').focus(); await p.keyboard.press("Enter"); assert.equal(await at(), "all"); assert.equal((await bank(p)).length, 63);
});
test("Save Over stops warning once the changed file has been added", async p => {
  await p.evaluate(async y => { window.disk = y; window.mk = () => ({name:"A.yml", isSameEntry:async () => true, getFile:async () => new File([disk], "A.yml"), createWritable:async () => ({write:async t => { disk = t; }, close:async () => {}})}); window.pick = async () => { const hn = mk(); await handleFiles([await hn.getFile()], hn); }; await pick(); }, Y(":a", "one"));
  await p.click("#btnReplace"); await settle(p); await p.evaluate(async y => { disk += y; await pick(); }, Y(":b", "two").slice(9)); await p.click("#btnMerge"); await settle(p);
  await p.click("#btnExport"); await p.click("#exportFoot .primary"); await settle(p); assert.match(await p.textContent("#toast"), /Saved to A\.yml/); assert.match(await p.evaluate(() => disk), /two/);
});
test("tag pages, tag chips, the Tags box and a criterion's own levels", async p => {
  await p.evaluate(() => { lib.comments.forEach(c => c.tags = []); lib.comments[0].tags = ["Keep Me"]; setView({tag:"Keep Me"}); }); await p.click("#btnSelect"); await barBtn(p, "Select All 1").click();
  await barBtn(p, "Remove Tag").click(); await p.click(".pick-pop .tag"); assert.match(await p.textContent("#toast"), /its page has closed/); assert.equal(await p.textContent("#pickBar strong"), "0 selected");
  await p.evaluate(() => { lib.comments[1].tags = ["Keep Me"]; render(); }); await p.locator(".pick").first().click(); await barBtn(p, "Add Tag").click(); await p.click(".pick-pop .tag"); assert.deepEqual(await p.evaluate(() => lib.comments[0].tags), ["Keep Me"]);
  await p.getByRole("button", {name:"Edit tags"}).click(); assert.equal(await p.evaluate(() => document.activeElement.getAttribute("aria-label")), "Name for Keep Me"); await p.keyboard.press("Escape");
  assert.deepEqual(await p.evaluate(() => { mergeProgramme({name:"General", criteria:["Strengths"], critLevels:{Strengths:["1","2"]}}); return lib.programmes.find(x => x.name === "General").critLevels; }), {Strengths:["1","2"]});
});
const backups = p => p.evaluate(() => backupList().map(b => [b.lib.comments[0].triggers[0], b.lib.comments.length, b.why]));
test("the last three backups are kept, and the Backups box restores any of them", async p => {
  for (const t of [":a", ":b", ":c", ":d"]) await load(p, Y(t, t), "#btnReplace");
  assert.deepEqual(await backups(p), [[":c", 1, "Replace My Bank"], [":b", 1, "Replace My Bank"], [":a", 1, "Replace My Bank"]]);
  await p.reload(); await p.waitForFunction(() => lib.comments.length > 0);
  await p.getByRole("button", {name:"Restore Previous Bank (3)"}).click(); assert.equal(await p.locator("#backupRows .bk-row").count(), 4);
  assert.match(await p.textContent("#backupRows"), /Your Bank Now1 comment/); assert.match(await p.locator("#backupRows .bk-row").nth(3).textContent(), /Before Replace My Bank.*The oldest/);
  await p.locator("#backupRows .bk-row").nth(2).getByText("Look Inside").click(); assert.match(await p.locator("#backupRows .bk-inside").nth(1).textContent(), /:b :b/);
  await p.locator("#backupRows .bk-row").nth(2).getByText("Restore").click(); await settle(p);
  assert.deepEqual(await bank(p), [":b"]); assert.deepEqual(await backups(p), [[":d", 1, "Restore"], [":c", 1, "Replace My Bank"], [":a", 1, "Replace My Bank"]]);
  await p.click("#btnUndo"); assert.deepEqual(await bank(p), [":d"]); assert.deepEqual((await backups(p)).map(b => b[0]), [":c", ":b", ":a"]);
  await p.evaluate(() => startOver()); await p.evaluate(() => startOver()); assert.deepEqual((await backups(p)).map(b => b[0]), [":d", ":c", ":b"]);
});
test("a single backup from before Backup History is still there, and the same bank is kept once", async p => {
  await p.evaluate(() => localStorage.setItem(BACKUP_KEY, JSON.stringify({savedAt:"2026-12-01T03:00:00Z", lib:{comments:[{id:"o", triggers:[":old"], replace:"old", tags:[], extra:{}}]}})));
  assert.deepEqual(await backups(p), [[":old", 1, undefined]]);
  await load(p, Y(":x", "x"), "#btnReplace"); assert.deepEqual((await backups(p)).map(b => b[1]), [64, 1]);
  await p.evaluate(() => restoreBackup(0)); await p.evaluate(() => restoreBackup(0)); await p.evaluate(() => restoreBackup(0));
  assert.deepEqual((await backups(p)).map(b => b[0]).sort(), [":old", ":x"]); assert.equal((await bank(p)).length, 64);
});
test("when storage is nearly full the oldest backups go first, and the box says so", async p => {
  for (const t of [":a", ":b"]) await load(p, Y(t, t), "#btnReplace");
  await p.evaluate(() => { const set = Storage.prototype.setItem; Storage.prototype.setItem = function(k, v){ if (k === BACKUP_KEY && JSON.parse(v).list.length > 1) throw new Error("full"); return set.call(this, k, v); }; });
  await load(p, Y(":c", "c"), "#btnReplace"); assert.deepEqual((await backups(p)).map(b => b[0]), [":b"]); assert.doesNotMatch(await p.textContent("#toast") || "", /couldn't be kept/);
  await p.evaluate(() => openBackups()); assert.match(await p.textContent("#backupNote"), /Older backups were dropped/);
});
test("a bank that differs only in its shared variables is its own backup", async p => {
  const g = "global_vars:\n  - {name: x, type: echo, params: {echo: hi}}\n", y = 'matches:\n  - trigger: ":a"\n    replace: "{{x}}"\n';
  await load(p, y, "#btnReplace"); await load(p, g + y, "#btnMerge"); await p.evaluate(() => restoreBackup(0)); await p.evaluate(() => startOver());
  assert.deepEqual(await p.evaluate(() => backupList().map(b => [b.lib.comments.length, !!(b.lib.top && b.lib.top.global_vars)])), [[1, false], [1, true], [64, false]]);
});
test("old backups make room when the bank itself can't be saved, and a restore that keeps no backup says so", async p => {
  for (const t of [":a", ":b"]) await load(p, Y(t, t), "#btnReplace");
  await p.evaluate(() => { const set = Storage.prototype.setItem; Storage.prototype.setItem = function(k, v){
    if (k === STORE_KEY && backupList().length > 1) throw new Error("full"); if (k === BACKUP_KEY && window.noBackup) throw new Error("full"); return set.call(this, k, v); }; });
  await p.evaluate(() => { checkpoint("t"); lib.comments[0].replace = "edited"; save(); render(); }); await settle(p);
  assert.ok(await p.evaluate(() => storageWarn.hidden)); assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem(STORE_KEY)).comments[0].replace), "edited");
  assert.deepEqual((await backups(p)).map(b => b[0]), [":a"]); assert.match(await p.textContent("#toast"), /Older backups were removed/);
  await p.evaluate(() => { window.noBackup = true; restoreBackup(0); }); assert.match(await p.textContent("#toast"), /couldn't be kept as a backup/);
  await p.click("#toast button"); assert.equal(await p.evaluate(() => lib.comments[0].replace), "edited");
});
test("the Backups box fits a phone", async p => {
  for (const t of [":a", ":b"]) await load(p, Y(t, t), "#btnReplace");
  await p.evaluate(() => openBackups()); const b = await p.locator("#dlgBackups").boundingBox(); assert.ok(b.x >= 0 && b.x + b.width <= 390);
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 390);
  for (const r of await p.locator("#backupRows .btn").all()){ const x = await r.boundingBox(); assert.ok(x.x >= b.x && x.x + x.width <= b.x + b.width); }
}, {viewport:{width:390, height:844}});
const exportNow = async p => { await p.click("#btnExport"); await p.click("#exportFoot .primary"); await settle(p); };
test("the count opens the list of what changed since the last export", async p => {
  await p.click("#status"); assert.match(await p.textContent("#changesBody"), /Nothing has changed since then/); assert.match(await p.textContent("#changesBody"), /as you imported it/);
  await p.click("#dlgChanges [data-close]"); await exportNow(p);
  await p.evaluate(() => {
    const [a, b, c, d] = lib.comments; checkpoint("t");
    a.replace = a.replace + "and more"; b.triggers = ["\\\\new"]; c.programme = "Extended Essay"; c.criterion = "E: Reflection"; d.tags = [...d.tags, "fresh"];
    lib.comments.splice(5, 1); lib.comments.push({id:"zz", triggers:["\\\\di"], replace:"A new one", label:"", programme:"", criterion:"", tags:[], extra:{}}, {id:"zy", triggers:["\\\\di"], replace:"Another", label:"", programme:"", criterion:"", tags:[], extra:{}});
    save(); render();
  });
  await p.click("#status"); const t = await p.textContent("#changesBody");
  assert.match(t, /exported on/); assert.match(t, /Added \(2\)/); assert.match(t, /Reworded \(2\)/); assert.match(t, /Moved or Retagged \(2\)/); assert.match(t, /Deleted \(1\)/);
  assert.match((await p.locator("#changesBody ins").allTextContents()).join("|"), /and more/); assert.match(t, /Trigger changed: \\ebi \\\\new/); assert.match(t, /→ Extended Essay · E: Reflection/); assert.match(t, /Tags: .* → .*fresh/);
  await p.getByRole("button", {name:/^Put back/}).click(); await settle(p);
  assert.equal((await bank(p)).length, 66); assert.doesNotMatch(await p.textContent("#changesBody"), /Deleted/); assert.equal(await p.evaluate(() => lib.comments[5].triggers[0]), "\\par");
  await p.getByRole("button", {name:"Show \\\\di"}).first().click(); await settle(p); assert.equal(await p.textContent(".toolbar h2"), "Unsorted");
  await p.click("#status"); await p.click("#btnChangesExport"); assert.ok(await p.evaluate(() => dlgExport.open && !dlgChanges.open));
  await p.click("#exportFoot .primary"); await settle(p); await p.click("#status"); assert.match(await p.textContent("#changesBody"), /Nothing has changed since then/);
});
test("a bank put together from a plain file has nothing to compare with until it is exported, and Undo keeps the copy right", async p => {
  await exportNow(p); await load(p, Y(":x", "x"), "#btnReplace");
  await p.click("#status"); assert.match(await p.textContent("#changesBody"), /hasn't been exported from this browser/); await p.click("#dlgChanges [data-close]");
  await p.click("#btnUndo"); await p.evaluate(() => deleteComment(lib.comments[0].id)); await p.click("#status"); assert.match(await p.textContent("#changesBody"), /Deleted \(1\)/);
});
test("the same file imported again is not listed as everything deleted and added", async p => {
  await load(p, 'matches:\n  - trigger: ":a"\n    replace: "one"\n  - trigger: ":a"\n    replace: "one"\n  - trigger: ":b"\n    replace: "two"\n', "#btnReplace"); await exportNow(p);
  await load(p, await p.evaluate(() => toEspansoYaml()), "#btnReplace"); await p.evaluate(() => restoreBackup(0)); await settle(p);
  const count = () => p.evaluate(() => Object.values(changesSince(exportCopy())).map(l => l.length));
  assert.deepEqual(await count(), [0, 0, 0, 0]);
  await p.evaluate(() => deleteComment(lib.comments[0].id)); assert.deepEqual(await count(), [0, 0, 0, 1]);
});
test("the last export is in the Backups box, and restoring it leaves nothing to export", async p => {
  await exportNow(p); assert.equal(await p.locator("#nav").getByText("Restore Previous Bank").count(), 0);
  await p.evaluate(() => { deleteComment(lib.comments[0].id); deleteComment(lib.comments[0].id); });
  await p.locator("#nav").getByText("Restore Previous Bank (1)").click(); assert.match(await p.textContent("#backupRows"), /64 commentsLast Export/);
  await p.locator("#backupRows").getByText("Restore", {exact:true}).click(); await settle(p);
  assert.equal((await bank(p)).length, 64); assert.equal(await p.textContent("#status strong"), "All changes exported"); assert.deepEqual((await backups(p)).map(b => [b[1], b[2]]), [[62, "Restore"]]);
  await p.click("#btnUndo"); assert.equal((await bank(p)).length, 62); assert.equal(await p.textContent("#status strong"), "2 changes to export");
});
test("the changes box fits a phone", async p => {
  await exportNow(p); await p.evaluate(() => { deleteComment(lib.comments[0].id); lib.comments[0].replace += " " + "long ".repeat(40); save(); render(); openChanges(); });
  const b = await p.locator("#dlgChanges").boundingBox(); assert.ok(b.x >= 0 && b.x + b.width <= 390); assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 390);
  for (const r of await p.locator("#changesBody .btn").all()){ const x = await r.boundingBox(); assert.ok(x.x + x.width <= b.x + b.width); }
}, {viewport:{width:390, height:844}});
test("Find and Replace previews, skips what you untick, and is one Undo step", async p => {
  await load(p, 'matches:\n  - trigger: ":a"\n    replace: "Use APA style. apa is needed."\n  - trigger: ":b"\n    replace: "Cite in APA"\n  - trigger: ":c"\n    replace: "APA"\n  - trigger: ":apa"\n    replace: "Nothing here"\n  - trigger: ":f"\n    form: "APA [[x]]"\n', "#btnReplace");
  await p.click("#btnMore"); await p.click("#btnFind"); assert.ok(await p.isDisabled("#btnFindGo")); assert.match(await p.textContent("#findNote"), /your whole bank/);
  await p.fill("#fFind", "apa"); assert.equal(await p.textContent("#btnFindGo"), "Change 2 Comments");
  assert.match(await p.textContent("#findNote"), /Found in 3 comments.*1 comment that uses an Espanso form.*is skipped.*1 would be left empty/);
  await p.keyboard.press("Enter"); assert.ok(await p.evaluate(() => dlgFind.open)); assert.equal(await p.evaluate(() => lib.comments[0].replace), "Use APA style. apa is needed.");
  await p.fill("#fWith", "APA 7 ($1)"); assert.equal(await p.locator("#findRows .ch-row").count(), 3); assert.match((await p.locator("#findRows ins").allTextContents()).join("|"), /APA 7 \(\$1\)/);
  await p.check("#fCase"); assert.equal(await p.locator("#findRows .ch-row").count(), 1); await p.uncheck("#fCase");
  await p.getByRole("checkbox", {name:"Change :b"}).uncheck(); assert.equal(await p.textContent("#btnFindGo"), "Change 2 Comments");
  await p.click("#btnFindGo"); await settle(p); assert.match(await p.textContent("#toast"), /Changed 2 comments/);
  assert.deepEqual(await p.evaluate(() => lib.comments.map(c => c.replace)), ["Use APA 7 ($1) style. APA 7 ($1) is needed.", "Cite in APA", "APA 7 ($1)", "Nothing here", ""]);
  assert.deepEqual(await p.evaluate(() => [lib.comments[3].triggers[0], lib.comments[4].extra.form, undoStack.length]), [":apa", "APA [[x]]", 2]);
  await p.click("#btnUndo"); assert.equal(await p.evaluate(() => lib.comments[2].replace), "APA");
});
test("Find and Replace only changes the comments on show", async p => {
  await p.evaluate(() => setView({prog:"General"})); const n = await p.locator("#content .card").count();
  await p.evaluate(() => openFind()); assert.match(await p.textContent("#findNote"), new RegExp(`the ${n} comments on show`));
  await p.fill("#fFind", "e"); await p.fill("#fWith", "E"); const hits = await p.locator("#findRows .ch-row").count(); assert.ok(hits > 0 && hits <= n);
  await p.click("#btnFindGo"); await settle(p); assert.equal(await p.evaluate(() => lib.comments.filter(c => c.programme !== "General" && /E/.test(c.replace) && !/e/.test(c.replace)).length), 0);
  assert.match(await p.textContent("#status"), /1 change to export/);
});
test("the Find and Replace box fits a phone", async p => {
  await p.evaluate(() => openFind()); await p.fill("#fFind", "the"); await p.fill("#fWith", "THE");
  const b = await p.locator("#dlgFind").boundingBox(); assert.ok(b.x >= 0 && b.x + b.width <= 390); assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 390);
}, {viewport:{width:390, height:844}});
test("Find and Replace leaves Espanso's codes alone, won't add one, and a search with nothing on show changes nothing", async p => {
  await load(p, 'matches:\n  - trigger: ":a"\n    replace: "Name {{name}} $|$ name"\n    vars: [{name: name, type: echo, params: {echo: x}}]\n  - trigger: ":b"\n    replace: "only {{name}}"\n', "#btnReplace");
  await p.evaluate(() => openFind()); await p.fill("#fFind", "name"); await p.fill("#fWith", "pupil"); assert.equal(await p.locator("#findRows .ch-row").count(), 1);
  await p.fill("#fWith", "{{today}}"); assert.match(await p.textContent("#findNote"), /can't be put in from here/); assert.ok(await p.isDisabled("#btnFindGo"));
  await p.fill("#fWith", "pupil"); await p.click("#btnFindGo"); await settle(p);
  assert.deepEqual(await p.evaluate(() => lib.comments.map(c => c.replace)), ["pupil {{name}} $|$ pupil", "only {{name}}"]);
  await p.fill("#q", "zzzz"); await settle(p); await p.waitForTimeout(250); await p.evaluate(() => openFind()); await p.fill("#fFind", "pupil");
  assert.match(await p.textContent("#findNote"), /No comments are on show/); assert.ok(await p.isDisabled("#btnFindGo"));
});
const saveEdit = async p => { await p.click("#btnSave"); await settle(p); };
test("Add Blank makes a comment Espanso asks about, and it exports and imports the same", async p => {
  await p.click("#btnAdd"); await settle(p);   // the box takes the cursor a moment after it opens
  await p.fill("#fText", "Well done: strength. Next: step now."); await p.fill("#fTrigger", ":wd");
  await p.evaluate(() => fText.setSelectionRange(11, 19)); await p.click("#btnBlank"); assert.equal(await p.inputValue("#fText"), "Well done: [[strength]]. Next: step now.");
  await p.evaluate(() => { const i = fText.value.indexOf("step"); fText.setSelectionRange(i, i + 4); }); await p.click("#btnBlank");
  await p.evaluate(() => fText.setSelectionRange(fText.value.length, fText.value.length)); await p.click("#btnBlank"); assert.match(await p.inputValue("#fText"), /now\.\[\[blank1\]\]$/);
  assert.equal(await p.locator("#fBlanks .blank-row").count(), 3);
  await p.getByLabel("How you fill in step").selectOption("list"); assert.match(await p.textContent("#fBlanks"), /Add at least one choice/);
  await p.getByLabel("Choices for step").fill("add units\n\n draw a line, clearly \n"); await p.getByLabel("How you fill in blank1").selectOption("long");
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll(".form-preview select option")].map(o => o.textContent)), ["add units", "draw a line, clearly"]);
  assert.equal(await p.evaluate(() => document.querySelector(".form-preview input").value), "strength"); assert.equal(await p.locator(".form-preview textarea").count(), 1);
  await saveEdit(p);
  const want = {form:"Well done: [[strength]]. Next: [[step]] now.[[blank1]]", form_fields:{strength:{default:"strength"}, step:{type:"choice", values:["add units", "draw a line, clearly"]}, blank1:{multiline:true}}};
  assert.deepEqual(await p.evaluate(() => [lib.comments[0].replace, lib.comments[0].extra]), ["", want]);
  assert.deepEqual(await p.locator("#content .card").first().locator(".blank").allTextContents(), ["strength", "step", "blank1"]);
  const m = await p.evaluate(() => jsyaml.load(toEspansoYaml()).matches.find(x => x.trigger === ":wd")); assert.deepEqual(m, {trigger:":wd", ...want});
  await p.click("#btnExport"); assert.match(await p.textContent("#exportBody"), /reads back correctly/); await p.click("#dlgExport [value=close]");
  await roundTrip(p); assert.deepEqual(await p.evaluate(() => lib.comments.find(c => c.triggers[0] === ":wd").extra), want);
});
test("a hand-written form opens in the editor and keeps what you don't change", async p => {
  const y = 'matches:\n  - trigger: ":h"\n    form: "Hi [[my_name]], [[pick]] and [[plain]]"\n    form_fields:\n      pick:\n        type: list\n        values: |\n          one\n          two\n        trim_string_values: true\n      my_name:\n        default: Sam\n    word: true\n';
  await load(p, y, "#btnReplace"); const before = await p.evaluate(() => JSON.stringify(lib.comments[0].extra));
  await p.evaluate(() => openEdit(lib.comments[0].id)); await settle(p); assert.equal(await p.inputValue("#fText"), "Hi [[my_name]], [[pick]] and [[plain]]"); assert.ok(await p.isEnabled("#fText"));
  assert.equal(await p.getByLabel("Choices for pick").inputValue(), "one\ntwo"); assert.equal(await p.getByLabel("Starting text for my_name").inputValue(), "Sam");
  assert.doesNotMatch(await p.textContent("#fAdv"), /form/); assert.match(await p.textContent("#fAdv"), /word: true/);
  await saveEdit(p); assert.match(await p.textContent("#toast"), /Nothing changed/); assert.equal(await p.evaluate(() => JSON.stringify(lib.comments[0].extra)), before);
  await p.evaluate(() => openEdit(lib.comments[0].id)); await settle(p); await p.fill("#fText", "Hello [[my_name]], [[pick]] and [[plain]]"); await saveEdit(p);
  assert.deepEqual(await p.evaluate(() => lib.comments[0].extra), {form:"Hello [[my_name]], [[pick]] and [[plain]]", form_fields:{my_name:{default:"Sam"}, pick:{type:"list", values:"one\ntwo\n", trim_string_values:true}}, word:true});
  await p.evaluate(() => openEdit(lib.comments[0].id)); await settle(p); await p.getByLabel("Name of the blank plain").fill("your word!"); await p.keyboard.press("Tab");
  assert.match(await p.inputValue("#fText"), /and \[\[your_word\]\]$/); await p.getByRole("button", {name:"Remove the blank my_name"}).click(); assert.match(await p.inputValue("#fText"), /^Hello Sam, /);
  await p.keyboard.press("Escape"); await settle(p); await p.click("#toast button"); assert.match(await p.inputValue("#fText"), /^Hello Sam, \[\[pick\]\] and \[\[your_word\]\]$/); assert.equal(await p.getByLabel("Choices for pick").inputValue(), "one\ntwo");
});
test("taking the blanks out makes a plain comment again, and Today's Date comes and goes with its text", async p => {
  await load(p, 'matches:\n  - trigger: ":f"\n    form: "A [[b]] c"\n    form_fields: {b: {default: x}}\n    vars: [{name: mine, type: echo, params: {echo: hi}}]\n', "#btnReplace");
  await p.evaluate(() => openEdit(lib.comments[0].id)); await settle(p); await p.fill("#fText", "A plain c "); await p.click("#btnDate"); assert.equal(await p.inputValue("#fText"), "A plain c {{today}}"); assert.equal(await p.locator("#fBlanks .blank-row").count(), 0);
  await saveEdit(p); const mine = {name:"mine", type:"echo", params:{echo:"hi"}};
  assert.deepEqual(await p.evaluate(() => [lib.comments[0].replace, lib.comments[0].extra]), ["A plain c {{today}}", {vars:[mine, {name:"today", type:"date", params:{format:"%d %b %Y"}}]}]);
  assert.deepEqual(await p.evaluate(() => jsyaml.load(toEspansoYaml()).matches[0].vars[1]), {name:"today", type:"date", params:{format:"%d %b %Y"}});
  await p.evaluate(() => openEdit(lib.comments[0].id)); await settle(p); await p.fill("#fText", "A plain c"); await saveEdit(p); assert.deepEqual(await p.evaluate(() => lib.comments[0].extra), {vars:[mine]});
  await p.evaluate(() => openEdit(lib.comments[0].id)); await settle(p); await p.fill("#fText", "Pick [[one]]"); await p.getByLabel("How you fill in one").selectOption("list"); await saveEdit(p);
  assert.deepEqual(await p.evaluate(() => [lib.comments[0].replace, lib.comments[0].extra]), ["", {vars:[mine], form:"Pick [[one]]"}]);
});
const retag = async (p, i = 0) => { await p.evaluate(i => openEdit(lib.comments[i].id), i); await settle(p); await p.fill("#fTags", "t" + Date.now()); await saveEdit(p); };
test("editing only the tags never turns [[ ]] text into a form, drops a blank's settings or touches a date another variable needs", async p => {
  const y = 'global_vars:\n  - name: gv\n    type: echo\n    params: {echo: g}\nmatches:\n  - trigger: ":a"\n    replace: "See [[Figure]] and [[Figure 1]] now"\n'
    + '  - trigger: ":b"\n    replace: "On {{out}}"\n    vars:\n      - {name: today, type: date, params: {format: "%d %b %Y"}}\n      - {name: out, type: echo, params: {echo: "D {{today}}"}}\n'
    + '  - trigger: ":c"\n    form: "Hi [[a]] [[b]]"\n    form_fields: {a: {default: x}, gone: {default: y}}\n';
  await load(p, y, "#btnReplace"); const before = await p.evaluate(() => JSON.stringify(lib.comments.map(c => [c.replace, c.extra])));
  await p.evaluate(() => openEdit(lib.comments[0].id)); await settle(p); assert.equal(await p.locator("#fBlanks .blank-row").count(), 0); await p.keyboard.press("Escape"); await settle(p);
  for (const i of [0, 1, 2]) await retag(p, i);
  assert.equal(await p.evaluate(() => JSON.stringify(lib.comments.map(c => [c.replace, c.extra]))), before);
  // Add Blank is how plain text with [[ ]] becomes a form, and a name Espanso wouldn't read is pointed out
  await p.evaluate(() => openEdit(lib.comments[0].id)); await settle(p); await p.evaluate(() => fText.setSelectionRange(0, 3)); await p.click("#btnBlank");
  assert.deepEqual(await p.locator('#fBlanks [aria-label^="Name of the blank"]').evaluateAll(l => l.map(x => x.value)), ["See", "Figure"]);
  assert.match(await p.textContent("#fBlankOdd"), /\[\[Figure 1\]\] is not a blank.*Try \[\[Figure_1\]\]/); await saveEdit(p);
  assert.equal(await p.evaluate(() => lib.comments[0].extra.form), "[[See]] [[Figure]] and [[Figure 1]] now");
  assert.deepEqual(await p.locator("#content .card").first().locator(".blank").allTextContents(), ["See", "Figure"]);
});
test("a shared Today's Date is left to the file, and a form with a date is written the way Espanso keeps both", async p => {
  await load(p, 'global_vars:\n  - name: today\n    type: date\n    params: {format: "%Y"}\nmatches:\n  - trigger: ":a"\n    replace: "On {{today}} ok"\n', "#btnReplace");
  await retag(p); assert.deepEqual(await p.evaluate(() => lib.comments[0].extra), {});
  await load(p, Y(":f", "plain"), "#btnReplace");
  await p.evaluate(() => openEdit(lib.comments[0].id)); await settle(p); await p.fill("#fText", "Hi [[name]] on "); await p.click("#btnDate"); await saveEdit(p);
  const today = {name:"today", type:"date", params:{format:"%d %b %Y"}}, kept = {vars:[today], form:"Hi [[name]] on {{today}}"};
  assert.deepEqual(await p.evaluate(() => [lib.comments[0].replace, lib.comments[0].extra]), ["", kept]);
  assert.deepEqual(await p.evaluate(() => jsyaml.load(toEspansoYaml()).matches[0]), {trigger:":f", replace:"Hi {{form1.name}} on {{today}}", vars:[today, {name:"form1", type:"form", params:{layout:"Hi [[name]] on {{today}}"}}]});
  await roundTrip(p); assert.deepEqual(await p.evaluate(() => [lib.comments[0].replace, lib.comments[0].extra]), ["", kept]);
  // a form written the long way by hand with more in it than this app writes is left exactly as it is
  const hand = 'matches:\n  - trigger: ":h"\n    replace: "Hi {{f.name}} {{d}}"\n    vars:\n      - {name: d, type: date, params: {format: "%Y"}}\n      - {name: f, type: form, params: {layout: "Hi [[name]]", extra: 1}}\n';
  await load(p, hand, "#btnReplace"); assert.equal(await p.evaluate(() => lib.comments[0].replace), "Hi {{f.name}} {{d}}");
});
test("a blank's settings survive Esc, Duplicate and a switch to typing and back", async p => {
  await load(p, 'matches:\n  - trigger: ":c"\n    form: "Hi [[a]]"\n    form_fields: {a: {type: choice, values: [one, two], default: two}}\n', "#btnReplace");
  await p.evaluate(() => openEdit(lib.comments[0].id)); await settle(p); await p.getByLabel("How you fill in a").selectOption("text"); await p.getByLabel("Starting text for a").fill("typed");
  await p.getByLabel("How you fill in a").selectOption("list"); assert.equal(await p.getByLabel("Choices for a").inputValue(), "one\ntwo");
  await p.getByLabel("How you fill in a").selectOption("text"); assert.equal(await p.getByLabel("Starting text for a").inputValue(), "typed");
  await p.keyboard.press("Escape"); await settle(p); assert.match(await p.textContent("#toast"), /Changes not saved/); await p.click("#toast button");
  assert.equal(await p.getByLabel("Starting text for a").inputValue(), "typed");
  await p.click("#btnDuplicate"); await settle(p); assert.equal(await p.getByLabel("Starting text for a").inputValue(), "typed"); await p.fill("#fTrigger", ":d"); await saveEdit(p);
  assert.deepEqual(await p.evaluate(() => lib.comments.find(c => c.triggers[0] === ":d").extra.form_fields), {a:{default:"typed"}});
});
test("the Blanks list fits a phone", async p => {
  await p.click("#btnAdd"); await p.fill("#fText", "A [[first_blank_name]] and [[second]]"); await p.getByLabel("How you fill in second").selectOption("list");
  const b = await p.locator("#dlgEdit").boundingBox(); assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 390);
  for (const r of await p.locator("#fBlanks input, #fBlanks select, #fBlanks textarea, #fBlanks button, #fBlankBar button").all()){ const x = await r.boundingBox(); assert.ok(x.x >= b.x && x.x + x.width <= b.x + b.width); }
}, {viewport:{width:390, height:844}});
test("phone width doesn't scroll sideways", async p => {
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 390);
  await p.click("#btnMore"); const m = await p.locator("#moreMenu").boundingBox(); assert.ok(m.x >= 0 && m.x + m.width <= 390);
}, {viewport:{width:390, height:844}});

(async () => {
  const server = http.createServer((q, r) => {
    const f = path.join(ROOT, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.writeHead(404).end();
    r.writeHead(200, {"content-type":TYPES[path.extname(f)] || "text/plain; charset=utf-8"}).end(fs.readFileSync(f));
  });
  await new Promise(ok => server.listen(0, "127.0.0.1", ok));
  const url = `http://127.0.0.1:${server.address().port}/index.html`, browser = await chromium.launch();
  const only = process.argv[2], todo = tests.filter(t => !only || t.name.includes(only)), queue = [...todo]; let failed = 0;
  const worker = async () => { for (let t; (t = queue.shift());){
    const ctx = await browser.newContext({viewport:{width:1470, height:956}, ...t.opts}), p = await ctx.newPage(), errs = [];
    p.setDefaultTimeout(5000); p.on("pageerror", e => errs.push(e.message)); p.on("console", m => { if (m.type() === "error") errs.push(m.text()); }); p.on("dialog", d => d.accept());
    try { await p.goto(url); await p.waitForFunction(() => lib.comments.length > 0); await t.run(p); assert.deepEqual(errs, [], "page errors"); console.log("ok    " + t.name); }
    catch (e){ failed++; console.log("FAIL  " + t.name + "\n      " + String(e.message).split("\n").slice(0, 12).join("\n      ")); }
    await ctx.close();
  } };
  await Promise.all([worker(), worker(), worker(), worker()]);
  await browser.close(); server.close();
  console.log(`\n${todo.length - failed} of ${todo.length} passed`); process.exit(failed ? 1 : 0);
})();
