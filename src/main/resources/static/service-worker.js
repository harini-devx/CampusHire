
const CACHE_NAME = "campushire-v2";

const APP_FILES = [
    "/",
    "/index.html",
    "/manifest.json",
    "/css/style.css?v=5",
    "/js/pwa.js",
    "/icons/icon-192.png",
    "/icons/icon-512.png"
];

// Install and cache essential app files
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_FILES))
    );

    self.skipWaiting();
});

// Activate and remove old caches
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

// Fetch latest files, with offline fallback
self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    const url = new URL(event.request.url);

    if (url.origin !== self.location.origin) return;
    if (url.pathname.startsWith("/api/")) return;

    // Always try the latest page first
    if (event.request.mode === "navigate") {
        event.respondWith(
            fetch(event.request)
                .then(response => {
                    if (response.ok) {
                        const copy = response.clone();
                        caches.open(CACHE_NAME)
                            .then(cache => cache.put(event.request, copy));
                    }
                    return response;
                })
                .catch(async () => {
                    return await caches.match(event.request)
                        || await caches.match("/index.html");
                })
        );
        return;
    }

    // Refresh CSS and JavaScript from the server first
    const isStyleOrScript =
        url.pathname.endsWith(".css") ||
        url.pathname.endsWith(".js");

    if (isStyleOrScript) {
        event.respondWith(
            fetch(event.request, { cache: "no-store" })
                .then(response => {
                    if (response.ok) {
                        const copy = response.clone();
                        caches.open(CACHE_NAME)
                            .then(cache => cache.put(event.request, copy));
                    }
                    return response;
                })
                .catch(() => caches.match(event.request))
        );
        return;
    }

    // Use cached files first for other assets
    event.respondWith(
        caches.match(event.request)
            .then(cached => cached || fetch(event.request))
    );
});
