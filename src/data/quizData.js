export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'Saat harus memahami materi baru yang cukup rumit menjelang ujian, cara mana yang paling cepat membuatmu paham?',
    options: [
      {
        id: '1a',
        style: 'visual',
        text: 'Melihat diagram, mind map, atau video penjelasan yang punya ilustrasi jelas.',
      },
      {
        id: '1b',
        style: 'auditori',
        text: 'Mendengarkan penjelasan guru, dosen, atau diskusi teman sambil menyimak.',
      },
      {
        id: '1c',
        style: 'kinestetik',
        text: 'Langsung mencoba latihan soal, praktik, atau membuat simulasi sendiri.',
      },
    ],
  },
  {
    id: 2,
    question: 'Bagaimana kebiasaanmu mencatat materi saat berada di kelas atau ruang kuliah?',
    options: [
      {
        id: '2a',
        style: 'visual',
        text: 'Memakai stabilo warna-warni, simbol, atau skema agar catatan enak dilihat.',
      },
      {
        id: '2b',
        style: 'auditori',
        text: 'Lebih fokus mendengarkan dulu, kadang merekam atau mencatat poin singkat saja.',
      },
      {
        id: '2c',
        style: 'kinestetik',
        text: 'Menulis ulang dengan kata-kata sendiri sambil menggerakkan tangan atau pulpen.',
      },
    ],
  },
  {
    id: 3,
    question: 'Ketika kamu lupa suatu rumus atau istilah penting saat belajar, apa yang biasanya membantumu mengingatnya kembali?',
    options: [
      {
        id: '3a',
        style: 'visual',
        text: 'Membayangkan posisi tulisan atau gambarnya di halaman buku catatan.',
      },
      {
        id: '3b',
        style: 'auditori',
        text: 'Mengingat kembali nada suara atau kalimat yang diucapkan saat materi dijelaskan.',
      },
      {
        id: '3c',
        style: 'kinestetik',
        text: 'Mengingat langkah pengerjaan atau gerakan saat kamu mempraktikkannya.',
      },
    ],
  },
  {
    id: 4,
    question: 'Jika harus belajar mandiri di rumah atau kos, suasana seperti apa yang paling bikin kamu betah?',
    options: [
      {
        id: '4a',
        style: 'visual',
        text: 'Meja belajar rapi, pencahayaan terang, dan jauh dari benda yang mengganggu pandangan.',
      },
      {
        id: '4b',
        style: 'auditori',
        text: 'Suasana tenang dari suara bising, atau ditemani musik instrumental ringan.',
      },
      {
        id: '4c',
        style: 'kinestetik',
        text: 'Bisa bebas bergerak, ganti posisi duduk, atau sesekali jalan-jalan kecil.',
      },
    ],
  },
  {
    id: 5,
    question: 'Saat mengerjakan tugas kelompok, peran apa yang paling sering kamu ambil?',
    options: [
      {
        id: '5a',
        style: 'visual',
        text: 'Merancang tampilan slide presentasi, infografis, atau merapikan alur materi.',
      },
      {
        id: '5b',
        style: 'auditori',
        text: 'Memimpin diskusi, bertukar pendapat, atau menjadi juru bicara saat presentasi.',
      },
      {
        id: '5c',
        style: 'kinestetik',
        text: 'Menyiapkan alat peraga, menguji proyek, atau langsung mengeksekusi bagian teknis.',
      },
    ],
  },
  {
    id: 6,
    question: 'Sumber belajar tambahan mana yang paling sering kamu cari di luar jam sekolah atau kuliah?',
    options: [
      {
        id: '6a',
        style: 'visual',
        text: 'Rangkuman bergambar, slide PDF, atau video tutorial dengan visualisasi menarik.',
      },
      {
        id: '6b',
        style: 'auditori',
        text: 'Podcast edukasi, rekaman kuliah, atau belajar bareng teman lewat tanya jawab.',
      },
      {
        id: '6c',
        style: 'kinestetik',
        text: 'Tryout interaktif, proyek mini, atau studi kasus yang bisa langsung dicoba.',
      },
    ],
  },
  {
    id: 7,
    question: 'Apa hal yang paling mudah membuat konsentrasimu buyar saat sedang belajar?',
    options: [
      {
        id: '7a',
        style: 'visual',
        text: 'Tampilan materi yang terlalu padat teks tanpa jeda, atau meja yang berantakan.',
      },
      {
        id: '7b',
        style: 'auditori',
        text: 'Suara obrolan orang di sekitar atau kebisingan yang tiba-tiba muncul.',
      },
      {
        id: '7c',
        style: 'kinestetik',
        text: 'Harus duduk diam terlalu lama tanpa aktivitas fisik atau jeda istirahat.',
      },
    ],
  },
  {
    id: 8,
    question: 'Menjelang presentasi atau ujian lisan, cara persiapan mana yang paling sering kamu lakukan?',
    options: [
      {
        id: '8a',
        style: 'visual',
        text: 'Membaca ulang poin-poin utama di catatan atau slide sambil membayangkan urutannya.',
      },
      {
        id: '8b',
        style: 'auditori',
        text: 'Berlatih mengucapkan materi dengan suara lantang seolah sedang menjelaskan ke orang lain.',
      },
      {
        id: '8c',
        style: 'kinestetik',
        text: 'Latihan sambil berdiri, memakai gestur tangan, atau simulasi langsung di depan cermin.',
      },
    ],
  },
];

