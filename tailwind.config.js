/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hpe: {
          green: '#01A982', // El verde oficial de HPE
          dark: '#263238',  // Slate Dark
        }
      }
    },
  },
  plugins: [],
}