/* Journey 2: Aozora. Diacak dari Pelajaran 14, 8, 6, 3, 12, 10. */
J[2] = {
  n: 2, kana: 'あおぞら', nama: '青空', romaji: 'Aozora', waktu: 'siang', arti: 'langit biru', warna: '#1F8FCB',
  materi: [
    { k: 'kota', L: 14, jenis: 'Tempat', judul: 'Jalan-jalan di kota', jp: '町[まち]を歩[ある]く', alat: 'posisi',
      w: [
        ['konbini', 'コンビニ', 'minimarket', 'コンビニは24時間[にじゅうよじかん]営業[えいぎょう]です。', 'Minimarketnya buka 24 jam.'],
        ['ginkou', '銀行[ぎんこう]', 'bank', 'この近[ちか]くに、銀行[ぎんこう]はありますか？', 'Apakah di dekat sini ada bank?'],
        ['kouen', '公園[こうえん]', 'taman', 'きれいな公園[こうえん]ですね。', 'Tamannya indah, ya.'],
        ['otera', 'お寺[てら]', 'kuil Buddha', '古[ふる]いお寺[てら]がありますね。', 'Ada kuil tua, ya.'],
        ['biru', 'ビル', 'gedung', '高[たか]いビルですね。', 'Gedungnya tinggi, ya.'],
        ['shoutengai', '商店街[しょうてんがい]', 'kawasan pertokoan', '商店街[しょうてんがい]は、とてもにぎやかです。', 'Kawasan pertokoannya sangat ramai.'],
        ['kawa', '川[かわ]', 'sungai', 'これは有名[ゆうめい]な川[かわ]です。', 'Ini sungai yang terkenal.'],
        ['jihanki', '自動販売機[じどうはんばいき]', 'mesin penjual otomatis', '飲[の]み物[もの]の自動販売機[じどうはんばいき]は、あちらです。', 'Mesin penjual minuman ada di sebelah sana.'],
        ['rokkaa', 'コインロッカー', 'loker koin', 'コインロッカーは、駅[えき]の中[なか]にあります。', 'Loker koin ada di dalam stasiun.'],
        ['byouin', '病院[びょういん]', 'rumah sakit', '病院[びょういん]は、銀行[ぎんこう]の横[よこ]です。', 'Rumah sakitnya di samping bank.']
      ],
      pola: [
        { p: 'この近くに、N はありますか？', a: 'apakah di dekat sini ada …?', c: [['この近[ちか]くに、病院[びょういん]はありますか？', 'Apakah di dekat sini ada rumah sakit?'], ['ええ、この先[さき]です。', 'Ada, di depan sana.']], n: '' },
        { p: 'N の〔posisi〕にいます', a: 'saya ada di … (depan, belakang, samping, dalam)', c: [['今[いま]、銀行[ぎんこう]の前[まえ]にいます。', 'Sekarang saya di depan bank.'], ['コンビニの中[なか]です。', 'Di dalam minimarket.']], n: 'Benda acuan disebut dulu, baru posisinya: 駅の前 = depan stasiun.' },
        { p: 'イA-い N ／ ナA-な N', a: 'kata sifat + benda', c: [['高[たか]いビルですね。', 'Gedungnya tinggi, ya.'], ['にぎやかな通[とお]りですね。', 'Jalannya ramai, ya.']], n: 'Kata sifat-na memakai な sebelum benda: 静かな公園, 有名な川.' }
      ],
      tips: 'Tempat sampah umum jarang ada di jalanan Jepang. Orang biasa membawa pulang sampahnya atau membuangnya di konbini tempat membeli.' },
    { k: 'kantor', L: 8, jenis: 'Tempat', judul: 'Gedung kantor', jp: '会社[かいしゃ]の部屋[へや]',
      w: [
        ['jimushitsu', '事務室[じむしつ]', 'ruang tata usaha', '事務室[じむしつ]に来[き]てください。', 'Tolong datang ke ruang tata usaha.'],
        ['kaigishitsu', '会議室[かいぎしつ]', 'ruang rapat', '会議室[かいぎしつ]で打[う]ち合[あ]わせをします。', 'Kami rapat di ruang rapat.'],
        ['kyuutoushitsu', '給湯室[きゅうとうしつ]', 'pantry', '給湯室[きゅうとうしつ]でお茶[ちゃ]をいれます。', 'Menyeduh teh di pantry.'],
        ['shokudou', '食堂[しょくどう]', 'kantin', '田中[たなか]さんは、食堂[しょくどう]にいます。', 'Pak Tanaka ada di kantin.'],
        ['kouishitsu', '更衣室[こういしつ]', 'ruang ganti', '更衣室[こういしつ]で着替[きが]えます。', 'Berganti baju di ruang ganti.'],
        ['souko', '倉庫[そうこ]', 'gudang', '箱[はこ]は、倉庫[そうこ]にあります。', 'Kardusnya ada di gudang.'],
        ['kitsuenjo', '喫煙所[きつえんじょ]', 'area merokok', '喫煙所[きつえんじょ]は、外[そと]にあります。', 'Area merokok ada di luar.'],
        ['ue', '上[うえ]', 'atas', '電話[でんわ]は、机[つくえ]の上[うえ]にあります。', 'Teleponnya ada di atas meja.'],
        ['naka', '中[なか]', 'dalam', 'のりは、箱[はこ]の中[なか]です。', 'Lemnya di dalam kotak.'],
        ['shita', '下[した]', 'bawah', 'ごみ箱[ばこ]は、机[つくえ]の下[した]です。', 'Tempat sampahnya di bawah meja.']
      ],
      pola: [
        { p: '〔orang〕は〔tempat〕にいます', a: '(orang) ada di …', c: [['サリさんは、会議室[かいぎしつ]にいます。', 'Sari ada di ruang rapat.'], ['ブディさんは、いませんね。', 'Budi tidak ada, ya.']], n: 'Orang dan hewan memakai います. Benda memakai あります.' },
        { p: '〔benda〕は N の〔posisi〕にあります', a: '(benda) ada di …', c: [['はさみは、机[つくえ]の上[うえ]にあります。', 'Guntingnya ada di atas meja.']], n: '' },
        { p: '〔tempat〕で V-ます', a: 'melakukan sesuatu di …', c: [['ここで着替[きが]えます。', 'Berganti baju di sini.']], n: 'Tempat kegiatan memakai で. Tempat berada memakai に.' }
      ],
      tips: 'Banyak perusahaan Jepang mewajibkan karyawan berganti seragam dan sepatu di 更衣室 sebelum mulai bekerja.' },
    { k: 'restoran', L: 6, jenis: 'Makanan', judul: 'Pesan makanan', jp: '注文[ちゅうもん]', alat: 'hitung',
      w: [
        ['menyuu', 'メニュー', 'menu', 'すみません。メニュー、ありますか？', 'Permisi, ada menu?'],
        ['karaage', '唐揚[からあ]げ', 'ayam goreng Jepang', '唐揚[からあ]げ、2[ふた]つください。', 'Minta dua porsi ayam goreng.'],
        ['yakitori', '焼[や]き鳥[とり]', 'sate ayam Jepang', '私[わたし]は、焼[や]き鳥[とり]にします。', 'Saya pilih sate ayam.'],
        ['edamame', '枝豆[えだまめ]', 'edamame', 'あと、枝豆[えだまめ]、お願[ねが]いします。', 'Tambah edamame juga.'],
        ['sashimi', '刺身[さしみ]', 'irisan ikan mentah', '刺身[さしみ]、どうですか？', 'Sashiminya bagaimana?'],
        ['uuroncha', 'ウーロン茶[ちゃ]', 'teh oolong', 'ウーロン茶[ちゃ]、4[よっ]つお願[ねが]いします。', 'Minta teh oolong empat.'],
        ['omizu', 'お水[みず]', 'air putih', 'すみません。お水[みず]、ください。', 'Permisi, minta air putih.'],
        ['torizara', '取[と]り皿[ざら]', 'piring kecil', '取[と]り皿[ざら]、ありますか？', 'Ada piring kecil?'],
        ['ohashi', 'おはし', 'sumpit', 'おはし、もう1[ひと]つください。', 'Minta sumpit satu lagi.'],
        ['oshibori', 'おしぼり', 'handuk basah', 'おしぼり、どうぞ。', 'Silakan, handuk basahnya.']
      ],
      pola: [
        { p: 'N、〔jumlah〕ください ／ お願いします', a: 'minta … sebanyak …', c: [['焼[や]き鳥[とり]、3[みっ]つください。', 'Minta sate tiga.'], ['ウーロン茶[ちゃ]2[ふた]つと、お水[みず]1[ひと]つ、お願[ねが]いします。', 'Minta teh oolong dua dan air satu.']], n: 'Jumlah diletakkan sesudah nama benda.' },
        { p: 'N にします', a: 'saya pilih …', c: [['何[なに]にしますか？', 'Mau pilih apa?'], ['私[わたし]は、刺身[さしみ]にします。', 'Saya pilih sashimi.']], n: '' }
      ],
      tips: 'おしぼり (handuk basah) dan air putih biasanya gratis di restoran Jepang. おしぼり dipakai untuk mengelap tangan.' },
    { k: 'formulir', L: 3, jenis: 'Orang', judul: 'Kenalan dan formulir', jp: 'はじめまして',
      w: [
        ['hajimemashite', 'はじめまして', 'salam kenal', 'はじめまして。サリです。', 'Salam kenal. Saya Sari.'],
        ['tomodachi', '友[とも]だち', 'teman', 'ブディさんと私[わたし]は、友[とも]だちです。', 'Budi dan saya berteman.'],
        ['kuni', '国[くに]', 'negara', 'お国[くに]は、どちらですか？', 'Dari negara mana?'],
        ['shusshin', '出身[しゅっしん]', 'daerah asal', 'ご出身[しゅっしん]は？', 'Asalnya dari mana?'],
        ['kaisha', '会社[かいしゃ]', 'perusahaan', '田中[たなか]さんと、同[おな]じ会社[かいしゃ]です。', 'Saya satu perusahaan dengan Pak Tanaka.'],
        ['namae', '名前[なまえ]', 'nama', 'お名前[なまえ]は？', 'Siapa namanya?'],
        ['kokuseki', '国籍[こくせき]', 'kewarganegaraan', '国籍[こくせき]は、インドネシアです。', 'Kewarganegaraan saya Indonesia.'],
        ['seinengappi', '生年月日[せいねんがっぴ]', 'tanggal lahir', '生年月日[せいねんがっぴ]を書[か]いてください。', 'Tolong tulis tanggal lahirnya.'],
        ['juusho', '住所[じゅうしょ]', 'alamat', 'ここに、住所[じゅうしょ]を書[か]いてください。', 'Tolong tulis alamat di sini.'],
        ['denwabangou', '電話番号[でんわばんごう]', 'nomor telepon', '電話番号[でんわばんごう]は、何番[なんばん]ですか？', 'Berapa nomor teleponnya?']
      ],
      pola: [
        { p: '〔tempat〕から来ました', a: 'saya berasal dari …', c: [['インドネシアから来[き]ました。', 'Saya dari Indonesia.'], ['バンドンから来[き]ました。', 'Saya dari Bandung.']], n: '' },
        { p: 'N も', a: '… juga', c: [['ブディさんも、インドネシアからですか？', 'Budi juga dari Indonesia?'], ['はい、私[わたし]もです。', 'Ya, saya juga.']], n: 'も menggantikan は.' },
        { p: 'N じゃないです', a: 'bukan …', c: [['ベトナムじゃないです。インドネシアです。', 'Bukan Vietnam. Indonesia.']], n: '' }
      ],
      tips: 'Tambahkan さん pada nama orang lain, tetapi jangan pada namamu sendiri: サリです, bukan サリさんです.' },
    { k: 'kalender', L: 12, jenis: 'Waktu', judul: 'Kalender dan ajakan', jp: 'いっしょに行[い]きませんか？', alat: 'tanggal',
      w: [
        ['kyou', '今日[きょう]', 'hari ini', '今日[きょう]は、水曜日[すいようび]です。', 'Hari ini hari Rabu.'],
        ['ashita', '明日[あした]', 'besok', '明日[あした]の夜[よる]、映画[えいが]に行[い]きませんか？', 'Besok malam mau nonton film?'],
        ['asatte', 'あさって', 'lusa', 'あさっては、休[やす]みです。', 'Lusa libur.'],
        ['konshuu', '今週[こんしゅう]', 'minggu ini', '今週[こんしゅう]の土曜日[どようび]は、だいじょうぶです。', 'Sabtu minggu ini saya bisa.'],
        ['raishuu', '来週[らいしゅう]', 'minggu depan', '来週[らいしゅう]、パーティーがあります。', 'Minggu depan ada pesta.'],
        ['natsumatsuri', '夏祭[なつまつ]り', 'festival musim panas', '夏祭[なつまつ]り、楽[たの]しみですね。', 'Saya tidak sabar menunggu festival musim panas.'],
        ['yakiniku', '焼肉[やきにく]', 'daging bakar', '焼肉[やきにく]を食[た]べに行[い]きましょう。', 'Ayo pergi makan daging bakar.'],
        ['eiga', '映画[えいが]', 'film', 'いっしょに映画[えいが]を見[み]ませんか？', 'Mau nonton film bersama?'],
        ['baabekyuu', 'バーベキュー', 'barbeku', '公園[こうえん]で、バーベキューがあります。', 'Ada barbeku di taman.'],
        ['haikingu', 'ハイキング', 'mendaki santai', '日曜日[にちようび]に、ハイキングに行[い]きます。', 'Hari Minggu saya pergi mendaki.']
      ],
      pola: [
        { p: 'いっしょに V-ませんか？', a: 'maukah bersama …?', c: [['いっしょに行[い]きませんか？', 'Mau pergi bersama?'], ['いいですね。行[い]きましょう。', 'Boleh. Ayo pergi.']], n: 'Menolak dengan halus: すみません。土曜日はちょっと……。' },
        { p: '〔waktu〕に〔tempat〕で〔acara〕があります', a: 'ada (acara) pada … di …', c: [['土曜日[どようび]に、公園[こうえん]で夏祭[なつまつ]りがあります。', 'Hari Sabtu ada festival musim panas di taman.']], n: 'Tempat acara memakai で, bukan に.' },
        { p: 'V-に行きます', a: 'pergi untuk …', c: [['映画[えいが]を見[み]に行[い]きます。', 'Pergi menonton film.']], n: '' }
      ],
      tips: 'Kalimat ajakan sering tidak ditolak langsung. Kalau mendengar 〜はちょっと……, artinya “tidak bisa”.' },
    { k: 'kerja', L: 10, jenis: 'Kegiatan', judul: 'Instruksi di tempat kerja', jp: '手伝[てつだ]ってください',
      w: [
        ['oite', '置[お]いてください', 'tolong taruh', '箱[はこ]を、ここに置[お]いてください。', 'Tolong taruh kardusnya di sini.'],
        ['totte', '取[と]ってください', 'tolong ambilkan', 'その箱[はこ]、取[と]ってください。', 'Tolong ambilkan kardus itu.'],
        ['narabete', '並[なら]べてください', 'tolong jejerkan', 'いすを10個[じゅっこ]、並[なら]べてください。', 'Tolong jejerkan 10 kursi.'],
        ['katazukete', '片付[かたづ]けてください', 'tolong rapikan', 'この部屋[へや]、片付[かたづ]けてください。', 'Tolong rapikan ruangan ini.'],
        ['sutete', '捨[す]ててください', 'tolong buang', 'ごみを捨[す]ててください。', 'Tolong buang sampahnya.'],
        ['mottekite', '持[も]って来[き]てください', 'tolong bawa ke sini', 'お水[みず]を持[も]って来[き]てください。', 'Tolong bawa air ke sini.'],
        ['motteitte', '持[も]って行[い]ってください', 'tolong bawa ke sana', 'これ、倉庫[そうこ]に持[も]って行[い]ってください。', 'Tolong bawa ini ke gudang.'],
        ['shimete', '閉[し]めてください', 'tolong tutup', '窓[まど]を閉[し]めてください。', 'Tolong tutup jendelanya.'],
        ['tetsudatte', '手伝[てつだ]ってください', 'tolong bantu', 'すみません、手伝[てつだ]ってください。', 'Maaf, tolong bantu saya.']
      ],
      pola: [
        { p: 'V-てください', a: 'tolong …', c: [['ドアを閉[し]めてください。', 'Tolong tutup pintunya.'], ['ちょっと来[き]てください。', 'Tolong ke sini sebentar.']], n: 'Kepada teman atau bawahan sering dipendekkan: 閉めて。' },
        { p: 'V-てくれる？', a: 'bisa tolong …? (akrab)', c: [['窓[まど]、閉[し]めてくれる？', 'Bisa tutup jendelanya?']], n: 'Jawab dengan はい、わかりました。' },
        { p: '〔angka〕ですね', a: 'mengulang untuk memastikan', c: [['Ａ：いす、8[やっ]つお願[ねが]いします。', 'A: Kursi delapan, tolong.'], ['Ｂ：はい、8[やっ]つですね。', 'B: Baik, delapan ya.']], n: 'Kebiasaan penting di tempat kerja Jepang supaya tidak salah.' }
      ],
      tips: '持って来て = bawa ke arah pembicara. 持って行って = bawa menjauh dari pembicara.' }
  ],
  kanji: [['上[うえ]', 'atas'], ['下[した]', 'bawah'], ['中[なか]', 'dalam'], ['前[まえ]', 'depan'], ['後[うし]ろ', 'belakang'], ['横[よこ]', 'samping'], ['大[おお]きい', 'besar'], ['小[ちい]さい', 'kecil'], ['高[たか]い', 'tinggi, mahal'], ['名前[なまえ]', 'nama'], ['国[くに]', 'negara'], ['会社[かいしゃ]', 'perusahaan'], ['今日[きょう]', 'hari ini'], ['今週[こんしゅう]', 'minggu ini'], ['肉[にく]', 'daging'], ['魚[さかな]', 'ikan']],

  cho: [
    { m: 'kota', q: 'Apa yang dicari Sari?', s: [['f1', 'すみません。この近[ちか]くに、銀行[ぎんこう]はありますか？'], ['m2', '銀行[ぎんこう]ですか？ええ、この先[さき]です。コンビニの横[よこ]にあります。'], ['f1', 'ありがとうございます。']], a: ['ginkou', 'konbini', 'byouin', 'kouen'], x: 'Sari mencari 銀行 (bank). コンビニ hanya disebut sebagai patokan.' },
    { m: 'kota', q: 'Budi sekarang di mana?', s: [['f2', 'もしもし、ブディさん。今[いま]、どこですか？'], ['m1', '今[いま]、駅[えき]の前[まえ]にいます。'], ['f2', '駅[えき]の中[なか]ですか？'], ['m1', 'いえ、前[まえ]です。']], a: ['Di depan stasiun', 'Di dalam stasiun', 'Di belakang stasiun', 'Di samping stasiun'], x: 'Budi menegaskan いえ、前です: bukan di dalam (中), tetapi di depan (前).' },
    { m: 'kota', q: 'Mereka sedang melihat apa?', s: [['m1', 'わあ、古[ふる]いですね。'], ['f1', 'ええ。有名[ゆうめい]なお寺[てら]ですよ。'], ['m1', '静[しず]かですね。いいところですね。']], a: ['otera', 'biru', 'shoutengai', 'kawa'], x: '有名なお寺 = kuil Buddha yang terkenal, tua (古い) dan tenang (静か).' },
    { m: 'kantor', q: 'Pak Tanaka ada di mana?', s: [['f1', 'すみません。田中[たなか]さんは、どこにいますか？'], ['m2', '田中[たなか]さん？会議室[かいぎしつ]には、いませんね。たぶん、食堂[しょくどう]です。'], ['f1', 'わかりました。ありがとうございます。']], a: ['shokudou', 'kaigishitsu', 'souko', 'jimushitsu'], x: '会議室にはいません = tidak ada di ruang rapat. たぶん、食堂です = mungkin di kantin.' },
    { m: 'kantor', q: 'Di mana lemnya?', s: [['m1', 'あのう、のりは、どこにありますか？'], ['f2', '机[つくえ]の上[うえ]です。'], ['m1', '上[うえ]？ありませんね。'], ['f2', 'あ、すみません。箱[はこ]の中[なか]です。']], a: ['Di dalam kotak', 'Di atas meja', 'Di bawah meja', 'Di samping kotak'], x: 'Jawaban pertama (机の上) dibetulkan menjadi 箱の中 (di dalam kotak).' },
    { m: 'kantor', q: 'Ruangan ini dipakai untuk apa?', s: [['m2', 'ここは、給湯室[きゅうとうしつ]です。'], ['f1', 'きゅうとうしつ？'], ['m2', 'はい。ここで、お茶[ちゃ]をいれます。']], a: ['Menyeduh teh', 'Berganti baju', 'Rapat', 'Menyimpan barang'], x: 'ここでお茶をいれます = menyeduh teh di sini.' },
    { m: 'restoran', q: 'Apa yang dipesan?', s: [['f2', 'いらっしゃいませ。'], ['m1', 'えーと、焼[や]き鳥[とり]と、枝豆[えだまめ]、お願[ねが]いします。'], ['f2', '唐揚[からあ]げは、どうですか？'], ['m1', '唐揚[からあ]げは、だいじょうぶです。']], a: ['yakitori+edamame', 'yakitori+karaage', 'edamame+karaage', 'sashimi+edamame'], x: '唐揚げは、だいじょうぶです di sini berarti “tidak usah, terima kasih”.' },
    { m: 'restoran', q: 'Berapa teh oolong yang dipesan?', s: [['f1', 'すみません。ウーロン茶[ちゃ]、3[みっ]つお願[ねが]いします。'], ['m2', '3[みっ]つですね。'], ['f1', 'あ、すみません。4[よっ]つ、お願[ねが]いします。'], ['m2', 'はい、4[よっ]つ。']], a: ['4 gelas', '3 gelas', '7 gelas', '8 gelas'], x: 'Pesanan diubah dari みっつ (3) menjadi よっつ (4). Hati-hati, やっつ = 8.' },
    { m: 'formulir', q: 'Dari mana asal Ana?', s: [['m1', 'はじめまして。ブディです。インドネシアから来[き]ました。'], ['f3', 'はじめまして。アナです。'], ['m1', 'アナさんも、インドネシアからですか？'], ['f3', 'いいえ、インドネシアじゃないです。ブラジルから来[き]ました。']], a: ['Brasil', 'Indonesia', 'Vietnam', 'Filipina'], x: 'インドネシアじゃないです = bukan Indonesia. ブラジルから来ました = dari Brasil.' },
    { m: 'formulir', q: 'Bagian mana yang harus diisi?', s: [['f2', 'すみません。ここに、住所[じゅうしょ]を書[か]いてください。'], ['m1', 'じゅうしょ？'], ['f2', 'ええ。どこに住[す]んでいますか？'], ['m1', 'あ、わかりました。']], a: ['住所[じゅうしょ]', '名前[なまえ]', '国籍[こくせき]', '電話番号[でんわばんごう]'], x: '住所 = alamat. Petunjuknya: どこに住んでいますか (tinggal di mana).' },
    { m: 'kalender', q: 'Kapan festival musim panasnya?', s: [['f1', 'ブディさん、夏祭[なつまつ]りに行[い]きますか？'], ['m1', 'いつですか？今週[こんしゅう]ですか？'], ['f1', 'いえ、来週[らいしゅう]の土曜日[どようび]です。'], ['m1', '行[い]きます！楽[たの]しみですね。']], a: ['Sabtu minggu depan', 'Sabtu minggu ini', 'Besok', 'Minggu depan hari Minggu'], x: '来週の土曜日 = Sabtu minggu depan.' },
    { m: 'kalender', q: 'Apa jawaban Sari atas ajakan itu?', s: [['m2', 'サリさん、明日[あした]の夜[よる]、焼肉[やきにく]を食[た]べに行[い]きませんか？'], ['f1', '明日[あした]ですか？すみません。明日[あした]は、ちょっと……。'], ['m2', 'そうですか。じゃあ、また今度[こんど]。']], a: ['Tidak bisa', 'Mau ikut', 'Belum tahu', 'Akan datang terlambat'], x: '明日はちょっと…… adalah penolakan halus. また今度 = lain kali.' },
    { m: 'kalender', q: 'Apa yang akan mereka lakukan hari Minggu?', s: [['f2', '日曜日[にちようび]、何[なに]をしますか？'], ['m1', 'みんなで、ハイキングに行[い]きます。いっしょに行[い]きませんか？'], ['f2', 'いいですね。行[い]きましょう！']], a: ['haikingu', 'baabekyuu', 'eiga', 'yakiniku'], x: 'ハイキングに行きます = pergi mendaki.' },
    { m: 'kerja', q: 'Apa yang harus dilakukan?', s: [['m2', 'ブディさん、これ、倉庫[そうこ]に持[も]って行[い]ってください。'], ['m1', '倉庫[そうこ]ですね。はい、わかりました。']], a: ['motteitte', 'mottekite', 'sutete', 'narabete'], x: '持って行ってください = tolong bawa ke sana, yaitu ke gudang.' },
    { m: 'kerja', q: 'Apa yang diminta?', s: [['f2', 'サリさん、寒[さむ]いですね。窓[まど]、閉[し]めてくれる？'], ['f1', 'はい、わかりました。']], a: ['shimete', 'katazukete', 'totte', 'oite'], x: '窓を閉める = menutup jendela. 〜てくれる？ adalah permintaan akrab.' }
  ],

  dok: [
    { t: 'isi', m: 'kota', j: '今[いま]、銀行[ぎんこう]の前[まえ]＿います。', i: 'Sekarang saya ada di depan bank.', a: ['に', 'で', 'を', 'へ'], x: 'Tempat berada (います) memakai に.' },
    { t: 'isi', m: 'kota', j: '＿公園[こうえん]ですね。', i: 'Tamannya tenang, ya.', a: ['静[しず]かな', '静[しず]かい', '静[しず]か', '静[しず]かの'], x: '静か adalah kata sifat-na, jadi 静かな + 公園.' },
    { t: 'isi', m: 'kota', j: 'この近[ちか]くに、病院[びょういん]は＿か？', i: 'Apakah di dekat sini ada rumah sakit?', a: ['あります', 'います', 'します', 'いきます'], x: 'Gedung adalah benda, jadi memakai あります.' },
    { t: 'isi', m: 'kantor', j: '田中[たなか]さんは、会議室[かいぎしつ]に＿。', i: 'Pak Tanaka ada di ruang rapat.', a: ['います', 'あります', 'です', 'します'], x: 'Orang memakai います.' },
    { t: 'isi', m: 'kantor', j: '更衣室[こういしつ]＿着替[きが]えます。', i: 'Saya berganti baju di ruang ganti.', a: ['で', 'に', 'を', 'が'], x: 'Tempat melakukan kegiatan memakai で.' },
    { t: 'gambar', m: 'kantor', g: 'gomibako', j: 'ごみ箱[ばこ]は、机[つくえ]の＿です。', i: 'Tempat sampahnya di bawah meja.', a: ['下[した]', '上[うえ]', '中[なか]', '横[よこ]'], x: 'Bawah = 下 (した).' },
    { t: 'isi', m: 'restoran', j: '私[わたし]は、焼[や]き鳥[とり]＿します。', i: 'Saya pilih sate ayam.', a: ['に', 'を', 'で', 'が'], x: 'N にします = memilih N.' },
    { t: 'isi', m: 'restoran', j: 'すみません。取[と]り皿[ざら]、＿ください。', i: 'Permisi, minta piring kecil dua.', a: ['2[ふた]つ', '2階[にかい]', '2時[にじ]', '2日[ふつか]'], x: 'Menghitung benda: ふたつ. 2日 (ふつか) = tanggal 2.' },
    { t: 'isi', m: 'formulir', j: 'はじめまして。サリです。インドネシア＿来[き]ました。', i: 'Salam kenal. Saya Sari. Saya dari Indonesia.', a: ['から', 'まで', 'へ', 'を'], x: '〔asal〕から来ました = berasal dari.' },
    { t: 'isi', m: 'formulir', j: 'Ａ：私[わたし]は、インドネシアから来[き]ました。\nＢ：私[わたし]＿インドネシアです。', i: 'B juga dari Indonesia.', a: ['も', 'は', 'が', 'の'], x: 'も = juga.' },
    { t: 'isi', m: 'kalender', j: '土曜日[どようび]に、公園[こうえん]＿夏祭[なつまつ]りがあります。', i: 'Hari Sabtu ada festival musim panas di taman.', a: ['で', 'に', 'へ', 'を'], x: 'Tempat berlangsungnya acara memakai で.' },
    { t: 'isi', m: 'kalender', j: 'いっしょに映画[えいが]を＿行[い]きませんか？', i: 'Mau pergi menonton film bersama?', a: ['見[み]に', '見[み]て', '見[み]ます', '見[み]ました'], x: 'V-に行きます = pergi untuk: 見に行きます.' },
    { t: 'isi', m: 'kerja', j: 'すみません。ごみを＿ください。', i: 'Tolong buang sampahnya.', a: ['捨[す]てて', '捨[す]てます', '捨[す]てる', '捨[す]てた'], x: 'Permintaan: V-てください → 捨ててください.' },
    { t: 'baca', m: 'kantor', j: '会社', i: 'Bagaimana cara membaca kanji ini?', a: ['かいしゃ', 'がいしゃ', 'かいさ', 'しゃかい'], x: '会社 = かいしゃ (perusahaan).' },
    { t: 'baca', m: 'kota', j: '後ろ', i: 'Apa arti kata ini?', a: ['Belakang', 'Depan', 'Samping', 'Dalam'], x: '後ろ (うしろ) = belakang. 前 = depan, 横 = samping, 中 = dalam.' },
    { t: 'susun', m: 'kerja', i: 'Tolong taruh kardus ini di gudang.', a: ['この箱[はこ]を、', '倉庫[そうこ]に', '置[お]いて', 'ください。'], o: [[1, 0, 2, 3]], x: 'Benda + を + tempat + に + 置いてください.' },
    { t: 'bacaan', m: 'kota', r: ['tanda', 'biru', 'さくら銀行[ぎんこう]', ['月[げつ]〜金[きん]　9:00〜15:00', '土[ど]・日[にち]　休[やす]み']], i: 'Kapan kamu bisa ke bank ini?', a: ['Rabu jam 10.00', 'Rabu jam 16.00', 'Sabtu jam 10.00', 'Minggu jam 14.00'], x: '月〜金 = Senin sampai Jumat, 9:00–15:00. Sabtu dan Minggu libur.' },
    { t: 'bacaan', m: 'kantor', r: ['whiteboard', '1月[いちがつ]15日[じゅうごにち]', [['田中[たなか]', '在[ざい]', ''], ['木村[きむら]', '外出[がいしゅつ]', '10:00〜13:00'], ['ブディ', '在[ざい]', ''], ['サリ', '休[やす]み', '']]], i: 'Sekarang jam 11. Siapa yang ada di kantor?', a: ['Tanaka dan Budi', 'Kimura dan Sari', 'Tanaka dan Kimura', 'Hanya Budi'], x: '在 = hadir. Kimura sedang keluar (外出) sampai jam 13, Sari libur (休み).' },
    { t: 'bacaan', m: 'restoran', r: ['menu', '居酒屋[いざかや]　あおぞら', [['唐揚[からあ]げ', '480円'], ['焼[や]き鳥[とり]', '150円'], ['枝豆[えだまめ]', '300円'], ['刺身[さしみ]', '800円'], ['ウーロン茶[ちゃ]', '250円']]], i: 'Kamu memesan 焼き鳥 dua dan ウーロン茶 satu. Berapa totalnya?', a: ['550 yen', '400 yen', '650 yen', '700 yen'], x: '150円 × 2 = 300円, ditambah 250円 = 550円.' },
    { t: 'bacaan', m: 'restoran', r: '^', i: 'Temanmu tidak makan daging dan ikan. Menu mana yang cocok?', a: ['枝豆[えだまめ]', '唐揚[からあ]げ', '刺身[さしみ]', '焼[や]き鳥[とり]'], x: '唐揚げ dan 焼き鳥 dari ayam, 刺身 dari ikan. 枝豆 adalah kacang.' },
    { t: 'bacaan', m: 'formulir', r: ['formulir', '申込書[もうしこみしょ]', [['名前[なまえ]', 'サリ・ラハユ'], ['国籍[こくせき]', 'インドネシア'], ['生年月日[せいねんがっぴ]', '1999年[ねん]12月[がつ]3日[みっか]'], ['住所[じゅうしょ]', '青空市[あおぞらし]北町[きたまち]2-5-8'], ['電話番号[でんわばんごう]', '']]], i: 'Bagian mana yang belum diisi?', a: ['Nomor telepon', 'Alamat', 'Tanggal lahir', 'Kewarganegaraan'], x: '電話番号 (nomor telepon) masih kosong.' },
    { t: 'bacaan', m: 'kalender', r: ['poster', 'バーベキュー', ['日時[にちじ]：7月[しちがつ]26日[にじゅうろくにち]（日[にち]）11:00〜', '場所[ばしょ]：中央公園[ちゅうおうこうえん]', 'お金[かね]：1人[ひとり]1,000円', '友[とも]だちもいっしょにどうぞ！'], 'baabekyuu'], i: 'Kamu datang bersama dua teman. Berapa yang harus kalian bayar?', a: ['3.000 yen', '1.000 yen', '2.000 yen', 'Gratis'], x: '1人1,000円 = 1.000 yen per orang. Kalian bertiga: 3.000円.' },
    { t: 'bacaan', m: 'kalender', r: '^', i: 'Pernyataan mana yang benar?', a: ['日曜日[にちようび]にあります。', '夜[よる]にあります。', '会社[かいしゃ]であります。', '入場無料[にゅうじょうむりょう]です。'], x: '（日） = hari Minggu. Mulai jam 11.00, di taman, dan berbayar.' },
    { t: 'bacaan', m: 'kerja', r: ['memo', '', 'ブディさんへ\n会議室[かいぎしつ]に、いすを8[やっ]つ\n並[なら]べてください。\n10時[じゅうじ]までにお願[ねが]いします。\n　　　　　　田中[たなか]'], i: 'Apa yang harus Budi lakukan?', a: ['Menjejerkan 8 kursi sebelum jam 10', 'Membawa 10 kursi ke gudang', 'Merapikan ruang rapat jam 8', 'Datang ke ruang rapat jam 10'], x: 'いすを8つ並べて = jejerkan 8 kursi. 10時までに = paling lambat jam 10.' },
    { t: 'bacaan', m: 'kalender', r: ['chat', 'アナさん', [['k', 'サリさん、今週[こんしゅう]の金曜日[きんようび]、映画[えいが]に行[い]きませんか？'], ['s', 'いいですね！何時[なんじ]からですか？'], ['k', '6時半[ろくじはん]からです。'], ['s', 'だいじょうぶです。駅[えき]の前[まえ]で会[あ]いましょう。']]], i: 'Di mana mereka akan bertemu?', a: ['Di depan stasiun', 'Di dalam bioskop', 'Di kantor', 'Di rumah Ana'], x: '駅の前で会いましょう = ayo bertemu di depan stasiun.' }
  ]
};
