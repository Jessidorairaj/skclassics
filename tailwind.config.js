/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cinematic: '#05070A',
        'cinematic-card': '#0d1117',
        primary: '#E3342F',
        'primary-bright': '#ff3131',
        'text-muted': '#94A3B8',
        'text-muted-alt': '#9CA3AF',
        teal: { accent: '#14B8A6', glow: '#24d2c1' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      spacing: {
        'nav-h': '80px',
      },
      boxShadow: {
        'red-glow': '0 0 40px rgba(227, 52, 47, 0.35)',
        'red-glow-sm': '0 0 24px rgba(227, 52, 47, 0.28)',
        'red-glow-lg': '0 20px 70px rgba(227, 52, 47, 0.25)',
        'card-cinematic': '0 24px 80px rgba(0, 0, 0, 0.45), 0 0 40px rgba(227, 52, 47, 0.12)',
      },
      backgroundImage: {
        'grid-cinematic':
          'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '80px 80px',
      },
    },
  },
  plugins: [],
};
