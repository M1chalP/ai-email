module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './popup.html'
  ],

  theme: {
    extend: {
      colors: {
        'google-blue': {
          50: '#e8f0fe',
          100: '#d2e3fc',
          500: '#1a73e8',
          600: '#1765cc',
          700: '#1557b0'
        }
      }
    }
  },

  plugins: []
};
