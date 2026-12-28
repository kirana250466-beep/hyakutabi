/* Journey 11: Momijizaka. Diacak dari Pelajaran 14, 17, 4, 7, 2, 11. */
J[11] = {
  n: 11, kana: 'もみじざか', nama: '紅葉坂', romaji: 'Momijizaka', waktu: 'sore', arti: 'lereng daun momiji', warna: '#C4472B',
  materi: [
    { k: 'kotatua', L: 14, jenis: 'Tempat', judul: 'Kota tua di sore hari', jp: 'どんな町[まち]ですか？',
      w: [
        ['oshiro', 'お城[しろ]', 'kastel', 'この町[まち]には、古[ふる]いお城[しろ]があります。', 'Di kota ini ada kastel tua.'],
        ['ookii', '大[おお]きい', 'besar', '駅[えき]の前[まえ]に、大[おお]きいビルがあります。', 'Di depan stasiun ada gedung besar.'],
        ['chiisai', '小[ちい]さい', 'kecil', '小[ちい]さい家[いえ]に住[す]んでいます。', 'Saya tinggal di rumah kecil.'],
        ['atarashii', '新[あたら]しい', 'baru', 'あのホテルは、新[あたら]しいです。', 'Hotel itu baru.'],
        ['takai', '高[たか]い', 'tinggi', 'あの高[たか]いビルは、何[なん]ですか？', 'Gedung tinggi itu apa?'],
        ['hikui', '低[ひく]い', 'rendah', 'この町[まち]は、低[ひく]いビルが多[おお]いです。', 'Di kota ini banyak gedung rendah.'],
        ['yuumei', '有名[ゆうめい]', 'terkenal', 'このお寺[てら]は、とても有名[ゆうめい]です。', 'Kuil ini terkenal sekali.'],
        ['nigiyakana', 'にぎやか', 'ramai', '商店街[しょうてんがい]は、にぎやかです。', 'Jalan pertokoannya ramai.'],
        ['shizuka', '静[しず]か', 'tenang, sepi', 'この庭[にわ]は、静[しず]かです。', 'Taman ini tenang.'],
        ['kirei', 'きれい', 'indah, bersih', '秋[あき]は、紅葉[もみじ]がきれいです。', 'Musim gugur daun momijinya indah.']
      ],
      pola: [
        { p: 'どんな町ですか？ ― Adj + Nです', a: 'kota seperti apa? ― kota yang …', c: [['どんな町[まち]ですか？', 'Kotanya seperti apa?'], ['静[しず]かな町[まち]です。それに、とてもきれいです。', 'Kota yang tenang. Lagi pula indah sekali.']], n: 'Kata sifat-i: 古い町. Kata sifat-na: 静かな町, 有名な町, きれいな町.' },
        { p: 'Nには、Nが あります', a: 'di … ada …', c: [['この町[まち]には、何[なに]がありますか？', 'Di kota ini ada apa saja?'], ['古[ふる]いお城[しろ]と、有名[ゆうめい]なお寺[てら]があります。', 'Ada kastel tua dan kuil terkenal.']] }
      ],
      tips: 'きれい berakhir dengan い, tetapi termasuk kata sifat-na. Jadi yang benar きれいな町, bukan きれい町.' },
    { k: 'kenangan', L: 17, jenis: 'Cerita', judul: 'Papan perjalanan ke Kyoto', jp: '京都旅行[きょうとりょこう]', alat: 'lampau',
      w: [
        ['norimashita', '新幹線[しんかんせん]に乗[の]りました', 'naik Shinkansen', '東京[とうきょう]から、新幹線[しんかんせん]に乗[の]りました。', 'Dari Tokyo saya naik Shinkansen.'],
        ['mimashita', 'お寺[てら]を見[み]ました', 'melihat kuil', '有名[ゆうめい]なお寺[てら]を見[み]ました。', 'Saya melihat kuil terkenal.'],
        ['torimashita', '写真[しゃしん]を撮[と]りました', 'memotret', 'たくさん写真[しゃしん]を撮[と]りました。', 'Saya banyak memotret.'],
        ['kimashita', '着物[きもの]を着[き]ました', 'memakai kimono', '友[とも]だちと、着物[きもの]を着[き]ました。', 'Saya memakai kimono bersama teman.'],
        ['arukimashita', 'たくさん歩[ある]きました', 'banyak berjalan kaki', '昨日[きのう]は、たくさん歩[ある]きました。', 'Kemarin saya banyak berjalan kaki.'],
        ['kouyou', '紅葉[もみじ]がきれいでした', 'daun momijinya indah', '山[やま]の紅葉[もみじ]がきれいでした。', 'Daun momiji di gunung indah.'],
        ['tabemashita', 'アイスを食[た]べました', 'makan es krim', '抹茶[まっちゃ]のアイスを食[た]べました。', 'Saya makan es krim matcha.'],
        ['kaimashita', 'お土産[みやげ]を買[か]いました', 'membeli oleh-oleh', '会社[かいしゃ]の人[ひと]に、お土産[みやげ]を買[か]いました。', 'Saya membeli oleh-oleh untuk orang kantor.'],
        ['tomarimashita', '旅館[りょかん]に泊[と]まりました', 'menginap di ryokan', '古[ふる]い旅館[りょかん]に泊[と]まりました。', 'Saya menginap di ryokan tua.'],
        ['machigaemashita', '電車[でんしゃ]を間違[まちが]えました', 'salah naik kereta', '帰[かえ]りに、電車[でんしゃ]を間違[まちが]えました。', 'Waktu pulang saya salah naik kereta.']
      ],
      pola: [
        { p: 'V-ました。それから、V-ました', a: '… . setelah itu …', c: [['京都[きょうと]で、何[なに]をしましたか？', 'Di Kyoto kamu melakukan apa?'], ['お寺[てら]を見[み]ました。それから、着物[きもの]を着[き]ました。', 'Saya melihat kuil. Setelah itu memakai kimono.']] },
        { p: 'Nは、どうでしたか？', a: 'bagaimana …?', c: [['旅館[りょかん]は、どうでしたか？', 'Ryokannya bagaimana?'], ['ちょっと高[たか]かったです。でも、よかったです。', 'Agak mahal. Tapi bagus.']], n: 'いい menjadi よかったです.' }
      ],
      tips: 'Oleh-oleh untuk kantor biasanya kue yang dibungkus satu-satu supaya mudah dibagikan. Satu kotak untuk semua sudah cukup.' },
    { k: 'petajepang', L: 4, jenis: 'Orang', judul: 'Keluarga di seluruh Jepang', jp: 'どこに住[す]んでいますか？', alat: 'umur',
      w: [
        ['hokkaidou', '北海道[ほっかいどう]', 'Hokkaido', '両親[りょうしん]は、北海道[ほっかいどう]に住[す]んでいます。', 'Orang tua saya tinggal di Hokkaido.'],
        ['toukyou', '東京[とうきょう]', 'Tokyo', '姉[あね]は、東京[とうきょう]で働[はたら]いています。', 'Kakak perempuan saya bekerja di Tokyo.'],
        ['nagoya', '名古屋[なごや]', 'Nagoya', '祖母[そぼ]は、名古屋[なごや]に住[す]んでいます。', 'Nenek saya tinggal di Nagoya.'],
        ['oosaka', '大阪[おおさか]', 'Osaka', '兄[あに]は、大阪[おおさか]に住[す]んでいます。', 'Kakak laki-laki saya tinggal di Osaka.'],
        ['hiroshima', '広島[ひろしま]', 'Hiroshima', '友[とも]だちは、広島[ひろしま]にいます。', 'Teman saya ada di Hiroshima.'],
        ['fukuoka', '福岡[ふくおか]', 'Fukuoka', '福岡[ふくおか]のラーメンは、おいしいです。', 'Ramen Fukuoka enak.'],
        ['okinawa', '沖縄[おきなわ]', 'Okinawa', '妹[いもうと]は、沖縄[おきなわ]にいます。', 'Adik perempuan saya ada di Okinawa.'],
        ['hitoride', '一人[ひとり]で', 'sendirian', '一人[ひとり]で住[す]んでいます。', 'Saya tinggal sendirian.'],
        ['kazokuto', '家族[かぞく]と', 'dengan keluarga', '家族[かぞく]と住[す]んでいます。', 'Saya tinggal dengan keluarga.'],
        ['hataraite', '働[はたら]いています', 'bekerja', '弟[おとうと]は、工場[こうじょう]で働[はたら]いています。', 'Adik laki-laki saya bekerja di pabrik.']
      ],
      pola: [
        { p: 'Nは、どこに 住んでいますか？', a: '… tinggal di mana?', c: [['ご家族[かぞく]は、どこに住[す]んでいますか？', 'Keluarga Anda tinggal di mana?'], ['両親[りょうしん]は、広島[ひろしま]に住[す]んでいます。', 'Orang tua saya tinggal di Hiroshima.']], n: 'Keluarga lawan bicara: ご家族, ご両親. Keluarga sendiri: 家族, 両親.' },
        { p: 'N（orang）と ／ 一人で 住んでいます', a: 'tinggal dengan … / sendirian', c: [['だれと住[す]んでいますか？', 'Tinggal dengan siapa?'], ['一人[ひとり]で住[す]んでいます。', 'Saya tinggal sendirian.']] }
      ],
      tips: 'Jepang punya 47 prefektur. Alamat Jepang ditulis dari yang paling luas: prefektur, kota, blok, lalu nomor rumah.' },
    { k: 'asrama', L: 7, jenis: 'Tempat', judul: 'Kamar asrama', jp: '寮[りょう]の部屋[へや]', alat: 'remot',
      w: [
        ['hangaa', 'ハンガー', 'gantungan baju', 'ハンガーは、ありますか？', 'Ada gantungan baju?'],
        ['houchou', '包丁[ほうちょう]', 'pisau dapur', '包丁[ほうちょう]は、台所[だいどころ]にあります。', 'Pisaunya ada di dapur.'],
        ['kutsubako', '靴箱[くつばこ]', 'rak sepatu', '靴[くつ]は、靴箱[くつばこ]に入[い]れてください。', 'Tolong masukkan sepatu ke rak sepatu.'],
        ['makura', '枕[まくら]', 'bantal', 'この枕[まくら]は、ちょっと高[たか]いです。', 'Bantal ini agak tinggi.'],
        ['moufu', '毛布[もうふ]', 'selimut', '寒[さむ]いですから、毛布[もうふ]がほしいです。', 'Karena dingin, saya ingin selimut.'],
        ['konsento', 'コンセント', 'stopkontak', 'コンセントは、ベッドの横[よこ]にあります。', 'Stopkontaknya di samping ranjang.'],
        ['furaipan', 'フライパン', 'wajan datar', 'フライパンで、卵[たまご]を焼[や]きます。', 'Saya menggoreng telur dengan wajan.'],
        ['surippa', 'スリッパ', 'sandal dalam rumah', '玄関[げんかん]に、スリッパがあります。', 'Di pintu masuk ada sandal dalam rumah.'],
        ['moerugomi', '燃[も]えるごみ', 'sampah yang bisa dibakar', '燃[も]えるごみは、月曜日[げつようび]です。', 'Sampah yang bisa dibakar hari Senin.'],
        ['pettobotoru', 'ペットボトル', 'botol plastik', 'ペットボトルは、水曜日[すいようび]です。', 'Botol plastik hari Rabu.']
      ],
      pola: [
        { p: 'Nは、ありますか？ ― あります ／ ありません', a: 'ada …? ― ada / tidak ada', c: [['部屋[へや]に、冷蔵庫[れいぞうこ]は、ありますか？', 'Di kamarnya ada kulkas?'], ['はい、あります。でも、洗濯機[せんたくき]は、ありません。', 'Ada. Tapi mesin cuci tidak ada.']] },
        { p: 'Nは、何曜日ですか？', a: '… hari apa?', c: [['燃[も]えるごみは、何曜日[なんようび]ですか？', 'Sampah yang bisa dibakar hari apa?'], ['月曜日[げつようび]と木曜日[もくようび]です。', 'Senin dan Kamis.']] }
      ],
      tips: 'Aturan sampah berbeda di tiap kota. Minta ごみカレンダー kepada penanggung jawab asrama atau 市役所, lalu tempel di dapur.' },
    { k: 'benda', L: 2, jenis: 'Benda', judul: 'Isi tas dalam bahasa Jepang', jp: 'これは、日本語[にほんご]で何[なん]ですか？',
      w: [
        ['zairyuukaado', '在留[ざいりゅう]カード', 'kartu izin tinggal', '在留[ざいりゅう]カードを見[み]せてください。', 'Tolong tunjukkan kartu izin tinggalnya.'],
        ['menkyoshou', '免許証[めんきょしょう]', 'surat izin mengemudi', '免許証[めんきょしょう]は、ありますか？', 'Punya surat izin mengemudi?'],
        ['tsuuchou', '通帳[つうちょう]', 'buku tabungan', 'これは、銀行[ぎんこう]の通帳[つうちょう]です。', 'Ini buku tabungan bank.'],
        ['saifu', '財布[さいふ]', 'dompet', 'すみません。私[わたし]の財布[さいふ]がありません。', 'Permisi, dompet saya tidak ada.'],
        ['hanko', 'はんこ', 'stempel nama', 'ここに、はんこをお願[ねが]いします。', 'Tolong stempel di sini.'],
        ['hankachi', 'ハンカチ', 'saputangan', 'きれいなハンカチですね。', 'Saputangannya cantik, ya.'],
        ['megane', 'めがね', 'kacamata', '私[わたし]のめがねは、どこですか？', 'Kacamata saya di mana?'],
        ['suitou', '水筒[すいとう]', 'botol minum', '水筒[すいとう]に、お茶[ちゃ]を入[い]れます。', 'Saya mengisi botol minum dengan teh.'],
        ['uchiwa', 'うちわ', 'kipas tangan', '夏[なつ]は、うちわを使[つか]います。', 'Musim panas saya memakai kipas tangan.'],
        ['katorisenkou', '蚊取[かと]り線香[せんこう]', 'obat nyamuk bakar', '夜[よる]は、蚊取[かと]り線香[せんこう]を使[つか]います。', 'Malam hari saya memakai obat nyamuk bakar.']
      ],
      pola: [
        { p: 'これは、日本語で 何ですか？', a: 'ini apa dalam bahasa Jepang?', c: [['すみません。これは、日本語[にほんご]で何[なん]ですか？', 'Permisi, ini apa dalam bahasa Jepang?'], ['これですか？「すいとう」です。', 'Ini? "Suitou".']] },
        { p: 'これは、だれの Nですか？', a: 'ini … milik siapa?', c: [['これは、だれの財布[さいふ]ですか？', 'Ini dompet siapa?'], ['あ、私[わたし]のです。ありがとうございます。', 'Oh, punya saya. Terima kasih.']], n: '私の = milik saya. Nama bendanya tidak perlu diulang.' }
      ],
      tips: 'Barang yang tertinggal sering diserahkan orang ke 交番 (pos polisi) atau kantor stasiun. Katakan 財布をなくしました (saya kehilangan dompet).' },
    { k: 'hobidalam', L: 11, jenis: 'Kegiatan', judul: 'Sepuluh jendela, sepuluh hobi', jp: '趣味[しゅみ]は、何[なん]ですか？', alat: 'sering',
      w: [
        ['manga', 'マンガを読[よ]みます', 'membaca manga', '毎晩[まいばん]、マンガを読[よ]みます。', 'Setiap malam saya membaca manga.'],
        ['anime', 'アニメを見[み]ます', 'menonton anime', '日本[にほん]のアニメをよく見[み]ます。', 'Saya sering menonton anime Jepang.'],
        ['utau', '歌[うた]を歌[うた]います', 'menyanyi', 'うちで、歌[うた]を歌[うた]います。', 'Saya menyanyi di rumah.'],
        ['gitaa', 'ギターを弾[ひ]きます', 'bermain gitar', 'ときどき、ギターを弾[ひ]きます。', 'Kadang-kadang saya bermain gitar.'],
        ['piano', 'ピアノを弾[ひ]きます', 'bermain piano', '毎日[まいにち]、ピアノを弾[ひ]きます。', 'Setiap hari saya bermain piano.'],
        ['ewokaku', '絵[え]をかきます', 'menggambar', '休[やす]みの日[ひ]は、絵[え]をかきます。', 'Hari libur saya menggambar.'],
        ['shashinwotoru', '写真[しゃしん]を撮[と]ります', 'memotret', '公園[こうえん]で、写真[しゃしん]を撮[と]ります。', 'Saya memotret di taman.'],
        ['okashizukuri', 'お菓子[かし]を作[つく]ります', 'membuat kue', '子[こ]どもと、お菓子[かし]を作[つく]ります。', 'Saya membuat kue dengan anak.'],
        ['shougi', '将棋[しょうぎ]をします', 'bermain shogi (catur Jepang)', '友[とも]だちと、将棋[しょうぎ]をします。', 'Saya bermain shogi dengan teman.'],
        ['amimono', '編[あ]み物[もの]をします', 'merajut', '冬[ふゆ]は、編[あ]み物[もの]をします。', 'Musim dingin saya merajut.']
      ],
      pola: [
        { p: '趣味は、Nです', a: 'hobi saya …', c: [['趣味[しゅみ]は、何[なん]ですか？', 'Hobinya apa?'], ['アニメです。毎日[まいにち]、見[み]ます。', 'Anime. Saya menontonnya setiap hari.']] },
        { p: 'よく ／ ときどき ／ あまり ／ ぜんぜん', a: 'sering / kadang / jarang / sama sekali tidak', c: [['ギターを弾[ひ]きますか？', 'Apakah kamu bermain gitar?'], ['いえ、ぜんぜん弾[ひ]きません。でも、よく歌[うた]を歌[うた]います。', 'Sama sekali tidak. Tapi saya sering menyanyi.']], n: 'あまり dan ぜんぜん selalu memakai bentuk negatif.' }
      ],
      tips: 'Hobinya sama? Katakan 私もです！ (saya juga!). Banyak 公民館 (balai warga) punya klub hobi yang terbuka untuk pemula.' }
  ],
  kanji: [
    ['町[まち]', 'kota'], ['大[おお]きい', 'besar'], ['小[ちい]さい', 'kecil'], ['新[あたら]しい', 'baru'],
    ['高[たか]い', 'tinggi, mahal'], ['低[ひく]い', 'rendah'], ['有名[ゆうめい]', 'terkenal'], ['静[しず]か', 'tenang'],
    ['東京[とうきょう]', 'Tokyo'], ['大阪[おおさか]', 'Osaka'], ['京都[きょうと]', 'Kyoto'], ['一人[ひとり]', 'satu orang'],
    ['財布[さいふ]', 'dompet'], ['歌[うた]', 'lagu'], ['絵[え]', 'gambar, lukisan'], ['着物[きもの]', 'kimono']
  ],
  cho: [
    { m: 'kotatua', q: 'Kota Yuki seperti apa?', s: [['m1', 'ユキさんの町[まち]は、どんな町[まち]ですか？'], ['f2', '静[しず]かな町[まち]です。古[ふる]いお寺[てら]がたくさんあります。']], a: ['Tenang, banyak kuil tua', 'Ramai, banyak kuil tua', 'Tenang, banyak gedung tinggi', 'Ramai, banyak toko baru'], x: '静かな町 = kota yang tenang. 古いお寺がたくさんあります = banyak kuil tua.' },
    { m: 'kotatua', q: 'Gedung mana yang merupakan hotelnya?', s: [['m1', 'ホテルは、どこですか？'], ['f1', 'あの高[たか]いビルです。'], ['m1', 'あの古[ふる]いビルですか？'], ['f1', 'いえ、となりの新[あたら]しいビルです。']], a: ['Gedung yang tinggi dan baru', 'Gedung yang tinggi dan tua', 'Gedung yang rendah dan baru', 'Gedung yang rendah dan tua'], x: '高い = tinggi, 新しい = baru. Gedung yang tua ada di sebelahnya.' },
    { m: 'kenangan', q: 'Apa yang dilakukan Budi sesudah melihat kuil?', s: [['f1', '京都[きょうと]で、何[なに]をしましたか？'], ['m1', 'お寺[てら]を見[み]ました。それから、着物[きもの]を着[き]ました。'], ['f1', 'わあ、いいですね。']], a: ['kimashita', 'norimashita', 'tabemashita', 'kaimashita'], x: 'それから = setelah itu. 着物を着ました = memakai kimono.' },
    { m: 'kenangan', q: 'Mengapa Ken pulang larut?', s: [['f2', 'ケンさん、昨日[きのう]は、何時[なんじ]に帰[かえ]りましたか？'], ['m1', '11時[じゅういちじ]です。電車[でんしゃ]を間違[まちが]えました。'], ['f2', 'え、大変[たいへん]でしたね。']], a: ['Salah naik kereta', 'Keretanya terlambat', 'Lembur di kantor', 'Makan malam dengan teman'], x: '電車を間違えました = salah naik kereta.' },
    { m: 'kenangan', q: 'Bagaimana penginapannya menurut Sari?', s: [['m2', '旅館[りょかん]は、どうでしたか？'], ['f1', '部屋[へや]は、狭[せま]かったです。でも、ご飯[はん]が、とてもおいしかったです。']], a: ['Kamarnya sempit, makanannya enak', 'Kamarnya luas, makanannya enak', 'Kamarnya sempit, makanannya biasa saja', 'Kamarnya luas, harganya mahal'], x: '狭かったです = sempit. おいしかったです = enak.' },
    { m: 'petajepang', q: 'Orang tua Yuki tinggal di mana?', s: [['m1', 'ユキさん、ご両親[りょうしん]は、大阪[おおさか]ですか？'], ['f2', 'いえ、大阪[おおさか]は、兄[あに]です。両親[りょうしん]は、北海道[ほっかいどう]に住[す]んでいます。']], a: ['Hokkaido', 'Osaka', 'Tokyo', 'Nagoya'], x: 'Yang di Osaka kakaknya (兄). 両親は、北海道に住んでいます.' },
    { m: 'petajepang', q: 'Rin tinggal dengan siapa?', s: [['m1', 'リンさんは、家族[かぞく]と住[す]んでいますか？'], ['f3', 'いえ、一人[ひとり]で住[す]んでいます。家族[かぞく]は、ベトナムにいます。']], a: ['Sendirian', 'Dengan keluarga', 'Dengan teman', 'Dengan orang tua'], x: '一人で住んでいます = tinggal sendirian. Keluarganya di Vietnam.' },
    { m: 'asrama', q: 'Botol plastik dibuang hari apa?', s: [['f1', 'すみません。ペットボトルは、何曜日[なんようび]ですか？'], ['m2', '水曜日[すいようび]です。燃[も]えるごみは、月曜日[げつようび]と木曜日[もくようび]です。']], a: ['Rabu', 'Senin', 'Kamis', 'Senin dan Kamis'], x: 'ペットボトルは、水曜日です. Senin dan Kamis untuk 燃えるごみ.' },
    { m: 'asrama', q: 'Apa yang akan dibeli Budi?', s: [['m1', '部屋[へや]に、毛布[もうふ]は、ありますか？'], ['f2', 'はい、毛布[もうふ]と枕[まくら]があります。でも、ハンガーは、ありません。'], ['m1', 'じゃあ、ハンガーを買[か]います。']], a: ['hangaa', 'moufu', 'makura', 'konsento'], x: 'ハンガーは、ありません, jadi ia membelinya.' },
    { m: 'benda', q: 'Barang apa yang hilang?', s: [['m1', 'すみません。財布[さいふ]がありません。'], ['f1', 'どんな財布[さいふ]ですか？'], ['m1', '黒[くろ]い財布[さいふ]です。中[なか]に、在留[ざいりゅう]カードがあります。']], a: ['Dompet hitam berisi kartu izin tinggal', 'Dompet merah berisi kartu izin tinggal', 'Tas hitam berisi dompet', 'Buku tabungan dan stempel'], x: '黒い財布 = dompet hitam. 中に、在留カードがあります = di dalamnya ada kartu izin tinggal.' },
    { m: 'benda', q: 'Benda apa yang ditanyakan?', s: [['f1', 'すみません。これは、日本語[にほんご]で何[なん]ですか？'], ['m2', 'これですか？うちわです。夏[なつ]に使[つか]います。']], a: ['uchiwa', 'katorisenkou', 'suitou', 'hankachi'], x: 'うちわ = kipas tangan, dipakai di musim panas.' },
    { m: 'benda', q: 'Kacamata itu milik siapa?', s: [['m2', 'これは、だれのめがねですか？木村[きむら]さんのですか？'], ['f1', 'いえ、佐藤[さとう]さんのです。']], a: ['Sato', 'Kimura', 'Tanaka', 'Yuki'], x: '佐藤さんのです = milik Sato.' },
    { m: 'hobidalam', q: 'Apa hobi Ana?', s: [['m1', 'アナさん、趣味[しゅみ]は、何[なん]ですか？'], ['f3', '絵[え]です。休[やす]みの日[ひ]は、よくかきます。'], ['m1', 'いいですね。私[わたし]は、ギターが好[す]きです。']], a: ['ewokaku', 'gitaa', 'piano', 'manga'], x: 'Ana: 絵 (menggambar). Gitar kesukaan lawan bicaranya.' },
    { m: 'hobidalam', q: 'Seberapa sering Yuki bermain piano?', s: [['m2', 'ユキさんは、毎日[まいにち]、ピアノを弾[ひ]きますか？'], ['f2', 'いえ、ときどき弾[ひ]きます。平日[へいじつ]は、忙[いそが]しいですから。']], a: ['Kadang-kadang', 'Setiap hari', 'Sama sekali tidak', 'Setiap malam'], x: 'ときどき = kadang-kadang. 平日 = hari kerja.' },
    { m: 'hobidalam', q: 'Apa yang akan mereka lakukan hari Minggu?', s: [['m1', '佐藤[さとう]さんは、将棋[しょうぎ]をしますか？'], ['m2', 'はい、大好[だいす]きです。'], ['m1', 'じゃあ、日曜日[にちようび]、いっしょにしませんか？'], ['m2', 'いいですね。しましょう。']], a: ['shougi', 'manga', 'gitaa', 'amimono'], x: '将棋 = catur Jepang. いっしょにしませんか？ dijawab しましょう.' }
  ],
  dok: [
    { t: 'isi', m: 'kotatua', j: '有名[ゆうめい]＿お寺[てら]があります。', i: 'Ada kuil yang terkenal.', a: ['な', 'の', 'い', 'に'], x: '有名 adalah kata sifat-na: 有名なお寺.' },
    { t: 'isi', m: 'kotatua', j: 'Ａ：＿町[まち]ですか？\nＢ：静[しず]かな町[まち]です。', i: 'Lengkapi pertanyaan A.', a: ['どんな', 'どこ', 'だれ', 'いつ'], x: 'どんな + kata benda = … seperti apa.' },
    { t: 'isi', m: 'kenangan', j: '新幹線[しんかんせん]＿乗[の]りました。', i: 'Saya naik Shinkansen.', a: ['に', 'を', 'で', 'が'], x: '乗ります memakai に: 電車に乗ります.' },
    { t: 'isi', m: 'kenangan', j: 'お寺[てら]を見[み]ました。＿、着物[きもの]を着[き]ました。', i: 'Saya melihat kuil. Setelah itu memakai kimono.', a: ['それから', 'でも', 'じゃあ', 'いえ'], x: 'それから = setelah itu.' },
    { t: 'isi', m: 'petajepang', j: '両親[りょうしん]は、広島[ひろしま]＿住[す]んでいます。', i: 'Orang tua saya tinggal di Hiroshima.', a: ['に', 'で', 'を', 'へ'], x: '〔tempat〕に住んでいます. Untuk bekerja: 〔tempat〕で働いています.' },
    { t: 'isi', m: 'petajepang', j: '一人[ひとり]＿住[す]んでいます。', i: 'Saya tinggal sendirian.', a: ['で', 'に', 'と', 'を'], x: '一人で = sendirian. 家族と = dengan keluarga.' },
    { t: 'isi', m: 'asrama', j: '靴[くつ]は、靴箱[くつばこ]＿入[い]れてください。', i: 'Tolong masukkan sepatu ke rak sepatu.', a: ['に', 'で', 'を', 'が'], x: 'Tempat tujuan benda memakai に: 〜に入れます.' },
    { t: 'isi', m: 'asrama', j: '冷蔵庫[れいぞうこ]は、あります。でも、洗濯機[せんたくき]は、＿。', i: 'Kulkas ada, tetapi mesin cuci tidak.', a: ['ありません', 'いません', 'あります', 'います'], x: 'Barang: あります, negatifnya ありません.' },
    { t: 'isi', m: 'benda', j: 'これは、だれ＿財布[さいふ]ですか？', i: 'Ini dompet siapa?', a: ['の', 'が', 'を', 'に'], x: 'だれの〜 = … milik siapa.' },
    { t: 'isi', m: 'benda', j: 'Ａ：これは、だれのめがねですか？\nＢ：＿です。', i: 'B menjawab: milik saya.', a: ['私[わたし]の', '私[わたし]が', '私[わたし]に', '私[わたし]を'], x: '私のです = milik saya.' },
    { t: 'isi', m: 'hobidalam', j: 'ピアノは、＿弾[ひ]きません。', i: 'Saya sama sekali tidak bermain piano.', a: ['ぜんぜん', 'いつも', 'よく', 'ときどき'], x: 'ぜんぜん + bentuk negatif = sama sekali tidak.' },
    { t: 'isi', m: 'hobidalam', j: '休[やす]みの日[ひ]は、ギターを＿。', i: 'Hari libur saya bermain gitar.', a: ['弾[ひ]きます', '読[よ]みます', '撮[と]ります', '着[き]ます'], x: 'Alat musik petik dan piano memakai 弾きます.' },
    { t: 'baca', m: 'kotatua', j: '低い', i: 'Apa arti kata ini?', a: ['Rendah', 'Tinggi', 'Baru', 'Terkenal'], x: '低い (ひくい) = rendah. Lawannya 高い (たかい).' },
    { t: 'baca', m: 'petajepang', j: '大阪', i: 'Bagaimana cara membaca nama kota ini?', a: ['おおさか', 'とうきょう', 'きょうと', 'ひろしま'], x: '大阪 = おおさか. 東京 とうきょう, 京都 きょうと, 広島 ひろしま.' },
    { t: 'gambar', m: 'benda', g: 'suitou', j: 'これは、日本語[にほんご]で「＿」です。', i: 'Benda apa ini?', a: ['水筒[すいとう]', '財布[さいふ]', '通帳[つうちょう]', '枕[まくら]'], x: 'Botol minum = 水筒.' },
    { t: 'susun', m: 'kenangan', i: 'Saya membeli oleh-oleh untuk orang kantor.', a: ['会社[かいしゃ]の', '人[ひと]に', 'お土産[みやげ]を', '買[か]いました。'], o: [[2, 0, 1, 3]], x: '〔orang〕に + 〔benda〕を + 買いました.' },
    { t: 'susun', m: 'benda', i: 'Ini apa dalam bahasa Jepang?', a: ['これは、', '日本語[にほんご]で', '何[なん]', 'ですか？'], x: '〔bahasa〕で = dalam bahasa ….' },
    { t: 'bacaan', m: 'asrama', r: ['jadwal', 'ごみカレンダー', [['月[げつ]', '燃[も]えるごみ'], ['火[か]', ''], ['水[すい]', 'ペットボトル・缶[かん]'], ['木[もく]', '燃[も]えるごみ'], ['金[きん]', '紙[かみ]・段[だん]ボール']]], i: 'Kamu punya banyak botol plastik kosong. Hari apa kamu membuangnya?', a: ['Rabu', 'Senin', 'Kamis', 'Jumat'], x: 'ペットボトル ada di baris 水 (Rabu).' },
    { t: 'bacaan', m: 'asrama', r: '^', i: 'Berapa kali seminggu sampah yang bisa dibakar diambil?', a: ['Dua kali', 'Satu kali', 'Tiga kali', 'Lima kali'], x: '燃えるごみ ada di 月 (Senin) dan 木 (Kamis).' },
    { t: 'bacaan', m: 'kotatua', r: ['poster', '紅葉坂[もみじざか]　お城[しろ]まつり', ['11月[じゅういちがつ]15日[じゅうごにち]　10:00〜20:00', 'お城[しろ]：大人[おとな]　600円[ろっぴゃくえん]', '着物[きもの]の人[ひと]は、無料[むりょう]です。', '夜[よる]の紅葉[もみじ]は、とてもきれいです。'], 'oshiro'], i: 'Siapa yang bisa masuk kastel tanpa membayar?', a: ['Orang yang memakai kimono', 'Orang yang datang malam hari', 'Semua orang dewasa', 'Orang yang membawa kamera'], x: '着物の人は、無料です = yang memakai kimono gratis.' },
    { t: 'bacaan', m: 'kenangan', r: ['posting', 'sari', 'kouyou', '先週[せんしゅう]、京都[きょうと]へ行[い]きました。\n紅葉[もみじ]がとてもきれいでした。たくさん歩[ある]きました。\n抹茶[まっちゃ]のアイスは、ちょっと苦[にが]かったです。\nまた行[い]きたいです！'], i: 'Bagaimana es krimnya menurut Sari?', a: ['Agak pahit', 'Terlalu manis', 'Terlalu mahal', 'Enak sekali'], x: 'ちょっと苦かったです = agak pahit.' },
    { t: 'bacaan', m: 'petajepang', r: ['profil', 'ニサ', 'インドネシアから来[き]ました。名古屋[なごや]の工場[こうじょう]で働[はたら]いています。\n会社[かいしゃ]の寮[りょう]に、一人[ひとり]で住[す]んでいます。\n姉[あね]も、日本[にほん]にいます。福岡[ふくおか]に住[す]んでいます。\nよろしくお願[ねが]いします。'], i: 'Kakak perempuan Nisa tinggal di mana?', a: ['Fukuoka', 'Nagoya', 'Hiroshima', 'Indonesia'], x: '姉も、日本にいます。福岡に住んでいます.' },
    { t: 'bacaan', m: 'benda', r: ['tanda', 'saifu', '忘[わす]れ物[もの]', ['黒[くろ]い財布[さいふ]', '2階[にかい]のトイレにありました。', '1階[いっかい]の事務室[じむしつ]に来[き]てください。']], i: 'Dompet ini milikmu. Kamu harus pergi ke mana?', a: ['Kantor di lantai 1', 'Toilet di lantai 2', 'Pos polisi', 'Kantor di lantai 2'], x: 'Dompetnya ditemukan di toilet lantai 2, tetapi diambil di 1階の事務室.' },
    { t: 'bacaan', m: 'hobidalam', r: ['chat', 'ユキさん', [['k', 'ブディさん、趣味[しゅみ]は、何[なん]ですか？'], ['s', 'ギターです。毎日[まいにち]、弾[ひ]きます。'], ['k', 'いいですね！私[わたし]は、歌[うた]が好[す]きです。'], ['s', 'じゃあ、日曜日[にちようび]、いっしょにカラオケに行[い]きませんか？'], ['k', 'いいですね。行[い]きましょう！']]], i: 'Apa yang disukai Yuki?', a: ['Menyanyi', 'Bermain gitar', 'Memotret', 'Membaca manga'], x: '私は、歌が好きです = saya suka lagu, suka menyanyi.' },
    { t: 'bacaan', m: 'hobidalam', r: '^', i: 'Apa rencana mereka hari Minggu?', a: ['Karaoke bersama', 'Latihan gitar bersama', 'Menonton konser', 'Belum ada rencana'], x: 'いっしょにカラオケに行きませんか？ ― 行きましょう！' }
  ]
};
