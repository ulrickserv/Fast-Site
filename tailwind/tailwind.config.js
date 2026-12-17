/** @type {import('tailwindcss').Config} */
module.exports = {
  content: {
    relative: true,
    files: ["./index.html", "./script_contenu.js"],
  },
  theme: {
    extend: {
      colors: {
        klivio: {
          navy: "#16243b",
          green: "#3ed88e",
          turquoise: "#1bbbd2",
          paper: "#f4f4f4",
        },
      },
      fontFamily: {
        montserrat: ["Montserrat", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
