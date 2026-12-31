/*
 * KLAIM - an ad-free, offline territory conquest arcade game
 * Copyright (C) 2026 GNeUR
 * SPDX-License-Identifier: GPL-3.0-or-later
 * This program comes with ABSOLUTELY NO WARRANTY. See the LICENSE file.
 */
// Service worker: makes the game work fully offline once installed.
// Every release needs a new number here, the same as APP_VERSION in game.js, so phones download the new version.
// All the apps on this site share the same storage, so only caches that start with PREFIX may be deleted.
const PREFIX = 'klaim-';
const CACHE = PREFIX + 'v1.3.2';
const FILES = [
  './',
  './index.html',
  './game.js',
  './manifest.webmanifest',
  './icons/pennant.svg',
  './icons/pennant-192.png',
  './icons/pennant-512.png',
  './icons/pennant-maskable-512.png',
  './icons/pennant-monochrome-512.png',
  './icons/pennant-apple-touch.png',
  './fonts/press-start-2p-latin-400-normal.woff2',
  './fonts/vt323-latin-400-normal.woff2'
];

// Downloads every game file ('reload' skips the browser cache, so the files are always fresh).
const download = async () => (await caches.open(CACHE)).addAll(FILES.map(f => new Request(f, { cache: 'reload' })));

self.addEventListener('install', event => {
  event.waitUntil(download().then(() => self.skipWaiting()));
});

// Activate: delete only the caches left by older versions of KLAIM.
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

// The page asks for this when it opens: if the offline copy is gone or incomplete, download it again.
self.addEventListener('message', event => {
  if (event.data !== 'keep-offline') return;
  event.waitUntil((async () => {
    const saved = await (await caches.open(CACHE)).keys();
    if (saved.length < FILES.length) await download();
  })().catch(() => {}));   // no connection: try again next time
});

// Fetch: always answer from KLAIM's own cache first; the network is only a fallback.
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true, cacheName: CACHE }).then(hit => hit || fetch(event.request))
  );
});
