// =========================================================
// DATABASE KONTEN SAYANGANAK
// =========================================================
const DATA_STIMULASI = [
  {
    aspek: "Bahasa",
    sub: "Memahami bahasa & Mengungkapkan bahasa",
    durasi: "10 Menit",
    usia: "0–6 Bulan",
    nama: "Bermain Rima Kata",
    manfaat: "Meningkatkan kepekaan bunyi dan ritme bahasa sejak dini, mengasah memori auditori dan kemampuan mendengar serta membedakan suara, serta mendorong bayi merespons dan mengekspresikan diri melalui rima.",
    alat: "Tidak ada alat khusus (dapat disertai buku rima bergambar sederhana atau benda sekitar saat bercerita singkat).",
    instruksi: [
      "Siapkan beberapa rima sederhana atau kata berirama yang mudah diucapkan dan diingat.",
      "Bacakan rima dengan nada suara yang ceria, jelas, dan ekspresif sambil memandang wajah bayi.",
      "Ulangi bagian rima yang berpola agar bayi terbiasa memprediksi bunyi dan merespons dengan senyuman, celotehan, atau gerakan tubuh.",
      "Kaitkan rima atau lirik sederhana dengan pengalaman sehari-hari bayi (seperti waktu mandi, makan, atau hewan/benda di sekitar).",
      "Tutup kegiatan dengan cerita singkat yang berkaitan dengan rima yang baru saja dibacakan."
    ]
  },
  {
    aspek: "Fisik-Motorik",
    sub: "Gerak dasar & Koordinasi sensorik",
    durasi: "5–10 Menit",
    usia: "0–6 Bulan",
    nama: "Waktu Tengkurap (Tummy Time) dan Mengikuti Mainan",
    manfaat: "Melatih kekuatan otot leher, bahu, dan punggung bayi, mengembangkan kontrol kepala serta koordinasi mata dan gerak saat mengikuti objek atau suara, serta membiasakan posisi tengkurap yang aman saat bayi terjaga dan diawasi.",
    alat: "Matras atau alas empuk bersih dan mainan kontras warna atau kerincingan lembut yang aman.",
    instruksi: [
      "Letakkan bayi dalam posisi tengkurap di atas alas yang rata dan empuk saat bayi sadar serta tidak baru saja menyusu penuh.",
      "Posisikan diri sejajar di depan wajah bayi agar bayi mudah melihat dan merasa aman.",
      "Gerakkan mainan atau wajah secara perlahan ke kiri, kanan, atau sedikit ke atas untuk merangsang bayi mengangkat kepala dan menoleh.",
      "Hentikan sesi bila bayi mulai lelah atau rewel, lalu angkat dengan menopang kepala dan leher bayi secara hati-hati."
    ]
  },
  {
    aspek: "Kognitif",
    sub: "Pengenalan Benda, Suara, & Sebab Akibat Awal",
    durasi: "5–10 Menit",
    usia: "0–6 Bulan",
    nama: "Eksplorasi Bunyi dan Tekstur Lembut",
    manfaat: "Merangsang kepekaan indra penglihatan, pendengaran, dan peraba bayi, melatih perhatian visual serta respons awal terhadap perubahan suara dan sentuhan, dan membangun dasar pemahaman sebab-akibat sederhana.",
    alat: "Kain lembut bertekstur berbeda (katun, kain kasa, atau handuk kecil bersih) dan mainan berbunyi pelan yang aman.",
    instruksi: [
      "Dudukkan atau baringkan bayi dalam posisi yang nyaman dan stabil.",
      "Sentuhkan perlahan kain bertekstur lembut pada telapak tangan atau kaki bayi sambil menyebutkan kata sederhana seperti 'halus' atau 'lembut'.",
      "Bunyikan mainan secara pelan di salah satu sisi tubuh bayi, lalu amati apakah bayi menoleh atau menggerakkan mata dan tangan.",
      "Hentikan bila bayi tampak bosan atau terstimulasi berlebihan."
    ]
  },
  {
    aspek: "Sosial-Emosional",
    sub: "Rasa Aman & Kelekatan",
    durasi: "10 Menit",
    usia: "0–6 Bulan",
    nama: "Sapaan Wajah, Sentuhan Lembut, dan Menenangkan Bayi",
    manfaat: "Memberikan rasa nyaman dan aman melalui kedekatan fisik dan kontak sosial, menstimulasi respons emosi positif seperti senyum dan ketenangan, serta memperkuat ikatan (bonding) antara pengasuh dan bayi.",
    alat: "Tidak ada alat khusus.",
    instruksi: [
      "Lakukan kontak mata sambil berbicara lembut dengan bayi.",
      "Bernyanyi atau tersenyum kepada bayi sambil memperhatikan responsnya.",
      "Sentuh tangan atau kaki bayi dengan lembut untuk menciptakan komunikasi emosional."
    ]
  },
  {
    aspek: "Nilai Agama dan Moral",
    sub: "Pembiasaan Positif Awal",
    durasi: "5–10 Menit",
    usia: "0–6 Bulan",
    nama: "Rutinitas Kata Kasih Sayang dan Suasana Tenang Sebelum Tidur",
    manfaat: "Membiasakan bayi dengan suasana yang tenang, hangat, dan penuh kasih sayang, menanamkan pola rutinitas harian yang teratur sejak dini, dan mendukung ketenangan emosi bayi menjelang istirahat.",
    alat: "Selimut tipis yang nyaman dan alas tidur yang aman.",
    instruksi: [
      "Redupkan lampu dan kurangi kebisingan ruangan saat mendekati waktu istirahat bayi.",
      "Ucapkan doa, pujian, atau kalimat penuh kasih sayang dengan suara pelan dan menenangkan.",
      "Usap punggung atau dada bayi dengan lembut hingga bayi tampak rileks dan tenang."
    ]
  },
  {
    aspek: "Seni",
    sub: "Respon suara, nada & ritme sederhana",
    durasi: "10 Menit",
    usia: "0–6 Bulan",
    nama: "Senandung Rima dan Permainan Nada Ceria",
    manfaat: "Mengembangkan kepekaan bayi terhadap nada, ritme, dan pola bunyi yang menyenangkan, menstimulasi respons ekspresif awal melalui senyuman, gerakan tubuh, atau celotehan, serta membangun pengalaman estetika dan kenyamanan emosi melalui suara pengasuh.",
    alat: "Tidak ada alat khusus (dapat disertai rima atau lagu anak sederhana yang berpola).",
    instruksi: [
      "Siapkan beberapa rima atau senandung sederhana yang mudah diingat dan berpola teratur.",
      "Nyanyikan atau bacakan rima dengan nada ceria, lembut, dan ekspresif sambil menjaga kontak mata dengan bayi.",
      "Ulangi bagian nada atau rima yang mudah diprediksi agar bayi dapat mengantisipasi dan meresponsnya.",
      "Kaitkan rima atau lirik sederhana dengan pengalaman sehari-hari bayi (seperti hewan peliharaan atau benda di sekitar).",
      "Akhiri dengan cerita singkat yang berkaitan dengan rima atau senandung yang baru dibawakan."
    ]
  },
  {
    aspek: "Sosial-Emosional",
    sub: "Kelekatan aman & kesadaran diri",
    durasi: "10 Menit",
    usia: "6–12 Bulan",
    nama: "Cilukba Estafet Bersama Ayah dan Ibu",
    manfaat: "Membangun rasa aman dan kelekatan emosional dengan kedua orang tua secara seimbang, melatih bayi memahami konsep keberadaan objek (object permanence), serta memancing ekspresi tawa dan kegembiraan sosial.",
    alat: "Kain tipis bersih atau selendang lembut.",
    instruksi: [
      "Dudukkan bayi di pangkuan pendamping kedua atau di kursi bayi yang aman dalam posisi nyaman.",
      "Pendamping pertama menutup wajahnya menggunakan kain tipis, lalu pendamping kedua membisikkan pertanyaan lembut kepada bayi contoh Di mana ya?",
      "Buka kain penutup wajah sambil tersenyum lebar dan ucapkan Cilukba! dengan nada ramah.",
      "Ulangi secara bergantian sambil mengamati tawa dan antusiasme bayi."
    ]
  },
  {
    aspek: "Fisik-Motorik",
    sub: "Motorik halus & koordinasi mata-tangan",
    durasi: "10 Menit",
    usia: "6–12 Bulan",
    nama: "Estafet Benda Lembut di Atas Matras",
    manfaat: "Melatih keterampilan jari bayi dalam menjangkau, menggenggam, dan memindahkan benda dari satu tangan ke tangan lainnya, serta melatih koordinasi mata dan tangan.",
    alat: "Matras bayi, bola kain lembut, dan mainan kerincingan yang mudah digenggam.",
    instruksi: [
      "Posisikan bayi duduk tegak di atas matras dengan dua pendamping duduk di sisi kanan dan kiri bayi.",
      "Sodorkan bola kain lembut di depan bayi agar bayi berusaha menjangkau dan menggenggamnya.",
      "Setelah bayi memegang bola, pendamping di sisi berlawanan mengulurkan tangan dan meminta bayi menyerahkan bola tersebut.",
      "Berikan tepuk tangan setiap kali bayi berhasil memindahkan atau menyerahkan benda dengan tangannya."
    ]
  },
  {
    aspek: "Nilai Agama & Moral",
    sub: "Pembiasaan perilaku sopan & syukur",
    durasi: "10 Menit",
    usia: "1–2 Tahun",
    nama: "Pembiasaan Doa dan Ucapan Terima Kasih Sebelum Makan",
    manfaat: "Membiasakan anak mengenal rutinitas ibadah sederhana sejak dini melalui keteladanan langsung, serta menanamkan rasa syukur dan sikap santun saat makan.",
    alat: "Makanan dan peralatan makan anak yang aman.",
    instruksi: [
      "Dampingi anak di kursi makannya saat waktu makan tiba dalam suasana tenang.",
      "Ajak anak menengadahkan tangan dan mengucapkan doa makan pendek dengan suara lembut dan perlahan.",
      "Contohkan ucapan Terima kasih setelah makanan disiapkan dan ajak anak menirukannya.",
      "Berikan senyum dan pelukan hangat sebagai apresiasi ketika anak mau mengikuti sikap tenang saat berdoa."
    ]
  },
  {
    aspek: "Kognitif",
    sub: "Berpikir logis (mengenal perbedaan & klasifikasi sederhana)",
    durasi: "15 Menit",
    usia: "1–2 Tahun",
    nama: "Keranjang Sortir Warna dan Bentuk",
    manfaat: "Melatih kemampuan anak mengamati perbedaan bentuk dan warna benda sehari-hari, serta mengasah kemampuan mengelompokkan benda sesuai kategorinya.",
    alat: "Dua keranjang atau wadah plastik berbeda warna, serta balok kayu atau bola plastik dengan 2 warna mencolok misalnya merah dan kuning.",
    instruksi: [
      "Letakkan keranjang merah di sisi kanan dan keranjang kuning di sisi kiri di hadapan anak.",
      "Tunjukkan satu benda berwarna merah dan masukkan ke keranjang merah sambil menyebutkan nama warnanya dengan jelas.",
      "Minta anak mengambil sisa benda di lantai dan memasukkannya ke keranjang yang sesuai dengan warnanya.",
      "Bantu arahkan tangan anak dengan lembut jika keliru, lalu ulangi penyebutan warna benda tersebut."
    ]
  },
  {
    aspek: "Bahasa",
    sub: "Mengekspresikan bahasa & komunikasi lisan",
    durasi: "15–20 Menit",
    usia: "2–4 Tahun",
    nama: "Panggung Boneka Tangan",
    manfaat: "Melatih keberanian anak berbicara dalam kalimat sederhana, menstimulasi kemampuan bertanya dan menjawab pertanyaan, serta memperkaya ekspresi komunikasi lisan anak.",
    alat: "Dua boneka tangan atau kaus kaki bersih yang digambari mata dan mulut.",
    instruksi: [
      "Pakai dua boneka tangan berbeda dan perkenalkan nama tokoh boneka tersebut kepada anak.",
      "Mulai percakapan lucu antarboneka, lalu ajak anak ikut mengobrol misalnya menanyakan kegiatan anak hari ini.",
      "Beri waktu anak untuk menjawab atau bercerita sesuai imajinasinya tanpa memotong pembicaraannya.",
      "Pakaikan satu boneka ke tangan anak jika anak ingin ikut memerankan tokoh dalam cerita."
    ]
  },
  {
    aspek: "Sosial-Emosional",
    sub: "Perilaku prososial (berbagi & bergantian)",
    durasi: "15–20 Menit",
    usia: "2–4 Tahun",
    nama: "Membangun Menara Balok Bergantian",
    manfaat: "Melatih kesabaran anak menunggu giliran, menumbuhkan sikap mau bekerja sama, serta melatih pengendalian emosi ketika menara balok runtuh.",
    alat: "Satu set balok susun kayu atau plastik ukuran sedang.",
    instruksi: [
      "Duduk melingkar di atas lantai dengan tumpukan balok berada di tengah.",
      "Tetapkan aturan bergiliran dalam meletakkan balok satu per satu secara berurutan.",
      "Berikan pujian atas kesabaran anak saat menunggu giliran menyusun balok.",
      "Jika menara runtuh, tunjukkan reaksi tenang dan ceria seperti Wah, jatuh! Ayo kita susun lagi sama-sama."
    ]
  },
  {
    aspek: "Nilai Agama & Moral",
    sub: "Perilaku jujur, penolong & menjaga kebersihan lingkungan",
    durasi: "20–25 Menit",
    usia: "4–6 Tahun",
    nama: "Misi Kebersihan",
    manfaat: "Menanamkan tanggung jawab menjaga kebersihan diri dan lingkungan sebagai bagian dari perilaku terpuji, serta menumbuhkan empati dan kebiasaan suka menolong sesama.",
    alat: "Lap bersih, keranjang mainan, dan satu kotak kardus untuk barang layak pakai.",
    instruksi: [
      "Bagi tugas membersihkan ruang keluarga bersama anak misalnya mengelap meja, merapikan buku, dan memasukkan mainan ke keranjang.",
      "Setelah ruangan rapi, ajak anak memilih 1–2 mainan atau buku miliknya yang masih bagus untuk disisihkan ke kotak berbagi bagi anak lain yang membutuhkan.",
      "Diskusikan perasaan senang ketika membantu sesama dan menjaga kebersihan tempat tinggal.",
      "Akhiri kegiatan dengan mencuci tangan bersama menggunakan sabun hingga bersih."
    ]
  },
  {
    aspek: "Fisik-Motorik",
    sub: "Kelincahan, keseimbangan & mengikuti aturan",
    durasi: "20–25 Menit",
    usia: "4–6 Tahun",
    nama: "Rintangan di Dalam Ruangan",
    manfaat: "Melatih kelincahan, koordinasi gerak tubuh secara menyeluruh, keseimbangan saat melompat atau berjalan di garis lurus, serta kepatuhan mengikuti aturan permainan.",
    alat: "Lakban kertas untuk membuat garis lurus di lantai, bantal sofa, dan kursi makan.",
    instruksi: [
      "Susun jalur rintangan sederhana dari garis lakban lurus untuk berjalan jinjit, bantal untuk dilompati, dan kolong kursi untuk dirangkaki.",
      "Berikan aba-aba di titik mulai dan tunggu di garis akhir sebagai penyemangat sekaligus penghitung waktu.",
      "Minta anak melewati rintangan sesuai urutan aturan tanpa menginjak keluar garis lakban.",
      "Ulangi dengan variasi gerakan seperti melompat dengan satu kaki dan beri apresiasi saat anak mencapai garis akhir."
    ]
  },
  {
    aspek: "Bahasa",
    sub: "Mengenal huruf & memahami kata",
    durasi: "20 Menit",
    usia: "4–6 Tahun",
    nama: "Mengenal Huruf di Sekitar Ruangan",
    manfaat: "Mengenalkan hubungan antara bentuk dan bunyi huruf awal pada benda-benda nyata di sekitar anak, serta memperkaya pengenalan kata dan minat keaksaraan awal.",
    alat: "Kartu huruf alfabet atau potongan kertas bertuliskan satu huruf besar dan spidol.",
    instruksi: [
      "Ambil satu kartu huruf secara acak misalnya huruf B atau M dan sebutkan bunyi hurufnya bersama anak.",
      "Ajak anak berkeliling ruangan untuk mencari benda yang namanya diawali dengan bunyi huruf tersebut misalnya Bantal, Buku, atau Meja.",
      "Minta anak menempelkan atau meletakkan kartu huruf di dekat benda yang berhasil ditemukan.",
      "Ulangi dengan 3–4 huruf berbeda dengan petunjuk yang makin menantang."
    ]
  },
  {
    aspek: "Seni",
    sub: "Seni drama & ekspresi gerak/musik",
    durasi: "25–30 Menit",
    usia: "4–6 Tahun",
    nama: "entas Drama Mini dan Gerak Lagu",
    manfaat: "Mengembangkan daya imajinasi, keberanian berekspresi melalui peran drama dan gerak tubuh mengikuti irama lagu, serta kemampuan mengapresiasi karya pertunjukan.",
    alat: "Pemutar musik/lagu anak ceria dan properti sederhana di rumah seperti topi, syal, atau sendok sayur sebagai mikrofon.",
    instruksi: [
      "Pilih satu tema cerita pendek bersama anak misalnya kisah petualangan di hutan atau suasana pasar dan tentukan peran masing-masing.",
      "Putar lagu anak ceria sebagai pembuka dan ajak anak menari bebas mengikuti irama musik.",
      "Mainkan adegan drama singkat sesuai peran yang dipilih dengan ekspresi wajah dan suara yang hidup.",
      "Tutup pertunjukan dengan saling memberikan tepuk tangan meriah dan pujian atas penampilan masing-masing."
    ]
  },
];

