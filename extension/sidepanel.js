"use strict";
/* Espanso Helper side panel: shows the comment bank, inserts or copies comments.
 * Everything is kept in chrome.storage.local on this Mac. Nothing is uploaded. */

const META_PREFIX = "# comment-bank-meta: ";
const DEFAULT_SITES = [
  {name: "Google Docs", pattern: "https://docs.google.com/*", note: "comments and other boxes; the page itself comes next"},
  {name: "ManageBac", pattern: "https://*.managebac.com/*"},
  {name: "ManageBac (China)", pattern: "https://*.managebac.cn/*"},
  {name: "Toddle", pattern: "https://*.toddleapp.com/*"}
];
const FAV = "\u0001fav", OTHER = "\u0001other";

let bank = null;          // {programmes, comments, source, name, updatedAt}
let favs = new Set();
let addSpace = false;
let extraSites = [];
let filter = null;        // null = all, FAV, OTHER, or a programme name
let q = "";

const $ = s => document.querySelector(s);
function h(tag, attrs, ...kids){
  const el = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)){
    if (v == null || v === false) continue;
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "class") el.className = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) el.append(k);
  return el;
}

/* ---------- keys and search ---------- */
function favKey(c){
  let h1 = 5381; for (let i = 0; i < c.replace.length; i++) h1 = ((h1 * 33) ^ c.replace.charCodeAt(i)) >>> 0;
  return (c.triggers[0] || "") + "#" + h1.toString(36);
}
const norm = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const words = () => norm(q).split(/\s+/).filter(Boolean);
function matchesSearch(c){
  const w = words(); if (!w.length) return true;
  const hay = norm([c.replace, c.label, c.triggers.join(" "), c.tags.join(" "), c.programme, c.criterion, c.heading].join(" \u0001 "));
  return w.every(x => hay.includes(x));
}
function highlighted(text){
  const w = words().filter(x => x.length > 1);
  if (!w.length) return [text];
  const n = norm(text), marks = new Array(text.length).fill(false);
  for (const x of w){ let i = n.indexOf(x); while (i >= 0){ for (let j = i; j < i + x.length; j++) marks[j] = true; i = n.indexOf(x, i + x.length); } }
  // norm() keeps the length the same for most text; if not, skip highlighting.
  if (n.length !== text.length) return [text];
  const out = []; let i = 0;
  while (i < text.length){
    let j = i; while (j < text.length && marks[j] === marks[i]) j++;
    out.push(marks[i] ? h("mark", null, text.slice(i, j)) : text.slice(i, j)); i = j;
  }
  return out;
}

/* ---------- rendering ---------- */
function usable(){ return bank ? bank.comments.filter(c => c.replace.trim()) : []; }
const knownProg = name => bank.programmes.some(p => p.name === name);

function render(){
  const all = usable();
  $("#count").textContent = bank ? `${all.length} comment${all.length === 1 ? "" : "s"}` : "";
  renderChips(all);
  renderList(all);
  renderSource();
}

function renderChips(all){
  const box = $("#chips"); box.replaceChildren();
  if (!all.length) return;
  const chip = (label, value) => h("button", {class: "chip" + (filter === value ? " on" : ""), "aria-pressed": String(filter === value), onclick: () => { filter = value; render(); $("#list").scrollTop = 0; }}, label);
  box.append(chip("All", null));
  if (favs.size && all.some(c => favs.has(favKey(c)))) box.append(chip("★ Favourites", FAV));
  for (const p of bank.programmes) if (all.some(c => c.programme === p.name)) box.append(chip(p.name, p.name));
  if (bank.programmes.length && all.some(c => !knownProg(c.programme))) box.append(chip("Other", OTHER));
  if (!bank.programmes.length && box.children.length === 1) box.replaceChildren();   // a plain file: nothing to filter by
  if (filter && filter !== FAV && filter !== OTHER && !knownProg(filter)) filter = null;
}

