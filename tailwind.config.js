/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4a5d23', // Warm Olive
          hover: '#3f4f1d',   // Darker Olive
        },
        secondary: '#78716c', // Warm Stone
      },
      spacing: {
        'section': '2rem',
        'container': '0.5rem',
      },
      borderRadius: {
        'container': '1rem', // 16px
        'lg': '1rem',
        'xl': '1.5rem',
        '2xl': '2rem',
        '3xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
