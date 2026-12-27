/* berkas.js: mengambil journey dari folder journey/, menyimpannya di perangkat, dan mencari journey yang baru diunggah.
   Satu jalur = 4 journey: journey/jalur-01.json untuk 1-4, jalur-02.json untuk 5-8, sampai jalur-25.json. */
const GUDANG = 'hyakutabi-isi', KJ = 'hyakutabi-jalur', JALUR = 25, PER = 4;
const jalurDari = n => Math.ceil(n / PER);
const alamat = (n, f) => `journey/${n}/${f}?v=${INFO[n].v}`;
const suaraAlat = k => 'a-' + (k === 'diskon' ? 'angka' : k);
const alamatSuara = f => { const [n, k] = f.split('/'); return k ? alamat(n, k + '.mp3') : `audio/${f}.mp3?v=${V_ALAT}`; };
const isiJourney = n => [...['gambar.js', 'isi.js', 'bunyi.js', ...INFO[n].materi.map(m => `m-${m.k}.mp3`), 'k.mp3', 'choukai.mp3'].map(f => alamat(n, f)), ...INFO[n].materi.filter(m => m.alat).map(m => alamatSuara(suaraAlat(m.alat)))];

const Berkas = {
  gd: undefined, g: {}, j: {}, siap: {}, waktu: 0, mencari: null, /* siap[n]: isi journey sudah di memori */
  async gudang() { if (this.gd === undefined) { try { this.gd = window.caches ? await caches.open(GUDANG) : null; } catch { this.gd = null; } } return this.gd; },
  /* dari simpanan perangkat dulu, baru dari server; alamatnya memuat versi, jadi isi lama tidak pernah tertukar */
  async ambil(url) {
    const g = await this.gudang(), ada = await g?.match(url).catch(() => null); if (ada) return ada;
    const r = await fetch(url); if (!r.ok || /html/.test(r.headers.get('content-type') || '')) throw new Error('Berkas tidak ada: ' + url);
    try { await g?.put(url, r.clone()); } catch { /* penyimpanan penuh: tetap jalan selama ada internet */ } return r;
  },
  async jalankan(url) { const t = await (await this.ambil(url)).text(), s = document.createElement('script'); s.textContent = `${t}\n//# sourceURL=${url}`; document.head.append(s); s.remove(); },
  gambar(n) { return this.g[n] = this.g[n] || this.jalankan(alamat(n, 'gambar.js')).then(() => { if (!S[n] || !POSTER[n]) throw new Error('gambar.js journey ' + n); }).catch(e => { delete this.g[n]; throw e; }); },
  journey(n) {
    return this.j[n] = this.j[n] || Promise.all([this.gambar(n), ...['isi.js', 'bunyi.js'].map(f => this.jalankan(alamat(n, f)))]).then(() => {
      if (!J[n] || !CHOUKAI[n]) throw new Error('isi journey ' + n); J[n].materi.forEach(m => m.w.forEach(w => { ARTI[w[0]] = ARTI[w[0]] || w[2]; })); Object.entries(J[n].label || {}).forEach(([k, v]) => { ARTI[k] = ARTI[k] || v; }); this.siap[n] = true;
    }).catch(e => { delete this.j[n]; throw e; });
  },

  /* ---------- daftar journey yang sudah dibuka ---------- */
  pakai(semua) {
    for (const p in semua) for (const q of semua[p].journey) if (!INFO[q.n] || !(this.g[q.n] || this.j[q.n])) INFO[q.n] = q; /* journey yang sedang terbuka tetap memakai versinya sampai aplikasi dibuka ulang */
    STASIUN = Object.keys(INFO).map(Number).sort((a, b) => a - b);
  },
  lokal() { const d = Lokal.baca(KJ); if (d?.jalur) this.pakai(d.jalur); return STASIUN.length; },
  /* objek = ada, null = belum diunggah, undefined = server tidak terjangkau */
  async satuJalur(p) { try { const r = await fetch(`journey/jalur-${dua(p)}.json`, { cache: 'no-cache' }); if (r.status === 404 || /html/.test(r.headers.get('content-type') || '')) return null; if (!r.ok) return undefined; const d = await r.json(); return Array.isArray(d.journey) ? d : null; } catch { return undefined; } },
  /* cari journey baru di server; hasilnya daftar nomor yang baru dibuka */
  cari() { return this.mencari = this.mencari || this.cariJalur().finally(() => { this.mencari = null; }); },
  async cariJalur() {
    const baru = {}; this.waktu = Date.now();
    for (let p = 1; p <= JALUR; p += 4) { const a = [p, p + 1, p + 2, p + 3].filter(q => q <= JALUR), r = await Promise.all(a.map(q => this.satuJalur(q))); if (r.includes(undefined)) return null; a.forEach((q, i) => { if (r[i]) baru[q] = r[i]; }); if (!r[r.length - 1]) break; }
    if (!Object.keys(baru).length) return null; const d = Lokal.baca(KJ), dulu = new Set(STASIUN); if (d && JSON.stringify(d.jalur) === JSON.stringify(baru)) return [];
    Lokal.tulis(KJ, { jalur: baru, kotor: !!d }); const ada = new Set(Object.values(baru).flatMap(q => q.journey.map(z => z.n))); STASIUN.forEach(n => { if (!ada.has(n) && !this.g[n] && !this.j[n]) delete INFO[n]; }); this.pakai(baru); return STASIUN.filter(n => !dulu.has(n));
  },
  /* buang berkas versi lama setelah sebuah journey diperbarui */
  async bersihkan() {
    const d = Lokal.baca(KJ), g = await this.gudang(); if (!d?.kotor || !g) return; const v = {}; Object.values(d.jalur).forEach(q => q.journey.forEach(z => { v[z.n] = z.v; }));
    for (const k of await g.keys()) { const u = new URL(k.url), m = u.pathname.match(/journey\/(\d+)\//), x = u.searchParams.get('v'); if (m ? v[m[1]] !== x : x !== V_ALAT) await g.delete(k); } Lokal.tulis(KJ, { jalur: d.jalur });
  }
};

/* ---------- simpan journey untuk dipakai tanpa internet ---------- */
const Unduhan = {
  jalan: null,
  async kurang(n) { const g = await Berkas.gudang(); if (!g) return null; const u = isiJourney(n), a = await Promise.all(u.map(q => g.match(q).catch(() => null))); return u.filter((_, i) => !a[i]); },
  async siap(n) { return (await this.kurang(n))?.length === 0; },
  /* maju(selesai, total) dipanggil tiap satu berkas selesai */
  async ambil(daftar, maju = () => { }) {
    if (this.jalan) return this.jalan; navigator.storage?.persist?.().catch(() => { });
    return this.jalan = (async () => {
      const u = [...new Set((await Promise.all(daftar.map(n => this.kurang(n)))).flat())]; if (u.includes(null)) throw new Error('tanpa penyimpanan'); let i = 0, s = 0, gagal = 0; maju(0, u.length); const g = await Berkas.gudang();
      await Promise.all([0, 1, 2].map(async () => { while (i < u.length) { const q = u[i++]; try { await Berkas.ambil(q); if (!await g.match(q)) throw 0; } catch { gagal++; } maju(++s, u.length); } })); if (gagal) throw new Error(gagal + ' berkas gagal'); return true;
    })().finally(() => { this.jalan = null; });
  }
};
const ukuranMB = n => `${(n / 1048576).toLocaleString('id-ID', { maximumFractionDigits: 1 })} MB`;
