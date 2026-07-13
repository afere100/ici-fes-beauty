/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        arabic: ['var(--font-arabic)', 'Tahoma', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
