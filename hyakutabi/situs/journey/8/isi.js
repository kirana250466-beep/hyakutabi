/* Journey 8: Tsukimidai. Diacak dari Pelajaran 7, 12, 5, 14, 15, 17. */
J[8] = {
  n: 8, kana: 'つきみだい', nama: '月見台', romaji: 'Tsukimidai', waktu: 'malam', arti: 'bukit melihat bulan', warna: '#8A6A1F',
  label: { eiga: 'menonton film', sanpo: 'jalan-jalan', konbini: 'toserba' },
  materi: [
    { k: 'ruangmalam', L: 7, jenis: 'Tempat', judul: 'Ruang keluarga di malam hari', jp: '夜[よる]の部屋[へや]', alat: 'remot',
      w: [
        ['denki', '電気[でんき]', 'lampu, listrik', '部屋[へや]の電気[でんき]は、明[あか]るいです。', 'Lampu kamarnya terang.'],
        ['mado', '窓[まど]', 'jendela', '窓[まど]から、月[つき]が見[み]えます。', 'Dari jendela terlihat bulan.'],
        ['kaaten', 'カーテン', 'gorden', '夜[よる]は、カーテンを閉[し]めます。', 'Malam hari saya menutup gorden.'],
        ['hondana', '本棚[ほんだな]', 'rak buku', '本棚[ほんだな]に、日本語[にほんご]の本[ほん]があります。', 'Di rak ada buku bahasa Jepang.'],
        ['sofa', 'ソファ', 'sofa', 'ソファで、テレビを見[み]ます。', 'Saya menonton televisi di sofa.'],
        ['kagi', '鍵[かぎ]', 'kunci', '鍵[かぎ]は、どこにありますか？', 'Kuncinya ada di mana?'],
        ['doa', 'ドア', 'pintu', 'ドアを閉[し]めてください。', 'Tolong tutup pintunya.'],
        ['tsukemasu', 'つけます', 'menyalakan', '夕方[ゆうがた]、電気[でんき]をつけます。', 'Sore hari saya menyalakan lampu.'],
        ['keshimasu', '消[け]します', 'mematikan', '11時[じゅういちじ]に、電気[でんき]を消[け]します。', 'Jam 11 saya mematikan lampu.'],
        ['akemasu', '開[あ]けます', 'membuka', '朝[あさ]、窓[まど]を開[あ]けます。', 'Pagi hari saya membuka jendela.']
      ],
      pola: [
        { p: 'Nを V-てもいいですか？ ／ V-てください', a: 'boleh …? / tolong …', c: [['暑[あつ]いですね。窓[まど]を開[あ]けてもいいですか？', 'Panas, ya. Boleh buka jendela?'], ['はい、どうぞ。エアコンを消[け]してください。', 'Silakan. Tolong matikan AC-nya.']], n: 'つけます ↔ 消します, 開けます ↔ 閉めます.' },
        { p: 'N1に、N2が あります', a: 'di … ada …', c: [['部屋[へや]に、何[なに]がありますか？', 'Di kamarmu ada apa?'], ['ソファと本棚[ほんだな]があります。テレビは、ありません。', 'Ada sofa dan rak buku. Televisi tidak ada.']] }
      ],
      tips: 'Pada malam 十五夜 (じゅうごや) di musim gugur, orang menikmati bulan purnama sambil makan 月見だんご. Restoran cepat saji pun menjual 月見バーガー.' },
    { k: 'izakaya', L: 12, jenis: 'Kegiatan', judul: 'Ajakan makan malam', jp: '行[い]きませんか？',
      w: [
        ['konban', '今晩[こんばん]', 'malam ini', '今晩[こんばん]、時間[じかん]がありますか？', 'Malam ini ada waktu?'],
        ['shuumatsu', '週末[しゅうまつ]', 'akhir pekan', '週末[しゅうまつ]は、休[やす]みです。', 'Akhir pekan saya libur.'],
        ['ikimasenka', '行[い]きませんか？', 'mau pergi?', '今晩[こんばん]、ご飯[はん]を食[た]べに行[い]きませんか？', 'Malam ini mau pergi makan?'],
        ['iidesune', 'いいですね', 'boleh, ayo', 'いいですね。行[い]きましょう。', 'Boleh. Ayo pergi.'],
        ['chotto', 'すみません、ちょっと……', 'maaf, sepertinya tidak bisa', 'すみません。今日[きょう]は、ちょっと……。', 'Maaf. Hari ini sepertinya tidak bisa.'],
        ['kanpai', '乾杯[かんぱい]', 'bersulang', 'みなさん、乾杯[かんぱい]！', 'Semuanya, bersulang!'],
        ['nomikai', '飲[の]み会[かい]', 'acara minum bersama', '金曜日[きんようび]に、飲[の]み会[かい]があります。', 'Hari Jumat ada acara minum bersama.'],
        ['karaoke', 'カラオケ', 'karaoke', '友[とも]だちと、カラオケに行[い]きました。', 'Saya pergi karaoke dengan teman.'],
        ['machiawase', '待[ま]ち合[あ]わせ', 'janji bertemu', '待[ま]ち合[あ]わせは、駅[えき]の前[まえ]です。', 'Janji bertemunya di depan stasiun.'],
        ['tanoshimi', '楽[たの]しみです', 'tidak sabar menantikannya', '週末[しゅうまつ]が、楽[たの]しみです。', 'Saya tidak sabar menunggu akhir pekan.']
      ],
      pola: [
        { p: 'いっしょに V-ませんか？ ― V-ましょう', a: 'mau … bareng? ― ayo …', c: [['今晩[こんばん]、いっしょにラーメンを食[た]べませんか？', 'Malam ini mau makan ramen bareng?'], ['いいですね。食[た]べましょう。', 'Boleh. Ayo makan.']] },
        { p: '〔waktu〕に、〔tempat〕で 会いましょう', a: 'mari bertemu … di …', c: [['じゃあ、6時[ろくじ]に、駅[えき]の前[まえ]で会[あ]いましょう。', 'Kalau begitu, ketemu jam 6 di depan stasiun.'], ['わかりました。楽[たの]しみです。', 'Baik. Tidak sabar.']], n: 'Jam memakai に, tempat bertemu memakai で.' }
      ],
      tips: 'Menolak ajakan cukup dengan すみません。〜は、ちょっと…… tanpa menyebut alasan. Kalimat yang menggantung itu sudah dimengerti sebagai "tidak bisa".' },
    { k: 'kafe', L: 5, jenis: 'Makanan', judul: 'Kafe malam hari', jp: 'カフェ',
      w: [
        ['hottokoohii', 'ホットコーヒー', 'kopi panas', 'ホットコーヒーを1[ひと]つください。', 'Minta satu kopi panas.'],
        ['aisukoohii', 'アイスコーヒー', 'es kopi', '夏[なつ]は、アイスコーヒーを飲[の]みます。', 'Musim panas saya minum es kopi.'],
        ['koucha', '紅茶[こうちゃ]', 'teh hitam', '紅茶[こうちゃ]に、ミルクを入[い]れます。', 'Saya memasukkan susu ke teh.'],
        ['miruku', 'ミルク', 'susu', 'ミルクは、だいじょうぶです。', 'Susunya tidak usah.'],
        ['kukkii', 'クッキー', 'kukis', 'このクッキー、おいしいですね。', 'Kukis ini enak, ya.'],
        ['sandoitchi', 'サンドイッチ', 'roti isi', '朝[あさ]、サンドイッチを食[た]べました。', 'Tadi pagi saya makan roti isi.'],
        ['purin', 'プリン', 'puding', 'プリンを2[ふた]つ、お願[ねが]いします。', 'Pudingnya dua, ya.'],
        ['amai', '甘[あま]い', 'manis', 'このケーキは、とても甘[あま]いです。', 'Kue ini manis sekali.'],
        ['nigai', '苦[にが]い', 'pahit', 'このコーヒーは、ちょっと苦[にが]いです。', 'Kopi ini agak pahit.'],
        ['karai', '辛[から]い', 'pedas', 'このカレーは、辛[から]いです。', 'Kari ini pedas.']
      ],
      pola: [
        { p: 'Nは、何がいいですか？ ― Nが いいです', a: 'mau …? ― saya mau …', c: [['飲[の]み物[もの]は、何[なに]がいいですか？', 'Minumnya mau apa?'], ['紅茶[こうちゃ]がいいです。', 'Saya mau teh.']] },
        { p: 'とても 〜です ／ あまり 〜くないです', a: '… sekali / tidak begitu …', c: [['このカレー、辛[から]いですか？', 'Kari ini pedas?'], ['いえ、あまり辛[から]くないです。', 'Tidak begitu pedas.']], n: '甘い → 甘くないです. Khusus いい → よくないです.' }
      ],
      tips: 'Kata アイス bisa berarti es krim atau minuman dingin. Pertanyaan kasir ホットですか？アイスですか？ menanyakan minumanmu mau panas atau dingin.' },
    { k: 'arah', L: 14, jenis: 'Tempat', judul: 'Menunjukkan jalan', jp: '道[みち]を聞[き]きます',
      w: [
        ['hashi', '橋[はし]', 'jembatan', 'あの橋[はし]を渡[わた]ってください。', 'Silakan seberangi jembatan itu.'],
        ['massugu', 'まっすぐ', 'lurus', 'この道[みち]を、まっすぐ行[い]きます。', 'Jalan lurus di jalan ini.'],
        ['shingou', '信号[しんごう]', 'lampu lalu lintas', '信号[しんごう]が、赤[あか]です。', 'Lampunya merah.'],
        ['kado', '角[かど]', 'sudut jalan', 'あの角[かど]に、本屋[ほんや]があります。', 'Di sudut jalan itu ada toko buku.'],
        ['hidari', '左[ひだり]', 'kiri', 'コンビニは、左[ひだり]にあります。', 'Toserba ada di sebelah kiri.'],
        ['migi', '右[みぎ]', 'kanan', '銀行[ぎんこう]は、右[みぎ]にあります。', 'Bank ada di sebelah kanan.'],
        ['kousaten', '交差点[こうさてん]', 'perempatan', 'この先[さき]に、大[おお]きい交差点[こうさてん]があります。', 'Di depan sana ada perempatan besar.'],
        ['watarimasu', '渡[わた]ります', 'menyeberang', '信号[しんごう]を渡[わた]ります。', 'Menyeberang di lampu lalu lintas.'],
        ['magarimasu', '曲[ま]がります', 'berbelok', 'あの角[かど]を、右[みぎ]に曲[ま]がります。', 'Belok kanan di sudut itu.'],
        ['tonari', 'となり', 'sebelah', 'カフェは、花屋[はなや]のとなりです。', 'Kafenya di sebelah toko bunga.']
      ],
      pola: [
        { p: 'Nまで、どうやって行きますか？', a: 'bagaimana cara pergi ke …?', c: [['すみません。図書館[としょかん]まで、どうやって行[い]きますか？', 'Permisi, bagaimana cara ke perpustakaan?'], ['この道[みち]を、まっすぐ行[い]ってください。', 'Silakan jalan lurus di jalan ini.']] },
        { p: 'Nを、右／左に 曲がってください', a: 'silakan belok kanan / kiri di …', c: [['あの角[かど]を、右[みぎ]に曲[ま]がってください。', 'Silakan belok kanan di sudut itu.'], ['右[みぎ]ですね。ありがとうございます。', 'Kanan, ya. Terima kasih.']], n: 'Ulangi kata kuncinya + ですね untuk memastikan.' }
      ],
      tips: 'Lampu hijau di Jepang disebut 青信号 (lampu "biru"). Kalau penjelasan jalannya sulit, tunjukkan peta di ponsel sambil berkata 地図で、どこですか？' },
    { k: 'obat', L: 15, jenis: 'Tempat', judul: 'Toko obat', jp: 'ドラッグストア',
      w: [
        ['kusuri', '薬[くすり]', 'obat', 'かぜの薬[くすり]は、ありますか？', 'Ada obat flu?'],
        ['masuku', 'マスク', 'masker', 'マスクは、どこにありますか？', 'Masker ada di mana?'],
        ['bansoukou', 'ばんそうこう', 'plester luka', 'ばんそうこうを買[か]います。', 'Saya membeli plester luka.'],
        ['shanpuu', 'シャンプー', 'sampo', 'このシャンプーは、いくらですか？', 'Berapa harga sampo ini?'],
        ['sekken', '石[せっ]けん', 'sabun', '石[せっ]けんで、手[て]を洗[あら]います。', 'Saya mencuci tangan dengan sabun.'],
        ['haburashi', '歯[は]ブラシ', 'sikat gigi', '新[あたら]しい歯[は]ブラシがほしいです。', 'Saya ingin sikat gigi baru.'],
        ['hamigakiko', '歯[は]みがき粉[こ]', 'pasta gigi', '歯[は]みがき粉[こ]は、歯[は]ブラシの横[よこ]です。', 'Pasta gigi di samping sikat gigi.'],
        ['tisshu', 'ティッシュ', 'tisu', 'ティッシュ、ありますか？', 'Ada tisu?'],
        ['senzai', '洗剤[せんざい]', 'deterjen', 'スーパーで、洗剤[せんざい]を買[か]いました。', 'Saya membeli deterjen di supermarket.'],
        ['toirepe', 'トイレットペーパー', 'tisu toilet', 'トイレットペーパーは、あちらです。', 'Tisu toilet di sebelah sana.']
      ],
      pola: [
        { p: 'Nは、どこにありますか？ ― 〜番の棚です', a: '… ada di mana? ― di rak nomor …', c: [['すみません。マスクは、どこにありますか？', 'Permisi, masker ada di mana?'], ['3番[さんばん]の棚[たな]です。', 'Di rak nomor 3.']] },
        { p: 'Nが 痛いんですが……', a: '… saya sakit …', c: [['頭[あたま]が痛[いた]いんですが……。', 'Kepala saya sakit ….'], ['じゃあ、この薬[くすり]は、どうですか？', 'Kalau begitu, bagaimana dengan obat ini?']], n: '頭 kepala, おなか perut, のど tenggorokan, 歯 gigi.' }
      ],
      tips: 'Sebagian obat hanya dijual saat apoteker (薬剤師) bertugas. Kalau punya alergi, katakan アレルギーがあります sebelum membeli.' },
    { k: 'cuaca', L: 17, jenis: 'Cerita', judul: 'Foto-foto perjalanan', jp: 'どうでしたか？',
      w: [
        ['hare', '晴[は]れでした', 'cuacanya cerah', '昨日[きのう]は、晴[は]れでした。', 'Kemarin cerah.'],
        ['atsukatta', '暑[あつ]かったです', 'panas (cuaca)', '沖縄[おきなわ]は、暑[あつ]かったです。', 'Okinawa panas.'],
        ['kumori', 'くもりでした', 'cuacanya mendung', '土曜日[どようび]は、くもりでした。', 'Hari Sabtu mendung.'],
        ['samukatta', '寒[さむ]かったです', 'dingin (cuaca)', '北海道[ほっかいどう]は、とても寒[さむ]かったです。', 'Hokkaido dingin sekali.'],
        ['oishikatta', 'おいしかったです', 'enak', 'ラーメンが、おいしかったです。', 'Ramennya enak.'],
        ['kireideshita', 'きれいでした', 'indah', '富士山[ふじさん]が、とてもきれいでした。', 'Gunung Fuji indah sekali.'],
        ['nigiyaka', 'にぎやかでした', 'ramai', 'お祭[まつ]りは、にぎやかでした。', 'Festivalnya ramai.'],
        ['isogashikatta', '忙[いそが]しかったです', 'sibuk', '先週[せんしゅう]は、忙[いそが]しかったです。', 'Minggu lalu saya sibuk.'],
        ['tsukaremashita', '疲[つか]れました', 'lelah', 'たくさん歩[ある]きました。疲[つか]れました。', 'Saya banyak berjalan. Lelah.'],
        ['muzukashikatta', '難[むずか]しかったです', 'sulit', '漢字[かんじ]のテストは、難[むずか]しかったです。', 'Tes kanjinya sulit.']
      ],
      pola: [
        { p: 'い-Adj → 〜かったです ／ 〜くなかったです', a: 'kata sifat-i, waktu lampau', c: [['旅行[りょこう]は、どうでしたか？', 'Perjalanannya bagaimana?'], ['楽[たの]しかったです。ホテルも、高[たか]くなかったです。', 'Menyenangkan. Hotelnya juga tidak mahal.']], n: 'Khusus いい → よかったです.' },
        { p: 'な-Adj ／ N → 〜でした ／ 〜じゃなかったです', a: 'kata sifat-na dan kata benda, waktu lampau', c: [['お祭[まつ]りは、にぎやかでしたか？', 'Festivalnya ramai?'], ['いえ、にぎやかじゃなかったです。雨[あめ]でしたから。', 'Tidak ramai, karena hujan.']] }
      ],
      tips: 'Cuaca adalah pembuka obrolan yang aman. Katakan 暑いですね atau 寒いですね, dan lawan bicara biasanya menjawab そうですね.' }
  ],
  kanji: [
    ['月[つき]', 'bulan'], ['電気[でんき]', 'lampu, listrik'], ['窓[まど]', 'jendela'], ['今晩[こんばん]', 'malam ini'],
    ['週末[しゅうまつ]', 'akhir pekan'], ['甘[あま]い', 'manis'], ['右[みぎ]', 'kanan'], ['左[ひだり]', 'kiri'],
    ['道[みち]', 'jalan'], ['橋[はし]', 'jembatan'], ['信号[しんごう]', 'lampu lalu lintas'], ['薬[くすり]', 'obat'],
    ['手[て]', 'tangan'], ['暑[あつ]い', 'panas (cuaca)'], ['寒[さむ]い', 'dingin (cuaca)'], ['忙[いそが]しい', 'sibuk']
  ],
  cho: [
    { m: 'ruangmalam', q: 'Apa yang harus ditutup?', s: [['f1', 'ちょっと寒[さむ]いですね。'], ['m1', 'そうですね。窓[まど]を閉[し]めますか？'], ['f1', 'いえ、窓[まど]は、だいじょうぶです。ドアを閉[し]めてください。']], a: ['doa', 'mado', 'kaaten'], x: 'ドアを閉めてください = tolong tutup pintunya. Jendela: だいじょうぶです.' },
    { m: 'ruangmalam', q: 'Di mana kuncinya?', s: [['m1', 'すみません。鍵[かぎ]は、どこですか？'], ['f2', 'テーブルの上[うえ]にありませんか？'], ['m1', 'ありません。'], ['f2', 'あ、ソファの下[した]にありますよ。']], a: ['Di bawah sofa', 'Di atas meja', 'Di samping pintu', 'Di dalam tas'], x: 'ソファの下 = di bawah sofa.' },
    { m: 'izakaya', q: 'Apakah Tanaka ikut malam ini?', s: [['f1', '田中[たなか]さん、今晩[こんばん]、飲[の]みに行[い]きませんか？'], ['m1', 'すみません。今晩[こんばん]は、ちょっと……。'], ['f1', 'じゃあ、金曜日[きんようび]は、どうですか？'], ['m1', '金曜日[きんようび]は、だいじょうぶです。']], a: ['Tidak, tetapi bisa hari Jumat', 'Ya, ia ikut', 'Tidak, dan Jumat pun tidak bisa', 'Belum pasti'], x: '今晩は、ちょっと…… = malam ini tidak bisa. 金曜日は、だいじょうぶです = Jumat bisa.' },
    { m: 'izakaya', q: 'Jam berapa dan di mana mereka bertemu?', s: [['m2', '待[ま]ち合[あ]わせは、どこですか？'], ['f2', '6時半[ろくじはん]に、駅[えき]の東口[ひがしぐち]で会[あ]いましょう。'], ['m2', 'わかりました。楽[たの]しみです。']], a: ['Jam 6.30 di pintu timur stasiun', 'Jam 6.30 di pintu barat stasiun', 'Jam 6.00 di pintu timur stasiun', 'Jam 7.30 di depan restoran'], x: '6時半 = 6.30. 東口 (ひがしぐち) = pintu timur.' },
    { m: 'izakaya', q: 'Ke mana mereka pergi setelah makan?', s: [['m1', 'おいしかったですね。これから、カラオケに行[い]きませんか？'], ['f1', 'カラオケ？いいですね。行[い]きましょう！']], a: ['karaoke', 'eiga', 'sanpo', 'konbini'], x: 'カラオケに行きませんか？ dijawab 行きましょう = ayo pergi.' },
    { m: 'kafe', q: 'Apa yang dipesan?', s: [['f3', 'ご注文[ちゅうもん]は？'], ['m1', 'コーヒーを1[ひと]つください。'], ['f3', 'ホットですか？アイスですか？'], ['m1', 'アイスで、お願[ねが]いします。あと、プリンも1[ひと]つください。']], a: ['aisukoohii+purin', 'hottokoohii+purin', 'aisukoohii+kukkii', 'hottokoohii+kukkii'], x: 'アイスで = yang dingin. あと、プリンも = pudingnya juga.' },
    { m: 'kafe', q: 'Bagaimana kuenya menurut Ken?', s: [['f1', 'ケンさん、そのケーキ、どうですか？'], ['m1', 'おいしいです。でも、ちょっと甘[あま]いです。'], ['f1', 'コーヒーは？'], ['m1', 'コーヒーは、苦[にが]くないです。おいしいです。']], a: ['Enak, tetapi agak kemanisan', 'Tidak enak karena pahit', 'Enak dan tidak manis', 'Biasa saja'], x: 'おいしいです。でも、ちょっと甘いです.' },
    { m: 'arah', q: 'Di mana kantor posnya?', s: [['f1', 'すみません。郵便局[ゆうびんきょく]は、どこですか？'], ['m2', 'この道[みち]を、まっすぐ行[い]ってください。信号[しんごう]の左[ひだり]にあります。'], ['f1', '信号[しんごう]の左[ひだり]ですね。ありがとうございます。']], a: ['Di kiri lampu lalu lintas', 'Di kanan lampu lalu lintas', 'Di seberang jembatan', 'Di sudut jalan'], x: '信号の左 = kiri lampu lalu lintas.' },
    { m: 'arah', q: 'Di sudut jalan, kamu harus ke arah mana?', s: [['m1', '駅[えき]まで、どうやって行[い]きますか？'], ['f2', 'あの橋[はし]を渡[わた]ってください。それから、角[かど]を右[みぎ]に曲[ま]がってください。']], a: ['migi', 'hidari', 'massugu'], x: '角を右に曲がってください = belok kanan di sudut jalan.' },
    { m: 'obat', q: 'Benda apa yang dicari?', s: [['m1', 'すみません。歯[は]ブラシは、どこにありますか？'], ['f2', '歯[は]ブラシは、5番[ごばん]の棚[たな]です。シャンプーの横[よこ]です。']], a: ['haburashi', 'hamigakiko', 'sekken', 'shanpuu'], x: '歯ブラシ = sikat gigi. シャンプー hanya patokan letaknya.' },
    { m: 'obat', q: 'Apa keluhan pembeli?', s: [['f1', 'すみません。のどが痛[いた]いんですが……。'], ['m2', '熱[ねつ]は、ありますか？'], ['f1', 'いえ、ありません。'], ['m2', 'じゃあ、この薬[くすり]は、どうですか？']], a: ['Sakit tenggorokan', 'Demam', 'Sakit kepala', 'Sakit perut'], x: 'のどが痛い = sakit tenggorokan. 熱は、ありません = tidak demam.' },
    { m: 'obat', q: 'Berapa yang harus dibayar?', s: [['f3', 'マスクと石[せっ]けんですね。418円[よんひゃくじゅうはちえん]です。'], ['m1', 'はい。カードで、お願[ねが]いします。']], a: ['418 yen', '480 yen', '814 yen', '408 yen'], x: '418円 = よんひゃくじゅうはちえん.' },
    { m: 'cuaca', q: 'Bagaimana cuaca hari Minggu?', s: [['f2', '沖縄[おきなわ]は、どうでしたか？'], ['m1', '楽[たの]しかったです。土曜日[どようび]は、くもりでした。でも、日曜日[にちようび]は、晴[は]れでした。']], a: ['Cerah', 'Mendung', 'Hujan', 'Bersalju'], x: '日曜日は、晴れでした. Yang mendung (くもり) hari Sabtu.' },
    { m: 'cuaca', q: 'Bagaimana festivalnya?', s: [['m1', '昨日[きのう]のお祭[まつ]りは、どうでしたか？'], ['f1', 'とてもにぎやかでした。それに、たこ焼[や]きがおいしかったです。']], a: ['Ramai dan takoyakinya enak', 'Sepi dan kurang menarik', 'Ramai, tetapi makanannya mahal', 'Batal karena hujan'], x: 'にぎやか = ramai. それに menambah hal baik: たこ焼きがおいしかった.' },
    { m: 'cuaca', q: 'Mengapa Yuki lelah?', s: [['m2', 'ユキさん、だいじょうぶですか？'], ['f2', 'はい。ちょっと疲[つか]れました。今週[こんしゅう]は、毎日[まいにち]、残業[ざんぎょう]でした。']], a: ['Setiap hari lembur', 'Kurang tidur karena film', 'Banyak berjalan kaki', 'Tesnya sulit'], x: '毎日、残業でした = setiap hari lembur.' }
  ],
  dok: [
    { t: 'isi', m: 'ruangmalam', j: '暑[あつ]いですね。窓[まど]を＿もいいですか？', i: 'Panas, ya. Boleh saya buka jendelanya?', a: ['開[あ]けて', '閉[し]めて', 'つけて', '消[け]して'], x: 'Membuka = 開けます → 開けてもいいですか.' },
    { t: 'isi', m: 'ruangmalam', j: '11時[じゅういちじ]です。電気[でんき]を＿ください。', i: 'Sudah jam 11. Tolong matikan lampunya.', a: ['消[け]して', 'つけて', '開[あ]けて', '閉[し]めて'], x: 'Lampu dan alat listrik: つけます ↔ 消します.' },
    { t: 'isi', m: 'izakaya', j: 'Ａ：今晩[こんばん]、飲[の]みに行[い]きませんか？\nＢ：いいですね。行[い]き＿。', i: 'B menerima ajakan A.', a: ['ましょう', 'ません', 'ませんでした', 'たくないです'], x: 'V-ましょう = ayo ….' },
    { t: 'isi', m: 'izakaya', j: 'すみません。土曜日[どようび]は、＿……。', i: 'Kamu menolak ajakan dengan halus.', a: ['ちょっと', 'とても', 'いつも', 'もちろん'], x: '〜は、ちょっと…… = sepertinya tidak bisa.' },
    { t: 'isi', m: 'izakaya', j: '6時[ろくじ]に、駅[えき]の前[まえ]＿会[あ]いましょう。', i: 'Mari bertemu jam 6 di depan stasiun.', a: ['で', 'を', 'が', 'へ'], x: 'Tempat melakukan sesuatu memakai で.' },
    { t: 'isi', m: 'kafe', j: 'このケーキは、あまり＿です。', i: 'Kue ini tidak begitu manis.', a: ['甘[あま]くない', '甘[あま]い', '甘[あま]じゃない', '甘[あま]かった'], x: 'あまり + bentuk negatif: 甘い → 甘くない.' },
    { t: 'isi', m: 'kafe', j: 'Ａ：飲[の]み物[もの]は、何[なに]がいいですか？\nＢ：紅茶[こうちゃ]＿いいです。', i: 'B memilih teh.', a: ['が', 'を', 'に', 'へ'], x: 'Pertanyaannya 何が, jawabannya juga が: 紅茶がいいです.' },
    { t: 'isi', m: 'arah', j: 'あの角[かど]＿、右[みぎ]に曲[ま]がってください。', i: 'Silakan belok kanan di sudut itu.', a: ['を', 'に', 'が', 'へ'], x: 'Tempat yang dilewati memakai を: 角を曲がります, 橋を渡ります.' },
    { t: 'isi', m: 'arah', j: 'この道[みち]を、＿行[い]ってください。', i: 'Silakan jalan lurus di jalan ini.', a: ['まっすぐ', 'となり', '角[かど]', '橋[はし]'], x: 'まっすぐ = lurus.' },
    { t: 'isi', m: 'obat', j: 'すみません。頭[あたま]＿痛[いた]いんですが……。', i: 'Permisi, kepala saya sakit ….', a: ['が', 'を', 'に', 'で'], x: '〔bagian tubuh〕が痛い = … sakit.' },
    { t: 'isi', m: 'cuaca', j: '先週[せんしゅう]の旅行[りょこう]は、とても＿です。', i: 'Kamu menceritakan perjalanan minggu lalu yang menyenangkan.', a: ['楽[たの]しかった', '楽[たの]しく', '楽[たの]しいでした', '楽[たの]し'], x: '楽しい → lampau 楽しかったです.' },
    { t: 'isi', m: 'cuaca', j: '昨日[きのう]のお祭[まつ]りは、あまりにぎやか＿です。', i: 'Festival kemarin tidak begitu ramai.', a: ['じゃなかった', 'くなかった', 'なかった', 'でした'], x: 'Kata sifat-na, lampau negatif: にぎやかじゃなかったです.' },
    { t: 'baca', m: 'arah', j: '左', i: 'Arah mana ini?', a: ['Kiri', 'Kanan', 'Lurus', 'Belakang'], x: '左 (ひだり) = kiri. 右 (みぎ) = kanan.' },
    { t: 'baca', m: 'obat', j: '薬', i: 'Bagaimana cara membaca kata ini?', a: ['くすり', 'はし', 'みち', 'まど'], x: '薬 = くすり (obat). 橋 はし, 道 みち, 窓 まど.' },
    { t: 'gambar', m: 'ruangmalam', g: 'hondana', j: '＿に、本[ほん]があります。', i: 'Benda apa ini?', a: ['本棚[ほんだな]', '窓[まど]', '鍵[かぎ]', 'ソファ'], x: 'Rak buku = 本棚.' },
    { t: 'susun', m: 'arah', i: 'Silakan belok kiri di sudut itu.', a: ['あの', '角[かど]を、', '左[ひだり]に', '曲[ま]がってください。'], x: '〔tempat〕を + 〔arah〕に + 曲がってください.' },
    { t: 'susun', m: 'izakaya', i: 'Akhir pekan mau menonton film bareng?', a: ['週末[しゅうまつ]、', 'いっしょに', '映画[えいが]を', '見[み]ませんか？'], o: [[0, 2, 1, 3]], x: '〔waktu〕、いっしょに + 〔benda〕を + V-ませんか.' },
    { t: 'bacaan', m: 'izakaya', r: ['chat', '木村[きむら]さん', [['k', 'ブディさん、金曜日[きんようび]の夜[よる]、ご飯[はん]を食[た]べに行[い]きませんか？'], ['s', 'いいですね！何時[なんじ]ですか？'], ['k', '7時[しちじ]は、どうですか？駅[えき]のとなりのレストランです。'], ['s', 'すみません。仕事[しごと]が7時[しちじ]までです。7時半[しちじはん]は、だいじょうぶですか？'], ['k', 'もちろん。じゃあ、7時半[しちじはん]に、店[みせ]の前[まえ]で！']]], i: 'Jam berapa mereka bertemu?', a: ['Jam 7.30', 'Jam 7.00', 'Jam 8.00', 'Jam 6.30'], x: 'Awalnya 7時, lalu diganti 7時半.' },
    { t: 'bacaan', m: 'izakaya', r: '^', i: 'Mengapa jamnya diganti?', a: ['Budi bekerja sampai jam 7', 'Restorannya baru buka jam 7.30', 'Kimura datang terlambat', 'Budi naik kereta jam 7'], x: '仕事が7時までです = pekerjaan Budi sampai jam 7.' },
    { t: 'bacaan', m: 'kafe', r: ['menu', 'カフェ　つきみ', [['ホットコーヒー・紅茶[こうちゃ]', '400円'], ['アイスコーヒー', '450円'], ['プリン・クッキー', '300円'], ['サンドイッチ', '600円'], ['ケーキセット（ケーキ・飲[の]み物[もの]）', '750円']]], i: 'Kamu memesan teh dan puding. Berapa totalnya?', a: ['700 yen', '750 yen', '1.000 yen', '650 yen'], x: '紅茶 400円 + プリン 300円 = 700円.' },
    { t: 'bacaan', m: 'arah', r: ['memo', '', '佐藤[さとう]さんのうち\n駅[えき]の北口[きたぐち]から、まっすぐ行[い]きます。\n橋[はし]を渡[わた]ります。\n信号[しんごう]を、右[みぎ]に曲[ま]がります。\n花屋[はなや]のとなりです。'], i: 'Di mana kamu harus berbelok ke kanan?', a: ['Di lampu lalu lintas', 'Sebelum jembatan', 'Di toko bunga', 'Di pintu utara stasiun'], x: '信号を、右に曲がります = belok kanan di lampu lalu lintas.' },
    { t: 'bacaan', m: 'arah', r: '^', i: 'Rumah Sato ada di sebelah apa?', a: ['Toko bunga', 'Stasiun', 'Jembatan', 'Toko buku'], x: '花屋のとなり = sebelah toko bunga.' },
    { t: 'bacaan', m: 'obat', r: ['tanda', 'kusuri', 'ドラッグストア　つきみ', ['店[みせ]　10:00〜22:00', '薬[くすり]のコーナー　10:00〜19:00', '休[やす]み　なし']], i: 'Sekarang jam 8 malam. Apa yang tidak bisa kamu beli?', a: ['Obat', 'Sampo', 'Tisu', 'Sabun'], x: '薬のコーナー (bagian obat) hanya sampai 19:00. Tokonya buka sampai 22:00.' },
    { t: 'bacaan', m: 'cuaca', r: ['posting', 'ken', 'kireideshita', '先週[せんしゅう]、友[とも]だちと富士山[ふじさん]へ行[い]きました。\n朝[あさ]は、くもりでした。でも、昼[ひる]は、晴[は]れでした！\n寒[さむ]かったです。でも、景色[けしき]は、とてもきれいでした。'], i: 'Bagaimana cuaca pada siang hari?', a: ['Cerah', 'Mendung', 'Hujan', 'Bersalju'], x: '昼は、晴れでした. Yang mendung hanya pagi harinya.' },
    { t: 'bacaan', m: 'ruangmalam', r: ['tanda', 'denki', '部屋[へや]のルール', ['22:00から、静[しず]かにしてください。', '毎朝[まいあさ]、電気[でんき]とエアコンを消[け]してください。', '夜[よる]は、窓[まど]を閉[し]めてください。']], i: 'Apa yang harus dilakukan setiap pagi?', a: ['Mematikan lampu dan AC', 'Menutup jendela', 'Mengunci pintu', 'Membersihkan kamar'], x: '毎朝、電気とエアコンを消してください.' }
  ]
};
