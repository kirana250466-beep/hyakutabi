/* inti.js: alat bantu, progres, audio, efek */
const $ = (s, a = document) => a.querySelector(s), $$ = (s, a = document) => [...a.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, k => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[k]));
const RB = /([0-9０-９,]*[一-龯々ヶ]+|[0-9０-９,]+)\[([^\]]*)\]/g;
/* titik patah baris: baris baru hanya di batas frasa, bukan di tengah kata */
const PATAH = [/([はがをにでともへやかてたすいなよねのくらしう、。？！…〜）」])(?=[一-龯々ァ-ヶ0-9A-Za-z])/g, /([はがをにもとへや、。！？])(?=とても|ちょっと|いっしょに|だいたい|いつも|ときどき|たいてい|あまり|ぜんぜん|ください|ありがとう|どうぞ|よろしく|きれい|おいし|おもしろ|たくさん|もちろん|かわいい|すみません|だいじょうぶ|いくら|どんな|どこ|だれ|あります|ありま|います|いません)/g, /(買[^\]]{1,3}\]い)\u200B(?=物)/g];
const rubi = t => esc(t).replace(PATAH[0], '$1\u200B').replace(PATAH[1], '$1\u200B').replace(PATAH[2], '$1').replace(RB, '<ruby>$1<rt>$2</rt></ruby>').replace(/\n/g, '<br>');
const jp = t => `<span lang="ja">${rubi(t)}</span>`;
const polos = t => t.replace(/\[[^\]]*\]/g, '');
const kana = t => t.replace(RB, '$2');
const adaJp = t => /[\u3040-\u30ff\u4e00-\u9fff]/.test(t);
/* teks Indonesia yang berisi potongan Jepang */
const campur = t => esc(t).replace(/[\u3000-\u30ff\u4e00-\u9fff\uff01-\uff5e…]+(?:[0-9,]*[\u3000-\u30ff\u4e00-\u9fff\uff01-\uff5e…]+)*/g, k => adaJp(k) ? `<span lang="ja">${k}</span>` : k);
const teks = t => adaJp(t) ? jp(t) : esc(t);
const acak = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tenang = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const dua = n => String(n).padStart(2, '0');
const tglKunci = (d = new Date()) => `${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}`;
const tglTampil = k => k.split('-').reverse().join('.');
const IK = {
  suara: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11', main: 'M8 5.500v13l11 -6.500z', jeda: 'M8 5.500v13M16 5.500v13', kanan: 'M5 12h13M13 6.500l5.500 5.500l-5.500 5.500', kiri: 'M19 12H6M11 6.500L5.500 12l5.500 5.500', atas: 'M12 19V6M6.500 11L12 5.500L17.500 11', bawah: 'M12 5v13M6.500 13l5.500 5.500l5.500 -5.500', cek: 'M5 12.500l4.500 4.500L19 7.500', silang: 'M6.500 6.500l11 11M17.500 6.500l-11 11',
  ulang: 'M5 12a7 7 0 1 1 2.200 5.100M5 18.500V13.500h5', setel: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5', acak: 'M4 7h3.500l9 10H20M4 17h3.500l2.500 -2.800M13.500 9.800L16.500 7H20M17.500 4.500L20 7l-2.500 2.500M17.500 14.500L20 17l-2.500 2.500', telinga: 'M7 10a5 5 0 0 1 10 0c0 3 -3 3.800 -3 6.500a2.800 2.800 0 0 1 -5.200 1.500M10 10.500a2.200 2.200 0 0 1 4.200 -.500'
};
const ik = n => `<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[n]}"/></svg>`;
const gbr = (id, o = '') => { const [a, b, c] = String(id).split(':'); return `<svg viewBox="0 0 100 100" aria-hidden="true" ${o}>${a === 'jam' ? jam(+b, +c) : A[id] ? A[id]() : ''}</svg>`; };
/* INFO[n] = ringkasan journey dari journey/jalur-XX.json, cukup untuk beranda dan stasiun.
   J[n] = isi lengkapnya, baru dimuat saat journey itu dibuka (lihat berkas.js). */
const INFO = {}, J = {}, ARTI = {}; let STASIUN = [];

