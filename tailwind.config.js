/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        'xs': '500px',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
      },
      colors: {
        'input-bg': '#F2F3F7',
        'neutral-muted': '#BCC3D080',
        'custom-gray': '#626C77',
        'primary': '#2662F3',        
        'primary-dark': '#1450E0',   
        'primary-light': '#709AFE',  
        'secondary': '#E7EBF2',      
        'secondary-light': '#F4F5F7', 
        'secondary-dark': '#1F242A',

      },
    },
  },
  plugins: [],
};