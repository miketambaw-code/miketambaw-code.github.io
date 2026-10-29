export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-950': '#0C0C0C',
        'text-soft': '#D7E2EA',
      },
      boxShadow: {
        glow: '0px 4px 4px rgba(181, 1, 167, 0.25)',
      },
      fontFamily: {
        sans: ['Kanit', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