const DATA_AYAH = [
  {
    aspek: "Sosial-Emosional",
    durasi: "10 Menit",
    usia: "0–6 Bulan",
    nama: "Interaksi Hangat Bersama Ayah",
    manfaat: "Membantu bayi merasa nyaman dan aman melalui interaksi sosial bersama ayah, menstimulasi kontak mata, senyum, dan respons sosial awal, serta memperkuat kedekatan emosional ayah dan bayi.",
    alat: "Tidak ada alat khusus.",
    instruksi: [
      "Lakukan kontak mata sambil berbicara lembut dengan bayi.",
      "Bernyanyi atau tersenyum kepada bayi sambil memperhatikan responsnya.",
      "Sentuh tangan atau kaki bayi dengan lembut untuk menciptakan komunikasi emosional."
    ]
  },
  {
    aspek: "Bahasa",
    durasi: "10 Menit",
    usia: "0–6 Bulan",
    nama: "Dialog Celotehan dan Rima Bersama Ayah",
    manfaat: "Melatih bayi mendengarkan dan membedakan intonasi suara ayah, mendorong bayi merespons suara dengan celotehan, ekspresi, atau gerakan tubuh, serta mendukung perkembangan bahasa awal.",
    alat: "Tidak ada alat khusus.",
    instruksi: [
      "Ayah memposisikan wajah dekat dan jelas di hadapan bayi dalam kondisi nyaman.",
      "Ayah mengucapkan rima sederhana, nama bayi, atau kata berulang dengan nada ceria dan ekspresif.",
      "Beri jeda beberapa detik setiap kali selesai berbicara agar bayi dapat merespons dengan suara atau ekspresi.",
      "Balas respons bayi dengan senyum dan pengulangan kata yang lembut."
    ]
  },
  {
    aspek: "Fisik-Motorik",
    durasi: "5–10 Menit",
    usia: "0–6 Bulan",
    nama: "Latihan Mengangkat Kepala di Dada Ayah",
    manfaat: "Membantu menguatkan otot leher dan punggung atas bayi dalam posisi yang hangat dan aman, melatih kontrol kepala saat bayi berusaha menengok atau mengangkat wajah, serta menumbuhkan rasa aman dekat dengan ayah.",
    alat: "Sofa atau tempat tidur yang aman dan rata (atau posisi setengah bersandar yang stabil).",
    instruksi: [
      "Ayah bersandar dalam posisi nyaman dan stabil, lalu letakkan bayi tengkurap di dada ayah dengan menopang tubuh dan kepalanya.",
      "Ajak bayi mengobrol atau tersenyum agar bayi tertarik mengangkat kepala dan menatap wajah ayah.",
      "Jaga posisi bayi tetap aman dan perhatikan tanda kelelahan bayi.",
      "Akhiri dengan memeluk dan menenangkan bayi bila sesi selesai."
    ]
  },
  {
    aspek: "Kognitif",
    durasi: "5–10 Menit",
    usia: "0–6 Bulan",
    nama: "Melacak Gerakan Tangan dan Mainan Bersama Ayah",
    manfaat: "Melatih kemampuan fokus dan melacak gerak benda menggunakan mata, menstimulasi koordinasi visual serta kesadaran terhadap lingkungan sekitar, dan membangun momen bermain interaktif bersama ayah.",
    alat: "Satu mainan kontras warna yang ringan dan aman (atau gerakan tangan ayah).",
    instruksi: [
      "Posisikan bayi terlentang atau setengah bersandar dalam kondisi terjaga dan nyaman.",
      "Tunjukkan mainan atau gerakan tangan ayah pada jarak yang mudah difokuskan bayi (sekitar 20–30 cm dari wajah).",
      "Gerakkan perlahan ke sisi kiri dan kanan sambil mengajak bayi berbicara dengan lembut.",
      "Hentikan jika bayi mulai memalingkan wajah atau tampak mengantuk."
    ]
  },
  {
    aspek: "Sosial-Emosional",
    durasi: "10 Menit",
    usia: "0–6 Bulan",
    nama: "Menggendong Peluk dan Menenangkan Saat Rewel Bersama Ayah",
    manfaat: "Membantu bayi menenangkan diri dari rasa tidak nyaman atau lelah melalui dekapan dan suara tenang ayah, memperkuat rasa percaya bayi bahwa kebutuhannya direspons dengan hangat, serta mempererat ikatan ayah dan anak.",
    alat: "Tidak ada alat (dapat menggunakan kain gendongan yang aman dan nyaman).",
    instruksi: [
      "Gendong bayi dengan posisi aman, tegap-miring atau tegap sesuai usia, dengan menopang kepala dan leher bayi.",
      "Berjalan pelan di ruangan atau mengayun lembut sambil bersenandung atau berbicara pelan.",
      "Perhatikan perubahan napas, tangisan, dan ekspresi bayi hingga bayi tampak lebih tenang.",
      "Letakkan bayi di alas tidur yang aman setelah bayi tenang atau tertidur."
    ]
  },
  {
    aspek: "Seni",
    durasi: "5–10 Menit",
    usia: "0–6 Bulan",
    nama: "Ayunan Pelan dan Senandung Tenang Bersama Ayah",
    manfaat: "Memberikan pengalaman gerak berirama yang lembut dan menenangkan bagi bayi, membantu bayi mengatur rasa nyaman dan ketenangan emosi, serta memperkuat kedekatan emosional melalui pelukan dan suara ayah.",
    alat: "Tidak ada alat (opsional: gendongan yang aman).",
    instruksi: [
      "Gendong bayi dengan posisi aman dan nyaman sambil menopang kepala serta leher bayi dengan baik.",
      "Ayunkan tubuh atau melangkah perlahan dengan ritme tenang sambil bersenandung atau berbicara lembut.",
      "Amati tanda kenyamanan bayi (seperti napas yang lebih teratur atau wajah yang tampak rileks).",
      "Hentikan ayunan secara perlahan dan beri belaian hangat saat bayi sudah tenang."
    ]
  },
  {
    aspek: "Bahasa",
    durasi: "10 menit",
    usia: "6-12 bulan",
    nama: "Eksplorasi Ritme dan Alat Musik Sederhana Bersama Ayah",
    manfaat: "Melatih kepekaan pendengaran bayi terhadap variasi bunyi, irama, dan ketukan suara, serta mendorong bayi merespons bunyi melalui celotehan atau tepukan tangan.",
    alat: "Mainan kerincingan, drum mainan, atau wadah plastik dan sendok kayu yang aman.",
    instruksi: [
      "Dudukkan bayi di pangkuan ayah atau di atas matras dengan posisi yang nyaman dan stabil.",
      "Ayah memainkan ketukan pelan pada wadah plastik atau menggoyangkan kerincingan dengan irama ceria.",
      "Berikan alat musik aman tersebut kepada bayi dan biarkan ia menepuk atau menggoyangkannya sendiri.",
      "Ikuti gerakan bayi dengan bertepuk tangan dan bernyanyi mengikuti irama yang dibuat bayi."
    ]
  },
  {
    aspek: "Bahasa",
    durasi: "10-15 menit",
    usia: "1-2 Tahun",
    nama: "Rutinitas Baca Cerita Bergambar Sebelum Tidur",
    manfaat: "Memperkaya kosakata awal anak melalui intonasi suara ayah yang ekspresif, melatih kemampuan menyimak cerita pendek, serta melatih anak mengenali nama benda atau hewan melalui gambar.",
    alat: "Buku cerita bergambar tebal (board book) dengan warna cerah dan ilustrasi besar.",
    instruksi: [
      "Pangku anak di tempat tidur dalam suasana ruangan yang tenang menjelang jam tidur.",
      "Biarkan anak memilih satu buku favoritnya dan bantu ia membuka halaman demi halaman.",
      "Bacakan cerita dengan suara ekspresif (misalnya menirukan suara hewan) sambil menunjuk gambar objek di buku.",
      "Ajak anak menunjuk dan menirukan nama gambar yang disebut ayah."
    ]
  },
  {
    aspek: "Fisik-Motorik",
    durasi:"15 menit",
    usia: "1-2 tahun",
    nama: "Gulat Bantal Ringan di Atas Kasur",
    manfaat: "Melatih kekuatan otot tubuh, keseimbangan saat bergerak di permukaan empuk, serta koordinasi gerak seluruh tubuh secara aktif dan aman.",
    alat: "Kasur atau matras tebal yang jauh dari sudut benda keras.",
    instruksi: [
      "Pastikan area kasur aman, luas, dan bebas dari mainan keras.",
      "Ajak anak saling mendorong bantal empuk secara perlahan atau bermain berguling ringan di atas kasur.",
      "Biarkan anak berusaha bangkit dan menjaga keseimbangannya sambil ayah menjaga di sampingnya.",
      "Berhenti sejenak bila anak terlihat kelelahan, lalu akhiri permainan dengan tenang."
    ]
  },
  {
    aspek: "Seni",
    durasi: "15–20 Menit",
    usia: "2–4 Tahun",
    nama: "Melukis dan Mewarnai Bebas Bersama Ayah",
    manfaat: "Mengenalkan anak pada berbagai warna dasar, melatih keberanian mengekspresikan imajinasi melalui coretan dan gambar, serta menumbuhkan rasa bangga terhadap hasil karya sendiri.",
    alat: "Kertas gambar ukuran besar, krayon ukuran besar (jumbo), atau cat air ramah anak.",
    instruksi: [
      "Bentangkan kertas gambar di meja atau lantai yang sudah dialasi koran atau plastik",
      "Ayah menggambar bentuk dasar seperti gambar hewan atau tumbuhan, lalu minta anak mewarnai atau melanjutkan coretannya bebas sesuai imajinasi.",
      "Tanyakan tentang gambar yang dibuat anak tanpa mengkritik bentuknya",
      "Pajang hasil karya berdua di dinding kamar sebagai bentuk apresiasi.",
    ]
  },
  {
    aspek: "Nilai Agama & Moral",
    durasi: "20 Menit",
    usia: "2–4 Tahun",
    nama: "Berkebun Mini di Halaman Rumah",
    manfaat: "Menanamkan rasa syukur dan kasih sayang terhadap tanaman sebagai ciptaan Tuhan, serta membiasakan perilaku peduli dan bertanggung jawab merawat lingkungan sekitar sejak dini.",
    alat: "Pot kecil, tanah, bibit tanaman mudah tumbuh seperti kacang hijau atau kangkung, dan gayung kecil berisi air.",
    intruksi: [
      "Ajak anak memasukkan tanah ke dalam pot kecil menggunakan sekop mainan atau tangan.",
      "Bantu anak meletakkan biji tanaman ke dalam tanah dan menutupnya perlahan sambil menjelaskan bahwa tanaman adalah makhluk hidup ciptaan Tuhan.",
      "Ajak anak menyiram tanaman dengan sedikit air dengan penuh kasih sayang.",
      "Jadikan kegiatan menyiram tanaman sebagai kebiasaan baik setiap pagi atau sore bersama ayah."
    ]
  },
  {
    aspek: "Fisik-Motorik",
    durasi: "15–20 Menit",
    usia: "2–4 Tahun",
    nama: "Oper dan Tendang Bola Ceria",
    manfaat: "Melatih keseimbangan tubuh, kelincahan kaki, serta koordinasi mata dan kaki saat mengarahkan, menahan, atau melempar bola.",
    alat: "Bola plastik atau bola karet ukuran sedang yang ringan.",
    intruksi: [
      "Berdiri berhadapan dengan anak pada jarak sekitar 1–2 meter di halaman atau ruang terbuka yang aman.",
      "Ayah menggelindingkan atau menendang bola pelan ke arah anak, lalu minta anak menahannya dengan kaki atau tangan.",
      "Minta anak menendang atau melempar bola kembali ke arah ayah.",
      "Ulangi beberapa kali sambil secara bertahap menambah jarak lemparan atau tendangan."
    ]
  },
  {
    aspek: "Sosial-Emosional",
    durasi: "25–30 Menit",
    usia: "4–6 Tahun",
    nama: "Berkemah Seru di Ruang Tamu",
    manfaat: "Melatih kemampuan bekerja sama dengan ayah saat menyiapkan tenda, menumbuhkan rasa percaya diri dan keberanian anak dalam suasana gelap yang aman, serta mempererat komunikasi emosional ayah dan anak.",
    alat: "Kain seprai besar, penjepit jemuran, bantal, selimut, dan senter kecil.",
    intruksi: [
      "Ajak anak bekerja sama mendirikan tenda menggunakan seprai yang disampirkan di antara dua kursi atau meja.",
      "Minta anak menata bantal dan selimut di dalam tenda secara mandiri.",
      "Matikan lampu ruangan sebentar, nyalakan senter, lalu masuk ke dalam tenda bersama anak.",
      "Ajak anak bercerita tentang perasaan atau hal menyenangkan hari ini dengan suasana hangat."
    ]
  },
  {
    aspek: "Kognitif",
    durasi: "20–30 Menit",
    usia: "4–6 Tahun",
    nama: "Koki Cilik Membuat Roti Lapis",
    manfaat: "Melatih kemampuan berpikir logis dan runtut dalam mengikuti tahapan resep dari awal hingga akhir, serta mengenalkan konsep urutan, jumlah potongan, dan perubahan bentuk bahan makanan.",
    alat: "Roti tawar, selai atau keju oles, potongan pisang atau stroberi, sendok plastik, dan piring saji.",
    intruksi: [
      "Cuci tangan bersama anak sebelum mulai menyiapkan bahan makanan.",
      "Jelaskan urutan langkah pembuatan roti lapis seperti mengambil roti, mengoles selai, menyusun potongan buah, lalu menutup roti.",
      "Minta anak menghitung jumlah potongan buah yang diletakkan di atas roti dan menyusunnya sesuai urutan yang benar.",
      "Nikmati roti lapis buatan bersama setelah semua tahapan selesai."
    ]
  },
  {
    aspek: "Kognitif",
    durasi: "20–25 Menit",
    usia: "4–6 Tahun",
    nama: "Misi Bermain Peta Harta Karun di Rumah",
    manfaat: "Mengasah kemampuan berpikir logis, pemecahan masalah sederhana, pemahaman konsep arah (kanan, kiri, depan, belakang), serta kemampuan membaca simbol denah ruangan.",
    alat: "Kertas gambar, spidol, dan satu benda kecil sebagai harta karun seperti benda kesukaan anak (boneka, mobil-mobilan)",
    intruksi: [
      "Ayah menyembunyikan harta karun di salah satu sudut ruangan rumah seperti di bawah bantal atau di balik pintu",
      "Gambar peta denah ruangan sederhana bersama anak dengan tanda silang sebagai petunjuk lokasi tujuan.",
      "Dampingi anak memecahkan petunjuk arah pada peta seperti berkata maju tiga langkah lalu belok ke kanan",
      "Biarkan anak mencari dan menemukan sendiri benda tersebut berdasarkan analisis petanya."
    ]
  },
  {
    aspek: "Seni",
    durasi: "25–30 Menit",
    usia: "4–6 Tahun",
    nama: "Proyek Kerajinan Kardus Bekas",
    manfaat: "Mengembangkan daya cipta, kreativitas, dan imajinasi anak dalam mengolah bahan bekas di sekitar menjadi bentuk karya seni tiga dimensi yang unik.",
    alat: "Kardus bekas ukuran sedang, lem kertas atau selotip, kertas warna, dan spidol.",
    intruksi: [
      "Diskusikan bersama anak bentuk karya apa yang ingin dibuat dari kardus bekas misalnya mobil-mobilan, rumah-rumahan, atau roket.",
      "Biarkan anak menghias kardus dengan menempelkan potongan kertas warna atau menggambar detail motif menggunakan spidol, sementara ayah membantu bagian yang membutuhkan pemotongan.",
      "Dampingi anak menyelesaikan kreasinya tanpa mengambil alih ide desain anak.",
      "Beri kesempatan anak menceritakan hasil karya seni buatannya tersebut."
    ]
  },
];

