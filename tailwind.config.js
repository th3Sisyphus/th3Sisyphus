/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/app/**/*.{js,jsx,mdx}",
    "./src/components/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#07070b",
          card: "#101018",
          border: "#222230",
          muted: "#161622",
        },
        abyss: {
          DEFAULT: "#101018",
          deep: "#07070b",
          elevated: "#151521",
        },
        bone: {
          DEFAULT: "#f4f1ea",
          muted: "#c8c4b9",
          ash: "#9a968c",
        },
        crimson: {
          DEFAULT: "#e62429",
          reiatsu: "#ff2e4c",
          dark: "#9e1118",
        },
        amber: {
          relic: "#f59e0b",
          glow: "#fbbf24",
          dark: "#b45309",
        },
        spiritual: {
          cyan: "#22d3ee",
          ice: "#67e8f9",
          indigo: "#312e81",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
        pixel: ["var(--font-pixel)", "monospace"],
      },
      boxShadow: {
        'relic': '0 0 40px -10px rgba(230, 36, 41, 0.25)',
        'relic-amber': '0 0 40px -10px rgba(245, 158, 11, 0.22)',
        'relic-cyan': '0 0 40px -10px rgba(34, 211, 238, 0.22)',
      },
    },
  },
  plugins: [],
};
