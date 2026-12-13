import {
  playerProfile,
  projectsData,
} from "../src/data/portfolioData.js";

export const theme = {
  bg: "#0a0a0c",
  card: "#111318",
  cardInner: "#161922",
  pill: "#151822",
  border: "#222633",
  borderSubtle: "#1c202b",
  textPrimary: "#f4f1ea",
  textSecondary: "#a1a8b8",
  textMuted: "#6c7486",
  crimson: "#e62429",
  amber: "#f59e0b",
};

export const readmeConfig = {
  username: playerProfile.handle,
  hero: {
    name: "Yehezkiel (durenzz) Darren P.W.",
    subtitle: "GAME AI  ·  FULL-STACK  ·  HOME BREWER",
    tags: ["behaviour tree", "web systems", "v60 & music"],
    location: "SLEMAN, ID",
  },
  about: {
    eyebrow: "TH3SISYPHUS // PROFILE",
    headlineLine1: "Building NPCs that think,",
    headlineLine2: "and systems that last.",
    subtext: "— Game AI Thesis (Blackboard Behaviour Tree) · open to collaborations —",
  },
  sideTop: {
    label: "CURRENT QUEST",
    title: "Companion NPC AI",
    sub: "Behaviour Tree & Full-Stack",
  },
  sideBottom: {
    label: "OFF THE CLOCK",
    title: "V60 · Piano · Anime",
    sub: "Single Origin & Bleach Vibes",
  },
  featuredProjects: [4, 3, 1]
    .map((id) => projectsData.find((p) => p.id === id))
    .filter(Boolean)
    .map((project) => ({
      id: project.id,
      title: project.title,
      category: project.category,
      subtitle: project.subtitle,
      tech: project.tech.slice(0, 3),
      link: project.link,
    })),
  stack: [
    "Python",
    "JavaScript",
    "HTML / CSS",
    "Node.js",
    "PHP",
    "Laravel",
    "FastAPI",
    "React",
    "Next.js",
    "PostgreSQL",
    "MariaDB",
    "Docker",
  ],
  contacts: [
    {
      id: "portfolio",
      label: "Portfolio",
      url: process.env.PORTFOLIO_URL || playerProfile.socials.github,
      accent: "#f59e0b",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: playerProfile.socials.linkedin,
      accent: "#38bdf8",
    },
    {
      id: "instagram",
      label: "Instagram",
      url: playerProfile.socials.instagram,
      accent: "#e62429",
    },
    {
      id: "email",
      label: "Email",
      url: `mailto:${playerProfile.socials.email}`,
      accent: "#f4f1ea",
    },
  ],
};
