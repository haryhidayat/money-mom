/* Menyimpan tampilan di HP supaya aplikasi langsung terbuka, juga tanpa internet.
   Setiap dibuka, versi baru diambil di belakang layar dan dipakai pada pembukaan berikutnya. */
const SIMPANAN = 'money-mom-8';
const FILE = ['./', 'css/style.css', 'js/config.js', 'js/data.js', 'js/pdf.js', 'js/app.js', 'font/nunito.woff2', 'manifest.webmanifest', 'img/momi-ikon-192.png',
  'img/momi_lavender.webp', 'img/momi_pink.webp', 'img/momi_mint.webp', 'img/hijab_lavender.webp', 'img/hijab_pink.webp', 'img/hijab_mint.webp',
  'img/hias-tanaman.webp', 'img/hias-not1.webp', 'img/hias-not2.webp', 'img/hias-bintang.webp', 'img/hias-mahkota.webp'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(SIMPANAN).then((c) => c.addAll(FILE.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('money-mom-') && n !== SIMPANAN).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;      // data keuangan tidak pernah lewat sini
  const kunci = r.mode === 'navigate' ? './' : r;
  const baru = fetch(r.mode === 'navigate' ? './' : r, { cache: 'no-cache' }).then(async (b) => { if (b.ok) (await caches.open(SIMPANAN)).put(kunci, b.clone()); return b; });
  e.respondWith(caches.match(kunci).then((ada) => { if (ada) { e.waitUntil(baru.catch(() => {})); return ada; } return baru; }));
});
