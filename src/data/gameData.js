export const ISLANDS = [
  {
    id: 'istima',
    title: "Wadi Al-Istima'",
    arabicTitle: "وَادِي الِاسْتِمَاعِ",
    maharah: "Maharah Istima' (Menyimak)",
    guardian: "Syekh Sami' Al-Hakim",
    mapPos: { x: 14, y: 64 },
    description: "Berlayar menyusuri lautan biru sambil mendengarkan petunjuk suara penjaga lembah lebih cepat dari sainganmu!",
    color: "from-sky-500 via-blue-600 to-indigo-700",
    badgeBg: "bg-sky-500",
    keyName: "Kunci Permata Biru (Miftah Al-Istima')"
  },
  {
    id: 'kalam',
    title: "Suq Al-Kalam",
    arabicTitle: "سُوقُ الْكَلَامِ",
    maharah: "Maharah Kalam (Berbicara)",
    guardian: "Tajir Tariq Al-Fasih",
    mapPos: { x: 38, y: 36 },
    description: "Berlari melintasi jalur pasar kuno dan ucapkan kalimat bahasa Arab dengan fasih di hadapan pedagang.",
    color: "from-emerald-400 via-teal-600 to-emerald-800",
    badgeBg: "bg-emerald-500",
    keyName: "Kunci Permata Zamrud (Miftah Al-Kalam)"
  },
  {
    id: 'qiraah',
    title: "Maktabah Al-Qira'ah",
    arabicTitle: "مَكْتَبَةُ الْقِرَاءَةِ",
    maharah: "Maharah Qira'ah (Membaca)",
    guardian: "Ustadzah Layla Al-Katibah",
    mapPos: { x: 64, y: 62 },
    description: "Berlari melintasi padang pasir keemasan dan pecahkan teka-teki manuskrip kuno sebelum Faris menyalipmu!",
    color: "from-amber-400 via-orange-500 to-rose-600",
    badgeBg: "bg-orange-500",
    keyName: "Kunci Permata Emas (Miftah Al-Qira'ah)"
  },
  {
    id: 'kitabah',
    title: "Burj Al-Kitabah",
    arabicTitle: "بُرْجُ الْكِتَابَةِ",
    maharah: "Maharah Kitabah (Menulis)",
    guardian: "Al-Mu'allim Zayd",
    mapPos: { x: 86, y: 32 },
    description: "Pacu langkahmu mendaki puncak menara dengan menyusun prasasti bahasa Arab secara tepat.",
    color: "from-fuchsia-600 via-purple-700 to-indigo-900",
    badgeBg: "bg-purple-600",
    keyName: "Kunci Permata Ungu (Miftah Al-Kitabah)"
  }
];

export const QUIZIZZ_OPTION_THEMES = [
  {
    label: "أ",
    idle: "bg-sky-500 hover:bg-sky-400 border-sky-700 text-white shadow-[0_5px_0_rgb(3,105,161)]",
  },
  {
    label: "ب",
    idle: "bg-teal-500 hover:bg-teal-400 border-teal-700 text-white shadow-[0_5px_0_rgb(15,118,110)]",
  },
  {
    label: "ج",
    idle: "bg-amber-500 hover:bg-amber-400 border-amber-700 text-white shadow-[0_5px_0_rgb(180,83,9)]",
  },
  {
    label: "د",
    idle: "bg-fuchsia-600 hover:bg-fuchsia-500 border-fuchsia-800 text-white shadow-[0_5px_0_rgb(134,25,143)]",
  }
];

