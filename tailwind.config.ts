import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './app/components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#050b1f',
        electric: '#3be3ff',
        neon: '#7a5cff'
      },
      boxShadow: {
        glow: '0 0 24px rgba(59, 227, 255, 0.45)'
      },
      animation: {
        pulseSlow: 'pulse 3s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;
