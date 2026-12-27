"""Buat ulang huruf di situs/huruf/ (dipakai kalau journey baru memuat kanji di luar daftar).
   pip install fonttools brotli; npm i @expo-google-fonts/zen-maru-gothic @expo-google-fonts/dotgothic16 @expo-google-fonts/klee-one
   python3 huruf.py <folder node_modules> [berkas teks berisi kanji tambahan ...]
   Daftar karakternya disimpan di huruf-karakter.txt dan dibaca pembuat/kemas.mjs saat memeriksa paket."""
import sys, glob, os, subprocess, tempfile
D = os.path.dirname(os.path.abspath(__file__)); KE = D + '/../situs/huruf/'; N = sys.argv[1] + '/@expo-google-fonts/'
baca = lambda f: open(f, encoding='utf-8', errors='ignore').read()
teks = ''.join(map(baca, glob.glob(D + '/../situs/js/*.js') + glob.glob(D + '/../situs/journey/*/*.js') + sys.argv[2:]))
lama = baca(D + '/huruf-karakter.txt') if os.path.exists(D + '/huruf-karakter.txt') else ''
kanji = {c for c in teks + lama if '\u4e00' <= c <= '\u9fff'} | set('々ヶ〆')
kana = {chr(i) for i in [*range(0x3041, 0x3097), *range(0x309b, 0x30a0), *range(0x30a0, 0x3100)]}
tanda = {chr(i) for i in range(0x20, 0x7f)} | {chr(i) for i in range(0xff01, 0xff5f)} | set('　、。・ー〜…‥「」『』（）【】〔〕〒！？：；／＿“”‘’–—−×÷°¥￥←↑→↓↔○●◎△□☆★♪※％＋－＝＆＃＠円')
def buat(ttf, nama, isi):
    with tempfile.NamedTemporaryFile('w', suffix='.txt', delete=False, encoding='utf-8') as f: f.write(''.join(sorted(isi)))
    subprocess.run([sys.executable, '-m', 'fontTools.subset', N + ttf, '--text-file=' + f.name, '--output-file=' + KE + nama, '--flavor=woff2', '--no-hinting', '--layout-features=kern,palt,liga,ccmp,locl,mark,mkmk', '--name-IDs=0,1,2,3,4,5,6,13,14'], check=True); os.unlink(f.name)
    print(nama, f'{os.path.getsize(KE + nama) / 1024:.0f} KB')
semua = kanji | kana | tanda
buat('zen-maru-gothic/500Medium/ZenMaruGothic_500Medium.ttf', 'zen-maru-500.woff2', kana | tanda)      # furigana saja
buat('zen-maru-gothic/700Bold/ZenMaruGothic_700Bold.ttf', 'zen-maru-700.woff2', semua)
buat('zen-maru-gothic/900Black/ZenMaruGothic_900Black.ttf', 'zen-maru-900.woff2', semua)
buat('dotgothic16/400Regular/DotGothic16_400Regular.ttf', 'dotgothic16.woff2', semua)                  # papan LED
buat('klee-one/600SemiBold/KleeOne_600SemiBold.ttf', 'klee-one-600.woff2', semua)                      # memo tulisan tangan
open(D + '/huruf-karakter.txt', 'w', encoding='utf-8').write(''.join(sorted(kanji))); print(len(kanji), 'kanji')
