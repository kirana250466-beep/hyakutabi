# Cara membuat paket journey

Catatan untuk siapa pun yang membuat journey berikutnya, terutama Claude di chat baru. Pemilik situs cukup membaca `README.md`.

## Permintaan pemilik

- Situs latihan bahasa Jepang dari buku *Irodori: Japanese for Life in Japan, Starter (A1)*, untuk penutur bahasa Indonesia. Pengantarnya bahasa Indonesia santai dengan "kamu".
- 100 journey, ibarat 100 kali ujian. Setiap journey punya tiga menu: **Materi**, **Choukai** (tepat 15 soal), dan **Dokkai** (tepat 25 soal: mengisi dan membaca).
- Materi tiap journey diambil **acak dari 18 pelajaran**, tidak berurutan.
- Gambar harus sesuai isi: waktu (pagi, siang, sore, malam) dan tempat (toko, gedung, sekolah, dan seterusnya), menarik, dan bisa diketuk.
- Situsnya gratis, tanpa iklan dan tanpa bayaran. Sumber buku dan keterangan "bukan produk resmi" di kaki halaman jangan dihapus. Ketentuan Irodori: www.irodori.jpf.go.jp/en/privacy.html.

## Alur kerja

1. Baca satu journey yang sudah ada sampai habis: `situs/journey/1/isi.js` dan `gambar.js`. Itu contoh gaya dan kedalamannya.
2. `node pembuat/kemas.mjs gambar` mencetak semua gambar benda dan semua kata yang sudah dipakai.
3. Buat `situs/journey/<n>/isi.js` dan `gambar.js`.
4. `python3 pembuat/suara.py <n>` membuat semua suara dan `bunyi.js`. Dengarkan yang ditandai meragukan, lalu ulangi dengan `--ulang`.
5. Lihat hasilnya di peramban, ukuran HP dan desktop: `npx wrangler dev`, lalu buka tiap gambar, tiap soal, dan poster.
6. `node pembuat/kemas.mjs paket <n> <n> …` memeriksa semuanya, menulis `journey/jalur-XX.json`, dan membuat ZIP. Kirim ZIP itu saja; isinya tinggal diseret ke GitHub.

Satu paket = 4 journey (satu jalur) = 45 berkas. GitHub lewat web menerima 100 berkas sekali unggah, jadi paling banyak 8 journey per ZIP. Paket tidak perlu mengubah berkas lain. Kalau berkas inti ikut berubah, jalankan `node pembuat/kemas.mjs inti` supaya versi di `sw.js` ikut berganti, lalu sertakan berkas inti itu di ZIP.

## Susunan

```
situs/journey/jalur-01.json     ringkasan journey 1-4 (jalur-02 = 5-8, sampai jalur-25), dibuat kemas.mjs
situs/journey/5/isi.js          materi, kanji, soal        ditulis tangan
situs/journey/5/gambar.js       6 pemandangan, poster, stempel   ditulis tangan
situs/journey/5/bunyi.js        waktu klip, romaji         dibuat suara.py
situs/journey/5/m-<kunci>.mp3   6 berkas, k.mp3, choukai.mp3     dibuat suara.py
```

Aplikasi mencari `jalur-XX.json` sendiri di server, jadi urutan unggah bebas. Setiap berkas dipanggil dengan versi dari isinya, jadi perbaikan langsung terpakai.

## isi.js

```js
J[5] = {
  n: 5, kana: 'わかばの', nama: '若葉野', romaji: 'Wakabano', waktu: 'pagi', arti: 'ladang daun muda', warna: '#2B8A57',
  label: { kasa: 'payung' },                       // arti gambar di soal yang bukan kosakata journey ini
  romajiKhusus: { 'salam:konnichiwa': 'konnichiwa' }, // opsional, kalau romaji otomatis kurang pas
  materi: [ {                                      // tepat 6
    k: 'kantin', L: 5, jenis: 'Tempat', judul: 'Kantin kantor', jp: '食堂[しょくどう]', alat: 'hitung', // alat opsional
    w: [['sushi', 'すし', 'sushi', 'すしを食[た]べます。', 'Saya makan sushi.']],  // 9-10 kata: id, Jepang, arti, contoh, arti contoh
    pola: [{ p: 'rumus', a: 'artinya', c: [['contoh Jepang', 'arti']], n: 'catatan opsional' }],                 // 2-3 pola
    tips: 'Tips hidup di Jepang, satu atau dua kalimat.' } ],
  kanji: [['朝[あさ]', 'pagi']],                    // 14-16
  cho: [ { m: 'kantin', q: 'Pertanyaan?', s: [['f1', 'kalimat'], ['m1', 'kalimat']], a: ['benar', 'salah', 'salah'], x: 'pembahasan' } ],  // 15
  dok: [ { t: 'isi', m: 'kantin', j: 'すし＿食[た]べます。', i: 'Saya makan sushi.', a: ['を', 'に', 'で', 'が'], x: 'pembahasan' } ]        // 25
};
```

