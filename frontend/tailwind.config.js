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
          dark: '#090B0D',       // Dark black
          charcoal: '#111315',   // Deep charcoal
          surface: '#16191D',    // Card surface
          card: '#1B1F24',       // Elevated surface
          border: '#282F38',     // High-definition subtle border
          blue: '#168BFF',       // Electric blue accent
          'blue-hover': '#0072E5', // Deep electric blue
          'blue-muted': 'rgba(22, 139, 255, 0.15)',
          silver: '#BFC5CC',     // Metallic silver
          grey: '#9299A2',       // Secondary grey
          muted: '#626A74',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        heading: [
          'Rajdhani',
          'Inter',
          'sans-serif',
        ],
      },
      boxShadow: {
        'glow-blue': '0 0 25px -5px rgba(22, 139, 255, 0.3)',
        'glow-blue-sm': '0 0 15px -3px rgba(22, 139, 255, 0.25)',
        'automotive': '0 10px 30px -10px rgba(0, 0, 0, 0.7)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
