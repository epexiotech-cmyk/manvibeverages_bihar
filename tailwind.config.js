/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'water-white': '#F8FBFF',
        'aqua-sky': {
          DEFAULT: '#0EA5E9',
          light: '#E0F2FE',
          soft: '#BAE6FD',
          dark: '#0284C7',
        },
        'royal-blue': {
          DEFAULT: '#0B3B8C',
          light: '#1E40AF',
          dark: '#072761',
        },
        'champaran-gold': {
          DEFAULT: '#D4AF37',
          light: '#FEF3C7',
          dark: '#B48A1E',
        },
        'slate-ink': {
          DEFAULT: '#1E293B',
          muted: '#475569',
          light: '#64748B',
        },
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: '0.7' },
          '70%': { transform: 'scale(1.35)', opacity: '0' },
          '100%': { transform: 'scale(1.35)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 4.5s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s ease-out forwards',
        'pulse-ring': 'pulse-ring 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      boxShadow: {
        aqua: '0 10px 30px -10px rgba(14, 165, 233, 0.22)',
        royal: '0 14px 36px -12px rgba(11, 59, 140, 0.25)',
      },
    },
  },
  plugins: [],
};
