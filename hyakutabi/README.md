# Hyakutabi

100 journey latihan ujian bahasa Jepang A1. Bisa dipasang sebagai aplikasi di HP dan desktop, dan bisa dipakai tanpa internet. Saat ini journey 1 sampai 12 sudah buka.

GitHub menyimpan berkasnya. Cloudflare menayangkannya. Keduanya bisa dipakai gratis.

## 1. Pasang pertama kali (di laptop atau desktop)

**Siapkan berkasnya**

1. Ekstrak `hyakutabi.zip`. Di dalamnya ada `situs`, `pembuat`, `wrangler.jsonc`, dan `README.md`.

**Unggah ke GitHub**

2. Masuk ke [github.com](https://github.com), lalu buat repositori baru lewat **+ > New repository**. Isi nama `hyakutabi`, pilih **Private**, lalu **Create repository**.
3. Di halaman repositori yang masih kosong, klik **uploading an existing file**.
4. Seret folder `hyakutabi` hasil ekstrak ke halaman itu. Tunggu sampai semua berkas selesai, lalu klik **Commit changes**.
5. Periksa: halaman depan repositori menampilkan satu folder `hyakutabi`, dan di dalamnya ada `situs`, `pembuat`, `wrangler.jsonc`, dan `README.md`.

**Tayangkan di Cloudflare**

6. Masuk ke [dash.cloudflare.com](https://dash.cloudflare.com), buka **Workers & Pages > Create application**, lalu pilih **GitHub** (di sebagian akun tulisannya **Import a repository**).
7. Izinkan Cloudflare membaca repositori `hyakutabi`, lalu pilih repositori itu.
8. Pastikan nama proyeknya `hyakutabi`. Kosongkan **Build command**, biarkan **Deploy command** `npx wrangler deploy`, dan isi **Root directory** dengan `/hyakutabi/`. Klik **Save and Deploy**.
9. Setelah selesai, Cloudflare menampilkan alamat yang berakhiran `workers.dev`. Itulah alamat aplikasimu.

## 2. Pasang sebagai aplikasi

Buka alamat tadi di setiap perangkat, lalu:

| Perangkat | Caranya |
|---|---|
| Android (Chrome) | Ketuk **Pasang** di halaman Hyakutabi, atau menu ⋮ > **Tambahkan ke layar utama** |
| iPhone, iPad (Safari) | Menu Bagikan > **Tambahkan ke Layar Utama**. Lakukan ini sebelum mulai belajar |
| Windows, Mac (Chrome atau Edge) | Klik **Pasang** di halaman Hyakutabi, atau ikon pasang di ujung kolom alamat |

Supaya bisa dipakai tanpa internet, buka kartu namamu di kanan atas, lalu pilih **Unduh semua**.

## 3. Menambah journey

Setiap paket baru berupa ZIP, misalnya `hyakutabi-journey-5-12.zip`.

1. Ekstrak ZIP-nya, lalu buka folder hasil ekstraknya. Di dalamnya ada satu folder `hyakutabi`.
2. Di halaman depan repositori GitHub, klik **Add file > Upload files**, seret folder `hyakutabi` itu, lalu klik **Commit changes**.
3. Cloudflare menayangkannya sendiri. Buka ulang aplikasinya, dan journey baru muncul di beranda.

Berkas yang namanya sama ditimpa sendiri oleh GitHub, jadi tidak ada yang perlu dihapus dulu. Progres belajarmu tidak ikut berubah. Urutan paket bebas, dan mengunggah paket yang sama dua kali tidak apa-apa.

**Meminta paket berikutnya ke Claude:** di chat baru, lampirkan `hyakutabi.zip`, paket-paket yang sudah kamu unggah, dan PDF Irodori, lalu tulis "buatkan paket journey 13 sampai 20, ikuti `pembuat/PAKET.md`".

## 4. Progres dan cadangan

- Progres disimpan otomatis per nama, **di perangkat itu saja**. HP dan desktop tidak saling menyalin.
- Untuk pindah perangkat: kartu nama > **Cadangkan** di perangkat lama, lalu **Pulihkan** di perangkat baru. Kalau di sana sudah ada progres dengan nama yang sama, keduanya digabung.
- Menghapus data browser atau mencopot aplikasi di iPhone ikut menghapus progres. Buat cadangan dulu.

## 5. Kalau ada yang tidak jalan

- **Cloudflare gagal menayangkan, pesannya soal nama.** Nama proyek di Cloudflare harus sama dengan `"name"` di `wrangler.jsonc`. Samakan salah satunya.
- **Cloudflare gagal, dan pesannya tidak menemukan berkas statis atau `wrangler.jsonc`.** Root directory-nya belum tepat. Buka **Settings > Builds**, isi **Root directory** dengan folder tempat `wrangler.jsonc` berada (`/hyakutabi/`), simpan, lalu **Retry build**.
- **Kamu memakai menu Pages, bukan Workers.** Bisa juga. Kosongkan build command, dan isi output directory dengan `hyakutabi/situs`.
- **Journey baru belum muncul.** Tunggu penayangan di Cloudflare selesai, lalu tutup dan buka lagi aplikasinya selagi ada internet.
- **"Folder journey ini mungkin belum terunggah lengkap."** Unggah ulang folder `hyakutabi` dari paket journey itu.
- **Alamat `workers.dev` tidak bisa dibuka di jaringanmu.** Pada November 2025 Komdigi pernah memperingatkan bisa memblokir Cloudflare di Indonesia. Situs ini tidak terikat Cloudflare: isi folder `situs` bisa ditayangkan di layanan mana pun yang menerima situs statis, misalnya GitHub Pages atau Netlify.

## 6. Yang perlu kamu tahu

- Repositorinya bisa Private, tetapi **alamat situsnya bisa dibuka siapa saja yang tahu alamatnya**. Situs meminta mesin pencari untuk tidak mencantumkannya.
- Folder `pembuat` hanya dipakai untuk membuat paket berikutnya dan tidak ikut tayang. Biarkan di repositori.

## Sumber dan lisensi

Kosakata, pola kalimat, dan topik mengacu pada buku *Irodori: Japanese for Life in Japan, Starter (A1)* © The Japan Foundation, www.irodori.jpf.go.jp. Kalimat contoh, soal, gambar, dan suara dibuat baru untuk latihan. Situs ini bukan produk resmi The Japan Foundation. Ketentuan Irodori meminta materi turunannya tetap gratis dan menyebut sumbernya, jadi jangan dijual dan jangan hapus keterangan di kaki halaman.

Suara: model Kokoro (Apache 2.0). Huruf: Zen Maru Gothic, DotGothic16, Klee One, dan Plus Jakarta Sans (SIL Open Font License, lihat `situs/huruf/LISENSI.txt`).
