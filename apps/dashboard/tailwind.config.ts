import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        sentinel: {
          primary: '#7afcff',
          secondary: '#b482ff',
          accent: '#ffd28a',
          dark: '#0a0a0f',
          card: '#12121a',
          border: '#1e1e2e',
        },
      },
    },
  },
  plugins: [],
};
export default config;
