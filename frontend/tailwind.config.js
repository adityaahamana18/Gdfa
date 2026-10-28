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
          navy: '#101D35',
          dark: '#101D35',
          blue: '#1B2D4A',
          accent: '#D62839',
          red: '#D62839',
          crimson: '#B91F30',
          gold: '#D4AF37',
          amber: '#E5A93C',
          light: '#F4F6F9',
          card: '#FFFFFF',
          border: '#E4E8EF',
          muted: '#667085',
          text: '#172033',
          success: '#16845B'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Manrope', 'Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        'card': '0 4px 20px -6px rgba(16, 29, 53, 0.08), 0 2px 6px -2px rgba(16, 29, 53, 0.04)',
        'card-hover': '0 20px 35px -10px rgba(16, 29, 53, 0.16), 0 6px 12px -3px rgba(16, 29, 53, 0.06)',
        'elevated': '0 25px 50px -12px rgba(16, 29, 53, 0.25)',
        'crest': '0 0 20px rgba(214, 40, 57, 0.25)',
      }
    },
  },
  plugins: [],
}
