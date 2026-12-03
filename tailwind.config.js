/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          espresso: "#2B2623",
          olive: "#45482D",
          burgundy: "#542020",
          cream: "#FEF8DB",
          warm: "#F1EBD8",
          rose: "#8C514B",
          mutedRose: "#C57E7A",
        },
      },
      fontFamily: {
        heading: ["Alike", "serif"],
        subheading: ["Alike", "serif"],
        body: ["Roboto Slab", "serif"],
      },
    },
  },
  plugins: [],
};