/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f5fa',
          100: '#e1ebf5',
          200: '#c5d8ec',
          500: '#1d4ed8',
          700: '#1e3a8a',
          800: '#172554',
          900: '#0f172a',
          950: '#020617',
          gold: '#c59b27',
          goldLight: '#e4b849',
        },
        papeterie: {
          50: '#fffbf5',
          100: '#fef3e2',
          500: '#ea580c',
          600: '#c2410c',
          700: '#9a3412',
        },
        joyful: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#16a34a',
          600: '#15803d',
          700: '#166534',
          teal: '#0f766e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
}

