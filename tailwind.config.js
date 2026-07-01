/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: '#0f172a', // Dark Navy for buttons
        secondary: '#334155', // Slate gray
        accent: '#3b82f6', // Bright Blue
        light: '#f8fafc', // Background
        dark: '#020617', // Footer/Deep Dark
      },
    },
  },
  plugins: [],
}
