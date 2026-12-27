/* aplikasi.js: pasang ke layar utama, dipakai tanpa internet, versi baru, lalu menjalankan semuanya */
const berdiri = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const iPhone = /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;

/* ---------- pasang ---------- */
const Pasang = {
  undangan: null, tutup: Lokal.baca('hyakutabi-ajakan') === 0,
  bisa() { return !berdiri() && (this.undangan || iPhone); },
  langkah: 'Buka menu Bagikan di Safari, lalu pilih “Tambahkan ke Layar Utama”.',
  ajakan() {
    return `<section class="pita ajak-p" id="ajak-p" ${this.bisa() && !this.tutup ? '' : 'hidden'}><div class="isi"><img src="ikon/ikon-192.png" width="64" height="64" alt=""><div><h2>Pasang Hyakutabi di perangkat ini</h2><p>${iPhone ? `${this.langkah} ${AKTIF ? 'Cadangkan progresmu dulu, karena aplikasi yang terpasang punya simpanan sendiri.' : 'Pasang dulu sebelum masuk, karena aplikasi yang terpasang punya simpanan sendiri.'}` : 'Bukanya langsung dari layar utama, dan bisa dipakai tanpa internet.'}</p></div><div class="ajak-t">${iPhone ? '' : '<button class="tbl ki" id="ps-ok">Pasang</button>'}<button class="tbl garis" id="ps-nanti">Nanti saja</button></div></div></section>`;
  },
  siapkan() { const a = $('#ps-ok'), b = $('#ps-nanti'); if (a) a.onclick = () => this.mulai(); if (b) b.onclick = () => { this.tutup = true; Lokal.tulis('hyakutabi-ajakan', 0); this.segar(); pesan('Baik. Tombol pasang tetap ada di kartu penumpang.'); }; },
  segar() { const e = $('#ajak-p'); if (e) e.hidden = !this.bisa() || this.tutup; if ($('#panel').classList.contains('buka')) isiAplikasi(); },
  async mulai() { const u = this.undangan; if (!u) return; this.undangan = null; u.prompt(); await u.userChoice.catch(() => { }); this.segar(); }
};
addEventListener('beforeinstallprompt', e => { e.preventDefault(); Pasang.undangan = e; Pasang.segar(); });
addEventListener('appinstalled', () => { Pasang.undangan = null; Pasang.segar(); pesan('Hyakutabi sudah terpasang. Buka dari layar utamamu.'); });

/* ---------- tanpa internet ---------- */
/* satu baris di halaman stasiun */
async function barisLuring(n) {
  const el = $('#luring'), masih = () => el.isConnected; if (!el) return;
  const tulis = (k, t, b = '') => { if (masih()) { el.className = 'luring ' + k; el.innerHTML = `${ik(k === 'ok' ? 'cek' : 'bawah')}<span>${t}</span>${b}`; } };
  if (Unduhan.jalan) await Unduhan.jalan.catch(() => { }); const k = await Unduhan.kurang(n); if (!k || !masih()) return;
  if (!k.length) return tulis('ok', 'Tersimpan di perangkat ini. Bisa dipakai tanpa internet.');
  tulis('', 'Belum tersimpan untuk dipakai tanpa internet.', `<button class="tbl garis">Unduh ${ukuranMB(INFO[n].besar)}</button>`);
  $('button', el).onclick = () => { Unduhan.ambil([n], (s, t) => tulis('jalan', `Mengunduh ${s} dari ${t} berkas…`, `<i style="--p:${t ? s / t * 100 : 100}%"></i>`)).then(() => barisLuring(n), () => { pesan('Unduhan berhenti di tengah. Periksa koneksi, lalu ketuk Unduh lagi.'); barisLuring(n); }); };
}
/* bagian aplikasi di kartu penumpang */
async function isiAplikasi() {
  const el = $('#k-aplikasi'); $('#k-pasang').innerHTML = Pasang.bisa() ? iPhone ? `<p class="kecil"><b>Pasang di iPhone:</b> ${Pasang.langkah} Cadangkan progresmu dulu, karena aplikasi yang terpasang punya simpanan sendiri.</p>` : `<button class="tbl ki">Pasang sebagai aplikasi</button>` : '';
  const bp = $('#k-pasang button'); if (bp) bp.onclick = () => Pasang.mulai(); if (Unduhan.jalan) return;
  const a = await Promise.all(STASIUN.map(n => Unduhan.siap(n))), siap = a.filter(Boolean).length, besar = STASIUN.reduce((x, n, i) => x + (a[i] ? 0 : INFO[n].besar), 0); if (Unduhan.jalan) return;
  if (!await Berkas.gudang()) { el.innerHTML = '<p class="kecil">Browser ini tidak bisa menyimpan journey untuk dipakai tanpa internet.</p>'; return; }
  el.innerHTML = `<p><b>Tanpa internet</b><small>${siap === STASIUN.length ? `Semua ${siap} journey tersimpan di perangkat ini.` : `${siap} dari ${STASIUN.length} journey tersimpan di perangkat ini.`}</small></p>${besar ? `<button class="tbl garis" id="k-unduh">Unduh semua, ${ukuranMB(besar)}</button>` : ''}`;
  if (besar) $('#k-unduh').onclick = () => {
    Unduhan.ambil([...STASIUN], (s, t) => { el.innerHTML = `<p><b>Tanpa internet</b><small>Mengunduh ${s} dari ${t} berkas…</small></p><i class="maju" style="--p:${t ? s / t * 100 : 100}%"></i>`; }).then(() => pesan('Semua journey tersimpan. Hyakutabi bisa dipakai tanpa internet.'), () => pesan('Unduhan berhenti di tengah. Periksa koneksi, lalu coba lagi.')).then(() => { isiAplikasi(); const m = location.hash.match(/^#s(\d+)$/); if (m) barisLuring(+m[1]); });
  };
}

/* ---------- versi baru ---------- */
let adaBaru = false;
function tawarkanBaru() { const e = $('#baru'); e.hidden = !adaBaru || !!$('.kuis'); }
$('#baru button').onclick = () => location.reload();
if ('serviceWorker' in navigator) {
  /* versi baru aktif di belakang layar; halaman ini tetap memakai yang lama sampai dimuat ulang */
  const diatur = !!navigator.serviceWorker.controller; /* false = kunjungan pertama, jadi bukan pembaruan */
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (diatur) { adaBaru = true; tawarkanBaru(); } });
  navigator.serviceWorker.register('sw.js').then(r => {
    addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - Berkas.waktu > 9e5) { r.update().catch(() => { }); cariJourney(); } });
  }).catch(() => { });
}
async function cariJourney() {
  const pertama = !STASIUN.length, b = await Berkas.cari(); if (!b?.length) return; if (/^#?$/.test(location.hash)) segarkan();
  if (AKTIF && !pertama) pesan(b.length > 1 ? `Journey ${rentang(b)} sudah dibuka. Selamat jalan!` : `Journey ${b[0]} sudah dibuka. Selamat jalan!`);
}

/* ---------- berangkat ---------- */
Berkas.lokal(); terapkanAtur(); rute0();
cariJourney().then(() => setTimeout(() => Berkas.bersihkan().catch(() => { }), 4000));
if (berdiri()) navigator.storage?.persist?.().catch(() => { });
