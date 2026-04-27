/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#06182e',
          light: '#0a2444',
          dark: '#040f1e',
        },
        cyan: {
          accent: '#0ea5c9',
          light: '#22d3ee',
          dark: '#0284c7',
        },
        gold: {
          DEFAULT: '#f0b429',
          light: '#fcd34d',
          dark: '#d97706',
        },
        bluebg: '#f4f8fc',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
