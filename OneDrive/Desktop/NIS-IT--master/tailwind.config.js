/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      screens: {
        xs: '400px',
      },
      colors: {
        primary: {
          DEFAULT: '#C7DF39',
          dark: '#b3ca27',
        },
        deep: {
          DEFAULT: '#063B3A',
          light: '#0a5250',
        },
        surface: '#F7F8F9',
        ink: '#1E1E1E',
        muted: '#666666',
      },
      fontFamily: {
        display: ['"Outfit"', 'sans-serif'],
        body: ['"Poppins"', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 20px 60px -15px rgba(6, 59, 58, 0.25)',
        soft: '0 10px 40px -10px rgba(0,0,0,0.08)',
        glow: '0 0 0 1px rgba(199,223,57,0.4), 0 20px 40px -10px rgba(199,223,57,0.35)',
      },
      borderRadius: {
        xl2: '1.75rem',
        xl3: '2.5rem',
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg, #C7DF39 0%, #a8c92a 100%)',
        'grad-deep': 'linear-gradient(135deg, #063B3A 0%, #0a5250 100%)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-vertical': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-50%)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        blobmove: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(30px,-20px) scale(1.05)' },
          '66%': { transform: 'translate(-20px,25px) scale(0.97)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'marquee-vertical': 'marquee-vertical 18s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        blobmove: 'blobmove 14s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
