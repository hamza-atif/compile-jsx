/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#1a1a1a',
          surface: '#2d2d2d',
          border: '#404040',
          text: '#e4e4e4'
        },
        light: {
          bg: '#ffffff',
          surface: '#f5f5f5',
          border: '#e0e0e0',
          text: '#1a1a1a'
        }
      }
    },
  },
  plugins: [],
}

