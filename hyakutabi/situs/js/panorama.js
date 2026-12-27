/* panorama.js: pemandangan beranda, kereta, poster stasiun, stempel, latar kuis */

/* ---------- kereta (kotak 330 x 70, roda di y=66) ---------- */
function kereta(j = 'lokal') {
  const W = { lokal: [C.asagi, C.asagiD, '#FFFFFF'], cepat: ['#F28A2E', '#C9660F', '#FFFFFF'], ekspres: [C.shu, C.shuD, '#FFF3DC'], shinkansen: [C.ai, C.aiD, '#FFFFFF'] }[j];
  const jd = (x, y, w = 15, h = 15, R = 2) => r(x, y, w, h, '#24456E', R) + p(`M${x + 1} ${y + 1}h${w * .5}l-${w * .45} ${h * .8}h-1z`, '#7FB0E2') + `<rect class="lampu" x="${x}" y="${y}" width="${w}" height="${h}" rx="${R}" fill="#FFDF85"/>`;
  const roda = x => c(x, 62, 5.500, '#3B4855') + c(x, 62, 2.200, C.ishi);
  if (j === 'shinkansen') {
    return p('M4 58H262Q300 58 322 52Q330 49 326 44Q312 26 262 18Q250 16 236 16H4Z', W[2]) + p('M4 58H262Q300 58 322 52Q328 50 327 47Q300 52 262 52H4Z', C.ishi) + p('M4 44H280Q304 44 324 42L327 46Q300 50 266 50H4Z', W[0]) + p('M262 20Q286 24 302 34H268Q256 34 254 26Q254 20 262 20Z', C.ink) + p('M264 23Q276 25 286 31H270Q262 31 261 27Z', '#5C87B8') +
      Array.from({ length: 13 }, (_, i) => i === 6 ? r(8 + i * 18.500, 22, 12, 34, C.ishiP, 1.500, `stroke="${C.ishi}" stroke-width="1"`) : jd(8 + i * 18.500, 25, 11, 12, 3)).join('') + r(6, 57, 296, 5, '#3B4855', 2) + [26, 44, 118, 136, 210, 228, 272].map(roda).join('') + c(318, 45, 2.500, '#FFF3B8');
  }
  if (j === 'ekspres') {
    return p('M4 56H300Q318 56 316 44Q312 22 278 16H4Z', W[2]) + p('M4 56H300Q315 56 316 48H4Z', C.kayuP) + p('M4 38H314L316 46H4Z', W[0]) + r(4, 47, 312, 3, W[1]) + p('M280 19Q300 24 308 37H278Q272 37 272 30V19Z', C.ink) + p('M281 23Q292 26 299 33H280Z', '#5C87B8') + r(150, 14, 4, 46, '#5B6874') + [10, 32, 54, 76, 98, 164, 186, 208, 230].map(x => jd(x, 21, 17, 14, 3)).join('') + [122, 252].map(x => r(x, 20, 13, 36, '#fff', 1.500, `stroke="${C.kayu}" stroke-width="1"`) + r(x + 3, 23, 7, 11, '#24456E', 1)).join('') + r(6, 56, 300, 5, '#3B4855', 2) + [24, 42, 112, 130, 176, 194, 262, 280].map(roda).join('') + c(309, 42, 3, '#FFF3B8') + l('M60 14L52 4H76L84 14', C.ishiD, 2);
  }
  return [0, 158].map((X, n) => g(`translate(${X} 0)`, r(4, 12, 152, 46, W[2], 7) + p('M4 50H156V52Q156 58 150 58H10Q4 58 4 52Z', C.ishi) + r(4, 38, 152, 7, W[0]) + r(4, 45, 152, 2.500, W[1]) + [12, 52, 92].map(x => jd(x, 18, 17, 15)).join('') + jd(n ? 124 : 128, 18, n ? 14 : 17, 15) + [32, 72, 112].map(x => r(x, 17, 9, 39, C.ishiP, 1, `stroke="${C.ishiD}" stroke-width=".8"`) + r(x + 11, 17, 7, 39, C.ishiP, 1, `stroke="${C.ishiD}" stroke-width=".8"`) + r(x + 2, 20, 5, 11, '#24456E', 1) + r(x + 12.500, 20, 4, 11, '#24456E', 1)).join('') + (n ? r(143, 17, 11, 19, C.ink, 3) + c(151, 48, 2.600, '#FFF3B8') : '') + r(8, 57, 144, 4, '#3B4855', 2) + [26, 44, 116, 134].map(roda).join(''))).join('') + r(155, 24, 8, 30, '#5B6874') + l('M70 12L62 3H88L96 12', C.ishiD, 2);
}

