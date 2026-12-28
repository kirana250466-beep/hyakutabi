/* Journey 5: Wakabano. Diacak dari Pelajaran 9, 6, 4, 14, 10, 17. */
J[5] = {
  n: 5, kana: 'わかばの', nama: '若葉野', romaji: 'Wakabano', waktu: 'pagi', arti: 'ladang daun muda', warna: '#2B8A57',
  label: { furaidopoteto: 'kentang goreng' },
  materi: [
    { k: 'sehari', L: 9, jenis: 'Waktu', judul: 'Satu hari Ken', jp: '一日[いちにち]', alat: 'jam',
      w: [
        ['shawaa', 'シャワーを浴[あ]びます', 'mandi (shower)', '毎朝[まいあさ]、シャワーを浴[あ]びます。', 'Setiap pagi saya mandi.'],
        ['hamigaki', '歯[は]をみがきます', 'menyikat gigi', '朝[あさ]ご飯[はん]のあと、歯[は]をみがきます。', 'Setelah sarapan saya menyikat gigi.'],
        ['dekakemasu', '出[で]かけます', 'berangkat, keluar rumah', '7時[しちじ]40分[よんじゅっぷん]に出[で]かけます。', 'Saya berangkat jam 7.40.'],
        ['hajimarimasu', '始[はじ]まります', 'mulai', '仕事[しごと]は、9時[くじ]に始[はじ]まります。', 'Pekerjaan mulai jam 9.'],
        ['hatarakimasu', '働[はたら]きます', 'bekerja', '工場[こうじょう]で働[はたら]きます。', 'Saya bekerja di pabrik.'],
        ['yasumimasu', '休[やす]みます', 'beristirahat', '12時[じゅうにじ]から1時[いちじ]まで休[やす]みます。', 'Saya istirahat dari jam 12 sampai jam 1.'],
        ['owarimasu', '終[お]わります', 'selesai', '仕事[しごと]は、6時[ろくじ]に終[お]わります。', 'Pekerjaan selesai jam 6.'],
        ['kaerimasu', '帰[かえ]ります', 'pulang', 'バスでうちに帰[かえ]ります。', 'Saya pulang naik bus.'],
        ['bangohan', '晩[ばん]ご飯[はん]を食[た]べます', 'makan malam', '7時半[しちじはん]ごろ、晩[ばん]ご飯[はん]を食[た]べます。', 'Sekitar jam setengah delapan saya makan malam.'],
        ['benkyoushimasu', '日本語[にほんご]を勉強[べんきょう]します', 'belajar bahasa Jepang', '毎晩[まいばん]、日本語[にほんご]を勉強[べんきょう]します。', 'Setiap malam saya belajar bahasa Jepang.']
      ],
      pola: [
        { p: 'N1から N2まで', a: 'dari … sampai …', c: [['仕事[しごと]は、9時[くじ]から6時[ろくじ]までです。', 'Pekerjaannya dari jam 9 sampai jam 6.'], ['月曜日[げつようび]から金曜日[きんようび]まで働[はたら]きます。', 'Saya bekerja dari Senin sampai Jumat.']], n: 'Bisa untuk waktu, bisa juga untuk tempat: うちから会社まで.' },
        { p: 'N（jam）に V-ます ／ N（jam）ごろ、V-ます', a: '… jam … / … sekitar jam …', c: [['仕事[しごと]は、何時[なんじ]に終[お]わりますか？', 'Pekerjaanmu selesai jam berapa?'], ['6時[ろくじ]ごろ、終[お]わります。', 'Selesai sekitar jam 6.']], n: 'に untuk jam yang tepat, ごろ untuk perkiraan.' }
      ],
      tips: 'Di Jepang, datang lima menit sebelum jam mulai dianggap tepat waktu. Kalau bakal terlambat, segera beri kabar.' },
    { k: 'burger', L: 6, jenis: 'Tempat', judul: 'Restoran burger', jp: 'ハンバーガーの店[みせ]', alat: 'hitung',
      w: [
        ['chiizubaagaa', 'チーズバーガー', 'burger keju', 'チーズバーガー、1[ひと]つください。', 'Minta satu burger keju.'],
        ['chikin', 'チキン', 'ayam goreng', 'チキンも、お願[ねが]いします。', 'Ayam gorengnya juga, ya.'],
        ['poteto', 'ポテト', 'kentang goreng', 'ポテトは、大[おお]きいサイズで、お願[ねが]いします。', 'Kentangnya yang ukuran besar, ya.'],
        ['setto', 'セット', 'paket', 'チーズバーガーのセット、ください。', 'Minta paket burger keju.'],
        ['koora', 'コーラ', 'kola', '飲[の]み物[もの]は、コーラにします。', 'Minumnya saya pilih kola.'],
        ['juusu', 'ジュース', 'jus', 'オレンジジュースは、ありますか？', 'Ada jus jeruk?'],
        ['saizu', 'サイズ', 'ukuran', 'サイズは、どうしますか？', 'Ukurannya yang mana?'],
        ['tennai', '店内[てんない]で', 'makan di sini', '店内[てんない]で食[た]べます。', 'Saya makan di sini.'],
        ['mochikaeri', '持[も]ち帰[かえ]り', 'dibawa pulang', '持[も]ち帰[かえ]りで、お願[ねが]いします。', 'Dibawa pulang, ya.'],
        ['tenin', '店員[てんいん]さん', 'pegawai toko', '店員[てんいん]さんに注文[ちゅうもん]します。', 'Saya memesan ke pegawainya.']
      ],
      pola: [
        { p: 'Nは、何にしますか？ ― Nにします', a: 'mau pilih apa? ― saya pilih …', c: [['お飲[の]み物[もの]は、何[なに]にしますか？', 'Minumnya mau apa?'], ['コーラにします。', 'Saya pilih kola.']], n: 'に menandai pilihanmu.' },
        { p: 'Nで、お願いします', a: 'yang …, ya', c: [['持[も]ち帰[かえ]りで、お願[ねが]いします。', 'Dibawa pulang, ya.'], ['小[ちい]さいサイズで、お願[ねが]いします。', 'Yang ukuran kecil, ya.']], n: 'で menunjukkan cara atau pilihan.' }
      ],
      tips: 'Kasir hampir selalu bertanya 店内ですか？お持ち帰りですか？ Jawab saja 店内で atau 持ち帰りで. Menu juga boleh ditunjuk: これをください.' },
    { k: 'kakek', L: 4, jenis: 'Orang', judul: 'Di rumah kakek Ken', jp: 'ご家族[かぞく]', alat: 'umur',
      w: [
        ['ojiisan', 'おじいさん', 'kakek', 'ケンさんのおじいさんは、80歳[はちじゅっさい]です。', 'Kakek Ken berumur 80 tahun.'],
        ['obaasan', 'おばあさん', 'nenek', 'おばあさんは、とても元気[げんき]です。', 'Neneknya sehat sekali.'],
        ['otousan', 'お父[とう]さん', 'ayah (orang lain)', 'お父[とう]さんは、会社[かいしゃ]で働[はたら]いています。', 'Ayahnya bekerja di perusahaan.'],
        ['okaasan', 'お母[かあ]さん', 'ibu (orang lain)', 'お母[かあ]さんは、料理[りょうり]が好[す]きです。', 'Ibunya suka memasak.'],
        ['oniisan', 'お兄[にい]さん', 'kakak laki-laki (orang lain)', 'お兄[にい]さんは、大阪[おおさか]に住[す]んでいます。', 'Kakak laki-lakinya tinggal di Osaka.'],
        ['oneesan', 'お姉[ねえ]さん', 'kakak perempuan (orang lain)', 'お姉[ねえ]さんは、学生[がくせい]です。', 'Kakak perempuannya pelajar.'],
        ['akachan', '赤[あか]ちゃん', 'bayi', '赤[あか]ちゃんは、1歳[いっさい]です。', 'Bayinya berumur satu tahun.'],
        ['inu', '犬[いぬ]', 'anjing', '犬[いぬ]が1匹[いっぴき]います。', 'Ada seekor anjing.'],
        ['neko', '猫[ねこ]', 'kucing', '猫[ねこ]の名前[なまえ]は、タマです。', 'Nama kucingnya Tama.'],
        ['shashin', '写真[しゃしん]', 'foto', 'これは、家族[かぞく]の写真[しゃしん]です。', 'Ini foto keluarga.']
      ],
      pola: [
        { p: 'N（orang）は、N（tempat）に 住んでいます', a: '… tinggal di …', c: [['お兄[にい]さんは、どこに住[す]んでいますか？', 'Kakak laki-lakimu tinggal di mana?'], ['大阪[おおさか]に住[す]んでいます。', 'Tinggal di Osaka.']], n: 'Tempat tinggal memakai に, tempat bekerja memakai で: 会社で働いています.' },
        { p: 'Nは、何歳ですか？ ／ おいくつですか？', a: '… umur berapa? (biasa / sopan)', c: [['おじいさんは、おいくつですか？', 'Kakek umurnya berapa?'], ['80歳[はちじゅっさい]です。', '80 tahun.']], n: 'おいくつですか dipakai untuk orang yang dihormati.' }
      ],
      tips: 'Keluarga sendiri disebut 父, 母, 兄, 姉. Keluarga orang lain disebut お父さん, お母さん, お兄さん, お姉さん.' },
    { k: 'fasilitas', L: 14, jenis: 'Tempat', judul: 'Di sekitar stasiun', jp: '駅[えき]の近[ちか]く',
      w: [
        ['shiyakusho', '市役所[しやくしょ]', 'kantor wali kota', '市役所[しやくしょ]は、駅[えき]の前[まえ]にあります。', 'Kantor wali kota ada di depan stasiun.'],
        ['toshokan', '図書館[としょかん]', 'perpustakaan', '図書館[としょかん]は、市役所[しやくしょ]の横[よこ]です。', 'Perpustakaan di samping kantor wali kota.'],
        ['yuubinkyoku', '郵便局[ゆうびんきょく]', 'kantor pos', '郵便局[ゆうびんきょく]は、5時[ごじ]までです。', 'Kantor pos buka sampai jam 5.'],
        ['kouban', '交番[こうばん]', 'pos polisi', 'すみません。交番[こうばん]は、どこですか？', 'Permisi, pos polisi di mana?'],
        ['suupaa', 'スーパー', 'supermarket', 'スーパーは、交番[こうばん]の横[よこ]にあります。', 'Supermarket ada di samping pos polisi.'],
        ['honya', '本屋[ほんや]', 'toko buku', '本屋[ほんや]は、花屋[はなや]の横[よこ]です。', 'Toko buku di samping toko bunga.'],
        ['hanaya', '花屋[はなや]', 'toko bunga', 'きれいな花屋[はなや]ですね。', 'Toko bunganya cantik, ya.'],
        ['panya', 'パン屋[や]', 'toko roti', '駅[えき]の近[ちか]くに、パン屋[や]があります。', 'Di dekat stasiun ada toko roti.'],
        ['yakkyoku', '薬局[やっきょく]', 'apotek', '薬局[やっきょく]は、あちらです。', 'Apoteknya di sebelah sana.'],
        ['atm', 'ＡＴＭ', 'ATM', 'この近[ちか]くに、ＡＴＭはありますか？', 'Apakah ada ATM di dekat sini?']
      ],
      pola: [
        { p: 'この近くに、Nは ありますか？', a: 'apakah di dekat sini ada …?', c: [['この近[ちか]くに、薬局[やっきょく]はありますか？', 'Di dekat sini ada apotek?'], ['はい。あのパン屋[や]の横[よこ]にあります。', 'Ada. Di samping toko roti itu.']], n: 'Benda dan tempat memakai あります, orang dan hewan memakai います.' },
        { p: 'N1は、N2の 前／横／後ろに あります', a: '… ada di depan / samping / belakang …', c: [['交番[こうばん]は、駅[えき]の前[まえ]にあります。', 'Pos polisi ada di depan stasiun.'], ['バス停[てい]は、図書館[としょかん]の後[うし]ろにあります。', 'Halte bus ada di belakang perpustakaan.']], n: 'Urutannya terbalik dari bahasa Indonesia: 駅の前 = depan stasiun.' }
      ],
      tips: '交番 adalah pos polisi kecil di dekat stasiun. Di sana kamu bisa bertanya jalan atau melapor kalau kehilangan barang.' },
    { k: 'gudang', L: 10, jenis: 'Benda', judul: 'Pinjam alat kerja', jp: '道具[どうぐ]', alat: 'posisi',
      w: [
        ['doraibaa', 'ドライバー', 'obeng', 'すみません。ドライバー、貸[か]してください。', 'Permisi, tolong pinjami obeng.'],
        ['kanazuchi', '金[かな]づち', 'palu', '金[かな]づちは、ここにあります。', 'Palunya ada di sini.'],
        ['taoru', 'タオル', 'handuk', 'タオル、どうぞ。', 'Ini handuknya, silakan.'],
        ['majikku', 'マジック', 'spidol permanen', 'マジックで名前[なまえ]を書[か]いてください。', 'Tolong tulis nama dengan spidol.'],
        ['gamuteepu', 'ガムテープ', 'lakban', 'ガムテープは、机[つくえ]の上[うえ]です。', 'Lakbannya di atas meja.'],
        ['gunte', '軍手[ぐんて]', 'sarung tangan kerja', '軍手[ぐんて]をしてください。', 'Tolong pakai sarung tangan kerja.'],
        ['koodo', '延長[えんちょう]コード', 'kabel sambungan', '延長[えんちょう]コード、ありますか？', 'Ada kabel sambungan?'],
        ['danbooru', '段[だん]ボール箱[ばこ]', 'kardus', '段[だん]ボール箱[ばこ]は、机[つくえ]の下[した]です。', 'Kardusnya di bawah meja.'],
        ['kyatatsu', '脚立[きゃたつ]', 'tangga lipat', '脚立[きゃたつ]を使[つか]ってもいいですか？', 'Boleh pakai tangga lipat ini?'],
        ['houki', 'ほうき', 'sapu', 'ほうきで掃除[そうじ]します。', 'Saya membersihkan dengan sapu.']
      ],
      pola: [
        { p: 'N、貸してください ／ 貸してもらえませんか？', a: 'tolong pinjami … / boleh saya pinjam …?', c: [['すみません。ドライバー、貸[か]してもらえませんか？', 'Permisi, boleh saya pinjam obeng?'], ['はい、どうぞ。', 'Ya, silakan.']], n: '貸してもらえませんか lebih sopan daripada 貸してください.' },
        { p: 'Nを 使ってもいいですか？', a: 'boleh memakai …?', c: [['この脚立[きゃたつ]を使[つか]ってもいいですか？', 'Boleh pakai tangga lipat ini?'], ['すみません。今[いま]、使[つか]っています。', 'Maaf, sekarang sedang saya pakai.']] }
      ],
      tips: 'Setelah selesai meminjam, kembalikan sambil berkata ありがとうございました. Bentuk lampau dipakai karena urusannya sudah selesai.' },
    { k: 'akhirpekan', L: 17, jenis: 'Cerita', judul: 'Akhir pekan yang lalu', jp: '週末[しゅうまつ]に何[なに]をしましたか？', alat: 'lampau',
      w: [
        ['aimashita', '友[とも]だちに会[あ]いました', 'bertemu teman', '土曜日[どようび]、友[とも]だちに会[あ]いました。', 'Hari Sabtu saya bertemu teman.'],
        ['umi', '海[うみ]へ行[い]きました', 'pergi ke laut', 'みんなで海[うみ]へ行[い]きました。', 'Kami beramai-ramai pergi ke laut.'],
        ['tsuri', '釣[つ]りをしました', 'memancing', 'ケンさんは、釣[つ]りをしました。', 'Ken memancing.'],
        ['konsaato', 'コンサートに行[い]きました', 'pergi ke konser', '夕方[ゆうがた]、コンサートに行[い]きました。', 'Sore harinya saya pergi ke konser.'],
        ['ame', '雨[あめ]でした', 'hujan', '日曜日[にちようび]は、雨[あめ]でした。', 'Hari Minggu hujan.'],
        ['yomimashita', '本[ほん]を読[よ]みました', 'membaca buku', 'うちで本[ほん]を読[よ]みました。', 'Saya membaca buku di rumah.'],
        ['nomimashita', 'コーヒーを飲[の]みました', 'minum kopi', '2時[にじ]ごろ、コーヒーを飲[の]みました。', 'Sekitar jam 2 saya minum kopi.'],
        ['tsukurimashita', 'カレーを作[つく]りました', 'memasak kari', '昼[ひる]に、カレーを作[つく]りました。', 'Siangnya saya memasak kari.'],
        ['denwashimashita', '電話[でんわ]をしました', 'menelepon', '国[くに]の家族[かぞく]に電話[でんわ]をしました。', 'Saya menelepon keluarga di negara asal.'],
        ['shimasendeshita', '何[なに]もしませんでした', 'tidak melakukan apa-apa', '昨日[きのう]は、何[なに]もしませんでした。', 'Kemarin saya tidak melakukan apa-apa.']
      ],
      pola: [
        { p: 'V-ました ／ V-ませんでした', a: 'sudah … / tidak … (waktu lampau)', c: [['週末[しゅうまつ]は、何[なに]をしましたか？', 'Akhir pekan kamu melakukan apa?'], ['どこにも行[い]きませんでした。うちで、ゆっくりしました。', 'Saya tidak ke mana-mana. Saya bersantai di rumah.']], n: '行きます → 行きました / 行きませんでした.' },
        { p: 'N（orang）に 会います ／ 電話をします', a: 'bertemu … / menelepon …', c: [['友[とも]だちに会[あ]いました。', 'Saya bertemu teman.'], ['母[はは]に電話[でんわ]をしました。', 'Saya menelepon ibu.']], n: 'Orangnya ditandai に, bukan を.' }
      ],
      tips: 'Hari Senin di tempat kerja, obrolan sering dibuka dengan 週末は、どうでしたか？ Jawaban satu kalimat saja sudah cukup akrab.' }
  ],
  kanji: [
    ['始[はじ]まります', 'mulai'], ['終[お]わります', 'selesai'], ['帰[かえ]ります', 'pulang'], ['休[やす]みます', 'beristirahat'],
    ['働[はたら]きます', 'bekerja'], ['店員[てんいん]', 'pegawai toko'], ['犬[いぬ]', 'anjing'], ['写真[しゃしん]', 'foto'],
    ['図書館[としょかん]', 'perpustakaan'], ['本屋[ほんや]', 'toko buku'], ['花屋[はなや]', 'toko bunga'], ['市役所[しやくしょ]', 'kantor wali kota'],
    ['会[あ]います', 'bertemu'], ['海[うみ]', 'laut'], ['雨[あめ]', 'hujan'], ['電話[でんわ]', 'telepon']
  ],
  cho: [
    { m: 'sehari', q: 'Jam berapa pekerjaan Ken mulai?', s: [['f1', 'ケンさん、仕事[しごと]は、何時[なんじ]からですか？'], ['m1', '9時[くじ]からです。でも、8時半[はちじはん]ごろ、会社[かいしゃ]に着[つ]きます。']], a: ['jam:9:00', 'jam:8:30', 'jam:7:40', 'jam:18:00'], x: '9時から = mulai jam 9. 8時半ごろ adalah waktu Ken tiba di kantor.' },
    { m: 'sehari', q: 'Apa yang dilakukan Sari setelah makan malam?', s: [['m2', 'サリさん、夜[よる]は、何[なに]をしますか？'], ['f1', '7時[しちじ]ごろ、晩[ばん]ご飯[はん]を食[た]べます。それから、日本語[にほんご]を勉強[べんきょう]します。']], a: ['Belajar bahasa Jepang', 'Mandi', 'Menelepon keluarga', 'Langsung tidur'], x: 'それから = setelah itu. 日本語を勉強します = belajar bahasa Jepang.' },
    { m: 'sehari', q: 'Jam berapa mereka akan bertemu?', s: [['f2', '田中[たなか]さん、今日[きょう]、仕事[しごと]は何時[なんじ]に終[お]わりますか？'], ['m1', '5時[ごじ]に終[お]わります。'], ['f2', 'じゃあ、5時半[ごじはん]に、駅[えき]の前[まえ]で会[あ]いましょう。'], ['m1', 'わかりました。']], a: ['jam:17:30', 'jam:17:00', 'jam:18:30', 'jam:16:30'], x: 'Pekerjaan selesai 5時. Mereka bertemu 5時半 di depan stasiun.' },
    { m: 'burger', q: 'Apa yang dipesan pembeli?', s: [['f3', 'いらっしゃいませ。ご注文[ちゅうもん]は？'], ['m1', 'チーズバーガーを1[ひと]つと、ポテトを1[ひと]つください。'], ['f3', 'お飲[の]み物[もの]は、どうしますか？'], ['m1', '飲[の]み物[もの]は、だいじょうぶです。']], a: ['chiizubaagaa+furaidopoteto', 'chiizubaagaa+koora', 'chikin+furaidopoteto', 'chikin+koora'], x: 'チーズバーガーとポテト. 飲み物は、だいじょうぶです = tidak perlu minuman.' },
    { m: 'burger', q: 'Budi makan di mana, dan apa minumnya?', s: [['f1', '店内[てんない]ですか？お持[も]ち帰[かえ]りですか？'], ['m1', '持[も]ち帰[かえ]りで、お願[ねが]いします。'], ['f1', 'お飲[の]み物[もの]は、何[なに]にしますか？'], ['m1', 'コーラ……。あ、すみません。オレンジジュースにします。']], a: ['Dibawa pulang, jus jeruk', 'Dibawa pulang, kola', 'Makan di restoran, jus jeruk', 'Makan di restoran, kola'], x: '持ち帰りで = dibawa pulang. Kola dibatalkan, jadinya オレンジジュース.' },
    { m: 'burger', q: 'Kola mana yang dibeli?', s: [['f3', 'コーラのサイズは、どうしますか？'], ['f2', '大[おお]きいのは、いくらですか？'], ['f3', '300円[さんびゃくえん]です。小[ちい]さいのは、200円[にひゃくえん]です。'], ['f2', 'じゃあ、小[ちい]さいのをください。']], a: ['Yang kecil, 200 yen', 'Yang besar, 300 yen', 'Yang kecil, 300 yen', 'Yang besar, 200 yen'], x: '小さいのをください = minta yang kecil. Harganya 200円.' },
    { m: 'kakek', q: 'Siapa yang tinggal di Osaka?', s: [['m1', 'ユキさん、ご家族[かぞく]は、どこに住[す]んでいますか？'], ['f2', '父[ちち]と母[はは]は、北海道[ほっかいどう]に住[す]んでいます。兄[あに]は、大阪[おおさか]に住[す]んでいます。']], a: ['oniisan', 'otousan', 'okaasan', 'oneesan'], x: '兄は、大阪に住んでいます. Ayah dan ibunya di Hokkaido.' },
    { m: 'kakek', q: 'Berapa umur kakek Ken?', s: [['f1', 'この人[ひと]は、ケンさんのおじいさんですか？'], ['m1', 'はい、祖父[そふ]です。'], ['f1', 'おいくつですか？'], ['m1', '82歳[はちじゅうにさい]です。祖母[そぼ]は、79歳[ななじゅうきゅうさい]です。']], a: ['82 tahun', '79 tahun', '72 tahun', '89 tahun'], x: '祖父 (kakek saya) 82歳. 祖母 (nenek saya) 79歳.' },
    { m: 'kakek', q: 'Hewan apa yang ada di rumah Kimura?', s: [['m2', '木村[きむら]さんのうちに、ペットはいますか？'], ['f2', 'はい。猫[ねこ]が2匹[にひき]います。犬[いぬ]は、いません。']], a: ['neko', 'inu', 'inu+neko'], x: '猫が2匹います = ada dua kucing. 犬は、いません = tidak ada anjing.' },
    { m: 'fasilitas', q: 'Di mana apoteknya?', s: [['f1', 'すみません。この近[ちか]くに、薬局[やっきょく]はありますか？'], ['m2', 'はい。あの本屋[ほんや]の横[よこ]にありますよ。'], ['f1', '本屋[ほんや]の横[よこ]ですね。ありがとうございます。']], a: ['Di samping toko buku', 'Di depan toko buku', 'Di samping toko bunga', 'Di belakang stasiun'], x: '本屋の横 = samping toko buku.' },
    { m: 'fasilitas', q: 'Orang ini harus pergi ke mana?', s: [['m1', 'すみません。切手[きって]を買[か]いたいです。'], ['f2', '切手[きって]ですか？じゃあ、郵便局[ゆうびんきょく]ですね。市役所[しやくしょ]の前[まえ]にあります。']], a: ['yuubinkyoku', 'shiyakusho', 'honya', 'kouban'], x: '切手 = prangko, belinya di 郵便局. 市役所 hanya patokan letaknya.' },
    { m: 'gudang', q: 'Alat apa yang akhirnya dipinjam?', s: [['m1', '佐藤[さとう]さん、脚立[きゃたつ]を使[つか]ってもいいですか？'], ['m2', 'すみません。脚立[きゃたつ]は、今[いま]、使[つか]っています。'], ['m1', 'わかりました。じゃあ、ほうきを貸[か]してください。'], ['m2', 'はい、どうぞ。']], a: ['houki', 'kyatatsu', 'doraibaa', 'kanazuchi'], x: 'Tangga lipat sedang dipakai (使っています), jadi yang dipinjam ほうき.' },
    { m: 'gudang', q: 'Di mana lakbannya?', s: [['f1', 'ガムテープは、どこにありますか？机[つくえ]の上[うえ]ですか？'], ['m1', 'いえ、段[だん]ボール箱[ばこ]の中[なか]です。']], a: ['Di dalam kardus', 'Di atas meja', 'Di bawah meja', 'Di samping kardus'], x: '段ボール箱の中 = di dalam kardus.' },
    { m: 'akhirpekan', q: 'Apa yang dilakukan Yuki hari Minggu?', s: [['m1', 'ユキさん、週末[しゅうまつ]は、何[なに]をしましたか？'], ['f2', '土曜日[どようび]は、友[とも]だちに会[あ]いました。日曜日[にちようび]は、雨[あめ]でしたから、うちで本[ほん]を読[よ]みました。']], a: ['Membaca buku di rumah', 'Bertemu teman', 'Pergi ke laut', 'Tidak melakukan apa-apa'], x: 'Sabtu bertemu teman. Minggu hujan, jadi うちで本を読みました.' },
    { m: 'akhirpekan', q: 'Apakah Budi jadi pergi memancing?', s: [['f1', 'ブディさん、昨日[きのう]、釣[つ]りに行[い]きましたか？'], ['m1', 'いえ、行[い]きませんでした。雨[あめ]でしたから。'], ['f1', 'そうですか。'], ['m1', 'うちで、カレーを作[つく]りました。']], a: ['Tidak, ia memasak kari di rumah', 'Ya, bersama temannya', 'Tidak, ia pergi bekerja', 'Ya, tetapi kehujanan'], x: '行きませんでした = tidak pergi. うちでカレーを作りました = memasak kari di rumah.' }
  ],
  dok: [
    { t: 'isi', m: 'sehari', j: '昼休[ひるやす]みは、12時[じゅうにじ]＿1時[いちじ]までです。', i: 'Istirahat siangnya dari jam 12 sampai jam 1.', a: ['から', 'に', 'で', 'を'], x: '〜から〜まで = dari … sampai ….' },
    { t: 'isi', m: 'sehari', j: '毎朝[まいあさ]、7時[しちじ]40分[よんじゅっぷん]＿出[で]かけます。', i: 'Setiap pagi saya berangkat jam 7.40.', a: ['に', 'を', 'で', 'が'], x: 'Jam yang tepat ditandai に.' },
    { t: 'isi', m: 'sehari', j: '夜[よる]、シャワー＿浴[あ]びます。', i: 'Malam hari saya mandi.', a: ['を', 'に', 'で', 'が'], x: 'シャワーを浴びます = mandi dengan shower.' },
    { t: 'isi', m: 'burger', j: '飲[の]み物[もの]は、コーラ＿します。', i: 'Minumnya saya pilih kola.', a: ['に', 'が', 'で', 'も'], x: '〜にします = memilih ….' },
    { t: 'isi', m: 'burger', j: 'Ａ：店内[てんない]ですか？お持[も]ち帰[かえ]りですか？\nＢ：＿で、お願[ねが]いします。', i: 'B ingin membawa pulang makanannya.', a: ['持[も]ち帰[かえ]り', '店内[てんない]', '注文[ちゅうもん]', 'セット'], x: '持ち帰り = dibawa pulang. 店内 = di dalam restoran.' },
    { t: 'isi', m: 'kakek', j: '祖母[そぼ]は、北海道[ほっかいどう]＿住[す]んでいます。', i: 'Nenek saya tinggal di Hokkaido.', a: ['に', 'で', 'を', 'が'], x: '〔tempat〕に住んでいます. Untuk bekerja barulah で: 大阪で働いています.' },
    { t: 'isi', m: 'kakek', j: 'Ａ：ケンさんの＿は、何歳[なんさい]ですか？\nＢ：父[ちち]は、55歳[ごじゅうごさい]です。', i: 'Lengkapi pertanyaan A.', a: ['お父[とう]さん', '父[ちち]', 'お母[かあ]さん', 'お兄[にい]さん'], x: 'Ayah orang lain = お父さん. Ayah sendiri = 父.' },
    { t: 'isi', m: 'fasilitas', j: 'この近[ちか]くに、ＡＴＭは＿か？', i: 'Apakah ada ATM di dekat sini?', a: ['あります', 'います', '住[す]んでいます', '行[い]きます'], x: 'Benda dan tempat memakai あります. Orang dan hewan memakai います.' },
    { t: 'isi', m: 'fasilitas', j: '図書館[としょかん]は、市役所[しやくしょ]＿横[よこ]にあります。', i: 'Perpustakaan ada di samping kantor wali kota.', a: ['の', 'に', 'で', 'と'], x: 'N の 横 = samping N.' },
    { t: 'isi', m: 'gudang', j: 'すみません。ドライバー、＿ください。', i: 'Permisi, tolong pinjami saya obeng.', a: ['貸[か]して', '借[か]りて', '貸[か]します', '借[か]ります'], x: 'Yang memberi pinjaman lawan bicara, jadi 貸して + ください.' },
    { t: 'isi', m: 'akhirpekan', j: '土曜日[どようび]、友[とも]だち＿会[あ]いました。', i: 'Hari Sabtu saya bertemu teman.', a: ['に', 'を', 'で', 'へ'], x: '〔orang〕に会います = bertemu ….' },
    { t: 'isi', m: 'akhirpekan', j: '昨日[きのう]は、何[なに]も＿。', i: 'Kemarin saya tidak melakukan apa-apa.', a: ['しませんでした', 'しました', 'しません', 'します'], x: '何も + bentuk negatif. Karena kemarin: しませんでした.' },
    { t: 'baca', m: 'sehari', j: '帰ります', i: 'Bagaimana cara membaca kata ini?', a: ['かえります', 'はじまります', 'おわります', 'やすみます'], x: '帰ります = かえります (pulang). 始 はじ, 終 お, 休 やす.' },
    { t: 'baca', m: 'fasilitas', j: '花屋', i: 'Toko apa ini?', a: ['Toko bunga', 'Toko buku', 'Toko roti', 'Apotek'], x: '花 = bunga, 屋 = toko. 本屋 = toko buku.' },
    { t: 'gambar', m: 'gudang', g: 'kyatatsu', j: '＿を使[つか]ってもいいですか？', i: 'Benda apa ini?', a: ['脚立[きゃたつ]', '軍手[ぐんて]', '金[かな]づち', '段[だん]ボール箱[ばこ]'], x: 'Gambarnya tangga lipat: 脚立.' },
    { t: 'susun', m: 'akhirpekan', i: 'Hari Sabtu saya pergi ke laut dengan teman.', a: ['土曜日[どようび]、', '友[とも]だちと', '海[うみ]へ', '行[い]きました。'], o: [[0, 2, 1, 3]], x: '〔waktu〕、〔orang〕と + 〔tujuan〕へ + 行きました.' },
    { t: 'susun', m: 'burger', i: 'Minta satu burger keju dan satu kola.', a: ['チーズバーガーを1[ひと]つと、', 'コーラを', '1[ひと]つ', 'ください。'], x: '〔benda〕を + jumlah + ください.' },
    { t: 'bacaan', m: 'sehari', r: ['daftar', 'サリさんの一日[いちにち]', [['6:00', '起[お]きます'], ['7:30', '出[で]かけます'], ['8:30', '仕事[しごと]が始[はじ]まります'], ['12:15', '昼休[ひるやす]み'], ['17:30', '仕事[しごと]が終[お]わります'], ['20:00', '日本語[にほんご]の勉強[べんきょう]'], ['23:00', '寝[ね]ます']]], i: 'Dari mulai sampai selesai, berapa jam Sari berada di tempat kerja?', a: ['9 jam', '8 jam', '10 jam', '7 jam'], x: '8:30 始まります sampai 17:30 終わります = 9 jam, termasuk istirahat.' },
    { t: 'bacaan', m: 'sehari', r: '^', i: 'Kamu ingin mengajak Sari mengobrol saat ia tidak bekerja dan tidak belajar. Jam berapa yang cocok?', a: ['Jam 18.30', 'Jam 16.00', 'Jam 20.00', 'Jam 9.00'], x: 'Pekerjaan selesai 17:30, belajar mulai 20:00. Jadi jam 18.30 kosong.' },
    { t: 'bacaan', m: 'burger', r: ['menu', 'ハンバーガーショップ　わかば', [['チーズバーガー', '350円'], ['チキン', '400円'], ['ポテト', '220円'], ['コーラ・ジュース', '200円'], ['チーズバーガーのセット（ポテト・飲[の]み物[もの]）', '680円']]], i: 'Kamu mau burger keju, kentang, dan kola. Berapa hematnya kalau membeli set?', a: ['90 yen', '70 yen', '120 yen', 'Sama saja'], x: '350 + 220 + 200 = 770円. Set 680円, jadi hemat 90円.' },
    { t: 'bacaan', m: 'kakek', r: ['posting', 'ken', 'keluarga', '週末[しゅうまつ]、祖父[そふ]のうちに行[い]きました。\n祖父[そふ]は85歳[はちじゅうごさい]、祖母[そぼ]は80歳[はちじゅっさい]です。とても元気[げんき]です！\n猫[ねこ]のタマもいます。かわいいです。'], i: 'Siapa Tama?', a: ['Kucing', 'Adik Ken', 'Nenek Ken', 'Anjing'], x: '猫のタマ = kucing bernama Tama.' },
    { t: 'bacaan', m: 'kakek', r: '^', i: 'Berapa umur nenek Ken?', a: ['80 tahun', '85 tahun', '88 tahun', '75 tahun'], x: '祖母 (nenek saya) は 80歳. 祖父 (kakek saya) 85歳.' },
    { t: 'bacaan', m: 'fasilitas', r: ['arah', 'わかばの駅[えき]', [['↑', '市役所[しやくしょ]・図書館[としょかん]'], ['→', '郵便局[ゆうびんきょく]・交番[こうばん]'], ['←', 'スーパー・薬局[やっきょく]'], ['↓', 'バス乗[の]り場[ば]']]], i: 'Kamu mau membeli obat. Kamu harus ke arah mana?', a: ['Kiri', 'Kanan', 'Lurus', 'Berbalik ke belakang'], x: '薬局 (apotek) ada di arah ←.' },
    { t: 'bacaan', m: 'gudang', r: ['memo', '', 'ブディさんへ\n倉庫[そうこ]の段[だん]ボール箱[ばこ]を3[みっ]つ、\n事務室[じむしつ]に持[も]って来[き]てください。\n軍手[ぐんて]は、机[つくえ]の上[うえ]にあります。\n11時[じゅういちじ]までにお願[ねが]いします。\n　　　　　　木村[きむら]'], i: 'Apa yang harus dilakukan Budi?', a: ['Membawa tiga kardus ke kantor', 'Membawa tiga kardus ke gudang', 'Membereskan meja di kantor', 'Membeli sarung tangan kerja'], x: '倉庫の段ボール箱を3つ、事務室に持って来てください.' },
    { t: 'bacaan', m: 'akhirpekan', r: ['chat', 'ユキ', [['k', 'サリさん、週末[しゅうまつ]は、どうでしたか？'], ['s', '土曜日[どようび]は、友[とも]だちと海[うみ]へ行[い]きました。楽[たの]しかったです！'], ['k', 'いいですね。日曜日[にちようび]は？'], ['s', '雨[あめ]でしたから、どこにも行[い]きませんでした。国[くに]の母[はは]に電話[でんわ]をしました。']]], i: 'Apa yang dilakukan Sari hari Minggu?', a: ['Menelepon ibunya', 'Pergi ke laut', 'Bertemu Yuki', 'Bertemu teman'], x: 'Minggu hujan. 母に電話をしました = menelepon ibu.' }
  ]
};
