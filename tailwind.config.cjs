/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#050914',
        night: '#0B1830',
        portal: '#2358A8',
        cyan: '#36D9E8',
        ice: '#EAF4FF',
        muted: '#8BA0B8',
      },
      fontFamily: {
        display: ['Sora', 'Space Grotesk', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Space Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'cyan-halo': '0 0 24px rgba(54, 217, 232, 0.35), 0 0 60px rgba(35, 88, 168, 0.25)',
        'cyan-soft': '0 0 40px rgba(54, 217, 232, 0.2)',
      },
      backgroundImage: {
        'void-radial':
          'radial-gradient(ellipse 80% 60% at 50% 45%, rgba(11, 24, 48, 0.9) 0%, #050914 70%)',
      },
      keyframes: {
        'portal-breathe': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.85' },
        },
        'fade-rise': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'portal-breathe': 'portal-breathe 4s ease-in-out infinite',
        'fade-rise': 'fade-rise 1s ease-out forwards',
      },
    },
  },
  plugins: [],
}
