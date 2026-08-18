/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Poppins"', '"Space Grotesk"', 'sans-serif'],
        body: ['"Space Grotesk"', 'sans-serif'],
        serif: ['"Space Grotesk"', 'sans-serif'],
      },
      colors: {
        blue: { DEFAULT: '#4fc3f7', dark: '#0288d1' },
        gold: '#ffd54f',
        navy: '#020c20',
        dark: '#050f28',
      },
    },
  },
  plugins: [],
}