/* ---------- progres: satu nama, satu simpanan di perangkat ini ---------- */
const KP = 'hyakutabi-p-', KN = 'hyakutabi-aktif'; /* simpanan per nama, dan nama yang sedang masuk */
const P0 = () => ({ v: 1, nama: '', ubah: 0, awal: 0, km: 0, runtun: { n: 0, max: 0, tgl: '' }, hari: {}, s: {}, salah: {}, misi: { tgl: '', a: {}, ok: [] }, atur: { furigana: 1, romaji: 1, efek: 1 }, rek: 0 });
const salin = o => JSON.parse(JSON.stringify(o));
const rapi = n => [...String(n || '').normalize('NFKC').replace(/\s+/g, ' ').trim()].slice(0, 20).join('').trim();
/* "Dewi Ayu" dan "dewi ayu" adalah nama yang sama */
const idNama = n => [...rapi(n).toLowerCase()].map(k => /[a-z0-9]/.test(k) ? k : k === ' ' ? '-' : '~' + k.codePointAt(0).toString(36)).join('');
const Lokal = {
  ok: true,
  baca(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  tulis(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  buang(k) { try { localStorage.removeItem(k); } catch { } }
};
Lokal.ok = Lokal.tulis('hyakutabi-uji', 1); Lokal.buang('hyakutabi-uji');
let P = P0(), AKTIF = ''; const Semua = {};
try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i), q = k.startsWith(KP) ? Lokal.baca(k) : null; if (q?.v === 1) Semua[k.slice(KP.length)] = { ...P0(), ...q }; } } catch { }
{ const id = Lokal.baca(KN); if (id && Semua[id]) { AKTIF = id; P = Semua[id]; } }
const kataP = p => Object.values(p?.s || {}).reduce((a, s) => a + Object.values(s.m || {}).reduce((b, m) => b + (m.f || []).length, 0), 0);
const capP = p => Object.values(p?.s || {}).filter(s => s.cap).length;
const adaIsi = p => !!p && ((p.km || 0) > 0 || kataP(p) > 0 || Object.values(p.s || {}).some(s => s.cap || (s.kj || []).length || s.c?.n || s.d?.n));
const ringkas = p => [`${(p.km || 0).toLocaleString('id-ID')} km`, `${kataP(p)} kata`, capP(p) ? `${capP(p)} stempel` : ''].filter(Boolean).join(', ');
/* lihat(n) hanya membaca; st(n) dan pm(n, k) membuat catatannya kalau belum ada */
const KOSONG = { m: {}, kj: [], c: { b: 0, n: 0 }, d: { b: 0, n: 0 }, cap: '' }, lihat = n => P.s[n] || KOSONG;
const st = n => P.s[n] = P.s[n] || { m: {}, kj: [], c: { b: 0, n: 0 }, d: { b: 0, n: 0 }, cap: '' };
const pm = (n, k) => { const s = st(n); return s.m[k] = s.m[k] || { f: [], t: 0 }; };
function gabung(a, b) {
  if ((a.awal || 0) !== (b.awal || 0)) return { ...P0(), ...salin((a.awal || 0) > (b.awal || 0) ? a : b) }; /* progres pernah dihapus: yang terbaru menang */
  const x = salin(a), y = salin(b), r = { ...P0(), ...((x.ubah || 0) >= (y.ubah || 0) ? x : y) }; r.nama = r.nama || x.nama || y.nama || '';
  r.km = Math.max(x.km || 0, y.km || 0); r.rek = Math.max(x.rek || 0, y.rek || 0); r.hari = { ...x.hari, ...y.hari };
  const u = (x.runtun?.tgl || '') === (y.runtun?.tgl || '') ? ((x.runtun?.n || 0) >= (y.runtun?.n || 0) ? x.runtun : y.runtun) : ((x.runtun?.tgl || '') > (y.runtun?.tgl || '') ? x.runtun : y.runtun);
  r.runtun = { ...u, max: Math.max(x.runtun?.max || 0, y.runtun?.max || 0) }; r.s = {};
  for (const n of new Set([...Object.keys(x.s || {}), ...Object.keys(y.s || {})])) {
    const p = x.s?.[n], q = y.s?.[n]; if (!p || !q) { r.s[n] = p || q; continue; }
    const m = {}; for (const k of new Set([...Object.keys(p.m), ...Object.keys(q.m)])) m[k] = { f: [...new Set([...(p.m[k]?.f || []), ...(q.m[k]?.f || [])])], t: Math.max(p.m[k]?.t || 0, q.m[k]?.t || 0) };
    r.s[n] = { m, kj: [...new Set([...(p.kj || []), ...(q.kj || [])])], c: { b: Math.max(p.c.b, q.c.b), n: Math.max(p.c.n, q.c.n) }, d: { b: Math.max(p.d.b, q.d.b), n: Math.max(p.d.n, q.d.n) }, cap: p.cap && q.cap ? (p.cap < q.cap ? p.cap : q.cap) : p.cap || q.cap };
  }
  return r;
}
/* tambahkan simpanan b ke a tanpa membuang apa pun dari keduanya */
const satukan = (a, b) => ({ ...gabung({ ...a, awal: 0 }, { ...b, awal: 0 }), awal: Math.max(a.awal || 0, b.awal || 0) });
/* isi yang sama selalu menghasilkan teks yang sama, walau urutan kunci dan daftarnya berbeda */
const kanon = o => JSON.stringify(o, (k, v) => Array.isArray(v) ? [...v].sort() : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(q => [q, v[q]])) : v);

