/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          bg: '#0a0a0f',
          card: '#13131a',
          'card-hover': '#1a1a23',
          border: '#26262f',
          'border-light': '#36363f',
        },
        primary: {
          DEFAULT: '#a855f7',
          soft: '#c084fc',
        },
        secondary: {
          DEFAULT: '#06b6d4',
          soft: '#22d3ee',
        },
        peak: '#ef4444',
        success: '#10b981',
        warm: '#eab308',
        intro: '#3b82f6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          from: { opacity: '0', transform: 'translateX(-8px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-in-left': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-up': {
          from: { transform: 'translateY(100%)' },
          to: { transform: 'translateY(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 8px rgba(16,185,129,0.3)' },
          '50%': { boxShadow: '0 0 16px rgba(16,185,129,0.6)' },
        },
        'spin-fast': {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-in': 'slide-in 0.25s ease-out',
        'slide-in-left': 'slide-in-left 0.25s ease-out',
        'slide-up': 'slide-up 0.25s ease-out',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'spin-fast': 'spin-fast 0.8s linear infinite',
      },
    },
  },
  plugins: [],
};
