/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'church-blue': '#1e40af', // Example blue color; adjust to match your design
        'church-purple': '#7c3aed', // Example purple color; adjust to match your design
      },
    },
  },
  plugins: [],
}