export const LEARNING_STYLES = {
  visual: {
    id: 'visual',
    name: 'Visual',
    tagline: 'Belajar paling efektif lewat gambar, pola, dan tata letak yang terstruktur.',
    description:
      'Kamu cenderung lebih mudah menangkap dan mengingat informasi ketika disajikan dalam bentuk visual—seperti diagram, grafik, peta konsep, warna, atau video. Otakmu memproses hubungan antaride dengan cepat saat kamu bisa melihat gambaran besarnya secara langsung.',
    strengths: [
      'Cepat memahami pola, grafik, dan informasi yang tersusun rapi.',
      'Memiliki ingatan visual yang kuat terhadap letak catatan atau ilustrasi.',
      'Terampil merangkum materi kompleks menjadi skema atau mind map.',
    ],
    tips: [
      'Gunakan mind map, flowchart, atau tabel perbandingan saat merangkum bab baru.',
      'Manfaatkan kode warna (stabilo atau sticky notes) untuk membedakan konsep utama dan contoh.',
      'Tonton video pembelajaran yang menampilkan animasi atau papan tulis interaktif.',
      'Rapikan area belajar agar pandanganmu tidak terdistraksi benda yang menumpuk.',
    ],
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    accentText: 'text-indigo-700',
    accentBg: 'bg-indigo-600',
    accentSoft: 'bg-indigo-50',
  },
  auditori: {
    id: 'auditori',
    name: 'Auditori',
    tagline: 'Menyerap materi lebih tajam lewat suara, diskusi, dan penjelasan lisan.',
    description:
      'Kamu belajar paling baik ketika mendengar dan berbicara. Penjelasan lisan, diskusi kelompok, tanya jawab, hingga membaca materi dengan suara pelan membantu otakmu mengolah informasi lebih dalam dibanding sekadar membaca teks secara diam.',
    strengths: [
      'Peka terhadap intonasi, alur cerita, dan detail dari penjelasan lisan.',
      'Mudah mengingat materi setelah mendiskusikannya bersama teman.',
      'Mampu menjelaskan kembali konsep rumit dengan bahasa lisan yang runtut.',
    ],
    tips: [
      'Rekam penjelasan penting (dengan izin) atau dengarkan podcast edukasi saat perjalanan.',
      'Gunakan teknik "mengajar orang lain" dengan mengucapkan ulang materi pakai bahasamu sendiri.',
      'Bentuk kelompok belajar kecil untuk sesi tanya jawab dan bedah soal bersama.',
      'Cari tempat belajar yang minim kebisingan percakapan agar fokusmu tetap terjaga.',
    ],
    badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
    accentText: 'text-teal-700',
    accentBg: 'bg-teal-600',
    accentSoft: 'bg-teal-50',
  },
  kinestetik: {
    id: 'kinestetik',
    name: 'Kinestetik',
    tagline: 'Paling cepat paham saat langsung praktik, mencoba, dan terlibat aktif.',
    description:
      'Kamu memahami sesuatu dengan optimal melalui pengalaman langsung dan gerakan. Duduk pasif terlalu lama justru membuatmu cepat bosan; kamu butuh menyentuh, mencoba latihan soal, membuat proyek, atau mengaitkan teori dengan situasi nyata.',
    strengths: [
      'Cepat menguasai keterampilan praktis melalui uji coba langsung.',
      'Tidak takut mencoba soal menantang atau proyek berbasis eksperimen.',
      'Memiliki energi belajar tinggi saat dilibatkan dalam aktivitas aktif.',
    ],
    tips: [
      'Jangan hanya membaca teori—langsung kerjakan latihan soal atau studi kasus setelah memahami dasar.',
      'Gunakan metode belajar singkat dengan jeda gerak (misalnya 25 menit fokus, 5 menit peregangan).',
      'Buat flashcard fisik atau tulis ulang poin penting dengan tangan untuk memperkuat ingatan.',
      'Belajar sambil berjalan pelan atau mengubah posisi duduk saat mulai merasa jenuh.',
    ],
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    accentText: 'text-amber-700',
    accentBg: 'bg-amber-600',
    accentSoft: 'bg-amber-50',
  },
};
