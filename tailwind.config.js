/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#121110",
        surface: "#1c1a18",
        raised: "#282522",
        line: "#37332e",
        muted: "#aca59b",
        amber: { DEFAULT: "#f5a524", dark: "#d98a0b" },
        success: "#4cc157",
        danger: "#ef6461",
      },
      fontFamily: { sans: ["var(--font-k2d)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
