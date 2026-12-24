// src/data/portfolioData.js
// 100% English portfolio data for DARREN'S REALM (TH3SISYPHUS).
// Strict constraint: NO skill level bars, percentages, or mastery tiers for any technology.

export const playerProfile = {
  name: "Yehezkiel Darren Putra Wardoyo",
  handle: "th3Sisyphus",
  brand: "TH3SISYPHUS",
  realmTitle: "DARREN'S REALM",
  title: "durenzz",
  role: "Junior AI Engineer (Game AI) & Full-Stack Developer",
  tagline: "Wander through worlds of code, craft & AI.",
  bioShort:
    "An ordinary developer steadily striving to grow sharper in the craft. Collaborative in teams and deeply curious about artificial intelligence in video games, resilient web architecture, music, and manual pour-over coffee.",
  location: "Sleman, Yogyakarta / Indonesia",
  researchFocus: {
    title:
      "Development of a Context-Aware Behaviour Tree Based on Blackboard for Companion NPC Decision-Making",
    image: "/assets/research-indo-nlp.jpg",
    summary:
      "Undergraduate thesis exploring adaptive companion NPC decision architectures by coupling Blackboard shared memory with context-aware Behaviour Trees.",
  },
  hobbies: [
    "Gaming",
    "Piano",
    "Guitar",
    "Listening to Music",
    "Home Brewing",
  ],
  currentStatus: {
    updatedAt: "December 10, 2026",
    currentObsession:
      "Developing a Blackboard-based Behaviour Tree thesis, investing in Growtopia, and dialing in every V60 pour-over method",
  },
  socials: {
    github: "https://github.com/th3Sisyphus",
    linkedin: "https://www.linkedin.com/in/yehezkiel-darren-304bb1352/",
    instagram: "https://www.instagram.com/darrenpw_/",
    email: "darren.wardoyo@gmail.com",
  },
};

export const heroFrames = [
  {
    id: "game-ai",
    label: "Game AI",
    subtitle: "Behaviour Trees & Simulation",
    image: "/assets/realm/frame-game-ai.jpg",
    position: "top-left",
  },
  {
    id: "fullstack",
    label: "Full-Stack Web",
    subtitle: "Systems & Data Architecture",
    image: "/assets/realm/frame-fullstack.jpg",
    position: "bottom-left",
  },
  {
    id: "coffee-music",
    label: "Coffee & Music",
    subtitle: "V60, Piano & Midnight Brews",
    image: "/assets/realm/frame-coffee-music.jpg",
    position: "top-right",
  },
  {
    id: "anime-realm",
    label: "Anime Realm",
    subtitle: "Soul Society & Archive",
    image: "/assets/realm/frame-anime-realm.jpg",
    position: "bottom-right",
  },
];

export const crystalsData = [
  {
    id: "ai-game",
    index: "01",
    title: "AI & Game Dev",
    subtitle: "Autonomous Logic & Interactive Worlds",
    accent: "#22d3ee",
    secondary: "#e62429",
    image: "/assets/realm/crystal-ai-world.jpg",
    description:
      "Experiments in adaptive game AI, blackboard-driven companion NPCs, real-time survival mechanics, and conversational NLP storytelling.",
    projectIds: [1, 3],
  },
  {
    id: "systems",
    index: "02",
    title: "Full-Stack Systems",
    subtitle: "Resilient Backends & Structured Data",
    accent: "#f59e0b",
    secondary: "#22d3ee",
    image: "/assets/realm/crystal-systems-world.jpg",
    description:
      "Production-oriented web platforms, automated document ingestion pipelines, relational database modeling, and internal content portals.",
    projectIds: [4, 2, 5],
  },
  {
    id: "personal",
    index: "03",
    title: "Personal Realm",
    subtitle: "Coffee, Music, Field Notes & Anime",
    accent: "#ff2e4c",
    secondary: "#f59e0b",
    image: "/assets/realm/crystal-personal-world.jpg",
    description:
      "A quieter sanctuary beyond the terminal: V60 pour-over logs, late-night Spotify tapes, piano and guitar sessions, and favorite anime archives.",
    projectIds: [],
  },
];

