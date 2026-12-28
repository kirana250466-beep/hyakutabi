/* Journey 7: Yukinoshita. Diacak dari Pelajaran 7, 16, 12, 2, 8, 18. */
J[7] = {
  n: 7, kana: 'ゆきのした', nama: '雪ノ下', romaji: 'Yukinoshita', waktu: 'sore', arti: 'di bawah salju', warna: '#5B6FB5',
  materi: [
    { k: 'apartemen', L: 7, jenis: 'Tempat', judul: 'Mencari tempat tinggal', jp: '家[いえ]をさがします',
      w: [
        ['apaato', 'アパート', 'apartemen kecil', '小[ちい]さいアパートに住[す]んでいます。', 'Saya tinggal di apartemen kecil.'],
        ['manshon', 'マンション', 'apartemen gedung tinggi', '駅[えき]の前[まえ]に、大[おお]きいマンションがあります。', 'Di depan stasiun ada gedung apartemen besar.'],
        ['ikkenya', '一軒家[いっけんや]', 'rumah tapak', '両親[りょうしん]は、一軒家[いっけんや]に住[す]んでいます。', 'Orang tua saya tinggal di rumah tapak.'],
        ['ryou', '寮[りょう]', 'asrama', '会社[かいしゃ]の寮[りょう]に住[す]んでいます。', 'Saya tinggal di asrama perusahaan.'],
        ['washitsu', '和室[わしつ]', 'kamar tatami', '和室[わしつ]が1[ひと]つあります。', 'Ada satu kamar tatami.'],
        ['youshitsu', '洋室[ようしつ]', 'kamar gaya Barat', '私[わたし]の部屋[へや]は、洋室[ようしつ]です。', 'Kamar saya kamar gaya Barat.'],
        ['hiroi', '広[ひろ]い', 'luas', '台所[だいどころ]が広[ひろ]いです。', 'Dapurnya luas.'],
        ['semai', '狭[せま]い', 'sempit', '部屋[へや]は、ちょっと狭[せま]いです。', 'Kamarnya agak sempit.'],
        ['yachin', '家賃[やちん]', 'uang sewa', '家賃[やちん]は、いくらですか？', 'Berapa uang sewanya?'],
        ['chikai', '駅[えき]から近[ちか]い', 'dekat dari stasiun', 'このアパートは、駅[えき]から近[ちか]いです。', 'Apartemen ini dekat dari stasiun.']
      ],
      pola: [
        { p: 'Adj + Nに 住んでいます', a: 'tinggal di … yang …', c: [['どんな家[いえ]に住[す]んでいますか？', 'Kamu tinggal di rumah seperti apa?'], ['静[しず]かなアパートに住[す]んでいます。', 'Saya tinggal di apartemen yang tenang.']], n: 'Kata sifat-i langsung: 広い部屋. Kata sifat-na memakai な: 静かな部屋.' },
        { p: 'S1。でも、S2。 ／ S1。それに、S2。', a: '… tetapi … / … lagi pula …', c: [['部屋[へや]は、広[ひろ]いです。でも、駅[えき]から遠[とお]いです。', 'Kamarnya luas. Tapi jauh dari stasiun.'], ['家賃[やちん]は、安[やす]いです。それに、駅[えき]から近[ちか]いです。', 'Sewanya murah. Lagi pula dekat dari stasiun.']] }
      ],
      tips: 'Di iklan rumah, 1K berarti satu kamar dengan dapur kecil, 2DK dua kamar dengan ruang makan. Luas kamar sering dihitung dengan jumlah tatami: 6畳.' },
    { k: 'supermalam', L: 16, jenis: 'Belanja', judul: 'Supermarket malam hari', jp: '夜[よる]のスーパー', alat: 'diskon',
      w: [
        ['korokke', 'コロッケ', 'kroket', 'コロッケを2[ふた]つください。', 'Minta dua kroket.'],
        ['souzai', 'お惣菜[そうざい]', 'lauk siap makan', '夜[よる]は、お惣菜[そうざい]が安[やす]いです。', 'Malam hari lauk siap makannya murah.'],
        ['toufu', '豆腐[とうふ]', 'tahu', '豆腐[とうふ]は、78円[ななじゅうはちえん]です。', 'Tahunya 78 yen.'],
        ['chiizu', 'チーズ', 'keju', 'チーズは、2割引[にわりびき]です。', 'Kejunya diskon 20 persen.'],
        ['chokoreeto', 'チョコレート', 'cokelat', 'チョコレートが好[す]きです。', 'Saya suka cokelat.'],
        ['okashi', 'お菓子[かし]', 'camilan', '子[こ]どもに、お菓子[かし]を買[か]います。', 'Saya membeli camilan untuk anak.'],
        ['guramu', '100[ひゃく]グラム', 'seratus gram', '牛肉[ぎゅうにく]は、100[ひゃく]グラム248円[にひゃくよんじゅうはちえん]です。', 'Daging sapi 248 yen per 100 gram.'],
        ['ikko', '1個[いっこ]', 'satu buah (benda kecil)', 'りんごは、1個[いっこ]98円[きゅうじゅうはちえん]です。', 'Apelnya 98 yen satu buah.'],
        ['ippon', '1本[いっぽん]', 'satu batang (benda panjang)', '大根[だいこん]は、1本[いっぽん]128円[ひゃくにじゅうはちえん]です。', 'Lobaknya 128 yen satu batang.'],
        ['ichimai', '1枚[いちまい]', 'satu lembar (benda tipis)', 'ピザは、1枚[いちまい]480円[よんひゃくはちじゅうえん]です。', 'Pizanya 480 yen satu loyang.']
      ],
      pola: [
        { p: 'Nは、〜個で 〜円です', a: '… yen untuk … buah', c: [['りんごは、3個[さんこ]で250円[にひゃくごじゅうえん]です。', 'Apelnya tiga buah 250 yen.'], ['1個[いっこ]は、いくらですか？', 'Kalau satu buah berapa?']], n: '3個で = harga total kalau membeli tiga.' },
        { p: 'Nを 〜個 ／ 〜本 ／ 〜枚 ください', a: 'minta … sebanyak …', c: [['大根[だいこん]を1本[いっぽん]ください。', 'Minta satu lobak.'], ['コロッケを3個[さんこ]ください。', 'Minta tiga kroket.']], n: 'Bunyi angkanya berubah: 1本 いっぽん, 2本 にほん, 3本 さんぼん.' }
      ],
      tips: 'Menjelang tutup, petugas menempelkan stiker 2割引, lalu 半額 pada lauk dan sushi. Jamnya berbeda di tiap toko.' },
    { k: 'acara', L: 12, jenis: 'Waktu', judul: 'Acara sepanjang tahun', jp: '春[はる]・夏[なつ]・秋[あき]・冬[ふゆ]', alat: 'tanggal',
      w: [
        ['haru', '春[はる]', 'musim semi', '春[はる]は、暖[あたた]かいです。', 'Musim semi hangat.'],
        ['natsu', '夏[なつ]', 'musim panas', '日本[にほん]の夏[なつ]は、とても暑[あつ]いです。', 'Musim panas di Jepang panas sekali.'],
        ['aki', '秋[あき]', 'musim gugur', '私[わたし]は、秋[あき]が好[す]きです。', 'Saya suka musim gugur.'],
        ['fuyu', '冬[ふゆ]', 'musim dingin', '冬[ふゆ]は、雪[ゆき]が降[ふ]ります。', 'Musim dingin turun salju.'],
        ['hanami', 'お花見[はなみ]', 'piknik melihat sakura', '春[はる]に、お花見[はなみ]をします。', 'Di musim semi kami piknik melihat sakura.'],
        ['hanabi', '花火大会[はなびたいかい]', 'festival kembang api', '花火大会[はなびたいかい]は、8月[はちがつ]1日[ついたち]です。', 'Festival kembang api tanggal 1 Agustus.'],
        ['undoukai', '運動会[うんどうかい]', 'hari olahraga (sekolah)', '子[こ]どもの運動会[うんどうかい]を見[み]ます。', 'Saya menonton hari olahraga anak saya.'],
        ['bounenkai', '忘年会[ぼうねんかい]', 'pesta akhir tahun', '12月[じゅうにがつ]に、会社[かいしゃ]の忘年会[ぼうねんかい]があります。', 'Bulan Desember ada pesta akhir tahun kantor.'],
        ['oshougatsu', 'お正月[しょうがつ]', 'Tahun Baru', 'お正月[しょうがつ]は、仕事[しごと]が休[やす]みです。', 'Tahun Baru libur kerja.'],
        ['tanjoubi', '誕生日[たんじょうび]', 'ulang tahun', '誕生日[たんじょうび]、おめでとうございます。', 'Selamat ulang tahun.']
      ],
      pola: [
        { p: 'Nは、いつですか？', a: '… kapan?', c: [['お誕生日[たんじょうび]は、いつですか？', 'Ulang tahunmu kapan?'], ['11月[じゅういちがつ]20日[はつか]です。', 'Tanggal 20 November.']], n: 'Milik lawan bicara diberi お: お誕生日.' },
        { p: 'N（waktu）、N（acara）が あります', a: '… ada acara …', c: [['来月[らいげつ]、花火大会[はなびたいかい]があります。いっしょに行[い]きませんか？', 'Bulan depan ada festival kembang api. Mau pergi bareng?'], ['いいですね。行[い]きましょう。', 'Boleh. Ayo pergi.']], n: 'Kata seperti 今日, 来週, 来月 tidak memakai に.' }
      ],
      tips: 'Tanggal 1 sampai 10 punya bacaan khusus: ついたち, ふつか, みっか, dan seterusnya. Tanggal 14, 20, dan 24 juga khusus: じゅうよっか, はつか, にじゅうよっか.' },
    { k: 'kelasmalam', L: 2, jenis: 'Tempat', judul: 'Kelas bahasa Jepang malam', jp: '日本語教室[にほんごきょうしつ]',
      w: [
        ['kanji', '漢字[かんじ]', 'huruf kanji', 'この漢字[かんじ]、わかりません。', 'Saya tidak mengerti kanji ini.'],
        ['hiragana', 'ひらがな', 'huruf hiragana', 'ひらがなで書[か]いてください。', 'Tolong tulis dengan hiragana.'],
        ['katakana', 'カタカナ', 'huruf katakana', '名前[なまえ]は、カタカナで書[か]きます。', 'Nama saya ditulis dengan katakana.'],
        ['eigo', '英語[えいご]', 'bahasa Inggris', '英語[えいご]が、少[すこ]しわかります。', 'Saya mengerti sedikit bahasa Inggris.'],
        ['indoneshiago', 'インドネシア語[ご]', 'bahasa Indonesia', 'インドネシア語[ご]で、何[なん]と言[い]いますか？', 'Dalam bahasa Indonesia disebut apa?'],
        ['jisho', '辞書[じしょ]', 'kamus', '辞書[じしょ]を使[つか]ってもいいですか？', 'Boleh memakai kamus?'],
        ['kyoukasho', '教科書[きょうかしょ]', 'buku pelajaran', '教科書[きょうかしょ]を見[み]てください。', 'Silakan lihat buku pelajarannya.'],
        ['nooto', 'ノート', 'buku catatan', 'ノートに書[か]いてください。', 'Silakan tulis di buku catatan.'],
        ['shukudai', '宿題[しゅくだい]', 'pekerjaan rumah (PR)', '今日[きょう]の宿題[しゅくだい]は、ありますか？', 'Hari ini ada PR?'],
        ['keshigomu', '消[け]しゴム', 'penghapus', '消[け]しゴム、ありますか？', 'Ada penghapus?']
      ],
      pola: [
        { p: 'この漢字は、何と読みますか？', a: 'kanji ini dibaca apa?', c: [['すみません。この漢字[かんじ]は、何[なん]と読[よ]みますか？', 'Permisi, kanji ini dibaca apa?'], ['「ゆき」と読[よ]みます。', 'Dibaca "yuki".']] },
        { p: 'これは、日本語で 何と言いますか？', a: 'ini dalam bahasa Jepang disebut apa?', c: [['これは、日本語[にほんご]で何[なん]と言[い]いますか？', 'Ini dalam bahasa Jepang disebut apa?'], ['「消[け]しゴム」と言[い]います。', 'Disebut "keshigomu".']], n: '〔bahasa〕で = dalam bahasa ….' }
      ],
      tips: 'Banyak kota punya 日本語教室 yang dijalankan relawan, gratis atau murah. Tanyakan di 市役所 (kantor wali kota).' },
    { k: 'kantorbaru', L: 8, jenis: 'Tempat', judul: 'Siapa ada di mana?', jp: '会社[かいしゃ]の中[なか]', alat: 'lantai',
      w: [
        ['okujou', '屋上[おくじょう]', 'atap gedung', 'ケンさんは、屋上[おくじょう]にいます。', 'Ken ada di atap gedung.'],
        ['shachou', '社長[しゃちょう]', 'direktur', '社長[しゃちょう]は、3階[さんがい]にいます。', 'Direktur ada di lantai 3.'],
        ['kaigi', '会議[かいぎ]', 'rapat', '木村[きむら]さんは、会議中[かいぎちゅう]です。', 'Kimura sedang rapat.'],
        ['kyuukeishitsu', '休憩室[きゅうけいしつ]', 'ruang istirahat', '休憩室[きゅうけいしつ]で、コーヒーを飲[の]みます。', 'Saya minum kopi di ruang istirahat.'],
        ['rouka', '廊下[ろうか]', 'koridor', 'トイレは、廊下[ろうか]の奥[おく]です。', 'Toilet ada di ujung koridor.'],
        ['nikai', '2階[にかい]', 'lantai 2', '休憩室[きゅうけいしつ]は、2階[にかい]です。', 'Ruang istirahat di lantai 2.'],
        ['uketsuke', '受付[うけつけ]', 'resepsionis', '受付[うけつけ]は、1階[いっかい]にあります。', 'Resepsionis ada di lantai 1.'],
        ['hijouguchi', '非常口[ひじょうぐち]', 'pintu darurat', '非常口[ひじょうぐち]は、どこですか？', 'Pintu daruratnya di mana?'],
        ['chuushajou', '駐車場[ちゅうしゃじょう]', 'tempat parkir', '車[くるま]は、駐車場[ちゅうしゃじょう]にあります。', 'Mobilnya ada di tempat parkir.'],
        ['soto', '外[そと]', 'luar', '田中[たなか]さんは、外[そと]で電話[でんわ]をしています。', 'Tanaka sedang menelepon di luar.']
      ],
      pola: [
        { p: 'N（orang）は、N（tempat）に います', a: '… ada di …', c: [['木村[きむら]さんは、どこにいますか？', 'Kimura ada di mana?'], ['3階[さんがい]の会議室[かいぎしつ]にいます。', 'Ada di ruang rapat lantai 3.']], n: 'Orang memakai います, barang memakai あります.' },
        { p: 'たぶん、〜です ／ 〜中です', a: 'mungkin … / sedang …', c: [['佐藤[さとう]さんは、たぶん、休憩室[きゅうけいしつ]です。', 'Pak Sato mungkin di ruang istirahat.'], ['社長[しゃちょう]は、電話中[でんわちゅう]です。', 'Direktur sedang menelepon.']], n: '会議中 = sedang rapat, 電話中 = sedang menelepon.' }
      ],
      tips: 'Papan hijau bergambar orang berlari berarti 非常口. Hafalkan letaknya di tempat kerja baru, untuk berjaga-jaga kalau ada gempa atau kebakaran.' },
    { k: 'musimdingin', L: 18, jenis: 'Kegiatan', judul: 'Liburan musim dingin', jp: '冬休[ふゆやす]み', alat: 'ingin',
      w: [
        ['sukii', 'スキーがしたいです', 'ingin main ski', '冬[ふゆ]は、スキーがしたいです。', 'Musim dingin saya ingin main ski.'],
        ['sukeeto', 'スケートがしたいです', 'ingin main seluncur es', '友[とも]だちと、スケートがしたいです。', 'Saya ingin main seluncur es dengan teman.'],
        ['shashintori', '写真[しゃしん]を撮[と]りたいです', 'ingin memotret', '雪[ゆき]の写真[しゃしん]を撮[と]りたいです。', 'Saya ingin memotret salju.'],
        ['yukidaruma', '雪[ゆき]だるまを作[つく]りたいです', 'ingin membuat boneka salju', '子[こ]どもと、雪[ゆき]だるまを作[つく]りたいです。', 'Saya ingin membuat boneka salju dengan anak.'],
        ['irumineeshon', 'イルミネーションが見[み]たいです', 'ingin melihat lampu hias', '駅[えき]の前[まえ]のイルミネーションが見[み]たいです。', 'Saya ingin melihat lampu hias di depan stasiun.'],
        ['kotatsu', 'こたつで休[やす]みたいです', 'ingin bersantai di kotatsu', '寒[さむ]いですから、こたつで休[やす]みたいです。', 'Karena dingin, saya ingin bersantai di kotatsu.'],
        ['nabe', '鍋[なべ]が食[た]べたいです', 'ingin makan nabe', 'みんなで、鍋[なべ]が食[た]べたいです。', 'Saya ingin makan nabe bersama-sama.'],
        ['hokkaidou', '北海道[ほっかいどう]へ行[い]きたいです', 'ingin pergi ke Hokkaido', '来年[らいねん]、北海道[ほっかいどう]へ行[い]きたいです。', 'Tahun depan saya ingin pergi ke Hokkaido.'],
        ['kunihe', '国[くに]へ帰[かえ]りたいです', 'ingin pulang ke negara asal', '冬休[ふゆやす]みは、国[くに]へ帰[かえ]りたいです。', 'Liburan musim dingin saya ingin pulang ke negara saya.']
      ],
      pola: [
        { p: 'V-たいです ／ V-たくないです', a: 'ingin … / tidak ingin …', c: [['冬休[ふゆやす]みは、何[なに]がしたいですか？', 'Liburan musim dingin ingin melakukan apa?'], ['どこにも行[い]きたくないです。うちで休[やす]みたいです。', 'Saya tidak ingin ke mana-mana. Saya ingin istirahat di rumah.']], n: '行きたいです → 行きたくないです.' },
        { p: 'S1から、S2', a: 'karena …, …', c: [['寒[さむ]いですから、コートを着[き]ます。', 'Karena dingin, saya memakai mantel.'], ['どうしてですか？ ― 仕事[しごと]がありますから。', 'Kenapa? ― Karena ada pekerjaan.']], n: 'Alasannya disebut lebih dulu, lalu から.' }
      ],
      tips: 'Di jalan bersalju, melangkahlah pendek-pendek supaya tidak terpeleset. カイロ (penghangat sekali pakai) dijual murah di toserba.' }
  ],
  kanji: [
    ['春[はる]', 'musim semi'], ['夏[なつ]', 'musim panas'], ['秋[あき]', 'musim gugur'], ['冬[ふゆ]', 'musim dingin'],
    ['雪[ゆき]', 'salju'], ['広[ひろ]い', 'luas'], ['狭[せま]い', 'sempit'], ['近[ちか]い', 'dekat'],
    ['辞書[じしょ]', 'kamus'], ['英語[えいご]', 'bahasa Inggris'], ['宿題[しゅくだい]', 'pekerjaan rumah'], ['社長[しゃちょう]', 'direktur'],
    ['受付[うけつけ]', 'resepsionis'], ['外[そと]', 'luar'], ['駐車場[ちゅうしゃじょう]', 'tempat parkir'], ['誕生日[たんじょうび]', 'ulang tahun']
  ],
  cho: [
    { m: 'apartemen', q: 'Tempat tinggal Budi seperti apa?', s: [['f1', 'ブディさんは、どんな家[いえ]に住[す]んでいますか？'], ['m1', '会社[かいしゃ]の寮[りょう]に住[す]んでいます。部屋[へや]は、ちょっと狭[せま]いです。でも、新[あたら]しいです。']], a: ['Asrama, sempit tetapi baru', 'Asrama, luas tetapi tua', 'Apartemen, sempit tetapi baru', 'Rumah tapak, luas dan baru'], x: '寮 = asrama. 狭い = sempit. でも、新しいです = tetapi baru.' },
    { m: 'apartemen', q: 'Tempat mana yang dipilih?', s: [['m2', 'こちらのマンションは、駅[えき]から近[ちか]いです。家賃[やちん]は、8万円[はちまんえん]です。'], ['f1', 'ちょっと高[たか]いですね。'], ['m2', 'じゃあ、こちらのアパートは？駅[えき]から15分[じゅうごふん]です。でも、5万円[ごまんえん]です。'], ['f1', 'あ、これがいいです。']], a: ['15 menit dari stasiun, 50.000 yen', 'Dekat stasiun, 80.000 yen', 'Dekat stasiun, 50.000 yen', '15 menit dari stasiun, 80.000 yen'], x: 'Yang 8万円 terlalu mahal. Dipilih アパート: 15分, 5万円.' },
    { m: 'supermalam', q: 'Berapa yang dibayar untuk kroketnya?', s: [['f1', 'すみません。このコロッケ、いくらですか？'], ['m1', '3個[さんこ]で300円[さんびゃくえん]です。でも、今[いま]、半額[はんがく]ですよ。'], ['f1', 'わあ、安[やす]い。じゃあ、ください。']], a: ['150 yen', '300 yen', '100 yen', '250 yen'], x: '半額 = setengah harga. 300円 menjadi 150円.' },
    { m: 'supermalam', q: 'Apa yang dibeli?', s: [['f2', 'いらっしゃいませ。'], ['m1', 'りんごを2個[にこ]と、大根[だいこん]を1本[いっぽん]ください。'], ['f2', 'はい。324円[さんびゃくにじゅうよえん]です。']], a: ['Dua apel dan satu lobak', 'Dua lobak dan satu apel', 'Satu apel dan satu lobak', 'Dua apel dan dua lobak'], x: 'りんごを2個 = dua apel. 大根を1本 = satu lobak.' },
    { m: 'supermalam', q: 'Berapa harga daging yang dibeli?', s: [['f1', 'この牛肉[ぎゅうにく]は、100[ひゃく]グラム、いくらですか？'], ['m2', '250円[にひゃくごじゅうえん]です。'], ['f1', 'じゃあ、200[にひゃく]グラムください。']], a: ['500 yen', '250 yen', '200 yen', '450 yen'], x: '100グラム 250円, jadi 200グラム 500円.' },
    { m: 'acara', q: 'Kapan ulang tahun Yuki?', s: [['m1', 'ユキさん、お誕生日[たんじょうび]は、いつですか？'], ['f2', '4月[しがつ]8日[ようか]です。'], ['m1', 'え、4日[よっか]ですか？'], ['f2', 'いえ、8日[ようか]です。']], a: ['8 April', '4 April', '8 Agustus', '4 Agustus'], x: '4月 = しがつ (April). 8日 = ようか. Awas tertukar dengan よっか (tanggal 4).' },
    { m: 'acara', q: 'Hari Minggu mereka akan melakukan apa?', s: [['f1', '田中[たなか]さん、土曜日[どようび]、お花見[はなみ]に行[い]きませんか？'], ['m1', '土曜日[どようび]は、仕事[しごと]があります。日曜日[にちようび]は、どうですか？'], ['f1', 'いいですよ。じゃあ、日曜日[にちようび]に行[い]きましょう。']], a: ['hanami', 'undoukai', 'hanabi', 'bounenkai'], x: 'お花見 dipindah dari Sabtu ke 日曜日 (Minggu).' },
    { m: 'acara', q: 'Kapan pesta akhir tahunnya?', s: [['m2', '今年[ことし]の忘年会[ぼうねんかい]は、12月[じゅうにがつ]20日[はつか]です。7時[しちじ]からです。'], ['f1', '20日[はつか]の7時[しちじ]ですね。わかりました。']], a: ['20 Desember jam 7', '24 Desember jam 7', '20 Desember jam 1', '8 Desember jam 7'], x: '20日 dibaca はつか. 7時 = しちじ, bukan 1時 (いちじ).' },
    { m: 'kelasmalam', q: 'Apa yang ditanyakan Sari?', s: [['f1', '先生[せんせい]、すみません。この漢字[かんじ]は、何[なん]と読[よ]みますか？'], ['f2', '「ちゅうしゃじょう」です。車[くるま]を止[と]めるところです。']], a: ['Cara membaca kanji', 'Cara menulis kanji', 'Halaman buku', 'Letak tempat parkir'], x: '何と読みますか = dibaca apa.' },
    { m: 'kelasmalam', q: 'Benda apa yang dipinjam?', s: [['m1', 'すみません。消[け]しゴム、貸[か]してください。'], ['f1', 'はい、どうぞ。辞書[じしょ]は、だいじょうぶですか？'], ['m1', 'はい、辞書[じしょ]は、あります。']], a: ['keshigomu', 'jisho', 'nooto', 'kyoukasho'], x: '消しゴム、貸してください = tolong pinjami penghapus. Kamus ia sudah punya.' },
    { m: 'kantorbaru', q: 'Kimura sedang apa?', s: [['m1', '木村[きむら]さんは、どこにいますか？'], ['f1', '3階[さんがい]で、会議中[かいぎちゅう]です。'], ['m1', 'そうですか。じゃあ、あとで電話[でんわ]します。']], a: ['Rapat di lantai 3', 'Istirahat di lantai 2', 'Menerima tamu di lantai 1', 'Menelepon di luar'], x: '会議中 = sedang rapat. 3階 = lantai 3.' },
    { m: 'kantorbaru', q: 'Kemungkinan besar Ken ada di mana?', s: [['f2', 'ケンさん、いませんね。'], ['m2', 'たぶん、屋上[おくじょう]ですよ。'], ['f2', '田中[たなか]さんは？'], ['m2', '田中[たなか]さんは、外[そと]で電話[でんわ]をしています。']], a: ['Di atap gedung', 'Di luar gedung', 'Di ruang istirahat', 'Di tempat parkir'], x: 'たぶん、屋上です = mungkin di atap. Yang di luar itu Tanaka.' },
    { m: 'musimdingin', q: 'Apa yang ingin dilakukan Ana di musim dingin ini?', s: [['m1', 'アナさん、冬休[ふゆやす]みは、何[なに]がしたいですか？'], ['f3', 'スキーがしたいです。'], ['m1', 'スケートは？'], ['f3', 'スケートは、去年[きょねん]しました。']], a: ['sukii', 'sukeeto', 'yukidaruma', 'nabe'], x: 'スキーがしたいです. Seluncur es sudah dilakukan 去年 (tahun lalu).' },
    { m: 'musimdingin', q: 'Mengapa Budi tidak ingin pergi ke luar?', s: [['f1', 'ブディさん、日曜日[にちようび]、どこに行[い]きたいですか？'], ['m1', 'どこにも行[い]きたくないです。寒[さむ]いですから。'], ['f1', 'じゃあ、うちで鍋[なべ]を食[た]べませんか？'], ['m1', 'いいですね！']], a: ['Karena dingin', 'Karena sibuk', 'Karena sakit', 'Karena tidak punya uang'], x: '寒いですから = karena dingin.' },
    { m: 'musimdingin', q: 'Apa rencana Sari untuk Tahun Baru?', s: [['m2', 'サリさん、お正月[しょうがつ]は、国[くに]へ帰[かえ]りますか？'], ['f1', '帰[かえ]りたいです。でも、飛行機[ひこうき]が高[たか]いですから、今年[ことし]は、帰[かえ]りません。']], a: ['Tidak pulang karena tiketnya mahal', 'Pulang naik pesawat', 'Tidak pulang karena ada pekerjaan', 'Belum memutuskan'], x: '帰りたいです = ingin pulang, tetapi 飛行機が高いですから、帰りません.' }
  ],
  dok: [
    { t: 'isi', m: 'apartemen', j: '静[しず]か＿部屋[へや]に住[す]んでいます。', i: 'Saya tinggal di kamar yang tenang.', a: ['な', 'の', 'い', 'に'], x: 'Kata sifat-na + な + kata benda: 静かな部屋.' },
    { t: 'isi', m: 'apartemen', j: '部屋[へや]は、広[ひろ]いです。＿、駅[えき]から遠[とお]いです。', i: 'Kamarnya luas. Tapi jauh dari stasiun.', a: ['でも', 'それに', 'それから', 'じゃあ'], x: 'Luas (bagus) lawan jauh (kurang bagus): でも.' },
    { t: 'isi', m: 'supermalam', j: 'ピザを2＿ください。', i: 'Minta dua piza (benda tipis dan lebar).', a: ['枚[まい]', '本[ほん]', '人[にん]', '時[じ]'], x: '枚 untuk benda tipis, 本 untuk benda panjang, 人 untuk orang, 時 untuk jam.' },
    { t: 'isi', m: 'supermalam', j: 'りんごは、3個[さんこ]＿250円[にひゃくごじゅうえん]です。', i: 'Apelnya tiga buah 250 yen.', a: ['で', 'に', 'を', 'が'], x: '3個で = total untuk tiga buah.' },
    { t: 'isi', m: 'acara', j: 'Ａ：お誕生日[たんじょうび]は、＿ですか？\nＢ：11月[じゅういちがつ]20日[はつか]です。', i: 'Lengkapi pertanyaan A.', a: ['いつ', 'どこ', 'だれ', 'いくら'], x: 'いつ = kapan.' },
    { t: 'isi', m: 'acara', j: '来月[らいげつ]、花火大会[はなびたいかい]＿あります。', i: 'Bulan depan ada festival kembang api.', a: ['が', 'を', 'で', 'に'], x: '〔acara〕があります = ada acara ….' },
    { t: 'isi', m: 'kelasmalam', j: 'これは、英語[えいご]＿何[なん]と言[い]いますか？', i: 'Ini dalam bahasa Inggris disebut apa?', a: ['で', 'に', 'を', 'が'], x: '〔bahasa〕で = dalam bahasa ….' },
    { t: 'isi', m: 'kelasmalam', j: '英語[えいご]＿、少[すこ]しわかります。', i: 'Saya mengerti sedikit bahasa Inggris.', a: ['が', 'に', 'で', 'へ'], x: 'わかります berpasangan dengan が: 英語がわかります.' },
    { t: 'isi', m: 'kantorbaru', j: '木村[きむら]さんは、会議室[かいぎしつ]に＿。', i: 'Kimura ada di ruang rapat.', a: ['います', 'あります', 'します', 'です'], x: 'Keberadaan orang: います.' },
    { t: 'isi', m: 'kantorbaru', j: '社長[しゃちょう]は、今[いま]、電話[でんわ]＿です。', i: 'Direktur sekarang sedang menelepon.', a: ['中[ちゅう]', '前[まえ]', '上[うえ]', '外[そと]'], x: '電話中 = sedang menelepon.' },
    { t: 'isi', m: 'musimdingin', j: '寒[さむ]いですから、どこにも＿です。', i: 'Karena dingin, saya tidak ingin pergi ke mana-mana.', a: ['行[い]きたくない', '行[い]きたい', '行[い]きました', '行[い]きます'], x: 'どこにも + bentuk negatif: 行きたくないです.' },
    { t: 'isi', m: 'musimdingin', j: '雪[ゆき]が多[おお]いです＿、バスで行[い]きます。', i: 'Karena saljunya banyak, saya pergi naik bus.', a: ['から', 'が', 'か', 'ね'], x: '〜から = karena …. Kalau が artinya "tetapi".' },
    { t: 'baca', m: 'acara', j: '冬', i: 'Musim apa ini?', a: ['Musim dingin', 'Musim panas', 'Musim semi', 'Musim gugur'], x: '冬 (ふゆ) = musim dingin. 春 はる, 夏 なつ, 秋 あき.' },
    { t: 'baca', m: 'kantorbaru', j: '受付', i: 'Bagaimana cara membaca kata ini?', a: ['うけつけ', 'おくじょう', 'しゃちょう', 'ろうか'], x: '受付 = うけつけ (resepsionis).' },
    { t: 'gambar', m: 'apartemen', g: 'washitsu', j: '＿が1[ひと]つあります。', i: 'Kamar seperti apa ini?', a: ['和室[わしつ]', '洋室[ようしつ]', '台所[だいどころ]', '廊下[ろうか]'], x: 'Kamar dengan tatami = 和室.' },
    { t: 'susun', m: 'musimdingin', i: 'Tahun depan saya ingin pergi ke Hokkaido.', a: ['来年[らいねん]、', '北海道[ほっかいどう]へ', '行[い]き', 'たいです。'], x: '行きます → 行きたいです.' },
    { t: 'susun', m: 'kelasmalam', i: 'Kanji ini dibaca apa?', a: ['この', '漢字[かんじ]は、', '何[なん]と', '読[よ]みますか？'], x: 'この + kata benda. 何と読みますか = dibaca apa.' },
    { t: 'bacaan', m: 'apartemen', r: ['rumah', 'ゆきのしたハウス', [['部屋[へや]', '洋室[ようしつ]1[ひと]つ・和室[わしつ]1[ひと]つ'], ['家賃[やちん]', '58,000円'], ['駅[えき]から', '12分[じゅうにふん]'], ['駐車場[ちゅうしゃじょう]', '○（5,000円）'], ['ペット', '×']]], i: 'Kamu menyewa rumah ini dan memarkir mobil. Berapa yang kamu bayar per bulan?', a: ['63.000 yen', '58.000 yen', '53.000 yen', '68.000 yen'], x: '家賃 58,000円 + 駐車場 5,000円 = 63,000円.' },
    { t: 'bacaan', m: 'apartemen', r: '^', i: 'Siapa yang TIDAK cocok tinggal di sini?', a: ['Orang yang punya kucing', 'Orang yang punya mobil', 'Orang yang suka kamar tatami', 'Orang yang bekerja naik kereta'], x: 'ペット × = tidak boleh memelihara hewan.' },
    { t: 'bacaan', m: 'supermalam', r: ['harga', '', [['toufu', '78円', '半額[はんがく]'], ['chiizu', '250円', '2割引[にわりびき]'], ['okashi', '150円', '']]], i: 'Berapa harga keju setelah diskon?', a: ['200 yen', '230 yen', '125 yen', '50 yen'], x: '2割引 = diskon 20%. 250円 − 50円 = 200円.' },
    { t: 'bacaan', m: 'acara', r: ['poster', '冬[ふゆ]のイルミネーション', ['12月[じゅうにがつ]23日[にじゅうさんにち]　17:00〜20:00', '場所[ばしょ]：ゆきのした公園[こうえん]', '温[あたた]かいスープ　無料[むりょう]', '寒[さむ]いですから、コートを着[き]て来[き]てください。'], 'irumineeshon'], i: 'Apa yang bisa kamu dapatkan gratis?', a: ['Sup hangat', 'Mantel', 'Tiket masuk', 'Minuman dingin'], x: '温かいスープ　無料 = sup hangat gratis.' },
    { t: 'bacaan', m: 'kelasmalam', r: ['tanda', 'gakkou', '日本語教室[にほんごきょうしつ]', ['毎週[まいしゅう]　水曜日[すいようび]　19:00〜20:30', '1回[いっかい]　100円[ひゃくえん]', '教科書[きょうかしょ]は、教室[きょうしつ]にあります。']], i: 'Apa yang harus kamu bawa setiap datang?', a: ['100 yen', 'Buku pelajaran', 'Kamus', 'Kartu nama'], x: '1回100円 = 100 yen sekali datang. Buku pelajaran sudah ada di kelas.' },
    { t: 'bacaan', m: 'kantorbaru', r: ['lantai', 'ゆきのした工業[こうぎょう]', [['3階', '社長室[しゃちょうしつ]・会議室[かいぎしつ]'], ['2階', '事務室[じむしつ]・休憩室[きゅうけいしつ]'], ['1階', '受付[うけつけ]・倉庫[そうこ]']]], i: 'Kamu diminta datang ke rapat. Ke lantai berapa?', a: ['Lantai 3', 'Lantai 2', 'Lantai 1', 'Atap gedung'], x: '会議室 (ruang rapat) ada di 3階.' },
    { t: 'bacaan', m: 'musimdingin', r: ['posting', 'sari', 'yukidaruma', '週末[しゅうまつ]、友[とも]だちと雪[ゆき]だるまを作[つく]りました！\n寒[さむ]かったです。でも、とても楽[たの]しかったです。\nそれから、みんなで鍋[なべ]を食[た]べました。\n来週[らいしゅう]は、スキーがしたいです。'], i: 'Apa yang BELUM dilakukan Sari?', a: ['Main ski', 'Membuat boneka salju', 'Makan nabe', 'Bermain dengan teman'], x: 'スキーがしたいです = baru ingin. Yang lain sudah: 作りました, 食べました.' },
    { t: 'bacaan', m: 'acara', r: ['chat', '木村[きむら]さん', [['k', 'サリさん、20日[はつか]の忘年会[ぼうねんかい]、来[き]ますか？'], ['s', 'はい、行[い]きたいです。でも、お酒[さけ]は、飲[の]みません。'], ['k', 'だいじょうぶです。ジュースやお茶[ちゃ]もありますよ。1人[ひとり]4,000円[よんせんえん]です。'], ['s', 'わかりました。じゃあ、行[い]きます！']]], i: 'Apa yang dikhawatirkan Sari?', a: ['Ia tidak minum alkohol', 'Biayanya terlalu mahal', 'Tempatnya jauh', 'Ia harus bekerja'], x: 'お酒は、飲みません = tidak minum alkohol. Kimura menjawab ada jus dan teh.' }
  ]
};
