/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 24px 50px -20px rgba(12, 28, 53, 0.42)',
      },
      backgroundImage: {
        'radial-soft':
          'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.65), transparent 55%)',
      },
    },
  },
  plugins: [],
}
