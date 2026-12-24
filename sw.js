"use strict";
/* Lets Espanso Helper open without the internet. Online, every file still comes fresh from the site, and the copy kept here
 * is only used when the site can't be reached or doesn't answer in a few seconds. It never sees comments: those stay in the page's local storage. */
const CACHE = "espanso-helper-offline-v1";
const WAIT = 4000;
let hungUntil = 0;
const FILES = ["./", "vendor/js-yaml.min.js", "feedback-core.js", "myp-starter.js", "mvp_espanso.yaml", "icon.svg", "icon-512.png", "manifest.webmanifest"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache:"reload"})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith("espanso-helper-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || !url.href.startsWith(self.registration.scope)) return;
  // index.html and the bare address are the same page; other addresses here (a doc, the backup) keep their own copy
  const scope = self.registration.scope, bare = url.origin + url.pathname, key = bare === scope + "index.html" ? scope : bare;
  let answered = false;
  const fresh = fetch(e.request).then(r => {
    answered = true;
    if (r.ok){ const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy))); }
    return r;
  });
  const saved = () => caches.open(CACHE).then(c => c.match(key));
  // on a connection that hangs, the saved copy opens after 4 seconds instead of a blank page
  // (and the files that page needs then come from the saved copy at once, so they match it)
  const slow = new Promise(done => setTimeout(done, Date.now() < hungUntil ? 0 : WAIT)).then(() => { if (!answered) hungUntil = Date.now() + 10000; return saved(); }).then(r => r || fresh);
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(Promise.race([fresh, slow]).catch(async () => (await saved()) || Response.error()));
});
