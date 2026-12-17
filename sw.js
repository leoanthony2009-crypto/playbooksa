/* Offline support for the Teaching & Learning Playbook (December 2026).

   After the first visit the playbook opens without a connection, for example when the
   classroom wifi drops. It never serves out-of-date guidance when the network is there:

   - Pages, scripts, styles and content: network first. The copy saved on the device is used
     only when the network fails or takes more than four seconds.
   - Photos, fonts, icons and PDFs: saved copy first, because these files do not change
     under the same name. Fetched and saved the first time they are needed.
   - Form submissions (the access form, reviews, enquiries) and other sites are never touched.

   To clear every saved copy on all devices, change VERSION. */
const VERSION = "pb-offline-v1";
const CORE = [
  "./",
  "index.html",
  "styles.css",
  "content.js",
  "content-history.js",
  "vendor/react.production.min.js",
  "vendor/react-dom.production.min.js",
  "vendor/gsap.min.js",
  "vendor/ScrollTrigger.min.js",
  "motion.js",
  "components.js",
  "app.js",
  "pro.js",
  "edits.js",
  "coaching.js",
  "classroom.js",
  "writing.js",
  "vendor/page-flip.js",
  "flipbook/",
  "flipbook/flipbook.js",
  "flipbook/flipbook.css",
  "flipbook/pages.html",
  "manifest.webmanifest",
  "icons/shield-sm.png",
  "icons/app-192.png",
  "fonts/Fraunces-normal-latin.woff2",
  "fonts/PublicSans-normal-latin.woff2",
  "fonts/PublicSans-italic-latin.woff2"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(VERSION)
      /* one file at a time, so that a single missing file does not stop the rest being saved */
      .then(cache => Promise.all(CORE.map(u => cache.add(new Request(u, { cache: "reload" })).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("pb-offline-") && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const LONG_LIVED = /\.(?:webp|jpe?g|png|svg|woff2|pdf)$/i;

function networkFirst(request) {
  return caches.open(VERSION).then(cache => {
    const fromNetwork = fetch(request).then(res => {
      if (res && res.ok && res.type === "basic") cache.put(request, res.clone());
      return res;
    });
    const fallback = () => cache.match(request, { ignoreSearch: true })
      .then(hit => hit || (request.mode === "navigate" ? cache.match("index.html") : undefined));
    const slow = new Promise(resolve => setTimeout(resolve, 4000)).then(fallback);
    /* the network answers, or after four seconds the saved copy does if there is one */
    return Promise.race([fromNetwork.catch(fallback), slow.then(hit => hit || fromNetwork)])
      .then(res => res || fromNetwork)
      .catch(() => fallback())
      .then(res => res || Response.error());
  });
}

function cacheFirst(request) {
  return caches.open(VERSION).then(cache => cache.match(request).then(hit => hit || fetch(request).then(res => {
    if (res && res.ok && res.type === "basic") cache.put(request, res.clone());
    return res;
  })));
}

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith("/sw.js")) return;
  event.respondWith(LONG_LIVED.test(url.pathname) ? cacheFirst(req) : networkFirst(req));
});
