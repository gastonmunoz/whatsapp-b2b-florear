import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // FloreAR: borgona oscuro + rose dorado
        brand: {
          50: '#fbf5f5',
          100: '#f5e6e8',
          200: '#e8c7cc',
          300: '#d39ba4',
          400: '#b06b78',
          500: '#854253',
          600: '#5e2d3a',
          700: '#3f1f29',
          800: '#28141b',
          900: '#170a0f',
        },
        accent: {
          400: '#f6c1a6',
          500: '#ef9b78',
          600: '#e07a52',
          700: '#b85b39',
        },
        danger: {
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
        },
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
