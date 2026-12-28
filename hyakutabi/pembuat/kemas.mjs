/* kemas.mjs: memeriksa journey, menulis daftar jalur, dan membuat ZIP. Butuh Node 18+, tanpa pustaka tambahan.
     node pembuat/kemas.mjs periksa 5 6 7 8     periksa saja
     node pembuat/kemas.mjs paket 5 6 7 8       periksa, tulis journey/jalur-02.json, buat hyakutabi-journey-5-8.zip
                                                (isinya dibungkus folder hyakutabi/, sama seperti di repositori pemilik)
     node pembuat/kemas.mjs inti                perbarui VERSI di sw.js dan versi suara alat, buat hyakutabi.zip lengkap
     node pembuat/kemas.mjs klip 5              cetak semua teks yang perlu disuarakan (dibaca suara.py)
     node pembuat/kemas.mjs gambar              cetak semua gambar benda yang sudah ada, dan kata yang sudah dipakai   */
import fs from 'fs'; import path from 'path'; import vm from 'vm'; import crypto from 'crypto'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
const AKAR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), SITUS = path.join(AKAR, 'situs'), KELUAR = process.env.KELUAR || path.resolve(AKAR, '..');
const baca = f => fs.readFileSync(path.join(SITUS, f), 'utf8'), ada = f => fs.existsSync(path.join(SITUS, f)), tulis = (f, t) => fs.writeFileSync(path.join(SITUS, f), t);
const sidik = fs0 => { const h = crypto.createHash('sha256'); for (const f of fs0) h.update(path.basename(f)).update(fs.readFileSync(path.join(SITUS, f))); return h.digest('hex').slice(0, 8); };
const daftar = d => fs.readdirSync(path.join(SITUS, d)).filter(f => !f.startsWith('.')).sort().map(f => (d ? d + '/' : '') + f), polos = t => String(t).replace(/\[[^\]]*\]/g, ''), jpn = t => /[\u3040-\u30ff\u4e00-\u9fff]/.test(t);

function inti() {
  const x = vm.createContext({ console, innerWidth: 1280 }); const q = s => vm.runInContext(s, x);
  for (const f of ['js/gambar.js', 'js/panorama.js']) vm.runInContext(baca(f), x, { filename: f });
  q('const INFO = {}, J = {}, ARTI = {}; const $ = () => null, $$ = () => [], esc = s => s, ik = () => "", gbr = () => "", jp = t => t, campur = t => t, dua = n => String(n).padStart(2, "0"), polos = t => t;'); vm.runInContext(baca('js/alat.js'), x, { filename: 'js/alat.js' });
  return { q, jalan: f => vm.runInContext(baca(f), x, { filename: f }) };
}
/* teks yang disuarakan, urut seperti di dalam berkas suaranya: [id, teks, jenis w|x|p] */
const klipMateri = m => [...m.w.map(w => ['w:' + w[0], w[1], 'w']), ...m.w.map(w => ['x:' + w[0], w[3], 'x']), ...m.pola.flatMap((p, i) => p.c.flatMap((c, j) => !/→/.test(c[0]) && jpn(c[0]) ? [[`p:${i}:${j}`, c[0].replace(/^[ＡＢ]：/, ''), 'p']] : []))];

