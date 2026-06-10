/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--rgb-canvas) / <alpha-value>)',
        surface: 'rgb(var(--rgb-surface) / <alpha-value>)',
        ink: {
          DEFAULT: 'rgb(var(--rgb-ink) / <alpha-value>)',
          secondary: 'rgb(var(--rgb-ink-secondary) / <alpha-value>)',
          muted: 'rgb(var(--rgb-ink-muted) / <alpha-value>)',
        },
        line: 'rgb(var(--rgb-line) / <alpha-value>)',
        brand: {
          50: 'rgb(var(--rgb-brand-50) / <alpha-value>)',
          100: 'rgb(var(--rgb-brand-100) / <alpha-value>)',
          200: 'rgb(var(--rgb-brand-200) / <alpha-value>)',
          300: 'rgb(var(--rgb-brand-300) / <alpha-value>)',
          400: 'rgb(var(--rgb-brand-400) / <alpha-value>)',
          500: 'rgb(var(--rgb-brand-500) / <alpha-value>)',
          600: 'rgb(var(--rgb-brand-600) / <alpha-value>)',
          700: 'rgb(var(--rgb-brand-700) / <alpha-value>)',
          800: 'rgb(var(--rgb-brand-800) / <alpha-value>)',
          900: 'rgb(var(--rgb-brand-900) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--rgb-accent) / <alpha-value>)',
          light: 'rgb(var(--rgb-accent-light) / <alpha-value>)',
          dark: 'rgb(var(--rgb-accent-dark) / <alpha-value>)',
        },
        success: {
          DEFAULT: 'rgb(var(--rgb-success) / <alpha-value>)',
          light: 'rgb(var(--rgb-success-light) / <alpha-value>)',
        },
        warning: {
          DEFAULT: 'rgb(var(--rgb-warning) / <alpha-value>)',
          light: 'rgb(var(--rgb-warning-light) / <alpha-value>)',
        },
        danger: {
          DEFAULT: 'rgb(var(--rgb-danger) / <alpha-value>)',
          light: 'rgb(var(--rgb-danger-light) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-md': ['2.75rem', { lineHeight: '1.15', letterSpacing: '-0.025em', fontWeight: '700' }],
        section: ['1.75rem', { lineHeight: '1.25', letterSpacing: '-0.02em', fontWeight: '600' }],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.5rem',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        elevated: 'var(--shadow-elevated)',
        'glow-brand': 'var(--shadow-glow-brand)',
        'glow-sm': 'var(--shadow-glow-sm)',
        glass: 'var(--shadow-glass)',
        'glass-lg': 'var(--shadow-glass-lg)',
      },
      backgroundImage: {
        'mesh-app': 'var(--bg-mesh-app)',
        'gradient-primary': 'var(--bg-gradient-primary)',
        'gradient-hero': 'var(--bg-gradient-hero)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        shimmer: 'shimmer 2s infinite',
        fadeIn: 'fadeIn 0.3s ease-in-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
