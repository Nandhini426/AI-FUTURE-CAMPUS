/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3B82F6', // Blue
          dark: '#1D4ED8',
          light: '#60A5FA',
        },
        secondary: {
          DEFAULT: '#7C3AED', // Violet/Purple
          dark: '#5B21B6',
          light: '#A78BFA',
        },
        accent: {
          DEFAULT: '#06B6D4', // Cyan
          dark: '#0891B2',
          light: '#22D3EE',
        },
        darkbg: {
          DEFAULT: '#0F172A', // Slate 900
          card: '#1E293B',    // Slate 800
          border: '#334155',  // Slate 700
          hover: '#475569',   // Slate 600
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        neon: '0 0 15px rgba(6, 182, 212, 0.4)',
        neonPurple: '0 0 15px rgba(124, 58, 237, 0.4)',
      },
      backdropBlur: {
        glass: '8px',
      }
    },
  },
  plugins: [],
}
