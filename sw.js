"use strict";
/* Lets Espanso Helper open without the internet. Online, every file still comes fresh from the site, and the copy kept here
 * is only used when the site can't be reached. It never sees comments: those stay in the page's local storage. */
const CACHE = "espanso-helper-offline-v1";
const FILES = ["./", "vendor/js-yaml.min.js", "feedback-core.js", "myp-starter.js", "mvp_espanso.yaml", "icon.svg", "icon-512.png", "manifest.webmanifest"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache:"reload"})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith("espanso-helper-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || !url.href.startsWith(self.registration.scope)) return;
  // index.html and the bare address are the same page; other addresses here (a doc, the backup) keep their own copy
  const scope = self.registration.scope, bare = url.origin + url.pathname, key = bare === scope + "index.html" ? scope : bare;
  e.respondWith((async () => {
    try {
      const r = await fetch(e.request);
      if (r.ok){ const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy))); }
      return r;
    } catch (err){ return (await (await caches.open(CACHE)).match(key)) || Response.error(); }
  })());
});
