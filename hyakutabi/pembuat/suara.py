"""suara.py: membuat semua suara satu journey dari isi.js: 6 berkas materi, kanji, choukai.mp3, dan bunyi.js.
     python3 pembuat/suara.py 5 6 7 8                 buat suara journey 5 sampai 8
     python3 pembuat/suara.py 5 --ulang m-kantin/w:sushi k/k:3 c/7    ucapkan ulang klip tertentu dengan pencarian lebih luas
     python3 pembuat/suara.py 5 --periksa             dengarkan ulang semua klip, cetak yang meragukan
   Yang dibutuhkan (sekali saja): node, ffmpeg, lalu
     pip install kokoro-onnx onnx onnxruntime soundfile fugashi unidic-lite jaconv pyopenjtalk sherpa-onnx scipy
     pip download --no-deps misaki==0.9.4 -d $MODEL && unzip $MODEL/misaki-0.9.4-py3-none-any.whl -d $MODEL/m094
     kokoro-v1.0.onnx dan voices-v1.0.bin   dari github.com/thewh1teagle/kokoro-onnx, rilis model-files-v1.0   (lisensi Apache 2.0)
     sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17   dari github.com/k2-fsa/sherpa-onnx, rilis asr-models, untuk memeriksa ucapan
   Semua ditaruh di folder $MODEL (bawaan ~/suara-model). Hasil sementara disimpan di $KERJA (bawaan ~/suara-kerja)."""
import sys, os, re, json, time, difflib, subprocess, unicodedata, numpy as np
D = os.path.dirname(os.path.abspath(__file__)); SITUS = os.path.join(D, '..', 'situs'); MODEL = os.path.expanduser(os.environ.get('MODEL', '~/suara-model')); KERJA = os.path.expanduser(os.environ.get('KERJA', '~/suara-kerja'))
sys.path.insert(0, MODEL + '/m094')
from misaki.cutlet import Cutlet
import jaconv, fugashi, soundfile as sf, onnxruntime as ort
from kokoro_onnx.config import DEFAULT_VOCAB as VOCAB
_c = Cutlet(); _tg = fugashi.Tagger(); SR = 24000

# ---------- teks menjadi bunyi. Furigana di isi.js selalu menang atas tebakan kamus ----------
RUBY = re.compile(r'([0-9０-９,]*[一-龯々ヶ]+|[0-9０-９,]+)\[([^\]]*)\]')
polos = lambda t: re.sub(r'\[[^\]]*\]', '', t)
HURUF = dict(zip('ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ', 'エー ビー シー ディー イー エフ ジー エイチ アイ ジェー ケー エル エム エヌ オー ピー キュー アール エス ティー ユー ブイ ダブリュー エックス ワイ ゼット'.split()))
eja = lambda t: re.sub('[Ａ-Ｚ]', lambda m: HURUF[m[0]], t)  # ＡＴＭ diucapkan エーティーエム
def panjang(k):
    for a, b in ((r'([おこそとのほもよろごぞどぼぽょ])う', r'\1ー'), (r'([えけせてねへめれげぜでべぺ])い', r'\1ー'), (r'([うくすつぬふむゆるぐずぶぷゅ])う', r'\1ー')): k = re.sub(a, b, k)
    return k
