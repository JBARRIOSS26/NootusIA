/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        // NOOTUS IA — identidad monocromática
        obsidian: '#08090B',
        carbon: '#101114',
        card: '#16171B',
        silver: { DEFAULT: '#D9DCE3', soft: '#A1A6B2', dim: '#5E636E' },
        // SIRA — acento champagne reservado para el producto de restauración
        gold: { DEFAULT: '#E5C384', deep: '#C9A15A', soft: '#F2DDB4' },
        emerald: { live: '#10B981', deep: '#059669' },
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        pulseDot: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.3 } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        spinRev: { to: { transform: 'rotate(-360deg)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        pulseDot: 'pulseDot 1.6s ease-in-out infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        spinSlow: 'spinSlow 60s linear infinite',
        spinRev: 'spinRev 60s linear infinite',
        shimmer: 'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
}
