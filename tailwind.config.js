/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        tbn: {
          green: '#54b144',
          dark: '#222d25',
          gray: '#6c757d',
          black: '#000000',
          white: '#ffffff',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,.08)',
        lift: '0 18px 45px rgba(0,0,0,.12)',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
}

