/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        supreme: {
          // Public misty silver canvas
          mist: '#C4C2C2',
          'mist-light': '#D0CECE',
          'mist-soft': '#DCDADA',

          // Dark sections, charcoal ink & surfaces
          ink: '#1E1C1C',
          obsidian: '#2A2A2A',
          'obsidian-soft': '#353333',
          'obsidian-border': '#423F3F',

          // Red brand accents & primary actions
          crimson: '#E10600',
          'crimson-hover': '#BF0500',
          'deep-red': '#7A0808',
          'coral-red': '#FF6B63',

          // Typography neutrals & translucent card tokens
          silver: '#D0CECE',
          slate: '#4A4747',
          muted: '#8E8A8A',
          white: '#FFFFFF',
          glass: 'rgba(255, 255, 255, 0.56)',
          'glass-strong': 'rgba(255, 255, 255, 0.78)',
          'glass-border': 'rgba(255, 255, 255, 0.68)',
          'dark-glass': 'rgba(30, 28, 28, 0.80)',
        },
      },
      fontFamily: {
        sans: [
          'Jost',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        heading: [
          '"Gilda Display"',
          'Georgia',
          'serif',
        ],
        mono: [
          'Jost',
          '-apple-system',
          'sans-serif',
        ],
      },
      boxShadow: {
        'crimson-glow': '0 10px 30px -6px rgba(225, 6, 0, 0.45)',
        'crimson-soft': '0 4px 18px -2px rgba(225, 6, 0, 0.28)',
        'glass': '0 18px 42px -18px rgba(30, 28, 28, 0.22)',
        'dark-panel': '0 24px 50px -15px rgba(18, 16, 16, 0.55)',
      },
      letterSpacing: {
        'editorial': '0.06em',
        'badge': '0.18em',
      },
      keyframes: {
        'ripple-slow': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.45' },
          '50%': { transform: 'scale(1.06)', opacity: '0.72' },
        },
        'ripple-drift': {
          '0%, 100%': { transform: 'translateX(-1.5%) scaleY(1)', opacity: '0.45' },
          '50%': { transform: 'translateX(1.5%) scaleY(1.08)', opacity: '0.78' },
        },
        'pulse-gentle': {
          '0%, 100%': { opacity: '0.65' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'ripple-slow': 'ripple-slow 7s ease-in-out infinite',
        'ripple-drift': 'ripple-drift 9s ease-in-out infinite',
        'pulse-gentle': 'pulse-gentle 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