- Furigana ditulis setelah kanji: `食[た]べます`. Setiap kanji harus punya furigana, termasuk angka dengan satuan: `6時[ろくじ]`, `800円[はっぴゃくえん]`. Furigana juga menentukan ucapan suaranya.
- **Pilihan pertama selalu yang benar.** Urutannya diacak saat ditampilkan. Semua pilihan harus berbeda, dan hanya satu yang bisa benar.
- Pilihan bergambar ditulis dengan id gambar (`sushi`), dua gambar (`sushi+ocha`), atau jam (`jam:7:30`).
- Jenis soal dokkai `t`: `isi` (lengkapi, tandanya `＿`), `baca` (baca kanji, `j` berisi kanjinya), `gambar` (tambah `g: 'id'`), `susun` (`a` sudah berurutan benar; `o` untuk urutan lain yang juga benar, misalnya `[[2, 0, 1, 3]]`), dan `bacaan` (tambah `r`; `r: '^'` memakai bacaan soal sebelumnya).
- Bentuk bacaan `r`: `['daftar'|'jadwal'|'formulir'|'lantai'|'whiteboard'|'rumah'|'tiket'|'menu'|'papan'|'arah', judul, baris]`, `['chat', nama, [['s'|'k', teks]]]` (`s` = pesan sendiri, `k` = lawan bicara), `['memo', teks]`, `['tanda', gambar, teks, [baris]]`, `['poster', judul, [baris], gambar]`, `['harga', 0, [[gambar, harga, catatan]]]`, `['profil', nama, teks]`, `['posting', 'sari'|'ken', gambar, teks]`, `['remot']`. Contohnya ada di journey 1-4, dan penggambarnya fungsi `realia` di `js/kuis.js`.
- Campuran yang dipakai journey 1-4: 11-12 `isi`, 2 `baca`, 1 `gambar`, 1-2 `susun`, 9 `bacaan`. Choukai: 3-7 dari 15 soal berpilihan gambar.
- Suara: `f1`-`f3` perempuan, `m1`-`m2` laki-laki, `f4` pengumuman (didahului bel). Satu dialog 1-5 baris.
- Kosakata dan pola tetap di tingkat buku Starter. Kalimatnya tulis baru, jangan menyalin dialog buku. Soal hanya menguji yang diajarkan di materi journey itu. Pembahasan menjelaskan kenapa, bukan hanya mengulang jawaban.
- Tokoh tetap: サリ dan ブディ dari Indonesia, ケン, ユキ, アナ, 佐藤さん, 田中さん, 木村さん. Nama tempat rekaan.

## gambar.js

```js
S[5] = { kantin: () => ruangBesar('#FFE9C7', C.kayuP, 380) + b('sushi', 120, 300, 1.1) + f('jam', 600, 40, 90, 90, …), … };
POSTER[5] = () => …;      // 480 x 300, suasana stasiun sesuai "waktu"
CAP[5] = w => …;          // motif stempel di tengah 200 x 200, satu warna w
Object.assign(A, { onigiri: () => … });   // benda baru, kanvas 100 x 100, id huruf kecil a-z dan belum dipakai
```

- `b(id, x, y, skala)` menaruh benda yang bisa diketuk, `f(id, x, y, lebar, tinggi)` menaruhnya dalam bingkai. Setiap kata di `w` harus punya tepat satu `b` atau `f`, dan titik merahnya tidak boleh saling menutupi. Kanvasnya 800 x 520.
- Alat gambar dan warna `C` ada di awal `js/gambar.js`. Orang digambar dengan `tokoh('sari', {…})`.
- Beri suasana yang jelas: langit pagi, siang, sore, atau malam (`langit(...)`), dan tempat yang langsung dikenali.

## Alat interaktif yang bisa dipakai ulang

`jam` `angka` `posisi` `hitung` `tanggal` `lantai` `sering` `umur` `lampau` `ingin` `remot` `diskon`. Isinya tetap, jadi pasangkan dengan materi yang cocok. Alat baru berarti perubahan inti di `js/alat.js`.

## Pelajaran yang sudah terpakai

| Journey | Pelajaran |
|---|---|
| 1 Asahidai | 9, 7, 5, 13, 1, 16 |
| 2 Aozora | 14, 8, 6, 3, 12, 10 |
| 3 Yuunagi | 15, 11, 4, 17, 9, 2 |
| 4 Hoshimizaka | 18, 13, 16, 7, 5, 10 |

Setiap jalur (4 journey) sebaiknya menyentuh ke-18 pelajaran, dengan pasangan yang berbeda dari jalur sebelumnya. Kata yang sama boleh muncul lagi di journey lain dengan gambar, kalimat, dan soal yang baru, karena tujuannya mengulang seperti ujian. Tambahkan baris baru di tabel ini setiap membuat paket.

## Huruf

Huruf di `situs/huruf/` hanya memuat kanji yang tercatat di `huruf-karakter.txt` (semua kanji di buku). Kalau `kemas.mjs` memberi tahu ada kanji baru, jalankan `huruf.py`, lalu sertakan folder `huruf/` dan `sw.js` di paket.
