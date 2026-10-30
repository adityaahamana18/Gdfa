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
          navy: '#0A1128',
          dark: '#060B1A',
          blue: '#14213D',
          accent: '#E63946',
          red: '#E63946',
          crimson: '#C1121F',
          gold: '#F4A261',
          amber: '#E5A93C',
          light: '#F8FAFC',
          card: '#FFFFFF',
          border: '#E2E8F0',
          muted: '#64748B',
          text: '#0F172A',
          success: '#10B981'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Manrope', 'Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        'card': '0 4px 20px -6px rgba(10, 17, 40, 0.08), 0 2px 6px -2px rgba(10, 17, 40, 0.04)',
        'card-hover': '0 20px 35px -10px rgba(10, 17, 40, 0.16), 0 6px 12px -3px rgba(10, 17, 40, 0.06)',
        'elevated': '0 25px 50px -12px rgba(10, 17, 40, 0.25)',
        'crest': '0 0 20px rgba(230, 57, 70, 0.3)',
        'glow-red': '0 0 30px -4px rgba(230, 57, 70, 0.35)',
        'glow-gold': '0 0 30px -4px rgba(244, 162, 97, 0.35)',
        'glass': '0 8px 32px 0 rgba(10, 17, 40, 0.08)',
      }
    },
  },
  plugins: [],
}
