/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          DEFAULT: "#f5eedd",
          edge: "#e9dbc1",
          card: "#ece2cd",
          map: "#dfd1b5",
          border: "#b59f7e",
        },
        wood: {
          light: "#5d422b",
          DEFAULT: "#3d291a",
          dark: "#23170f",
          trim: "#8c6a43",
        },
        ink: {
          DEFAULT: "#2b1c11",
          muted: "#574434",
          soft: "#7d6852",
        },
        gold: {
          light: "#ffe26a",
          DEFAULT: "#f2a822",
          dark: "#c47710",
        },
        crimson: {
          light: "#f05a4f",
          DEFAULT: "#d92b27",
          dark: "#961816",
        },
        emeraldseal: {
          light: "#62b846",
          DEFAULT: "#3a7d26",
          dark: "#1f4a13",
        },
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
        display: ["'Luckiest Guy'", "'GROBOLD'", "Impact", "sans-serif"],
        comic: ["'Luckiest Guy'", "'GROBOLD'", "Impact", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        'kr-scroll': '0 14px 36px rgba(45, 29, 14, 0.34)',
        'kr-wood': '0 12px 28px rgba(24, 14, 7, 0.45)',
        'kr-btn': '0 4px 0 #1e1209, 0 6px 12px rgba(0, 0, 0, 0.28)',
        'kr-card': '0 4px 0 #b59f7e',
      },
    },
  },
  plugins: [],
}
