/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        obsidian: "#07090E",
        surface: "#0E131F",
        champagne: "#E5A93C",
        champagneLight: "#FCD34D",
        muted: "#8E99AD",
      },
    },
  },
  plugins: [],
};
