const CACHE_NAME = 'finance-tracker-v1';

// Кешуємо файли при встановленні
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll([
                './index.html',
                './manifest.json',
                './icon.png'
            ]);
        })
    );
});

// Віддаємо кеш, якщо немає інтернету
self.addEventListener('fetch', event => {
    event.respondWith(
        fetch(event.request).catch(() => {
            return caches.match(event.request);
        })
    );
});