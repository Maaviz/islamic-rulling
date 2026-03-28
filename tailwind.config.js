/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'islamic-green': '#1B4332',
        'islamic-green-light': '#2D6A4F',
        'islamic-green-dark': '#0B2619',
        'gold': '#D4AF37',
        'gold-light': '#E8D48B',
        background: "#FAFAFA",
        foreground: "#1A1A1A",
      },
      fontFamily: {
        urdu: ['"Noto Nastaliq Urdu"', 'serif'],
      },
    },
  },
  plugins: [],
};
