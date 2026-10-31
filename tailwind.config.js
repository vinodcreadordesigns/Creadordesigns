/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F2F1EF",
        creamDark: "#E8E6E2",
        ink: "#0A0A0A",
        inkSoft: "#141414",
        muted: "#6B6B6B",
        accent: "#E5533C",
      },
      fontFamily: {
        display: ["'Archivo'", "system-ui", "sans-serif"],
        body: ["'Archivo'", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
    },
  },
  plugins: [],
};
