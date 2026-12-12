import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Palette claire (CRM)
        black: '#111111',
        dark: '#1e1e1e',
        mid: '#3a3a3a',
        gray: '#888888',
        light: '#d0d0d0',
        border: '#e4e4e0',
        bg: '#f9f9f7',
        surface: '#f1f0ec',
        // Palette sombre (site public) — noir bleuté
        ink: '#05070c',
        ink2: '#0a0e18',
        ink3: '#101626',
        line: '#1c2438',
        snow: '#f3f5fa',
        fog: '#b6bdcc',
        ash: '#8189a0',
        accent: '#d6d6d0',
        'accent-soft': '#1e1e1d',
        // Couleurs RE/MAX, version sombre : bleu marin + rouge foncé
        navy: {
          DEFAULT: '#123070',
          deep: '#0a1a3e',
          night: '#070f24',
          bright: '#3b6cf0',
          soft: '#a9c0f5',
        },
        crimson: {
          DEFAULT: '#b3121f',
          deep: '#7d0b15',
          bright: '#e5303e',
          soft: '#f4a3aa',
        },
      },
      spacing: {
        13: '3.25rem',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'DM Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': '10px',
        xs: '11px',
        sm: '12px',
        base: '13px',
        md: '14px',
        lg: '15px',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'slow-zoom': { '0%': { transform: 'scale(1.12)' }, '100%': { transform: 'scale(1)' } },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        kenburns: {
          from: { transform: 'scale(1.04) translate3d(0,0,0)' },
          to: { transform: 'scale(1.16) translate3d(-2%,-1.5%,0)' },
        },
        'hero-fade': {
          '0%': { opacity: '0' },
          '4%, 25%': { opacity: '1' },
          '29%, 100%': { opacity: '0' },
        },
        glow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.08)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 1s ease both',
        'spin-slow': 'spin-slow 24s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
        'marquee-slow': 'marquee 90s linear infinite',
        'marquee-slow-reverse': 'marquee 70s linear infinite reverse',
        'slow-zoom': 'slow-zoom 30s ease-out forwards',
        kenburns: 'kenburns 24s ease-in-out infinite alternate',
        'hero-fade': 'hero-fade 24s linear infinite',
        glow: 'glow 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