const catatP = () => { Semua[AKTIF] = P; Lokal.ok = Lokal.tulis(KP + AKTIF, P); ukuran(); tampilSimpan(); };
const simpan = () => { if (!AKTIF) return; P.ubah = Date.now(); catatP(); };
/* tab dan aplikasi bisa terbuka bersamaan dengan nama yang sama: satukan, jangan saling menimpa */
function selaras(id) {
  const d = Lokal.baca(KP + id), a = Semua[id]; if (d?.v !== 1) { if (id !== AKTIF && a) { delete Semua[id]; segarkan(); } return; }
  const r = a ? gabung(a, d) : { ...P0(), ...d }; if (a && kanon(r) === kanon(a)) return; Semua[id] = r; if (id === AKTIF) { P = r; terapkanAtur(); } segarkan(); tampilSimpan();
}
addEventListener('storage', e => { if (e.key?.startsWith(KP)) selaras(e.key.slice(KP.length)); });
addEventListener('visibilitychange', () => { if (!document.hidden && AKTIF) selaras(AKTIF); });
function aktif() {
  const h = tglKunci(); if (P.runtun.tgl === h) return;
  const k = new Date(); k.setDate(k.getDate() - 1);
  P.runtun.n = P.runtun.tgl === tglKunci(k) ? P.runtun.n + 1 : 1; P.runtun.tgl = h; P.runtun.max = Math.max(P.runtun.max, P.runtun.n); P.hari[h] = 1;
  Object.keys(P.hari).sort().slice(0, -40).forEach(q => delete P.hari[q]);
  if (P.runtun.n > 1) setTimeout(() => pesan(`Lampion hari ke-${P.runtun.n} menyala. Kamu belajar ${P.runtun.n} hari berturut-turut.`), 900);
}
const runtunKini = () => { const k = new Date(); k.setDate(k.getDate() - 1); return [tglKunci(), tglKunci(k)].includes(P.runtun.tgl) ? P.runtun.n : 0; };
const tambahKm = n => { P.km = Math.round(P.km + n); };

/* ---------- misi harian ---------- */
const MISI = [
  [['kata', 15, 'Dengarkan 15 kata di gambar', 6], ['tantang', 1, 'Selesaikan satu tantangan dengar dan ketuk', 8], ['pmd', 1, 'Temukan semua kata di satu gambar', 8]],
  [['benar', 10, 'Jawab 10 soal dengan benar', 10], ['kombo', 5, 'Jawab benar 5 kali berturut-turut', 8], ['benar', 20, 'Jawab 20 soal dengan benar', 14], ['kombo', 8, 'Jawab benar 8 kali berturut-turut', 14]],
  [['cho', 1, 'Selesaikan satu tes choukai', 12], ['dok', 1, 'Selesaikan satu tes dokkai', 12]]
];
function misiHari() { const d = new Date(), i = Math.floor((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(2026, 0, 1)) / 864e5); if (P.misi.tgl !== tglKunci()) P.misi = { tgl: tglKunci(), a: {}, ok: [] }; return MISI.map((m, k) => m[((i + k) % m.length + m.length) % m.length]); }
function catat(k, n = 1, maks) {
  const m = misiHari(); P.misi.a[k] = maks ? Math.max(P.misi.a[k] || 0, n) : (P.misi.a[k] || 0) + n;
  m.forEach((q, i) => { if (q[0] === k && P.misi.a[k] >= q[1] && !P.misi.ok.includes(i)) { P.misi.ok.push(i); tambahKm(q[3]); setTimeout(() => { pesan(`Misi selesai: ${q[2]}. Bonus ${q[3]} km.`); Efek.naik(); }, 700); } });
}

