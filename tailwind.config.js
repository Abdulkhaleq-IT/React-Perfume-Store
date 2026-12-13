/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f7f7f7',
          100: '#e8e8e8',
          200: '#d6d6d6',
          300: '#b8b8b8',
          400: '#888888',
          500: '#555555',
          600: '#333333',
          700: '#262626',
          800: '#bd2525',
          900: '#121212',
          950: '#0a0a0a',
        },
        ivory: {
          50: '#fdfbf7',
          100: '#f8f5ef',
          200: '#f0ebe1',
          300: '#e6dfd0',
        },
        gold: {
          50: '#fbf8f0',
          100: '#f5edd8',
          200: '#e8d8a8',
          300: '#d4b876',
          400: '#c4a25c',
          500: '#b8914a',
          600: '#a07d3e',
          700: '#806432',
          800: '#5f4b27',
          900: '#3d3119',
        },
        bronze: {
          400: '#a07b5a',
          500: '#8a6647',
          600: '#705338',
        },
      },
      fontFamily: {
        sans: ['Tajawal', 'sans-serif'],
        display: ['Cairo', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.4s ease-out forwards',
        'slide-in-right': 'slideInRight 0.4s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.4s ease-out forwards',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
