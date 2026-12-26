// Dosyaları cihaza kaydeder, böylece oyun internetsiz de açılır.
// Yeni dosya eklenince DOSYALAR listesine de yazılmalı ve sürüm artırılmalı.
const KAYIT_ADI = "cop-avcilari-v2";
const DOSYALAR = [
  "./", "index.html", "manifest.webmanifest", "css/sahne.css", "css/stil.css",
  "js/veriler.js", "js/kurallar.js", "js/cizimler.js", "js/efektler.js", "js/oyun.js",
  "yazitipi/baloo2-latin.woff2", "yazitipi/baloo2-latin-ext.woff2",
  "ikonlar/ikon.svg", "ikonlar/ikon-180.png", "ikonlar/ikon-192.png", "ikonlar/ikon-512.png"
];

self.addEventListener("install", olay => {
  olay.waitUntil(caches.open(KAYIT_ADI).then(kayit => kayit.addAll(DOSYALAR)));
});

// Eski sürümün kayıtlarını siler. Yalnızca bu oyuna ait olanlara dokunur.
self.addEventListener("activate", olay => {
  olay.waitUntil(caches.keys().then(adlar => Promise.all(
    adlar.filter(ad => ad.startsWith("cop-avcilari-") && ad !== KAYIT_ADI)
      .map(ad => caches.delete(ad))
  )));
});

// Önce internetten güncel dosyayı dener, bağlantı yoksa kayıtlı olanı verir.
self.addEventListener("fetch", olay => {
  if (olay.request.method !== "GET") return;
  olay.respondWith(
    fetch(olay.request).catch(() => caches.match(olay.request, { ignoreSearch: true }))
  );
});