function periksa(n, x, tanpaSuara = false) {
  const D = `journey/${n}/`, salah = [], ingat = [], S0 = t => salah.push(`Journey ${n}: ${t}`), q = x.q, sebelum = new Map(Object.entries(q('({...A})')));
  for (const f of ['gambar.js', 'isi.js']) { if (!ada(D + f)) return { salah: [`Journey ${n}: ${f} tidak ada`], ingat }; x.jalan(D + f); }
  const j = q(`J[${n}]`), S = q(`S[${n}]`), A = q('A'), ALAT = Object.keys(q('Alat')); if (!j || !S) return { salah: [`Journey ${n}: J[${n}] atau S[${n}] tidak terisi`], ingat };
  for (const [k, f] of sebelum) if (A[k] !== f) S0(`gambar benda "${k}" menimpa gambar yang sudah ada`);
  if (j.n !== n) S0('nomor n tidak cocok'); for (const k of ['kana', 'nama', 'romaji', 'waktu', 'arti', 'warna']) if (!j[k]) S0(`"${k}" kosong`); if (!/^#[0-9A-F]{6}$/i.test(j.warna || '')) S0('warna harus #RRGGBB');
  for (const [k, w] of [['POSTER', ''], ['CAP', "'#000'"]]) try { if (!q(`${k}[${n}](${w})`).includes('<')) S0(k + ' kosong'); } catch (e) { S0(`${k}: ${e.message}`); }
  if (j.materi.length !== 6) S0(`materi ${j.materi.length}, harus 6`); const arti = new Set(Object.keys(j.label || {})), gambarAda = o => /^jam:\d+:\d+$/.test(o) || /^[a-z]+(\+[a-z]+)?$/.test(o) && o.split('+').every(z => A[z]);
  for (const m of j.materi) {
    if (!/^[a-z0-9]+$/.test(m.k)) S0(`kunci "${m.k}" hanya boleh huruf kecil dan angka`); if (m.alat && !ALAT.includes(m.alat)) S0(`${m.k}: alat "${m.alat}" tidak ada`); let g = ''; try { g = S[m.k](); } catch (e) { S0(`${m.k}: gambar gagal, ${e.message}`); }
    const di = [...g.matchAll(/data-w="([^"]+)"/g)].map(z => z[1]), w = m.w.map(z => z[0]);
    const tk = [...g.matchAll(/class="tk" transform="translate\(([-\d.]+) ([-\d.]+)\)"/g)].map(z => [+z[1], +z[2]]); tk.forEach(([a, b], i) => { if (a < 8 || a > 792 || b < 8 || b > 512) S0(`${m.k}: titik ${di[i]} di luar gambar (${a}, ${b})`); tk.forEach(([u, v], j) => { if (j > i && Math.hypot(a - u, b - v) < 34) S0(`${m.k}: titik ${di[i]} dan ${di[j]} bertumpuk`); }); }); w.forEach(z => { arti.add(z); if (!/^[a-z0-9]+$/.test(z)) S0(`${m.k}: id kata "${z}" hanya boleh huruf kecil dan angka`); if (!di.includes(z)) S0(`${m.k}: kata ${z} tidak ada di gambar`); }); di.forEach(z => { if (!w.includes(z)) S0(`${m.k}: titik ${z} tanpa kata`); }); if (new Set(w).size !== w.length) S0(`${m.k}: kata kembar`);
    if (w.length < 8) S0(`${m.k}: hanya ${w.length} kata, minimal 8`); m.w.forEach(z => { if (z.length < 5 || z.some(y => !y)) S0(`${m.k}: kata ${z[0]} tidak lengkap`); }); if (!m.pola?.length || !m.tips || !m.jp || !m.judul || !m.jenis || !(m.L >= 1 && m.L <= 18)) S0(`${m.k}: pola, tips, judul, jenis, atau L belum lengkap`);
  }
  const opsi = (o, di) => { if (new Set(o.a).size !== o.a.length) S0(`${di}: pilihan kembar`); o.a.forEach(z => { if (/^[a-z]+(\+[a-z]+)?$|^jam:/.test(z) && !gambarAda(z)) ingat.push(`Journey ${n} ${di}: "${z}" dibaca sebagai teks, bukan gambar`); if (gambarAda(z) && !/^jam/.test(z)) z.split('+').forEach(y => { if (!arti.has(y)) S0(`${di}: gambar "${y}" belum punya arti, tambahkan di label`); }); }); if (!o.x) S0(`${di}: tanpa pembahasan`); };
  if (j.cho.length !== 15) S0(`choukai ${j.cho.length}, harus 15`); j.cho.forEach((o, i) => { opsi(o, `choukai ${i + 1}`); if (!o.q || !o.s?.length || o.a.length < 3) S0(`choukai ${i + 1}: pertanyaan, naskah, atau pilihan kurang`); o.s?.forEach(z => { if (!/^(f[1-4]|m[12])$/.test(z[0])) S0(`choukai ${i + 1}: suara "${z[0]}" tidak dikenal`); }); });
  if (j.dok.length !== 25) S0(`dokkai ${j.dok.length}, harus 25`); j.dok.forEach((o, i) => { const di = `dokkai ${i + 1}`; opsi(o, di); if (!['isi', 'baca', 'gambar', 'susun', 'bacaan'].includes(o.t)) S0(`${di}: jenis "${o.t}"`); if (!o.i) S0(`${di}: tanpa instruksi`); if (['isi', 'gambar'].includes(o.t) && !o.j?.includes('＿')) S0(`${di}: tanpa ＿`); if (o.t === 'gambar' && !gambarAda(o.g || '')) S0(`${di}: gambar "${o.g}" tidak ada`); if (o.t === 'bacaan' && (!o.r || o.r === '^' && j.dok[i - 1]?.t !== 'bacaan')) S0(`${di}: bacaannya tidak ada`); if (Array.isArray(o.r) && o.r[0] !== 'remot' && !o.r[2]) S0(`${di}: bacaan "${o.r[0]}" tanpa isi`); if (o.r?.[0] === 'posting' && !['sari', 'ken'].includes(o.r[1])) S0(`${di}: posting hanya untuk sari atau ken`); });
  for (const [o, d] of [...j.cho.map((o, i) => [o.q, `choukai ${i + 1}`]), ...j.dok.map((o, i) => [o.i, `dokkai ${i + 1}`])]) if (jpn(o || '')) ingat.push(`Journey ${n}: ${d}, pertanyaannya memuat huruf Jepang dan akan terpotong di HP`);
  if (j.kanji.length < 10) S0(`kanji ${j.kanji.length}, minimal 10`);
  const hf = path.join(AKAR, 'pembuat/huruf-karakter.txt'); if (fs.existsSync(hf)) { const h = new Set(fs.readFileSync(hf, 'utf8') + (ada(D + 'bunyi.js') ? baca(D + 'bunyi.js').match(/huruf tambahan: (\S+)/)?.[1] || '' : '')), kurang = [...new Set(baca(D + 'isi.js') + baca(D + 'gambar.js'))].filter(c => c >= '\u4e00' && c <= '\u9fff' && !h.has(c)); if (kurang.length) ingat.push(`Journey ${n}: kanji di luar huruf bawaan (${kurang.join('')}), jalankan huruf.py --tambahan`); }
  if (!tanpaSuara) {
    if (!ada(D + 'bunyi.js')) S0('bunyi.js tidak ada, jalankan suara.py'); else {
      x.jalan(D + 'bunyi.js'); const AU = q('AUDIO'), R = q(`ROMAJI[${n}]`) || {}, CH = q(`CHOUKAI[${n}]`) || [];
      for (const m of j.materi) { if (!ada(`${D}m-${m.k}.mp3`)) S0(`m-${m.k}.mp3 tidak ada`); for (const [id] of klipMateri(m)) if (!AU[`${n}/m-${m.k}`]?.[id]) S0(`suara ${m.k} ${id} tidak ada`); m.w.forEach(w => { if (!R[`${m.k}:${w[0]}`]) S0(`romaji ${m.k}:${w[0]} tidak ada`); }); }
      j.kanji.forEach((_, i) => { if (!AU[n + '/k']?.['k:' + i]) S0(`suara kanji ${i + 1} tidak ada`); if (!R['k:' + i]) S0(`romaji kanji ${i + 1} tidak ada`); }); for (const f of ['k.mp3', 'choukai.mp3']) if (!ada(D + f)) S0(f + ' tidak ada');
      if (CH.length !== 15 || ada(D + 'choukai.mp3') && CH.reduce((a, b) => a + b, 0) !== fs.statSync(path.join(SITUS, D + 'choukai.mp3')).size) S0('panjang dialog di bunyi.js tidak cocok dengan choukai.mp3');
    }
  }
  return { salah, ingat, j };
}
const info = (n, j) => { const f = daftar('journey/' + n); return { n, kana: j.kana, nama: j.nama, romaji: j.romaji, arti: j.arti, waktu: j.waktu, warna: j.warna, v: sidik(f), besar: f.reduce((a, q) => a + fs.statSync(path.join(SITUS, q)).size, 0), kanji: j.kanji.length, materi: j.materi.map(m => ({ k: m.k, L: m.L, judul: m.judul, t: m.w.length, ...(m.alat ? { alat: m.alat } : {}) })) }; };
const jalur = n => `journey/jalur-${String(Math.ceil(n / 4)).padStart(2, '0')}.json`;
function tulisJalur(hasil) { const kel = {}; for (const h of hasil) (kel[jalur(h.n)] ??= []).push(h); for (const f in kel) { const lama = ada(f) ? JSON.parse(baca(f)).journey : [], g = new Map([...lama, ...kel[f]].map(q => [q.n, q])); tulis(f, JSON.stringify({ journey: [...g.values()].sort((a, b) => a.n - b.n) }, null, 1) + '\n'); } return Object.keys(kel); }
const zip = (nama, isi, bungkus) => {
  const f = path.join(KELUAR, nama); fs.rmSync(f, { force: true }); let cwd = AKAR, sm; if (bungkus) { sm = fs.mkdtempSync(path.join(KELUAR, 'kemas-')); for (const q of isi) fs.cpSync(path.join(AKAR, q), path.join(sm, bungkus, q), { recursive: true }); cwd = sm; isi = [bungkus]; }
  execFileSync('zip', ['-q', '-r', '-X', f, ...isi, '-x', '*/.*', '*/__pycache__/*', '*/node_modules/*'], { cwd }); if (sm) fs.rmSync(sm, { recursive: true }); const n = execFileSync('unzip', ['-Z1', f]).toString().trim().split('\n').filter(z => !z.endsWith('/')).length; console.log(`${f}: ${n} berkas, ${(fs.statSync(f).size / 1048576).toFixed(1)} MB${n > 100 ? '. AWAS: GitHub lewat web hanya menerima 100 berkas sekali unggah' : ''}`); };

/* semua journey berbagi satu kumpulan gambar A di aplikasi, jadi id gambar tidak boleh dipakai dua journey */
const semuaJourney = () => fs.readdirSync(path.join(SITUS, 'journey')).filter(d => /^\d+$/.test(d)).map(Number).sort((a, b) => a - b);
const kembar = nomor => { const milik = {}; for (const n of semuaJourney()) { if (!ada(`journey/${n}/gambar.js`)) continue; const x = inti(), a = new Set(Object.keys(x.q('A'))); x.jalan(`journey/${n}/gambar.js`); Object.keys(x.q('A')).forEach(k => a.has(k) || (milik[k] ??= []).push(n)); } return Object.entries(milik).filter(([, v]) => v.length > 1 && v.some(n => nomor.includes(n))).map(([k, v]) => `gambar "${k}" didaftarkan di journey ${v.join(' dan ')}, pakai id lain`); };

const [perintah, ...arg] = process.argv.slice(2), nomor = arg.map(Number).sort((a, b) => a - b);
if (perintah === 'klip') {
  const x = inti(), n = nomor[0]; x.jalan(`journey/${n}/isi.js`); const j = x.q(`J[${n}]`); console.log(JSON.stringify({ n, materi: j.materi.map(m => ({ k: m.k, klip: klipMateri(m) })), kanji: j.kanji.map((k, i) => ['k:' + i, k[0], 'w']), cho: j.cho.map(c => c.s), romaji: j.romajiKhusus || {} }));
} else if (['periksa', 'paket'].includes(perintah) && nomor.length) {
  const h = nomor.map(n => periksa(n, inti())); h.flatMap(q => q.ingat).forEach(t => console.log('ingat:', t)); const s = [...h.flatMap(q => q.salah), ...kembar(nomor)]; if (s.length) { console.error(s.join('\n')); process.exit(1); } console.log(`Journey ${nomor.join(', ')}: lengkap.`);
  if (perintah === 'paket') { const f = tulisJalur(h.map((q, i) => info(nomor[i], q.j))); zip(`hyakutabi-journey-${nomor[0]}${nomor.length > 1 ? '-' + nomor[nomor.length - 1] : ''}.zip`, [...nomor.map(n => 'situs/journey/' + n), ...f.map(q => 'situs/' + q), ...['README.md', ...['PAKET.md', 'kemas.mjs', 'suara.py', 'huruf.py'].map(q => 'pembuat/' + q)].filter(q => fs.existsSync(path.join(AKAR, q)))], 'hyakutabi'); }
} else if (perintah === 'inti') {
  tulis('js/alat.js', baca('js/alat.js').replace(/const V_ALAT = '[^']*'/, `const V_ALAT = '${sidik(daftar('audio'))}'`));
  const n = fs.readdirSync(path.join(SITUS, 'journey')).filter(d => /^\d+$/.test(d)).map(Number).sort((a, b) => a - b), h = n.map(q => periksa(q, inti())); h.flatMap(q => q.ingat).forEach(t => console.log('ingat:', t)); const s = h.flatMap(q => q.salah); if (s.length) { console.error(s.join('\n')); process.exit(1); } tulisJalur(h.map((q, i) => info(n[i], q.j)));
  const f = ['index.html', 'manifest.webmanifest', ...daftar('css'), ...daftar('js'), ...daftar('huruf').filter(q => q.endsWith('.woff2')), ...daftar('ikon')]; tulis('sw.js', baca('sw.js').replace(/const VERSI = '[^']*'/, `const VERSI = '${sidik(f)}'`).replace(/const INTI = \[[^\]]*\]/, `const INTI = ${JSON.stringify(['./', ...f.slice(1)])}`));
  console.log(`inti ${sidik(f)}, journey ${n.join(', ')}`); zip('hyakutabi.zip', ['situs', 'pembuat', 'wrangler.jsonc', 'README.md']);
} else if (perintah === 'gambar') {
  const x = inti(), A0 = Object.keys(x.q('A')), n = fs.readdirSync(path.join(SITUS, 'journey')).filter(d => /^\d+$/.test(d)).map(Number).sort((a, b) => a - b); for (const q of n) for (const f of ['gambar.js', 'isi.js']) x.jalan(`journey/${q}/${f}`); const J = x.q('J'); console.log('Gambar benda: ' + A0.join(' '));
  for (const q of n) console.log(`\nJourney ${q} (${J[q].romaji}): ` + J[q].materi.map(m => `L${m.L} ${m.k}${m.alat ? '+' + m.alat : ''}: ${m.w.map(w => polos(w[1])).join(' ')}`).join('\n  '));
} else console.log('Pakai: periksa <nomor…> | paket <nomor…> | inti | klip <nomor> | gambar');
