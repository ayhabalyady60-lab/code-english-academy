const CACHE_NAME = "code-english-academy-v15";
const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./academy-icon.svg",
  "./icon-192.png",
  "./styles.css",
  "./english-coach.css",
  "./academy-plus.css",
  "./code-runner.css?v=1",
  "./code-runner.js?v=3",
  "./jscpp.min.js",
  "./academy-assessments.css",
  "./academy-arabic-mastery.css",
  "./arabic-learning-track.css",
  "./app.js?v=stages-open-2",
  "./english-coach.js",
  "./academy-plus.js",
  "./academy-assessments.js?v=stages-open-2",
  "./academy-arabic-mastery.js",
  "./arabic-learning-track.js",
  "./code-walkthrough.css",
  "./code-walkthrough.js?v=stages-open-2",
  "./code-diagrams.css",
  "./code-diagrams.js",
  "./programming-foundations.css?v=academy-path-22",
  "./programming-foundations.js?v=academy-path-22",
  "./offline-tutor.css",
  "./offline-tutor.js?v=academy-path-19",
  "./deep-programming-course.css?v=academy-path-21",
  "./deep-programming-course.js?v=academy-path-24"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("code-english-academy-") && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put("./index.html", copy));
      return response;
    }).catch(() => caches.match("./index.html")));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
    }
    return response;
  })));
});