/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f1fff1',
          100: '#d9ffd9',
          200: '#b3ffb3',
          300: '#7dff7d',
          400: '#33ef33',
          500: '#00b500',
          600: '#009f00',
          700: '#008a00',
          800: '#006b00',
          900: '#004d00',
        },
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#ffd7a8',
          300: '#ffba6a',
          400: '#ff9733',
          500: '#ff7a00',
          600: '#e66f00',
          700: '#bf5b00',
          800: '#8f4300',
          900: '#6b3200',
        },
      },
      fontSize: {
        'display': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'title': ['2rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        'body': ['1rem', { lineHeight: '1.6' }],
      },
    },
  },
  plugins: [],
}
