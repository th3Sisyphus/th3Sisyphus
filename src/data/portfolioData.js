// src/data/portfolioData.js
// Tanpa level bar / persentase / tier kemahiran untuk skill apa pun.

export const playerProfile = {
  name: "Yehezkiel Darren Putra Wardoyo",
  handle: "th3Sisyphus",
  title: "durenzz",
  role: "Junior AI Engineer (Game AI) & Full-Stack Developer",
  bioShort:
    "Manusia biasa yang sedang belajar menjadi lebih profesional di bidang yang ditekuni. Seorang pribadi yang mampu bekerja dengan baik secara berkelompok, menyukai eksplorasi kecerdasan buatan di dalam video game, arsitektur web, musik, dan seduhan kopi manual.",
  location: "Sleman, Yogyakarta / Indonesia",
  hobbies: [
    "Main Game",
    "Main Piano",
    "Main Gitar",
    "Mendengarkan Musik",
    "Home Brewer",
  ],
  currentStatus: {
    updatedAt: "10 Desember 2026",
    currentObsession: "Bermain Growtopia & ngulik semua metode seduh V60",
  },
  socials: {
    github: "https://github.com/th3Sisyphus",
    linkedin: "https://www.linkedin.com/in/yehezkiel-darren-304bb1352/",
    instagram: "https://www.instagram.com/darrenpw_/",
    email: "darren.wardoyo@gmail.com",
  },
};

export const projectCategories = ["All", "AI & Game Dev", "Web & Systems"];

export const projectsData = [
  {
    id: 1,
    title: "Wave of Zombies",
    category: "AI & Game Dev",
    subtitle: "2D Top-Down Survival Shooter",
    description:
      "Game survival shooter 2D yang dibangun dari nol. Mengimplementasikan sistem wave spawner dinamis, pathfinding musuh, manajemen state senjata, dan optimasi performa objek.",
    image: "/assets/project-wave-of-zombies.png",
    tech: ["Python", "Pygame", "Game Loop", "AI Pathfinding"],
    link: "https://github.com/th3Sisyphus/hz-grafga-projek",
  },
  {
    id: 2,
    title: "Kameka",
    category: "Web & Systems",
    subtitle: "Full-Stack Web Platform",
    description:
      "Pengembangan aplikasi web modern dengan arsitektur database relasional yang terstruktur, antarmuka responsif, dan manajemen alur data backend yang rapi.",
    image: "/assets/project-kameka.jpg",
    tech: ["PHP", "Laravel", "JavaScript", "MariaDB", "Tailwind CSS"],
    link: "https://github.com/th3Sisyphus/katalog-kafe-laravel-6",
  },
  {
    id: 3,
    title: "Celoteh",
    category: "AI & Game Dev",
    subtitle: "Aplikasi Pembelajaran Bahasa Indonesia (NLP)",
    description:
      "Aplikasi pembelajaran bahasa Indonesia berbasis cerita rakyat untuk anak melalui cerita tanya jawab antara anak dan narator. Berisi 3 menu (cerita rakyat, flashcard hewan, flashcard buah) yang membuat latihan bahasa Indonesia terasa seperti bercakap dengan narator, bukan mengerjakan ujian.",
    image: "/assets/project-celoteh.jpg",
    tech: [
      "Python",
      "Streamlit",
      "scikit-learn",
      "NumPy",
      "Piper",
      "gTTS",
      "edge-TTS",
      "pyttsx3",
      "SpeechRecognition",
      "uv",
      "Docker",
    ],
    link: "https://github.com/th3Sisyphus/uas-nlp",
  },
  {
    id: 4,
    title: "CBAM",
    category: "Web & Systems",
    subtitle: "Pemantau Emisi Tertanam Karbon (Magang V-TEKI)",
    description:
      "Aplikasi web untuk menghitung emisi tertanam spesifik (SEE) per ton produk dari 10 kategori dokumen operasional perusahaan (tagihan PLN, faktur BBM, rekap pupuk, manifest limbah, dan lainnya). Dokumen dibaca otomatis, diperiksa oleh perusahaan, lalu disetujui oleh admin peninjau sebelum periode dikunci dan laporan final diterbitkan.",
    image: "/assets/project-cbam.jpg",
    tech: [
      "Python 3.11+",
      "FastAPI",
      "SQLAlchemy 2",
      "PyMySQL",
      "MySQL 8",
      "Next.js 15",
      "React 19",
      "TypeScript",
      "CSS",
      "Tesseract",
      "openpyxl",
      "pdfplumber",
    ],
    link: "https://github.com/Thomasw278/V-TEKI-Intern",
  },
  {
    id: 5,
    title: "CMS KnowledgeHub",
    category: "Web & Systems",
    subtitle: "Portal Informasi Internal (Manajemen Konten Web)",
    description:
      "Aplikasi portal informasi internal yang mengelola dan menyajikan berbagai konten sehari-hari pada sebuah instansi.",
    image: "/assets/project-knowledgehub.png",
    tech: ["Drupal", "MariaDB", "Docker"],
    link: "https://github.com/th3Sisyphus/knowledgehub",
  },
];

