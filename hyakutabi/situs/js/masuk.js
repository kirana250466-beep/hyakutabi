/* masuk.js: masuk cukup dengan nama, kartu penumpang, dan cadangan progres */
const WARNA_N = ['#0B7683', '#CF3A22', '#3167A8', '#2B7549', '#8A4B9E', '#A85300'];
const muka = (n, u) => `<span class="muka" style="--u:${u}px;--w:${WARNA_N[[...idNama(n)].reduce((a, k) => (a * 31 + k.charCodeAt(0)) >>> 0, 7) % WARNA_N.length]}" aria-hidden="true">${esc(([...rapi(n)][0] || '?').toLocaleUpperCase('id'))}</span>`;
const namaAda = () => Object.entries(Semua).filter(([, p]) => p.nama).sort((a, b) => (b[1].ubah || 0) - (a[1].ubah || 0));
const terakhir = p => { if (!(p.ubah > 1)) return ''; const d = new Date(p.ubah), k = tglKunci(d); return `${k === tglKunci() ? 'hari ini' : tglTampil(k)} pukul ${dua(d.getHours())}.${dua(d.getMinutes())}`; };

/* ---------- status simpan: [kelas, singkat, judul, penjelasan] ---------- */
function statusSimpan() {
  if (!Lokal.ok) return ['gagal', 'Belum tersimpan', 'Progres belum bisa disimpan', 'Penyimpanan ditolak atau penuh. Buka situs ini di jendela biasa, bukan mode privat.'];
  const t = terakhir(P); return ['ok', 'Tersimpan', 'Tersimpan otomatis di perangkat ini', t ? `Terakhir ${t}.` : ''];
}
const ikSimpan = k => ik(k === 'ok' ? 'cek' : 'silang');
function tampilSimpan() {
  if (!AKTIF) return segarMasuk();
  const [k, a] = statusSimpan(), z = $('#o-simpan'); if (!z) return;
  if ($('#o-nama').textContent !== P.nama) { $('#o-nama').textContent = P.nama; $('#o-muka').innerHTML = muka(P.nama, 34); }
  z.className = 'simpan ' + k; z.innerHTML = ikSimpan(k) + a; $('#b-setel').setAttribute('aria-label', `Kartu penumpang ${P.nama}. ${a}`);
  if ($('#panel').classList.contains('buka')) isiKartu();
}
function isiKartu() {
  const [k, , b, c0] = statusSimpan();
  $('#k-kartu').innerHTML = `<div class="kp-pita">${jp('定期券[ていきけん]')}<span>Kartu penumpang</span></div><div class="kp-isi">${muka(P.nama, 52)}<div><b>${esc(P.nama)}</b><span>${ringkas(P)}</span></div></div><div class="kp-simpan ${k}">${ikSimpan(k)}<p><b>${b}</b>${c0}</p></div>`;
}
function tutupPanel() { $('#panel').classList.remove('buka'); $('#b-setel').setAttribute('aria-expanded', 'false'); }
$('#b-setel').onclick = () => { if ($('#panel').classList.contains('buka')) return tutupPanel(); $('#panel').classList.add('buka'); $('#panel').scrollTop = 0; $('#b-setel').setAttribute('aria-expanded', 'true'); ['furigana', 'romaji', 'efek'].forEach(k => $('#a-' + k).checked = !!P.atur[k]); $('#a-hapus').textContent = `Hapus progres ${P.nama}`; isiKartu(); isiAplikasi(); };
document.addEventListener('click', e => { if (e.target.isConnected && !e.target.closest('#panel,#b-setel')) tutupPanel(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#panel').classList.contains('buka')) { tutupPanel(); $('#b-setel').focus(); } });
['furigana', 'romaji', 'efek'].forEach(k => { const e = $('#a-' + k); e.onchange = () => { P.atur[k] = e.checked ? 1 : 0; terapkanAtur(); simpan(); }; });
$('#a-keluar').onclick = () => { keluar(); $('#m-nama')?.focus({ preventScroll: true }); };
{
  let yakin = 0; $('#a-hapus').onclick = e => {
    if (!yakin) { e.currentTarget.textContent = `Ketuk sekali lagi untuk menghapus progres ${P.nama}`; yakin = setTimeout(() => { yakin = 0; $('#a-hapus').textContent = `Hapus progres ${P.nama}`; }, 4000); return; }
    clearTimeout(yakin); yakin = 0; P = { ...P0(), nama: P.nama, atur: P.atur, awal: Date.now() }; K = null; Lokal.buang(KS()); simpan(); location.hash = ''; rute0(); pesan(`Progres ${P.nama} dihapus. Perjalanan dimulai lagi dari Tokyo.`);
  };
}

/* ---------- masuk dan keluar ---------- */
function masuk(teksNama) {
  const nama = rapi(teksNama), id = idNama(nama);
  if (!id) { $('#m-ket').textContent = 'Tulis namamu dulu, lalu ketuk Masuk.'; $('#m-ket').classList.add('salah'); return $('#m-nama').focus(); }
  Efek.berangkat(); /* bunyi harus dimulai dari ketukan */
  const ada = !!Semua[id]; P = ada ? Semua[id] : { ...P0(), nama, ubah: 1 }; AKTIF = id; K = null; Lokal.tulis(KN, id); catatP(); terapkanAtur(); rute0(); $('#layar h1')?.focus({ preventScroll: true });
  pesan(ada ? `Selamat datang lagi, ${P.nama}. Lanjut dari ${ringkas(P)}.` : `Halo, ${P.nama}. Mulai sekarang progresmu disimpan dengan nama ini.`);
}
function keluar() { AKTIF = ''; P = P0(); K = null; Lokal.buang(KN); terapkanAtur(); if (location.hash) location.hash = ''; rute0(); }
function buangNama(id) { delete Semua[id]; Lokal.buang(KP + id); Lokal.buang('hyakutabi-sesi-' + id); }

/* ---------- cadangan: satu berkas kecil berisi progres satu nama ---------- */
/* berkas dari luar disusun ulang: hanya bagian yang dikenal, dengan tipe dan batas yang benar */
function sehat(p) {
  const o = x => x && typeof x === 'object' ? x : {}, a = (x, maks = 1e9) => Math.min(maks, Math.max(0, Math.round(+x || 0))), t = x => /^\d{4}-\d\d-\d\d$/.test(x) ? x : '', d = x => Array.isArray(x) ? x : [], kini = Date.now(), r = { ...P0(), nama: rapi(p.nama), ubah: a(p.ubah, kini), awal: a(p.awal, kini), km: a(p.km), rek: a(p.rek, 1e4) }, u = o(p.runtun), mi = o(p.misi);
  r.runtun = { n: a(u.n, 1e5), max: a(u.max, 1e5), tgl: t(u.tgl) }; for (const k in o(p.hari)) if (t(k)) r.hari[k] = 1; for (const k in o(p.salah)) if (/^[cd]\d{1,3}-\d{1,2}$/.test(k)) r.salah[k] = a(p.salah[k], 99);
  r.misi = { tgl: t(mi.tgl), a: Object.fromEntries(Object.entries(o(mi.a)).filter(([k]) => /^[a-z]+$/.test(k)).map(([k, v]) => [k, a(v)])), ok: d(mi.ok).map(Number).filter(x => x >= 0 && x < 3) }; for (const k in r.atur) r.atur[k] = o(p.atur)[k] === 0 ? 0 : 1;
  for (let n = 1; n <= 100; n++) { if (!o(p.s)[n]) continue; const s = o(p.s[n]), m = {}, z = (x, maks) => ({ b: a(o(x).b, maks), n: a(o(x).n) }); for (const k in o(s.m)) if (/^[a-z0-9]+$/.test(k)) m[k] = { f: [...new Set(d(o(s.m[k]).f).filter(x => typeof x === 'string' && /^[a-z0-9]+$/.test(x)))], t: a(o(s.m[k]).t, 8) }; r.s[n] = { m, kj: [...new Set(d(s.kj).map(Number).filter(x => x >= 0 && x < 99))], c: z(s.c, JUMLAH.c), d: z(s.d, JUMLAH.d), cap: t(s.cap) }; }
  return r;
}
const Cadangan = {
  isi: () => JSON.stringify({ aplikasi: 'hyakutabi', v: 1, dibuat: new Date().toISOString(), progres: P }),
  async simpan() {
    const nama = `hyakutabi-${idNama(P.nama).replace(/[^a-z0-9-]/g, '') || 'progres'}-${tglKunci()}.txt`, f = new File([this.isi()], nama, { type: 'text/plain' });
    /* di HP: menu Bagikan (WhatsApp, Drive, dan lain-lain); di desktop: unduh biasa */
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f], title: 'Cadangan Hyakutabi' }); return pesan('Cadangan dibuat. Simpan berkasnya di tempat aman.'); } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = nama; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 20000); pesan(`Cadangan tersimpan sebagai ${nama}.`);
  },
  /* progres dari berkas digabung dengan yang ada di perangkat ini; tidak ada yang hilang */
  async pulihkan(f) {
    let d; try { d = JSON.parse(await f.text()); } catch { } const p = d?.aplikasi === 'hyakutabi' && d.progres; if (!p || p.v !== 1 || typeof p.nama !== 'string' || !idNama(p.nama)) return pesan('Berkas ini bukan cadangan Hyakutabi. Pilih berkas .txt dari menu Cadangkan.');
    const id = idNama(p.nama), bersih = sehat(p), r = Semua[id] ? { ...satukan(Semua[id], bersih), nama: Semua[id].nama } : bersih;
    AKTIF = id; P = r; K = null; Lokal.tulis(KN, id); simpan(); terapkanAtur(); if (location.hash) location.hash = ''; rute0(); pesan(`Progres ${P.nama} sudah dipulihkan: ${ringkas(P)}.`);
  }
};
$('#c-berkas').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) Cadangan.pulihkan(f); };
$('#a-cadang').onclick = () => Cadangan.simpan(); $('#a-pulih').onclick = () => $('#c-berkas').click();