export const ISTIMA_QUESTIONS = [
  {
    id: 1,
    sceneEmoji: "🏫🌅",
    sceneLabel: "Suasana Pagi di Gerbang Sekolah",
    audioText: "أَنَا أَذْهَبُ إِلَى الْمَدْرَسَةِ فِي الصَّبَاحِ",
    hint: "Perhatikan kata 'الْمَدْرَسَةِ' (sekolah) dan 'الصَّبَاحِ' (pagi).",
    question: "Apa maksud kalimat yang diucapkan oleh Syekh Sami'?",
    options: [
      "Saya pergi ke sekolah pada pagi hari",
      "Saya pulang dari pasar pada sore hari",
      "Saya membaca buku di perpustakaan",
      "Saya menulis pelajaran di dalam kelas"
    ],
    correctIndex: 0,
    vocab: { arabic: "الْمَدْرَسَةُ", meaning: "Sekolah" }
  },
  {
    id: 2,
    sceneEmoji: "🖊️🪵",
    sceneLabel: "Meja Kayu di Ruang Belajar",
    audioText: "هَذَا قَلَمٌ جَدِيدٌ عَلَى الْمَكْتَبِ",
    hint: "Dengarkan benda yang disebutkan: 'قَلَمٌ' dan tempatnya 'الْمَكْتَبِ'.",
    question: "Benda apa yang berada di atas meja menurut audio?",
    options: [
      "Buku yang tebal",
      "Pena yang baru",
      "Tas yang besar",
      "Penggaris panjang"
    ],
    correctIndex: 1,
    vocab: { arabic: "قَلَمٌ جَدِيدٌ", meaning: "Pena baru" }
  },
  {
    id: 3,
    sceneEmoji: "☕♨️",
    sceneLabel: "Kedai Minuman Hangat",
    audioText: "يَشْرَبُ أَحْمَدُ الشَّايَ السَّاخِنَ",
    hint: "Kata kerja 'يَشْرَبُ' berarti minum.",
    question: "Apa yang sedang dilakukan oleh Ahmad?",
    options: [
      "Makan roti",
      "Minum susu dingin",
      "Minum teh panas",
      "Memasak nasi"
    ],
    correctIndex: 2,
    vocab: { arabic: "الشَّايُ السَّاخِنُ", meaning: "Teh panas" }
  },
  {
    id: 4,
    sceneEmoji: "🏡🕌",
    sceneLabel: "Perkampungan Dekat Masjid",
    audioText: "بَيْتِي قَرِيبٌ مِنَ الْمَسْجِدِ الْكَبِيرِ",
    hint: "Perhatikan kata 'قَرِيبٌ' (dekat) dan 'الْمَسْجِدِ'.",
    question: "Di mana letak rumah pembicara?",
    options: [
      "Jauh dari stasiun",
      "Di samping rumah sakit",
      "Di depan pasar tradisional",
      "Dekat dengan masjid besar"
    ],
    correctIndex: 3,
    vocab: { arabic: "قَرِيبٌ مِنْ", meaning: "Dekat dari" }
  }
];

export const KALAM_QUESTIONS = [
  {
    id: 1,
    npcPromptArabic: "السَّلَامُ عَلَيْكُمْ، كَيْفَ حَالُكَ يَا أَخِي؟",
    npcPromptMeaning: "Assalamu'alaikum, bagaimana kabarmu wahai saudaraku?",
    targetArabic: "وَعَلَيْكُمُ السَّلَامُ، أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ",
    targetPlain: "وعليكم السلام انا بخير والحمد لله",
    targetTransliteration: "Wa'alaikumussalam, ana bikhairin walhamdulillah",
    meaning: "Wa'alaikumussalam, saya baik-baik saja alhamdulillah",
    vocab: { arabic: "بِخَيْرٍ", meaning: "Baik-baik saja" }
  },
  {
    id: 2,
    npcPromptArabic: "مَا اسْمُكَ وَمِنْ أَيْنَ أَنْتَ؟",
    npcPromptMeaning: "Siapa namamu dan dari mana asalmu?",
    targetArabic: "اسْمِي طَالِبٌ وَأَنَا مِنْ إِنْدُونِيسِيَا",
    targetPlain: "اسمي طالب وانا من اندونيسيا",
    targetTransliteration: "Ismi Thalib wa ana min Indunisiya",
    meaning: "Namaku Thalib dan saya berasal dari Indonesia",
    vocab: { arabic: "مِنْ أَيْنَ", meaning: "Dari mana" }
  },
  {
    id: 3,
    npcPromptArabic: "مَاذَا تُرِيدُ أَنْ تَشْتَرِيَ فِي السُّوقِ؟",
    npcPromptMeaning: "Apa yang ingin kamu beli di pasar?",
    targetArabic: "أُرِيدُ أَنْ أَشْتَرِيَ الْكِتَابَ وَالْقَلَمَ",
    targetPlain: "اريد ان اشتري الكتاب والقلم",
    targetTransliteration: "Uridu an ashtariyal kitaba wal qalama",
    meaning: "Saya ingin membeli buku dan pena",
    vocab: { arabic: "أَشْتَرِي", meaning: "Saya membeli" }
  }
];

