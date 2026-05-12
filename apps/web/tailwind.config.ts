import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // MecanicAR: azul mecanico oscuro + naranja taller
        brand: {
          50: '#f4f7fb',
          100: '#e7eef5',
          200: '#c4d3e1',
          300: '#92a8bd',
          400: '#5a7790',
          500: '#36506a',
          600: '#1f3548',
          700: '#152433',
          800: '#0d1822',
          900: '#080f17',
        },
        accent: {
          400: '#ffb648',
          500: '#ff8f1c',
          600: '#e87000',
          700: '#a85300',
        },
        danger: {
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
        },
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Impact', 'Bebas Neue', 'Oswald', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
