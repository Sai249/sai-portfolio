/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#09090b',
        slate: '#18181b',
        neon: '#a3e635',
        mist: '#e4e4e7',
      },
      boxShadow: {
        glow: '0 0 45px rgba(163, 230, 53, 0.15)',
      },
    },
  },
  plugins: [],
};
