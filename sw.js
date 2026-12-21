/* Root Strength service worker: always tries for the newest version first, falls back to the saved copy offline. */
const CACHE = 'rs-20261221150443';
const CORE = ["./", "index.html", "guardians.js", "exercises.js", "store.js", "victory.js", "form3d.js", "screens.js", "engine.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "assets/0fb1c5f840b3bd7a58cd55229226851a.webp", "assets/1136786e99955c21362c02776992450b.webp", "assets/351aec00c050f8ee0fbaab49bca1d42d.webp", "assets/5c6cce4ba4fdcca7b00ea4a0ff109b10.webp", "assets/7aca924c3b0ca9e3963071843a53cc46.webp", "assets/81ba67ae6c69c9cb5b2f3f4f6b5b2c8e.webp", "assets/92f57202e879caad7db2e852a98bcdf1.webp", "assets/b6564c45b11472415c670d36986e5938.png", "assets/d664a9e6ef0dae024e6b87be4638ab31.webp", "assets/f6312ae7b4127af3660b9bbe4b014b62.webp", "assets/fa84c33879bde65c6a029dc8d9857b0a.webp", "exercises/barbell_bradford_press.webp", "exercises/barbell_deadlift_front.webp", "exercises/barbell_deadlift_side.webp", "exercises/barbell_drag_curl.webp", "exercises/barbell_lunge.webp", "exercises/barbell_pin_press.webp", "exercises/barbell_push_press.webp", "exercises/barbell_rack_pull.webp", "exercises/barbell_squat.webp", "exercises/barbell_sumo_squat.webp", "exercises/behind_the_neck_barbell_press.webp", "exercises/bent_over_barbell_row.webp", "exercises/chest_supported_barbell_row.webp", "exercises/chest_supported_barbell_row_front.webp", "exercises/close_grip_barbell_curl.webp", "exercises/ez_bar_preacher_curl.webp", "exercises/ez_bar_skull_crusher.webp", "exercises/flat_barbell_bench_press.webp"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).catch(() => {})); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range') || /\.mp4($|\?)/.test(req.url)) return; // videos go straight to the network so iPhones can stream them
  e.respondWith(fetch(req, { cache: 'no-cache' }).then((res) => {
    if (res && res.ok && (new URL(req.url).origin === location.origin || req.url.startsWith('https://fonts.'))) {
      const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy));
    }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('index.html'))));
});
