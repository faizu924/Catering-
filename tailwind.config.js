/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        page: '#F8F9FB',
        border: '#EEF0F4',
        primary: {
          DEFAULT: '#0B63F6',
          hover: '#0952CC',
          light: '#EBF3FE',
        },
        status: {
          greenBg: '#E7F8EE',
          greenText: '#118D57',
          amberBg: '#FFF4E5',
          amberText: '#B76E00',
          redBg: '#FFE9E9',
          redText: '#D92D20',
          blueBg: '#EBF3FE',
          blueText: '#0B63F6',
          orangeBg: '#FFF0E6',
          orangeText: '#D9531E',
        }
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(16, 24, 40, 0.04), 0 1px 2px -1px rgba(16, 24, 40, 0.02)',
        pill: '0 4px 16px -2px rgba(16, 24, 40, 0.08), 0 2px 6px -1px rgba(16, 24, 40, 0.04)',
      },
      borderRadius: {
        card: '12px',
      }
    },
  },
  plugins: [],
}
