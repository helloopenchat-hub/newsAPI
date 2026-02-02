/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'news-black': '#111111',
        'news-gray': '#F5F5F5',
        'news-accent': '#C90000',
      },
    },
  },
  plugins: [],
}