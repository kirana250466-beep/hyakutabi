/* kuis.js: tes choukai, dokkai, dan latihan ulang */
const KELAS = [['lokal', '各停', 'Kereta lokal', 1, 0], ['cepat', '快速', 'Kereta cepat', 2, 3], ['ekspres', '特急', 'Kereta ekspres', 3, 6], ['shinkansen', '新幹線', 'Shinkansen', 5, 10]];
const kelasDari = k => k >= 10 ? 3 : k >= 6 ? 2 : k >= 3 ? 1 : 0;

/* ---------- strip kereta yang bergerak ---------- */
const Laju = {
  el: null, raf: 0, v: .4, tv: 1, x: [0, 0, 0], jns: -1,
  buat(el) {
    this.stop(); this.el = el; this.jns = -1; this.v = .2; this.tv = 1;
    el.innerHTML = ['pagi', 'siang', 'sore', 'malam'].map((w, i) => `<div class="lgt" style="background:linear-gradient(${LANGIT4[i].join(',')})"></div>`).join('') + `<div class="surya"></div><div class="lap">${LAPIS.jauh() + LAPIS.jauh()}</div><div class="lap">${LAPIS.kota() + LAPIS.kota()}</div><div class="lap">${LAPIS.dekat() + LAPIS.dekat()}</div><div class="glp"></div><div class="krt goyang"></div><div class="tambah" aria-hidden="true"></div>`;
    this.lap = $$('.lap', el); this.kereta(0); this.waktu(0);
    if (tenang()) return; let t0 = performance.now();
    const f = t => { const d = Math.min(60, t - t0) / 1000; t0 = t; this.v += (this.tv - this.v) * Math.min(1, d * 2.2); [16, 62, 190].forEach((s, i) => { this.x[i] = (this.x[i] - s * this.v * d) % 1200; this.lap[i].style.transform = `translate3d(${this.x[i]}px,0,0)`; }); this.raf = requestAnimationFrame(f); }; this.raf = requestAnimationFrame(f);
  },
  stop() { cancelAnimationFrame(this.raf); this.raf = 0; },
  kereta(i) { if (i === this.jns) return; const p = this.jns >= 0; this.jns = i; const k = $('.krt', this.el); k.innerHTML = `<svg viewBox="0 0 330 70" aria-hidden="true">${kereta(KELAS[i][0])}</svg>`; if (p) { k.classList.remove('ganti'); void k.offsetWidth; k.classList.add('ganti'); } this.tv = [1, 1.7, 2.5, 3.8][i]; },
  waktu(f) { const i = f < .28 ? 0 : f < .6 ? 1 : f < .84 ? 2 : 3; $$('.lgt', this.el).forEach((e, k) => e.classList.toggle('on', k === i)); $('.glp', this.el).style.opacity = [0, 0, .16, .46][i]; this.el.classList.toggle('malam', i > 1); const w = this.el.clientWidth, h = this.el.clientHeight; $('.surya', this.el).style.cssText = `transform:translate(${(.06 + f * .82) * w}px,${(.62 - Math.sin(f * Math.PI) * .54) * h}px);background:${i === 3 ? '#FFEFB0' : i === 0 ? '#FF9E4F' : '#FFD03E'}`; },
  rem() { this.v *= .15; }, plus(n) { const e = $('.tambah', this.el); e.textContent = `+${n} km`; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); }
};

