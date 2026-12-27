/* Journey 4: Hoshimizaka. Diacak dari Pelajaran 18, 13, 16, 7, 5, 10. */
J[4] = {
  n: 4, kana: 'ほしみざか', nama: '星見坂', romaji: 'Hoshimizaka', waktu: 'malam', arti: 'lereng melihat bintang', warna: '#34508C',
  materi: [
    { k: 'liburan', L: 18, jenis: 'Kegiatan', judul: 'Papan harapan', jp: '〜たいです', alat: 'ingin',
      w: [
        ['onsen', '温泉[おんせん]に入[はい]りたいです', 'ingin berendam di onsen', '私[わたし]は、温泉[おんせん]に入[はい]りたいです。', 'Saya ingin berendam di pemandian air panas.'],
        ['yuki', '雪[ゆき]が見[み]たいです', 'ingin melihat salju', '北海道[ほっかいどう]で、雪[ゆき]が見[み]たいです。', 'Saya ingin melihat salju di Hokkaido.'],
        ['shinkansen', '新幹線[しんかんせん]に乗[の]りたいです', 'ingin naik Shinkansen', '今度[こんど]、新幹線[しんかんせん]に乗[の]りたいです。', 'Lain kali saya ingin naik Shinkansen.'],
        ['fujisan', '富士山[ふじさん]に登[のぼ]りたいです', 'ingin mendaki Gunung Fuji', '友[とも]だちと、富士山[ふじさん]に登[のぼ]りたいです。', 'Saya ingin mendaki Gunung Fuji dengan teman.'],
        ['jinja', '神社[じんじゃ]へ行[い]きたいです', 'ingin pergi ke kuil Shinto', '京都[きょうと]の神社[じんじゃ]へ行[い]きたいです。', 'Saya ingin ke kuil Shinto di Kyoto.'],
        ['ryokou', '旅行[りょこう]します', 'berwisata', '来週[らいしゅう]、家族[かぞく]と旅行[りょこう]します。', 'Minggu depan saya berwisata dengan keluarga.'],
        ['keshiki', '景色[けしき]', 'pemandangan', '景色[けしき]が、とてもきれいでした。', 'Pemandangannya sangat indah.'],
        ['dorayaki', 'どら焼[や]き', 'dorayaki', 'どら焼[や]きが食[た]べたいです。', 'Saya ingin makan dorayaki.'],
        ['omiyage', 'お土産[みやげ]', 'oleh-oleh', 'これ、大阪[おおさか]のお土産[みやげ]です。どうぞ。', 'Ini oleh-oleh dari Osaka. Silakan.'],
        ['yotei', '予定[よてい]', 'rencana', '夏休[なつやす]みの予定[よてい]は？', 'Apa rencana liburan musim panas?']
      ],
      pola: [
        { p: 'V-たいです', a: 'ingin …', c: [['日本[にほん]で何[なに]がしたいですか？', 'Ingin melakukan apa di Jepang?'], ['京都[きょうと]へ行[い]きたいです。', 'Saya ingin pergi ke Kyoto.']], n: 'Ganti ます dengan たいです: 行きます → 行きたいです.' },
        { p: 'S1。あと、S2。 ／ それから、S2。', a: 'selain itu … / setelah itu …', c: [['雪[ゆき]が見[み]たいです。あと、温泉[おんせん]に入[はい]りたいです。', 'Ingin melihat salju. Ingin berendam di onsen juga.'], ['神社[じんじゃ]に行[い]きました。それから、昼[ひる]ご飯[はん]を食[た]べました。', 'Saya ke kuil. Setelah itu makan siang.']], n: 'それに menambah alasan yang searah, でも membalik arah.' }
      ],
      tips: '絵馬 (えま) adalah papan kayu kecil di kuil Shinto. Orang menulis harapan di atasnya, lalu menggantungnya.' },
    { k: 'stasiun', L: 13, jenis: 'Tempat', judul: 'Di dalam stasiun', jp: '駅[えき]の中[なか]',
      w: [
        ['bansen', '5番線[ごばんせん]', 'peron 5', '東京行[とうきょうゆ]きは、5番線[ごばんせん]です。', 'Kereta ke Tokyo di peron 5.'],
        ['norimasu', '乗[の]ります', 'naik', 'ここから、電車[でんしゃ]に乗[の]ります。', 'Dari sini naik kereta.'],
        ['orimasu', '降[お]ります', 'turun', '次[つぎ]の駅[えき]で降[お]ります。', 'Saya turun di stasiun berikutnya.'],
        ['kaisatsu', '改札[かいさつ]', 'gerbang tiket', '今[いま]、改札[かいさつ]の横[よこ]にいます。', 'Sekarang saya di samping gerbang tiket.'],
        ['esukareetaa', 'エスカレーター', 'eskalator', 'エスカレーターは、あちらです。', 'Eskalator di sebelah sana.'],
        ['erebeetaa', 'エレベーター', 'lift', 'すみません。エレベーターは、どこですか？', 'Permisi, liftnya di mana?'],
        ['machiaishitsu', '待合室[まちあいしつ]', 'ruang tunggu', '待合室[まちあいしつ]にいます。', 'Saya di ruang tunggu.'],
        ['higashi', '東口[ひがしぐち]', 'pintu timur', '東口[ひがしぐち]で会[あ]いましょう。', 'Ayo bertemu di pintu timur.'],
        ['nishi', '西口[にしぐち]', 'pintu barat', '銀行[ぎんこう]は、西口[にしぐち]の前[まえ]です。', 'Banknya di depan pintu barat.'],
        ['basunoriba', 'バス乗[の]り場[ば]', 'halte bus', 'バス乗[の]り場[ば]は、西口[にしぐち]にあります。', 'Halte bus ada di pintu barat.']
      ],
      pola: [
        { p: '〔kendaraan〕に乗ります ／ 〔kendaraan〕を降ります', a: 'naik … / turun dari …', c: [['3番[さんばん]のバスに乗[の]ります。', 'Naik bus nomor 3.'], ['大阪駅[おおさかえき]で、電車[でんしゃ]を降[お]ります。', 'Turun dari kereta di Stasiun Osaka.']], n: 'Pindah kendaraan: 〜に乗り換えます.' },
        { p: '〔tempat〕から〔tempat〕まで', a: 'dari … sampai …', c: [['ここから空港[くうこう]まで、バスに乗[の]ります。', 'Dari sini sampai bandara naik bus.']], n: '' },
        { p: '次は〔stasiun〕ですか？', a: 'apakah berikutnya …?', c: [['すみません。次[つぎ]は、東京[とうきょう]ですか？', 'Permisi, apakah berikutnya Tokyo?'], ['はい、そうです。', 'Ya, betul.']], n: '' }
      ],
      tips: '各停 berhenti di semua stasiun, 快速 hanya di stasiun besar. Cek dulu apakah kereta cepat berhenti di tujuanmu.' },
    { k: 'konbinimalam', L: 16, jenis: 'Belanja', judul: 'Konbini jam 9 malam', jp: '夜[よる]のコンビニ', alat: 'diskon',
      w: [
        ['onigiri', 'おにぎり', 'nasi kepal', 'おにぎり、2個[にこ]ください。', 'Minta nasi kepal dua.'],
        ['obentou', 'お弁当[べんとう]', 'nasi kotak', 'お弁当[べんとう]、温[あたた]めますか？', 'Nasi kotaknya mau dihangatkan?'],
        ['nomimono', '飲[の]み物[もの]', 'minuman', '飲[の]み物[もの]は、3本[さんぼん]あります。', 'Ada tiga botol minuman.'],
        ['aisu', 'アイスクリーム', 'es krim', 'アイスクリームが食[た]べたいです。', 'Saya ingin makan es krim.'],
        ['fukuro', '袋[ふくろ]', 'kantong', '袋[ふくろ]は、どうしますか？', 'Kantongnya bagaimana?'],
        ['supuun', 'スプーン', 'sendok', 'スプーンを1[ひと]つ、お願[ねが]いします。', 'Minta sendok satu.'],
        ['reji', 'レジ', 'kasir', 'レジは、こちらです。', 'Kasirnya di sebelah sini.'],
        ['atatamemasu', '温[あたた]めます', 'menghangatkan', 'はい、温[あたた]めてください。', 'Ya, tolong dihangatkan.'],
        ['hangaku', '半額[はんがく]', 'setengah harga', 'このケーキは、半額[はんがく]です。', 'Kue ini setengah harga.'],
        ['waribiki', '2割引[にわりびき]', 'diskon 20%', 'お弁当[べんとう]は、2割引[にわりびき]です。', 'Nasi kotaknya diskon 20%.']
      ],
      pola: [
        { p: 'N、〜個／〜つ ください', a: 'minta … buah …', c: [['おにぎり、3個[さんこ]ください。', 'Minta nasi kepal tiga.'], ['ケーキを2個[にこ]ずつ、お願[ねが]いします。', 'Minta kuenya masing-masing dua.']], n: '1個 いっこ, 6個 ろっこ, 10個 じゅっこ.' },
        { p: 'N でお願いします', a: 'pakai … (cara bayar)', c: [['カードでお願[ねが]いします。', 'Bayar pakai kartu.']], n: '' },
        { p: 'だいじょうぶです ／ けっこうです', a: 'tidak usah, terima kasih', c: [['Ａ：袋[ふくろ]は、どうしますか？', 'A: Mau pakai kantong?'], ['Ｂ：だいじょうぶです。', 'B: Tidak usah.']], n: 'Di kasir, だいじょうぶです biasanya berarti menolak.' }
      ],
      tips: '1割 = 10%. Jadi 2割引 = diskon 20%, 3割引 = diskon 30%, dan 半額 = diskon 50%. Bento sering didiskon menjelang malam.' },
    { k: 'kamar', L: 7, jenis: 'Benda', judul: 'Kamar baru', jp: '新[あたら]しい部屋[へや]', alat: 'remot',
      w: [
        ['eakon', 'エアコン', 'AC', 'エアコンはありますか？', 'Apakah ada AC?'],
        ['reizouko', '冷蔵庫[れいぞうこ]', 'kulkas', '冷蔵庫[れいぞうこ]は、大[おお]きいです。', 'Kulkasnya besar.'],
        ['denshirenji', '電子[でんし]レンジ', 'microwave', '電子[でんし]レンジは、台所[だいどころ]にあります。', 'Microwave ada di dapur.'],
        ['suihanki', '炊飯器[すいはんき]', 'penanak nasi', '炊飯器[すいはんき]は、新[あたら]しいです。', 'Penanak nasinya baru.'],
        ['sentakuki', '洗濯機[せんたくき]', 'mesin cuci', '洗濯機[せんたくき]は、みんなで使[つか]ってください。', 'Mesin cucinya silakan dipakai bersama.'],
        ['terebi', 'テレビ', 'televisi', '部屋[へや]に、テレビはないです。', 'Di kamar tidak ada TV.'],
        ['beddo', 'ベッド', 'ranjang', 'ベッドは、ちょっと小[ちい]さいです。', 'Ranjangnya agak kecil.'],
        ['futon', 'ふとん', 'kasur lipat Jepang', '私[わたし]は、ふとんで寝[ね]ます。', 'Saya tidur di futon.'],
        ['teeburu', 'テーブル', 'meja', 'テーブルは、古[ふる]いです。', 'Mejanya tua.'],
        ['isu', 'いす', 'kursi', 'いすが1[ひと]つあります。', 'Ada satu kursi.']
      ],
      pola: [
        { p: 'イA-いです ／ イA-くないです', a: 'kata sifat-i: positif / negatif', c: [['部屋[へや]は、広[ひろ]いです。', 'Kamarnya luas.'], ['部屋[へや]は、広[ひろ]くないです。', 'Kamarnya tidak luas.']], n: '' },
        { p: 'ナA-です ／ ナA-じゃないです', a: 'kata sifat-na: positif / negatif', c: [['ここは、静[しず]かです。', 'Di sini tenang.'], ['あまり、きれいじゃないです。', 'Tidak begitu bersih.']], n: 'きれい berakhiran い tetapi termasuk kata sifat-na.' },
        { p: 'ちょっと ／ とても ／ でも', a: 'agak / sangat / tetapi', c: [['ちょっとせまいです。でも、とてもきれいです。', 'Agak sempit. Tapi sangat bersih.']], n: '' }
      ],
      tips: 'Tombol AC: 冷房 mendinginkan, 暖房 menghangatkan, 除湿 mengurangi lembap, 停止 mematikan.' },
    { k: 'kedai', L: 5, jenis: 'Makanan', judul: 'Kedai malam', jp: '日本[にほん]の食[た]べ物[もの]',
      w: [
        ['sushi', 'すし', 'sushi', '私[わたし]は、すしが大好[だいす]きです。', 'Saya sangat suka sushi.'],
        ['tempura', '天[てん]ぷら', 'tempura', '天[てん]ぷらも好[す]きです。', 'Saya juga suka tempura.'],
        ['raamen', 'ラーメン', 'ramen', '夜[よる]、ときどきラーメンを食[た]べます。', 'Malam hari kadang-kadang saya makan ramen.'],
        ['udon', 'うどん', 'mi udon', 'このうどん、おいしいですね。', 'Udon ini enak, ya.'],
        ['soba', 'そば', 'mi soba', 'そばは、好[す]きですか？', 'Apakah suka soba?'],
        ['karee', 'カレー', 'kari', 'カレーは、よく食[た]べます。', 'Saya sering makan kari.'],
        ['gyuudon', '牛丼[ぎゅうどん]', 'nasi daging sapi', '牛丼[ぎゅうどん]は、安[やす]いです。', 'Gyudon itu murah.'],
        ['nattou', '納豆[なっとう]', 'natto, kedelai fermentasi', '納豆[なっとう]は、ちょっと……。', 'Natto … kurang cocok buat saya.'],
        ['umeboshi', '梅干[うめぼ]し', 'asinan buah ume', '梅干[うめぼ]しは、好[す]きじゃないです。', 'Saya tidak suka umeboshi.'],
        ['wasabi', 'わさび', 'wasabi', 'わさびは、だいじょうぶですか？', 'Bisa makan wasabi?']
      ],
      pola: [
        { p: 'N は、ちょっと……', a: 'kurang suka / tidak bisa (halus)', c: [['わさびは、ちょっと……。', 'Wasabi … kurang cocok.']], n: 'Lebih sopan daripada 好きじゃないです.' },
        { p: '何が好きですか？', a: 'suka apa?', c: [['日本[にほん]の食[た]べ物[もの]、何[なに]が好[す]きですか？', 'Suka makanan Jepang apa?'], ['うどんが好[す]きです。', 'Saya suka udon.']], n: '' },
        { p: '飲みますか？ ↔ 飲む？', a: 'sopan ↔ akrab', c: [['お茶[ちゃ]、飲[の]みますか？', 'Mau minum teh?'], ['お茶[ちゃ]、飲[の]む？', 'Mau teh?']], n: 'Bentuk akrab dipakai dengan teman dekat. Menolak: いえ、けっこうです.' }
      ],
      tips: 'Bagi yang tidak makan babi atau alkohol: kuah ramen, saus, dan mirin sering mengandungnya. Tanyakan dulu ke pelayan.' },
    { k: 'meja', L: 10, jenis: 'Benda', judul: 'Pinjam alat tulis', jp: '貸[か]してください',
      w: [
        ['hasami', 'はさみ', 'gunting', 'すみません。はさみ、貸[か]してください。', 'Permisi, pinjam guntingnya.'],
        ['nori', 'のり', 'lem', 'のり、ありますか？', 'Ada lem?'],
        ['hochikisu', 'ホチキス', 'stapler', 'ホチキスは、引[ひ]き出[だ]しの中[なか]です。', 'Stapler ada di dalam laci.'],
        ['pen', 'ペン', 'pulpen', 'このペン、借[か]りてもいいですか？', 'Boleh pinjam pulpen ini?'],
        ['enpitsu', 'えんぴつ', 'pensil', 'えんぴつで書[か]いてください。', 'Tolong tulis dengan pensil.'],
        ['kattaa', 'カッター', 'cutter, pisau kertas', 'カッターは、箱[はこ]の横[よこ]です。', 'Cutter-nya di samping kotak.'],
        ['fusen', 'ふせん', 'catatan tempel', 'このふせん、いいですか？', 'Boleh pakai catatan tempel ini?'],
        ['dentaku', '電卓[でんたく]', 'kalkulator', '電卓[でんたく]は、そこにありますよ。', 'Kalkulatornya ada di situ.'],
        ['koppi', 'コピー', 'fotokopi', 'これ、20枚[にじゅうまい]コピーしてください。', 'Tolong fotokopi ini 20 lembar.'],
        ['juudenki', '充電器[じゅうでんき]', 'pengisi daya', '充電器[じゅうでんき]、借[か]りてもいいですか？', 'Boleh pinjam pengisi dayanya?']
      ],
      pola: [
        { p: 'N、貸してください', a: 'tolong pinjami saya …', c: [['のり、貸[か]してください。', 'Pinjam lemnya, ya.'], ['はい、どうぞ。', 'Ya, silakan.']], n: '' },
        { p: 'N、借りてもいいですか？', a: 'bolehkah saya pinjam …?', c: [['この傘[かさ]、借[か]りてもいいですか？', 'Boleh pinjam payung ini?'], ['いいですよ。', 'Boleh.']], n: '貸します = meminjamkan, 借ります = meminjam.' },
        { p: '〜枚 ・ 〜時までに', a: 'jumlah lembar, dan batas waktu', c: [['コピー、30枚[さんじゅうまい]お願[ねが]いします。', 'Tolong fotokopi 30 lembar.'], ['3時[さんじ]までに、お願[ねが]いします。', 'Tolong selesaikan sebelum jam 3.']], n: '' }
      ],
      tips: 'ホチキス bukan dari kata “stapler”, melainkan dari nama merek. Banyak kata katakana tidak bisa ditebak dari bahasa Inggris.' }
  ],
  kanji: [['東[ひがし]', 'timur'], ['西[にし]', 'barat'], ['南[みなみ]', 'selatan'], ['北[きた]', 'utara'], ['行[い]きます', 'pergi'], ['来[き]ます', 'datang'], ['乗[の]ります', 'naik'], ['入[はい]ります', 'masuk'], ['温泉[おんせん]', 'pemandian air panas'], ['旅行[りょこう]', 'wisata'], ['予定[よてい]', 'rencana'], ['来週[らいしゅう]', 'minggu depan'], ['新[あたら]しい', 'baru'], ['古[ふる]い', 'lama, tua'], ['広[ひろ]い', 'luas'], ['安[やす]い', 'murah']],

  cho: [
    { m: 'liburan', q: 'Apa yang ingin Sari lakukan di Jepang?', s: [['m1', 'サリさんは、日本[にほん]で何[なに]がしたいですか？'], ['f1', 'そうですねえ。雪[ゆき]が見[み]たいです。'], ['m1', '温泉[おんせん]は？'], ['f1', '温泉[おんせん]は、土曜日[どようび]に入[はい]りました。']], a: ['yuki', 'onsen', 'fujisan', 'shinkansen'], x: '雪が見たいです = ingin melihat salju. Onsen sudah dicoba hari Sabtu (入りました).' },
    { m: 'liburan', q: 'Bagaimana rencana Budi untuk libur nanti?', s: [['f2', 'ブディさん、来週[らいしゅう]の休[やす]み、予定[よてい]はありますか？'], ['m1', 'はい。友[とも]だちと、京都[きょうと]へ旅行[りょこう]します。'], ['f2', 'いいですね。']], a: ['Berwisata ke Kyoto dengan teman', 'Berwisata ke Kyoto dengan keluarga', 'Bersantai di rumah', 'Belum ada rencana'], x: '友だちと = dengan teman. 京都へ旅行します = berwisata ke Kyoto.' },
    { m: 'liburan', q: 'Bagaimana liburan Ana?', s: [['m1', 'アナさん、旅行[りょこう]は、どうでしたか？'], ['f3', '楽[たの]しかったです。それに、景色[けしき]もきれいでした。でも、ホテルはちょっと高[たか]かったです。']], a: ['Menyenangkan, tetapi hotelnya agak mahal', 'Menyenangkan dan hotelnya murah', 'Pemandangannya kurang bagus', 'Tidak menyenangkan'], x: 'それに menambah hal baik, lalu でも: hotelnya ちょっと高かった (agak mahal).' },
    { m: 'stasiun', q: 'Kereta ke Tokyo ada di peron berapa?', s: [['f1', 'すみません。この電車[でんしゃ]は、東京[とうきょう]に行[い]きますか？'], ['m2', 'いえ、行[い]きません。東京[とうきょう]は、4番線[よんばんせん]です。'], ['f1', 'え、何番線[なんばんせん]ですか？'], ['m2', '4番線[よんばんせん]です。']], a: ['Peron 4', 'Peron 7', 'Peron 5', 'Peron 1'], x: '東京は4番線です = Tokyo di peron 4.' },
    { m: 'stasiun', q: 'Di mana mereka akan bertemu?', s: [['m1', 'サリさん、今[いま]、どこにいますか？'], ['f1', '今[いま]、東口[ひがしぐち]にいます。'], ['m1', '私[わたし]は、西口[にしぐち]です。じゃあ、改札[かいさつ]の前[まえ]で会[あ]いましょう。'], ['f1', 'わかりました。']], a: ['Di depan gerbang tiket', 'Di pintu timur', 'Di pintu barat', 'Di ruang tunggu'], x: '改札の前で会いましょう = ayo bertemu di depan gerbang tiket.' },
    { m: 'stasiun', q: 'Bagaimana cara pergi ke rumah sakit?', s: [['f1', 'すみません。病院[びょういん]まで、どうやって行[い]きますか？'], ['m1', 'ここから、6番[ろくばん]のバスに乗[の]ります。そして、さくら公園[こうえん]で降[お]ります。病院[びょういん]は、公園[こうえん]の横[よこ]です。']], a: ['Naik bus nomor 6, turun di Taman Sakura', 'Naik kereta, turun di Taman Sakura', 'Naik bus nomor 6 sampai halte terakhir', 'Jalan kaki melewati taman'], x: '6番のバスに乗ります → さくら公園で降ります.' },
    { m: 'konbinimalam', q: 'Apa yang diinginkan pembeli?', s: [['f3', 'お弁当[べんとう]、温[あたた]めますか？'], ['m1', 'はい、お願[ねが]いします。'], ['f3', '袋[ふくろ]は、どうしますか？'], ['m1', '袋[ふくろ]は、だいじょうぶです。']], a: ['Dihangatkan, tanpa kantong', 'Dihangatkan, dengan kantong', 'Tidak dihangatkan, dengan kantong', 'Tidak dihangatkan, tanpa kantong'], x: 'お願いします untuk menghangatkan. 袋はだいじょうぶです = tidak perlu kantong.' },
    { m: 'konbinimalam', q: 'Berapa harga kue sekarang?', s: [['f1', 'すみません。このケーキ、いくらですか？'], ['m2', '600円[ろっぴゃくえん]です。でも、今日[きょう]は、半額[はんがく]ですよ。'], ['f1', 'わあ、安[やす]いですね。じゃあ、1[ひと]つください。']], a: ['300 yen', '600 yen', '60 yen', '500 yen'], x: '半額 = setengah harga. 600円 → 300円.' },
    { m: 'konbinimalam', q: 'Berapa nasi kepal yang dibeli?', s: [['m1', 'すみません。このおにぎりと、このおにぎり、2個[にこ]ずつください。'], ['f3', '2個[にこ]ずつですね。はい、ありがとうございます。']], a: ['4 buah', '2 buah', '1 buah', '6 buah'], x: '2個ずつ = masing-masing dua. Dua jenis × 2 = 4 buah.' },
    { m: 'kamar', q: 'Benda apa yang TIDAK ada di kamar?', s: [['f1', 'すみません。エアコンはありますか？'], ['m2', 'はい、あります。あそこです。'], ['f1', 'テレビは……？'], ['m2', 'テレビは、ないです。食堂[しょくどう]にありますよ。']], a: ['terebi', 'eakon', 'reizouko', 'beddo'], x: 'テレビは、ないです. TV hanya ada di kantin (食堂).' },
    { m: 'kamar', q: 'Seperti apa rumah Budi?', s: [['f2', 'ブディさんの家[いえ]は、どうですか？'], ['m1', 'ちょっと古[ふる]いです。でも、広[ひろ]いです。'], ['f2', '静[しず]かですか？'], ['m1', 'いえ、あまり静[しず]かじゃないです。']], a: ['Agak tua, luas, tidak begitu tenang', 'Baru, luas, dan tenang', 'Agak tua, sempit, dan tenang', 'Baru, sempit, tidak begitu tenang'], x: '古い = tua, 広い = luas, あまり静かじゃない = tidak begitu tenang.' },
    { m: 'kedai', q: 'Makanan apa yang tidak disukai Sari?', s: [['m2', 'サリさん、日本[にほん]の食[た]べ物[もの]、何[なに]が好[す]きですか？'], ['f1', 'うどんと、天[てん]ぷらが好[す]きです。'], ['m2', '納豆[なっとう]は？'], ['f1', '納豆[なっとう]は、ちょっと……。']], a: ['nattou', 'udon', 'tempura', 'sushi'], x: '納豆はちょっと…… = natto kurang cocok (tidak suka).' },
    { m: 'kedai', q: 'Apa jawaban yang tepat kalau kamu tidak mau minum?', s: [['m1', 'お茶[ちゃ]、飲[の]む？']], a: ['いえ、けっこうです。', 'はい、お願[ねが]いします。', 'お茶[ちゃ]が好[す]きです。', 'いただきます。'], x: 'いえ、けっこうです = tidak, terima kasih.' },
    { m: 'meja', q: 'Apa yang dipinjam Budi?', s: [['m1', 'すみません。電卓[でんたく]、ありますか？'], ['f2', '電卓[でんたく]？あー、ないですね。'], ['m1', 'じゃあ、ペン、借[か]りてもいいですか？'], ['f2', 'いいですよ。どうぞ。']], a: ['pen', 'dentaku', 'enpitsu', 'hasami'], x: 'Kalkulator tidak ada (ないです). Yang jadi dipinjam ペン.' },
    { m: 'meja', q: 'Berapa lembar, dan kapan harus selesai?', s: [['m2', 'サリさん、これ、コピー、40枚[よんじゅうまい]お願[ねが]いします。'], ['f1', '40枚[よんじゅうまい]ですね。何時[なんじ]までですか？'], ['m2', '2時[にじ]までに、お願[ねが]いします。']], a: ['40 lembar, sebelum jam 2', '14 lembar, sebelum jam 2', '40 lembar, sebelum jam 8', '4 lembar, sebelum jam 10'], x: '40枚 = よんじゅうまい. 2時までに = paling lambat jam 2.' }
  ],

  dok: [
    { t: 'isi', m: 'liburan', j: '私[わたし]は、新幹線[しんかんせん]に＿です。', i: 'Saya ingin naik Shinkansen.', a: ['乗[の]りたい', '乗[の]ります', '乗[の]って', '乗[の]りました'], x: '乗ります → 乗りたいです.' },
    { t: 'isi', m: 'liburan', j: 'どこ＿旅行[りょこう]したいです。', i: 'Saya ingin berwisata ke suatu tempat.', a: ['か', 'も', 'を', 'は'], x: 'どこか = suatu tempat. どこも/どこにも dipakai dengan bentuk negatif.' },
    { t: 'isi', m: 'liburan', j: 'おいしかったです。＿、ちょっと高[たか]かったです。', i: 'Enak. Tapi agak mahal.', a: ['でも', 'それに', 'それから', 'あと'], x: 'Isi kalimat kedua berlawanan, jadi でも.' },
    { t: 'isi', m: 'stasiun', j: '次[つぎ]の駅[えき]で、電車[でんしゃ]＿降[お]ります。', i: 'Di stasiun berikutnya saya turun dari kereta.', a: ['を', 'に', 'で', 'が'], x: '電車を降ります (turun dari). Bandingkan: 電車に乗ります (naik).' },
    { t: 'isi', m: 'stasiun', j: 'ここから空港[くうこう]＿、バスに乗[の]ります。', i: 'Dari sini sampai bandara naik bus.', a: ['まで', 'から', 'で', 'を'], x: '〜から〜まで = dari … sampai ….' },
    { t: 'isi', m: 'konbinimalam', j: 'カード＿お願[ねが]いします。', i: 'Saya bayar pakai kartu.', a: ['で', 'を', 'に', 'が'], x: 'Cara membayar memakai で.' },
    { t: 'isi', m: 'konbinimalam', j: 'すみません。おにぎり、3＿ください。', i: 'Permisi, minta nasi kepal tiga.', a: ['個[こ]', '枚[まい]', '階[かい]', '時[じ]'], x: '個 untuk benda kecil, 枚 untuk lembaran, 階 untuk lantai, 時 untuk jam.' },
    { t: 'isi', m: 'kamar', j: '私[わたし]の部屋[へや]は、＿ないです。', i: 'Kamar saya tidak luas.', a: ['広[ひろ]く', '広[ひろ]い', '広[ひろ]いじゃ', '広[ひろ]'], x: 'Kata sifat-i negatif: 広い → 広くないです.' },
    { t: 'isi', m: 'kamar', j: '寮[りょう]は、あまり静[しず]か＿です。', i: 'Asramanya tidak begitu tenang.', a: ['じゃない', 'くない', 'ない', 'いない'], x: 'Kata sifat-na negatif: 静かじゃないです.' },
    { t: 'isi', m: 'kedai', j: 'Ａ：わさびは、だいじょうぶですか？\nＢ：あ、わさびは、＿……。', i: 'B menolak dengan halus.', a: ['ちょっと', 'とても', 'いつも', 'もちろん'], x: '〜は、ちょっと…… = penolakan halus.' },
    { t: 'isi', m: 'meja', j: 'すみません。このはさみ、＿いいですか？', i: 'Permisi, boleh pinjam gunting ini?', a: ['借[か]りても', '貸[か]しても', '借[か]ります', '貸[か]してください'], x: 'Meminjam (menerima) = 借ります → 借りてもいいですか？' },
    { t: 'isi', m: 'meja', j: 'これ、3時[さんじ]＿コピーしてください。', i: 'Tolong fotokopi ini sebelum jam 3.', a: ['までに', 'から', 'ごろに', 'で'], x: '〜までに = paling lambat.' },
    { t: 'baca', m: 'stasiun', j: '西口', i: 'Bagaimana cara membaca kata ini?', a: ['にしぐち', 'ひがしぐち', 'みなみぐち', 'きたぐち'], x: '西 = にし (barat). 東 ひがし, 南 みなみ, 北 きた.' },
    { t: 'baca', m: 'kamar', j: '新しい', i: 'Apa arti kata ini?', a: ['Baru', 'Tua', 'Luas', 'Murah'], x: '新しい (あたらしい) = baru. 古い = tua, 広い = luas, 安い = murah.' },
    { t: 'gambar', m: 'kamar', g: 'sentakuki', j: '＿は、ベランダにあります。', i: 'Benda apa ini?', a: ['洗濯機[せんたくき]', '冷蔵庫[れいぞうこ]', '炊飯器[すいはんき]', '電子[でんし]レンジ'], x: 'Gambarnya mesin cuci: 洗濯機.' },
    { t: 'susun', m: 'liburan', i: 'Saya ingin pergi ke Kyoto dengan teman.', a: ['友[とも]だちと', '京都[きょうと]へ', '行[い]きたいです。'], o: [[1, 0, 2]], x: '〔orang〕と + 〔tujuan〕へ + 行きたいです.' },
    { t: 'bacaan', m: 'liburan', r: ['posting', 'sari', 'keshiki', '週末[しゅうまつ]、友[とも]だちと箱根[はこね]に行[い]きました。\nはじめて温泉[おんせん]に入[はい]りました。気持[きも]ちよかったです！\nそれから、船[ふね]にも乗[の]りました。\n今度[こんど]は、雪[ゆき]の温泉[おんせん]に入[はい]りたいです。'], i: 'Apa yang dilakukan Sari di Hakone?', a: ['Berendam di onsen dan naik kapal', 'Berendam di onsen dan mendaki', 'Naik kapal dan melihat salju', 'Hanya berendam di onsen'], x: '温泉に入りました, それから船にも乗りました.' },
    { t: 'bacaan', m: 'liburan', r: '^', i: 'Apa yang ingin Sari lakukan berikutnya?', a: ['Berendam di onsen saat ada salju', 'Naik kapal lagi', 'Pergi ke Hakone sendirian', 'Mendaki gunung bersalju'], x: '今度は、雪の温泉に入りたいです.' },
    { t: 'bacaan', m: 'stasiun', r: ['arah', '星見坂駅[ほしみざかえき]', [['↑', '北口[きたぐち]　市役所[しやくしょ]'], ['→', '東口[ひがしぐち]　バス乗[の]り場[ば]'], ['←', '西口[にしぐち]　タクシー乗[の]り場[ば]'], ['↓', '南口[みなみぐち]　病院[びょういん]']]], i: 'Kamu mau naik bus. Keluar lewat pintu mana?', a: ['東口[ひがしぐち]', '西口[にしぐち]', '南口[みなみぐち]', '北口[きたぐち]'], x: 'バス乗り場 (halte bus) ada di 東口 (pintu timur).' },
    { t: 'bacaan', m: 'konbinimalam', r: ['harga', '', [['bentou', '500円', '2割引[にわりびき]'], ['keeki', '400円', '半額[はんがく]'], ['onigiri', '150円', '']]], i: 'Berapa harga nasi kotak setelah diskon?', a: ['400 yen', '250 yen', '480 yen', '100 yen'], x: '2割引 = diskon 20%. 500円 − 100円 = 400円.' },
    { t: 'bacaan', m: 'konbinimalam', r: '^', i: 'Uangmu 200 yen. Apa saja yang bisa kamu beli?', a: ['Kue atau nasi kepal', 'Nasi kotak atau kue', 'Hanya nasi kepal', 'Tidak ada'], x: 'Kue 半額: 400円 → 200円. Nasi kepal 150円. Keduanya tidak lebih dari 200円.' },
    { t: 'bacaan', m: 'kamar', r: ['remot'], i: 'Kamarmu dingin sekali. Tombol mana yang kamu tekan?', a: ['暖房[だんぼう]', '冷房[れいぼう]', '除湿[じょしつ]', '停止[ていし]'], x: '暖房 = penghangat. 冷房 = pendingin, 除湿 = pengurang lembap, 停止 = mati.' },
    { t: 'bacaan', m: 'kedai', r: ['tanda', 'raamen', 'ラーメン　ほしぞら', ['営業時間[えいぎょうじかん]　17:00〜24:00', '定休日[ていきゅうび]　火曜日[かようび]']], i: 'Kapan kamu bisa makan di kedai ini?', a: ['Kamis jam 20.00', 'Selasa jam 20.00', 'Rabu jam 12.00', 'Minggu jam 15.00'], x: 'Buka 17:00–24:00, libur tiap Selasa (火曜日).' },
    { t: 'bacaan', m: 'meja', r: ['memo', '', 'サリさんへ\nこれを50枚[ごじゅうまい]コピーしてください。\n会議室[かいぎしつ]の机[つくえ]の上[うえ]に\n置[お]いてください。\n2時[にじ]までにお願[ねが]いします。\n　　　　　　佐藤[さとう]'], i: 'Di mana hasil fotokopinya harus diletakkan?', a: ['Di atas meja di ruang rapat', 'Di samping mesin fotokopi', 'Di meja Sato', 'Di dalam laci'], x: '会議室の机の上に置いてください.' },
    { t: 'bacaan', m: 'kedai', r: ['chat', 'ブディ', [['k', '今[いま]、ラーメン屋[や]にいます。いっしょに食[た]べませんか？'], ['s', 'いいですね！でも、豚肉[ぶたにく]は、ちょっと……。'], ['k', 'だいじょうぶです。魚[さかな]のラーメンもありますよ。'], ['s', 'じゃあ、行[い]きます！']]], i: 'Mengapa Sari akhirnya mau datang?', a: ['Ada ramen ikan', 'Ramennya murah', 'Kedainya dekat', 'Ada udon'], x: '魚のラーメンもあります = ada juga ramen ikan, jadi Sari tidak perlu makan babi.' }
  ]
};
