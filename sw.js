// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 GNeUR
// KLAIM service worker: makes the game work fully offline once installed.
// When you change any game file, bump CACHE (e.g. klaim-v1.0.1) so phones download the new version.
const CACHE = 'klaim-v1.2.2';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/pennant.svg',
  './icons/pennant-192.png',
  './icons/pennant-512.png',
  './icons/pennant-maskable-512.png',
  './icons/pennant-apple-touch.png',
  './fonts/press-start-2p-latin-400-normal.woff2',
  './fonts/vt323-latin-400-normal.woff2'
];

// Install: download every game file into the cache ('reload' skips the browser cache, so the files are always fresh).
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

// Activate: delete caches left by older versions.
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Fetch: always answer from the cache first; the network is only a fallback.
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(hit => hit || fetch(event.request))
  );
});
