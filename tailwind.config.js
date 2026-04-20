/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './*.js'],
  theme: {
    extend: {
      screens: {
        'sm': '360px',
        'sm-2': '480px',
        'sm-3': '600px',
        'md': '768px',
        'md-2': '950px',
        'md-3': '1000px',
        'lg-1': '1170px',
        'lg': '1280px',
        'lg-2': '1480px',
        'xl': '1920px',
      },
      colors: {
        'primary': '#078141',
        'primary-dark': '#285A2D',
        'btn-dark': '#20342F',
        'btn-light': '#F3704E',
        'card-gold': '#A08B4F',
        'base': '#E2E0D6',
        'tomatoes': '#F0EDE0',
        'btn-dark-hvr': '#2B443E',
        'btn-light-hvr': '#E98824',
        'icon-month': '#ACC5A4',
        'tvrtke': '#20342F',
        'tvrtke-tr': '#55655A',
        'moj-vrt': '#3A3029',
        },
        borderWidth: {
          '1': '1px',
          '3': '3px',
        },
        width: {
          '160': '160px',
          '650': '650px',
          '280': '280px',
          '324': '324px',
          '580': '580px',
          '750': '750px',
          '950': '950px',
          '1000': '1000px',
        },
        maxWidth: {
          '280': '280px',
          '323': '323px',
          '450': '450px',
          '500': '500px',
          '600': '620px',
          '700': '700px',
          '740': '740px',
          '2000': '2000px',
        },
        height: {
          '160': '160px',
          '462': '462px',
          '376': '376px',
          '400': '400px',
          '500': '500px',
          '650': '650px',
          '780': '780px',
          '807': '807px',
        },
        maxHeight: {
          '325': '325px',
        },
        fontSize: {
          'card-ttl': '2.6rem',
          '6xl': '3.5rem',
        },
        margin: {
          '680': '680px',
        },
        borderRadius: {
          'large': '4rem',
        },
        padding: {
          'small': '0.2rem'
        }
    },
  },
  variants: {},
  plugins: [],
}