/* ---------- audio ---------- */
const Suara = {
  ctx: null, buf: {}, src: [], gen: 0,
  buka() { if (!this.ctx) { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { } this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } if (this.ctx.state === 'suspended') this.ctx.resume(); return this.ctx; },
  muat(f) { return this.buf[f] = this.buf[f] || (this.arr[f] || this.ambil(f)).then(a => this.buka().decodeAudioData(a.slice(0))).catch(() => { delete this.buf[f]; delete this.arr[f]; return null; }); },
  arr: {}, ambil(f) { return this.arr[f] = this.arr[f] || Berkas.ambil(alamatSuara(f)).then(q => q.arrayBuffer()); },
  siapkan(f) { this.ambil(f).catch(() => { delete this.arr[f]; }); },
  stop() { this.gen++; this.src.forEach(s => { try { s.stop(); } catch { } }); this.src = []; try { speechSynthesis.cancel(); } catch { } $$('.bunyi.main').forEach(b => b.classList.remove('main')); Kotak.jeda(); },
  /* daftar: [[file, id], ...]; saat: dipanggil ketika klip ke-i mulai */
  async main(daftar, { tombol, cadangan, saat } = {}) {
    this.stop(); const g = this.gen, x = this.buka(); tombol?.classList.add('main');
    const b = await Promise.all([...new Set(daftar.map(d => d[0]))].map(async f => [f, await this.muat(f)])); if (g !== this.gen) return false;
    const m = Object.fromEntries(b); let t = x.currentTime + .03, ok = false;
    daftar.forEach(([f, id], i) => { const q = AUDIO[f]?.[id]; if (!m[f] || !q) return; ok = true; const s = x.createBufferSource(); s.buffer = m[f]; s.connect(x.destination); const d = q[1] - q[0]; s.start(t, Math.max(0, q[0] - .02), d + .05); if (saat) setTimeout(() => g === this.gen && saat(i), (t - x.currentTime) * 1000); t += d + .01; this.src.push(s); });
    if (!ok && cadangan) { try { const u = new SpeechSynthesisUtterance(cadangan); u.lang = 'ja-JP'; u.rate = .85; speechSynthesis.speak(u); } catch { } }
    await new Promise(q => setTimeout(q, Math.max(350, (t - x.currentTime) * 1000))); if (g === this.gen) { tombol?.classList.remove('main'); saat?.(-1); } return g === this.gen;
  }
};
/* pemutar dialog choukai. Satu elemen dipakai terus supaya tetap boleh berbunyi di iPhone,
   dan suaranya dipotong dari choukai.mp3 sebagai blob supaya bisa diulang dan digeser di semua peramban.
   Kuncinya "<journey>/<urutan soal>", panjang tiap potongan ada di CHOUKAI[n]. */
