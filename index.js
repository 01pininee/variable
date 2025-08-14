const tempRange = document.getElementById("tempRange");
const tempDisplay = document.getElementById("tempDisplay");
const installBtn = document.getElementById("installBtn");

tempRange.addEventListener("input", () => {
    tempDisplay.textContent = `${tempRange.value}°C`;
});

const CACHE_NAME = "temp-control-v1";
const urlsToCache = [
    "index.html",
    "styles.css",
    "script.js",
    "manifest.json",
    "icon_192.png",
    "icon_512.png"
];

self.addEventListener("installBtn", event => {
    event.waitUntill(
        caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request).then(response => response || fetch(event.request))
    );
});