/* ---------- panorama beranda, 1600 x 760 ---------- */
function panorama() {
  const rumahK = (x, y, w, h, a, d, k = '#FFF3DF') => p(`M${x - 8} ${y - h}L${x + w / 2} ${y - h - w * .42}L${x + w + 8} ${y - h}Z`, a) + p(`M${x + w / 2} ${y - h - w * .42}L${x + w + 8} ${y - h}H${x + w * .62}Z`, d) + r(x, y - h, w, h, k) + r(x + w * .68, y - h, w * .32, h, gelapkan(k, .1));
  const gdg = (x, y, w, h, f) => r(x, y - h, w, h, f, 2) + r(x + w * .66, y - h, w * .34, h, gelapkan(f, .16));
  let jend = '';
  const jn = (x, y, w, h, nx, ny, W = 9, H = 9) => { let s = ''; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const X = x + (i + .5) * w / nx - W / 2, Y = y + (j + .5) * h / ny - H / 2; s += r(X, Y, W, H, '#8FB4CF', 1); if ((i * 7 + j * 5) % 4) jend += r(X, Y, W, H, '#FFDF85', 1); } return s; };
  const kota = gdg(560, 520, 70, 170, '#8FB7D2') + jn(560, 360, 70, 140, 3, 7) + gdg(640, 520, 54, 120, '#F3C9A0') + jn(640, 408, 54, 96, 2, 4) + gdg(704, 520, 84, 220, '#6E9FC6') + jn(704, 312, 84, 190, 4, 9) + gdg(800, 520, 60, 140, '#E7A58E') + jn(800, 390, 60, 110, 2, 5) + gdg(872, 520, 74, 96, '#A9CDB4') + jn(872, 434, 74, 70, 3, 3) + rumahK(956, 520, 64, 50, C.shu, C.shuD) + jn(956, 476, 64, 36, 2, 1, 13, 14) + rumahK(1036, 520, 70, 58, C.ai, C.aiD) + jn(1036, 470, 70, 40, 2, 1, 14, 14) + gdg(1120, 520, 58, 116, '#F0D49A') + jn(1120, 414, 58, 90, 2, 4) + rumahK(1192, 520, 66, 52, C.mat, C.matD) + jn(1192, 474, 66, 40, 2, 1, 13, 14);
  const pagoda = [0, 1, 2, 3, 4].map(i => { const w = 118 - i * 15, y = 500 - i * 40; return p(`M${1340 - w / 2 - 16} ${y}Q${1340} ${y - 26} ${1340 + w / 2 + 16} ${y}L${1340 + w / 2 - 8} ${y - 18}H${1340 - w / 2 + 8}Z`, '#51606E') + r(1340 - w / 2 + 14, y, w - 28, 24, C.shu) + r(1340 + w / 6, y, w / 2 - 14 - w / 6, 24, C.shuD) + (jend += r(1334, y + 6, 12, 14, '#FFDF85', 1), r(1334, y + 6, 12, 14, '#4C2A20', 1)); }).join('') + l('M1340 322V276', C.ink, 4) + [284, 294, 304].map(y => l(`M1332 ${y}h16`, C.kiD, 3)).join('');
  return `<svg class="pano" viewBox="${innerWidth < 760 ? '700 0 900 760' : '0 0 1600 760'}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="pn-l" x1="0" y1="0" x2="0" y2="1"><stop class="ps0" offset="0" stop-color="#7CC4DD"/><stop class="ps1" offset=".55" stop-color="#FBD3C6"/><stop class="ps2" offset="1" stop-color="#FFE9B8"/></linearGradient></defs>
  <rect width="1600" height="760" fill="url(#pn-l)"/>
  <g class="pn-bintang">${bintang([[90, 60, 2.500], [210, 130, 2], [330, 50, 3], [470, 110, 2], [600, 40, 2.500], [720, 150, 2], [860, 70, 3], [980, 130, 2], [1100, 40, 2.500], [1240, 110, 2], [1380, 60, 3], [1500, 140, 2.500], [1560, 50, 2], [160, 210, 2], [540, 200, 2.200], [1300, 190, 2.200], [40, 160, 2]])}</g>
  <g class="pn-surya">${c(0, 0, 92, '#FFE08A', 'opacity=".28"') + c(0, 0, 58, '#FFE08A', 'class="pn-inti"')}</g><g class="pn-bulan">${bulan(0, 0, 46)}</g>
  <g class="pn-awan" >${awan(260, 150, 3) + awan(1130, 110, 3.600) + awan(760, 210, 2.200) + awan(1470, 230, 2.400)}</g>
  <g>${p('M0 470L150 380L290 450L430 360L600 460L800 400L960 470H0Z', '#9DBBD0') + gunungFuji(1120, 520, 5.200, '#6E93BE', '#4C72A3') + p('M820 520Q980 430 1140 480T1600 430V560H820Z', '#7FA7A8')}</g>
  <g>${r(0, 470, 900, 180, 'url(#lg-laut)') + l('M60 520h90M220 500h60M330 540h120M90 570h70M470 510h70', '#fff', 4, 'opacity=".45"') + g('translate(236 566) scale(3.100)', torii(0, 0, 1)) + l('M150 572h170M170 588h130', '#fff', 4, 'opacity=".5"') + p('M430 520Q520 470 640 512V540H430Z', '#6FA98C')}</g>
  <g>${p('M480 540Q700 486 1000 512T1600 500V700H480Z', '#86BE8B') + kota + pagoda + pohon(1440, 530, 2.600, C.sak, C.sakD) + pohon(1262, 530, 1.900, C.sak, C.sakD) + pohon(536, 536, 1.700) + cemara(1510, 540, 2.400)}</g>
  <g>${r(-10, 588, 1620, 22, '#DCE4E8') + r(-10, 610, 1620, 8, C.ishiD) + Array.from({ length: 11 }, (_, i) => r(30 + i * 156, 618, 34, 150, '#B7C3CA') + r(52 + i * 156, 618, 12, 150, C.ishiD)).join('')}</g>
  <rect class="pn-gelap" width="1600" height="760" fill="#0D1D42"/>
  <g class="pn-lampu">${jend}</g>
  <g class="pn-kereta">${g('translate(0 490) scale(1.480)', kereta('lokal'))}</g>
  <g>${p('M0 690Q400 664 800 684T1600 676V760H0Z', '#5E9B57') + p('M0 722Q500 700 1000 716T1600 712V760H0Z', '#4A8347')}</g></svg>`;
}
/* t: 0 pagi, 1 siang, 2 sore, 3 malam (boleh pecahan) */
const LANGIT4 = [['#7CC4DD', '#FBD3C6', '#FFE9B8'], ['#2391CF', '#7FCBE8', '#D6F1F3'], ['#46579B', '#E77C6B', '#FFC860'], ['#0C1A38', '#1E3869', '#3F639C']];
function aturLangit(svg, t) {
  const i = Math.min(2, Math.floor(t)), f = t - i, w = k => mix(LANGIT4[i][k], LANGIT4[i + 1][k], f);
  [0, 1, 2].forEach(k => svg.querySelector('.ps' + k).setAttribute('stop-color', w(k)));
  const u = Math.min(1, Math.max(0, (t + .32) / 2.700)), vb = svg.viewBox.baseVal, x = vb.x + vb.width * (vb.x ? .26 + u * .48 : .11 + u * .78), y = 470 - Math.sin(u * Math.PI) * 390;
  svg.querySelector('.pn-surya').setAttribute('transform', `translate(${x} ${y})`);
  svg.querySelector('.pn-surya').setAttribute('opacity', t > 2.500 ? Math.max(0, 1 - (t - 2.500) * 4) : 1);
  svg.querySelector('.pn-inti').setAttribute('fill', t < .6 ? '#FF9E4F' : t > 1.600 ? '#FFD777' : '#FFD03E');
  svg.querySelector('.pn-bulan').setAttribute('transform', `translate(${vb.x + vb.width * (vb.x ? .62 : .76) + (3 - t) * 120} ${(vb.x ? 90 : 150) + (3 - t) * 330})`);
  svg.querySelector('.pn-bulan').setAttribute('opacity', Math.max(0, Math.min(1, (t - 2.200) * 2)));
  svg.querySelector('.pn-bintang').setAttribute('opacity', Math.max(0, Math.min(1, (t - 2.150) * 1.600)));
  svg.querySelector('.pn-gelap').setAttribute('opacity', t < 1.400 ? 0 : t < 2 ? (t - 1.400) * .4 : .24 + (t - 2) * .3);
  svg.querySelector('.pn-lampu').setAttribute('opacity', Math.max(0, Math.min(1, (t - 1.700) * 2)));
  svg.querySelector('.pn-awan').setAttribute('opacity', t > 2.300 ? .25 : .92);
  svg.classList.toggle('malam', t > 1.900);
}

