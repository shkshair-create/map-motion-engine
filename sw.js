/* Map Motion Engine v2.78.0 — Non-destructive named-look rename; Named-look JSON merge and export; Map styles and regions; Safai auto-scan, Storage Safai, Profiler Report Share, Charging Only + Auto-resume, Battery Guard, Cooldown Between Jobs, Hold After This Job, Clear Completed, Re-queue All Failed, Duplicate Job, Re-queue Jobs, Queue Run Log, Skip Pending Jobs, Queue Reorder, Keep Awake and Batch Presets, same-origin offline shell; Performance Polish, Minimap Inset, Place-label Density & Safe Areas, Lower-thirds & Name Plates, Narration Sync, Event Icon Stamps, Cinematic Camera Drift, Image Overlays, Ayat / Quote Gold Cards, Cinematic Scene Transitions, Premium Route Styles, Place & City Labels, Dated Conquest Keyframes, Timeline Event Markers, Hijri Calendar Timeline, Animated Empire Borders, Year / Era Timeline, Thumbnail Export, Spotlight Follow and all scene finishing passes. */
'use strict';
const CACHE = 'mme-shell-v2.78.0-look-rename-2';
const ROOT = new URL('./', self.location.href);
const FILES = ['./', './index.html', './saved-batches.js', './minimap.js', './map-detail-data.js', './natural-earth-ii-50m.png', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
const URLS = new Set(FILES.map(path => new URL(path, ROOT).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(path => new Request(new URL(path, ROOT), {cache:'reload'})))));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith('mme-shell-') && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== ROOT.origin || request.headers.has('range')) return;
  // Never intercept uncached endpoints, user API calls, or third-party traffic.
  const canonical = new URL(url.href); canonical.search = ''; canonical.hash = '';
  if (!URLS.has(canonical.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(canonical.href)) || fetch(request);
  })());
});
self.addEventListener('notificationclick', event => {
  if (event.notification.tag !== 'mme-queue-done') return;
  event.notification.close();
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({type:'window', includeUncontrolled:true});
    const app = windows.find(client => client.url.startsWith(ROOT.href));
    if (app) await app.focus(); else await self.clients.openWindow(ROOT.href);
  })());
});