const SUNYI = (() => { const n = 800, b = new Uint8Array(44 + n), v = new DataView(b.buffer), t = (i, x) => [...x].forEach((k, j) => b[i + j] = k.charCodeAt(0)); t(0, 'RIFF'); v.setUint32(4, 36 + n, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); t(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); })();
const Kotak = {
  au: null, gen: 0, blob: {}, utuh: {},
  siap() { if (!this.au) { this.au = new Audio(); this.au.preload = 'auto'; this.au.preservesPitch = true; } return this.au; },
  semua(n) { return this.utuh[n] = this.utuh[n] || Berkas.ambil(alamat(n, 'choukai.mp3')).then(r => r.blob()).catch(e => { delete this.utuh[n]; throw e; }); },
  ambil(k) { const [n, i] = k.split('/').map(Number); return this.blob[k] = this.blob[k] || this.semua(n).then(b => { const a = CHOUKAI[n].slice(0, i).reduce((x, y) => x + y, 0); return URL.createObjectURL(b.slice(a, a + CHOUKAI[n][i], 'audio/mpeg')); }).catch(e => { delete this.blob[k]; throw e; }); },
  siapkan(k) { this.ambil(k).catch(() => { }); },
  izin() { const a = this.siap(); a.src = SUNYI; a.play().catch(() => { }); }, /* dipanggil langsung dari ketukan */
  pasang(k, ada, gagal) { const a = this.siap(), g = ++this.gen; a.onplay = a.onpause = a.onended = a.ontimeupdate = null; a.pause(); this.ambil(k).then(u => { if (g !== this.gen) return; a.src = u; a.playbackRate = 1; ada(a); }, () => { if (g === this.gen) gagal(); }); return g; },
  jeda() { this.au?.pause(); }, tutup() { this.gen++; this.jeda(); }
};
const Efek = {
  nada(f, t = 0, d = .16, v = .12, j = 'sine') { if (!P.atur.efek) return; try { const x = Suara.buka(), o = x.createOscillator(), a = x.createGain(), m = x.currentTime + t; o.type = j; o.frequency.value = f; a.gain.setValueAtTime(0, m); a.gain.linearRampToValueAtTime(v, m + .012); a.gain.exponentialRampToValueAtTime(.0008, m + d); o.connect(a).connect(x.destination); o.start(m); o.stop(m + d + .03); } catch { } },
  tik() { this.nada(880, 0, .05, .05); },
  benar(k = 0) { const s = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5], i = Math.min(k, 6); this.nada(s[i], 0, .16, .13); this.nada(s[i + 1], .09, .3, .13); },
  salah() { this.nada(196, 0, .2, .13, 'triangle'); this.nada(155.6, .12, .3, .12, 'triangle'); },
  naik() { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => this.nada(f, i * .075, .3, .11)); },
  berangkat() { [[783.99, 0], [659.25, .2], [587.33, .4], [783.99, .6], [880, .8], [1046.5, 1.05]].forEach(([f, t]) => { this.nada(f, t, .55, .1); this.nada(f / 2, t, .5, .05, 'triangle'); }); },
  cap() { if (!P.atur.efek) return; try { const x = Suara.buka(), n = x.sampleRate * .12, b = x.createBuffer(1, n, x.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 5); const s = x.createBufferSource(), a = x.createGain(); s.buffer = b; a.gain.value = .5; s.connect(a).connect(x.destination); s.start(); } catch { } this.nada(82, 0, .22, .4); }
};
let tmPesan; function pesan(t) { const p = $('#pesan'); p.textContent = t; p.classList.add('on'); clearTimeout(tmPesan); tmPesan = setTimeout(() => p.classList.remove('on'), 3400); }
function serpihan(n = 70) { if (tenang()) return; const d = document.createElement('div'); d.className = 'serpih'; d.innerHTML = Array.from({ length: n }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${[C.shu, C.ki, C.asagi, C.sak, C.wak, C.ai][i % 6]};--dx:${Math.random() * 160 - 80}px;--r:${Math.random() * 900 - 450}deg;animation-duration:${2 + Math.random() * 1.8}s;animation-delay:${Math.random() * .7}s"></i>`).join(''); document.body.append(d); setTimeout(() => d.remove(), 4800); }
const lampionKecil = (on, t) => `<svg viewBox="-26 -44 52 76" aria-hidden="true">${lampion(0, 0, 1, '', on ? C.shu : '#FFF1CF') + tx(0, 7, t, 19, on ? '#fff' : '#8A6A2B')}</svg>`;
function ukuran() { const a = $('#u-runtun'), b = $('#u-km'); if (a) a.textContent = runtunKini(); if (b) b.textContent = P.km.toLocaleString('id-ID') + ' km'; }
const terapkanAtur = () => { document.body.classList.toggle('tanpa-furigana', !P.atur.furigana); document.body.classList.toggle('tanpa-romaji', !P.atur.romaji); };

/* ---------- status stasiun ---------- */
const LULUS = { c: 12, d: 20 }, JUMLAH = { c: 15, d: 25 };
const kjSelesai = n => (st(n).kj || []).length >= INFO[n].kanji;
const materiSelesai = n => INFO[n].materi.filter(m => (lihat(n).m[m.k]?.f.length || 0) >= m.t).length; /* m.t = jumlah kata di gambar itu */
const siapCap = n => materiSelesai(n) === INFO[n].materi.length && st(n).c.b >= LULUS.c && st(n).d.b >= LULUS.d;