/* ---------- poster stasiun, 480 x 300 ---------- */
const POSTER = {}, CAP = {}; /* POSTER[n]() = gambar 480 x 300, CAP[n](w) = motif stempel 200 x 200 satu warna; diisi oleh journey/<nomor>/gambar.js */
/* data-g: gambarnya menyusul setelah journey/<n>/gambar.js termuat, lihat lengkapiGambar() di layar.js */
const poster = n => `<svg class="poster" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"${POSTER[n] ? '' : ` data-g="poster:${n}"`}>${POSTER[n] ? POSTER[n]() : r(0, 0, 480, 300, INFO[n].warna, 0, 'opacity=".35"')}</svg>`;

/* ---------- stempel stasiun (satu warna) ---------- */
function stempel(n, tgl = '', kosong = false) {
  const s = INFO[n], w = 'currentColor', id = 'st' + n + (kosong ? 'k' : 'i');
  const isi = CAP[n]?.(w) || '';
  return `<svg class="stempel${kosong ? ' kosong' : ''}" viewBox="0 0 200 200"${kosong || CAP[n] ? '' : ` data-g="cap:${n}:${tgl}"`} role="img" aria-label="${kosong ? 'Tempat stempel ' : 'Stempel '}${s.romaji}"><defs><path id="${id}" d="M100 100m-69 0a69 69 0 1 1 138 0"/><path id="${id}b" d="M100 100m-85 0a85 85 0 0 0 170 0"/></defs>${c(100, 100, 95, 'none', `stroke="${w}" stroke-width="6" ${kosong ? 'stroke-dasharray="9 9"' : ''}`) + c(100, 100, 62, 'none', `stroke="${w}" stroke-width="3" ${kosong ? 'stroke-dasharray="6 7"' : ''}`)}
  <text font-size="18.5" font-weight="900" fill="${w}" font-family="'Zen Maru Gothic',sans-serif" letter-spacing="3"><textPath href="#${id}" startOffset="50%" text-anchor="middle">${s.kana}えき</textPath></text>
  <text font-size="15" font-weight="700" fill="${w}" font-family="'Plus Jakarta Sans',sans-serif" letter-spacing="2"><textPath href="#${id}b" startOffset="50%" text-anchor="middle">${s.romaji.toUpperCase()}</textPath></text>
  ${kosong ? tx(100, 108, 'belum', 20, w) : isi + (tgl ? r(52, 132, 96, 20, 'none') + tx(100, 146, tgl, 15, w) : '')}</svg>`;
}