/* ---------- bahan bacaan ---------- */
function realia(r) {
  const [t, a, b, c4] = r, tab = (d, k = '') => `<table class="${k}">${d.map(q => `<tr>${q.map(z => `<td>${teks(z)}</td>`).join('')}</tr>`).join('')}</table>`, jd = x => x ? `<div class="jdl">${teks(x)}</div>` : '';
  switch (t) {
    case 'daftar': case 'jadwal': case 'formulir': case 'lantai': return `<div class="rl">${jd(a)}${tab(b, 'kiri')}</div>`;
    case 'whiteboard': return `<div class="rl">${jd(a)}${tab(b, 'kiri')}</div>`;
    case 'rumah': case 'tiket': return `<div class="rl">${jd(a)}${tab(b)}</div>`;
    case 'menu': return `<div class="rl menu">${jd(a)}${tab(b)}</div>`;
    case 'papan': return `<div class="rl papan-k">${jd(a)}${tab(b)}</div>`;
    case 'arah': return `<div class="rl arah">${jd(a)}${tab(b, 'kiri')}</div>`;
    case 'chat': return `<div class="rl chat">${jd(a)}${b.map(q => `<div class="bb ${q[0] === 's' ? 'sy' : ''}">${jp(q[1])}</div>`).join('')}</div>`;
    case 'memo': return `<div class="rl memo">${jp(b)}</div>`;
    case 'tanda': return `<div class="rl tanda">${gbr(a)}<div><span class="t1">${jp(b)}</span>${c4.map(q => `<br>${jp(q)}`).join('')}</div></div>`;
    case 'poster': return `<div class="rl poster-k"><div class="atas-p">${jp(a)}</div><div class="bdn"><div>${b.map(jp).join('<br>')}</div><svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${A[c4]()}</svg></div></div>`;
    case 'harga': return `<div class="rl hrg">${b.map(q => `<div>${gbr(q[0])}<b>${q[1]}</b>${q[2] ? `<em>${jp(q[2])}</em>` : ''}</div>`).join('')}</div>`;
    case 'profil': return `<div class="rl post"><div class="kp"><svg viewBox="-30 -152 60 60" aria-hidden="true">${orang({ sk: 'b', gy: 'hijab', rb: C.ki, t: C.asagi })}</svg>${jp(a)}</div><div class="tk-p">${jp(b)}</div></div>`;
    case 'posting': return `<div class="rl post"><div class="kp"><svg viewBox="-30 -152 60 60" aria-hidden="true">${tokoh(a)}</svg>${{ sari: 'サリ', ken: 'ケン' }[a] || a}</div><div class="gb"><svg viewBox="${b === 'keluarga' ? '0 5 100 56' : '0 18 100 56'}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b === 'keluarga' ? A.kazoku() : A[b]()}</svg></div><div class="tk-p">${jp(c4)}</div></div>`;
    case 'remot': return `<div class="rl remot"><div class="ly">24°</div>${['冷房[れいぼう]', '暖房[だんぼう]', '除湿[じょしつ]'].map(q => `<span>${jp(q)}</span>`).join('')}<span class="st">${jp('停止[ていし]')}</span></div>`;
  } return '';
}

/* ---------- sesi ---------- */
let K = null, tmUji = 0;
const KS = () => 'hyakutabi-sesi-' + AKTIF;
const simpanSesi = () => { if (K) K.pakai = Date.now() - K.t0; try { K && !K.habis ? localStorage.setItem(KS(), JSON.stringify(K)) : localStorage.removeItem(KS()); } catch { } };
const bacaSesi = id => { try { const q = JSON.parse(localStorage.getItem(KS())); return q && q.id === id && q.i < q.soal.length && !q.habis ? q : null; } catch { return null; } };
function soalDari(ref) { const [a, i] = ref.split('-'), n = +a.slice(1), c = a[0] === 'c', d = J[n][c ? 'cho' : 'dok'], q = d[+i]; let r = q.r; if (r === '^') { let k = +i; while (d[k].r === '^') k--; r = d[k].r; } return { ...q, r, c, n, no: +i, ref }; }
function daftarRef(n, jenis) {
  if (jenis === 'c') return acak(J[n].cho.map((_, i) => `c${n}-${i}`));
  const a = [], b = []; J[n].dok.forEach((q, i) => { if (q.t !== 'bacaan') a.push([i]); else if (q.r === '^') b[b.length - 1].push(i); else b.push([i]); });
  return [...acak(a).flat(), ...acak(b).flat()].map(i => `d${n}-${i}`);
}
function buatSesi(id, n, jenis, mode, refs) {
  const soal = refs.map(ref => { const q = soalDari(ref), m = q.a.length; let p = acak([...Array(m).keys()]); if (q.t === 'susun') while (p.every((x, i) => x === i)) p = acak(p); return { ref, p }; });
  K = { id, n, jenis, mode, soal, i: 0, jwb: [], kombo: 0, max: 0, km: 0, t0: Date.now(), habis: false };
}
const isGbr = o => /^jam:/.test(o) || /^[a-z]+(\+[a-z]+)?$/.test(o) && o.split('+').every(z => A[z]);
const namaGbr = o => /^jam:/.test(o) ? `Jam ${o.split(':').slice(1).map(z => dua(+z)).join('.')}` : o.split('+').map(z => ARTI[z] || z).join(' dan ');
const isiOpsi = o => isGbr(o) ? `<span class="gb">${o.split('+').map(z => gbr(z)).join('')}</span><span class="sr">${esc(namaGbr(o))}</span>` : `<span>${teks(o)}</span>`;
const PETUNJUK = { isi: 'Lengkapi kalimatnya', baca: 'Baca kanjinya', gambar: 'Lihat gambarnya', susun: 'Susun kalimatnya', bacaan: 'Baca, lalu jawab' };

