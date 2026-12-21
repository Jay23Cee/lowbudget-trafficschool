/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/layout/**/*.{js,ts,jsx,tsx,mdx}',
    './src/templates/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      minHeight: { 10: '2.5rem', 11: '2.75rem', 12: '3rem' },
      minWidth: { 10: '2.5rem', 11: '2.75rem' },
      fontFamily: {
        inter: ['Inter Variable', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      screens: {
        xs: '325px',
        sm: '480px',
        md: '768px',
        lg: '976px',
        xl: '1280px',
      },
      colors: {
        brand: {
          main: '#FFD400',
          ink: '#10233C',
          primary: '#FFD400',
          'primary-hover': '#F5C400',
          accent: '#076B68',
          'accent-soft': '#FFF6BF',
          surface: '#F5F7F9',
          'surface-alt': '#FFF8D6',
          border: '#DBE1E7',
          'border-strong': '#8B98A6',
          success: '#246B3D',
          secondary: '#FFD400',
        },

        white: {
          DEFAULT: '#FFFFFF',
          main: '#FFFFFF',
          off: '#f5f5f5',
          cool: '#faf4ff',
        },
        black: {
          DEFAULT: '#000000',
          main: '#000000',
        },
      },
    },
  },
  plugins: [],
}
