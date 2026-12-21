/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: { ink: '#090d18', panel: '#101827', line: '#243247', mint: '#75f0c2', sky: '#80bfff' },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'monospace']
      },
      boxShadow: { glow: '0 0 60px rgba(117,240,194,.10)' }
    }
  },
  plugins: []
};
