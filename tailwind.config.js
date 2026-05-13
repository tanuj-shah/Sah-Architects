/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Editorial warm cream system (replaces the old cool grey-creams)
        'bg-primary': '#FDFBF7',
        'bg-secondary': '#F6F3ED',
        'bg-tertiary': '#EAE3D5',
        // Tinted off-white system (never pure #fff)
        'cream': '#FDFBF7',
        'cream-soft': 'rgba(253, 251, 247, 0.85)',
        // Warm ink — editorial dark, never pure #000 or cool slate
        'ink': '#2B2113',
        'ink-soft': '#46382A',
        'ink-deep': '#1A130A',
        'ink-shadow': 'rgba(26, 19, 10, 0.65)',
        'text-primary': '#2B2113',
        'text-muted': '#7B6B53',
        'text-faint': '#A89C87',
        'text-whisper': '#CBBDA5',
        // Brand accent — soft tobacco / champagne
        'accent': '#C2A27C',
        'accent-deep': '#A0825D',
        'accent-soft': '#D8C3A2',
        // Hairlines + dividers — warm taupe
        'line': '#E6E1D6',
        'line-soft': '#EDE7DC',
        'focus': '#8A6F47',
      },
      fontFamily: {
        // Display = Fraunces variable serif (editorial, optical sizing)
        // Falls back to Playfair Display for graceful degradation.
        display: ['"Fraunces"', '"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Playfair Display"', '"Fraunces"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3.25rem, 8vw, 7.5rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 6vw, 5.25rem)', { lineHeight: '1.02', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(2rem, 4.5vw, 3.5rem)', { lineHeight: '1.08', letterSpacing: '-0.01em' }],
        'eyebrow': ['0.7rem', { lineHeight: '1', letterSpacing: '0.32em' }],
        'eyebrow-sm': ['0.62rem', { lineHeight: '1', letterSpacing: '0.32em' }],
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
        'section-lg': 'clamp(7rem, 12vw, 12rem)',
      },
      borderRadius: {
        'bezel-lg': '2.25rem',
        'bezel-md': '1.75rem',
        'bezel-sm': '1.25rem',
      },
      boxShadow: {
        'bezel': '0 1px 0 rgba(255,255,255,0.65) inset, 0 30px 60px -32px rgba(43,33,19,0.20)',
        'bezel-hover': '0 1px 0 rgba(255,255,255,0.7) inset, 0 50px 90px -40px rgba(43,33,19,0.28)',
        'bezel-inset': 'inset 0 1px 1px rgba(255,255,255,0.55), inset 0 0 0 1px rgba(43,33,19,0.05)',
        'float': '0 30px 60px -28px rgba(43,33,19,0.22)',
        'float-soft': '0 16px 36px -28px rgba(43,33,19,0.2)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'cinema': 'cubic-bezier(0.65, 0, 0.35, 1)',
        'spring': 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '700': '700ms',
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
        'orb-drift': {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(2%,-3%,0) scale(1.04)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.19, 1, 0.22, 1) both',
        'soft-zoom': 'soft-zoom 2.4s cubic-bezier(0.19, 1, 0.22, 1) both',
        'marquee': 'marquee 38s linear infinite',
        'scroll-cue': 'scroll-cue 2.2s ease-in-out infinite',
        'orb-drift': 'orb-drift 16s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