export const projectCategories = ["All", "AI & Game Dev", "Web & Systems"];

export const projectsData = [
  {
    id: 1,
    slug: "wave-of-zombies",
    code: "01 / 05",
    title: "Wave of Zombies",
    category: "AI & Game Dev",
    subtitle: "2D Top-Down Survival Shooter",
    description:
      "A 2D survival shooter built from scratch. Implements a dynamic wave spawner, enemy pathfinding, weapon state management, and object performance optimization.",
    image: "/assets/project-wave-of-zombies.png",
    pixelImage: "/assets/realm/project-wave-of-zombies-px.jpg",
    sculptType: "turret",
    tech: ["Python", "Pygame", "Game Loop", "AI Pathfinding"],
    link: "https://github.com/th3Sisyphus/hz-grafga-projek",
  },
  {
    id: 4,
    slug: "cbam",
    code: "02 / 05",
    title: "CBAM",
    category: "Web & Systems",
    subtitle: "Embedded Carbon Emission Monitor (V-TEKI Internship)",
    description:
      "A web application that calculates Specific Embedded Emissions (SEE) per ton of product from 10 operational document categories (electricity bills, fuel invoices, fertilizer logs, waste manifests, and more). Documents are parsed automatically, reviewed by the company, and approved by reviewers before locking the period and publishing the final report.",
    image: "/assets/project-cbam.jpg",
    pixelImage: "/assets/realm/project-cbam-px.jpg",
    sculptType: "reactor",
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
    id: 3,
    slug: "celoteh",
    code: "03 / 05",
    title: "Celoteh",
    category: "AI & Game Dev",
    subtitle: "Indonesian Language Learning App (NLP)",
    description:
      "A folklore-based Indonesian language learning app for children featuring interactive Q&A storytelling between the child and a narrator. Includes 3 modes (folklore stories, animal flashcards, and fruit flashcards) designed to feel like a natural conversation rather than a test.",
    image: "/assets/project-celoteh.jpg",
    pixelImage: "/assets/realm/project-celoteh-px.jpg",
    sculptType: "tome",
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
    id: 2,
    slug: "kameka",
    code: "04 / 05",
    title: "Kameka",
    category: "Web & Systems",
    subtitle: "Full-Stack Web Platform",
    description:
      "A modern web application built around a structured relational database architecture, responsive interface, and clean backend data workflow management.",
    image: "/assets/project-kameka.jpg",
    pixelImage: "/assets/realm/project-kameka-px.jpg",
    sculptType: "cube",
    tech: ["PHP", "Laravel", "JavaScript", "MariaDB", "Tailwind CSS"],
    link: "https://github.com/th3Sisyphus/katalog-kafe-laravel-6",
  },
  {
    id: 5,
    slug: "cms-knowledgehub",
    code: "05 / 05",
    title: "CMS KnowledgeHub",
    category: "Web & Systems",
    subtitle: "Internal Information Portal (Web Content Management)",
    description:
      "An internal information portal designed to organize, manage, and present day-to-day operational content across an organization.",
    image: "/assets/project-knowledgehub.png",
    pixelImage: "/assets/realm/project-knowledgehub-px.jpg",
    sculptType: "monolith",
    tech: ["Drupal", "MariaDB", "Docker"],
    link: "https://github.com/th3Sisyphus/knowledgehub",
  },
];