const DATA_MPASI = [
  {
    nama: "Bubur Singkong Kukuruyuk Saus Jeruk",
    usia: "6-8 Bulan",
    kategori: "6-8",
    gizi: "Energi: 187 kkal | Protein: 7,9 gr | Lemak: 7,8 gr",
    bahan: ["60 gr singkong putih, rebus dan haluskan", "20 gr (2 sdm datar) daging ikan kembung, cincang halus", "10 gr daging ayam", "5 gr (1 sdt) minyak kelapa", "100 cc (½ gelas belimbing) kaldu ayam", "10 gr (1 sdm) sari jeruk manis", "20 gr bayam segar, potong halus"],
    langkah: ["Buat kaldu dari tulang/ceker ayam & sayuran aromatik, didihkan lalu kecilkan api 1–2 jam.", "Rebus air kaldu, masukkan singkong putih, ikan kembung, daging ayam, dan minyak kelapa, aduk hingga setengah matang.", "Masukkan daun bayam, aduk hingga matang.", "Angkat, saring halus atau blender. Tambahkan saus perasan jeruk sebelum disajikan."],
    catatan: "Untuk memenuhi kebutuhan harian perlu ditambahkan 1–2 kali selingan."
  },
  {
    nama: "Bubur Ikan Jagung",
    usia: "6-8 Bulan",
    kategori: "6-8",
    gizi: "Energi: 190,6 kkal | Protein: 7,5 gr | Lemak: 6,8 gr",
    bahan: ["15 gr (1½ sdm) tepung jagung", "10 gr (1 sdm) ikan, haluskan", "5 gr (1 sdt) tempe, haluskan", "25 gr pisang kepok, potong kecil", "20 gr daun kangkung, iris tipis", "1 sdt minyak kelapa & air matang secukupnya"],
    langkah: ["Rebus ikan, tempe, dan pisang hingga matang.", "Sesaat sebelum matang, masukkan daun kangkung, angkat lalu saring.", "Cairkan tepung jagung dengan sedikit air, masak hingga mengental lalu tambahkan minyak kelapa.", "Masukkan hasil saringan bahan rebusan ke dalam adonan tepung jagung, aduk rata dan sajikan."],
    catatan: "Tambahkan 1–2 kali selingan dalam sehari."
  },
  {
    nama: "Bubur Sup Daging Kacang Merah",
    usia: "6-8 Bulan",
    kategori: "6-8",
    gizi: "Energi: 202,7 kkal | Protein: 7,5 gr | Lemak: 7,3 gr",
    bahan: ["50 g (6 sdm) nasi", "30 g (3 sdm) daging ayam cincang", "25 g (1/2 butir) telur ayam", "10 g (1 sdm) buncis", "10 g (1 sdm) wortel", "10 g (1 sdm) kacang merah", "10 g (1 batang) bawang daun", "1 batang seledri", "300 ml kaldu ayam", "2.5 g (1/2 sdt) minyak untuk menumis", "2 siung bawang merah", "2 siung bawang putih", "100 g (2 buah) jeruk diambil sarinya"],
    langkah: ["Didihkan air kaldu ayam, masukkan kacang merah dan masak sampai empuk", "Tumis bumbu halus sampai harum, masukkan daging ayam cincang, lalu masak sampai berubah warna", "Masukkan tumisan daging ayam ke dalam air kaldu, masak sampai daging empuk", "Masukkan nasi, buncis, dan wortel", "Tambahkan kocokan telur, aduk merata dan masak sampai matang", "Haluskan bubur sampai mencapai tekstur yang diinginkan, lalu sajikan"],
    catatan: "Sumber: Buku KIA Kemenkes RI 2024."
  },
  {
    nama: "Nasi Tim Ikan Telur Puyuh Wortel",
    usia: "9-11 Bulan",
    kategori: "9-11",
    gizi: "Energi: 202,7 kkal | Protein: 7,5 gr | Lemak: 7,3 gr",
    bahan: ["25 gr beras", "20 gr ikan segar haluskan & 1 butir telur puyuh", "15 gr wortel & 10 gr tomat", "5 gr (1 sdt) minyak kelapa", "75 cc kaldu & 50 gr pepaya halus"],
    langkah: ["Masukkan beras, ikan, telur puyuh, dan minyak kelapa ke dalam mangkok tim.", "Tambahkan air kaldu, tim hingga matang.", "Masukkan sayuran dan tomat, tim kembali hingga lunak.", "Angkat dan sajikan bersama saus pepaya."],
    catatan: "Tambahkan 1–2 kali selingan harian."
  },
  {
    nama: "Nasi Tim Ayam Lele Cincang + Sari Jeruk",
    usia: "9-11 Bulan",
    kategori: "9-11",
    gizi: "Energi: 199,6 kkal | Protein: 7,6 gr | Lemak: 8,3 gr",
    bahan: ["20 gr beras", "15 gr daging ayam cincang & 10 gr daging ikan lele", "10 gr wortel & 1,5 sdm bawang bombay iris halus", "5 ml minyak goreng & 1 buah kecil jeruk (50 gr)", "Bumbu halus: 1 siung bawang merah, 1 siung bawang putih"],
    langkah: ["Tumis bumbu halus dan bawang bombay hingga harum dan layu.", "Masukkan daging ayam, daging lele, irisan wortel, dan air secukupnya hingga matang dan kuah mengental.", "Masukkan tumisan ke wadah tahan panas, tambahkan nasi di atasnya.", "Sajikan hangat bersama buah jeruk."],
    catatan: "Tambahkan 1–2 kali selingan harian."
  },
  {
    nama: "Nasi Tim Ikan Telur Sayuran",
    usia: "9-11 Bulan",
    kategori: "9-11",
    gizi: "Energi: 186,3 kkal | Protein: 7,8 gr | Lemak: 6,5 gr",
    bahan: ["50 gr (5 sdm) nasi", "20 gr (2 butir) telur puyuh kocok", "7,5 gr (1 sdm) ikan kembung", "10 gr sawi hijau iris & 20 gr tomat cincang", "300 ml kaldu ayam & 2,5 ml minyak kelapa"],
    langkah: ["Masak kaldu, nasi, minyak kelapa, dan ikan kembung hingga lunak menjadi bubur tim.", "Masukkan sawi hijau dan tomat, masak hingga matang lunak.", "Tuang telur puyuh kocok, aduk perlahan hingga matang merata dan sajikan."],
    catatan: "Tambahkan 1–2 kali selingan harian."
  },
  {
    nama: "Nasi Tim Ikan Kembung Telur Puyuh",
    usia: "9-12 Bulan",
    kategori: "9-11",
    gizi: "Kaya Omega-3 & Protein Hewani Ganda",
    bahan: ["115 gr (12 sdm) nasi putih", "30 gr ikan kembung segar haluskan & 30 gr (3 butir) telur puyuh", "15 gr wortel, 10 gr tomat, 7,5 gr minyak kelapa, 75 cc kaldu ayam", "Buah: 50 gr pepaya halus & 180 gr semangka"],
    langkah: ["Masukkan nasi, ikan kembung, telur puyuh, dan minyak kelapa ke dalam mangkok tim.", "Tambahkan air kaldu, tim hingga setengah matang.", "Masukkan wortel dan tomat, tim hingga matang sempurna.", "Angkat dan sajikan dengan saus pepaya serta potongan semangka."],
    catatan: "Tekstur cincang kasar/tim sesuai kemampuan mengunyah usia 9–12 bulan."
  },
  {
    nama: "Tim Ikan Menado",
    usia: "12-23 Bulan",
    kategori: "12-23",
    gizi: "Energi: 234,3 kkal | Protein: 10,7 gr | Lemak: 8,5 gr",
    bahan: ["60 gr jagung muda pipil tumbuk kasar & 60 gr labu kuning potong dadu", "30 gr ikan segar cincang & 10 gr telur ayam", "15 gr daun kangkung iris tipis & 10 gr tomat buang kulit", "50 gr pisang ambon potong tipis, 5 gr minyak kelapa, 100 cc kaldu ayam"],
    langkah: ["Letakkan jagung muda pipil, labu kuning, ikan segar, dan telur ayam ke mangkok tim.", "Tambahkan air kaldu, tim hingga matang.", "Masukkan pisang ambon, kangkung, tomat, dan minyak kelapa, tim kembali hingga matang lalu sajikan."],
    catatan: "Tambahkan 1–2 kali selingan harian."
  },
  {
    nama: "Soto Lamongan + Jeruk",
    usia: "12-23 Bulan",
    kategori: "12-23",
    gizi: "Energi: 268,5 kkal | Protein: 10,5 gr | Lemak: 8,9 gr",
    bahan: ["50 gr nasi, 25 gr daging ayam cincang, 10 gr soun, 1 butir telur puyuh, 1 sdm wortel, 1 buah jeruk", "Rempah: daun salam, serai, daun jeruk, lengkuas, garam & merica secukupnya", "Bumbu halus: kemiri, bawang merah, bawang putih, jahe, kunyit, jinten, ketumbar"],
    langkah: ["Rebus ayam bersama serai, daun salam, daun jeruk, dan lengkuas hingga setengah matang.", "Tumis bumbu halus hingga harum, masukkan ke rebusan ayam hingga empuk, lalu suwir daging ayam.", "Tata soun, wortel rebus, suwiran ayam, dan telur puyuh di mangkuk, siram kuah soto.", "Taburi daun bawang & seledri, sajikan bersama nasi hangat dan jeruk."],
    catatan: "Menu keluarga ramah anak usia 1 tahun ke atas."
  },
  {
    nama: "Sup Ikan Air Tawar",
    usia: "12-23 Bulan",
    kategori: "12-23",
    gizi: "Energi: 230,1 kkal | Protein: 10,8 gr | Lemak: 9 gr",
    bahan: ["70 gr kentang potong dadu & 50 gr labu kuning potong dadu", "25 gr ikan mujair suwir & 10 gr (1 butir) telur puyuh kocok", "5 gr kacang merah, 25 gr tomat, bawang daun, bawang goreng, 5 ml minyak, 300 ml kaldu"],
    langkah: ["Rebus kaldu hingga mendidih, masukkan minyak, kentang, kacang merah, dan labu kuning hingga setengah matang.", "Masukkan ikan mujair suwir, masak hingga matang.", "Masukkan tomat, bawang daun, bawang goreng, dan telur kocok, aduk perlahan hingga matang lalu sajikan."],
    catatan: "Tambahkan 1–2 kali selingan harian."
  },
  {
    nama: "Nugget Sayuran Homemade",
    usia: "12-23 Bulan",
    kategori: "12-23",
    gizi: "Energi: 270,5 kkal | Protein: 10,6 gr | Lemak: 15,7 gr",
    bahan: ["150 gr ubi jalar merah rebus haluskan & 30 gr daging ayam", "50 gr (1 butir) telur ayam kocok", "1 cangkir bayam cincang kasar & 20 gr wortel parut kasar", "3 siung bawang putih cincang, garam secukupnya, minyak goreng"],
    langkah: ["Campur bayam, wortel, ubi halus, telur, daging ayam, bawang putih, dan garam hingga rata.", "Ambil 1 sdm adonan, bentuk bulat pipih.", "Celupkan ke kocokan telur, goreng di minyak panas hingga kuning keemasan, angkat dan tiriskan."],
    catatan: "Dapat dijadikan menu selingan bergizi maupun lauk makanan utama."
  }
];

