const CACHE_NAME = 'chukotskiy-pwa-v2'; // Поменяли версию на v3

// Файлы, которые кэшируются сразу при установке
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './bg.jpg'
];

// Установка (сохраняем только основу)
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
    self.skipWaiting(); // Активируем сразу
});

// Активация (удаляем старый кэш)
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) {
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// Перехват запросов (Умное кэширование: если файла нет в кэше, скачиваем его из сети и сохраняем)
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            // Если файл есть в кэше — отдаем его
            if (response) {
                return response;
            }
            // Если нет — идем в интернет
            return fetch(event.request).then((networkResponse) => {
                // Если это аудиофайл (или другой файл), сохраняем его в кэш для будущего
                if (networkResponse && networkResponse.status === 200) {
                    const responseClone = networkResponse.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseClone);
                    });
                }
                return networkResponse;
            });
        })
    );
});