/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        neon: {
          cyan: '#00f5ff',
          purple: '#a855f7',
        },
        glass: {
          light: 'rgba(255, 255, 255, 0.1)',
          dark: 'rgba(0, 0, 0, 0.1)',
        },
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(0, 0, 0, 0.08), 0 8px 16px -6px rgba(0, 0, 0, 0.04)',
        'soft-dark': '0 4px 24px -4px rgba(0, 0, 0, 0.3), 0 8px 16px -6px rgba(0, 0, 0, 0.2)',
        glow: '0 0 24px -4px rgba(0, 245, 255, 0.4), 0 0 48px -8px rgba(168, 85, 247, 0.2)',
        'glow-hover': '0 0 32px -4px rgba(0, 245, 255, 0.5), 0 0 64px -8px rgba(168, 85, 247, 0.3)',
        'card-hover': '0 20px 40px -12px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.1)',
      },
      borderRadius: {
        '3xl': '1.5rem',
      },
      backdropBlur: {
        xl: '24px',
      },
      transitionDuration: {
        '500': '500ms',
      },
    },
  },
  plugins: [],
}
