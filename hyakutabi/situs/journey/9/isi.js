/* Journey 9: Hananosato. Diacak dari Pelajaran 16, 1, 5, 8, 12, 13. */
J[9] = {
  n: 9, kana: 'はなのさと', nama: '花の里', romaji: 'Hananosato', waktu: 'pagi', arti: 'desa bunga', warna: '#C9527F',
  label: { nomimono: 'minuman', bentou: 'bekal' },
  materi: [
    { k: 'loak', L: 16, jenis: 'Belanja', judul: 'Pasar loak Minggu pagi', jp: 'フリーマーケット', alat: 'diskon',
      w: [
        ['osara', 'お皿[さら]', 'piring', 'きれいなお皿[さら]ですね。', 'Piringnya bagus, ya.'],
        ['koppu', 'コップ', 'gelas', 'コップを3[みっ]つください。', 'Minta tiga gelas.'],
        ['kabin', '花[か]びん', 'vas bunga', 'この花[か]びんは、500円[ごひゃくえん]です。', 'Vas bunga ini 500 yen.'],
        ['ningyou', '人形[にんぎょう]', 'boneka', '日本[にほん]の人形[にんぎょう]がほしいです。', 'Saya ingin boneka Jepang.'],
        ['manekineko', '招[まね]き猫[ねこ]', 'patung kucing pembawa rezeki', 'あの店[みせ]に、招[まね]き猫[ねこ]があります。', 'Di toko itu ada patung kucing pembawa rezeki.'],
        ['omocha', 'おもちゃ', 'mainan', '子[こ]どもに、おもちゃを買[か]いました。', 'Saya membelikan mainan untuk anak saya.'],
        ['ehagaki', '絵[え]はがき', 'kartu pos bergambar', '国[くに]の家族[かぞく]に、絵[え]はがきを書[か]きます。', 'Saya menulis kartu pos untuk keluarga di negara saya.'],
        ['furui', '古[ふる]い', 'tua, lama (barang)', 'これは、古[ふる]い時計[とけい]です。', 'Ini jam tua.'],
        ['zenbude', '全部[ぜんぶ]で', 'semuanya, total', '全部[ぜんぶ]で、900円[きゅうひゃくえん]です。', 'Semuanya 900 yen.'],
        ['otsuri', 'おつり', 'uang kembalian', '100円[ひゃくえん]のおつりです。', 'Kembaliannya 100 yen.']
      ],
      pola: [
        { p: 'N1とN2を ください。全部で いくらですか？', a: 'minta … dan …. total berapa?', c: [['このお皿[さら]とコップをください。全部[ぜんぶ]でいくらですか？', 'Minta piring ini dan gelas. Total berapa?'], ['400円[よんひゃくえん]です。', '400 yen.']] },
        { p: '〜円、お預かりします。〜円の おつりです', a: 'ucapan kasir saat menerima uang dan memberi kembalian', c: [['1,000円[せんえん]、お預[あず]かりします。', 'Saya terima 1.000 yen.'], ['600円[ろっぴゃくえん]のおつりです。ありがとうございました。', 'Kembaliannya 600 yen. Terima kasih.']] }
      ],
      tips: 'フリーマーケット sering digelar di taman atau halaman kuil pada akhir pekan. Bawa uang receh, karena banyak penjual hanya menerima tunai.' },
    { k: 'sapaan', L: 1, jenis: 'Salam', judul: 'Komik sepuluh sapaan', jp: 'あいさつ',
      w: [
        ['irasshaimase', 'いらっしゃいませ', 'selamat datang (di toko)', 'いらっしゃいませ。どうぞ。', 'Selamat datang. Silakan.'],
        ['shitsureishimasu', '失礼[しつれい]します', 'permisi (masuk atau keluar ruangan)', '失礼[しつれい]します。田中[たなか]さん、いますか？', 'Permisi. Tanaka ada?'],
        ['hai', 'はい', 'ya', 'はい、わかりました。', 'Ya, saya mengerti.'],
        ['iie', 'いいえ', 'tidak, bukan', 'いいえ、ちがいます。', 'Bukan.'],
        ['douzo', 'どうぞ', 'silakan', 'お茶[ちゃ]です。どうぞ。', 'Ini tehnya. Silakan.'],
        ['douitashimashite', 'どういたしまして', 'sama-sama', 'いえいえ、どういたしまして。', 'Ah, sama-sama.'],
        ['yoroshiku', 'よろしくお願[ねが]いします', 'mohon bantuannya', 'ブディです。よろしくお願[ねが]いします。', 'Saya Budi. Mohon bantuannya.'],
        ['ohisashiburi', 'お久[ひさ]しぶりです', 'lama tidak bertemu', 'お久[ひさ]しぶりです。お元気[げんき]ですか？', 'Lama tidak bertemu. Apa kabar?'],
        ['omedetou', 'おめでとうございます', 'selamat (atas kabar baik)', 'ご結婚[けっこん]、おめでとうございます。', 'Selamat atas pernikahannya.'],
        ['kiwotsukete', '気[き]をつけて', 'hati-hati', '雨[あめ]ですから、気[き]をつけてください。', 'Karena hujan, hati-hati, ya.']
      ],
      pola: [
        { p: 'Nですか？ ― はい、そうです ／ いえ、ちがいます', a: '…? ― ya, benar / bukan', c: [['すみません。木村[きむら]さんですか？', 'Permisi, apakah Anda Kimura?'], ['はい、そうです。', 'Ya, benar.']], n: 'いえ terdengar lebih ringan daripada いいえ.' },
        { p: 'N、おめでとうございます', a: 'selamat atas …', c: [['お誕生日[たんじょうび]、おめでとうございます。', 'Selamat ulang tahun.'], ['わあ、ありがとうございます。', 'Wah, terima kasih.']] }
      ],
      tips: 'Saat masuk ruangan kantor, ketuk pintu lalu ucapkan 失礼します. Saat keluar, ucapkan 失礼します sekali lagi.' },
    { k: 'buah', L: 5, jenis: 'Makanan', judul: 'Pasar pagi di atas truk', jp: '朝市[あさいち]',
      w: [
        ['ringo', 'りんご', 'apel', 'りんごを3[みっ]つください。', 'Minta tiga apel.'],
        ['mikan', 'みかん', 'jeruk mandarin', '冬[ふゆ]は、みかんがおいしいです。', 'Musim dingin jeruknya enak.'],
        ['banana', 'バナナ', 'pisang', '毎朝[まいあさ]、バナナを食[た]べます。', 'Setiap pagi saya makan pisang.'],
        ['ichigo', 'いちご', 'stroberi', 'いちごが、いちばん好[す]きです。', 'Saya paling suka stroberi.'],
        ['budou', 'ぶどう', 'anggur', 'このぶどう、甘[あま]いですね。', 'Anggur ini manis, ya.'],
        ['suika', 'すいか', 'semangka', '夏[なつ]に、すいかを食[た]べます。', 'Di musim panas saya makan semangka.'],
        ['momo', 'もも', 'persik', 'ももは、ちょっと高[たか]いです。', 'Persik agak mahal.'],
        ['tomato', 'トマト', 'tomat', 'トマトとチーズのサラダが好[す]きです。', 'Saya suka salad tomat dan keju.'],
        ['kyuuri', 'きゅうり', 'mentimun', 'きゅうりは、3本[さんぼん]で150円[ひゃくごじゅうえん]です。', 'Mentimunnya tiga batang 150 yen.'],
        ['ninjin', 'にんじん', 'wortel', 'カレーに、にんじんを入[い]れます。', 'Saya memasukkan wortel ke kari.']
      ],
      pola: [
        { p: 'どんなNが 好きですか？ ― Nが 好きです', a: 'suka … apa? ― suka …', c: [['どんな果物[くだもの]が好[す]きですか？', 'Suka buah apa?'], ['ももが好[す]きです。甘[あま]いですから。', 'Saya suka persik, karena manis.']] },
        { p: 'Nは、あまり 好きじゃないです', a: 'tidak begitu suka …', c: [['トマトは、好[す]きですか？', 'Suka tomat?'], ['すみません、トマトは、あまり好[す]きじゃないです。', 'Maaf, saya tidak begitu suka tomat.']], n: 'Untuk hal yang tidak disukai, が biasanya menjadi は.' }
      ],
      tips: 'Di 朝市 (pasar pagi) petani menjual hasil panennya sendiri. Label わけあり berarti ada cacat kecil, misalnya bentuknya bengkok, jadi harganya lebih murah.' },
    { k: 'dapurkantor', L: 8, jenis: 'Tempat', judul: 'Menyiapkan teh di kantor', jp: '給湯室[きゅうとうしつ]の中[なか]', alat: 'posisi',
      w: [
        ['tana', '棚[たな]', 'rak', 'コップは、棚[たな]にあります。', 'Gelasnya ada di rak.'],
        ['kyuusu', '急須[きゅうす]', 'teko teh Jepang', '急須[きゅうす]で、お茶[ちゃ]を入[い]れます。', 'Saya menyeduh teh dengan teko.'],
        ['ochappa', 'お茶[ちゃ]っ葉[ぱ]', 'daun teh', 'お茶[ちゃ]っ葉[ぱ]は、どこにありますか？', 'Daun tehnya ada di mana?'],
        ['yunomi', '湯[ゆ]のみ', 'cangkir teh Jepang', '湯[ゆ]のみを5[いつ]つ出[だ]してください。', 'Tolong keluarkan lima cangkir teh.'],
        ['oyu', 'お湯[ゆ]', 'air panas', 'すみません。お湯[ゆ]がありません。', 'Permisi, air panasnya tidak ada.'],
        ['nagashi', '流[なが]し', 'bak cuci dapur', '湯[ゆ]のみは、流[なが]しに置[お]いてください。', 'Cangkirnya tolong taruh di bak cuci.'],
        ['hikidashi', '引[ひ]き出[だ]し', 'laci', 'スプーンは、引[ひ]き出[だ]しの中[なか]です。', 'Sendoknya di dalam laci.'],
        ['gomibako', 'ごみ箱[ばこ]', 'tempat sampah', 'ごみ箱[ばこ]は、流[なが]しの横[よこ]です。', 'Tempat sampahnya di samping bak cuci.'],
        ['yoko', '横[よこ]', 'samping', '猫[ねこ]は、箱[はこ]の横[よこ]にいます。', 'Kucingnya ada di samping kotak.'],
        ['ushiro', '後[うし]ろ', 'belakang', '猫[ねこ]は、箱[はこ]の後[うし]ろにいます。', 'Kucingnya ada di belakang kotak.']
      ],
      pola: [
        { p: 'N1は、N2の 上／下／中／横／後ろに あります', a: '… ada di atas / bawah / dalam / samping / belakang …', c: [['急須[きゅうす]は、どこにありますか？', 'Tekonya ada di mana?'], ['棚[たな]の中[なか]にあります。', 'Ada di dalam rak.']] },
        { p: 'Nが、もう ありません', a: '… sudah habis', c: [['お茶[ちゃ]っ葉[ぱ]が、もうありません。', 'Daun tehnya sudah habis.'], ['じゃあ、スーパーで買[か]って来[き]てください。', 'Kalau begitu, tolong beli di supermarket.']] }
      ],
      tips: '給湯室 adalah dapur kecil di kantor untuk menyiapkan minuman. Sesudah memakai cangkir, cuci lalu kembalikan ke rak.' },
    { k: 'hanami', L: 12, jenis: 'Kegiatan', judul: 'Piknik di bawah sakura', jp: 'お花見[はなみ]の会[かい]',
      w: [
        ['sakura', '桜[さくら]', 'sakura', '桜[さくら]が、とてもきれいです。', 'Sakuranya indah sekali.'],
        ['jikan', '時間[じかん]', 'waktu, jam', '時間[じかん]は、11時[じゅういちじ]から2時[にじ]までです。', 'Waktunya dari jam 11 sampai jam 2.'],
        ['basho', '場所[ばしょ]', 'tempat', '場所[ばしょ]は、さくら公園[こうえん]です。', 'Tempatnya di Taman Sakura.'],
        ['muryou', '無料[むりょう]', 'gratis', 'お茶[ちゃ]は、無料[むりょう]です。', 'Tehnya gratis.'],
        ['minna', 'みんな', 'semua orang', 'みんなで、写真[しゃしん]を撮[と]ります。', 'Kami berfoto bersama-sama.'],
        ['shiito', 'レジャーシート', 'tikar piknik', 'レジャーシートを持[も]って行[い]きます。', 'Saya membawa tikar piknik.'],
        ['dango', 'だんご', 'dango, kue bola tepung beras', 'お花見[はなみ]で、だんごを食[た]べます。', 'Saat hanami kami makan dango.'],
        ['sanka', '参加[さんか]します', 'ikut serta', '日曜日[にちようび]のお花見[はなみ]に参加[さんか]します。', 'Saya ikut hanami hari Minggu.'],
        ['utaimasu', '歌[うた]います', 'menyanyi', 'みんなで、日本[にほん]の歌[うた]を歌[うた]います。', 'Kami menyanyikan lagu Jepang bersama-sama.'],
        ['hanashimasu', '話[はな]します', 'berbicara, mengobrol', '会社[かいしゃ]の人[ひと]と、日本語[にほんご]で話[はな]します。', 'Saya mengobrol dengan orang kantor dalam bahasa Jepang.']
      ],
      pola: [
        { p: 'N（acara）は、どこで ありますか？', a: '… diadakan di mana?', c: [['お花見[はなみ]は、どこでありますか？', 'Hanaminya diadakan di mana?'], ['さくら公園[こうえん]であります。11時[じゅういちじ]からです。', 'Di Taman Sakura. Mulai jam 11.']], n: 'Tempat acara memakai で, bukan に.' },
        { p: 'N（orang）と 行きます', a: 'pergi dengan …', c: [['だれと行[い]きますか？', 'Pergi dengan siapa?'], ['会社[かいしゃ]の人[ひと]と行[い]きます。', 'Dengan orang kantor.']] }
      ],
      tips: 'Sakura hanya mekar penuh sekitar satu minggu. Kata 満開 (まんかい) di berita berarti mekar penuh. Itulah saat terbaik untuk datang.' },
    { k: 'bandara', L: 13, jenis: 'Tempat', judul: 'Di bandara', jp: '空港[くうこう]',
      w: [
        ['kuukou', '空港[くうこう]', 'bandara', '空港[くうこう]まで、電車[でんしゃ]で行[い]きます。', 'Saya ke bandara naik kereta.'],
        ['shuppatsu', '出発[しゅっぱつ]', 'keberangkatan', '出発[しゅっぱつ]は、10時[じゅうじ]です。', 'Berangkatnya jam 10.'],
        ['okuremasu', '遅[おく]れます', 'terlambat', '飛行機[ひこうき]が、30分[さんじゅっぷん]遅[おく]れます。', 'Pesawatnya terlambat 30 menit.'],
        ['touchaku', '到着[とうちゃく]', 'kedatangan', '到着[とうちゃく]は、何時[なんじ]ですか？', 'Tibanya jam berapa?'],
        ['kokusaisen', '国際線[こくさいせん]', 'penerbangan internasional', '国際線[こくさいせん]は、3階[さんがい]です。', 'Penerbangan internasional di lantai 3.'],
        ['kokunaisen', '国内線[こくないせん]', 'penerbangan domestik', '沖縄[おきなわ]は、国内線[こくないせん]です。', 'Ke Okinawa naik penerbangan domestik.'],
        ['pasupooto', 'パスポート', 'paspor', 'パスポートを見[み]せてください。', 'Tolong tunjukkan paspornya.'],
        ['suutsukeesu', 'スーツケース', 'koper', '私[わたし]のスーツケースは、ピンクです。', 'Koper saya merah muda.'],
        ['nimotsu', '荷物[にもつ]', 'barang bawaan', '荷物[にもつ]が多[おお]いです。', 'Barang bawaannya banyak.'],
        ['mukae', '迎[むか]えに来[き]ました', 'datang menjemput', '友[とも]だちを迎[むか]えに来[き]ました。', 'Saya datang menjemput teman.']
      ],
      pola: [
        { p: 'N1から N2まで、〜で どのぐらいですか？', a: 'dari … sampai …, berapa lama naik …?', c: [['東京[とうきょう]から札幌[さっぽろ]まで、飛行機[ひこうき]でどのぐらいですか？', 'Dari Tokyo ke Sapporo berapa lama naik pesawat?'], ['1時間半[いちじかんはん]ぐらいです。', 'Kira-kira satu setengah jam.']] },
        { p: 'N（orang）を 迎えに 行きます', a: 'pergi menjemput …', c: [['明日[あした]、空港[くうこう]へ両親[りょうしん]を迎[むか]えに行[い]きます。', 'Besok saya ke bandara menjemput orang tua.'], ['いいですね。何時[なんじ]の飛行機[ひこうき]ですか？', 'Wah, asyik. Pesawat jam berapa?']] }
      ],
      tips: 'Di beberapa bandara, 国際線 dan 国内線 ada di terminal yang berbeda. Cek nomor terminalmu sebelum naik kereta supaya tidak salah turun.' }
  ],
  kanji: [
    ['花[はな]', 'bunga'], ['桜[さくら]', 'sakura'], ['古[ふる]い', 'tua, lama'], ['全部[ぜんぶ]', 'semua'],
    ['失礼[しつれい]', 'permisi, kurang sopan'], ['お湯[ゆ]', 'air panas'], ['横[よこ]', 'samping'], ['後[うし]ろ', 'belakang'],
    ['時間[じかん]', 'waktu'], ['場所[ばしょ]', 'tempat'], ['無料[むりょう]', 'gratis'], ['話[はな]します', 'berbicara'],
    ['空港[くうこう]', 'bandara'], ['出発[しゅっぱつ]', 'keberangkatan'], ['到着[とうちゃく]', 'kedatangan'], ['荷物[にもつ]', 'barang bawaan']
  ],
  cho: [
    { m: 'loak', q: 'Berapa total belanjaannya?', s: [['f1', 'すみません。このお皿[さら]とコップをください。'], ['m2', 'はい。お皿[さら]が300円[さんびゃくえん]、コップが100円[ひゃくえん]。全部[ぜんぶ]で400円[よんひゃくえん]です。']], a: ['400 yen', '300 yen', '100 yen', '500 yen'], x: '全部で = totalnya. 300円 + 100円 = 400円.' },
    { m: 'loak', q: 'Berapa uang kembaliannya?', s: [['m2', '全部[ぜんぶ]で、750円[ななひゃくごじゅうえん]です。'], ['f1', 'はい、1,000円[せんえん]です。'], ['m2', '1,000円[せんえん]、お預[あず]かりします。250円[にひゃくごじゅうえん]のおつりです。']], a: ['250 yen', '750 yen', '350 yen', '1.000 yen'], x: '〜円のおつりです = kembaliannya … yen. 1,000円 − 750円 = 250円.' },
    { m: 'loak', q: 'Barang apa yang dibeli Ana?', s: [['f3', 'その人形[にんぎょう]、かわいいですね。'], ['m2', 'ありがとうございます。この古[ふる]い花[か]びんも、きれいですよ。'], ['f3', 'あ、いいですね。じゃあ、今日[きょう]は、花[か]びんをください。']], a: ['kabin', 'ningyou', 'osara', 'manekineko'], x: 'Boneka hanya dipuji. Yang dibeli: 花びんをください.' },
    { m: 'sapaan', q: 'Apa balasan yang paling tepat?', s: [['f1', 'ありがとうございました。']], a: ['どういたしまして。', 'おめでとうございます。', '失礼[しつれい]します。', 'いらっしゃいませ。'], x: 'Terima kasih dibalas dengan どういたしまして (sama-sama).' },
    { m: 'sapaan', q: 'Kabar baik apa yang dimiliki Yuki?', s: [['m1', 'ユキさん、ご結婚[けっこん]、おめでとうございます。'], ['f2', 'わあ、ありがとうございます。']], a: ['Ia menikah', 'Ia berulang tahun', 'Ia lulus ujian', 'Ia pindah rumah'], x: 'ご結婚 = pernikahan. おめでとうございます = selamat.' },
    { m: 'buah', q: 'Buah apa yang dibeli?', s: [['m1', 'すみません。いちごは、ありますか？'], ['f1', 'ごめんなさい。いちごは、もうありません。ももは、どうですか？甘[あま]いですよ。'], ['m1', 'じゃあ、ももを2[ふた]つください。']], a: ['momo', 'ichigo', 'ringo', 'budou'], x: 'いちごは、もうありません = stroberinya sudah habis. Yang dibeli もも.' },
    { m: 'buah', q: 'Apa yang tidak begitu disukai Ken?', s: [['f1', 'ケンさんは、野菜[やさい]が好[す]きですか？'], ['m1', 'はい、好[す]きです。でも、トマトは、あまり好[す]きじゃないです。'], ['f1', 'きゅうりは？'], ['m1', 'きゅうりは、だいじょうぶです。']], a: ['tomato', 'kyuuri', 'ninjin'], x: 'トマトは、あまり好きじゃないです = tidak begitu suka tomat.' },
    { m: 'dapurkantor', q: 'Di mana daun tehnya?', s: [['f1', 'すみません。お茶[ちゃ]っ葉[ぱ]は、どこですか？'], ['m1', '棚[たな]の中[なか]にありませんか？'], ['f1', 'ありません。'], ['m1', 'あ、引[ひ]き出[だ]しの中[なか]です。']], a: ['Di dalam laci', 'Di dalam rak', 'Di samping bak cuci', 'Di belakang ketel'], x: '引き出しの中 = di dalam laci. Di rak ternyata tidak ada.' },
    { m: 'dapurkantor', q: 'Apa yang harus dibeli?', s: [['m2', 'お湯[ゆ]は、ありますか？'], ['f1', 'はい、あります。でも、お茶[ちゃ]っ葉[ぱ]がありません。'], ['m2', 'じゃあ、すみませんが、買[か]って来[き]てください。']], a: ['ochappa', 'oyu', 'yunomi', 'kyuusu'], x: 'Air panas ada. Yang tidak ada お茶っ葉 (daun teh).' },
    { m: 'hanami', q: 'Di mana dan kapan hanaminya?', s: [['f2', 'お花見[はなみ]は、どこでありますか？'], ['m1', 'さくら公園[こうえん]であります。土曜日[どようび]の12時[じゅうにじ]からです。']], a: ['Di taman, Sabtu jam 12', 'Di taman, Minggu jam 12', 'Di kuil, Sabtu jam 12', 'Di taman, Sabtu jam 2'], x: '公園 = taman. 土曜日 = Sabtu. 12時から = mulai jam 12.' },
    { m: 'hanami', q: 'Apa yang dibawa Sari?', s: [['m1', '私[わたし]は、レジャーシートを持[も]って行[い]きます。サリさんは？'], ['f1', '私[わたし]は、だんごを持[も]って行[い]きます。'], ['m1', 'じゃあ、飲[の]み物[もの]は、公園[こうえん]で買[か]いましょう。']], a: ['dango', 'shiito', 'nomimono', 'bentou'], x: 'Sari membawa だんご. Tikar dibawa yang satunya, minuman dibeli di taman.' },
    { m: 'hanami', q: 'Apa yang benar tentang acaranya?', s: [['f1', 'お花見[はなみ]の会[かい]は、いくらですか？'], ['m2', '無料[むりょう]です。食[た]べ物[もの]は、持[も]って来[き]てください。']], a: ['Gratis, makanan bawa sendiri', 'Gratis, makanan disediakan', 'Bayar, makanan disediakan', 'Bayar, makanan bawa sendiri'], x: '無料 = gratis. 食べ物は、持って来てください = makanannya bawa sendiri.' },
    { m: 'bandara', q: 'Jam berapa pesawatnya berangkat?', s: [['f4', 'お知[し]らせします。10時[じゅうじ]の札幌[さっぽろ]行[ゆ]きは、30分[さんじゅっぷん]遅[おく]れます。'], ['f1', 'え、30分[さんじゅっぷん]ですか。じゃあ、コーヒーを飲[の]みましょう。']], a: ['10.30', '10.00', '10.13', '11.30'], x: 'Jadwalnya 10時, terlambat 30分, jadi 10.30.' },
    { m: 'bandara', q: 'Untuk apa Budi datang ke bandara?', s: [['f2', 'ブディさん、どこへ行[い]きますか？'], ['m1', 'いえ、今日[きょう]は、友[とも]だちを迎[むか]えに来[き]ました。'], ['f2', 'そうですか。私[わたし]は、沖縄[おきなわ]へ行[い]きます。']], a: ['Menjemput teman', 'Pergi ke Okinawa', 'Mengantar Yuki', 'Bekerja'], x: '迎えに来ました = datang menjemput. Yang ke Okinawa itu Yuki.' },
    { m: 'bandara', q: 'Ana harus pergi ke mana?', s: [['f3', 'すみません。国際線[こくさいせん]は、ここですか？'], ['m2', 'いえ、ここは、国内線[こくないせん]です。国際線[こくさいせん]は、3階[さんがい]です。'], ['f3', '3階[さんがい]ですね。ありがとうございます。']], a: ['Lantai 3, penerbangan internasional', 'Lantai 3, penerbangan domestik', 'Lantai 1, penerbangan internasional', 'Tetap di tempat itu'], x: '国際線 = internasional, ada di 3階. Ana sekarang di 国内線 (domestik).' }
  ],
  dok: [
    { t: 'isi', m: 'loak', j: 'お皿[さら]とコップをください。＿いくらですか？', i: 'Minta piring dan gelas. Total berapa?', a: ['全部[ぜんぶ]で', '古[ふる]い', 'おつり', '無料[むりょう]'], x: '全部で = dihitung semuanya.' },
    { t: 'isi', m: 'loak', j: 'これは、＿時計[とけい]です。', i: 'Ini jam tua.', a: ['古[ふる]い', '古[ふる]いな', '古[ふる]いの', '古[ふる]く'], x: 'Kata sifat-i langsung menempel pada kata benda: 古い時計.' },
    { t: 'isi', m: 'sapaan', j: 'Ａ：ありがとうございます。\nＢ：＿。', i: 'B membalas ucapan terima kasih.', a: ['どういたしまして', 'おめでとうございます', '失礼[しつれい]します', 'お久[ひさ]しぶりです'], x: 'どういたしまして = sama-sama.' },
    { t: 'isi', m: 'sapaan', j: '＿。お元気[げんき]ですか？', i: 'Kamu bertemu teman yang sudah setahun tidak kamu jumpai.', a: ['お久[ひさ]しぶりです', 'いらっしゃいませ', 'どういたしまして', '失礼[しつれい]します'], x: 'お久しぶりです = lama tidak bertemu.' },
    { t: 'isi', m: 'buah', j: 'どんな果物[くだもの]＿好[す]きですか？', i: 'Suka buah apa?', a: ['が', 'を', 'に', 'で'], x: '好きです berpasangan dengan が.' },
    { t: 'isi', m: 'buah', j: 'トマトは、＿好[す]きじゃないです。', i: 'Saya tidak begitu suka tomat.', a: ['あまり', 'とても', 'いちばん', 'よく'], x: 'あまり + bentuk negatif = tidak begitu ….' },
    { t: 'isi', m: 'dapurkantor', j: '急須[きゅうす]は、棚[たな]＿中[なか]にあります。', i: 'Tekonya ada di dalam rak.', a: ['の', 'に', 'が', 'を'], x: '〔benda〕の中 = di dalam ….' },
    { t: 'isi', m: 'dapurkantor', j: 'お茶[ちゃ]っ葉[ぱ]が、＿ありません。', i: 'Daun tehnya sudah habis.', a: ['もう', 'とても', 'いつも', 'また'], x: 'もう ありません = sudah tidak ada, sudah habis.' },
    { t: 'isi', m: 'hanami', j: 'お花見[はなみ]は、さくら公園[こうえん]＿あります。', i: 'Hanaminya diadakan di Taman Sakura.', a: ['で', 'に', 'を', 'が'], x: 'Tempat acara memakai で. に dipakai untuk letak benda.' },
    { t: 'isi', m: 'hanami', j: '会社[かいしゃ]の人[ひと]＿行[い]きます。', i: 'Saya pergi dengan orang kantor.', a: ['と', 'を', 'で', 'へ'], x: '〔orang〕と = bersama ….' },
    { t: 'isi', m: 'bandara', j: '飛行機[ひこうき]＿、30分[さんじゅっぷん]遅[おく]れます。', i: 'Pesawatnya terlambat 30 menit.', a: ['が', 'を', 'で', 'に'], x: 'Yang terlambat memakai が: 飛行機が遅れます.' },
    { t: 'isi', m: 'bandara', j: '友[とも]だちを迎[むか]え＿来[き]ました。', i: 'Saya datang menjemput teman.', a: ['に', 'を', 'で', 'が'], x: 'Tujuan datang atau pergi memakai に: 迎えに来ました.' },
    { t: 'baca', m: 'hanami', j: '無料', i: 'Apa arti kata ini?', a: ['Gratis', 'Diskon', 'Penuh', 'Mahal'], x: '無料 (むりょう) = tanpa biaya.' },
    { t: 'baca', m: 'bandara', j: '出発', i: 'Bagaimana cara membaca kata ini?', a: ['しゅっぱつ', 'とうちゃく', 'くうこう', 'にもつ'], x: '出発 = しゅっぱつ (keberangkatan). 到着 = とうちゃく (kedatangan).' },
    { t: 'gambar', m: 'dapurkantor', g: 'yoko', j: '猫[ねこ]は、箱[はこ]の＿にいます。', i: 'Kucingnya ada di mana?', a: ['横[よこ]', '上[うえ]', '中[なか]', '下[した]'], x: 'Kucing ada di samping kotak: 横.' },
    { t: 'susun', m: 'bandara', i: 'Saya datang ke bandara menjemput teman.', a: ['空港[くうこう]へ', '友[とも]だちを', '迎[むか]えに', '来[き]ました。'], o: [[1, 0, 2, 3]], x: '〔tempat〕へ + 〔orang〕を + 迎えに来ました.' },
    { t: 'susun', m: 'hanami', i: 'Hanaminya dari jam 11 sampai jam 2.', a: ['お花見[はなみ]は、', '11時[じゅういちじ]から', '2時[にじ]まで', 'です。'], x: '〜から〜まで = dari … sampai ….' },
    { t: 'bacaan', m: 'hanami', r: ['poster', 'お花見[はなみ]の会[かい]', ['4月[しがつ]5日[いつか]　11:00〜14:00', '場所[ばしょ]：さくら公園[こうえん]', '参加費[さんかひ]：無料[むりょう]', '食[た]べ物[もの]と飲[の]み物[もの]は、持[も]って来[き]てください。', '雨[あめ]の日[ひ]は、ありません。'], 'sakura'], i: 'Apa yang harus kamu bawa?', a: ['Makanan dan minuman', 'Uang pendaftaran', 'Payung', 'Tikar piknik'], x: '食べ物と飲み物は、持って来てください.' },
    { t: 'bacaan', m: 'hanami', r: '^', i: 'Bagaimana kalau tanggal 5 April hujan?', a: ['Acaranya batal', 'Acaranya pindah ke gedung', 'Acaranya mulai jam 2', 'Acaranya tetap diadakan'], x: '雨の日は、ありません = kalau hujan, tidak diadakan.' },
    { t: 'bacaan', m: 'loak', r: ['daftar', 'フリーマーケット', [['場所[ばしょ]', '花[はな]の里[さと]神社[じんじゃ]'], ['日[ひ]', '毎週[まいしゅう]　日曜日[にちようび]'], ['時間[じかん]', '8:00〜13:00'], ['お金[かね]', 'カードは、使[つか]えません。']]], i: 'Apa yang harus kamu siapkan?', a: ['Uang tunai', 'Kartu kredit', 'Tiket masuk', 'Surat izin'], x: 'カードは、使えません = kartu tidak bisa dipakai.' },
    { t: 'bacaan', m: 'buah', r: ['harga', '', [['ringo', '120円', '1個[いっこ]'], ['banana', '150円', '5本[ごほん]'], ['ichigo', '480円', '']]], i: 'Kamu membeli dua apel dan satu ikat pisang. Berapa totalnya?', a: ['390 yen', '270 yen', '420 yen', '990 yen'], x: 'りんご 120円 × 2 = 240円, ditambah バナナ 150円 = 390円.' },
    { t: 'bacaan', m: 'dapurkantor', r: ['tanda', 'kyuutoushitsu', '給湯室[きゅうとうしつ]のルール', ['湯[ゆ]のみは、洗[あら]ってください。', '急須[きゅうす]は、棚[たな]に入[い]れてください。', 'お茶[ちゃ]っ葉[ぱ]は、ごみ箱[ばこ]に捨[す]ててください。']], i: 'Setelah selesai, tekonya harus diapakan?', a: ['Dimasukkan ke rak', 'Ditaruh di bak cuci', 'Dibuang ke tempat sampah', 'Dibawa pulang'], x: '急須は、棚に入れてください. Yang dibuang hanya daun tehnya.' },
    { t: 'bacaan', m: 'bandara', r: ['papan', '出発[しゅっぱつ]　国内線[こくないせん]', [['9:30', '沖縄[おきなわ]', '', '3番[さんばん]'], ['10:00', '札幌[さっぽろ]', '遅[おく]れ', '5番[ごばん]'], ['10:20', '福岡[ふくおか]', '', '1番[いちばん]']]], i: 'Pesawat ke mana yang terlambat?', a: ['札幌[さっぽろ]', '沖縄[おきなわ]', '福岡[ふくおか]', 'Tidak ada'], x: '遅れ = terlambat, tertulis di baris 10:00 札幌.' },
    { t: 'bacaan', m: 'bandara', r: ['chat', 'アナさん', [['k', '今[いま]、空港[くうこう]です。飛行機[ひこうき]が1時間[いちじかん]遅[おく]れます。'], ['s', 'そうですか。到着[とうちゃく]は、何時[なんじ]ですか？'], ['k', '4時[よじ]です。'], ['s', 'わかりました。じゃあ、4時[よじ]に迎[むか]えに行[い]きます。'], ['k', 'ありがとうございます！']]], i: 'Jam berapa kamu akan menjemput Ana?', a: ['Jam 4', 'Jam 3', 'Jam 1', 'Jam 5'], x: '4時に迎えに行きます. Satu jam itu lama keterlambatannya.' },
    { t: 'bacaan', m: 'loak', r: ['posting', 'sari', 'manekineko', '日曜日[にちようび]、フリーマーケットに行[い]きました。\nこの招[まね]き猫[ねこ]を買[か]いました。800円[はっぴゃくえん]でした！\nちょっと古[ふる]いです。でも、とてもかわいいです。\n来週[らいしゅう]も、行[い]きたいです。'], i: 'Apa yang benar tentang patung kucing itu?', a: ['Agak tua, tetapi lucu', 'Baru dan mahal', 'Hadiah dari teman', 'Akan dibeli minggu depan'], x: 'ちょっと古いです。でも、とてもかわいいです.' }
  ]
};