def kata(t):
    """daftar (tulisan, bunyi hiragana, tanda baca?, kelas kata awal, kelas kata akhir)"""
    seg = []; i = 0
    for m in RUBY.finditer(t):
        if m.start() > i: seg.append((t[i:m.start()], None))
        seg.append((m.group(1), m.group(2))); i = m.end()
    if i < len(t): seg.append((t[i:], None))
    p = ''.join(s for s, _ in seg); milik = [n for n, (s, _) in enumerate(seg) for _ in s]; awal = []; a = 0
    for s, _ in seg: awal.append(a); a += len(s)
    ws = []; pos = 0
    for w in _tg(p): i = p.index(w.surface, pos); ws.append([i, i + len(w.surface), w]); pos = i + len(w.surface)
    out = []; n = 0
    while n < len(ws):
        i, j, w = ws[n]; grp = [w]
        while True:  # jangan memotong kata di tengah furigana
            si = milik[j - 1]; s, k = seg[si]; end = awal[si] + len(s)
            if k is not None and end > j and n + 1 < len(ws): n += 1; j = ws[n][1]; grp.append(ws[n][2])
            else: break
        surf = p[i:j]; rk = ''; x = i
        while x < j:
            si = milik[x]; s, k = seg[si]
            if k is not None: rk += k; x = awal[si] + len(s)
            else: e = min(j, awal[si] + len(s)); rk += p[x:e]; x = e
        rk = jaconv.kata2hira(rk); f = grp[0].feature; tunggal = len(grp) == 1 and f.pos1 == '助詞' and surf in 'はへを'
        if re.match(r'^[^\w\u3040-\u30ff\u4e00-\u9fff]+$', surf) or surf in '、。？！…「」　': out.append((surf, surf, surf, True, '記号', '記号')); n += 1; continue
        dk = jaconv.kata2hira(''.join(g.feature.kana or g.surface for g in grp)); dp = jaconv.kata2hira(''.join(g.feature.pron or g.feature.kana or g.surface for g in grp))
        ucap = {'は': 'わ', 'へ': 'え', 'を': 'お'}[surf] if tunggal else dp if dk == rk and re.match(r'^[ぁ-んー]+$', dp or '') else panjang(rk)
        out.append((surf, ucap, ucap if tunggal else rk, False, f.pos1, grp[-1].feature.pos1)); n += 1
    return out
lekat = lambda ps, p0, s, tambah: ps == '接頭辞' or p0 == '接尾辞' and ps or p0 == '助動詞' and ps in ('動詞', '助動詞') and s not in ('です', 'でし', 'だ') or p0 == '助詞' and s in ('て', 'で') and ps in ('動詞', *tambah)
TANDA = {'、': ',', '。': '.', '？': '?', '！': '!', '…': '...', '「': '"', '」': '"', '　': ' '}
def bunyi(t):
    out = ''; ps = None
    for s, pr, _, tanda, p0, p1 in kata(t):
        if tanda: out = out.rstrip(' ') + re.sub(r'\.{3,}', '...', ''.join(TANDA.get(c, '') for c in s)) + ' '; ps = None; continue
        h = ''.join(',' if ch == '、' else _c._get_single_mapping(pr[i - 1] if i else None, ch, pr[i + 1] if i + 1 < len(pr) else None) for i, ch in enumerate(pr))
        if lekat(ps, p0, s, ()): out = out.rstrip(' ')
        out += h + ' '; ps = p1
    return re.sub(r' (?=ʔ)|(?<=ʔ) ', '', re.sub(r'\s+', ' ', out).strip())

