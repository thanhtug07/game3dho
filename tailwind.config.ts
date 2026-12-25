import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        blood: '#8B0000',
        bone: '#E8DCC4',
        night: '#0A0A0F',
        ash: '#3A3A45',
        lantern: '#F5A623',
      },
      fontFamily: {
        display: ['var(--font-cinzel)', 'serif'],
        body: ['var(--font-be-vietnam)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