export const questsData = [
  {
    id: "quest-intern",
    period: "Internship · 6 Months",
    title: "Software Developer Intern",
    organization: "V-TEKI",
    description:
      "Built a Carbon Border Adjustment Mechanism (CBAM) web monitor over a 6-month internship to compute Specific Embedded Emissions (SEE) per ton of product from operational documents through automated extraction and final report publication.",
    type: "Internship",
    tags: ["CBAM", "FastAPI", "Next.js", "MySQL", "OCR"],
  },
  {
    id: "quest-2",
    period: "University Years",
    title: "Informatics Engineering Excavation",
    organization: "Duta Wacana Christian University (UKDW)",
    description:
      "Focused on software engineering fundamentals, applied artificial intelligence, data structures, and both full-stack web and game system development.",
    type: "Guild History",
    tags: ["Software Engineering", "Applied AI", "Full-Stack"],
  },
  {
    id: "quest-3",
    period: "Ongoing",
    title: "Home Brewer & Musician Journey",
    organization: "Personal Life",
    description:
      "Dialing in V60 pour-over variables (ratio, temperature, grind size), practicing piano and guitar, and staying grounded through music and games.",
    type: "Side Quest",
    tags: ["V60", "Piano", "Guitar"],
  },
  {
    id: "quest-4",
    period: "2026",
    title: "ANIMIT Project Lead",
    organization: "Academic Software Architecture Group",
    description:
      "Led software architecture for a desktop content streaming application: authored data flow diagrams, enforced consistent database schemas, and defined anti-cheat validation parameters.",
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
    id: "note-1",
    title: "Context-Aware Behaviour Trees via Blackboard",
    date: "2026-12-01",
    category: "Game AI & Tech",
    status: "In Progress",
    summary:
      "Field notes on my undergraduate thesis: decoupling companion NPC perception from decision nodes through a shared Blackboard memory.",
    content: `This research note tracks the design of my undergraduate thesis: "Development of a Context-Aware Behaviour Tree Based on Blackboard for Companion NPC Decision-Making."

Instead of hardcoding brittle transitions between combat, exploration, and player-assist states, a shared Blackboard stores live world facts—player health, threat proximity, cover availability, and recent events—so the Behaviour Tree can evaluate context cleanly every tick.`,
  },
  {
    id: "note-2",
    title: "V60 Pour-Over Log: Hunting the Sweet Spot",
    date: "2026-11-01",
    category: "Coffee & Music",
    status: "Seedling",
    summary:
      "An experiment log tracking brew ratio, water temperature, grind size, and pouring cadence to bring out the best character in single-origin beans.",
    content: `This note is still a working draft. The full recipe matrix will be published once the dialing-in experiments are complete.

Variables currently under test: coffee-to-water ratio, brewing temperature, grind size, and pour pattern. Only one variable changes per brew so every shift in cup sweetness or acidity can be traced cleanly to its cause.`,
  },
];

