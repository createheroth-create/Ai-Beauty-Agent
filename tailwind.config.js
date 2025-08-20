/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)'],
        display: ['var(--font-sora)'],
      },
      colors: {
        brand: {
          50:  "#f3f2ff",
          100: "#e8e6ff",
          200: "#cdc5ff",
          300: "#b3a5ff",
          400: "#8e78ff",
          500: "#6A49FF",
          600: "#5d3fe6",
          700: "#4b30bf",
          800: "#3a2696",
          900: "#2c1d73"
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(106,73,255,0.15)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #6A49FF 0%, #A78BFA 50%, #8EC5FC 100%)",
        "card-gradient": "linear-gradient(180deg, rgba(255,255,255,.9), rgba(255,255,255,.7))",
      }
    },
  },
  plugins: [],
};
