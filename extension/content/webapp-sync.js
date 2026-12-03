"use strict";
// Runs only on the Espanso Helper web page in Chrome. When the bank on that page changes,
// it copies it into the side panel's storage. Nothing leaves the Mac.
// It only copies a version it hasn't copied before, so opening an old copy of the web app
// in Chrome won't undo a newer .yml you imported into the panel.
(() => {
  const KEY = "commentBank.v1";
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36) + ":" + s.length; };
  let lastSeen = null;
  async function check(){
    let raw = null;
    try { raw = localStorage.getItem(KEY); } catch(e){ return; }
    if (!raw || raw === lastSeen) return;
    lastSeen = raw;
    let lib;
    try { lib = JSON.parse(raw); } catch(e){ return; }
    if (!lib || !Array.isArray(lib.comments) || !lib.comments.length || lib.isSample) return;
    const h = hash(raw);
    const {webappHash} = await chrome.storage.local.get("webappHash");
    if (webappHash === h) return;
    const bank = {
      programmes: Array.isArray(lib.programmes) ? lib.programmes.map(p => {
        const o = {name: String(p.name || ""), criteria: (p.criteria || []).map(String)};
        if (Array.isArray(p.levels) && p.levels.length) o.levels = p.levels.map(String);
        if (Array.isArray(p.years) && p.years.length) o.years = p.years.map(String);
        if (p.strands && typeof p.strands === "object") o.strands = JSON.parse(JSON.stringify(p.strands));
        return o;
      }) : [],
      comments: lib.comments.map(c => ({
        triggers: (c.triggers || []).map(String), replace: String(c.replace || ""), label: String(c.label || ""),
        programme: String(c.programme || ""), criterion: String(c.criterion || ""), heading: String(c.heading || ""),
        tags: (c.tags || []).map(String),
        strand: c.strand ? String(c.strand) : undefined, level: c.level ? String(c.level) : undefined,
        year: c.year ? String(c.year) : undefined, fav: c.fav ? true : undefined
      })),
      source: "web", name: "Espanso Helper web app", updatedAt: Date.now()
    };
    await chrome.storage.local.set({bank, webappHash: h});
  }
  check();
  setInterval(check, 2000);
})();
