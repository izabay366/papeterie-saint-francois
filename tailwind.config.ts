import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        legal: {
          50: '#f0f5fa',
          100: '#e1eaf5',
          200: '#c3d5eb',
          500: '#1d4ed8',
          700: '#1e3a8a',
          800: '#172554',
          900: '#0f172a',
          gold: '#c59b27',
          goldLight: '#e4b849',
        },
        paper: {
          50: '#fffbf5',
          100: '#fef3e2',
          200: '#fce2be',
          500: '#ea580c',
          600: '#c2410c',
          700: '#9a3412',
          teal: '#0d9488',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        serif: ['var(--font-merriweather)', 'serif'],
      },
    },
  },
  plugins: [],
};
export default config;