export const questsData = [
  {
    id: "quest-intern",
    period: "Magang · 6 Bulan",
    title: "Software Developer Intern",
    organization: "V-TEKI",
    description:
      "Proyek magang selama 6 bulan membuat aplikasi web pemantau Emisi Tertanam Karbon (CBAM) untuk menghitung emisi tertanam spesifik (SEE) per ton produk dari dokumen operasional perusahaan hingga penerbitan laporan final.",
    type: "Internship",
    tags: ["CBAM", "FastAPI", "Next.js", "MySQL", "OCR"],
  },
  {
    id: "quest-2",
    period: "Masa Kuliah",
    title: "Informatics Engineering Excavation",
    organization: "Universitas Kristen Duta Wacana (UKDW)",
    description:
      "Mendalami rekayasa perangkat lunak, kecerdasan buatan terapan, struktur data, dan pengembangan sistem web full-stack maupun game.",
    type: "Guild History",
    tags: ["Software Engineering", "Applied AI", "Full-Stack"],
  },
  {
    id: "quest-3",
    period: "Ongoing",
    title: "Home Brewer & Musician Journey",
    organization: "Personal Life",
    description:
      "Mengulik variabel seduhan kopi V60 (rasio, suhu, grind size), bermain piano dan gitar, serta menjaga kewarasan lewat musik dan game.",
    type: "Side Quest",
    tags: ["V60", "Piano", "Gitar"],
  },
  {
    id: "quest-4",
    period: "2026",
    title: "ANIMIT Project Lead",
    organization: "Academic Software Architecture Group",
    description:
      "Memimpin arsitektur rekayasa untuk aplikasi streaming konten desktop: menyusun data flow diagram, skema database yang konsisten, serta parameter validasi anti-cheat.",
    type: "Guild History",
    tags: ["System Architecture", "Anti-Cheat Validation", "Data Flow Diagrams"],
  },
];

export const fieldNoteCategories = [
  "All",
  "Game AI & Tech",
  "Coffee & Music",
  "Thoughts",
];

export const fieldNotesData = [
  {
    id: "note-2",
    title: "Catatan Seduh V60: Mencari Sweet Spot",
    date: "2026-11-01",
    category: "Coffee & Music",
    status: "Seedling",
    summary:
      "Log eksperimen rasio air, suhu, dan teknik pouring untuk mengeluarkan karakter terbaik dari biji kopi.",
    content: `Catatan ini masih berupa draf. Resep lengkap akan ditulis setelah eksperimen selesai.

Variabel yang sedang diulik: rasio kopi dan air, suhu air, ukuran gilingan, serta teknik tuang. Satu variabel diubah per seduhan, supaya perbedaan rasa bisa ditelusuri penyebabnya.`,
  },
];

