/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class", // ensure dark mode works via class strategy
  theme: {
    extend: {
      colors: {
        saffron: '#E67E22',   // deeper saffron
        cream: '#FFFBEA',     // warm divine cream
        deepBrown: '#3E2723', // spiritual deep brown
        golden: '#FFD54F',    // soft golden glow
        chakraBlue: '#1E3A8A',// deep spiritual blue
        lotusPink: '#F48FB1', // optional accent
      },
      fontFamily: {
        sanskrit: ['"Noto Serif Devanagari"', 'serif'],
        heading: ['"Merriweather"', 'serif'],
        body: ['"Poppins"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 15px 3px rgba(255, 215, 0, 0.6)',
        innerGlow: 'inset 0 0 10px rgba(255, 152, 0, 0.4)',
      },
      backgroundImage: {
        'day-gradient': 'linear-gradient(to bottom, #fdfaf4, #f9f4ea)',
        'night-sacred': 'radial-gradient(circle at top, #1E3A8A, #0f172a 70%)',
        'lotus-pattern': "url('/src/assets/lotus-pattern.png')",
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
