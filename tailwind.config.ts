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
        // Palette sombre (site public) — noir et gris neutres
        ink: '#0a0a0b',
        ink2: '#121214',
        ink3: '#1a1a1d',
        line: '#2a2a2e',
        snow: '#f3f5fa',
        fog: '#bdbdc2',
        ash: '#8c8c93',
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
        'cta-glow': { '0%,100%': { opacity: '0.25' }, '50%': { opacity: '0.9' } },
        'cta-ring': { '0%': { transform: 'scale(1)', opacity: '0.8' }, '70%,100%': { transform: 'scale(1.25,1.6)', opacity: '0' } },
        'cta-shine': { '0%': { transform: 'translateX(0)' }, '35%,100%': { transform: 'translateX(450%)' } },
        'cta-ripple': {
          '0%,52%': { transform: 'scale(0)', opacity: '0' },
          '55%': { transform: 'scale(1)', opacity: '0.85' },
          '85%,100%': { transform: 'scale(14)', opacity: '0' },
        },
        'cta-cursor': {
          '0%': { transform: 'translate(110px,70px)', opacity: '0' },
          '12%': { opacity: '1' },
          '45%': { transform: 'translate(0,0) scale(1)' },
          '52%': { transform: 'translate(0,0) scale(0.8)' },
          '60%': { transform: 'translate(0,0) scale(1)', opacity: '1' },
          '100%': { transform: 'translate(18px,26px)', opacity: '0' },
        },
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
        'cta-glow': 'cta-glow 2.4s ease-in-out infinite',
        'cta-ring': 'cta-ring 2.4s ease-out infinite',
        'cta-shine': 'cta-shine 3.5s ease-in-out infinite',
        'cta-ripple': 'cta-ripple 2.6s ease-out forwards',
        'cta-cursor': 'cta-cursor 2.6s cubic-bezier(.3,.7,.3,1) forwards',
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
