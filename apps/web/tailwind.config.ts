import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#7BAA7F',
          50: '#f0f7f0',
          100: '#d9ecda',
          200: '#b4d9b7',
          300: '#7BAA7F',
          400: '#5d9062',
          500: '#477549',
          600: '#375c39',
          700: '#2b472d',
          800: '#213622',
          900: '#182619',
        },
        accent: {
          DEFAULT: '#FB9024',
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#FB9024',
          400: '#f97316',
          500: '#ea6c0a',
          600: '#c2570a',
          700: '#9a440c',
          800: '#7c370e',
          900: '#652f0f',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};

export default config;