# ---------- romaji untuk kartu kata ----------
_p = 'あ a い i う u え e お o か ka き ki く ku け ke こ ko が ga ぎ gi ぐ gu げ ge ご go さ sa し shi す su せ se そ so ざ za じ ji ず zu ぜ ze ぞ zo た ta ち chi つ tsu て te と to だ da ぢ ji づ zu で de ど do な na に ni ぬ nu ね ne の no は ha ひ hi ふ fu へ he ほ ho ば ba び bi ぶ bu べ be ぼ bo ぱ pa ぴ pi ぷ pu ぺ pe ぽ po ま ma み mi む mu め me も mo や ya ゆ yu よ yo ら ra り ri る ru れ re ろ ro わ wa を o ん n きゃ kya きゅ kyu きょ kyo ぎゃ gya ぎゅ gyu ぎょ gyo しゃ sha しゅ shu しょ sho じゃ ja じゅ ju じょ jo ちゃ cha ちゅ chu ちょ cho にゃ nya にゅ nyu にょ nyo ひゃ hya ひゅ hyu ひょ hyo びゃ bya びゅ byu びょ byo ぴゃ pya ぴゅ pyu ぴょ pyo みゃ mya みゅ myu みょ myo りゃ rya りゅ ryu りょ ryo ふぁ fa ふぃ fi ふぇ fe ふぉ fo てぃ ti でぃ di うぃ wi うぇ we うぉ wo しぇ she じぇ je ちぇ che'.split(); R = dict(zip(_p[::2], _p[1::2]))
def romaji(t):
    def satu(k):
        o = ''; i = 0; dobel = False
        while i < len(k):
            c = k[i:i + 2] if k[i:i + 2] in R else k[i]
            if c == 'っ': dobel = True; i += 1; continue
            if c == 'ー': o += o[-1] if o else ''; i += 1; continue
            r = R.get(c, c)
            if dobel: r = ('t' if r.startswith('ch') else r[0]) + r; dobel = False
            if o.endswith('n') and k[i - 1] == 'ん' and r[0] in 'aiueoy': o += "'"
            o += r; i += len(c)
        return o
    g = []; ps = None
    for s, _, rk, tanda, p0, p1 in kata(t):
        if tanda: g.append(({'、': ',', '。': '.', '？': '?'}.get(s, ''), 1)); ps = None; continue
        if (lekat(ps, p0, s, ('助動詞',)) or s == 'た' and ps == '形容詞') and g: g[-1] = (g[-1][0] + rk, 0)
        else: g.append((rk, 0))
        ps = p1
    out = ''
    for k, y in g: out = out.rstrip() + k + ' ' if y else out + satu(k) + ' '
    out = unicodedata.normalize('NFKC', re.sub(r'\s+', ' ', out).strip())
    for a, b in (('konnichiha', 'konnichiwa'), ('konbanha', 'konbanwa'), ('oyasumi nasai', 'oyasuminasai'), ('miso shiru', 'misoshiru')): out = out.replace(a, b)  # tulisan yang lazim
    return out

# ---------- model suara ----------
def siapkan():
    global S, VO
    f = MODEL + '/kokoro-dur.onnx'
    if not os.path.exists(f):  # model asli ditambah satu keluaran: lama tiap bunyi, untuk memotong kata tunggal dengan rapi
        import onnx; m = onnx.load(MODEL + '/kokoro-v1.0.onnx'); m.graph.output.append(onnx.helper.make_tensor_value_info('/encoder/Clip_output_0', onnx.TensorProto.FLOAT, None)); onnx.save(m, f)
    o = ort.SessionOptions(); o.intra_op_num_threads = int(os.environ.get('TH', '2')); S = ort.InferenceSession(f, o, providers=['CPUExecutionProvider']); V = np.load(MODEL + '/voices-v1.0.bin')
    VO = {'f1': V['jf_alpha'], 'f2': V['jf_tebukuro'], 'f3': V['jf_nezumi'], 'f4': V['jf_gongitsune'], 'm1': V['jm_kumo'], 'm2': V['jm_kumo'] * .5 + V['bm_george'] * .25 + V['am_onyx'] * .25}
def sintesis(ph, suara, laju):
    ids = [VOCAB[c] for c in ph if c in VOCAB]; st = VO[suara]; st = st[len(ids)] if len(st) > len(ids) else st[-1]
    a, d = S.run(None, {'tokens': [[0, *ids, 0]], 'style': st.astype(np.float32).reshape(1, 256), 'speed': np.array([laju], dtype=np.float32)}); return a.reshape(-1).astype(np.float32), d.reshape(-1)
def rapikan(a):
    e = np.convolve(np.abs(a), np.ones(240) / 240, 'same'); i = np.where(e > .006)[0]
    if len(i): a = a[max(0, i[0] - 720):min(len(a), i[-1] + 720)]
    k = np.abs(a) > .01; a = a * (10 ** (-20 / 20) / (np.sqrt(np.mean(a[k] ** 2) + 1e-9) if k.any() else 1)); p = np.max(np.abs(a)); a = a * .95 / p if p > .95 else a.copy(); n = int(.006 * SR); a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n); return a.astype(np.float32)