function renderList(all){
  const list = $("#list"); list.replaceChildren();
  if (!bank || !all.length){
    list.append(h("div", {class: "empty"},
      h("p", null, "No comments yet."),
      h("p", null, "In the Espanso Helper web app, click Send to Chrome Panel, then Paste Bank here. Or import the .yml file you export for Espanso."),
      h("p", null, h("button", {class: "btn primary", onclick: pasteBank}, "Paste Bank"), " ",
        h("button", {class: "btn", onclick: () => $("#file").click()}, "Import .yml…"))));
    return;
  }
  let shown = all.filter(matchesSearch);
  if (filter === FAV) shown = shown.filter(c => favs.has(favKey(c)));
  else if (filter === OTHER) shown = shown.filter(c => !knownProg(c.programme));
  else if (filter) shown = shown.filter(c => c.programme === filter);
  if (!shown.length){ list.append(h("div", {class: "empty"}, h("p", null, q ? "No comments match your search." : "Nothing here yet."))); return; }

  // Favourites first when showing everything, then programme > criterion order.
  const progOrder = bank.programmes.map(p => p.name);
  const groupOf = c => {
    if (!knownProg(c.programme)){
      const title = bank.programmes.length ? (c.heading ? `Other · ${c.heading}` : "Other") : (c.heading || "Comments");
      return {key: "~" + (c.heading || ""), title, order: [999, headingOrder(c.heading)]};
    }
    const crit = bank.programmes.find(p => p.name === c.programme).criteria;
    const ci = c.criterion ? (crit.indexOf(c.criterion) + 1 || 998) : 0;
    const title = filter === c.programme ? (c.criterion || "No Criterion") : (c.criterion ? `${c.programme} · ${c.criterion}` : c.programme);
    return {key: c.programme + "\u0000" + c.criterion, title, order: [progOrder.indexOf(c.programme), ci]};
  };
  const groups = new Map();
  if (!filter && !q && favs.size){
    const f = shown.filter(c => favs.has(favKey(c)));
    if (f.length) groups.set("\u0000fav", {title: "★ Favourites", order: [-1, 0], items: f});
  }
  for (const c of shown){
    const g = groupOf(c);
    if (!groups.has(g.key)) groups.set(g.key, {title: g.title, order: g.order, items: []});
    groups.get(g.key).items.push(c);
  }
  const sorted = [...groups.values()].sort((a, b) => a.order[0] - b.order[0] || a.order[1] - b.order[1] || a.title.localeCompare(b.title));
  for (const g of sorted){
    list.append(h("div", {class: "group"}, g.title));
    for (const c of g.items) list.append(card(c));
  }
}

// Keep a plain file's headings in the order they appear in the file.
function headingOrder(hd){ const i = bank.comments.findIndex(c => c.heading === hd); return i < 0 ? 0 : i; }

function card(c){
  const key = favKey(c), on = favs.has(key);
  const el = h("div", {class: "card", tabindex: "0", title: "Click to insert at your cursor", role: "button"},
    h("button", {class: "star" + (on ? " on" : ""), title: on ? "Remove from favourites" : "Add to favourites", "aria-label": on ? "Remove from favourites" : "Add to favourites", "aria-pressed": String(on),
      onclick: e => { e.stopPropagation(); toggleFav(key); }}, on ? "★" : "☆"),
    h("div", {class: "text"},
      c.triggers.slice(0, 2).map(t => h("span", {class: "trig"}, ...highlighted(t))),
      ...highlighted(c.replace),
      c.label ? h("span", {class: "label"}, ...highlighted(c.label)) : null),
    h("div", {class: "acts"},
      h("button", {class: "btn primary small", onclick: e => { e.stopPropagation(); insert(c); }}, "Insert"),
      h("button", {class: "btn small", onclick: e => { e.stopPropagation(); copy(c.replace, "Copied."); }}, "Copy")));
  el.addEventListener("click", () => insert(c));
  el.addEventListener("keydown", e => { if (e.key === "Enter" && e.target === el){ e.preventDefault(); insert(c); } });
  return el;
}

