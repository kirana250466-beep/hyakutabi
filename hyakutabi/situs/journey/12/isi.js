/* Journey 12: Hotarugawa. Diacak dari Pelajaran 16, 13, 5, 10, 9, 18. */
J[12] = {
  n: 12, kana: 'ほたるがわ', nama: '蛍川', romaji: 'Hotarugawa', waktu: 'malam', arti: 'sungai kunang-kunang', warna: '#5C7A1F',
  label: { nattou: 'natto', gyuunyuu: 'susu', tamago: 'telur', mizu: 'air', ocha: 'teh' },
  materi: [
    { k: 'festival', L: 16, jenis: 'Belanja', judul: 'Warung festival musim panas', jp: 'お祭[まつ]りの屋台[やたい]', alat: 'angka',
      w: [
        ['takoyaki', 'たこ焼[や]き', 'takoyaki, bola gurita', 'たこ焼[や]きを1[ひと]つください。', 'Minta satu takoyaki.'],
        ['yakisoba', '焼[や]きそば', 'mi goreng Jepang', '焼[や]きそばは、400円[よんひゃくえん]です。', 'Mi gorengnya 400 yen.'],
        ['wataame', 'わたあめ', 'permen kapas', 'わたあめを食[た]べたいです。', 'Saya ingin makan permen kapas.'],
        ['ringoame', 'りんごあめ', 'apel berlapis gula', 'りんごあめは、とても甘[あま]いです。', 'Apel gulanya manis sekali.'],
        ['omen', 'お面[めん]', 'topeng', 'あのお面[めん]は、いくらですか？', 'Berapa harga topeng itu?'],
        ['kingyosukui', '金魚[きんぎょ]すくい', 'permainan menyendok ikan mas', '金魚[きんぎょ]すくいは、難[むずか]しいです。', 'Menyendok ikan mas itu sulit.'],
        ['ikkai', '1回[いっかい]', 'satu kali', '1回[いっかい]、300円[さんびゃくえん]です。', 'Satu kali 300 yen.'],
        ['ramune', 'ラムネ', 'ramune, minuman soda', '冷[つめ]たいラムネを飲[の]みます。', 'Saya minum ramune dingin.'],
        ['toumorokoshi', 'とうもろこし', 'jagung', 'とうもろこしを2本[にほん]ください。', 'Minta dua jagung.'],
        ['narabimasu', '並[なら]びます', 'mengantre', 'ここに並[なら]んでください。', 'Silakan mengantre di sini.']
      ],
      pola: [
        { p: '〜回、〜円です', a: '… yen untuk … kali', c: [['金魚[きんぎょ]すくいは、いくらですか？', 'Menyendok ikan mas berapa?'], ['1回[いっかい]、300円[さんびゃくえん]です。', 'Satu kali 300 yen.']], n: 'Bacaannya: 1回 いっかい, 2回 にかい, 3回 さんかい.' },
        { p: 'N1を 〜つと、N2を 〜本 ください', a: 'minta … dan …', c: [['たこ焼[や]きを1[ひと]つと、ラムネを2本[にほん]ください。', 'Minta satu takoyaki dan dua ramune.'], ['はい、900円[きゅうひゃくえん]です。', 'Baik, 900 yen.']], n: '本 untuk benda panjang, termasuk botol.' }
      ],
      tips: 'Warung festival (屋台) sering hanya menerima uang tunai. Siapkan uang koin dan lembar 1.000 yen supaya antrean cepat maju.' },
    { k: 'keretamalam', L: 13, jenis: 'Tempat', judul: 'Kereta malam', jp: '夜[よる]の駅[えき]',
      w: [
        ['shuuden', '終電[しゅうでん]', 'kereta terakhir', '終電[しゅうでん]は、何時[なんじ]ですか？', 'Kereta terakhir jam berapa?'],
        ['tokkyuu', '特急[とっきゅう]', 'kereta ekspres', '特急[とっきゅう]で、1時間[いちじかん]です。', 'Naik kereta ekspres satu jam.'],
        ['kaisoku', '快速[かいそく]', 'kereta cepat (rapid)', 'この快速[かいそく]は、大阪[おおさか]へ行[い]きますか？', 'Apakah kereta cepat ini ke Osaka?'],
        ['kakueki', '各駅停車[かくえきていしゃ]', 'kereta yang berhenti di semua stasiun', '各駅停車[かくえきていしゃ]に乗[の]ってください。', 'Silakan naik kereta yang berhenti di semua stasiun.'],
        ['hoomu', 'ホーム', 'peron', '特急[とっきゅう]のホームは、どこですか？', 'Peron kereta ekspres di mana?'],
        ['shiteiseki', '指定席[していせき]', 'kursi bernomor (dipesan)', '指定席[していせき]を1枚[いちまい]ください。', 'Minta satu tiket kursi bernomor.'],
        ['jiyuuseki', '自由席[じゆうせき]', 'kursi bebas', '自由席[じゆうせき]は、1号車[いちごうしゃ]です。', 'Kursi bebas di gerbong 1.'],
        ['madoguchi', '窓口[まどぐち]', 'loket', 'きっぷは、窓口[まどぐち]で買[か]います。', 'Tiketnya dibeli di loket.'],
        ['katamichi', '片道[かたみち]', 'sekali jalan', '片道[かたみち]は、1,200円[せんにひゃくえん]です。', 'Sekali jalan 1.200 yen.'],
        ['oufuku', '往復[おうふく]', 'pulang pergi', '往復[おうふく]のきっぷを2枚[にまい]ください。', 'Minta dua tiket pulang pergi.']
      ],
      pola: [
        { p: 'Nは、〜に 止まりますか？', a: 'apakah … berhenti di …?', c: [['特急[とっきゅう]は、ほたる川[がわ]に止[と]まりますか？', 'Apakah kereta ekspres berhenti di Hotarugawa?'], ['いえ、止[と]まりません。各駅停車[かくえきていしゃ]に乗[の]ってください。', 'Tidak. Silakan naik kereta yang berhenti di semua stasiun.']] },
        { p: 'Nまで、〜を 〜枚 ください', a: 'minta … lembar tiket … ke …', c: [['京都[きょうと]まで、往復[おうふく]を1枚[いちまい]ください。', 'Minta satu tiket pulang pergi ke Kyoto.'], ['指定席[していせき]ですか？自由席[じゆうせき]ですか？', 'Kursi bernomor atau kursi bebas?']] }
      ],
      tips: 'Cek jam 終電 sebelum pergi malam. Kalau tertinggal, pilihannya taksi atau menunggu kereta pertama (始発) keesokan paginya.' },
    { k: 'makanmalam', L: 5, jenis: 'Makanan', judul: 'Makan malam bersama', jp: '晩[ばん]ご飯[はん]',
      w: [
        ['gyouza', 'ぎょうざ', 'gyoza, pangsit goreng', 'ぎょうざを5[いつ]つ食[た]べました。', 'Saya makan lima gyoza.'],
        ['okonomiyaki', 'お好[この]み焼[や]き', 'okonomiyaki', '大阪[おおさか]のお好[この]み焼[や]きは、おいしいです。', 'Okonomiyaki Osaka enak.'],
        ['sukiyaki', 'すき焼[や]き', 'sukiyaki', '今晩[こんばん]は、すき焼[や]きです。', 'Malam ini makan sukiyaki.'],
        ['chaahan', 'チャーハン', 'nasi goreng', '昼[ひる]ご飯[はん]は、チャーハンです。', 'Makan siangnya nasi goreng.'],
        ['nikujaga', '肉[にく]じゃが', 'semur daging dan kentang', '母[はは]の肉[にく]じゃがが好[す]きです。', 'Saya suka nikujaga buatan ibu.'],
        ['piza', 'ピザ', 'piza', 'みんなで、ピザを食[た]べましょう。', 'Ayo makan piza bersama-sama.'],
        ['daisuki', '大好[だいす]きです', 'suka sekali', '唐揚[からあ]げが大好[だいす]きです。', 'Saya suka sekali ayam goreng.'],
        ['nigate', '苦手[にがて]です', 'kurang suka', 'すみません、納豆[なっとう]は、苦手[にがて]です。', 'Maaf, saya kurang suka natto.'],
        ['shoppai', 'しょっぱい', 'asin', 'このスープは、ちょっとしょっぱいです。', 'Sup ini agak asin.'],
        ['onakaippai', 'おなかがいっぱいです', 'sudah kenyang', 'もう、おなかがいっぱいです。', 'Saya sudah kenyang.']
      ],
      pola: [
        { p: 'Nは、いかがですか？', a: 'mau …? (menawari dengan sopan)', c: [['ぎょうざは、いかがですか？', 'Mau gyoza?'], ['ありがとうございます。でも、もう、おなかがいっぱいです。', 'Terima kasih. Tapi saya sudah kenyang.']], n: 'いかが adalah bentuk sopan dari どう.' },
        { p: 'Nが 大好きです ／ Nは 苦手です', a: 'suka sekali … / kurang suka …', c: [['お好[この]み焼[や]きは、好[す]きですか？', 'Suka okonomiyaki?'], ['はい、大好[だいす]きです。', 'Ya, suka sekali.']], n: '苦手です terdengar lebih halus daripada きらいです.' }
      ],
      tips: 'すき焼き biasanya dicelupkan ke telur mentah. Kalau tidak mau, katakan 卵は、だいじょうぶです (telurnya tidak usah).' },
    { k: 'dapur', L: 10, jenis: 'Pekerjaan', judul: 'Perintah di dapur', jp: '台所[だいどころ]で',
      w: [
        ['tewoaratte', '手[て]を洗[あら]ってください', 'tolong cuci tangan', '石[せっ]けんで、手[て]を洗[あら]ってください。', 'Tolong cuci tangan dengan sabun.'],
        ['hakatte', '量[はか]ってください', 'tolong timbang', '塩[しお]を10[じゅう]グラム、量[はか]ってください。', 'Tolong timbang garam 10 gram.'],
        ['dashite', '出[だ]してください', 'tolong keluarkan', '冷蔵庫[れいぞうこ]から、卵[たまご]を出[だ]してください。', 'Tolong keluarkan telur dari kulkas.'],
        ['kitte', '切[き]ってください', 'tolong potong', 'にんじんを切[き]ってください。', 'Tolong potong wortelnya.'],
        ['yaite', '焼[や]いてください', 'tolong panggang', '肉[にく]を焼[や]いてください。', 'Tolong panggang dagingnya.'],
        ['mazete', '混[ま]ぜてください', 'tolong aduk', 'よく混[ま]ぜてください。', 'Tolong aduk sampai rata.'],
        ['irete', '入[い]れてください', 'tolong masukkan', '鍋[なべ]に、野菜[やさい]を入[い]れてください。', 'Tolong masukkan sayur ke panci.'],
        ['abunai', '危[あぶ]ない', 'bahaya, awas', '危[あぶ]ない！気[き]をつけてください。', 'Awas! Hati-hati.'],
        ['fuite', '拭[ふ]いてください', 'tolong lap', 'テーブルを拭[ふ]いてください。', 'Tolong lap mejanya.'],
        ['aratte', 'お皿[さら]を洗[あら]ってください', 'tolong cuci piring', 'このお皿[さら]を洗[あら]ってください。', 'Tolong cuci piring ini.']
      ],
      pola: [
        { p: 'N（alat）で、Nを V-てください', a: 'tolong … dengan …', c: [['包丁[ほうちょう]で、野菜[やさい]を切[き]ってください。', 'Tolong potong sayurnya dengan pisau.'], ['はい。これでいいですか？', 'Baik. Begini sudah benar?']], n: 'Alat yang dipakai ditandai で.' },
        { p: 'N1から 出します ／ N1に 入れます', a: 'mengeluarkan dari … / memasukkan ke …', c: [['冷蔵庫[れいぞうこ]から、肉[にく]を出[だ]します。', 'Saya mengeluarkan daging dari kulkas.'], ['鍋[なべ]に、肉[にく]を入[い]れます。', 'Saya memasukkan daging ke panci.']] }
      ],
      tips: 'Di dapur restoran orang berseru 後ろ、通ります！ (saya lewat di belakang!) supaya tidak bertabrakan saat membawa benda panas.' },
    { k: 'shift', L: 9, jenis: 'Waktu', judul: 'Jadwal kerja bergilir', jp: 'シフト', alat: 'tanggal',
      w: [
        ['senshuu', '先週[せんしゅう]', 'minggu lalu', '先週[せんしゅう]は、忙[いそが]しかったです。', 'Minggu lalu sibuk.'],
        ['kinou', '昨日[きのう]', 'kemarin', '昨日[きのう]は、月曜日[げつようび]でした。', 'Kemarin hari Senin.'],
        ['hayaban', '早番[はやばん]', 'sif pagi', '早番[はやばん]は、朝[あさ]6時[ろくじ]からです。', 'Sif pagi mulai jam 6 pagi.'],
        ['osoban', '遅番[おそばん]', 'sif siang', '遅番[おそばん]は、午後[ごご]1時[いちじ]からです。', 'Sif siang mulai jam 1 siang.'],
        ['yakin', '夜勤[やきん]', 'sif malam', '土曜日[どようび]は、夜勤[やきん]です。', 'Hari Sabtu saya sif malam.'],
        ['yasumi', '休[やす]み', 'libur', '水曜日[すいようび]は、休[やす]みです。', 'Hari Rabu saya libur.'],
        ['kyuukei', '休憩[きゅうけい]', 'istirahat', '休憩[きゅうけい]は、30分[さんじゅっぷん]です。', 'Istirahatnya 30 menit.'],
        ['kongetsu', '今月[こんげつ]', 'bulan ini', '今月[こんげつ]は、仕事[しごと]が多[おお]いです。', 'Bulan ini pekerjaannya banyak.'],
        ['raigetsu', '来月[らいげつ]', 'bulan depan', '来月[らいげつ]のシフトは、まだありません。', 'Jadwal bulan depan belum ada.'],
        ['tsugou', '都合[つごう]が悪[わる]い', 'berhalangan', 'すみません。12日[じゅうににち]は、都合[つごう]が悪[わる]いです。', 'Maaf, tanggal 12 saya berhalangan.']
      ],
      pola: [
        { p: 'N（tanggal）は、どうですか？', a: 'bagaimana kalau …?', c: [['12日[じゅうににち]は、どうですか？', 'Bagaimana kalau tanggal 12?'], ['すみません。12日[じゅうににち]は、都合[つごう]が悪[わる]いです。13日[じゅうさんにち]は、だいじょうぶです。', 'Maaf, tanggal 12 saya berhalangan. Tanggal 13 bisa.']] },
        { p: '昨日は、Nでした', a: 'kemarin … (waktu lampau)', c: [['昨日[きのう]は、早番[はやばん]でしたか？', 'Kemarin sif pagi?'], ['いえ、昨日[きのう]は、休[やす]みでした。', 'Tidak, kemarin libur.']], n: '先週, 昨日 memakai でした. 今月, 来月 memakai です.' }
      ],
      tips: 'Untuk bertukar sif dengan teman, katakan jauh-jauh hari: シフトをかわってもらえませんか？ (mau bertukar sif?), lalu beri tahu atasanmu.' },
    { k: 'tanabata', L: 18, jenis: 'Kegiatan', judul: 'Harapan di pohon bambu', jp: '七夕[たなばた]の願[ねが]い', alat: 'ingin',
      w: [
        ['joozu', '日本語[にほんご]が上手[じょうず]になりたいです', 'ingin mahir berbahasa Jepang', 'もっと日本語[にほんご]が上手[じょうず]になりたいです。', 'Saya ingin lebih mahir berbahasa Jepang.'],
        ['menkyotori', '免許[めんきょ]を取[と]りたいです', 'ingin mendapat surat izin mengemudi', '来年[らいねん]、車[くるま]の免許[めんきょ]を取[と]りたいです。', 'Tahun depan saya ingin mendapat surat izin mengemudi mobil.'],
        ['iewokaitai', '家[いえ]を買[か]いたいです', 'ingin membeli rumah', '大[おお]きい家[いえ]を買[か]いたいです。', 'Saya ingin membeli rumah besar.'],
        ['kurumaga', '車[くるま]がほしいです', 'ingin punya mobil', '新[あたら]しい車[くるま]がほしいです。', 'Saya ingin punya mobil baru.'],
        ['okanega', 'お金[かね]がほしいです', 'ingin punya uang', '旅行[りょこう]のお金[かね]がほしいです。', 'Saya ingin punya uang untuk jalan-jalan.'],
        ['kekkon', '結婚[けっこん]したいです', 'ingin menikah', '来年[らいねん]、結婚[けっこん]したいです。', 'Tahun depan saya ingin menikah.'],
        ['goukaku', '試験[しけん]に合格[ごうかく]したいです', 'ingin lulus ujian', '日本語[にほんご]の試験[しけん]に合格[ごうかく]したいです。', 'Saya ingin lulus ujian bahasa Jepang.'],
        ['sekai', '世界[せかい]を旅行[りょこう]したいです', 'ingin keliling dunia', 'いつか、世界[せかい]を旅行[りょこう]したいです。', 'Suatu hari saya ingin keliling dunia.'],
        ['yobitai', '家族[かぞく]を呼[よ]びたいです', 'ingin mengundang keluarga', '日本[にほん]に、家族[かぞく]を呼[よ]びたいです。', 'Saya ingin mengundang keluarga ke Jepang.'],
        ['misewo', '店[みせ]を開[ひら]きたいです', 'ingin membuka toko', 'いつか、国[くに]で店[みせ]を開[ひら]きたいです。', 'Suatu hari saya ingin membuka toko di negara saya.']
      ],
      pola: [
        { p: 'Nが ほしいです ／ V-たいです', a: 'ingin punya … / ingin melakukan …', c: [['今[いま]、何[なに]がほしいですか？', 'Sekarang kamu ingin punya apa?'], ['車[くるま]がほしいです。', 'Saya ingin punya mobil.']], n: 'Benda memakai ほしい, kegiatan memakai たい: 車がほしい, 車を買いたい.' },
        { p: 'いつか、V-たいです', a: 'suatu hari saya ingin …', c: [['将来[しょうらい]、何[なに]がしたいですか？', 'Kelak ingin melakukan apa?'], ['いつか、国[くに]で店[みせ]を開[ひら]きたいです。', 'Suatu hari saya ingin membuka toko di negara saya.']] }
      ],
      tips: 'Setiap 7 Juli (di beberapa daerah 7 Agustus) orang menulis harapan di kertas 短冊 (たんざく) lalu menggantungnya di bambu. Coba tulis satu dengan bahasa Jepang.' }
  ],
  kanji: [
    ['お祭[まつ]り', 'festival'], ['川[かわ]', 'sungai'], ['終電[しゅうでん]', 'kereta terakhir'], ['特急[とっきゅう]', 'kereta ekspres'],
    ['片道[かたみち]', 'sekali jalan'], ['往復[おうふく]', 'pulang pergi'], ['洗[あら]います', 'mencuci'], ['切[き]ります', 'memotong'],
    ['入[い]れます', 'memasukkan'], ['昨日[きのう]', 'kemarin'], ['先週[せんしゅう]', 'minggu lalu'], ['今月[こんげつ]', 'bulan ini'],
    ['来月[らいげつ]', 'bulan depan'], ['夜勤[やきん]', 'sif malam'], ['店[みせ]', 'toko'], ['お金[かね]', 'uang']
  ],
  cho: [
    { m: 'festival', q: 'Apa yang dibeli?', s: [['m1', 'たこ焼[や]きを1[ひと]つと、ラムネを2本[にほん]ください。'], ['f1', 'はい、900円[きゅうひゃくえん]です。']], a: ['Satu takoyaki dan dua ramune', 'Dua takoyaki dan satu ramune', 'Satu takoyaki dan satu ramune', 'Dua takoyaki dan dua ramune'], x: 'たこ焼きを1つ = satu takoyaki. ラムネを2本 = dua botol ramune.' },
    { m: 'festival', q: 'Berapa yang harus dibayar Ana?', s: [['f3', 'すみません。金魚[きんぎょ]すくいは、いくらですか？'], ['m2', '1回[いっかい]、300円[さんびゃくえん]です。'], ['f3', 'じゃあ、2回[にかい]、お願[ねが]いします。']], a: ['600 yen', '300 yen', '200 yen', '900 yen'], x: '1回 300円, jadi 2回 600円.' },
    { m: 'festival', q: 'Apa yang ingin dimakan Sari?', s: [['m1', 'サリさん、焼[や]きそばは、どうですか？'], ['f1', '私[わたし]は、甘[あま]い物[もの]がいいです。あ、わたあめを食[た]べたいです。']], a: ['wataame', 'yakisoba', 'takoyaki', 'toumorokoshi'], x: '甘い物 = yang manis. わたあめ = permen kapas.' },
    { m: 'keretamalam', q: 'Kereta apa yang harus dinaiki?', s: [['f1', 'すみません。この特急[とっきゅう]は、ほたる川[がわ]に止[と]まりますか？'], ['m2', 'いえ、止[と]まりません。2番線[にばんせん]の各駅停車[かくえきていしゃ]に乗[の]ってください。']], a: ['kakueki', 'tokkyuu', 'kaisoku'], x: '特急 tidak berhenti di sana. 各駅停車 berhenti di semua stasiun.' },
    { m: 'keretamalam', q: 'Tiket apa yang dibeli?', s: [['m1', '京都[きょうと]まで、往復[おうふく]を1枚[いちまい]ください。'], ['f1', '指定席[していせき]ですか？自由席[じゆうせき]ですか？'], ['m1', '自由席[じゆうせき]で、お願[ねが]いします。']], a: ['Pulang pergi, kursi bebas', 'Pulang pergi, kursi bernomor', 'Sekali jalan, kursi bebas', 'Sekali jalan, kursi bernomor'], x: '往復 = pulang pergi. 自由席 = kursi bebas.' },
    { m: 'keretamalam', q: 'Mengapa mereka harus cepat-cepat?', s: [['f2', 'あ、もう11時半[じゅういちじはん]ですよ。'], ['m1', 'え、終電[しゅうでん]は、何時[なんじ]ですか？'], ['f2', '11時[じゅういちじ]45分[よんじゅうごふん]です。急[いそ]ぎましょう。']], a: ['Kereta terakhir 15 menit lagi', 'Tokonya hampir tutup', 'Besok harus bangun pagi', 'Bus terakhir sudah lewat'], x: 'Sekarang 11.30, 終電 (kereta terakhir) 11.45.' },
    { m: 'makanmalam', q: 'Apa yang kurang disukai Budi?', s: [['f1', 'ブディさん、納豆[なっとう]は、いかがですか？'], ['m1', 'すみません、納豆[なっとう]は、ちょっと苦手[にがて]です。でも、すき焼[や]きは、大好[だいす]きです。']], a: ['nattou', 'sukiyaki', 'gyouza', 'okonomiyaki'], x: '苦手です = kurang suka. すき焼き justru 大好き.' },
    { m: 'makanmalam', q: 'Mengapa Ken tidak mengambil gyoza?', s: [['f1', 'ケンさん、ぎょうざは、いかがですか？'], ['m1', 'ありがとうございます。でも、もう、おなかがいっぱいです。']], a: ['Sudah kenyang', 'Tidak suka gyoza', 'Gyozanya asin', 'Harus segera pulang'], x: 'おなかがいっぱいです = perut sudah penuh, kenyang.' },
    { m: 'dapur', q: 'Apa yang dilakukan Budi sesudah mencuci tangan?', s: [['f1', 'ブディさん、手[て]を洗[あら]ってください。'], ['m1', 'はい、洗[あら]いました。'], ['f1', 'じゃあ、この野菜[やさい]を切[き]ってください。']], a: ['Memotong sayur', 'Memanggang daging', 'Mencuci piring', 'Mengelap meja'], x: '野菜を切ってください = tolong potong sayurnya.' },
    { m: 'dapur', q: 'Apa yang harus dikeluarkan dari kulkas?', s: [['f2', 'すみません。冷蔵庫[れいぞうこ]から、牛乳[ぎゅうにゅう]を出[だ]してください。'], ['m1', '卵[たまご]も出[だ]しますか？'], ['f2', 'いえ、卵[たまご]は、だいじょうぶです。']], a: ['gyuunyuu', 'tamago', 'mizu', 'ocha'], x: '牛乳を出してください. 卵は、だいじょうぶです = telurnya tidak usah.' },
    { m: 'shift', q: 'Bagaimana jadwal Ana besok?', s: [['m1', 'アナさん、明日[あした]は、早番[はやばん]ですか？'], ['f3', 'いえ、遅番[おそばん]です。1時[いちじ]からです。']], a: ['Sif siang, mulai jam 1', 'Sif pagi, mulai jam 7', 'Sif malam, mulai jam 11', 'Libur'], x: '遅番 = sif siang. 1時から = mulai jam 1.' },
    { m: 'shift', q: 'Tanggal berapa Yuki bisa datang?', s: [['m2', 'ユキさん、12日[じゅうににち]は、どうですか？'], ['f2', 'すみません。12日[じゅうににち]は、都合[つごう]が悪[わる]いです。13日[じゅうさんにち]は、だいじょうぶです。']], a: ['Tanggal 13', 'Tanggal 12', 'Tanggal 3', 'Tanggal 20'], x: '都合が悪い = berhalangan (tanggal 12). 13日は、だいじょうぶです.' },
    { m: 'shift', q: 'Kapan Ken libur?', s: [['f1', 'ケンさん、昨日[きのう]は、休[やす]みでしたか？'], ['m1', 'いえ、昨日[きのう]は、夜勤[やきん]でした。今日[きょう]が休[やす]みです。']], a: ['Hari ini', 'Kemarin', 'Besok', 'Minggu lalu'], x: 'Kemarin 夜勤 (sif malam). 今日が休みです = hari inilah liburnya.' },
    { m: 'tanabata', q: 'Apa harapan Sari?', s: [['m1', 'サリさんは、何[なん]と書[か]きましたか？'], ['f1', '「家族[かぞく]を呼[よ]びたいです」と書[か]きました。ブディさんは？'], ['m1', '私[わたし]は、「日本語[にほんご]が上手[じょうず]になりたいです」と書[か]きました。']], a: ['yobitai', 'joozu', 'goukaku', 'iewokaitai'], x: '家族を呼びたいです = ingin mengundang keluarga. Yang ingin mahir bahasa Jepang itu Budi.' },
    { m: 'tanabata', q: 'Apa yang ingin dilakukan Min kelak?', s: [['f2', 'ミンさんは、将来[しょうらい]、何[なに]がしたいですか？'], ['m2', 'いつか、国[くに]でレストランを開[ひら]きたいです。'], ['f2', 'ベトナム料理[りょうり]ですか？'], ['m2', 'いえ、日本[にほん]の料理[りょうり]です。']], a: ['Membuka restoran Jepang di negaranya', 'Membuka restoran Vietnam di Jepang', 'Bekerja di restoran Jepang', 'Belajar memasak di Jepang'], x: '国で = di negaranya. Masakannya 日本の料理.' }
  ],
  dok: [
    { t: 'isi', m: 'festival', j: 'たこ焼[や]きを1[ひと]つ＿、ラムネを2本[にほん]ください。', i: 'Minta satu takoyaki dan dua ramune.', a: ['と', 'で', 'に', 'が'], x: 'と = dan, untuk menggabungkan benda.' },
    { t: 'isi', m: 'festival', j: '金魚[きんぎょ]すくいは、2＿、600円[ろっぴゃくえん]です。', i: 'Dua kali main 600 yen.', a: ['回[かい]', '本[ほん]', '枚[まい]', '人[にん]'], x: '回 menghitung berapa kali: 1回, 2回, 3回.' },
    { t: 'isi', m: 'keretamalam', j: 'この特急[とっきゅう]は、ほたる川[がわ]＿止[と]まりますか？', i: 'Apakah ekspres ini berhenti di Hotarugawa?', a: ['に', 'を', 'が', 'と'], x: '〔stasiun〕に止まります = berhenti di ….' },
    { t: 'isi', m: 'keretamalam', j: '京都[きょうと]＿、往復[おうふく]を1枚[いちまい]ください。', i: 'Minta satu tiket pulang pergi ke Kyoto.', a: ['まで', 'から', 'が', 'を'], x: 'まで = sampai, ke (tujuan perjalanan).' },
    { t: 'isi', m: 'makanmalam', j: 'すみません、納豆[なっとう]は、＿です。', i: 'Kamu menolak natto dengan halus.', a: ['苦手[にがて]', '大好[だいす]き', '上手[じょうず]', '有名[ゆうめい]'], x: '苦手です = kurang suka.' },
    { t: 'isi', m: 'makanmalam', j: 'もう、おなか＿いっぱいです。', i: 'Saya sudah kenyang.', a: ['が', 'を', 'に', 'で'], x: 'おなかがいっぱいです = kenyang.' },
    { t: 'isi', m: 'dapur', j: '包丁[ほうちょう]＿、野菜[やさい]を切[き]ってください。', i: 'Tolong potong sayurnya dengan pisau.', a: ['で', 'に', 'を', 'が'], x: 'Alat yang dipakai ditandai で.' },
    { t: 'isi', m: 'dapur', j: '冷蔵庫[れいぞうこ]から、肉[にく]を＿ください。', i: 'Tolong keluarkan daging dari kulkas.', a: ['出[だ]して', '入[い]れて', '混[ま]ぜて', '拭[ふ]いて'], x: '〜から出します = mengeluarkan dari …. 〜に入れます = memasukkan ke ….' },
    { t: 'isi', m: 'shift', j: '昨日[きのう]は、休[やす]み＿。', i: 'Kemarin saya libur.', a: ['でした', 'です', 'ました', 'かったです'], x: 'Kata benda, waktu lampau: 休みでした.' },
    { t: 'isi', m: 'shift', j: 'すみません。12日[じゅうににち]は、都合[つごう]が＿です。', i: 'Kamu berhalangan tanggal 12.', a: ['悪[わる]い', 'いい', '多[おお]い', '新[あたら]しい'], x: '都合が悪い = berhalangan. 都合がいい = bisa.' },
    { t: 'isi', m: 'tanabata', j: '新[あたら]しい車[くるま]＿ほしいです。', i: 'Saya ingin punya mobil baru.', a: ['が', 'で', 'に', 'へ'], x: 'ほしい berpasangan dengan が.' },
    { t: 'isi', m: 'tanabata', j: '日本語[にほんご]が上手[じょうず]に＿です。', i: 'Saya ingin mahir berbahasa Jepang.', a: ['なりたい', 'なります', 'なって', 'なりました'], x: '〜に なります = menjadi …. なりたいです = ingin menjadi ….' },
    { t: 'baca', m: 'keretamalam', j: '片道', i: 'Apa arti kata ini?', a: ['Sekali jalan', 'Pulang pergi', 'Kereta terakhir', 'Kursi bebas'], x: '片道 (かたみち) = sekali jalan. 往復 (おうふく) = pulang pergi.' },
    { t: 'baca', m: 'shift', j: '来月', i: 'Bagaimana cara membaca kata ini?', a: ['らいげつ', 'こんげつ', 'せんしゅう', 'きのう'], x: '来月 = らいげつ (bulan depan). 今月 こんげつ, 先週 せんしゅう, 昨日 きのう.' },
    { t: 'gambar', m: 'dapur', g: 'mazete', j: 'よく＿ください。', i: 'Apa perintah untuk gambar ini?', a: ['混[ま]ぜて', '切[き]って', '焼[や]いて', '洗[あら]って'], x: 'Mengaduk = 混ぜます → 混ぜてください.' },
    { t: 'susun', m: 'tanabata', i: 'Suatu hari saya ingin membuka toko di negara saya.', a: ['いつか、', '国[くに]で', '店[みせ]を', '開[ひら]きたいです。'], o: [[0, 2, 1, 3]], x: 'いつか = suatu hari. 〔tempat〕で + 〔benda〕を + V-たいです.' },
    { t: 'susun', m: 'keretamalam', i: 'Minta dua tiket sekali jalan ke Osaka.', a: ['大阪[おおさか]まで、', '片道[かたみち]を', '2枚[にまい]', 'ください。'], x: '〔tujuan〕まで、〔jenis tiket〕を 〔jumlah〕ください.' },
    { t: 'bacaan', m: 'shift', r: ['jadwal', 'サリさんのシフト', [['月[げつ]', '早番[はやばん]　6:00〜15:00'], ['火[か]', '早番[はやばん]　6:00〜15:00'], ['水[すい]', '休[やす]み'], ['木[もく]', '遅番[おそばん]　13:00〜22:00'], ['金[きん]', '夜勤[やきん]　22:00〜7:00']]], i: 'Kamu mau makan malam dengan Sari jam 7 malam. Hari apa yang TIDAK bisa?', a: ['Kamis', 'Senin', 'Selasa', 'Rabu'], x: 'Kamis Sari 遅番, bekerja sampai 22:00.' },
    { t: 'bacaan', m: 'shift', r: '^', i: 'Hari apa Sari mulai bekerja jam 10 malam?', a: ['Jumat', 'Kamis', 'Rabu', 'Senin'], x: '夜勤 22:00〜7:00 ada di hari 金 (Jumat).' },
    { t: 'bacaan', m: 'keretamalam', r: ['papan', '大阪[おおさか]行[ゆ]き', [['22:40', '特急[とっきゅう]', '大阪[おおさか]', '1番線[いちばんせん]'], ['23:15', '快速[かいそく]', '大阪[おおさか]', '2番線[にばんせん]'], ['0:12', '各駅停車[かくえきていしゃ]', '大阪[おおさか]', '2番線[にばんせん]']]], i: 'Jam berapa kereta terakhir ke Osaka?', a: ['0.12', '23.15', '22.40', '12.00'], x: 'Baris paling bawah: 0:12, 各駅停車, jalur 2.' },
    { t: 'bacaan', m: 'festival', r: ['poster', 'ほたる川[がわ]　夏祭[なつまつ]り', ['8月[はちがつ]20日[はつか]　17:00〜21:00', '花火[はなび]：20:00から', 'たこ焼[や]き・焼[や]きそば・金魚[きんぎょ]すくい', '駐車場[ちゅうしゃじょう]は、ありません。'], 'takoyaki'], i: 'Apa yang perlu kamu ketahui sebelum berangkat?', a: ['Tidak ada tempat parkir', 'Kembang apinya berbayar', 'Tidak ada makanan', 'Acaranya hanya untuk anak-anak'], x: '駐車場は、ありません = tidak ada tempat parkir.' },
    { t: 'bacaan', m: 'makanmalam', r: ['chat', '田中[たなか]さん', [['k', 'アナさん、今晩[こんばん]、すき焼[や]きを作[つく]ります。いっしょにどうですか？'], ['s', 'ありがとうございます！でも、今日[きょう]は、遅番[おそばん]です。'], ['k', 'じゃあ、明日[あした]は、どうですか？'], ['s', '明日[あした]は、休[やす]みです。だいじょうぶです。'], ['k', 'じゃあ、明日[あした]の7時[しちじ]に！']]], i: 'Kapan mereka makan sukiyaki?', a: ['Besok jam 7', 'Malam ini jam 7', 'Besok siang', 'Akhir pekan'], x: 'Hari ini アナ 遅番, jadi makannya 明日の7時.' },
    { t: 'bacaan', m: 'dapur', r: ['daftar', 'カレーの作[つく]り方[かた]', [['1', '野菜[やさい]と肉[にく]を切[き]ります。'], ['2', '肉[にく]を焼[や]きます。'], ['3', '鍋[なべ]に、水[みず]と野菜[やさい]を入[い]れます。'], ['4', 'カレーを入[い]れます。'], ['5', 'よく混[ま]ぜます。']]], i: 'Apa yang dilakukan tepat sesudah memanggang daging?', a: ['Memasukkan air dan sayur', 'Memotong sayur', 'Memasukkan bumbu kari', 'Mengaduk'], x: 'Langkah 3: 鍋に、水と野菜を入れます.' },
    { t: 'bacaan', m: 'tanabata', r: ['posting', 'ken', 'sekai', '今日[きょう]は、七夕[たなばた]です。\n「世界[せかい]を旅行[りょこう]したいです」と書[か]きました。\n友[とも]だちは、「試験[しけん]に合格[ごうかく]したいです」と書[か]きました。'], i: 'Apa harapan Ken?', a: ['Keliling dunia', 'Lulus ujian', 'Bekerja di Jepang', 'Pulang ke negaranya'], x: '世界を旅行したいです = ingin keliling dunia. Yang ingin lulus ujian itu temannya.' },
    { t: 'bacaan', m: 'shift', r: ['memo', '', 'アナさんへ\n来週[らいしゅう]の水曜日[すいようび]は、都合[つごう]が悪[わる]いです。\nアナさんは、水曜日[すいようび]、仕事[しごと]ができますか？\n私[わたし]は、木曜日[もくようび]、だいじょうぶです。\nケン'], i: 'Apa yang diminta Ken?', a: ['Ana bekerja hari Rabu menggantikannya', 'Ana libur hari Rabu', 'Ana bekerja hari Kamis menggantikannya', 'Ana makan bersama Ken hari Rabu'], x: 'Ken berhalangan hari 水曜日 (Rabu) dan bertanya apakah Ana bisa bekerja hari itu.' }
  ]
};
