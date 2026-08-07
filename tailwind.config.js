/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: '#10BEDC',
          light: '#6DF5FF',
          mid: '#37CBEC',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        card: '0px 10px 40px -20px rgba(77,87,183,0.25)',
      },
      borderRadius: {
        lg2: '22px',
        md2: '18px',
      },
    },
  },
  plugins: [],
}
