/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#06152B',
          card: '#091C35',
          light: '#0E284D',
        },
        cyan: {
          neon: '#00D9FF',
        },
        blue: {
          electric: '#287BFF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 20px rgba(0, 217, 255, 0.35), 0 0 40px rgba(40, 123, 255, 0.2)',
        'neon-sm': '0 0 12px rgba(0, 217, 255, 0.3)',
        card: '0 10px 35px -10px rgba(0, 0, 0, 0.55)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #00D9FF 0%, #287BFF 100%)',
        'gradient-radial-glow':
          'radial-gradient(circle at 50% 50%, rgba(0, 217, 255, 0.16), rgba(40, 123, 255, 0.06) 45%, transparent 70%)',
      },
    },
  },
  plugins: [],
};
