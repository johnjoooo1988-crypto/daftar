// Lightweight Service Worker for full PWA installability on Android & Desktop
const CACHE_NAME = 'daftar-v1';

self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
    // Pass-through fetch handler required for Chrome PWA install prompt
    event.respondWith(
        fetch(event.request).catch(() => caches.match(event.request))
    );
});
