/* Journey 10: Shiosai. Diacak dari Pelajaran 18, 6, 3, 10, 9, 15. */
J[10] = {
  n: 10, kana: 'しおさい', nama: '潮騒', romaji: 'Shiosai', waktu: 'siang', arti: 'suara ombak', warna: '#1593A8',
  materi: [
    { k: 'pantai', L: 18, jenis: 'Kegiatan', judul: 'Liburan musim panas di pantai', jp: '夏休[なつやす]み', alat: 'ingin',
      w: [
        ['funenori', '船[ふね]に乗[の]りたいです', 'ingin naik kapal', '大[おお]きい船[ふね]に乗[の]りたいです。', 'Saya ingin naik kapal besar.'],
        ['okinawa', '沖縄[おきなわ]へ行[い]きたいです', 'ingin pergi ke Okinawa', '夏休[なつやす]みに、沖縄[おきなわ]へ行[い]きたいです。', 'Liburan musim panas saya ingin pergi ke Okinawa.'],
        ['oyogitai', '海[うみ]で泳[およ]ぎたいです', 'ingin berenang di laut', '暑[あつ]いですから、海[うみ]で泳[およ]ぎたいです。', 'Karena panas, saya ingin berenang di laut.'],
        ['daibingu', 'ダイビングがしたいです', 'ingin menyelam', '沖縄[おきなわ]で、ダイビングがしたいです。', 'Saya ingin menyelam di Okinawa.'],
        ['hoteru', 'ホテルに泊[と]まりたいです', 'ingin menginap di hotel', '海[うみ]の近[ちか]くのホテルに泊[と]まりたいです。', 'Saya ingin menginap di hotel dekat laut.'],
        ['kakigoori', 'かき氷[ごおり]が食[た]べたいです', 'ingin makan es serut', 'いちごのかき氷[ごおり]が食[た]べたいです。', 'Saya ingin makan es serut stroberi.'],
        ['hirune', '昼寝[ひるね]がしたいです', 'ingin tidur siang', '今日[きょう]は、ゆっくり昼寝[ひるね]がしたいです。', 'Hari ini saya ingin tidur siang dengan santai.'],
        ['asobitai', '友[とも]だちと遊[あそ]びたいです', 'ingin bermain dengan teman', '夏休[なつやす]みは、友[とも]だちと遊[あそ]びたいです。', 'Liburan musim panas saya ingin bermain dengan teman.'],
        ['hanabimitai', '花火[はなび]が見[み]たいです', 'ingin melihat kembang api', '海[うみ]で、花火[はなび]が見[み]たいです。', 'Saya ingin melihat kembang api di pantai.'],
        ['kaitai', 'お土産[みやげ]を買[か]いたいです', 'ingin membeli oleh-oleh', '国[くに]の家族[かぞく]に、お土産[みやげ]を買[か]いたいです。', 'Saya ingin membeli oleh-oleh untuk keluarga di negara saya.']
      ],
      pola: [
        { p: 'Nで、何が したいですか？', a: 'di … ingin melakukan apa?', c: [['沖縄[おきなわ]で、何[なに]がしたいですか？', 'Di Okinawa ingin melakukan apa?'], ['海[うみ]で泳[およ]ぎたいです。それから、お土産[みやげ]を買[か]いたいです。', 'Ingin berenang di laut. Setelah itu ingin membeli oleh-oleh.']], n: '泳ぎます → 泳ぎたいです.' },
        { p: 'まだ わかりません', a: 'belum tahu', c: [['夏休[なつやす]みは、どこへ行[い]きますか？', 'Liburan musim panas mau ke mana?'], ['まだわかりません。でも、海[うみ]へ行[い]きたいです。', 'Belum tahu. Tapi saya ingin ke laut.']] }
      ],
      tips: 'Papan 遊泳禁止 (ゆうえいきんし) berarti dilarang berenang. Berenanglah hanya di area yang dijaga petugas, karena arus laut di Jepang bisa kuat.' },
    { k: 'tiket', L: 6, jenis: 'Makanan', judul: 'Memesan dengan mesin tiket', jp: '食券[しょっけん]の店[みせ]', alat: 'hitung',
      w: [
        ['shokken', '食券[しょっけん]', 'tiket makan', '食券[しょっけん]を買[か]ってください。', 'Silakan beli tiket makan.'],
        ['teishoku', '定食[ていしょく]', 'paket makan lengkap', '今日[きょう]の定食[ていしょく]は、何[なん]ですか？', 'Paket hari ini apa?'],
        ['katsudon', 'カツ丼[どん]', 'nasi katsu babi dan telur', 'カツ丼[どん]は、豚肉[ぶたにく]です。', 'Katsudon memakai daging babi.'],
        ['oyakodon', '親子丼[おやこどん]', 'nasi ayam dan telur', '親子丼[おやこどん]は、鶏肉[とりにく]と卵[たまご]です。', 'Oyakodon berisi ayam dan telur.'],
        ['oomori', '大盛[おおも]り', 'porsi besar', '大盛[おおも]りで、お願[ねが]いします。', 'Porsi besar, ya.'],
        ['toppingu', 'トッピング', 'tambahan topping', 'トッピングは、何[なに]がいいですか？', 'Tambahannya mau apa?'],
        ['nanmei', '何名様[なんめいさま]ですか？', 'untuk berapa orang?', 'いらっしゃいませ。何名様[なんめいさま]ですか？', 'Selamat datang. Untuk berapa orang?'],
        ['seki', '席[せき]', 'tempat duduk', 'こちらの席[せき]へどうぞ。', 'Silakan di tempat duduk ini.'],
        ['serufu', 'セルフサービス', 'ambil sendiri', 'お水[みず]は、セルフサービスです。', 'Air minumnya ambil sendiri.'],
        ['okanjou', 'お会計[かいけい]', 'pembayaran', 'お会計[かいけい]、お願[ねが]いします。', 'Saya mau bayar.']
      ],
      pola: [
        { p: '何名様ですか？ ― 〜人です', a: 'untuk berapa orang? ― … orang', c: [['何名様[なんめいさま]ですか？', 'Untuk berapa orang?'], ['3人[さんにん]です。', 'Tiga orang.']], n: 'Bacaan khusus: 1人 ひとり, 2人 ふたり.' },
        { p: 'これは、何の Nですか？', a: 'ini … apa?', c: [['これは、何[なん]の肉[にく]ですか？', 'Ini daging apa?'], ['鶏肉[とりにく]です。豚肉[ぶたにく]は、入[はい]っていません。', 'Daging ayam. Tidak ada daging babi di dalamnya.']], n: 'Pakai pola ini kalau ada makanan yang tidak kamu makan.' }
      ],
      tips: 'Masukkan uang ke mesin, lalu tekan tombol makanannya. Serahkan 食券 ke pegawai atau letakkan di meja. Siapkan uang tunai, karena tidak semua mesin menerima kartu.' },
    { k: 'negara', L: 3, jenis: 'Orang', judul: 'Pesta antarbangsa', jp: '国際交流[こくさいこうりゅう]パーティー',
      w: [
        ['nihon', '日本[にほん]', 'Jepang', '私[わたし]は、日本[にほん]に住[す]んでいます。', 'Saya tinggal di Jepang.'],
        ['indoneshia', 'インドネシア', 'Indonesia', 'インドネシアから来[き]ました。', 'Saya datang dari Indonesia.'],
        ['betonamu', 'ベトナム', 'Vietnam', 'ベトナムの方[かた]ですか？', 'Apakah Anda orang Vietnam?'],
        ['firipin', 'フィリピン', 'Filipina', 'マリアさんは、フィリピンから来[き]ました。', 'Maria datang dari Filipina.'],
        ['tai', 'タイ', 'Thailand', 'タイの料理[りょうり]は、ちょっと辛[から]いです。', 'Masakan Thailand agak pedas.'],
        ['chuugoku', '中国[ちゅうごく]', 'Tiongkok', '中国[ちゅうごく]は、とても広[ひろ]いです。', 'Tiongkok luas sekali.'],
        ['burajiru', 'ブラジル', 'Brasil', 'ブラジルのコーヒーが好[す]きです。', 'Saya suka kopi Brasil.'],
        ['amerika', 'アメリカ', 'Amerika', '兄[あに]は、アメリカに住[す]んでいます。', 'Kakak laki-laki saya tinggal di Amerika.'],
        ['myanmaa', 'ミャンマー', 'Myanmar', 'ミャンマーは、今[いま]、何時[なんじ]ですか？', 'Di Myanmar sekarang jam berapa?'],
        ['nepaaru', 'ネパール', 'Nepal', 'ネパールから飛行機[ひこうき]で来[き]ました。', 'Saya datang dari Nepal naik pesawat.']
      ],
      pola: [
        { p: 'お国は、どちらですか？ ― Nです', a: 'dari negara mana? ― …', c: [['お国[くに]は、どちらですか？', 'Anda dari negara mana?'], ['インドネシアです。ジャカルタから来[き]ました。', 'Indonesia. Saya datang dari Jakarta.']], n: 'どちら adalah bentuk sopan dari どこ.' },
        { p: 'N（negara）語を 話します', a: 'berbicara bahasa …', c: [['日本語[にほんご]を話[はな]しますか？', 'Apakah kamu berbicara bahasa Jepang?'], ['はい、少[すこ]し話[はな]します。', 'Ya, sedikit.']], n: 'Orangnya memakai 人 (じん): インドネシア人. Bahasanya memakai 語 (ご): インドネシア語.' }
      ],
      tips: 'Banyak kota mengadakan acara 国際交流. Pengumumannya biasanya ada di 市役所. Bawa makanan dari negaramu, dan bahan obrolan datang sendiri.' },
    { k: 'persiapan', L: 10, jenis: 'Pekerjaan', judul: 'Menyiapkan ruang acara', jp: '会[かい]の準備[じゅんび]',
      w: [
        ['akete', '開[あ]けてください', 'tolong buka', 'カーテンを開[あ]けてください。', 'Tolong buka gordennya.'],
        ['tsukete', 'つけてください', 'tolong nyalakan', '電気[でんき]をつけてください。', 'Tolong nyalakan lampunya.'],
        ['pasokon', 'パソコン', 'komputer', 'パソコンを貸[か]してください。', 'Tolong pinjami saya komputer.'],
        ['purojekutaa', 'プロジェクター', 'proyektor', 'プロジェクターを使[つか]います。', 'Saya memakai proyektor.'],
        ['maiku', 'マイク', 'mikrofon', 'マイクは、どこにありますか？', 'Mikrofonnya ada di mana?'],
        ['hakonde', '運[はこ]んでください', 'tolong angkut', 'この箱[はこ]を運[はこ]んでください。', 'Tolong angkut kotak ini.'],
        ['isoide', '急[いそ]いでください', 'tolong cepat', '時間[じかん]がありません。急[いそ]いでください。', 'Tidak ada waktu. Tolong cepat.'],
        ['matte', '待[ま]ってください', 'tolong tunggu', 'すみません、ちょっと待[ま]ってください。', 'Maaf, tolong tunggu sebentar.'],
        ['kakunin', 'チェックしてください', 'tolong periksa', '名前[なまえ]をチェックしてください。', 'Tolong periksa namanya.'],
        ['kite', '来[き]てください', 'tolong ke sini', 'すみません、ちょっと来[き]てください。', 'Maaf, tolong ke sini sebentar.']
      ],
      pola: [
        { p: 'Nを V-てください ― はい、わかりました', a: 'tolong … ― baik', c: [['マイクを持[も]って来[き]てください。', 'Tolong bawakan mikrofonnya.'], ['はい、わかりました。', 'Baik.']] },
        { p: 'これで いいですか？', a: 'begini sudah benar?', c: [['いすを並[なら]べました。これでいいですか？', 'Kursinya sudah saya tata. Begini sudah benar?'], ['はい、だいじょうぶです。ありがとうございます。', 'Ya, sudah. Terima kasih.']] }
      ],
      tips: 'Kalau kurang yakin dengan perintahnya, ulangi nama bendanya + ですね, misalnya マイクですね. Kamu terdengar teliti dan tidak salah ambil.' },
    { k: 'kolam', L: 9, jenis: 'Waktu', judul: 'Kolam renang umum', jp: '市民[しみん]プール', alat: 'jam',
      w: [
        ['akimasu', '開[あ]きます', 'buka', 'プールは、9時[くじ]に開[あ]きます。', 'Kolam renangnya buka jam 9.'],
        ['shimarimasu', '閉[し]まります', 'tutup', 'プールは、6時[ろくじ]に閉[し]まります。', 'Kolam renangnya tutup jam 6.'],
        ['eigyoujikan', '営業時間[えいぎょうじかん]', 'jam buka', '営業時間[えいぎょうじかん]は、9時[くじ]から6時[ろくじ]までです。', 'Jam bukanya dari jam 9 sampai jam 6.'],
        ['teikyuubi', '定休日[ていきゅうび]', 'hari libur tetap', '定休日[ていきゅうび]は、火曜日[かようび]です。', 'Hari liburnya Selasa.'],
        ['nanyoubi', '何曜日[なんようび]', 'hari apa', '休[やす]みは、何曜日[なんようび]ですか？', 'Liburnya hari apa?'],
        ['maishuu', '毎週[まいしゅう]', 'setiap minggu', '毎週[まいしゅう]、水曜日[すいようび]に泳[およ]ぎます。', 'Saya berenang setiap hari Rabu.'],
        ['puuru', 'プール', 'kolam renang', '土曜日[どようび]に、プールへ行[い]きます。', 'Hari Sabtu saya ke kolam renang.'],
        ['oyogimasu', '泳[およ]ぎます', 'berenang', '1時間[いちじかん]、泳[およ]ぎます。', 'Saya berenang satu jam.'],
        ['otona', '大人[おとな]', 'orang dewasa', '大人[おとな]は、500円[ごひゃくえん]です。', 'Orang dewasa 500 yen.'],
        ['mizugi', '水着[みずぎ]', 'baju renang', '水着[みずぎ]を持[も]って来[き]てください。', 'Tolong bawa baju renang.']
      ],
      pola: [
        { p: 'Nは、何時から 何時までですか？', a: '… dari jam berapa sampai jam berapa?', c: [['プールは、何時[なんじ]から何時[なんじ]までですか？', 'Kolam renangnya dari jam berapa sampai jam berapa?'], ['9時[くじ]から6時[ろくじ]までです。', 'Dari jam 9 sampai jam 6.']] },
        { p: 'N（waktu）に V', a: '… pada …', c: [['何曜日[なんようび]に泳[およ]ぎますか？', 'Berenang hari apa?'], ['毎週[まいしゅう]、水曜日[すいようび]に泳[およ]ぎます。', 'Setiap hari Rabu.']], n: 'Jam dan nama hari memakai に. Kata 毎日, 毎週, dan 今日 tidak memakainya.' }
      ],
      tips: 'Banyak kolam renang umum mewajibkan topi renang (水泳帽), dan sebagian tidak menerima pengunjung bertato. Baca dulu papan aturannya.' },
    { k: 'elektronik', L: 15, jenis: 'Tempat', judul: 'Toko elektronik', jp: '電気屋[でんきや]', alat: 'lantai',
      w: [
        ['uriba', '売[う]り場[ば]', 'bagian penjualan', 'カメラの売[う]り場[ば]は、どこですか？', 'Bagian kamera di mana?'],
        ['nankai', '何階[なんがい]', 'lantai berapa', 'すみません。レジは、何階[なんがい]ですか？', 'Permisi, kasirnya di lantai berapa?'],
        ['sumaho', 'スマホ', 'ponsel pintar', '新[あたら]しいスマホがほしいです。', 'Saya ingin ponsel baru.'],
        ['iyahon', 'イヤホン', 'earphone', 'イヤホンで、音楽[おんがく]を聞[き]きます。', 'Saya mendengarkan musik dengan earphone.'],
        ['keeburu', 'ケーブル', 'kabel', 'スマホのケーブルは、ありますか？', 'Ada kabel untuk ponsel?'],
        ['shimukaado', 'ＳＩＭカード', 'kartu SIM', 'ＳＩＭカードを買[か]いました。', 'Saya membeli kartu SIM.'],
        ['senpuuki', '扇風機[せんぷうき]', 'kipas angin', '暑[あつ]いですから、扇風機[せんぷうき]を買[か]います。', 'Karena panas, saya membeli kipas angin.'],
        ['airon', 'アイロン', 'setrika', 'アイロンは、3階[さんがい]にあります。', 'Setrika ada di lantai 3.'],
        ['soujiki', '掃除機[そうじき]', 'penyedot debu', '掃除機[そうじき]で、部屋[へや]を掃除[そうじ]します。', 'Saya membersihkan kamar dengan penyedot debu.'],
        ['pointokaado', 'ポイントカード', 'kartu poin', 'ポイントカードは、ありますか？', 'Punya kartu poin?']
      ],
      pola: [
        { p: 'Nが ほしいんですが……', a: 'saya mencari … (untuk dibeli)', c: [['すみません。扇風機[せんぷうき]がほしいんですが……。', 'Permisi, saya mencari kipas angin ….'], ['扇風機[せんぷうき]は、3階[さんがい]です。', 'Kipas angin di lantai 3.']] },
        { p: 'もう少し 〜の は、ありますか？', a: 'ada yang lebih …?', c: [['もう少[すこ]し安[やす]いのは、ありますか？', 'Ada yang lebih murah?'], ['はい。こちらは、3,980円[さんぜんきゅうひゃくはちじゅうえん]です。', 'Ada. Yang ini 3.980 yen.']], n: 'の menggantikan nama barangnya: 安いの = yang murah.' }
      ],
      tips: 'Kasir sering bertanya ポイントカードは、お持ちですか？ (punya kartu poin?). Kalau tidak punya, jawab ありません.' }
  ],
  kanji: [
    ['海[うみ]', 'laut'], ['船[ふね]', 'kapal'], ['泳[およ]ぎます', 'berenang'], ['遊[あそ]びます', 'bermain'],
    ['席[せき]', 'tempat duduk'], ['国[くに]', 'negara'], ['日本[にほん]', 'Jepang'], ['中国[ちゅうごく]', 'Tiongkok'],
    ['待[ま]ちます', 'menunggu'], ['来[き]ます', 'datang'], ['開[あ]きます', 'buka'], ['閉[し]まります', 'tutup'],
    ['毎週[まいしゅう]', 'setiap minggu'], ['何曜日[なんようび]', 'hari apa'], ['大人[おとな]', 'orang dewasa'], ['売[う]り場[ば]', 'bagian penjualan']
  ],
  cho: [
    { m: 'pantai', q: 'Apa yang ingin dilakukan Ana di Okinawa?', s: [['m1', 'アナさん、沖縄[おきなわ]で、何[なに]がしたいですか？ダイビングですか？'], ['f3', 'いえ、ダイビングは、ちょっと……。船[ふね]に乗[の]りたいです。']], a: ['funenori', 'daibingu', 'oyogitai', 'hirune'], x: 'ダイビングは、ちょっと…… = menyelam tidak dulu. 船に乗りたいです = ingin naik kapal.' },
    { m: 'pantai', q: 'Apa yang benar tentang liburan Yuki?', s: [['m2', 'ユキさん、夏休[なつやす]みは、いつからですか？'], ['f2', '8月[はちがつ]10日[とおか]からです。'], ['m2', 'どこへ行[い]きますか？'], ['f2', 'まだわかりません。']], a: ['Mulai 10 Agustus, tujuannya belum pasti', 'Mulai 10 Agustus, pergi ke laut', 'Mulai 4 Agustus, tujuannya belum pasti', 'Mulai 20 Agustus, pulang ke Hokkaido'], x: '10日 = とおか. まだわかりません = belum tahu.' },
    { m: 'tiket', q: 'Berapa orang yang datang?', s: [['f1', 'いらっしゃいませ。何名様[なんめいさま]ですか？'], ['m1', '4人[よにん]です。'], ['f1', 'はい。こちらの席[せき]へどうぞ。']], a: ['4 orang', '2 orang', '3 orang', '8 orang'], x: '4人 = よにん.' },
    { m: 'tiket', q: 'Apa yang dipesan?', s: [['f1', 'すみません。カツ丼[どん]は、何[なん]の肉[にく]ですか？'], ['m2', '豚肉[ぶたにく]です。親子丼[おやこどん]は、鶏肉[とりにく]です。'], ['f1', 'じゃあ、親子丼[おやこどん]をお願[ねが]いします。']], a: ['oyakodon', 'katsudon', 'teishoku'], x: 'カツ丼 memakai daging babi. Yang dipesan 親子丼 (ayam dan telur).' },
    { m: 'tiket', q: 'Apa yang harus diambil sendiri?', s: [['m1', 'すみません。お水[みず]をください。'], ['f2', 'すみません。お水[みず]は、セルフサービスです。あちらにあります。']], a: ['Air minum', 'Tiket makan', 'Nasi tambahan', 'Sumpit'], x: 'お水は、セルフサービスです = air minum ambil sendiri.' },
    { m: 'negara', q: 'Maria datang dari negara mana?', s: [['m1', 'マリアさん、お国[くに]は、どちらですか？'], ['f3', 'フィリピンです。'], ['m1', 'そうですか。私[わたし]は、インドネシアです。']], a: ['firipin', 'indoneshia', 'betonamu', 'tai'], x: 'Maria dari フィリピン. Yang dari Indonesia lawan bicaranya.' },
    { m: 'negara', q: 'Mereka akan berbicara dalam bahasa apa?', s: [['f1', 'すみません。英語[えいご]を話[はな]しますか？'], ['m2', 'いえ、英語[えいご]は、話[はな]しません。でも、日本語[にほんご]は、少[すこ]し話[はな]します。'], ['f1', 'じゃあ、日本語[にほんご]で話[はな]しましょう。']], a: ['Bahasa Jepang', 'Bahasa Inggris', 'Bahasa Indonesia', 'Bahasa Tionghoa'], x: '日本語で話しましょう = ayo berbicara dalam bahasa Jepang.' },
    { m: 'persiapan', q: 'Apa yang harus dikerjakan Budi?', s: [['m2', 'ブディさん、この箱[はこ]を運[はこ]んでください。それから、マイクを持[も]って来[き]てください。'], ['m1', '箱[はこ]とマイクですね。わかりました。']], a: ['Mengangkut kotak, lalu membawa mikrofon', 'Mengangkut kursi, lalu membawa mikrofon', 'Membuka kotak, lalu menyalakan mikrofon', 'Membawa proyektor, lalu mengangkut kotak'], x: '箱を運んでください = tolong angkut kotaknya. マイクを持って来てください = tolong bawa mikrofonnya.' },
    { m: 'persiapan', q: 'Berapa menit lagi acaranya mulai?', s: [['f1', '急[いそ]いでください。会[かい]は、1時[いちじ]からです。'], ['m1', 'え、今[いま]、何時[なんじ]ですか？'], ['f1', '12時[じゅうにじ]50分[ごじゅっぷん]です。']], a: ['10 menit', '50 menit', '15 menit', '1 jam'], x: 'Sekarang 12.50, acaranya 1時 (13.00). Tinggal 10 menit.' },
    { m: 'persiapan', q: 'Apa yang harus dimatikan?', s: [['f1', 'ケンさん、プロジェクターをつけてください。'], ['m1', 'はい。電気[でんき]もつけますか？'], ['f1', 'いえ、電気[でんき]は、消[け]してください。']], a: ['Lampu', 'Proyektor', 'Komputer', 'AC'], x: 'プロジェクターをつけて = nyalakan proyektor. 電気は、消してください = lampunya matikan.' },
    { m: 'kolam', q: 'Jam berapa kolam renangnya tutup?', s: [['f4', 'お知[し]らせします。プールは、6時[ろくじ]に閉[し]まります。'], ['m1', 'え、もう5時半[ごじはん]ですよ。']], a: ['Jam 6.00', 'Jam 5.30', 'Jam 7.00', 'Jam 9.00'], x: '6時に閉まります = tutup jam 6. Sekarang 5時半.' },
    { m: 'kolam', q: 'Hari apa kolam renangnya libur?', s: [['m1', 'すみません。定休日[ていきゅうび]は、何曜日[なんようび]ですか？'], ['f1', '毎週[まいしゅう]、火曜日[かようび]です。'], ['m1', '火曜日[かようび]ですね。わかりました。']], a: ['Selasa', 'Rabu', 'Kamis', 'Senin'], x: '火曜日 = かようび (Selasa).' },
    { m: 'kolam', q: 'Berapa yang harus dibayar?', s: [['m1', '大人[おとな]1人[ひとり]と、子[こ]ども2人[ふたり]です。'], ['f1', '大人[おとな]は、500円[ごひゃくえん]、子[こ]どもは、200円[にひゃくえん]です。'], ['m1', 'じゃあ、全部[ぜんぶ]で、900円[きゅうひゃくえん]ですね。']], a: ['900 yen', '700 yen', '1.200 yen', '500 yen'], x: '500円 + 200円 × 2 = 900円.' },
    { m: 'elektronik', q: 'Pembeli harus ke lantai berapa?', s: [['m1', 'すみません。掃除機[そうじき]がほしいんですが……。'], ['f2', '掃除機[そうじき]は、4階[よんかい]です。ここは、2階[にかい]です。'], ['m1', '4階[よんかい]ですね。ありがとうございます。']], a: ['Lantai 4', 'Lantai 2', 'Lantai 3', 'Lantai 1'], x: '掃除機は、4階 (よんかい). 2階 adalah tempat mereka sekarang.' },
    { m: 'elektronik', q: 'Berapa harga earphone yang dibeli?', s: [['f1', 'もう少[すこ]し安[やす]いイヤホンは、ありますか？'], ['m2', 'じゃあ、こちらは、どうですか？1,980円[せんきゅうひゃくはちじゅうえん]です。'], ['f1', 'あ、いいですね。これをください。']], a: ['1.980 yen', '1.890 yen', '9.180 yen', '1.800 yen'], x: '1,980円 = せんきゅうひゃくはちじゅうえん.' }
  ],
  dok: [
    { t: 'isi', m: 'pantai', j: '海[うみ]で＿たいです。', i: 'Saya ingin berenang di laut.', a: ['泳[およ]ぎ', '泳[およ]ぎます', '泳[およ]ぐ', '泳[およ]いで'], x: 'Hapus ます, tambahkan たいです: 泳ぎます → 泳ぎたいです.' },
    { t: 'isi', m: 'pantai', j: 'Ａ：夏休[なつやす]みは、どこへ行[い]きますか？\nＢ：＿わかりません。', i: 'B belum tahu.', a: ['まだ', 'もう', 'また', 'とても'], x: 'まだ + bentuk negatif = belum.' },
    { t: 'isi', m: 'tiket', j: 'Ａ：何名様[なんめいさま]ですか？\nＢ：＿です。', i: 'Kamu datang bertiga.', a: ['3人[さんにん]', '3[みっ]つ', '3本[さんぼん]', '3時[さんじ]'], x: 'Orang dihitung dengan 人: 3人 (さんにん).' },
    { t: 'isi', m: 'tiket', j: 'Ａ：これは、＿の肉[にく]ですか？\nＢ：鶏肉[とりにく]です。', i: 'Lengkapi pertanyaan A.', a: ['何[なん]', 'だれ', 'いつ', 'いくら'], x: '何の肉ですか = daging apa.' },
    { t: 'isi', m: 'negara', j: 'お国[くに]は、＿ですか？', i: 'Kamu menanyakan asal negara dengan sopan.', a: ['どちら', 'いつ', '何時[なんじ]', 'いくつ'], x: 'どちら = どこ dalam bentuk sopan.' },
    { t: 'isi', m: 'negara', j: '私[わたし]は、インドネシア＿来[き]ました。', i: 'Saya datang dari Indonesia.', a: ['から', 'まで', 'で', 'を'], x: 'から = dari.' },
    { t: 'isi', m: 'persiapan', j: 'すみません、ちょっと＿ください。', i: 'Tolong tunggu sebentar.', a: ['待[ま]って', '待[ま]ち', '待[ま]ちます', '待[ま]つ'], x: '待ちます → 待ってください.' },
    { t: 'isi', m: 'persiapan', j: '時間[じかん]がありません。＿ください。', i: 'Waktunya mepet. Kamu meminta temanmu cepat-cepat.', a: ['急[いそ]いで', '待[ま]って', '休[やす]んで', '寝[ね]て'], x: '急いでください = tolong cepat.' },
    { t: 'isi', m: 'kolam', j: 'プールは、9時[くじ]＿開[あ]きます。', i: 'Kolam renangnya buka jam 9.', a: ['に', 'を', 'が', 'の'], x: 'Jam memakai に.' },
    { t: 'isi', m: 'kolam', j: 'Ａ：定休日[ていきゅうび]は、＿ですか？\nＢ：火曜日[かようび]です。', i: 'Lengkapi pertanyaan A.', a: ['何曜日[なんようび]', '何時[なんじ]', '何階[なんがい]', '何名様[なんめいさま]'], x: 'Jawabannya nama hari, jadi pertanyaannya 何曜日.' },
    { t: 'isi', m: 'elektronik', j: 'すみません。扇風機[せんぷうき]が＿んですが……。', i: 'Kamu mencari kipas angin.', a: ['ほしい', 'ほしく', 'ほしいです', 'ほしな'], x: 'ほしい + んですが = saya mencari … (cara halus membuka permintaan).' },
    { t: 'isi', m: 'elektronik', j: 'もう少[すこ]し安[やす]い＿は、ありますか？', i: 'Ada yang lebih murah?', a: ['の', 'が', 'を', 'に'], x: '安いの = yang murah. の menggantikan nama barang.' },
    { t: 'baca', m: 'kolam', j: '定休日', i: 'Apa arti kata ini?', a: ['Hari libur tetap', 'Jam buka', 'Hari ulang tahun', 'Akhir pekan'], x: '定休日 (ていきゅうび) = hari toko atau tempat itu selalu libur.' },
    { t: 'baca', m: 'elektronik', j: '売り場', i: 'Bagaimana cara membaca kata ini?', a: ['うりば', 'おとな', 'うみ', 'まいしゅう'], x: '売り場 = うりば (bagian penjualan).' },
    { t: 'gambar', m: 'persiapan', g: 'hakonde', j: 'この箱[はこ]を＿ください。', i: 'Apa yang sedang dilakukan Budi atas permintaan ini?', a: ['運[はこ]んで', '開[あ]けて', '待[ま]って', '洗[あら]って'], x: 'Budi mengangkut kotak: 運んでください.' },
    { t: 'susun', m: 'pantai', i: 'Saya ingin membeli oleh-oleh untuk keluarga.', a: ['家族[かぞく]に', 'お土産[みやげ]を', '買[か]い', 'たいです。'], o: [[1, 0, 2, 3]], x: '〔orang〕に + 〔benda〕を + 買いたいです.' },
    { t: 'susun', m: 'kolam', i: 'Kolam renangnya dari jam 9 sampai jam 6.', a: ['プールは、', '9時[くじ]から', '6時[ろくじ]まで', 'です。'], x: '〜から〜まで = dari … sampai ….' },
    { t: 'bacaan', m: 'kolam', r: ['daftar', '市民[しみん]プール', [['営業時間[えいぎょうじかん]', '9:00〜18:00'], ['定休日[ていきゅうび]', '火曜日[かようび]'], ['大人[おとな]', '500円'], ['子[こ]ども', '200円'], ['持[も]ち物[もの]', '水着[みずぎ]・帽子[ぼうし]']]], i: 'Hari apa kamu tidak bisa berenang di sini?', a: ['Selasa', 'Senin', 'Rabu', 'Minggu'], x: '定休日 = hari libur tetap. 火曜日 = Selasa.' },
    { t: 'bacaan', m: 'kolam', r: '^', i: 'Dua orang dewasa dan satu anak. Berapa totalnya?', a: ['1.200 yen', '700 yen', '900 yen', '1.500 yen'], x: '500円 × 2 + 200円 = 1,200円.' },
    { t: 'bacaan', m: 'tiket', r: ['menu', '食堂[しょくどう]　しおさい', [['今日[きょう]の定食[ていしょく]（魚[さかな]）', '800円'], ['カツ丼[どん]（豚肉[ぶたにく]）', '850円'], ['親子丼[おやこどん]（鶏肉[とりにく]）', '750円'], ['大盛[おおも]り', '＋100円']]], i: 'Kamu mau nasi dengan ayam, porsi besar. Berapa bayarnya?', a: ['850 yen', '950 yen', '750 yen', '900 yen'], x: '親子丼 750円 + 大盛り 100円 = 850円.' },
    { t: 'bacaan', m: 'elektronik', r: ['lantai', 'でんき　しおさい', [['4階', '掃除機[そうじき]・アイロン'], ['3階', 'エアコン・扇風機[せんぷうき]'], ['2階', 'テレビ・カメラ'], ['1階', 'スマホ・イヤホン']]], i: 'Kamarmu panas dan kamu mau membeli kipas angin. Ke lantai berapa?', a: ['Lantai 3', 'Lantai 4', 'Lantai 2', 'Lantai 1'], x: '扇風機 (kipas angin) ada di 3階.' },
    { t: 'bacaan', m: 'persiapan', r: ['memo', '', 'ブディさんへ\n窓[まど]を開[あ]けてください。\nそれから、いすを並[なら]べてください。\nパソコンは、私[わたし]が持[も]って行[い]きます。\n田中[たなか]'], i: 'Apa yang TIDAK perlu dikerjakan Budi?', a: ['Membawa komputer', 'Membuka jendela', 'Menata kursi'], x: 'パソコンは、私が持って行きます = komputernya dibawa Tanaka.' },
    { t: 'bacaan', m: 'negara', r: ['profil', 'プトリ', 'インドネシアから来[き]ました。今[いま]、日本[にほん]の大学[だいがく]で勉強[べんきょう]しています。\n日本語[にほんご]と英語[えいご]を話[はな]します。\n日本[にほん]の料理[りょうり]が好[す]きです。\nよろしくお願[ねが]いします！'], i: 'Apa yang benar tentang Putri?', a: ['Kuliah di Jepang', 'Bekerja di restoran Jepang', 'Tinggal di Indonesia', 'Mengajar bahasa Inggris'], x: '日本の大学で勉強しています = belajar di universitas di Jepang.' },
    { t: 'bacaan', m: 'pantai', r: ['chat', 'アナさん', [['k', '夏休[なつやす]み、いっしょに海[うみ]へ行[い]きませんか？'], ['s', 'いいですね！いつですか？'], ['k', '8月[はちがつ]5日[いつか]は、どうですか？'], ['s', 'すみません。5日[いつか]は、仕事[しごと]です。6日[むいか]は、だいじょうぶです。'], ['k', 'じゃあ、6日[むいか]に行[い]きましょう！']]], i: 'Kapan mereka pergi ke laut?', a: ['6 Agustus', '5 Agustus', '8 Agustus', '3 Agustus'], x: '5日 (いつか) ada pekerjaan, jadi 6日 (むいか).' },
    { t: 'bacaan', m: 'pantai', r: ['posting', 'ken', 'kakigoori', '今日[きょう]は、海[うみ]へ行[い]きました。とても暑[あつ]かったです。\nかき氷[ごおり]を食[た]べました。おいしかったです。\n夜[よる]は、花火[はなび]が見[み]たいです！'], i: 'Apa yang BELUM dilakukan Ken?', a: ['Melihat kembang api', 'Pergi ke laut', 'Makan es serut'], x: '花火が見たいです = baru ingin. Yang lain sudah: 行きました, 食べました.' }
  ]
};