function renderSource(){
  const s = $("#source");
  if (!bank){ s.textContent = "No comment bank yet"; return; }
  const from = bank.source === "web" ? "Synced from the web app" : bank.source === "paste" ? "Pasted from the web app" : `From ${bank.name || "your .yml file"}`;
  s.textContent = `● ${from} · ${ago(bank.updatedAt)}`;
  s.title = `Last updated ${new Date(bank.updatedAt).toLocaleString()}`;
}
function ago(t){
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const hr = Math.round(m / 60); if (hr < 24) return `${hr} h ago`;
  return new Date(t).toLocaleDateString(undefined, {day: "numeric", month: "short"});
}

/* ---------- actions ---------- */
async function toggleFav(key){
  favs.has(key) ? favs.delete(key) : favs.add(key);
  await chrome.storage.local.set({favs: [...favs]});
  render();
}

async function copyText(text){
  try { await navigator.clipboard.writeText(text); return true; } catch(e){
    const ta = h("textarea", null, text); document.body.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch(e2){} ta.remove(); return ok;
  }
}
async function copy(text, msg, warn, action){
  const ok = await copyText(text);
  if (ok) toast(msg, action, warn); else toast("Couldn't copy. Select the text and press ⌘C.", null, true);
  return ok;
}

const FALLBACK = {
  site: "Copied. Press ⌘V to paste. To insert directly on this site, add it under Settings.",
  docs: "Copied. In Google Docs, press ⌘V to paste it. Direct insert into Docs comes in the next version.",
  nobox: "Copied. No text box was selected, so click where it should go and press ⌘V.",
  page: "Copied. This page can't take inserts, so click in the box and press ⌘V.",
  refused: "Copied. This box doesn't accept inserts, so click in it and press ⌘V."
};
let busy = false;
async function insert(c){
  if (busy) return; busy = true;
  try {
    const text = c.replace + (addSpace ? " " : "");
    const res = await ehInsertIntoPage(text);
    if (res.ok){ toast("Inserted."); return; }
    const action = res.reason === "site" ? {label: "Settings", run: () => showSettings(true)} : null;
    await copy(text, FALLBACK[res.reason] || FALLBACK.refused, true, action);
  } finally { busy = false; }
}

let toastTimer;
function toast(msg, action, warn){
  const t = $("#toast"); t.replaceChildren(h("span", null, msg));
  if (action) t.append(h("button", {onclick: () => { t.classList.remove("show"); action.run(); }}, action.label));
  t.classList.toggle("warn", !!warn); t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), action ? 9000 : warn ? 6000 : 1800);
}

