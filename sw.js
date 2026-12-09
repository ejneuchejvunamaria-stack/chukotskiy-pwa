const CACHE_NAME = 'chukotskiy-pwa-v1';

const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './bg.jpg',
    './audio/01.mp3',
    './audio/02.mp3',
    './audio/03.mp3',
    './audio/04.mp3',
    './audio/05.mp3',
    './audio/06.mp3',
    './audio/07.mp3',
    './audio/08.mp3',
    './audio/09.mp3',
    './audio/10.mp3',
    './audio/11.mp3',
    './audio/12.mp3',
    './audio/13.mp3',
    './audio/14.mp3',
    './audio/15.mp3',
    './audio/16.mp3',
    './audio/17.mp3',
    './audio/18.mp3',
    './audio/19.mp3',
    './audio/20.mp3',
    './audio/21.mp3',
    './audio/22.mp3',
    './audio/23.mp3',
    './audio/24.mp3',
    './audio/25.mp3',
    './audio/26.mp3',
    './audio/27.mp3',
    './audio/28.mp3',
    './audio/29.mp3',
    './audio/30.mp3',
    './audio/31.mp3',
    './audio/32.mp3',
    './audio/33.mp3',
    './audio/34.mp3',
    './audio/35.mp3',
    './audio/36.mp3',
    './audio/37.mp3',
    './audio/38.mp3',
    './audio/39.mp3',
    './audio/40.mp3',
    './audio/41.mp3',
    './audio/42.mp3',
    './audio/43.mp3',
    './audio/44.mp3',
    './audio/45.mp3',
    './audio/46.mp3',
    './audio/47.mp3',
    './audio/48.mp3',
    './audio/49.mp3',
    './audio/50.mp3'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});