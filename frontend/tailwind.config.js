/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // "Desk at night" — deep ink surfaces, warm coral action, soft teal done
        ink: {
          900: '#0e1014',
          800: '#14171d',
          700: '#1a1e27',
          600: '#222732',
          500: '#2c323f',
        },
        coral: {
          DEFAULT: '#ff6b5e',
          soft: '#ff8a7e',
          dim: 'rgba(255,107,94,0.12)',
        },
        teal: {
          DEFAULT: '#4fd1c5',
          dim: 'rgba(79,209,197,0.12)',
        },
        amber: {
          DEFAULT: '#f6c177',
          dim: 'rgba(246,193,119,0.12)',
        },
        cloud: '#e7e9ef',
        muted: '#8f98a8',
        faint: '#5b6373',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 0 rgba(255,255,255,0.03) inset, 0 12px 40px -12px rgba(0,0,0,0.6)',
        glow: '0 0 0 1px rgba(255,107,94,0.4), 0 8px 30px -8px rgba(255,107,94,0.4)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.4s ease both',
        'scale-in': 'scale-in 0.18s ease both',
      },
    },
  },
  plugins: [],
};
