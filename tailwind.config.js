/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#F8F6F2',
        'bg-secondary': '#EFEAE3',
        'bg-tertiary': '#E7E1D7',
        // Tinted off-white system (never pure #fff)
        'cream': '#FBF9F4',
        'cream-soft': 'rgba(251, 249, 244, 0.85)',
        // Tinted dark system (never pure #000)
        'ink': '#1F2937',
        'ink-soft': '#3F4753',
        'ink-deep': '#141A22',
        'ink-shadow': 'rgba(20, 26, 34, 0.65)',
        'text-primary': '#1F2937',
        'text-muted': '#6B7280',
        'text-faint': '#9CA3AF',
        'accent': '#C2A27C',
        'accent-deep': '#A0825D',
        'line': '#D6D3D1',
        'line-soft': '#E5E1DA',
        'focus': '#8A6F47',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3.25rem, 8vw, 7.5rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 6vw, 5.25rem)', { lineHeight: '1.02', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(2rem, 4.5vw, 3.5rem)', { lineHeight: '1.08', letterSpacing: '-0.01em' }],
        'eyebrow': ['0.7rem', { lineHeight: '1', letterSpacing: '0.32em' }],
      },
      screens: {
        xs: '420px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
        '3xl': '1920px',
      },
      spacing: {
        'section': 'clamp(5rem, 10vw, 9rem)',
        'section-sm': 'clamp(3.5rem, 7vw, 6rem)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'cinema': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '900': '900ms',
        '1200': '1200ms',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translate3d(0, 24px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        'soft-zoom': {
          '0%': { transform: 'scale(1.08)' },
          '100%': { transform: 'scale(1)' },
        },
        'marquee': {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        'scroll-cue': {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.35' },
          '50%': { transform: 'translateY(8px)', opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.19, 1, 0.22, 1) both',
        'soft-zoom': 'soft-zoom 2.4s cubic-bezier(0.19, 1, 0.22, 1) both',
        'marquee': 'marquee 38s linear infinite',
        'scroll-cue': 'scroll-cue 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
