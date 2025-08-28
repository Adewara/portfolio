/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: "var(--font-sans)",
        serif: "var(--font-serif)",
        display: "var(--font-display)",
      },
      colors: {
        accent1: "var(--color-accent-1)",
        accent2: "var(--color-accent-2)",
        accent3: "var(--color-accent-3)",
        deepBrown: "var(--color-deep-brown)",
      },
      screens: {
        tiny: "360px",
        xs: "480px",
      },
    },
  },
  plugins: [],
};
