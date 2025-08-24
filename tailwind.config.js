/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}'
  ],
  darkMode: 'media', // or 'class' if you prefer manual control
  theme: {
    extend: {},
  },
  plugins: [],
};