kalimat = lambda t, v, laju: rapikan(sintesis(bunyi(t), v, laju)[0])
def tunggal(t, v, laju, pre='hai. ', post='. hai.', sisa=.35):
    """satu kata diucapkan di antara dua "hai", lalu dipotong, supaya nadanya wajar"""
    ph = bunyi(t).strip(' .'); a, d = sintesis(pre + ph + post, v, laju); cum = np.concatenate([[0], np.cumsum(d)]) * (len(a) / d.sum()); n0 = sum(c in VOCAB for c in pre); n1 = n0 + sum(c in VOCAB for c in ph)
    s, e, pe = int(cum[n0]), int(cum[n1 + 1]), int(cum[min(n1 + 3, len(cum) - 1)]); return rapikan(a[s:e + int((pe - e) * sisa)])

# ---------- pemeriksa: hasil ucapan didengar lagi oleh pengenal suara ----------
_sv = None
def dengar(a):
    global _sv
    if _sv is None:
        import sherpa_onnx; d = MODEL + '/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17/'; _sv = sherpa_onnx.OfflineRecognizer.from_sense_voice(model=d + 'model.int8.onnx', tokens=d + 'tokens.txt', num_threads=2, use_itn=False, language='ja')
    import scipy.signal as ss; s = _sv.create_stream(); s.accept_waveform(16000, ss.resample_poly(np.concatenate([np.zeros(4800), a, np.zeros(4800)]), 2, 3).astype(np.float32)); _sv.decode_stream(s); return s.result.text
def nilai(t, a):
    import pyopenjtalk; h = dengar(a); hira = lambda x: re.sub(r'[^ぁ-んー]', '', x).replace('づ', 'ず').replace('ぢ', 'じ')
    mau = hira(''.join(u for _, u, _, tanda, *_ in kata(t) if not tanda)); dapat = hira(panjang(hira(jaconv.kata2hira(pyopenjtalk.g2p(unicodedata.normalize('NFKC', h), kana=True) or '')))); return difflib.SequenceMatcher(None, mau, dapat).ratio(), h
def terbaik(t, v, luas=False):
    t = eja(t.rstrip('、')); satu = not re.search(r'[。？！…]', t); calon = None
    if satu: pilihan = [(x, l, a, b, f) for x in ('f2', 'f1', 'f4', 'f3') for l in (.76, .84, .7, .92) for a, b in (('hai. ', '. hai.'), ('eːto, ', '. hai.')) for f in (.6, .35)] if luas else [('f2', .78), ('f2', .85), ('f1', .8)]
    else: pilihan = [(x, l) for x in ((v, 'f2', 'f1', 'm1') if luas else (v,)) for l in ((.84, .9, .78, .96) if luas else (.88, .82, .94))]
    for q in pilihan:
        a = tunggal(t, *q) if satu else kalimat(t, *q); n, h = nilai(t, a); n -= .02 * luas * (q[0] != ('f2' if satu else v))
        if calon is None or n > calon[0]: calon = (n, h, a)
        if n >= (.97 if luas else .86 if satu else .8): break
    return calon
def bel():
    t = np.arange(int(1.1 * SR)) / SR; a = np.zeros(int(1.7 * SR))
    for f, o in ((880, 0), (698.5, .55)): s = np.sin(2 * np.pi * f * t) * np.exp(-3.2 * t) + .3 * np.sin(4 * np.pi * f * t) * np.exp(-5 * t); i = int(o * SR); a[i:i + len(s)] += s
    return (a * .16).astype(np.float32)
def mp3(x, ke): w = ke[:-4] + '.wav'; sf.write(w, x, SR); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '48k', ke], check=True)