/* dipanggil dari ketukan tombol, sekaligus meminta izin bunyi */
function mulaiKuis(el) { K.main = true; if (soalDari(K.soal[K.i].ref).c) Kotak.izin(); simpanSesi(); layarKuis(el); scrollTo(0, 0); }
function layarKuis(el) {
  el.innerHTML = `<div class="kuis"><div class="laju" aria-hidden="true"></div><div class="led" aria-live="polite"><span class="tl"></span><span class="kn"></span></div><div class="rute" aria-hidden="true"></div><div class="soal"></div></div>`;
  Laju.buat($('.laju', el)); if (K.mode === 'santai') Laju.kereta(kelasDari(K.kombo)); gambarSoal(true);
  clearInterval(tmUji); if (K.mode === 'ujian') tmUji = setInterval(jamUji, 1000);
}
const sisaUji = () => K.soal.length * 60 - Math.floor((Date.now() - K.t0) / 1000);
function jamUji() { if (!K || K.habis || !$('.kuis')) return clearInterval(tmUji); const s = sisaUji(); if (s <= 0) { clearInterval(tmUji); pesan('Waktu habis.'); return selesaiKuis(); } const e = $('.led .kn'); if (e) e.textContent = `${Math.floor(s / 60)}:${dua(s % 60)}`; }
function led(t, k) { $('.led .tl').innerHTML = t; if (k !== undefined) $('.led .kn').innerHTML = k; }
function rute() { $('.rute').innerHTML = K.soal.map((_, i) => { const j = K.jwb[i]; return `<i class="${i === K.i && !(j && K.mode === 'santai') ? 'k' : j === undefined || j === null ? '' : K.mode === 'ujian' ? 'j' : j.b ? 'b' : 's'}"></i>`; }).join(''); }

