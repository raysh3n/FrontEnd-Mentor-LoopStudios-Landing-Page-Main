/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {

      'xs': '470px',
      // => @media (min-width: 470px) { ... }

      'sm': '640px',
      // => @media (min-width: 640px) { ... }



      'md': '768px',
      // => @media (min-width: 768px) { ... }

      'lg': '1200px',
      // => @media (min-width: 1024px) { ... }

      'xl': '1280px',
      // => @media (min-width: 1280px) { ... }

      '2xl': '1536px',
      // => @media (min-width: 1536px) { ... }
      'desktop': '1200px'
    },
    extend: {
      fontFamily: {
        alata: ['Alata', 'sans-serif'],
        josefin: ['"Josefin Sans"', 'sans-serif'],
      }

    },
  },
  plugins: ['tailwind-scrollbar-hide'],
}

