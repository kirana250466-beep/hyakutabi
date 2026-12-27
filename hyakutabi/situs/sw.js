/* sw.js: membuat Hyakutabi bisa dibuka tanpa internet.
   INTI = semua berkas inti, disimpan sekaligus saat pertama dibuka. Isi journey diurus js/berkas.js.
   VERSI dan INTI ditulis otomatis oleh pembuat/kemas.mjs. Kalau berkas inti diubah dengan tangan, ganti juga VERSI. */
const VERSI = 'a9c1238d';
const INTI = ["./","manifest.webmanifest","css/gaya.css","js/alat.js","js/aplikasi.js","js/berkas.js","js/gambar.js","js/inti.js","js/kuis.js","js/layar.js","js/masuk.js","js/panorama.js","huruf/dotgothic16.woff2","huruf/klee-one-600.woff2","huruf/plus-jakarta-sans.woff2","huruf/zen-maru-500.woff2","huruf/zen-maru-700.woff2","huruf/zen-maru-900.woff2","ikon/apple-180.png","ikon/ikon-192.png","ikon/ikon-512.png","ikon/ikon-penuh-512.png","ikon/ikon.svg"];
const NAMA = 'hyakutabi-inti-' + VERSI;
addEventListener('install', e => e.waitUntil(caches.open(NAMA).then(c => c.addAll(INTI.map(u => new Request(u, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(q => q.startsWith('hyakutabi-inti-') && q !== NAMA).map(q => caches.delete(q)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url), akar = new URL(registration.scope); if (e.request.method !== 'GET' || u.origin !== akar.origin) return;
  const jalur = u.pathname.slice(akar.pathname.length), kunci = e.request.mode === 'navigate' && /^(index\.html)?$/.test(jalur) ? './' : jalur;
  if (INTI.includes(kunci)) e.respondWith(caches.open(NAMA).then(c => c.match(new URL(kunci, akar).href)).then(r => r || fetch(e.request)));
});