function gambarSoal(awal) {
  const el = $('.soal'), s = K.soal[K.i], q = soalDari(s.ref), N = K.soal.length; Suara.stop(); Kotak.tutup();
  Laju.waktu(K.i / Math.max(1, N - 1)); rute(); const kl = kelasDari(K.kombo);
  led(`<span lang="ja" style="font-family:inherit;font-weight:400">${KELAS[K.mode === 'ujian' ? 0 : kl][1]}</span>　つぎは <b>${K.i + 1}</b> / ${N}`, K.mode === 'ujian' ? '' : `kombo ${K.kombo}`); if (K.mode === 'ujian') jamUji();
  const semuaG = q.a.every(isGbr), op = q.t === 'susun' ? '' : `<div class="pilih ${semuaG ? 'dua2 ' + (q.a.length === 3 ? 'gbr3' : 'gbr4') : 'teks'}" role="group" aria-label="Pilihan jawaban">${s.p.map((x, k) => `<button class="op ${isGbr(q.a[x]) ? 'g' : ''}" data-k="${k}"><kbd aria-hidden="true">${k + 1}</kbd>${isiOpsi(q.a[x])}</button>`).join('')}</div>`;
  let h = '';
  if (q.c) h = `<div class="putar"><button class="besar" id="p-m" aria-label="Putar percakapan">${ik('main')}</button><div><div class="gel" aria-hidden="true">${Array.from({ length: 34 }, (_, i) => `<i style="--h:${26 + Math.abs(Math.sin(i * 1.7 + q.no) * Math.cos(i * .53)) * 74}%"></i>`).join('')}</div><span id="p-t" style="font-size:14px;color:#CDEBEC"></span></div><button class="lbt" id="p-l" aria-pressed="false">Pelan</button></div><h2 class="tanya">${campur(q.q)}</h2>${op}`;
  else {
    const lub = `<span class="lubang">　</span>`, kal = q.j ? q.j.split('\n').map(z => rubi(z).replace(/([0-9]*)＿([、。？！…」）]*)/, (_, a, b) => `<span class="nb">${a}${lub}${b}</span>`)).join('<br>') : '';
    h = `<p><span class="tag">${PETUNJUK[q.t]}</span></p>` + (q.t === 'bacaan' ? realia(q.r) : '') + (q.t === 'gambar' ? `<div class="gbs">${gbr(q.g)}</div>` : '') + `<h2 class="tanya">${campur(q.i)}</h2>` + (kal ? `<div class="kal-j ${q.t === 'baca' && q.j.length < 9 ? 'satu' : ''}" lang="ja">${kal}</div>` : '') + (q.t === 'susun' ? `<div class="susun-j" aria-label="Kalimatmu"></div><div class="susun-b">${s.p.map(x => `<button class="kpg" data-x="${x}">${jp(q.a[x])}</button>`).join('')}</div>${K.mode === 'ujian' ? '' : '<div><button class="tbl" id="ss-cek" disabled>Periksa</button></div>'}` : op);
  }
  el.innerHTML = h + `<div class="kaki-s"></div>`;
  if (q.c) pemutar(q);
  $$('.op', el).forEach(o => o.onclick = () => jawab(+o.dataset.k));
  if (K.mode === 'ujian') { $('.kaki-s').innerHTML = `<div style="display:flex;justify-content:space-between;gap:12px"><button class="tbl garis" id="u-bl" ${K.i ? '' : 'disabled'}>Kembali</button><button class="tbl" id="u-lj" disabled>${K.i + 1 < N ? 'Lanjut' : 'Selesai'}</button></div>`; $('#u-bl').onclick = () => { K.i--; simpanSesi(); gambarSoal(); }; $('#u-lj').onclick = lanjutSoal; const j = K.jwb[K.i]; if (j && q.t !== 'susun') { $(`.op[data-k="${s.p.indexOf(j.x)}"]`)?.classList.add('dipilih'); $('#u-lj').disabled = false; } }
  if (q.t === 'susun') susun(q);
  if (!awal) { const muat = $('.soal').scrollHeight + $('.soal').offsetTop <= innerHeight + 24, y = muat ? 0 : scrollY + $('.led').getBoundingClientRect().top - 58; if (scrollY > y) scrollTo({ top: y, behavior: tenang() ? 'auto' : 'smooth' }); }
}
function pemutar(q) {
  const d = K.dgr = K.dgr || {}, no = K.i, au = Kotak.siap(), m = $('#p-m'), g = $$('.gel i'), t = $('#p-t'), batas = K.mode === 'ujian' ? 2 : 1e9; let tk = 0, ada = false, mau = false, gagal = false, pelan = false;
  const ket = () => t.textContent = K.mode === 'ujian' ? `Sisa putar: ${batas - (d[no] || 0)}` : 'Bisa diputar berulang kali';
  const ikon = () => { m.innerHTML = ik(au.paused || !ada ? 'main' : 'jeda'); m.setAttribute('aria-label', au.paused || !ada ? 'Putar percakapan' : 'Jeda'); };
  const mulai = () => { const baru = au.ended || au.currentTime < .05; if (baru) { if ((d[no] || 0) >= batas) return pesan('Di mode ujian, audio hanya bisa diputar 2 kali.'); d[no] = (d[no] || 0) + 1; ket(); } au.playbackRate = pelan ? .75 : 1; au.play().catch(e => { if (tk !== Kotak.gen) return; if (baru) d[no]--; ket(); if (e.name === 'NotAllowedError') t.textContent = 'Ketuk tombol putar untuk mendengar'; }); };
  const muat = () => { gagal = false; tk = Kotak.pasang(berkasCho(q), () => { ada = true; ket(); if (mau) { mau = false; mulai(); } }, () => { gagal = true; mau = false; t.textContent = 'Audio belum termuat. Periksa koneksi, lalu ketuk lagi.'; }); au.onplay = au.onpause = au.onended = ikon; au.ontimeupdate = () => { const f = au.currentTime / (au.duration || 1); g.forEach((b, i) => b.classList.toggle('on', ada && i / g.length < f && !au.ended)); }; };
  const putar = dariKetukan => { if (ada) return au.paused ? mulai() : au.pause(); mau = true; t.textContent = 'Memuat audio…'; if (dariKetukan) Kotak.izin(); if (gagal) muat(); };
  m.onclick = () => putar(true); $('#p-l').onclick = e => { pelan = !pelan; au.playbackRate = pelan ? .75 : 1; e.currentTarget.classList.toggle('on', pelan); e.currentTarget.setAttribute('aria-pressed', pelan); }; ket(); muat();
  if (K.main) setTimeout(() => tk === Kotak.gen && $('#p-m') === m && (!ada || au.paused) && putar(false), K.i ? 350 : 1500); K.main = true;
  const lj = K.soal[K.i + 1] && soalDari(K.soal[K.i + 1].ref); if (lj?.c) Kotak.siapkan(berkasCho(lj));
}
const berkasCho = q => `${q.n}/${q.no}`; /* kunci potongan choukai.mp3 */
function susun(q) {
  let a = K.mode === 'ujian' && K.jwb[K.i] ? [...K.jwb[K.i].x] : []; const s = K.soal[K.i], jj = $('.susun-j'), cek = $('#ss-cek'), g = () => { jj.innerHTML = a.map(x => `<button class="kpg" data-x="${x}">${jp(q.a[x])}</button>`).join('') || '<span class="kecil">Ketuk kata di bawah sesuai urutannya.</span>'; $$('.susun-b .kpg').forEach(b => b.classList.toggle('kosong', a.includes(+b.dataset.x))); const penuh = a.length === q.a.length; if (cek) cek.disabled = !penuh; else if ($('#u-lj')) { if (penuh) catatJawab(benar(), [...a]); else if (K.jwb[K.i]) { K.jwb[K.i] = null; simpanSesi(); } $('#u-lj').disabled = !penuh; } };
  const benar = () => a.every((x, i) => x === i) || (q.o || []).some(o => o.every((x, i) => x === a[i]));
  $('.susun-b').onclick = e => { const b = e.target.closest('.kpg'); if (!b || K.kunci) return; a.push(+b.dataset.x); Efek.tik(); g(); }; jj.onclick = e => { const b = e.target.closest('.kpg'); if (!b || K.kunci) return; a = a.filter(x => x !== +b.dataset.x); g(); };
  if (cek) cek.onclick = () => { const ok = benar(); catatJawab(ok, a); cek.remove(); balas(ok, q); }; K.kunci = false; g();
}
function catatJawab(b, x) { K.jwb[K.i] = { b, x }; simpanSesi(); }
function jawab(k) {
  const s = K.soal[K.i], q = soalDari(s.ref), x = s.p[k], ok = x === 0;
  if (K.mode === 'ujian') { catatJawab(ok, x); $$('.op').forEach(o => o.classList.toggle('dipilih', +o.dataset.k === k)); $('#u-lj').disabled = false; Efek.tik(); return; }
  if (K.jwb[K.i]) return; catatJawab(ok, x);
  $$('.op').forEach(o => { const y = s.p[+o.dataset.k]; o.disabled = true; o.classList.add(y === 0 ? 'benar' : +o.dataset.k === k ? 'salah' : 'pudar'); });
  const l = $('.lubang'); if (l) { l.classList.add(ok ? 'isi-b' : 'isi-s'); l.innerHTML = rubi(q.a[x]); } balas(ok, q);
}
function balas(ok, q) {
  K.kunci = true; const lama = kelasDari(K.kombo); Kotak.jeda();
  if (ok) { K.kombo++; K.max = Math.max(K.max, K.kombo); const kl = kelasDari(K.kombo), n = K.id === 'tertinggal' ? 1 : KELAS[kl][3]; K.km += n; tambahKm(n); Laju.plus(n); Efek.benar(K.kombo - 1); P.rek = Math.max(P.rek, K.kombo); delete P.salah[q.ref];
    if (kl > lama) { Laju.kereta(kl); setTimeout(() => Efek.naik(), 260); led(`Naik <b lang="ja" style="font-family:inherit;font-weight:400">${KELAS[kl][1]}</b>${kl < 3 ? ', ' + KELAS[kl][2].toLowerCase() : '!'}`, `kombo ${K.kombo}`); } else led(`せいかい！ ${KELAS[kl][2]}`, `kombo ${K.kombo}`);
    aktif(); catat('benar'); catat('kombo', K.kombo, true); }
  else { K.kombo = 0; Laju.rem(); Laju.kereta(0); Efek.salah(); P.salah[q.ref] = (P.salah[q.ref] || 0) + 1; led('ざんねん… Kembali ke kereta lokal', 'kombo 0'); }
  simpan(); simpanSesi(); rute();
  const kunci = q.t === 'susun' ? jp(q.a.join('')) : isGbr(q.a[0]) ? esc(namaGbr(q.a[0])) : teks(q.a[0]);
  $('.kaki-s').innerHTML = `<div class="balas ${ok ? 'b' : 's'}" role="status"><h3>${ok ? `${jp('せいかい！')} Benar` : `${jp('ざんねん…')} Jawabannya: ${kunci}`}</h3><p>${campur(q.x)}</p>${q.c ? naskah(q) : ''}<button class="tbl" id="s-lj">${K.i + 1 < K.soal.length ? 'Lanjut' : 'Lihat hasil'}${ik('kanan')}</button></div>`;
  const b = $('#s-lj'); b.onclick = lanjutSoal; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', behavior: tenang() ? 'auto' : 'smooth' });
}
const naskah = q => { const o = [...new Set(q.s.map(z => z[0]))]; return `<ul class="naskah">${q.s.map(z => `<li><b>${o.length > 1 ? 'ABCD'[o.indexOf(z[0])] : ''}</b>${jp(z[1])}</li>`).join('')}</ul>`; };
function lanjutSoal() { K.kunci = false; if (K.i + 1 < K.soal.length) { K.i++; simpanSesi(); gambarSoal(); } else { if (K.mode === 'ujian') { const kos = K.soal.findIndex((_, i) => !K.jwb[i]); if (kos >= 0) { K.i = kos; pesan(`Soal ${kos + 1} belum dijawab.`); return gambarSoal(); } } selesaiKuis(); } }