// TANPA LEVEL BAR - hanya nama, kategori, dan deskripsi fungsi
export const inventoryData = {
  techArsenal: [
    {
      id: "tech-1",
      name: "HTML + CSS + JS",
      tag: "Language",
      category: "Core Web",
      desc: "Fondasi antarmuka web interaktif dan styling kustom.",
    },
    {
      id: "tech-2",
      name: "Node.js",
      tag: "Language",
      category: "Runtime & Backend",
      desc: "Eksekusi JavaScript sisi server dan tooling modern.",
    },
    {
      id: "tech-3",
      name: "PHP & Laravel",
      tag: "Framework",
      category: "Full-Stack Framework",
      desc: "Pengembangan aplikasi web skala penuh yang kokoh dan terstruktur.",
    },
    {
      id: "tech-4",
      name: "Python",
      tag: "Language",
      category: "AI & Scripting",
      desc: "Bahasa utama untuk eksperimen Game AI, logika algoritma, dan prototipe.",
    },
    {
      id: "tech-5",
      name: "MariaDB",
      tag: "Database",
      category: "Relational DB",
      desc: "Manajemen basis data relasional untuk aplikasi produksi.",
    },
    {
      id: "tech-6",
      name: "PostgreSQL",
      tag: "Database",
      category: "Relational DB",
      desc: "Sistem database tingkat lanjut dengan integritas data tinggi.",
    },
  ],
  personalGear: [
    {
      id: "gear-1",
      name: "Lenovo Ideapad Gaming 3 15 series",
      category: "Workstation",
      desc: "Mesin utama untuk ngoding, eksperimen AI, dan render.",
    },
    {
      id: "gear-2",
      name: "V60 Dripper + Grinder + Kettle",
      category: "Coffee Rig",
      desc: "Senjata utama home brewer setiap pagi dan malam.",
    },
    {
      id: "gear-3",
      name: "Piano & Gitar",
      category: "Instruments",
      desc: "Pelarian terbaik saat butuh jeda dari layar monitor.",
    },
    {
      id: "gear-4",
      name: "Nakamichi TW018ENC",
      category: "Audio",
      desc: "Teman setia mendengarkan musik sambil menyusun kode.",
    },
  ],
  tavernLogs: [
    {
      id: "log-1",
      name: "Growtopia",
      category: "Game",
      desc: "Aktif trading dan investasi item di dalam ekonomi game.",
    },
    {
      id: "log-2",
      name: "Eksplorasi Metode V60",
      category: "Coffee",
      desc: "Mencoba berbagai biji single origin dan variasi teknik tuangan.",
    },
    {
      id: "log-3",
      name: "Sesi Piano & Gitar",
      category: "Music",
      desc: "Latihan lagu favorit di sela-sela ngoding dan aktivitas harian.",
    },
  ],
};

export const spotifyPlaylists = [
  {
    id: "4rigwvM1wwHTc5xeQqCScL",
    code: "TAPE #01",
    title: "Playlist 01",
    url: "https://open.spotify.com/playlist/4rigwvM1wwHTc5xeQqCScL",
  },
  {
    id: "6F1owFwNmbZRTEKdZQQk0u",
    code: "TAPE #02",
    title: "Playlist 02",
    url: "https://open.spotify.com/playlist/6F1owFwNmbZRTEKdZQQk0u",
  },
];

