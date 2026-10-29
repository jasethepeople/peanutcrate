/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sunshine: {
          50: '#FFFBEA',
          100: '#FFF3C4',
          200: '#FCE588',
          300: '#FADB5F',
          400: '#F7C948', // sunshine yellow
          500: '#F0B429',
          600: '#DE911D',
          700: '#CB6E17',
          800: '#B44D12',
          900: '#8D2B0B',
        },
        coral: {
          50: '#FFF5F5',
          100: '#FFE3E3',
          200: '#FFC9C9',
          300: '#FFA8A8',
          400: '#FF8787',
          500: '#FF6B4A', // bright cheerful coral
          600: '#FA5252',
          700: '#E03131',
          800: '#C92A2A',
          900: '#9B1C1C',
        },
        sand: {
          50: '#FCF9F2',  // ultra light cream
          100: '#F7F2E7', // sand beige soft
          200: '#EFE7D5', // warm container
          300: '#E2D4BC',
          400: '#D2BE9F',
          500: '#BF9E77',
          600: '#A37C55',
          700: '#7F5C3B',
          800: '#5A3E26',
          900: '#3D2817', // roasted peanut shell
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Fredoka', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        }
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.5s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
