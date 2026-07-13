/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0b0b0f',
          card: '#16161f',
          magenta: '#e040fb',
          gold: '#f5c842',
        },
      },
    },
  },
  plugins: [],
}
