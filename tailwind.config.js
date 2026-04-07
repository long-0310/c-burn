/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./script.js"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Inter", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        brand: {
          blue: "#0c8cdd",
          dark: "#0959b4",
          orange: "#ff5d3f",
          green: "#16be3d",
          yellow: "#ffe318",
        },
      },
      boxShadow: {
        glow: "0 16px 44px rgba(6, 44, 112, 0.28)",
      },
      letterSpacing: {
        hero: "-0.04em",
      },
    },
  },
  plugins: [],
};
