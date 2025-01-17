/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        garamond: ['EBGaramond', 'serif'], // Normal Garamond
        garamondItalic: ['EBGaramondItalic', 'serif'], // Italic Garamond
        poppins: ['PoppinsRegular', 'serif'],
        poppinsBold: ['PoppinsBold', 'serif'],
        poppinsMedium: ['PoppinsMedium', 'serif'],
        poppinsSemiBold: ['PoppinsSemiBold', 'serif'],
      },
      screens: {
        'xxs': '220px',
        'tabPt': '912px',
        'tab': '1440px',
        'pc': '1920px',
      },
      colors: {
        // cbg1: '#F8E6EA',
        cbg1: 'var(--cbg1)',
        cor: '#E85112',
        cbg2: '#FCF8F7',
        cbg3: '#F6F6F6',
        cbg4: '#F5F5F5',
        cbg5: '#A3A3A3',
      },
      boxShadow: {
        'cs1': '2px 4px 4px 0px rgba(0, 0, 0, 0.25)',
        'cs2': '0px 4px 4px 0px rgba(0, 0, 0, 0.15)',
        'cs3': '0px 2px 30px 0px rgba(0, 0, 0, 0.21)',
        'cs4': '0px 0px 3.107px 0px rgba(24, 20, 31, 0.06), 0px 24.856px 55.925px 0px rgba(24, 20, 31, 0.15)',
        'cs5': '0px 2px 4px 2px rgba(232, 81, 18, 0.5)',
        'cs6': '0px 2px 4px 2px rgba(0, 0, 0, 0.15)',
      },
      backgroundImage: {
        'cbg-radial': 'radial-gradient(circle, #fff, #f3f4f6)',
      },
    },
  },
  plugins: [],
}