/* ---------- import ---------- */
function parseEspanso(text, fileName){
  const doc = jsyaml.load(text) || {};
  if (typeof doc !== "object" || Array.isArray(doc) || !Array.isArray(doc.matches) || !doc.matches.length)
    throw new Error("This doesn't look like an Espanso comment file (no comments under 'matches:').");
  let meta = null;
  for (const line of text.split(/\r?\n/)){
    if (line.startsWith(META_PREFIX)){ try { meta = JSON.parse(line.slice(META_PREFIX.length)); } catch(e){} break; }
  }
  const headings = findHeadings(text);
  const metaKey = (t, r) => favKey({triggers: [t], replace: r});
  const comments = doc.matches.filter(m => m && typeof m === "object").map((m, i) => {
    const triggers = Array.isArray(m.triggers) ? m.triggers.map(String) : (m.trigger != null ? [String(m.trigger)] : []);
    const c = {triggers, replace: m.replace != null ? String(m.replace) : "", label: m.label != null ? String(m.label) : "",
      programme: "", criterion: "", heading: headings[i] || "", tags: []};
    const mm = meta && meta.items && (meta.items[metaKey(triggers[0] || "", c.replace)] || meta.items[triggers[0] || ""]);
    if (mm){ c.programme = mm.p || ""; c.criterion = mm.c || ""; c.tags = Array.isArray(mm.t) ? mm.t : []; }
    return c;
  });
  const programmes = meta && Array.isArray(meta.programmes) ? meta.programmes.map(p => ({name: String(p.name || ""), criteria: (p.criteria || []).map(String)})) : [];
  return {programmes, comments, source: "file", name: fileName, updatedAt: Date.now()};
}
// The nearest "# heading" line above each comment, so unsorted files still group nicely.
function findHeadings(text){
  const out = []; let last = "", depth = null, inMatches = false;
  for (const line of text.split(/\r?\n/)){
    if (line.startsWith(META_PREFIX)) continue;
    if (/^matches\s*:/.test(line)){ inMatches = true; continue; }
    if (/^[^\s#-]/.test(line)){ inMatches = false; continue; }
    if (!inMatches) continue;
    const cm = line.match(/^\s*#+\s*(.*?)\s*[-=#*]*\s*$/);
    if (cm){ const t = cm[1].replace(/^[-=*#\s]+|[-=*#\s]+$/g, ""); if (t && !/^tags:/i.test(t)) last = t; continue; }
    const item = line.match(/^(\s*)-\s+\S/);
    if (item){ if (depth === null) depth = item[1].length; if (item[1].length === depth) out.push(last); }
  }
  return out;
}
// Loads a bank from text: the web app's Send to Chrome Panel copies the same text as its export.
async function loadBankText(text, name){
  const parsed = parseEspanso(text, name);
  parsed.source = name === "the web app" ? "paste" : "file";
  await chrome.storage.local.set({bank: parsed});
  toast(`Loaded ${parsed.comments.filter(c => c.replace.trim()).length} comments from ${name}.`);
  showSettings(false);
}
const NOT_A_BANK = "The clipboard doesn't hold a comment bank. In the web app, click Send to Chrome Panel first, then Paste Bank.";
async function pasteBank(){
  let text = "";
  try { text = await navigator.clipboard.readText(); }
  catch(e){ toast("Couldn't read the clipboard. Click in this panel and press ⌘V instead.", null, true); return; }
  if (!/^\s*matches\s*:/m.test(text)){ toast(NOT_A_BANK, null, true); return; }
  try { await loadBankText(text, "the web app"); } catch(e){ toast(NOT_A_BANK, null, true); }
}
// ⌘V anywhere in the panel (outside a text box) also pastes a bank.
document.addEventListener("paste", e => {
  const text = e.clipboardData && e.clipboardData.getData("text/plain");
  const isBank = !!text && /^\s*matches\s*:/m.test(text);
  if (e.target.closest && e.target.closest("input, textarea") && !isBank) return;   // normal paste into a box
  if (!text) return;
  e.preventDefault();
  if (!isBank){ toast(NOT_A_BANK, null, true); return; }
  loadBankText(text, "the web app").catch(() => toast(NOT_A_BANK, null, true));
});

async function importFile(file){
  try {
    const parsed = parseEspanso(await file.text(), file.name);
    await chrome.storage.local.set({bank: parsed});
    toast(`Imported ${parsed.comments.filter(c => c.replace.trim()).length} comments from ${file.name}.`);
    showSettings(false);
  } catch(e){ toast("Couldn't import: " + e.message, null, true); }
}

/* ---------- settings ---------- */
function showSettings(on){
  $("#main").hidden = on; $("#settings").hidden = !on;
  if (on) renderSettings(); else $("#q").focus();
}
function renderSettings(){
  const how = !bank ? "" : bank.source === "web" ? "Synced from the web app" : bank.source === "paste" ? "Pasted from the web app" : "Imported from " + (bank.name || "a .yml file");
  $("#bankInfo").textContent = bank ? `${usable().length} comments. ${how}, ${new Date(bank.updatedAt).toLocaleString()}.` : "No comment bank yet.";
  $("#version").textContent = `Espanso Helper Chrome Panel, version ${chrome.runtime.getManifest().version}.`;
  $("#addSpace").checked = addSpace;
  const ul = $("#sites"); ul.replaceChildren();
  for (const s of DEFAULT_SITES) ul.append(h("li", null, h("span", null, s.name, s.note ? h("span", {class: "muted"}, ` (${s.note})`) : null), h("span", {class: "muted"}, "Built in")));
  for (const p of extraSites) ul.append(h("li", null, h("span", null, p.replace(/^https?:\/\//, "").replace(/\/\*$/, "")),
    h("button", {class: "btn ghost small", onclick: () => removeSite(p)}, "Remove")));
}
// Turns "school.example.com" or a pasted web address into "https://school.example.com/*".
function sitePattern(input){
  let t = (input || "").trim();
  if (!t) return null;
  if (!/^https?:\/\//i.test(t)) t = "https://" + t;
  try { const u = new URL(t); return u.hostname.includes(".") ? `https://${u.hostname.toLowerCase()}/*` : null; } catch(e){ return null; }
}
async function allowSite(){
  const pattern = sitePattern($("#siteInput").value);
  if (!pattern){ toast("Type a web address, such as school.example.com.", null, true); return; }
  if (DEFAULT_SITES.some(s => s.pattern === pattern) || extraSites.includes(pattern)){ toast("That site is already allowed."); return; }
  const ok = await chrome.permissions.request({origins: [pattern]}).catch(() => false);
  if (!ok){ toast("Not allowed. Insert will copy instead on that site.", null, true); return; }
  extraSites = [...extraSites, pattern];
  await chrome.storage.local.set({extraSites});
  $("#siteInput").value = "";
  toast("Allowed. Reload that page once, then Insert works there.");
  renderSettings();
}
async function removeSite(p){
  extraSites = extraSites.filter(x => x !== p);
  await chrome.storage.local.set({extraSites});
  await chrome.permissions.remove({origins: [p]}).catch(() => {});
  renderSettings();
}

/* ---------- start ---------- */
async function loadState(){
  const s = await chrome.storage.local.get(["bank", "favs", "addSpace", "extraSites"]);
  bank = s.bank || null; favs = new Set(s.favs || []); addSpace = !!s.addSpace; extraSites = s.extraSites || [];
}
chrome.storage.onChanged.addListener(async (ch, area) => {
  if (area !== "local") return;
  await loadState(); render();
  if (ch.bank && ch.bank.newValue && ch.bank.newValue.source === "web" && $("#settings").hidden) toast("Updated from the web app.");
  if (!$("#settings").hidden) renderSettings();
});

$("#q").addEventListener("input", e => { q = e.target.value; renderList(usable()); });
$("#q").addEventListener("keydown", e => {
  if (e.key === "Enter"){ const first = $("#list .card"); if (first){ e.preventDefault(); first.click(); } }
  if (e.key === "Escape" && q){ e.preventDefault(); q = ""; e.target.value = ""; render(); }
});
document.addEventListener("keydown", e => {
  if (e.metaKey && e.key.toLowerCase() === "k"){ e.preventDefault(); showSettings(false); $("#q").select(); }
});
$("#openSettings").addEventListener("click", () => showSettings(true));
$("#closeSettings").addEventListener("click", () => showSettings(false));
$("#importBtn").addEventListener("click", () => $("#file").click());
$("#pasteBank").addEventListener("click", pasteBank);
$("#pasteBank2").addEventListener("click", pasteBank);
$("#file").addEventListener("change", e => { const f = e.target.files[0]; e.target.value = ""; if (f) importFile(f); });
$("#addSpace").addEventListener("change", e => { addSpace = e.target.checked; chrome.storage.local.set({addSpace}); });
$("#allowSite").addEventListener("click", allowSite);
$("#siteInput").addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); allowSite(); } });
setInterval(renderSource, 30000);

loadState().then(() => { render(); $("#q").focus(); });
