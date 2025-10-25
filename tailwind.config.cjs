/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', 
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx,mjs}',
    './components/**/*.{js,ts,jsx,tsx,mjs}',
    './pages/**/*.{js,ts,jsx,tsx,mjs}',
  ],
  theme: {
    extend: {
      colors: {},
    },
  },
  plugins: [],
};