export const animeData = {
  quote: {
    romaji: "Yōkoso, watashi no Soul Society",
    japanese: "ようこそ私のソウルソサエティへ",
    translation: "Welcome to my Soul Society",
    character: "Sosuke Aizen",
    anime: "Bleach",
    image: "/assets/anime-quote-aizen.jpg",
  },
  tabs: [
    { id: "favorites", label: "Favorit", railLabel: "MOST FAVORITE", stageTitle: "All-Time Favorites" },
    { id: "completed", label: "Finished", railLabel: "FINISHED LOG", stageTitle: "Finished Archive" },
    { id: "ongoing", label: "Ongoing", railLabel: "NOW WATCHING", stageTitle: "Currently Ongoing" },
    { id: "characters", label: "Characters", railLabel: "FAV CHARACTER", stageTitle: "Favorite Character" },
  ],
  items: {
    favorites: [
      { id: "fav-naruto", title: "Naruto", tag: "Favorite", subtitle: "Action · Ninja", note: "Salah satu serial shonen favorit sepanjang masa.", image: null },
      { id: "fav-bleach", title: "Bleach", tag: "Favorite", subtitle: "Action · Soul Society", note: "Gaya visual, arc Soul Society, dan karakter ikonik.", image: null },
      { id: "fav-hxh", title: "Hunter x Hunter", tag: "Favorite", subtitle: "Adventure · Nen System", note: "Sistem kekuatan Nen dan alur cerita yang tajam.", image: null },
    ],
    completed: [
      { id: "done-sakamoto", title: "Sakamoto Days", tag: "Finished", subtitle: "Action · Comedy", note: "Sudah selesai ditonton.", image: null },
      { id: "done-bleach", title: "Bleach", tag: "Finished", subtitle: "Action · Supernatural", note: "Sudah selesai ditonton.", image: null },
      { id: "done-naruto", title: "Naruto", tag: "Finished", subtitle: "Action · Ninja", note: "Sudah selesai ditonton.", image: null },
      { id: "done-hxh", title: "Hunter x Hunter", tag: "Finished", subtitle: "Adventure · Fantasy", note: "Sudah selesai ditonton.", image: null },
      { id: "done-mashle", title: "Mashle", tag: "Finished", subtitle: "Action · Comedy", note: "Sudah selesai ditonton.", image: null },
      { id: "done-mha", title: "My Hero Academia", tag: "Finished", subtitle: "Action · Superhero", note: "Sudah selesai ditonton.", image: null },
      { id: "done-jjk", title: "Jujutsu Kaisen", tag: "Finished", subtitle: "Action · Dark Fantasy", note: "Sudah selesai ditonton.", image: null },
    ],
    ongoing: [
      { id: "on-7ds", title: "7 Deadly Sins", tag: "Ongoing", subtitle: "Action · Fantasy", note: "Sedang diikuti.", image: null },
      { id: "on-sbr", title: "Steel Ball Run", tag: "Ongoing", subtitle: "JoJo Part 7 · Action", note: "Sedang diikuti.", image: null },
      { id: "on-bc", title: "Black Clover", tag: "Ongoing", subtitle: "Action · Magic", note: "Sedang diikuti.", image: null },
    ],
    characters: [
      { id: "char-hisoka", title: "Hisoka Morrow", tag: "Character", subtitle: "Hunter x Hunter", note: "Karakter favorit dari serial Hunter x Hunter.", image: null },
    ],
  },
};

export const channelsData = [
  {
    id: "github",
    tag: "HUB",
    name: "GitHub Network",
    address: "github.com/th3Sisyphus",
    url: playerProfile.socials.github,
  },
  {
    id: "linkedin",
    tag: "LINK",
    name: "LinkedIn Profile",
    address: "linkedin.com/in/yehezkiel-darren",
    url: playerProfile.socials.linkedin,
  },
  {
    id: "instagram",
    tag: "SNAP",
    name: "Instagram",
    address: "@darrenpw_",
    url: playerProfile.socials.instagram,
  },
  {
    id: "email",
    tag: "MAIL",
    name: "Direct Transmission",
    address: playerProfile.socials.email,
    url: `mailto:${playerProfile.socials.email}`,
  },
];

// Agregat kompatibilitas untuk import lama `portfolioData`
export const portfolioData = {
  profile: playerProfile,
  projects: projectsData,
  quests: questsData,
  notes: fieldNotesData,
  inventory: inventoryData,
  playlists: spotifyPlaylists,
  anime: animeData,
  channels: channelsData,
};
