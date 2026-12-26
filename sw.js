// Scope the offline shell to this portfolio, which shares a Pages origin with other apps.
const CACHE = "mhf-v27-folio";
const CORE = [
  "./", "index.html", "styles.css", "edition.css", "folio.css", "script.js", "edition.js", "folio.js",
  "iitm-learning.js", "data/portfolio-state.json", "data/iitm-curriculum.json", "manifest.webmanifest",
  "translations/ar.json", "translations/ja.json", "assets/icons/icon.svg",
  "assets/dial.svg", "assets/meridian.svg", "assets/silk.svg",
  "assets/images/profile-480.webp", "assets/images/profile-672.webp", "assets/images/profile-768.webp",
  "assets/work/atlas-720.webp", "assets/work/errata-720.webp", "assets/work/halim-720.webp", "assets/work/study-720.webp",
  "assets/images/dpg-group.webp", "assets/images/dpg-certificate.webp",
  "assets/images/badges/nasa-open-science.png", "assets/images/badges/google-ai-professional.png",
  "assets/images/badges/google-cloud-network.png", "assets/images/badges/google-ai-essentials.png",
  "assets/images/badges/google-cloud-kubernetes.png",
  "assets/fonts/instrument-serif-400-normal.woff2", "assets/fonts/instrument-serif-400-italic.woff2",
  "assets/fonts/inter-400-normal.woff2", "assets/fonts/inter-600-normal.woff2",
  "assets/fonts/ibm-plex-mono-400-normal.woff2"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => /^mhf-v\d+-/.test(key) && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope) || request.headers.has("range")) return;
  const cache = caches.open(CACHE);
  const network = fetch(request);
  // Cache successful local files only. A failed cache write must never hide a valid network response.
  event.waitUntil(network.then(response => {
    if (response.status !== 200 || response.type !== "basic") return;
    const copy = response.clone();
    return cache.then(store => store.put(request, copy));
  }).catch(() => {}));
  event.respondWith(network.catch(async () => {
    const local = await cache;
    const saved = await local.match(request, {ignoreSearch:request.mode === "navigate"});
    return saved || Response.error();
  }));
});
