/** @type {import('tailwindcss').Config} */
const c = (name) => `rgb(var(--c-${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        abyss: c('abyss'),
        ocean: c('ocean'),
        turq: c('turq'),
        sand: c('sand'),
        coral: c('coral'),
        sun: c('sun'),
        navy: c('navy'),
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'system-ui', 'sans-serif'],
        script: ['Yellowtail', 'cursive'],
        sans: ['"Nunito Sans Variable"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { wider2: '0.22em' },
      keyframes: {
        heroProgress: { from: { width: '0%' }, to: { width: '100%' } },
        heroProgressV: { from: { height: '0%' }, to: { height: '100%' } },
        kenburns: { from: { transform: 'scale(1) translate3d(0,0,0)' }, to: { transform: 'scale(1.16) translate3d(-1.5%,-1%,0)' } },
        waveDrift: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        sway: { '0%,100%': { transform: 'rotate(-3deg)' }, '50%': { transform: 'rotate(3deg)' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        sunPulse: { '0%,100%': { opacity: '.55', transform: 'scale(1)' }, '50%': { opacity: '.9', transform: 'scale(1.12)' } },
        rise: { '0%': { transform: 'translateY(0) scale(.6)', opacity: '0' }, '15%': { opacity: '.8' }, '100%': { transform: 'translateY(-110vh) scale(1.2)', opacity: '0' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        ripple: { to: { transform: 'scale(4)', opacity: '0' } },
        shimmer: { to: { backgroundPosition: '200% center' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        scrollLine: {
          '0%': { transform: 'translateY(-100%)' },
          '60%,100%': { transform: 'translateY(100%)' },
        },
        waPulse: {
          '0%': { boxShadow: '0 0 0 0 rgb(37 211 102 / .45)' },
          '70%,100%': { boxShadow: '0 0 0 16px rgb(37 211 102 / 0)' },
        },
      },
      animation: {
        heroProgress: 'heroProgress linear forwards',
        heroProgressV: 'heroProgressV linear forwards',
        rise: 'rise 14s linear infinite',
        spinSlow: 'spinSlow 28s linear infinite',
        ripple: 'ripple .7s ease-out forwards',
        kenburns: 'kenburns 22s ease-in-out infinite alternate',
        waveDrift: 'waveDrift 14s linear infinite',
        sway: 'sway 7s ease-in-out infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        sunPulse: 'sunPulse 8s ease-in-out infinite',
        marquee: 'marquee 60s linear infinite',
        scrollLine: 'scrollLine 2.2s cubic-bezier(.6,0,.2,1) infinite',
        waPulse: 'waPulse 3s ease-out infinite',
      },
    },
  },
  plugins: [],
}