/* ---------- latar bergerak di layar kuis ---------- */
const LAPIS = {
  jauh: () => `<svg viewBox="0 0 1200 160" preserveAspectRatio="none">${p('M0 120L120 70L240 116L340 84L470 124L600 60L760 122L880 78L1010 118L1110 88L1200 120V160H0Z', '#A9C4D2') + gunungFuji(610, 126, 1.500, '#7FA0C4', '#5F84B0')}</svg>`,
  kota: () => `<svg viewBox="0 0 1200 160" preserveAspectRatio="none">${[[20, 60, 44, '#9CC3D8'], [70, 84, 36, '#EAB79C'], [112, 40, 50, '#86B2D0'], [250, 74, 40, '#F0D49A'], [296, 52, 46, '#9CC3D8'], [430, 88, 60, '#EAB79C'], [520, 46, 44, '#86B2D0'], [570, 78, 40, '#A9CDB4'], [700, 60, 48, '#9CC3D8'], [754, 90, 44, '#F0D49A'], [880, 44, 46, '#86B2D0'], [932, 72, 50, '#EAB79C'], [1060, 58, 44, '#9CC3D8'], [1110, 84, 46, '#A9CDB4']].map(([x, y, w, f]) => r(x, y, w, 90, f, 2) + r(x + w * .66, y, w * .34, 90, gelapkan(f, .14)) + Array.from({ length: Math.floor((130 - y) / 16) }, (_, j) => [0, 1].map(i => r(x + 7 + i * (w / 2 - 2), y + 8 + j * 16, 8, 8, '#fff', 1, 'opacity=".75"')).join('')).join('')).join('') + [[190, 132, 1.100], [220, 134, .9], [390, 132, 1.100], [660, 134, 1], [830, 132, 1.100], [1020, 134, 1]].map(q => pohon(...q)).join('') + r(0, 128, 1200, 32, '#8CC48B')}</svg>`,
  dekat: () => `<svg viewBox="0 0 1200 160" preserveAspectRatio="none">${r(0, 138, 1200, 9, '#D5DEE3') + r(0, 147, 1200, 13, C.ishiD) + [40, 340, 640, 940].map(x => r(x, 40, 5, 100, '#6B7884') + r(x - 16, 46, 37, 4, '#6B7884')).join('') + l('M0 44Q190 56 342 44T642 44T942 44T1200 44', '#6B7884', 1.500) + [150, 460, 760, 1080].map(x => pohon(x, 160, 1.100, '#6FA85C', '#4E8A3B')).join('')}</svg>`
};