const DATA_ARTIKEL = [
  {
    judul: "Pengaruh Pengetahuan Parenting terhadap Keterlibatan Orang Tua di Lembaga PAUD",
    kategori: "Parenting & PAUD",
    penulis: "Diadaptasi dari Riset Wilda Azkiyah, Vina Farhatunnisa Haryono, Windy Nur Fitriyyah, & Fidrayani",
    Deskripsi: `Lingkungan keluarga adalah fondasi awal yang memengaruhi perkembangan sosial anak sebelum ia memasuki bangku TK (Fila Damayanti, 2017). Fenomena saat ini menunjukkan bahwa anak-anak lebih tertarik menghabiskan waktu dengan gawai dibandingkan bersosialisasi dengan teman sebayanya. Hal ini terjadi karena banyak orang tua sibuk bekerja sehingga membiarkan anak bermain sendiri, bahkan sengaja menyediakan perangkat digital agar anak tetap tenang tanpa pengawasan. Mengingat sifat anak kecil yang sangat mudah meniru kebiasaan orang di sekitarnya, orang tua perlu lebih bijak dalam menerapkan pola asuh. Pada akhirnya, kualitas lingkungan keluarga sangat menentukan arah tumbuh kembang anak.`
  },
  {
    judul: "Pengaruh Pola Asuh (Parenting) pada Pertumbuhan dan Perkembangan Anak Usia Dini (Golden Age)",
    kategori: "Pola Asuh & Golden Age",
    penulis: "Yolanda Mutiara, Suciyana Rahmawati, Annisa Juliana, Flora Ambarwati, & Rahma Wulandari",
    Deskripsi: `Pola asuh orang tua merupakan fondasi utama yang sangat menentukan arah pertumbuhan fisik sekaligus perkembangan psikis, sosial-emosional, bahasa, kognitif, dan kemandirian anak pada masa golden age (Mutiara et al.).
    
    Dalam keseharian, penerapan pola asuh yang kurang tepat sering kali memunculkan berbagai tantangan tumbuh kembang pada anak usia dini yang tidak boleh diabaikan, seperti munculnya sikap pasif, ragu-ragu, takut salah, serta kurang percaya diri akibat pola asuh otoriter yang terlalu menuntut, keras, kaku, dan membatasi ruang gerak anak.     
    
    Di sisi lain, pola asuh permisif yang terlalu membebaskan tanpa batasan atau aturan yang jelas dapat melemahkan kedisiplinan, rasa tanggung jawab, serta kemampuan kontrol emosi anak ketika menghadapi penolakan atau kekecewaan. Sementara itu, pola asuh protektif yang terlalu mengekang, penuh kekhawatiran berlebihan, dan serba melarang justru berisiko menghambat kemandirian, inisiatif, rasa ingin tahu, serta keberanian anak untuk bereksplorasi dan belajar dari pengalaman. 
    
    Sebaliknya, pola asuh demokratis yang memadukan ketegasan aturan yang masuk akal dengan kehangatan, empati, penghargaan atas usaha anak, dan komunikasi dua arah terbukti paling mendukung perkembangan anak secara seimbang, sehat, dan berdaya. Mengingat masa golden age adalah fase emas yang sangat menentukan kesiapan belajar, kemampuan bersosialisasi dan beradaptasi, serta pembentukan karakter anak ke depannya, pola pengasuhan di rumah juga perlu berjalan selaras, terbuka, dan saling menguatkan dengan pendekatan serta nilai-nilai yang diterapkan guru di lembaga PAUD.     
    
    Selain itu, kepekaan orang tua dalam memahami kebutuhan tumbuh kembang anak secara menyeluruh termasuk menjaga kondisi fisik, kesehatan, dan kenyamanan kesehariannya agar tetap bugar menjadi bagian yang tidak terpisahkan dari pendampingan orang tua setiap hari. Pada akhirnya, konsistensi, kehangatan emosional, keterbukaan komunikasi, serta keselarasan pola asuh antara keluarga dan lingkungan sekolah akan sangat menentukan seberapa optimal dan utuh tumbuh kembang anak terwujud.`
  },
  {
    judul: "Peran Ayah dalam Pengasuhan Anak",
    kategori: "Psikologi Keluarga & Ruang Ayah",
    penulis: "Diadaptasi dari Riset Parmanti & Santi Esterlita Purnamasari",
    Deskripsi: `Keluarga merupakan lingkungan pertama dan utama yang berperan besar dalam membentuk kepribadian serta perilaku anak sejak usia dini (Parmanti & Purnamasari, 2015). Sayangnya, masih banyak anggapan di masyarakat bahwa urusan pengasuhan sepenuhnya menjadi tanggung jawab ibu, sehingga keterlibatan ayah dalam mendampingi tumbuh kembang anak sering kali kurang optimal. Padahal, kehadiran sosok ayah secara aktif baik melalui interaksi bermain, menemani belajar, maupun pengawasan sehari-hari sangat membantu anak menjadi lebih disiplin, mandiri, percaya diri, dan mudah bersosialisasi di lingkungannya. Mengingat anak sangat membutuhkan teladan yang konsisten dari kedua orang tuanya, kolaborasi pengasuhan antara ayah dan ibu menjadi kunci utama dalam membentengi anak dari pengaruh buruk di masa depan. Pada akhirnya, kehangatan dan keterlibatan penuh dari orang tua di dalam keluarga akan menentukan keberhasilan anak saat beradaptasi di masyarakat.`
  },
  {
    judul: "Edukasi pada Orangtua Mencegah 'VOC Parenting' Demi Tumbuh Kembang yang Optimal",
    kategori: "Kesehatan & Pengasuhan Positif",
    penulis: "Diadaptasi dari Riset Putu Arik Herliawati, Kadek Sri Ariyanti, & Triyana Puspa Dewi",
    Deskripsi: `Edukasi kepada orang tua mengenai pencegahan VOC parenting memiliki peranan penting dalam mengarahkan pola pengasuhan yang sehat demi mendukung tumbuh kembang balita secara optimal (Herliawati et al., 2025). Dalam keseharian, tantangan seperti anak susah makan, rewel, atau sulit diatur ditambah kelelahan mengurus rumah tangga sering kali memicu orang tua cepat emosi dan menerapkan pola asuh otoriter bernada tinggi, ancaman, atau hukuman. Apabila kondisi tersebut berlangsung terus-menerus dan kebutuhan dasar asuh, asih, serta asah tidak terpenuhi dengan baik, anak berisiko mengalami gangguan perkembangan emosional, sosial, bahasa, hingga kecemasan. Untuk mencegah dampak negatif tersebut, orang tua perlu beralih ke pola asuh yang positif, empatik, dan peaceful parenting melalui komunikasi terbuka, pujian, pelukan, serta permainan stimulasi. Pada akhirnya, pola pengasuhan yang penuh empati, kesadaran, dan kasih sayang di dalam keluarga akan sangat menentukan terwujudnya tumbuh kembang anak yang optimal.`
  },
  {
    judul: "Fenomena Gentle Parenting pada Keluarga Muda dan Pengaruh terhadap Kemandirian Anak Usia Dini",
    kategori: "Parenting Keluarga Muda",
    penulis: "Diadaptasi dari Riset Muti'ah & Endah Taningsih",
    Deskripsi: `Penerapan gentle parenting pada keluarga muda memiliki peran penting dalam membentuk kemandirian fisik, emosional, dan sosial anak usia dini melalui terbangunnya secure attachment serta kemampuan regulasi emosi (Muti'ah & Taningsih, 2026). Dalam praktiknya, masih banyak orang tua muda yang menerapkannya secara kurang konsisten karena hanya mengikuti tren media sosial tanpa pemahaman utuh, atau justru keliru menyamakannya dengan pola asuh permisif yang serba membebaskan tanpa batas. Kondisi tersebut diperparah oleh tekanan emosi, keterbatasan waktu bekerja, serta arus teknologi instan yang dapat memicu kesulitan anak mengelola frustrasi dan meningkatkan risiko ketergantungan pada gawai. Untuk menjawab tantangan tersebut, orang tua perlu menerapkan prinsip utama gentle parenting seperti respek, empati, dan validasi perasaan anak dengan tetap menetapkan batasan yang jelas, konsisten, serta konsekuensi logis tanpa kekerasan. Pada akhirnya, konsistensi, kelekatan yang aman, serta keselarasan pendampingan antara rumah dan lingkungan belajar akan sangat menentukan tumbuhnya kemandirian anak usia dini secara optimal.`
  },
  {
    judul: "Strategi Parenting dalam Menghadapi Perkembangan Anak di Era Digital",
    kategori: "Literasi Digital Keluarga",
    penulis: "Diadaptasi dari Riset Iqlima Nia Ayu Pawestri, Iqbal Aula Ramadhan, dkk.",
    Deskripsi: `Penerapan strategi parenting yang tepat memiliki peran yang sangat penting dalam mendampingi tumbuh kembang anak di tengah arus perkembangan era digital (Pawestri et al., 2025). Dalam praktiknya, anak kerap menghadapi tantangan digital seperti paparan layar berlebihan, risiko kecanduan gawai, paparan konten negatif, serta melemahnya interaksi sosial dan aktivitas fisik. Untuk menjawab persoalan tersebut, orang tua perlu menerapkan pendampingan aktif dengan memantau isi konten dan tidak sekadar membatasi durasi, serta menyeleksi tontonan yang sesuai usia dan nilai keluarga. Selain itu, membangun komunikasi dialogis dua arah dengan menjelaskan alasan aturan secara bijak serta menyeimbangkan waktu layar dengan permainan fisik di rumah menjadi langkah yang sangat efektif. Pada akhirnya, keterlibatan aktif, literasi digital orang tua, dan kerja sama antara keluarga dan sekolah akan menentukan ketangguhan anak dalam menghadapi era digital secara sehat dan aman.`
  },
  {
    judul: "Analisis Pola Asuh Orangtua Terhadap Sosial Emosional Generasi Alpha",
    kategori: "Perkembangan Sosial-Emosional",
    penulis: "Diadaptasi dari Riset Shafa Salsabil, Rika Partika Sari, & Ranny Fitria Imran",
    Deskripsi: `Pola asuh orang tua memiliki peran yang sangat penting dalam membentuk kematangan sosial-emosional anak Generasi Alpha di tengah dinamika perkembangan zaman. Dalam praktiknya, anak Generasi Alpha kerap menghadapi tantangan seperti ledakan emosi atau tantrum, sikap mudah tersinggung, cemas, serta kecenderungan menyendiri akibat penggunaan gawai yang berlebihan. Untuk membantu mengatasi tantangan tersebut, orang tua perlu menerapkan pola asuh demokratis (authoritative) yang memadukan kehangatan, komunikasi dua arah, dan penjelasan alasan di balik aturan. Penghormatan terhadap pendapat anak, pemberian apresiasi, serta bimbingan yang sabar saat anak melakukan kesalahan akan membantu mereka belajar mengendalikan emosi secara sehat. Pada akhirnya, keseimbangan antara kehangatan, batasan yang jelas, dan komunikasi terbuka di dalam keluarga akan sangat menentukan perkembangan sosial-emosional anak Generasi Alpha secara optimal.`
  },
  {
    judul: "Konsep Parenting pada Anak Usia Dini",
    kategori: "Parenting",
    penulis: "Diadaptasi dari Riset Winda Astari",
    Deskripsi: `Konsep pengasuhan (parenting) anak usia dini (0–6 tahun) menurut pemikiran Mohammad Fauzil Adhim melalui studi pustaka (library research). Pembahasannya menitikberatkan pada peran dan kesiapan orang tua dalam menanamkan nilai keimanan, ibadah, sikap belajar, kreativitas, manajemen emosi, serta keteladanan dalam mendidik anak. keluhan kesehatan fisik anak (seperti demam) maupun rujukan sumber medis eksternal karena fokusnya pada aspek pengasuhan dan pendidikan karakter/keimanan. Namun, dalam dokumen tersebut terdapat pembahasan terkait tantangan/keluhan perilaku dan pengasuhan anak beserta solusinya menurut literatur yang dikuti ada keluhan: Anak menangis, marah, berbohong, atau tidak menjalankan kewajibannya dengan baik (serta tantangan kebuntuan orang tua dalam menghadapi perilaku anak).

    Dalam praktiknya, banyak orang tua kerap menghadapi berbagai tantangan perilaku anak seperti mudah marah, menangis, berbohong, kurang fokus, hingga enggan menjalankan kewajibannya. Menghadapi situasi tersebut, orang tua dituntut untuk tidak terpancing emosi, melainkan mengarahkan perilaku anak secara positif melalui pembiasaan yang bijak, sabar, dan sesuai tahap perkembangannya. Mengingat masa usia dini merupakan periode emas yang sangat membutuhkan keteladanan serta ikatan emosional yang hangat, kesiapan orang tua untuk terus belajar memahami kebutuhan anak menjadi kunci utama. Pada akhirnya, kualitas pengasuhan yang penuh kasih sayang di dalam keluarga akan menentukan keberhasilan pendidikan karakter anak di masa depan.`
  },
  {
    judul: "Gambaran Parenting Stress dan Coping Stress Orangtua dengan Anak Berkebutuhan Khusus (ABK)",
    kategori: "Psikologi Perkembangan & Konseling",
    penulis: "Diadaptasi dari Riset Nur Asra Paputungan & Retno Hanggarani Ninin",
    Deskripsi: `Kesiapan emosional dan strategi coping stress orang tua memiliki peran yang sangat penting ketika pertama kali menghadapi kenyataan bahwa anak usia dini merupakan Anak Berkebutuhan Khusus (ABK) (Paputungan & Ninin, 2023). Dalam praktiknya, saat pertama kali mengetahui kondisi anak seperti keterbatasan berbicara atau gangguan pendengaran, orang tua umumnya diliputi rasa kaget, sedih, dan cemas akan masa depan anak. Untuk menghadapi situasi tersebut secara konstruktif, orang tua perlu menerapkan problem-focused coping dengan mengutamakan kebutuhan anak, mendampingi secara konsisten, dan melakukan kontrol medis rutin. Menyesuaikan jalur pendidikan seperti SLB atau sekolah inklusif sekaligus menggali bakat non-akademik anak juga menjadi langkah nyata untuk mengoptimalkan potensi unik mereka. Pada akhirnya, penerimaan yang tulus, strategi koping yang adaptif, serta dukungan kuat dari pasangan dan keluarga besar akan menentukan kualitas pendampingan ABK di masa depan.`
  },
  {
    judul:"Mengenal Nurturing Care 5 Pilar Pengasuhan untuk Memaksimalkan Otak Anak",
    kategori: "Pola Asuh & Tumbuh Kembang",
    penulis: "Diadaptasi dari Riset Pia Rebello Britto, dkk. (The Lancet)",
    Deskripsi: `Banyak orang tua mengira kecerdasan anak sepenuhnya ditentukan oleh faktor keturunan atau les tambahan saat usia sekolah. Padahal, riset komprehensif yang dipublikasikan dalam jurnal medis The Lancet menegaskan bahwa masa paling krusial pembentukan arsitektur otak terjadi sejak janin dalam kandungan hingga usia prasekolah. Pada periode ini, otak anak sangat sensitif terhadap pengalaman sehari-hari yang ia terima dari lingkungan terdekatnya.
    
    Agar potensi otak anak dapat berkembang secara maksimal, tim peneliti merumuskan konsep pengasuhan penuh asih atau Nurturing Care yang bertumpu pada lima pilar saling berkaitan. Pilar pertama adalah kesehatan yang baik, yang terwujud melalui pemantauan rutin kondisi fisik anak sejak masa kehamilan, pemenuhan imunisasi dasar lengkap untuk mencegah penyakit infeksi berbahaya, serta penanganan cepat apabila si kecil menunjukkan gejala sakit. Kesehatan fisik yang terjaga memastikan tubuh anak memiliki energi penuh untuk mengeksplorasi lingkungan sekitar tanpa terhambat oleh gangguan medis yang berulang.

    Pilar kedua dan ketiga mencakup kecukupan gizi seimbang serta jaminan keamanan dan keselamatan bagi anak. Kecukupan gizi dimulai dari pemberian ASI eksklusif selama enam bulan pertama yang kemudian dilanjutkan dengan makanan pendamping kaya protein hewani, zat besi, dan vitamin guna menopang pertumbuhan sel saraf otak. Sementara itu, pilar keamanan menuntut orang tua menciptakan lingkungan rumah yang bebas dari risiko cedera fisik, paparan asap rokok, maupun kekerasan verbal dan hukuman fisik yang dapat melukai rasa aman anak.

    Dua pilar terakhir yang menyempurnakan tumbuh kembang si kecil adalah kesempatan belajar sejak dini serta pengasuhan yang responsif. Kesempatan belajar dapat dihadirkan melalui permainan interaktif dan percakapan hangat setiap hari, sedangkan pengasuhan responsif berarti orang tua sigap menangkap serta menanggapi sinyal kebutuhan anak dengan penuh kasih sayang. Ketika kelima pilar ini berjalan beriringan secara konsisten dalam rutinitas keluarga, anak akan tumbuh menjadi pribadi yang sehat secara fisik, cerdas secara kognitif, serta tangguh secara emosional.`
  },
  {
    judul: "Optimalisasi Perkembangan Kognitif Anak Usia Dini melalui Stimulasi Orang Tua",
    kategori: "Stimulasi Kognitif dan Daya Pikir Anak",
    penulis: " ",
    Deskripsi: `Masa usia dini merupakan periode emas ketika otak anak sedang bertumbuh sangat pesat sehingga rangsangan belajar yang diberikan langsung dari rumah memegang peranan yang sangat penting. Cara orang tua mengajak anak berpikir dan beraktivitas sehari-hari akan sangat memengaruhi kesiapan mereka saat memasuki jenjang sekolah nanti. Anak yang terbiasa diajak berpikir kritis akan lebih mudah memahami pelajaran dan mampu mencari jalan keluar saat menghadapi masalah sederhana. 
    
    Berbagai kegiatan ringan yang dilakukan bersama anak di rumah, seperti membacakan cerita, mengajak anak mengobrol dengan pertanyaan terbuka, serta menyediakan permainan yang melatih daya pikir, membawa dampak besar bagi kecerdasan mereka. Kebiasaan berdiskusi dan mengamati kejadian sehari-hari membuat anak memiliki daya ingat yang lebih kuat serta lebih cepat mengerti hubungan sebab-akibat dibandingkan anak yang jarang diajak berbicara dua arah.

    Selain jenis permainannya, sikap dan cara orang tua bersikap juga sangat menentukan keberhasilan anak dalam menyerap hal baru. Pola asuh yang penuh kasih sayang tetapi tetap memiliki aturan yang jelas mampu membuat anak merasa aman dan nyaman di rumah. Ketika anak merasa didukung dan tidak takut dimarahi saat berbuat salah, keberanian mereka untuk mencoba hal-hal baru serta rasa ingin tahunya akan tumbuh semakin pesat.

    Sebagai langkah nyata yang dapat langsung diterapkan di rumah, penggunaan gawai atau layar sebaiknya dibatasi karena dapat mengurangi kesempatan anak untuk berinteraksi secara langsung. Meluangkan waktu khusus setiap hari untuk mendampingi anak bermain menggunakan benda-benda sederhana di sekitar rumah sudah cukup untuk menciptakan suasana belajar yang menyenangkan dan bermakna.
    `
  },
];