export const QIRAAH_QUESTIONS = [
  {
    id: 1,
    title: "فِي الْفَصْلِ (Di Dalam Kelas)",
    passageWords: [
      { ar: "يَدْخُلُ", id: "masuk" },
      { ar: "الْأُسْتَاذُ", id: "pak guru" },
      { ar: "الْفَصْلَ", id: "kelas" },
      { ar: "فِي", id: "pada" },
      { ar: "السَّاعَةِ", id: "jam" },
      { ar: "السَّابِعَةِ", id: "ketujuh (07.00)" },
      { ar: "صَبَاحًا.", id: "pagi." },
      { ar: "ثُمَّ", id: "Kemudian" },
      { ar: "يَكْتُبُ", id: "dia menulis" },
      { ar: "الدَّرْسَ", id: "pelajaran" },
      { ar: "عَلَى", id: "di atas" },
      { ar: "السَّبُّورَةِ", id: "papan tulis" },
      { ar: "الْبَيْضَاءِ.", id: "putih." }
    ],
    question: "Pukul berapa Pak Guru masuk ke dalam kelas?",
    options: [
      "Pukul 06.00 pagi",
      "Pukul 07.00 pagi",
      "Pukul 08.00 pagi",
      "Pukul 09.00 pagi"
    ],
    correctIndex: 1,
    vocab: { arabic: "السَّبُّورَةُ", meaning: "Papan tulis" }
  },
  {
    id: 2,
    title: "أُسْرَتِي السَّعِيدَةُ (Keluargaku yang Bahagia)",
    passageWords: [
      { ar: "أَبِي", id: "Ayahku" },
      { ar: "طَبِيبٌ", id: "seorang dokter" },
      { ar: "يَعْمَلُ", id: "bekerja" },
      { ar: "فِي", id: "di" },
      { ar: "الْمُسْتَشْفَى،", id: "rumah sakit," },
      { ar: "وَأُمِّي", id: "dan ibuku" },
      { ar: "مُدَرِّسَةٌ", id: "seorang guru" },
      { ar: "تُعَلِّمُ", id: "mengajar" },
      { ar: "اللُّغَةَ", id: "bahasa" },
      { ar: "الْعَرَبِيَّةَ.", id: "Arab." }
    ],
    question: "Apa profesi ibu dari penulis teks di atas?",
    options: [
      "Dokter di rumah sakit",
      "Pedagang di pasar",
      "Guru Bahasa Arab",
      "Insinyur bangunan"
    ],
    correctIndex: 2,
    vocab: { arabic: "الْمُسْتَشْفَى", meaning: "Rumah sakit" }
  },
  {
    id: 3,
    title: "مَكْتَبَةُ الْمَدْرَسَةِ (Perpustakaan Sekolah)",
    passageWords: [
      { ar: "فِي", id: "Di" },
      { ar: "مَدْرَسَتِي", id: "sekolahku" },
      { ar: "مَكْتَبَةٌ", id: "perpustakaan" },
      { ar: "وَاسِعَةٌ", id: "yang luas" },
      { ar: "وَنَظِيفَةٌ.", id: "dan bersih." },
      { ar: "يَقْرَأُ", id: "Membaca" },
      { ar: "الطُّلَّابُ", id: "para siswa" },
      { ar: "الْكُتُبَ", id: "buku-buku" },
      { ar: "وَالْمَجَلَّاتِ", id: "dan majalah" },
      { ar: "بِهُدُوءٍ.", id: "dengan tenang." }
    ],
    question: "Bagaimana keadaan perpustakaan sekolah menurut teks?",
    options: [
      "Kecil dan sempit",
      "Luas dan bersih",
      "Ramai dan bising",
      "Tutup di siang hari"
    ],
    correctIndex: 1,
    vocab: { arabic: "وَاسِعَةٌ", meaning: "Luas" }
  }
];

export const KITABAH_QUESTIONS = [
  {
    id: 1,
    type: "arrange",
    instruction: "Susunlah potongan kata berikut menjadi Jumlah Fi'liyah yang benar (Siswa membaca buku):",
    scrambledWords: ["الْكِتَابَ", "الطَّالِبُ", "يَقْرَأُ"],
    correctOrder: ["يَقْرَأُ", "الطَّالِبُ", "الْكِتَابَ"],
    meaning: "Siswa itu membaca buku",
    vocab: { arabic: "يَقْرَأُ الطَّالِبُ", meaning: "Siswa membaca" }
  },
  {
    id: 2,
    type: "arrange",
    instruction: "Susunlah kata-kata ini menjadi kalimat sempurna (Fatimah pergi ke masjid):",
    scrambledWords: ["الْمَسْجِدِ", "فَاطِمَةُ", "إِلَى", "تَذْهَبُ"],
    correctOrder: ["تَذْهَبُ", "فَاطِمَةُ", "إِلَى", "الْمَسْجِدِ"],
    meaning: "Fatimah pergi ke masjid",
    vocab: { arabic: "تَذْهَبُ إِلَى", meaning: "Dia (pr) pergi ke" }
  },
  {
    id: 3,
    type: "type",
    instruction: "Lengkapilah kalimat berikut dengan kata 'الْعَرَبِيَّةَ' menggunakan Keyboard Arab di bawah:",
    prefix: "أَنَا أُحِبُّ اللُّغَةَ",
    suffix: "جِدًّا",
    targetAnswer: "العربية",
    targetWithHarakat: "الْعَرَبِيَّةَ",
    meaning: "Saya sangat mencintai Bahasa Arab",
    vocab: { arabic: "أُحِبُّ", meaning: "Saya mencintai / menyukai" }
  }
];
