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
        // Palette sombre (site public) — noir, blanc, touches de gris
        ink: '#0d0d0c',
        ink2: '#141413',
        ink3: '#1b1b1a',
        line: '#2a2a28',
        snow: '#f4f4f1',
        fog: '#b8b8b2',
        ash: '#8b8b85',
        accent: '#d6d6d0',
        'accent-soft': '#1e1e1d',
        // Accent or (site public)
        gold: '#d4b47a',
        'gold-deep': '#a8874f',
        'gold-pale': '#efe2c4',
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
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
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
        glow: 'glow 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
