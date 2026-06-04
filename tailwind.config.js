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
        navy: {
          50: '#f0f4f9',
          100: '#e1e8f0',
          200: '#c2d1e2',
          300: '#94afd0',
          400: '#6086b8',
          500: '#3e669b',
          600: '#2f507e',
          700: '#264166',
          800: '#223854',
          900: '#1b2c43',
          950: '#0b1320', // Midnight navy
        },
        darkBg: {
          primary: '#030712',    // Darkest midnight black-navy
          secondary: '#0a192f',  // Deep rich navy
          tertiary: '#112240',   // Lighter navy slate
        },
        lightBg: {
          primary: '#f8fafc',    // Soft light slate white
          secondary: '#ffffff',  // Pure white
          tertiary: '#f1f5f9',   // Light border/accent grey
        },
        accent: {
          teal: '#2dd4bf',       // Vibrant teal (glow/AI styling)
          tealHover: '#0d9488',
          blue: '#3b82f6',       // Electric blue
          blueHover: '#1d4ed8',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-teal': '0 0 20px rgba(45, 212, 191, 0.15)',
        'glow-blue': '0 0 20px rgba(59, 130, 246, 0.15)',
      }
    },
  },
  plugins: [],
}
