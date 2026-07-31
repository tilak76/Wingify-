/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#151515', // adjusted closer to screenshot
        'brand-light': '#f4f2ea',
        'brand-gold': '#cca052', // matching screenshot
        'brand-green': '#2d4033',
        'brand-green-light': '#384e3d',
        'brand-border': '#333333',
      },
      fontFamily: {
        'serif': ['"Playfair Display"', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