/* gambar kecil untuk tiga menu di halaman stasiun */
function gambarMenu(k) {
  const isi = {
    m: () => r(0, 0, 240, 150, '#BFE6F4') + r(0, 118, 240, 32, C.kayuP) + `<g transform="translate(40 22)">${r(0, 0, 132, 90, '#fff', 8) + `<svg x="8" y="8" width="116" height="74" viewBox="0 0 134 82" preserveAspectRatio="xMidYMid slice">${r(0, 0, 134, 82, '#FFD9B5') + c(102, 26, 15, '#FF9E4F') + p('M0 60Q34 38 70 54T134 46V82H0Z', C.wak) + p('M50 56L70 38L90 56V74H50Z', '#fff') + p('M44 58L70 34L96 58Z', C.shu)}</svg>` + c(96, 31, 12, '#fff', 'opacity=".6"') + c(96, 31, 7, '#E64E34', 'stroke="#fff" stroke-width="2.5"') + c(68, 64, 12, '#fff', 'opacity=".6"') + c(68, 64, 7, '#E64E34', 'stroke="#fff" stroke-width="2.5"')}</g>` + at(203, 146, .86, tokoh('sari', { m: 'bicara', la: [-42, -100] })),
    c: () => r(0, 0, 240, 150, '#0B7683') + l('M84 62Q70 82 84 102M188 58Q204 80 188 102M207 44Q232 80 207 116', '#7FD4D3', 7) + at(136, 178, 1, tokoh('budi', { m: 'senyum' })) + l('M110 46Q112 16 136 16Q160 16 162 46', '#1D2B38', 7) + r(103, 40, 13, 25, C.ki, 6) + r(156, 40, 13, 25, C.ki, 6),
    d: () => r(0, 0, 240, 150, '#FFE08A') + r(0, 126, 240, 24, '#E0AE45') + at(196, 168, .98, tokoh('yuki', { m: 'senyum', la: [-46, -80] })) + `<g transform="rotate(-4 96 78)">${r(48, 24, 100, 106, '#fff', 6) + r(48, 24, 100, 24, C.asagi, 6) + tx(104, 41, 'おしらせ', 14, '#fff') + l('M60 66H136M60 84H104M60 102H126', '#B9C7CE', 6) + r(110, 76, 26, 16, C.ki, 3)}</g>`
  };
  return `<svg viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${isi[k]()}</svg>`;
}