def journey(n, ulang=(), periksa=False):
    P = json.loads(subprocess.run(['node', D + '/kemas.mjs', 'klip', str(n)], capture_output=True, text=True, check=True).stdout); K = f'{KERJA}/{n}'; os.makedirs(K, exist_ok=True); KE = f'{SITUS}/journey/{n}'; ulang = set(ulang); t0 = time.time(); ragu = []
    simpan = K + '/klip.npz'; lama = dict(np.load(simpan)) if os.path.exists(simpan) else {}; baru = {}
    def ambil(kunci, t, v):  # klip yang teksnya tidak berubah tidak dibuat ulang
        id_ = f'{kunci}|{v}|{t}'
        if id_ in lama and kunci not in ulang:
            a = lama[id_]
            if periksa: s, h = nilai(eja(t.rstrip('、')), a); s < .8 and ragu.append((kunci, polos(t), h, round(s, 2)))
        else:
            s, h, a = terbaik(t, v, kunci in ulang)
            if s < .8 or kunci in ulang: ragu.append((kunci, polos(t), h, round(float(s), 2)))
        baru[id_] = a; return a
    jeda = np.zeros(int(.18 * SR), np.float32); AU = {}; RO = {}
    for i, (nama, klip) in enumerate([*(('m-' + m['k'], m['klip']) for m in P['materi']), ('k', P['kanji'])]):
        acc = [jeda]; pos = len(jeda); m = {}
        for id_, t, jenis in klip: a = ambil(f'{nama}/{id_}', t, {'x': ('m1', 'f1')[i % 2], 'p': 'f3'}.get(jenis, 'f2')); m[id_] = [round(pos / SR, 3), round((pos + len(a)) / SR, 3)]; acc += [a, jeda]; pos += len(a) + len(jeda)
        mp3(np.concatenate(acc), f'{K}/{nama}.mp3'); os.replace(f'{K}/{nama}.mp3', f'{KE}/{nama}.mp3'); AU[f'{n}/{nama}'] = m; print(n, nama, f'{pos / SR:.0f} dtk suara, {time.time() - t0:.0f} dtk', flush=True)
        for id_, t, _ in klip:
            if nama == 'k': RO[id_] = romaji(t)
            elif id_[0] == 'w': RO[f'{nama[2:]}:{id_[2:]}'] = romaji(t)
    RO.update(P.get('romaji') or {}); pj = []; gab = b''
    for i, s in enumerate(P['cho']):
        acc = [np.zeros(int(.25 * SR), np.float32)]
        for j, (v, t) in enumerate(s): acc += [*([bel()] if v == 'f4' else []), ambil(f'c/{i + 1}/{j}' if f'c/{i + 1}' not in ulang else f'c/{i + 1}', t, v), np.zeros(int(.55 * SR), np.float32)]
        mp3(np.concatenate(acc), f'{K}/c.mp3'); b = open(f'{K}/c.mp3', 'rb').read(); pj.append(len(b)); gab += b
    open(KE + '/choukai.mp3', 'wb').write(gab); np.savez(simpan, **baru); J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    open(KE + '/bunyi.js', 'w', encoding='utf-8').write(f'/* Journey {n}: dibuat otomatis oleh pembuat/suara.py. Waktu tiap klip (detik), romaji, dan panjang tiap dialog di choukai.mp3 (byte) */\nObject.assign(AUDIO, {J(AU)});\nROMAJI[{n}] = {J(RO)};\nCHOUKAI[{n}] = {J(pj)};\n')
    print(f'Journey {n} selesai, {time.time() - t0:.0f} dtk. Perlu didengar: {len(ragu)}'); [print('  ', *r, sep=' | ') for r in ragu]
if __name__ == '__main__':
    a = sys.argv[1:]; u = a[a.index('--ulang') + 1:] if '--ulang' in a else []; siapkan()
    for n in [int(x) for x in a[:len(a) - len(u)] if x.isdigit()]: journey(n, u, '--periksa' in a)