function selesaiKuis() {
  clearInterval(tmUji); Suara.stop(); Laju.stop(); K.habis = true; simpanSesi(); const N = K.soal.length, B = K.jwb.filter(j => j?.b).length, s = K.n ? st(K.n) : null, uji = K.mode === 'ujian';
  if (uji) { let k = 0; K.soal.forEach((q, i) => { const ok = K.jwb[i]?.b; if (ok) { k++; K.max = Math.max(K.max, k); delete P.salah[q.ref]; } else { k = 0; P.salah[q.ref] = (P.salah[q.ref] || 0) + 1; } }); K.km += B * 2; tambahKm(B * 2); if (B) { aktif(); catat('benar', B); catat('kombo', K.max, true); } P.rek = Math.max(P.rek, K.max); }
  let lulus = null, baru = false;
  if (K.jenis !== 'u') { const z = s[K.jenis], dulu = z.b >= LULUS[K.jenis]; lulus = B >= LULUS[K.jenis]; z.b = Math.max(z.b, B); z.n++; if (lulus && !dulu) { baru = true; K.km += 15; tambahKm(15); } catat(K.jenis === 'c' ? 'cho' : 'dok'); }
  simpan(); const el = $('#layar'), mnt = Math.max(1, Math.round((Date.now() - K.t0) / 60000)), sal = K.soal.filter((_, i) => !K.jwb[i]?.b).map(q => q.ref), nm = K.n ? J[K.n] : null;
  el.innerHTML = `<div class="pita"><div class="isi siap"><h1 tabindex="-1">${lulus === null ? (B === N ? 'Semua sudah diambil kembali' : 'Latihan selesai') : lulus ? 'Lulus! Kereta tiba di tujuan' : B >= N * .6 ? 'Sedikit lagi lulus' : 'Belum lulus, coba sekali lagi'}</h1>
  <div class="karcis"><div class="brs"><span>${nm ? jp(nm.kana) + ' ' + nm.romaji : 'Barang tertinggal'}</span><span>${{ c: 'Choukai', d: 'Dokkai', u: 'Latihan ulang' }[K.jenis]}${uji ? ', mode ujian' : ''}</span></div><div class="tgh"><div class="angka">${B}<small> / ${N}</small></div>${lulus === null ? '' : `<div class="cp ${lulus ? '' : 'ul'}">${lulus ? '合格' : 'もう一度'}<small>${lulus ? 'LULUS' : 'Ulangi'}</small></div>`}</div><div class="bwh"><span><b>+${K.km} km</b>jarak tempuh</span><span><b>${K.max}</b>kombo terbaik</span><span><b>${mnt} mnt</b>lama tes</span></div></div>
  <p style="text-align:center;margin-top:16px">${lulus === null ? 'Soal yang sudah benar dihapus dari loker.' : lulus ? (baru ? 'Bonus lulus 15 km sudah ditambahkan.' : '') : `Batas lulus ${LULUS[K.jenis]} dari ${N}. Soal yang salah disimpan di loker barang tertinggal.`} Hasil ini disimpan atas nama <b>${esc(P.nama)}</b>.</p>
  <div class="lanjut" style="justify-content:center">${K.n && siapCap(K.n) && !s.cap ? `<button class="tbl ki" id="h-cap">Ambil stempel stasiun</button>` : ''}${sal.length ? `<button class="tbl" id="h-sal">Latih ${sal.length} soal yang salah</button>` : ''}<button class="tbl garis" id="h-ul">Ulangi tes</button><a class="tbl garis" href="#${K.n ? 's' + K.n : ''}">${K.n ? 'Kembali ke stasiun' : 'Kembali ke beranda'}</a></div>
  <div class="bagian"><h2>Pembahasan</h2><div class="ulas">${K.soal.map((o, i) => { const q = soalDari(o.ref), j = K.jwb[i], ok = j?.b, km = q.t === 'susun' ? jp(q.a.join('')) : isGbr(q.a[0]) ? esc(namaGbr(q.a[0])) : teks(q.a[0]), pl = !j ? 'tidak dijawab' : q.t === 'susun' ? jp(j.x.map(x => q.a[x]).join('')) : isGbr(q.a[j.x]) ? esc(namaGbr(q.a[j.x])) : teks(q.a[j.x]); return `<details class="${ok ? 'b' : 's'}"><summary><i>${ik(ok ? 'cek' : 'silang')}</i><span>${i + 1}. ${campur(q.q || q.i)}</span></summary><div class="dlm">${q.j ? `<p style="font-size:20px;line-height:2">${jp(q.j.replace('＿', '（　）'))}</p>` : ''}${q.c ? `<button class="tbl garis dgr" data-dgr="${berkasCho(q)}">${ik('suara')}Dengar lagi</button>` + naskah(q) : ''}<p>Jawaban: <b>${km}</b>${ok ? '' : `. Jawabanmu: ${pl}`}</p><p class="kecil" style="font-size:15px">${campur(q.x)}</p></div></details>`; }).join('')}</div></div></div></div>`;
  scrollTo(0, 0); $('h1', el).focus({ preventScroll: true }); if (lulus || lulus === null && B === N) { Efek.naik(); serpihan(); } else Efek.nada(523, 0, .4, .1);
  $('.ulas', el).onclick = e => { const b = e.target.closest('[data-dgr]'); if (!b) return; if (b.classList.contains('main')) return Kotak.jeda(); $$('.dgr.main').forEach(x => x.classList.remove('main')); Kotak.izin(); b.classList.add('main'); Kotak.pasang(b.dataset.dgr, a => { a.onpause = a.onended = () => b.classList.remove('main'); a.play().catch(() => b.classList.remove('main')); }, () => { b.classList.remove('main'); pesan('Audio belum termuat. Periksa koneksi, lalu coba lagi.'); }); };
  $('#h-ul').onclick = () => { const { id, n, jenis, mode } = K; buatSesi(id, n, jenis, mode, jenis === 'u' ? K.soal.map(q => q.ref) : daftarRef(n, jenis)); mulaiKuis(el); };
  $('#h-sal')?.addEventListener('click', () => { buatSesi('tertinggal', 0, 'u', 'santai', sal); mulaiKuis(el); }); $('#h-cap')?.addEventListener('click', () => bukaCap(K.n));
}
addEventListener('keydown', e => { if (!$('.kuis') || e.ctrlKey || e.metaKey || e.altKey || /INPUT|SELECT/.test(e.target.tagName)) return; if (/^[1-4]$/.test(e.key)) { const o = $(`.op[data-k="${e.key - 1}"]`); if (o && !o.disabled) { o.click(); e.preventDefault(); } } else if (e.key === 'Enter' && !e.target.closest('button,a')) $('#s-lj,#u-lj')?.click(); });
