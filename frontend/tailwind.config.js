/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gdfa: {
          navy: '#0A192F',
          dark: '#07101E',
          blue: '#123262',
          accent: '#1E4DB7',
          red: '#D92D20',
          crimson: '#BA1A1A',
          gold: '#E5A93B',
          light: '#F8FAFC',
          card: '#FFFFFF',
          border: '#E2E8F0',
          muted: '#64748B'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['Outfit', 'Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}

