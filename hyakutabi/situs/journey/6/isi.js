/* Journey 6: Minatomae. Diacak dari Pelajaran 13, 15, 3, 5, 11, 1. */
J[6] = {
  n: 6, kana: 'みなとまえ', nama: '港前', romaji: 'Minatomae', waktu: 'siang', arti: 'depan pelabuhan', warna: '#B5622B',
  materi: [
    { k: 'bus', L: 13, jenis: 'Tempat', judul: 'Naik bus ke pelabuhan', jp: 'バスの中[なか]',
      w: [
        ['basutei', 'バス停[てい]', 'halte bus', 'バス停[てい]は、駅[えき]の前[まえ]です。', 'Halte busnya di depan stasiun.'],
        ['jikokuhyou', '時刻表[じこくひょう]', 'jadwal kendaraan', '時刻表[じこくひょう]を見[み]ます。', 'Saya melihat jadwalnya.'],
        ['minatoiki', '港行[みなとゆ]き', 'jurusan pelabuhan', 'このバスは、港行[みなとゆ]きです。', 'Bus ini jurusan pelabuhan.'],
        ['seiriken', '整理券[せいりけん]', 'tiket bernomor (di bus)', '整理券[せいりけん]を取[と]ってください。', 'Silakan ambil tiket bernomor.'],
        ['yuusenseki', '優先席[ゆうせんせき]', 'kursi prioritas', 'ここは、優先席[ゆうせんせき]です。', 'Ini kursi prioritas.'],
        ['botan', 'ボタンを押[お]します', 'menekan tombol', '次[つぎ]で降[お]ります。ボタンを押[お]します。', 'Saya turun di halte berikutnya. Saya menekan tombol.'],
        ['tomarimasu', '止[と]まります', 'berhenti', 'バスは、港公園[みなとこうえん]に止[と]まります。', 'Busnya berhenti di Taman Pelabuhan.'],
        ['ryougae', '両替[りょうがえ]', 'menukar uang', 'すみません。両替[りょうがえ]、お願[ねが]いします。', 'Permisi, saya mau menukar uang.'],
        ['ryoukin', '料金[りょうきん]', 'ongkos', '料金[りょうきん]は、230円[にひゃくさんじゅうえん]です。', 'Ongkosnya 230 yen.'],
        ['untenshu', '運転手[うんてんしゅ]さん', 'sopir', '運転手[うんてんしゅ]さんに聞[き]きます。', 'Saya bertanya ke sopirnya.']
      ],
      pola: [
        { p: 'このバスは、N（tempat）に 行きますか？', a: 'apakah bus ini pergi ke …?', c: [['すみません。このバスは、港[みなと]に行[い]きますか？', 'Permisi, bus ini ke pelabuhan?'], ['いえ、行[い]きません。港[みなと]は、3番[さんばん]のバスです。', 'Tidak. Ke pelabuhan naik bus nomor 3.']], n: 'Untuk kereta: この電車は、〜に行きますか？' },
        { p: 'N1から N2まで、〜ぐらいかかります', a: 'dari … sampai … kira-kira …', c: [['駅[えき]から港[みなと]まで、どのくらいかかりますか？', 'Dari stasiun sampai pelabuhan berapa lama?'], ['バスで15分[じゅうごふん]ぐらいかかります。', 'Naik bus kira-kira 15 menit.']], n: 'かかります dipakai untuk waktu dan juga biaya.' }
      ],
      tips: 'Di banyak bus daerah, kamu naik dari pintu belakang dan mengambil 整理券. Saat turun, cocokkan nomornya dengan papan tarif di depan.' },
    { k: 'baju', L: 15, jenis: 'Tempat', judul: 'Toko baju', jp: '服[ふく]の店[みせ]', alat: 'angka',
      w: [
        ['kooto', 'コート', 'mantel', '冬[ふゆ]のコートがほしいです。', 'Saya ingin mantel musim dingin.'],
        ['seetaa', 'セーター', 'sweter', 'このセーター、いくらですか？', 'Sweter ini berapa harganya?'],
        ['sukaato', 'スカート', 'rok', 'スカートを1枚[いちまい]買[か]いました。', 'Saya membeli satu rok.'],
        ['tiishatsu', 'Ｔシャツ', 'kaus', 'Ｔシャツを2枚[にまい]ください。', 'Minta dua kaus.'],
        ['zubon', 'ズボン', 'celana panjang', 'ズボンは、あちらにあります。', 'Celana panjang ada di sebelah sana.'],
        ['shichakushitsu', '試着室[しちゃくしつ]', 'kamar pas', '試着室[しちゃくしつ]は、どこですか？', 'Kamar pasnya di mana?'],
        ['akai', '赤[あか]い', 'merah', '赤[あか]いのをください。', 'Minta yang merah.'],
        ['aoi', '青[あお]い', 'biru', '青[あお]いセーターを買[か]いました。', 'Saya membeli sweter biru.'],
        ['shiroi', '白[しろ]い', 'putih', '白[しろ]いのは、ありますか？', 'Ada yang putih?'],
        ['kuroi', '黒[くろ]い', 'hitam', '黒[くろ]いくつがほしいです。', 'Saya ingin sepatu hitam.']
      ],
      pola: [
        { p: 'Nが ほしいんですが……', a: 'saya mencari …', c: [['すみません。コートがほしいんですが……。', 'Permisi, saya mencari mantel.'], ['コートは、2階[にかい]です。', 'Mantel ada di lantai 2.']], n: 'んですが…… membuat permintaan terdengar halus.' },
        { p: 'もっと 〜の、ありますか？', a: 'ada yang lebih …?', c: [['もっと大[おお]きいの、ありますか？', 'Ada yang lebih besar?'], ['すみません。このサイズだけです。', 'Maaf, hanya ada ukuran ini.']], n: 'の menggantikan nama barang: 赤いの = yang merah.' },
        { p: 'これ、着てみても いいですか？', a: 'boleh saya coba ini?', c: [['これ、着[き]てみてもいいですか？', 'Boleh saya coba ini?'], ['はい。試着室[しちゃくしつ]は、あちらです。', 'Boleh. Kamar pasnya di sebelah sana.']] }
      ],
      tips: 'Lepas sepatu sebelum masuk kamar pas. Beberapa toko memberi kain tipis penutup wajah supaya riasan tidak menempel di baju.' },
    { k: 'kerjaan', L: 3, jenis: 'Orang', judul: 'Orang-orang di pelabuhan', jp: '仕事[しごと]',
      w: [
        ['kaishain', '会社員[かいしゃいん]', 'pegawai kantor', '田中[たなか]さんは、会社員[かいしゃいん]です。', 'Tanaka pegawai kantor.'],
        ['sensei', '先生[せんせい]', 'guru', '母[はは]は、日本語[にほんご]の先生[せんせい]です。', 'Ibu saya guru bahasa Jepang.'],
        ['gakusei', '学生[がくせい]', 'pelajar, mahasiswa', '私[わたし]は、学生[がくせい]です。', 'Saya pelajar.'],
        ['kangoshi', '看護師[かんごし]', 'perawat', '姉[あね]は、看護師[かんごし]です。', 'Kakak perempuan saya perawat.'],
        ['isha', '医者[いしゃ]', 'dokter', '兄[あに]は、医者[いしゃ]です。', 'Kakak laki-laki saya dokter.'],
        ['koujou', '工場[こうじょう]で働[はたら]いています', 'bekerja di pabrik', 'ブディさんは、車[くるま]の工場[こうじょう]で働[はたら]いています。', 'Budi bekerja di pabrik mobil.'],
        ['enjinia', 'エンジニア', 'insinyur, teknisi', '私[わたし]は、エンジニアです。', 'Saya insinyur.'],
        ['kokku', 'コック', 'juru masak', '父[ちち]は、ホテルのコックです。', 'Ayah saya juru masak di hotel.'],
        ['nougyou', '農業[のうぎょう]', 'pertanian', '農業[のうぎょう]の仕事[しごと]をしています。', 'Saya bekerja di bidang pertanian.'],
        ['kaigoshi', '介護[かいご]の仕事[しごと]', 'pekerjaan merawat lansia', '介護[かいご]の仕事[しごと]をしています。', 'Saya bekerja merawat lansia.']
      ],
      pola: [
        { p: 'N（tempat）で 働いています ／ Nの仕事を しています', a: 'bekerja di … / bekerja sebagai …', c: [['お仕事[しごと]は、何[なん]ですか？', 'Pekerjaan Anda apa?'], ['介護[かいご]の仕事[しごと]をしています。', 'Saya bekerja merawat lansia.']], n: 'お仕事 = pekerjaan orang lain, 仕事 = pekerjaan sendiri.' },
        { p: 'N1は、N2じゃないです', a: '… bukan …', c: [['マリアさんは、学生[がくせい]ですか？', 'Maria pelajar?'], ['いえ、学生[がくせい]じゃないです。看護師[かんごし]です。', 'Bukan, bukan pelajar. Perawat.']] }
      ],
      tips: 'Di tempat kerja, perkenalkan diri dengan nama perusahaan dulu: みなと工業のブディです.' },
    { k: 'bahan', L: 5, jenis: 'Makanan', judul: 'Bahan masakan Sari', jp: '食[た]べ物[もの]',
      w: [
        ['shio', '塩[しお]', 'garam', '塩[しお]を少[すこ]し入[い]れます。', 'Saya memasukkan sedikit garam.'],
        ['satou', '砂糖[さとう]', 'gula', 'コーヒーに砂糖[さとう]を入[い]れます。', 'Saya memasukkan gula ke kopi.'],
        ['shouyu', 'しょうゆ', 'kecap asin Jepang', 'すしは、しょうゆで食[た]べます。', 'Sushi dimakan dengan kecap asin.'],
        ['gyuuniku', '牛肉[ぎゅうにく]', 'daging sapi', '牛肉[ぎゅうにく]のカレーが好[す]きです。', 'Saya suka kari daging sapi.'],
        ['butaniku', '豚肉[ぶたにく]', 'daging babi', '豚肉[ぶたにく]は、食[た]べません。', 'Saya tidak makan daging babi.'],
        ['toriniku', '鶏肉[とりにく]', 'daging ayam', '鶏肉[とりにく]は、だいじょうぶです。', 'Daging ayam tidak masalah.'],
        ['sakana', '魚[さかな]', 'ikan', '魚[さかな]が大好[だいす]きです。', 'Saya suka sekali ikan.'],
        ['ebi', 'えび', 'udang', 'えびの天[てん]ぷらを食[た]べました。', 'Saya makan tempura udang.'],
        ['tamanegi', '玉[たま]ねぎ', 'bawang bombai', '玉[たま]ねぎを切[き]ります。', 'Saya memotong bawang bombai.'],
        ['yasai', '野菜[やさい]', 'sayur', '毎日[まいにち]、野菜[やさい]を食[た]べます。', 'Saya makan sayur setiap hari.']
      ],
      pola: [
        { p: 'Nが 好きです ／ あまり好きじゃないです', a: 'suka … / tidak begitu suka …', c: [['肉[にく]は、好[す]きですか？', 'Kamu suka daging?'], ['いえ、あまり好[す]きじゃないです。魚[さかな]が好[す]きです。', 'Tidak begitu. Saya suka ikan.']], n: 'Yang disukai memakai が, bukan を.' },
        { p: 'これ、Nが 入っていますか？', a: 'apakah ini mengandung …?', c: [['すみません。これ、豚肉[ぶたにく]が入[はい]っていますか？', 'Permisi, apakah ini mengandung babi?'], ['いえ、入[はい]っていません。鶏肉[とりにく]です。', 'Tidak. Ini ayam.']], n: 'Berguna untuk alergi dan pantangan makanan.' }
      ],
      tips: 'Kalau kamu menghindari babi atau alkohol, cari kata 豚, ポーク, ラード (lemak babi), dan アルコール di kemasan.' },
    { k: 'olahraga', L: 11, jenis: 'Kegiatan', judul: 'Olahraga di taman pelabuhan', jp: 'スポーツ', alat: 'sering',
      w: [
        ['sakkaa', 'サッカー', 'sepak bola', 'サッカーを見[み]るのが好[す]きです。', 'Saya suka menonton sepak bola.'],
        ['yakyuu', '野球[やきゅう]', 'bisbol', '日本[にほん]では、野球[やきゅう]が人気[にんき]です。', 'Di Jepang bisbol populer.'],
        ['tenisu', 'テニス', 'tenis', '日曜日[にちようび]、テニスをします。', 'Hari Minggu saya bermain tenis.'],
        ['badominton', 'バドミントン', 'bulu tangkis', '姉[あね]と、バドミントンをしました。', 'Saya bermain bulu tangkis dengan kakak perempuan.'],
        ['basuke', 'バスケットボール', 'bola basket', '兄[あに]は、バスケットボールが好[す]きです。', 'Kakak laki-laki saya suka bola basket.'],
        ['suiei', '水泳[すいえい]', 'renang', '夏[なつ]は、よく水泳[すいえい]をします。', 'Musim panas saya sering berenang.'],
        ['takkyuu', '卓球[たっきゅう]', 'tenis meja', '昼休[ひるやす]みに、卓球[たっきゅう]をします。', 'Saat istirahat siang saya bermain tenis meja.'],
        ['jogingu', 'ジョギング', 'joging', '毎朝[まいあさ]、ジョギングをします。', 'Setiap pagi saya joging.'],
        ['saikuringu', 'サイクリング', 'bersepeda santai', '海[うみ]の近[ちか]くで、サイクリングをしました。', 'Saya bersepeda di dekat laut.'],
        ['dansu', 'ダンス', 'menari', 'ダンスは、全然[ぜんぜん]しません。', 'Saya sama sekali tidak menari.']
      ],
      pola: [
        { p: 'V-るのが 好きです', a: 'suka (melakukan) …', c: [['スポーツは、好[す]きですか？', 'Kamu suka olahraga?'], ['はい。サッカーをするのが好[す]きです。', 'Ya. Saya suka bermain sepak bola.']], n: 'Bentuk kamus + の: します → する, 見ます → 見る.' },
        { p: 'あまり 〜ません ／ 全然 〜ません', a: 'jarang … / sama sekali tidak …', c: [['ジョギングは、よくしますか？', 'Kamu sering joging?'], ['いえ、あまりしません。', 'Tidak, jarang.']], n: 'あまり dan 全然 selalu berpasangan dengan bentuk negatif.' }
      ],
      tips: 'Di taman kota sering ada papan ボール遊び禁止 (dilarang bermain bola). Kalau mau berolahraga, tanyakan 体育館 (gedung olahraga) milik kota.' },
    { k: 'pulang', L: 1, jenis: 'Ungkapan', judul: 'Berangkat dan pulang', jp: 'いってきます・ただいま',
      w: [
        ['ittekimasu', 'いってきます', 'saya berangkat', 'いってきます。7時[しちじ]に帰[かえ]ります。', 'Saya berangkat. Nanti pulang jam 7.'],
        ['itterasshai', 'いってらっしゃい', 'selamat jalan (ke yang berangkat)', 'いってらっしゃい。気[き]をつけて。', 'Selamat jalan. Hati-hati.'],
        ['tadaima', 'ただいま', 'saya pulang', 'ただいま。今日[きょう]は、疲[つか]れました。', 'Saya pulang. Hari ini capek.'],
        ['okaerinasai', 'おかえりなさい', 'selamat datang kembali', 'おかえりなさい。ご飯[はん]、ありますよ。', 'Selamat datang kembali. Ada makanan, lho.'],
        ['itadakimasu', 'いただきます', 'ucapan sebelum makan', 'わあ、おいしそう。いただきます。', 'Wah, kelihatannya enak. Selamat makan.'],
        ['gochisousama', 'ごちそうさまでした', 'ucapan sesudah makan', 'ごちそうさまでした。おいしかったです。', 'Terima kasih makanannya. Enak sekali.'],
        ['ogenki', 'お元気[げんき]ですか？', 'apa kabar?', '佐藤[さとう]さん、お元気[げんき]ですか？', 'Pak Sato, apa kabar?'],
        ['odaijini', 'お大事[だいじ]に', 'semoga lekas sembuh', 'かぜですか？お大事[だいじ]に。', 'Flu? Semoga lekas sembuh.'],
        ['mataashita', 'また明日[あした]', 'sampai besok', 'じゃあ、また明日[あした]。', 'Kalau begitu, sampai besok.'],
        ['sayounara', 'さようなら', 'selamat tinggal, sampai jumpa', '先生[せんせい]、さようなら。', 'Sampai jumpa, Bu Guru.']
      ],
      pola: [
        { p: 'いってきます ― いってらっしゃい', a: 'pasangan saat berangkat', c: [['Ａ：いってきます。', 'A (berangkat): Saya berangkat.'], ['Ｂ：いってらっしゃい。', 'B (di rumah): Selamat jalan.']], n: 'Di kantor juga dipakai saat seseorang keluar sebentar untuk urusan kerja.' },
        { p: 'ただいま ― おかえりなさい', a: 'pasangan saat pulang', c: [['Ａ：ただいま。', 'A (pulang): Saya pulang.'], ['Ｂ：おかえりなさい。', 'B (di rumah): Selamat datang kembali.']] }
      ],
      tips: 'いただきます dan ごちそうさまでした diucapkan juga saat makan sendirian, sebagai terima kasih kepada yang menyiapkan makanan.' }
  ],
  kanji: [
    ['港[みなと]', 'pelabuhan'], ['運転手[うんてんしゅ]', 'sopir'], ['料金[りょうきん]', 'ongkos'], ['止[と]まります', 'berhenti'],
    ['赤[あか]い', 'merah'], ['青[あお]い', 'biru'], ['白[しろ]い', 'putih'], ['黒[くろ]い', 'hitam'],
    ['先生[せんせい]', 'guru'], ['学生[がくせい]', 'pelajar'], ['会社員[かいしゃいん]', 'pegawai kantor'], ['工場[こうじょう]', 'pabrik'],
    ['肉[にく]', 'daging'], ['魚[さかな]', 'ikan'], ['野菜[やさい]', 'sayur'], ['元気[げんき]', 'sehat, bersemangat']
  ],
  cho: [
    { m: 'bus', q: 'Bus nomor berapa yang ke pelabuhan?', s: [['m1', 'すみません。このバスは、港[みなと]に行[い]きますか？'], ['m2', 'いえ、これは、空港行[くうこうゆ]きです。港[みなと]は、3番[さんばん]のバスですよ。'], ['m1', '3番[さんばん]ですね。ありがとうございます。']], a: ['Nomor 3', 'Nomor 1', 'Nomor 8', 'Nomor 13'], x: '港は、3番のバスです = ke pelabuhan naik bus nomor 3.' },
    { m: 'bus', q: 'Berapa lama dari stasiun sampai pelabuhan kalau naik bus?', s: [['f1', '駅[えき]から港[みなと]まで、どのくらいかかりますか？'], ['m2', 'バスで20分[にじゅっぷん]ぐらいです。タクシーは、10分[じゅっぷん]ぐらいです。']], a: ['20 menit', '10 menit', '12 menit', '30 menit'], x: 'バスで20分ぐらい. Yang 10分 itu naik taksi.' },
    { m: 'bus', q: 'Kamu ingin turun di halte berikutnya. Apa yang harus kamu lakukan?', s: [['f4', '次[つぎ]は、港公園[みなとこうえん]、港公園[みなとこうえん]です。お降[お]りの方[かた]は、ボタンを押[お]してください。']], a: ['botan', 'ryougae', 'seiriken', 'yuusenseki'], x: 'ボタンを押してください = silakan tekan tombolnya.' },
    { m: 'baju', q: 'Kaus mana yang dibeli?', s: [['f1', 'すみません。この青[あお]いＴシャツ、ほかの色[いろ]はありますか？'], ['f3', '赤[あか]いのと、白[しろ]いのがあります。'], ['f1', 'じゃあ、白[しろ]いのをください。']], a: ['shiroi', 'akai', 'aoi', 'kuroi'], x: '白いのをください = minta yang putih.' },
    { m: 'baju', q: 'Apa masalahnya dengan celana yang pertama?', s: [['m1', 'すみません。このズボン、ちょっと小[ちい]さいです。もっと大[おお]きいの、ありますか？'], ['f2', 'はい。こちらは、どうですか？'], ['m1', 'あ、いいですね。じゃあ、これをください。']], a: ['Kekecilan', 'Kebesaran', 'Terlalu mahal', 'Warnanya tidak cocok'], x: 'ちょっと小さいです = agak kecil, jadi ia minta もっと大きいの.' },
    { m: 'baju', q: 'Berapa harga sweternya?', s: [['f1', 'このセーター、いくらですか？'], ['f2', '4,900円[よんせんきゅうひゃくえん]です。'], ['f1', 'こちらのコートは？'], ['f2', 'コートは、9,800円[きゅうせんはっぴゃくえん]です。']], a: ['4.900 yen', '9.800 yen', '4.800 yen', '5.900 yen'], x: 'セーター 4,900円. Yang 9,800円 itu mantelnya.' },
    { m: 'kerjaan', q: 'Apa pekerjaan Sari?', s: [['m1', 'サリさん、お仕事[しごと]は、何[なん]ですか？'], ['f1', '介護[かいご]の仕事[しごと]をしています。'], ['m1', 'そうですか。私[わたし]は、工場[こうじょう]で働[はたら]いています。']], a: ['kaigoshi', 'koujou', 'kangoshi', 'sensei'], x: '介護の仕事 = pekerjaan merawat lansia. Yang bekerja di pabrik lawan bicaranya.' },
    { m: 'kerjaan', q: 'Mana yang benar tentang orang tua Yuki?', s: [['m2', 'ユキさん、ご両親[りょうしん]のお仕事[しごと]は、何[なん]ですか？'], ['f2', '父[ちち]は、医者[いしゃ]です。母[はは]は、英語[えいご]の先生[せんせい]です。']], a: ['Ayahnya dokter, ibunya guru', 'Ayahnya guru, ibunya dokter', 'Ayahnya pegawai kantor, ibunya guru', 'Keduanya dokter'], x: '父は医者, 母は英語の先生.' },
    { m: 'bahan', q: 'Bahan apa yang tidak dimakan Sari?', s: [['m1', 'サリさん、肉[にく]は、好[す]きですか？'], ['f1', 'はい。牛肉[ぎゅうにく]と鶏肉[とりにく]は、好[す]きです。でも、豚肉[ぶたにく]は、食[た]べません。']], a: ['butaniku', 'gyuuniku', 'toriniku'], x: '豚肉は、食べません = tidak makan daging babi.' },
    { m: 'bahan', q: 'Apa isi supnya?', s: [['f1', 'すみません。このスープ、豚肉[ぶたにく]が入[はい]っていますか？'], ['m2', 'いえ、入[はい]っていません。えびと野菜[やさい]のスープです。']], a: ['ebi+yasai', 'sakana+yasai', 'toriniku+yasai', 'butaniku+yasai'], x: 'えびと野菜のスープ = sup udang dan sayur.' },
    { m: 'olahraga', q: 'Olahraga apa yang sering dilakukan Ken?', s: [['f2', 'ケンさん、スポーツは好[す]きですか？'], ['m1', 'はい。サッカーを見[み]るのが好[す]きです。'], ['f2', 'サッカーをしますか？'], ['m1', 'いえ、全然[ぜんぜん]しません。でも、水泳[すいえい]は、よくします。']], a: ['suiei', 'sakkaa', 'tenisu', 'yakyuu'], x: 'Sepak bola hanya ditonton. 水泳は、よくします = sering berenang.' },
    { m: 'olahraga', q: 'Kapan mereka bermain bulu tangkis?', s: [['m1', 'サリさん、日曜日[にちようび]、バドミントンをしませんか？'], ['f1', '日曜日[にちようび]は、ちょっと……。土曜日[どようび]の朝[あさ]は、どうですか？'], ['m1', 'いいですよ。じゃあ、土曜日[どようび]に。']], a: ['Sabtu pagi', 'Minggu pagi', 'Sabtu malam', 'Minggu siang'], x: '日曜日は、ちょっと…… = Minggu tidak bisa. Jadinya 土曜日の朝.' },
    { m: 'pulang', q: 'Kapan percakapan ini terjadi?', s: [['m1', 'ただいま。'], ['f2', 'おかえりなさい。今日[きょう]は、早[はや]いですね。']], a: ['Saat seseorang pulang', 'Saat seseorang berangkat', 'Sebelum makan', 'Sebelum tidur'], x: 'ただいま ― おかえりなさい adalah pasangan ucapan saat pulang.' },
    { m: 'pulang', q: 'Kamu sedang di rumah dan mendengar ini. Apa jawabanmu?', s: [['m1', 'いってきます。']], a: ['いってらっしゃい', 'おかえりなさい', 'ただいま', 'いただきます'], x: 'Kepada orang yang berangkat, jawabannya いってらっしゃい.' },
    { m: 'pulang', q: 'Ada apa dengan Tanaka?', s: [['f1', '田中[たなか]さん、だいじょうぶですか？'], ['m2', 'すみません。ちょっと、頭[あたま]が痛[いた]いです。今日[きょう]は、早[はや]く帰[かえ]ります。'], ['f1', 'そうですか。お大事[だいじ]に。']], a: ['Sakit kepala dan mau pulang cepat', 'Terlambat datang ke kantor', 'Tasnya ketinggalan', 'Belum makan siang'], x: '頭が痛い = sakit kepala. 早く帰ります = pulang cepat. お大事に untuk orang sakit.' }
  ],
  dok: [
    { t: 'isi', m: 'bus', j: 'すみません。このバスは、港[みなと]＿行[い]きますか？', i: 'Permisi, apakah bus ini ke pelabuhan?', a: ['に', 'で', 'を', 'が'], x: 'Tujuan ditandai に (boleh juga へ).' },
    { t: 'isi', m: 'bus', j: '駅[えき]＿港[みなと]まで、15分[じゅうごふん]ぐらいかかります。', i: 'Dari stasiun sampai pelabuhan kira-kira 15 menit.', a: ['から', 'に', 'で', 'を'], x: '〜から〜まで juga dipakai untuk jarak.' },
    { t: 'isi', m: 'bus', j: 'すみません。千円[せんえん]、＿お願[ねが]いします。', i: 'Kamu ingin menukar selembar 1.000 yen dengan uang receh.', a: ['両替[りょうがえ]', '料金[りょうきん]', '整理券[せいりけん]', '時刻表[じこくひょう]'], x: '両替、お願いします = tolong tukarkan uang.' },
    { t: 'isi', m: 'baju', j: '赤[あか]い＿をください。', i: 'Minta yang merah.', a: ['の', 'が', 'も', 'で'], x: 'の menggantikan nama barang: 赤いの = yang merah.' },
    { t: 'isi', m: 'baju', j: 'すみません。コート＿ほしいんですが……。', i: 'Permisi, saya mencari mantel.', a: ['が', 'に', 'で', 'へ'], x: '〔barang〕がほしいです = ingin punya ….' },
    { t: 'isi', m: 'kerjaan', j: '父[ちち]は、工場[こうじょう]＿働[はたら]いています。', i: 'Ayah saya bekerja di pabrik.', a: ['で', 'に', 'を', 'が'], x: 'Tempat melakukan kegiatan memakai で.' },
    { t: 'isi', m: 'kerjaan', j: '私[わたし]は、先生[せんせい]＿。学生[がくせい]です。', i: 'Saya bukan guru. Saya pelajar.', a: ['じゃないです', 'です', 'ないです', 'くないです'], x: 'Kata benda negatif: N + じゃないです.' },
    { t: 'isi', m: 'bahan', j: '私[わたし]は、魚[さかな]＿好[す]きです。', i: 'Saya suka ikan.', a: ['が', 'を', 'に', 'で'], x: 'Yang disukai memakai が: 魚が好きです.' },
    { t: 'isi', m: 'bahan', j: 'すみません。これ、豚肉[ぶたにく]が＿か？', i: 'Permisi, apakah ini mengandung babi?', a: ['入[はい]っています', '入[い]れます', '食[た]べます', '働[はたら]いています'], x: '〜が入っています = ada … di dalamnya.' },
    { t: 'isi', m: 'olahraga', j: 'サッカーを＿のが好[す]きです。', i: 'Saya suka menonton sepak bola.', a: ['見[み]る', '見[み]ます', '見[み]て', '見[み]ません'], x: 'Bentuk kamus + のが好きです: 見る.' },
    { t: 'isi', m: 'olahraga', j: 'テニスは、＿しません。', i: 'Saya sama sekali tidak bermain tenis.', a: ['全然[ぜんぜん]', 'よく', 'ときどき', 'いつも'], x: '全然 + ません = sama sekali tidak.' },
    { t: 'isi', m: 'pulang', j: 'Ａ：ただいま。\nＢ：＿。', i: 'Lengkapi jawaban B.', a: ['おかえりなさい', 'いってらっしゃい', 'いただきます', 'さようなら'], x: 'ただいま ― おかえりなさい.' },
    { t: 'baca', m: 'baju', j: '黒い', i: 'Warna apa ini?', a: ['Hitam', 'Putih', 'Merah', 'Biru'], x: '黒い (くろい) = hitam. 白い putih, 赤い merah, 青い biru.' },
    { t: 'baca', m: 'bus', j: '料金', i: 'Bagaimana cara membaca kata ini?', a: ['りょうきん', 'りょうがえ', 'りょうり', 'げんきん'], x: '料金 = りょうきん (ongkos). 両替 りょうがえ, 料理 りょうり, 現金 げんきん.' },
    { t: 'gambar', m: 'bus', g: 'seiriken', j: '＿を取[と]ってください。', i: 'Benda apa ini?', a: ['整理券[せいりけん]', '時刻表[じこくひょう]', '優先席[ゆうせんせき]', '料金[りょうきん]'], x: 'Tiket bernomor yang diambil saat naik bus: 整理券.' },
    { t: 'susun', m: 'kerjaan', i: 'Budi bekerja di pabrik mobil.', a: ['ブディさんは、', '車[くるま]の', '工場[こうじょう]で', '働[はたら]いています。'], x: '車の工場 = pabrik mobil. 〔tempat〕で働いています.' },
    { t: 'susun', m: 'baju', i: 'Ada yang lebih kecil?', a: ['もっと', '小[ちい]さいの、', 'ありますか？'], x: 'もっと + 小さいの + ありますか.' },
    { t: 'bacaan', m: 'bus', r: ['papan', '港行[みなとゆ]きバス　料金[りょうきん]', [['1', '220円'], ['2', '200円'], ['3', '180円'], ['4', '150円']]], i: 'Tiket bernomor yang kamu ambil angkanya 3. Berapa ongkosnya?', a: ['180 yen', '200 yen', '220 yen', '150 yen'], x: 'Cocokkan nomor 整理券 dengan papan: 3 → 180円.' },
    { t: 'bacaan', m: 'bus', r: ['jadwal', '港行[みなとゆ]き　時刻表[じこくひょう]', [['7時', '05　25　45'], ['8時', '10　30　50'], ['9時', '15　45']]], i: 'Kamu tiba di halte jam 8.32. Jam berapa bus berikutnya?', a: ['8.50', '8.30', '9.15', '8.45'], x: 'Bus jam 8: menit 10, 30, 50. Setelah 8.32 berarti 8.50.' },
    { t: 'bacaan', m: 'baju', r: ['lantai', 'みなとファッション', [['3階', '試着室[しちゃくしつ]・トイレ'], ['2階', 'コート・セーター'], ['1階', 'Ｔシャツ・ズボン・スカート']]], i: 'Kamu ingin mencoba baju. Ke lantai berapa?', a: ['Lantai 3', 'Lantai 2', 'Lantai 1', 'Tidak ada kamar pas'], x: '試着室 (kamar pas) ada di 3階.' },
    { t: 'bacaan', m: 'kerjaan', r: ['profil', 'デウィ', 'インドネシアから来[き]ました。今[いま]、港前[みなとまえ]に住[す]んでいます。\n病院[びょういん]で働[はたら]いています。看護師[かんごし]です。\n休[やす]みの日[ひ]は、よくテニスをします。\nどうぞよろしく！'], i: 'Apa pekerjaan Dewi?', a: ['Perawat', 'Dokter', 'Pelatih tenis', 'Guru'], x: '看護師 = perawat. Ia bekerja di 病院 (rumah sakit).' },
    { t: 'bacaan', m: 'kerjaan', r: '^', i: 'Apa yang sering dilakukan Dewi di hari libur?', a: ['Bermain tenis', 'Bekerja di rumah sakit', 'Memasak', 'Pergi ke pelabuhan'], x: '休みの日は、よくテニスをします.' },
    { t: 'bacaan', m: 'bahan', r: ['menu', '今日[きょう]のランチ', [['Ａ　豚肉[ぶたにく]のカレー', '650円'], ['Ｂ　えびの天[てん]ぷら', '800円'], ['Ｃ　鶏肉[とりにく]のうどん', '700円'], ['Ｄ　牛肉[ぎゅうにく]のラーメン', '750円']]], i: 'Kamu tidak makan babi dan alergi udang. Uangmu 700 yen. Menu mana yang cocok?', a: ['Ｃ', 'Ａ', 'Ｂ', 'Ｄ'], x: 'Ａ berisi 豚肉, Ｂ berisi えび, Ｄ harganya 750円. Tinggal Ｃ: ayam, 700円.' },
    { t: 'bacaan', m: 'olahraga', r: ['poster', 'サッカーの日[ひ]', ['毎週[まいしゅう]　土曜日[どようび]　9:00〜11:00', '場所[ばしょ]：港公園[みなとこうえん]', 'お金[かね]：1回[いっかい]300円[さんびゃくえん]', 'はじめての人[ひと]も、だいじょうぶです！'], 'sakkaa'], i: 'Berapa yang kamu bayar kalau ikut tiga kali?', a: ['900 yen', '300 yen', '600 yen', 'Gratis'], x: '1回300円 = 300 yen sekali datang. Tiga kali: 900円.' },
    { t: 'bacaan', m: 'pulang', r: ['chat', '木村[きむら]さん', [['k', 'サリさん、今日[きょう]は、何時[なんじ]に帰[かえ]りますか？'], ['s', '8時[はちじ]ごろ帰[かえ]ります。すみません。'], ['k', 'だいじょうぶですよ。晩[ばん]ご飯[はん]は、鶏肉[とりにく]のカレーです。'], ['s', 'わあ、ありがとうございます！']]], i: 'Apa yang akan terjadi sekitar jam 8?', a: ['Sari pulang ke rumah', 'Sari mulai memasak', 'Kimura pergi bekerja', 'Mereka makan di restoran'], x: '8時ごろ帰ります = Sari pulang sekitar jam 8.' }
  ]
};