// NO LEVEL BARS / PERCENTAGES / MASTERY TIERS — equal artifact badges only
export const inventoryData = {
  techArsenal: [
    {
      id: "tech-1",
      name: "HTML + CSS + JS",
      tag: "Language",
      category: "Core Web",
      desc: "Foundation for interactive web interfaces and precision styling.",
    },
    {
      id: "tech-2",
      name: "Node.js",
      tag: "Runtime",
      category: "Runtime & Backend",
      desc: "Server-side JavaScript execution and modern developer tooling.",
    },
    {
      id: "tech-3",
      name: "PHP & Laravel",
      tag: "Framework",
      category: "Full-Stack Framework",
      desc: "Structured full-stack web application development.",
    },
    {
      id: "tech-4",
      name: "Python",
      tag: "Language",
      category: "AI & Scripting",
      desc: "Primary language for Game AI experiments, algorithms, and prototypes.",
    },
    {
      id: "tech-5",
      name: "MariaDB",
      tag: "Database",
      category: "Relational DB",
      desc: "Relational database management for production workloads.",
    },
    {
      id: "tech-6",
      name: "PostgreSQL",
      tag: "Database",
      category: "Relational DB",
      desc: "Advanced relational database system with strong data integrity.",
    },
  ],
  personalGear: [
    {
      id: "gear-1",
      name: "Lenovo Ideapad Gaming 3 15 Series",
      category: "Workstation",
      desc: "Main rig for coding, AI experiments, and 3D rendering.",
    },
    {
      id: "gear-2",
      name: "V60 Dripper + Grinder + Kettle",
      category: "Coffee Rig",
      desc: "Daily home brewer toolkit for morning and late-night sessions.",
    },
    {
      id: "gear-3",
      name: "Piano & Guitar",
      category: "Instruments",
      desc: "Best escape when taking a break from the monitor.",
    },
    {
      id: "gear-4",
      name: "Nakamichi TW018ENC",
      category: "Audio",
      desc: "Everyday listening companion while writing code.",
    },
  ],
  tavernLogs: [
    {
      id: "log-1",
      name: "Growtopia",
      category: "Game",
      desc: "Active in trading and long-term item investment within the player economy.",
    },
    {
      id: "log-2",
      name: "V60 Pour-Over Exploration",
      category: "Coffee",
      desc: "Testing single-origin beans and dialing in pouring techniques.",
    },
    {
      id: "log-3",
      name: "Piano & Guitar Sessions",
      category: "Music",
      desc: "Practicing favorite melodies between coding blocks.",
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
    { id: "favorites", label: "Favorites", railLabel: "MOST FAVORITE", stageTitle: "All-Time Favorites" },
    { id: "completed", label: "Finished", railLabel: "FINISHED LOG", stageTitle: "Finished Archive" },
    { id: "ongoing", label: "Ongoing", railLabel: "NOW WATCHING", stageTitle: "Currently Ongoing" },
    { id: "characters", label: "Characters", railLabel: "FAV CHARACTER", stageTitle: "Favorite Character" },
  ],
  items: {
    favorites: [
      { id: "fav-naruto", title: "Naruto", tag: "Favorite", subtitle: "Action · Ninja", note: "One of my all-time favorite shonen series.", image: null },
      { id: "fav-bleach", title: "Bleach", tag: "Favorite", subtitle: "Action · Soul Society", note: "Unmatched visual style, the Soul Society arc, and iconic characters.", image: null },
      { id: "fav-hxh", title: "Hunter x Hunter", tag: "Favorite", subtitle: "Adventure · Nen System", note: "Razor-sharp storytelling and the brilliant Nen power system.", image: null },
    ],
    completed: [
      { id: "done-sakamoto", title: "Sakamoto Days", tag: "Finished", subtitle: "Action · Comedy", note: "Completed.", image: null },
      { id: "done-bleach", title: "Bleach", tag: "Finished", subtitle: "Action · Supernatural", note: "Completed.", image: null },
      { id: "done-naruto", title: "Naruto", tag: "Finished", subtitle: "Action · Ninja", note: "Completed.", image: null },
      { id: "done-hxh", title: "Hunter x Hunter", tag: "Finished", subtitle: "Adventure · Fantasy", note: "Completed.", image: null },
      { id: "done-mashle", title: "Mashle", tag: "Finished", subtitle: "Action · Comedy", note: "Completed.", image: null },
      { id: "done-mha", title: "My Hero Academia", tag: "Finished", subtitle: "Action · Superhero", note: "Completed.", image: null },
      { id: "done-jjk", title: "Jujutsu Kaisen", tag: "Finished", subtitle: "Action · Dark Fantasy", note: "Completed.", image: null },
    ],
    ongoing: [
      { id: "on-7ds", title: "The Seven Deadly Sins", tag: "Ongoing", subtitle: "Action · Fantasy", note: "Currently watching.", image: null },
      { id: "on-sbr", title: "Steel Ball Run", tag: "Ongoing", subtitle: "JoJo Part 7 · Action", note: "Currently reading / following.", image: null },
      { id: "on-bc", title: "Black Clover", tag: "Ongoing", subtitle: "Action · Magic", note: "Currently watching.", image: null },
    ],
    characters: [
      { id: "char-hisoka", title: "Hisoka Morrow", tag: "Character", subtitle: "Hunter x Hunter", note: "Favorite character from the Hunter x Hunter universe.", image: null },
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

// Compatibility aggregate
export const portfolioData = {
  profile: playerProfile,
  heroFrames,
  crystals: crystalsData,
  projects: projectsData,
  quests: questsData,
  notes: fieldNotesData,
  inventory: inventoryData,
  playlists: spotifyPlaylists,
  anime: animeData,
  channels: channelsData,
};