/* ---------- halaman masuk ---------- */
function Masuk() {
  if ($('#m-form')) return segarMasuk();
  const j = new Date().getHours(), w = j >= 5 && j < 10 ? 0 : j >= 10 && j < 16 ? 1 : j >= 16 && j < 19 ? 2 : 3;
  L().innerHTML = `<section class="hero masuk">${panorama()}<div class="isi"><h1 class="papan" tabindex="-1"><span class="pn-kana" lang="ja" style="display:block">ひゃくたび</span><span class="pn-kanji" lang="ja" style="display:block">百旅</span><span class="pn-pita"><span>Latihan</span><i></i><span>Ujian</span></span></h1>
  <form class="ajak" id="m-form" novalidate><h2>Masuk dengan namamu</h2><p>100 journey latihan ujian bahasa Jepang. Cukup tulis nama, tanpa kata sandi.</p>
  <label class="tanya" for="m-nama"><svg viewBox="-32 -156 64 62" aria-hidden="true">${tokoh('sato', { m: 'bicara' })}</svg><span>${jp('お名前[なまえ]は？')}Siapa namamu?</span></label>
  <div class="m-brs"><input id="m-nama" type="text" maxlength="20" autocomplete="nickname" autocapitalize="words" spellcheck="false" enterkeyhint="go" placeholder="Tulis namamu"><button class="tbl ki" id="m-ok">Masuk</button></div>
  <p class="m-ket" id="m-ket" aria-live="polite" hidden></p><p class="simpan" id="m-simpan"></p><button type="button" class="m-pulih" id="m-pulih">Punya cadangan dari perangkat lain? Pulihkan di sini</button></form></div></section>
  <section class="pita" id="m-daftar" hidden><div class="isi"><h2>Nama yang sudah ada</h2><p style="margin-top:6px">Ketuk namamu untuk melanjutkan.</p><div class="para" id="m-para"></div></div></section>${Pasang.ajakan()}${kaki()}`;
  aturLangit($('.pano'), w); $('#m-form').onsubmit = e => { e.preventDefault(); masuk($('#m-nama').value); }; $('#m-nama').oninput = segarMasuk; $('#m-pulih').onclick = () => $('#c-berkas').click(); Pasang.siapkan();
  let tanya = ''; $('#m-para').onclick = e => { const b = e.target.closest('button'); if (!b) return; const { id, b: h } = b.dataset; if (id) return masuk(Semua[id].nama); if (h === 'ya') { const n = Semua[tanya].nama; buangNama(tanya); pesan(`${n} dan progresnya dihapus.`); } tanya = h === 'ya' || h === 'batal' ? '' : h; daftarNama(tanya); };
  segarMasuk(); scrollTo(0, 0);
}
function daftarNama(tanya = '') {
  const a = namaAda(); $('#m-daftar').hidden = !a.length;
  $('#m-para').innerHTML = a.map(([id, p]) => id === tanya ? `<div class="satu tanya-h"><p>Hapus <b>${esc(p.nama)}</b> dan semua progresnya?</p><button class="tbl merah" data-b="ya">Hapus</button><button class="tbl garis" data-b="batal">Batal</button></div>` : `<div class="satu"><button class="buka-n" data-id="${esc(id)}">${muka(p.nama, 48)}<span><b>${esc(p.nama)}</b>${ringkas(p)}<small>${terakhir(p) ? 'Terakhir ' + terakhir(p) : 'Belum mulai'}</small></span>${ik('kanan')}</button><button class="buang-n" data-b="${esc(id)}" aria-label="Hapus ${esc(p.nama)}">${ik('silang')}</button></div>`).join('');
}
/* perbarui halaman masuk tanpa menyentuh kolom yang sedang diketik */
let isiDaftar = '';
function segarMasuk() {
  if (!$('#m-form') || AKTIF) return;
  const n = rapi($('#m-nama').value), p = n && Semua[idNama(n)], t = $('#m-ket'), s = p ? `Ditemukan: ${ringkas(p)}. Lanjutkan dari sini.` : n && namaAda().length ? 'Nama baru, mulai dari 0 km.' : '';
  t.classList.remove('salah'); if (t.textContent !== s) t.textContent = s; t.hidden = false; $('#m-ok').textContent = p ? 'Lanjut' : 'Masuk';
  const z = $('#m-simpan'), k = Lokal.ok ? 'ok' : 'gagal'; if (z.dataset.k !== k) { z.dataset.k = k; z.className = 'simpan ' + k; z.innerHTML = ikSimpan(k) + `<span>${Lokal.ok ? 'Progres disimpan otomatis di perangkat ini.' : 'Browser ini menolak penyimpanan, jadi progres hilang saat halaman ditutup.'}</span>`; }
  const d = JSON.stringify(namaAda().map(([i, q]) => [i, q.ubah, q.km])); if (d !== isiDaftar || !$('#m-para').innerHTML) { isiDaftar = d; daftarNama(); }
}
