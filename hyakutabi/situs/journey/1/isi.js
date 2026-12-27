/* Journey 1: Asahidai. Diacak dari Pelajaran 9, 7, 5, 13, 1, 16.
   Furigana ditulis setelah kanji: 朝[あさ].
   Pada setiap soal, pilihan PERTAMA adalah jawaban benar; urutannya diacak saat ditampilkan. */
J[1] = {
  n: 1, kana: 'あさひだい', nama: '朝日台', romaji: 'Asahidai', waktu: 'pagi', arti: 'bukit matahari pagi', warna: '#F0815A',
  label: { boushi: 'topi', kasa: 'payung', kaban: 'tas', kutsu: 'sepatu' }, /* arti gambar yang dipakai di soal tetapi bukan kosakata journey ini */
  materi: [
    { k: 'waktu', L: 9, jenis: 'Waktu', judul: 'Pagi, siang, malam', jp: '朝[あさ]・昼[ひる]・夜[よる]', alat: 'jam',
      w: [
        ['asa', '朝[あさ]', 'pagi', '朝[あさ]、6時[ろくじ]に起[お]きます。', 'Pagi hari, saya bangun jam 6.'],
        ['hiru', '昼[ひる]', 'siang', '昼[ひる]は、食堂[しょくどう]で食[た]べます。', 'Siang hari saya makan di kantin.'],
        ['yoru', '夜[よる]', 'malam', '夜[よる]、日本語[にほんご]を勉強[べんきょう]します。', 'Malam hari saya belajar bahasa Jepang.'],
        ['gozen', '午前[ごぜん]', 'jam 0–12, sebelum tengah hari', '仕事[しごと]は、午前[ごぜん]9時[くじ]からです。', 'Kerja mulai jam 9 pagi.'],
        ['gogo', '午後[ごご]', 'jam 12–24, setelah tengah hari', '午後[ごご]3時[さんじ]に休[やす]みます。', 'Saya istirahat jam 3 sore.'],
        ['okiru', '起[お]きます', 'bangun tidur', '毎朝[まいあさ]、5時半[ごじはん]に起[お]きます。', 'Setiap pagi saya bangun jam setengah 6.'],
        ['neru', '寝[ね]ます', 'tidur', '11時[じゅういちじ]ごろ寝[ね]ます。', 'Saya tidur sekitar jam 11.'],
        ['nanji', '何時[なんじ]', 'jam berapa', '今[いま]、何時[なんじ]ですか？', 'Sekarang jam berapa?'],
        ['han', '半[はん]', 'setengah, lewat 30 menit', '今[いま]、7時半[しちじはん]です。', 'Sekarang jam setengah 8.'],
        ['mainichi', '毎日[まいにち]', 'setiap hari', '毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]します。', 'Setiap hari saya belajar bahasa Jepang.']
      ],
      pola: [
        { p: '〔jam〕に V-ます', a: 'melakukan sesuatu tepat pada jam itu', c: [['6時[ろくじ]に起[お]きます。', 'Bangun jam 6.'], ['10時半[じゅうじはん]に寝[ね]ます。', 'Tidur jam setengah 11.']], n: 'Jam yang pasti memakai に. Ingat: 7時半 (しちじはん) adalah 07.30, dalam bahasa Indonesia “setengah delapan”.' },
        { p: '〔jam〕ごろ V-ます', a: 'kira-kira pada jam itu', c: [['7時[しちじ]ごろ起[お]きます。', 'Bangun sekitar jam 7.']], n: 'Kalau tidak pasti, ganti に dengan ごろ.' }
      ],
      tips: 'Jadwal kerja dan kereta di Jepang sering ditulis dengan format 24 jam: 14:30 berarti 午後2時半.' },
    { k: 'rumah', L: 7, jenis: 'Tempat', judul: 'Di dalam rumah', jp: '日本[にほん]の家[いえ]',
      w: [
        ['genkan', '玄関[げんかん]', 'pintu masuk, tempat melepas sepatu', '玄関[げんかん]でくつを脱[ぬ]いでください。', 'Tolong lepas sepatu di pintu masuk.'],
        ['daidokoro', '台所[だいどころ]', 'dapur', '台所[だいどころ]に冷蔵庫[れいぞうこ]があります。', 'Di dapur ada kulkas.'],
        ['ofuro', 'お風呂[ふろ]', 'kamar mandi, bak mandi', 'お風呂[ふろ]は1階[いっかい]です。', 'Kamar mandinya di lantai 1.'],
        ['toire', 'トイレ', 'toilet', 'すみません。トイレはどこですか？', 'Permisi, toiletnya di mana?'],
        ['kaidan', '階段[かいだん]', 'tangga', 'ここに階段[かいだん]があります。', 'Di sini ada tangga.'],
        ['heya', '部屋[へや]', 'kamar, ruangan', '2階[にかい]に部屋[へや]が3[みっ]つあります。', 'Di lantai 2 ada tiga kamar.'],
        ['ima', '居間[いま]', 'ruang keluarga', '居間[いま]でテレビを見[み]ます。', 'Saya menonton TV di ruang keluarga.'],
        ['niwa', '庭[にわ]', 'halaman, taman rumah', '庭[にわ]は広[ひろ]くないです。', 'Halamannya tidak luas.'],
        ['beranda', 'ベランダ', 'balkon', 'ここはベランダです。', 'Ini balkon.']
      ],
      pola: [
        { p: 'ここは〔tempat〕です', a: 'ini / di sini adalah …', c: [['ここは台所[だいどころ]です。', 'Ini dapur.'], ['ここは私[わたし]の部屋[へや]です。', 'Ini kamar saya.']], n: 'Dipakai saat menunjukkan ruangan kepada orang lain.' },
        { p: '〔tempat〕に N があります', a: 'di … ada (benda)', c: [['庭[にわ]に木[き]があります。', 'Di halaman ada pohon.'], ['1階[いっかい]にトイレはありません。', 'Di lantai 1 tidak ada toilet.']], n: 'Bentuk tidak ada: ありません atau ないです. Jumlah diletakkan sebelum あります: 部屋が3つあります.' }
      ],
      tips: 'Di 玄関 sepatu dilepas dan diletakkan dengan ujung menghadap ke pintu, supaya mudah dipakai saat pulang.' },
    { k: 'sarapan', L: 5, jenis: 'Makanan', judul: 'Meja sarapan', jp: '朝[あさ]ご飯[はん]',
      w: [
        ['gohan', 'ご飯[はん]', 'nasi; makan', '朝[あさ]、ご飯[はん]を食[た]べます。', 'Pagi hari saya makan nasi.'],
        ['misoshiru', 'みそ汁[しる]', 'sup miso', 'みそ汁[しる]が好[す]きです。', 'Saya suka sup miso.'],
        ['tamago', '卵[たまご]', 'telur', '卵[たまご]は、よく食[た]べます。', 'Saya sering makan telur.'],
        ['pan', 'パン', 'roti', '私[わたし]は、いつもパンを食[た]べます。', 'Saya selalu makan roti.'],
        ['kudamono', '果物[くだもの]', 'buah', '果物[くだもの]も食[た]べます。', 'Saya juga makan buah.'],
        ['yooguruto', 'ヨーグルト', 'yogurt', 'ヨーグルトは好[す]きじゃないです。', 'Saya tidak suka yogurt.'],
        ['gyuunyuu', '牛乳[ぎゅうにゅう]', 'susu', '牛乳[ぎゅうにゅう]は、あまり飲[の]みません。', 'Saya jarang minum susu.'],
        ['koohii', 'コーヒー', 'kopi', '毎朝[まいあさ]、コーヒーを飲[の]みます。', 'Setiap pagi saya minum kopi.'],
        ['ocha', 'お茶[ちゃ]', 'teh (hijau)', 'お茶[ちゃ]、お願[ねが]いします。', 'Minta teh, ya.'],
        ['mizu', '水[みず]', 'air', '水[みず]を飲[の]みます。', 'Saya minum air.']
      ],
      pola: [
        { p: 'N を 食べます ／ 飲みます', a: 'makan … / minum …', c: [['パンを食[た]べます。', 'Makan roti.'], ['お茶[ちゃ]を飲[の]みます。', 'Minum teh.']], n: 'を menandai benda yang dimakan atau diminum.' },
        { p: 'あまり V-ません', a: 'jarang / tidak begitu …', c: [['朝[あさ]ご飯[はん]は、あまり食[た]べません。', 'Saya jarang sarapan.']], n: 'あまり selalu berpasangan dengan bentuk negatif. Lawannya: いつも (selalu) dan よく (sering) + V-ます.' },
        { p: 'N が好きです ／ N は好きじゃないです', a: 'suka … / tidak suka …', c: [['果物[くだもの]が好[す]きです。', 'Saya suka buah.'], ['牛乳[ぎゅうにゅう]は好[す]きじゃないです。', 'Saya tidak suka susu.']], n: '' }
      ],
      tips: 'Sup miso diminum langsung dari mangkuknya. Isinya diambil dengan sumpit, tidak memakai sendok.' },
    { k: 'kendaraan', L: 13, jenis: 'Tempat', judul: 'Naik apa?', jp: '乗[の]り物[もの]',
      w: [
        ['densha', '電車[でんしゃ]', 'kereta', '電車[でんしゃ]で会社[かいしゃ]に行[い]きます。', 'Saya pergi ke kantor naik kereta.'],
        ['basu', 'バス', 'bus', 'このバスは、駅[えき]に行[い]きますか？', 'Apakah bus ini ke stasiun?'],
        ['takushii', 'タクシー', 'taksi', '駅[えき]からタクシーに乗[の]ります。', 'Dari stasiun saya naik taksi.'],
        ['chikatetsu', '地下鉄[ちかてつ]', 'kereta bawah tanah', '地下鉄[ちかてつ]で20分[にじゅっぷん]かかります。', 'Naik kereta bawah tanah makan waktu 20 menit.'],
        ['hikooki', '飛行機[ひこうき]', 'pesawat', '飛行機[ひこうき]で日本[にほん]に来[き]ました。', 'Saya datang ke Jepang naik pesawat.'],
        ['fune', '船[ふね]', 'kapal', '船[ふね]で2時間[にじかん]かかります。', 'Naik kapal makan waktu 2 jam.'],
        ['jitensha', '自転車[じてんしゃ]', 'sepeda', '自転車[じてんしゃ]で来[き]ます。', 'Saya datang naik sepeda.'],
        ['baiku', 'バイク', 'sepeda motor', '私[わたし]は、バイクで来[き]ます。', 'Saya datang naik motor.'],
        ['kuruma', '車[くるま]', 'mobil', '車[くるま]で5分[ごふん]です。', 'Naik mobil 5 menit.'],
        ['aruite', '歩[ある]いて', 'dengan berjalan kaki', '駅[えき]まで、歩[ある]いて10分[じゅっぷん]ぐらいです。', 'Sampai stasiun kira-kira 10 menit jalan kaki.']
      ],
      pola: [
        { p: '〔kendaraan〕で 行きます ／ 来ます', a: 'pergi / datang naik …', c: [['バスで行[い]きます。', 'Pergi naik bus.'], ['歩[ある]いて来[き]ます。', 'Datang jalan kaki.']], n: 'Kendaraan memakai で. Pengecualian: 歩いて tidak memakai で.' },
        { p: 'この〔kendaraan〕は〔tempat〕に行きますか？', a: 'apakah … ini pergi ke …?', c: [['この電車[でんしゃ]は、空港[くうこう]に行[い]きますか？', 'Apakah kereta ini ke bandara?']], n: '' },
        { p: '〔lama waktu〕かかります', a: 'makan waktu …', c: [['1時間半[いちじかんはん]かかります。', 'Makan waktu satu setengah jam.'], ['どのぐらいかかりますか？', 'Makan waktu berapa lama?']], n: 'ぐらい sesudah angka berarti “kira-kira”: 10分ぐらい.' }
      ],
      tips: 'Pintu belakang taksi di Jepang dibuka dan ditutup oleh sopir. Penumpang tidak perlu menyentuhnya.' },
    { k: 'salam', L: 1, jenis: 'Ungkapan', judul: 'Apartemen salam', jp: 'あいさつ',
      w: [
        ['ohayou', 'おはようございます', 'selamat pagi', 'おはようございます。今日[きょう]は早[はや]いですね。', 'Selamat pagi. Hari ini datang pagi, ya.'],
        ['konnichiwa', 'こんにちは', 'selamat siang, halo', 'さとうさん、こんにちは。', 'Halo, Pak Sato.'],
        ['konbanwa', 'こんばんは', 'selamat malam (saat bertemu)', 'あ、たなかさん。こんばんは。', 'Oh, Pak Tanaka. Selamat malam.'],
        ['oyasumi', 'おやすみなさい', 'selamat tidur', 'おやすみなさい。また明日[あした]。', 'Selamat tidur. Sampai besok.'],
        ['jaamata', 'じゃあ、また', 'sampai nanti', '楽[たの]しかったです。じゃあ、また。', 'Tadi menyenangkan. Sampai nanti.'],
        ['osaki', 'お先[さき]に失礼[しつれい]します', 'saya pulang lebih dulu', '6時[ろくじ]ですね。お先[さき]に失礼[しつれい]します。', 'Sudah jam 6. Saya pulang duluan, ya.'],
        ['otsukare', 'お疲[つか]れさまでした', 'terima kasih atas kerja kerasnya', 'お疲[つか]れさまでした。また明日[あした]。', 'Terima kasih untuk hari ini. Sampai besok.'],
        ['arigatou', 'ありがとうございます', 'terima kasih', 'わあ、ありがとうございます。', 'Wah, terima kasih.'],
        ['sumimasen', 'すみません', 'maaf; permisi; terima kasih', 'あ、すみません。だいじょうぶですか？', 'Aduh, maaf. Tidak apa-apa?'],
        ['gomen', 'ごめん', 'maaf (kepada teman dekat)', 'あ、ごめん！', 'Eh, maaf!']
      ],
      pola: [
        { p: '朝 おはよう ・ 昼 こんにちは ・ 夜 こんばんは', a: 'salam menurut waktu', c: [['おはようございます。', 'Selamat pagi (sopan).'], ['おはよう。', 'Pagi! (teman dekat)']], n: 'こんにちは dan こんばんは ditulis は tetapi dibaca “wa”.' },
        { p: 'お先に失礼します ↔ お疲れさまでした', a: 'yang pulang duluan ↔ yang masih tinggal', c: [['お先[さき]に失礼[しつれい]します。', 'Saya pulang lebih dulu.'], ['お疲[つか]れさまでした。', 'Terima kasih atas kerja kerasnya.']], n: 'Pasangan salam wajib di tempat kerja.' }
      ],
      tips: 'すみません bisa berarti “maaf”, “permisi”, dan juga “terima kasih” saat kamu merasa sudah merepotkan orang.' },
    { k: 'harga', L: 16, jenis: 'Belanja', judul: 'Ini berapa?', jp: 'これ、いくらですか？', alat: 'angka',
      w: [
        ['ikura', 'いくら', 'berapa (harga)', 'すみません。これ、いくらですか？', 'Permisi, ini berapa harganya?'],
        ['kore', 'これ', 'ini (dekat saya)', 'これ、ください。', 'Saya beli yang ini.'],
        ['sore', 'それ', 'itu (dekat kamu)', 'それは900円[きゅうひゃくえん]です。', 'Itu 900 yen.'],
        ['are', 'あれ', 'itu (jauh dari kita berdua)', 'あれ、いくらですか？', 'Yang di sana itu berapa?'],
        ['yasui', '安[やす]い', 'murah', '100円[ひゃくえん]？安[やす]いですね。', '100 yen? Murah, ya.'],
        ['takai', '高[たか]い', 'mahal; tinggi', 'このかばんは、ちょっと高[たか]いです。', 'Tas ini agak mahal.'],
        ['en', '円[えん]', 'yen', 'お茶[ちゃ]は150円[ひゃくごじゅうえん]です。', 'Tehnya 150 yen.'],
        ['hyaku', '百[ひゃく]', 'seratus', '300円[さんびゃくえん]です。', 'Tiga ratus yen.'],
        ['sen', '千[せん]', 'seribu', '3,000円[さんぜんえん]です。', 'Tiga ribu yen.'],
        ['man', '万[まん]', 'sepuluh ribu', '1万円[いちまんえん]でお願[ねが]いします。', 'Saya bayar dengan uang 10.000 yen.']
      ],
      pola: [
        { p: 'これ ／ それ ／ あれ、いくらですか？', a: 'ini / itu / yang di sana, berapa?', c: [['それ、いくらですか？', 'Itu berapa?'], ['じゃあ、これ、ください。', 'Kalau begitu, saya ambil yang ini.']], n: 'Pilihannya tergantung jarak benda dari pembicara dan lawan bicara.' },
        { p: 'この ／ その ／ あの ＋ N', a: 'benda ini / itu / di sana', c: [['あのかばん、いくらですか？', 'Tas yang di sana itu berapa?']], n: 'これ berdiri sendiri. Kalau diikuti nama benda, pakai この: このかばん.' }
      ],
      tips: 'Awas bunyi yang berubah: 300 さんびゃく, 600 ろっぴゃく, 800 はっぴゃく, 3.000 さんぜん, 8.000 はっせん.' }
  ],
  kanji: [['朝[あさ]', 'pagi'], ['昼[ひる]', 'siang'], ['夜[よる]', 'malam'], ['5時[ごじ]', 'jam 5'], ['10分[じゅっぷん]', '10 menit'], ['半[はん]', 'setengah'], ['家[いえ]', 'rumah'], ['水[みず]', 'air'], ['食[た]べます', 'makan'], ['飲[の]みます', 'minum'], ['百[ひゃく]', 'seratus'], ['千[せん]', 'seribu'], ['万[まん]', 'sepuluh ribu'], ['円[えん]', 'yen']],

  cho: [
    { m: 'waktu', q: 'Jam berapa Budi bangun?', s: [['f1', 'ブディさんは、朝[あさ]、何時[なんじ]に起[お]きますか？'], ['m1', '6時半[ろくじはん]に起[お]きます。'], ['f1', '早[はや]いですね。']], a: ['jam:6:30', 'jam:6:0', 'jam:7:30', 'jam:5:30'], x: '6時半 (ろくじはん) = 06.30. 半 berarti lewat 30 menit.' },
    { m: 'waktu', q: 'Apa yang Sari lakukan pada malam hari?', s: [['m1', 'サリさん、夜[よる]は、何[なに]をしますか？'], ['f2', 'そうですねえ。日本語[にほんご]を勉強[べんきょう]します。'], ['m1', 'ゲームは？'], ['f2', 'ゲームは、しません。11時[じゅういちじ]ごろ寝[ね]ます。']], a: ['Belajar bahasa Jepang', 'Bermain gim', 'Menonton TV', 'Berolahraga'], x: '日本語を勉強します = belajar bahasa Jepang. Gim disebut, tetapi Sari menjawab しません (tidak).' },
    { m: 'waktu', q: 'Jam berapa kerja dimulai?', s: [['m2', '仕事[しごと]は、午前[ごぜん]8時半[はちじはん]からです。'], ['f1', '午前[ごぜん]8時[はちじ]ですか？'], ['m2', 'いえ、8時半[はちじはん]です。'], ['f1', 'はい、わかりました。']], a: ['08.30', '08.00', '20.30', '09.30'], x: '午前8時半 = 08.30. Sari salah dengar “8時”, lalu dibetulkan menjadi 8時半.' },
    { m: 'rumah', q: 'Bagian rumah mana yang sedang ditunjukkan?', s: [['m1', 'どうぞ。入[はい]ってください。ここは、玄関[げんかん]です。'], ['f1', 'はい。'], ['m1', 'ここで、くつを脱[ぬ]いでください。']], a: ['genkan', 'ofuro', 'daidokoro', 'kaidan'], x: '玄関 (げんかん) adalah pintu masuk, tempat melepas sepatu (くつを脱ぐ).' },
    { m: 'rumah', q: 'Di mana toiletnya?', s: [['f1', 'すみません。トイレは、どこですか？'], ['m2', '2階[にかい]にあります。1階[いっかい]は、お風呂[ふろ]です。'], ['f1', 'わかりました。ありがとうございます。']], a: ['Di lantai 2', 'Di lantai 1', 'Di dekat pintu masuk', 'Di halaman'], x: 'トイレは2階にあります. Yang di lantai 1 adalah お風呂 (kamar mandi).' },
    { m: 'sarapan', q: 'Apa yang biasa Budi makan untuk sarapan?', s: [['f2', 'ブディさん、朝[あさ]ご飯[はん]は、いつも何[なに]を食[た]べますか？'], ['m1', 'パンと卵[たまご]を食[た]べます。'], ['f2', 'ご飯[はん]は、食[た]べますか？'], ['m1', 'ご飯[はん]は、あまり食[た]べません。']], a: ['pan+tamago', 'gohan+tamago', 'pan+kudamono', 'gohan+misoshiru'], x: 'パンと卵 = roti dan telur. Nasi: あまり食べません (jarang).' },
    { m: 'sarapan', q: 'Apa yang akan diminum Sari?', s: [['m2', 'サリさん、何[なに]、飲[の]みますか？コーヒー？'], ['f1', 'コーヒーは、ちょっと……。お茶[ちゃ]、お願[ねが]いします。'], ['m2', 'はい、お茶[ちゃ]。どうぞ。']], a: ['ocha', 'koohii', 'gyuunyuu', 'mizu'], x: 'コーヒーはちょっと…… adalah cara halus untuk menolak. Sari minta お茶.' },
    { m: 'kendaraan', q: 'Hari ini Pak Tanaka datang naik apa?', s: [['f1', '田中[たなか]さんは、何[なん]で会社[かいしゃ]に来[き]ますか？'], ['m1', '自転車[じてんしゃ]で来[き]ます。でも、雨[あめ]の日[ひ]は、バスです。'], ['f1', '今日[きょう]は、雨[あめ]ですね。'], ['m1', 'ええ。今日[きょう]は、バスで来[き]ました。']], a: ['basu', 'jitensha', 'densha', 'kuruma'], x: 'Biasanya naik sepeda, tetapi pada hari hujan (雨の日) naik bus. Hari ini hujan.' },
    { m: 'kendaraan', q: 'Berapa lama ke bandara kalau naik kereta?', s: [['f2', 'すみません。空港[くうこう]まで、どのぐらいかかりますか？'], ['m1', '電車[でんしゃ]で40分[よんじゅっぷん]ぐらいです。バスは、1時間[いちじかん]かかります。'], ['f2', 'そうですか。ありがとうございます。']], a: ['Kira-kira 40 menit', 'Kira-kira 14 menit', '1 jam', '1 jam 40 menit'], x: '電車で40分ぐらい. Yang 1 jam (1時間) adalah bus.' },
    { m: 'salam', q: 'Percakapan ini terjadi pada saat apa?', s: [['f1', 'お先[さき]に失礼[しつれい]します。'], ['m1', 'あ、お疲[つか]れさまでした。']], a: ['Saat pulang lebih dulu dari kantor', 'Saat bertemu di pagi hari', 'Saat menerima hadiah', 'Saat mau tidur'], x: 'お先に失礼します diucapkan orang yang pulang lebih dulu. Balasannya お疲れさまでした.' },
    { m: 'salam', q: 'Apa balasan yang paling tepat?', s: [['m1', 'これ、プレゼントです。どうぞ。']], a: ['わあ、ありがとうございます。', 'お疲[つか]れさまでした。', 'おやすみなさい。', 'じゃあ、また。'], x: 'Saat menerima sesuatu, ucapkan ありがとうございます.' },
    { m: 'salam', q: 'Kapan mereka bertemu?', s: [['f2', '田中[たなか]さん、こんばんは。'], ['m1', 'あ、サリさん。こんばんは。']], a: ['yoru', 'asa', 'hiru'], x: 'こんばんは dipakai saat bertemu di malam hari.' },
    { m: 'harga', q: 'Berapa harga tasnya?', s: [['f1', 'すみません。このかばん、いくらですか？'], ['m2', '2,800円[にせんはっぴゃくえん]です。'], ['f1', 'そうですか。じゃあ、これ、ください。']], a: ['2.800 yen', '2.080 yen', '1.800 yen', '2.300 yen'], x: 'にせん (2.000) + はっぴゃく (800) = 2.800 yen.' },
    { m: 'harga', q: 'Barang mana yang dibeli?', s: [['f2', 'すみません。あの傘[かさ]、いくらですか？'], ['m1', 'あれは、1,500円[せんごひゃくえん]です。'], ['f2', 'そうですか。この帽子[ぼうし]は？'], ['m1', '900円[きゅうひゃくえん]です。'], ['f2', 'じゃあ、これ、ください。']], a: ['boushi', 'kasa', 'kaban', 'kutsu'], x: 'Ia mengatakan これ (yang dekat dengannya), yaitu この帽子 seharga 900 yen.' },
    { m: 'kendaraan', q: 'Stasiun apa yang berikutnya?', s: [['f4', '次[つぎ]は、青空[あおぞら]、青空[あおぞら]です。お出口[でぐち]は、右側[みぎがわ]です。'], ['f1', 'すみません。次[つぎ]は、どこですか？'], ['m1', '青空[あおぞら]ですよ。']], a: ['青空[あおぞら]', '朝日台[あさひだい]', '夕[ゆう]なぎ', '星見坂[ほしみざか]'], x: '次は〜です = berikutnya …. Pengumuman menyebut 青空 dua kali.' }
  ],

  dok: [
    { t: 'isi', m: 'waktu', j: '毎朝[まいあさ]、6時[ろくじ]＿起[お]きます。', i: 'Setiap pagi saya bangun jam 6.', a: ['に', 'を', 'で', 'が'], x: 'Jam yang pasti memakai に: 6時に起きます.' },
    { t: 'isi', m: 'waktu', j: 'だいたい、11時[じゅういちじ]＿寝[ね]ます。', i: 'Biasanya saya tidur sekitar jam 11.', a: ['ごろ', 'から', 'まで', 'を'], x: 'ごろ = sekitar (waktu tidak pasti). だいたい juga berarti “kira-kira, biasanya”.' },
    { t: 'isi', m: 'sarapan', j: '私[わたし]は、いつもパン＿食[た]べます。', i: 'Saya selalu makan roti.', a: ['を', 'に', 'で', 'へ'], x: 'Benda yang dimakan memakai を.' },
    { t: 'isi', m: 'sarapan', j: '朝[あさ]ご飯[はん]は、あまり＿。', i: 'Saya jarang sarapan.', a: ['食[た]べません', '食[た]べます', '食[た]べました', '食[た]べましょう'], x: 'あまり selalu diikuti bentuk negatif: 食べません.' },
    { t: 'isi', m: 'rumah', j: '台所[だいどころ]＿冷蔵庫[れいぞうこ]があります。', i: 'Di dapur ada kulkas.', a: ['に', 'で', 'を', 'へ'], x: 'Keberadaan benda: 〔tempat〕に N があります.' },
    { t: 'isi', m: 'rumah', j: '2階[にかい]に部屋[へや]が＿あります。', i: 'Di lantai 2 ada tiga kamar.', a: ['3[みっ]つ', '3階[さんがい]', '3時[さんじ]', '3円[さんえん]'], x: 'Menghitung ruangan atau benda memakai 〜つ: みっつ. 階 = lantai, 時 = jam, 円 = yen.' },
    { t: 'isi', m: 'kendaraan', j: '電車[でんしゃ]＿会社[かいしゃ]に行[い]きます。', i: 'Saya pergi ke kantor naik kereta.', a: ['で', 'を', 'が', 'に'], x: 'Alat atau kendaraan memakai で.' },
    { t: 'isi', m: 'kendaraan', j: 'このバスは、病院[びょういん]＿行[い]きますか？', i: 'Apakah bus ini ke rumah sakit?', a: ['に', 'を', 'で', 'が'], x: 'Tempat tujuan memakai に: 病院に行きます.' },
    { t: 'isi', m: 'kendaraan', j: '車[くるま]で30分[さんじゅっぷん]ぐらい＿。', i: 'Naik mobil makan waktu kira-kira 30 menit.', a: ['かかります', '乗[の]ります', '起[お]きます', 'あります'], x: 'Lama waktu memakai かかります.' },
    { t: 'isi', m: 'harga', j: 'Ａ：すみません。＿かばん、いくらですか？', i: 'Permisi, tas yang di sana itu berapa? (jauh dari kalian berdua)', a: ['あの', 'あれ', 'これ', 'それ'], x: 'Diikuti nama benda, jadi pakai あの. あれ berdiri sendiri tanpa nama benda.' },
    { t: 'isi', m: 'salam', j: 'Ａ：お先[さき]に失礼[しつれい]します。\nＢ：＿。', i: 'Temanmu pulang lebih dulu dari kantor. Apa jawabmu?', a: ['お疲[つか]れさまでした', 'おはようございます', 'いただきます', 'はじめまして'], x: 'Balasan untuk orang yang pulang duluan: お疲れさまでした.' },
    { t: 'baca', m: 'waktu', j: '夜', i: 'Bagaimana cara membaca kanji ini?', a: ['よる', 'ひる', 'あさ', 'はん'], x: '夜 = よる (malam). 昼 = ひる, 朝 = あさ, 半 = はん.' },
    { t: 'baca', m: 'harga', j: '3,600円', i: 'Bagaimana cara membaca harga ini?', a: ['さんぜんろっぴゃくえん', 'さんせんろっぴゃくえん', 'さんぜんろくひゃくえん', 'さんびゃくろくじゅうえん'], x: '3.000 dibaca さんぜん dan 600 dibaca ろっぴゃく.' },
    { t: 'gambar', m: 'rumah', g: 'ofuro', j: 'ここは＿です。', i: 'Ruangan apa ini?', a: ['お風呂[ふろ]', '台所[だいどころ]', '玄関[げんかん]', '階段[かいだん]'], x: 'Gambarnya bak mandi: お風呂 (おふろ).' },
    { t: 'susun', m: 'kendaraan', i: 'Kereta ini ke bandara?', a: ['この', '電車[でんしゃ]は、', '空港[くうこう]に', '行[い]きますか？'], o: [[2, 0, 1, 3]], x: 'この＋benda＋は＋tujuan＋に＋行きますか.' },
    { t: 'susun', m: 'sarapan', i: 'Saya jarang minum susu.', a: ['牛乳[ぎゅうにゅう]は、', 'あまり', '飲[の]みません。'], o: [[1, 0, 2]], x: 'あまり selalu dipakai bersama bentuk negatif: 飲みません.' },
    { t: 'bacaan', m: 'waktu', r: ['daftar', 'ブディの一日[いちにち]', [['5:30', '起[お]きます'], ['6:00', '朝[あさ]ご飯[はん]を食[た]べます'], ['7:15', '電車[でんしゃ]に乗[の]ります'], ['8:00', '仕事[しごと]'], ['12:00', '昼休[ひるやす]み'], ['22:30', '寝[ね]ます']]], i: 'Jam berapa Budi naik kereta?', a: ['07.15', '06.00', '08.00', '05.30'], x: '電車に乗ります (naik kereta) ada di baris 7:15.' },
    { t: 'bacaan', m: 'waktu', r: '^', i: 'Kalimat mana yang benar tentang Budi?', a: ['10時半[じゅうじはん]に寝[ね]ます。', '5時[ごじ]に起[お]きます。', '仕事[しごと]は9時[くじ]からです。', '昼休[ひるやす]みは1時[いちじ]からです。'], x: '22:30 = 午後10時半. Bangun 5:30 (5時半), kerja mulai 8:00, istirahat mulai 12:00.' },
    { t: 'bacaan', m: 'rumah', r: ['rumah', 'あさひハウス', [['部屋[へや]', '4つ'], ['台所[だいどころ]', '○'], ['お風呂[ふろ]', '○'], ['トイレ', '2つ'], ['庭[にわ]', '○'], ['ベランダ', '×']]], i: 'Apa yang TIDAK ada di rumah ini?', a: ['Balkon', 'Halaman', 'Dapur', 'Toilet'], x: 'Tanda × ada di ベランダ (balkon).' },
    { t: 'bacaan', m: 'sarapan', r: ['menu', '朝[あさ]のセット　6:30〜10:30', [['Ａ　パン・卵[たまご]・コーヒー', '450円'], ['Ｂ　ご飯[はん]・みそ汁[しる]・卵[たまご]', '500円'], ['Ｃ　パン・ヨーグルト・果物[くだもの]', '550円']]], i: 'Kamu ingin makan nasi dan sup miso. Berapa yang kamu bayar?', a: ['500 yen', '450 yen', '550 yen', '1.050 yen'], x: 'ご飯 dan みそ汁 ada di set Ｂ, 500円.' },
    { t: 'bacaan', m: 'sarapan', r: '^', i: 'Kapan kamu masih bisa memesan set ini?', a: ['午前[ごぜん]9時[くじ]', '午前[ごぜん]11時[じゅういちじ]', '午後[ごご]1時[いちじ]', '夜[よる]8時[はちじ]'], x: 'Set pagi hanya 6:30–10:30, jadi yang cocok 午前9時.' },
    { t: 'bacaan', m: 'kendaraan', r: ['papan', '電車[でんしゃ]', [['8:05', '各停[かくてい]', '青空[あおぞら]', '1番線[いちばんせん]'], ['8:12', '快速[かいそく]', '夕[ゆう]なぎ', '2番線[にばんせん]'], ['8:20', '各停[かくてい]', '星見坂[ほしみざか]', '3番線[さんばんせん]']]], i: 'Kamu mau ke 夕なぎ. Kamu harus menunggu di mana?', a: ['Peron 2', 'Peron 1', 'Peron 3', 'Halte bus'], x: '夕なぎ berangkat 8:12 dari 2番線 (peron 2).' },
    { t: 'bacaan', m: 'harga', r: ['harga', '', [['shatsu', '1,200円'], ['kaban', '3,400円'], ['kasa', '800円']]], i: 'Uangmu 1.000 yen. Barang mana yang bisa kamu beli?', a: ['傘[かさ]', 'かばん', 'Ｔシャツ', 'かばんと傘[かさ]'], x: 'Hanya payung (傘) 800円 yang tidak lebih dari 1.000円.' },
    { t: 'bacaan', m: 'kendaraan', r: ['chat', '田中[たなか]さん', [['k', 'ブディさん、明日[あした]は、何[なん]で来[き]ますか？'], ['s', 'バイクで来[き]ます。20分[にじゅっぷん]ぐらいです。'], ['k', '明日[あした]は、雨[あめ]ですよ。'], ['s', 'そうですか。じゃあ、バスで来[き]ます。']]], i: 'Besok Budi datang naik apa?', a: ['basu', 'baiku', 'densha', 'aruite'], x: 'Awalnya バイク, tetapi karena besok hujan Budi mengganti: じゃあ、バスで来ます.' },
    { t: 'bacaan', m: 'salam', r: ['memo', '', 'サリさんへ\nおはようございます。\n朝[あさ]ご飯[はん]は、台所[だいどころ]にあります。\nコーヒーもありますよ。\n　　　　　　木村[きむら]'], i: 'Apa isi memo ini?', a: ['Sarapan dan kopi sudah ada di dapur', 'Sari diminta membuat sarapan', 'Kimura minta dibelikan kopi', 'Sari diminta bangun jam 6'], x: '台所にあります = ada di dapur. コーヒーもあります = kopi juga ada.' }
  ]
};