const DATA_KELUHAN = {
  demam: {
    judul: "Demam pada Anak",
    sumber: "Sumber: Ikatan Dokter Anak Indonesia (IDAI)",
    info: "Suhu tubuh normal anak berkisar 36,5–37°C. Sebagian besar demam disebabkan infeksi virus yang tidak memerlukan antibiotik, atau dapat muncul pasca imunisasi dan baju yang terlalu tebal.",
    rumah: [
      "Observasi kondisi umum anak secara berkala menggunakan termometer.",
      "Berikan cairan (ASI, air putih, kuah sup) lebih sering untuk mencegah dehidrasi.",
      "Kenakan pakaian yang tipis dan menyerap keringat; jangan membedong tebal saat cuaca panas.",
      "Kompres hangat pada lipatan ketiak atau selangkangan bila anak tampak tidak nyaman."
    ],
    dokter: [
      "Usia bayi kurang dari 3 bulan (tanpa memandang keadaan umum anak).",
      "Anak usia 3–36 bulan dengan demam > 3 hari atau suhu tinggi ≥ 39°C (atau > 40°C pada semua usia).",
      "Demam disertai kejang demam, ruam/bintik keunguan seperti memar, atau demam berulang > 7 hari.",
      "TANDA BAHAYA SEGERA KE IGD: Anak sulit dibangunkan/tidak merespons, sesak napas, bibir/kuku kebiruan, ubun-ubun membonjol/cekung, kaku leher, muntah hebat, tidak mau minum, atau buang air kecil sangat jarang."
    ]
  },
  flu: {
    judul: "Penanganan Flu, Batuk & Pilek pada Balita di Rumah",
    sumber: "Sumber: Kementerian Kesehatan RI & Halodoc",
    info: "Common cold (selesma) umumnya disebabkan virus dan sembuh sendiri dalam 7–10 hari. Hindari pemberian obat batuk/pilek bebas pada anak di bawah 4 tahun tanpa petunjuk dokter.",
    rumah: [
      "Cukupi kebutuhan cairan: berikan ASI lebih sering (< 6 bulan) atau air putih hangat & sup (> 6 bulan) untuk mengencerkan lendir.",
      "Atur suhu dan kelembapan ruangan agar nyaman (gunakan humidifier atau terapi uap air hangat di kamar mandi).",
      "Bersihkan hidung tersumbat menggunakan tetes hidung larutan garam steril (saline) dan aspirator hidung bayi.",
      "Untuk anak usia > 1 tahun, tinggikan sedikit posisi kepala saat tidur dan dapat diberikan ½–1 sdt madu murni sebelum tidur untuk meredakan batuk.",
      "Mandikan anak dengan air hangat agar tubuh rileks dan lendir lebih mudah keluar."
    ],
    dokter: [
      "Bayi di bawah usia 3 bulan mengalami demam atau pilek disertai demam tinggi.",
      "Napas anak tampak cepat, cuping hidung kembang kempis, terdengar bunyi mengi, atau tampak tarikan dinding dada.",
      "Bayi menangis kesakitan sambil menarik-narik telinga (tanda infeksi telinga tengah).",
      "Anak menolak menyusu/minum dengan tanda dehidrasi, atau gejala memburuk dan tidak membaik setelah 7–10 hari."
    ]
  },
  diare: {
    judul: "Muntah & Diare pada Anak",
    sumber: "Sumber: WHO, IDAI, BPOM RI & Halodoc",
    info: "Diare ditandai BAB cair lebih dari 3 kali sehari. Bahaya utama muntah dan diare pada balita adalah dehidrasi (kehilangan cairan dan elektrolit secara cepat).",
    rumah: [
      "Cegah Dehidrasi: Berikan larutan oralit bertahap menggunakan sendok sedikit demi sedikit tetapi sering setiap kali anak BAB cair/muntah.",
      "Teruskan Pemberian Nutrisi: Jangan memuasakan anak; tetap berikan ASI, susu, atau makanan lembut seperti bubur cair dan pisang.",
      "Suplementasi Zinc: Berikan zinc sesuai anjuran tenaga kesehatan selama 10 hari penuh untuk memulihkan lapisan usus.",
      "Dilarang memberikan obat penghenti diare (antimotilitas) bebas tanpa resep dokter pada anak."
    ],
    dokter: [
      "Diare tidak kunjung membaik dalam 1–2 hari atau disertai muntah berulang terus-menerus.",
      "Muncul tanda dehidrasi: anak tampak sangat lemas/mengantuk, mata cekung, menangis tanpa air mata, mulut kering, dan jarang buang air kecil.",
      "Disertai demam tinggi atau terdapat darah/lendir pada tinja anak."
    ]
  }
};