/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}","./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#030014',
        secondary: '#550372',
        light:{
          100: '#e6b0b0',
          200: '#b0e6d8',
          300: '#ba9cec',
        },
        dark:{
          100: '#b69696',
          200: '#38675b',
          300: '#524465',
        },
        accent : '#c19927',
      }
    },
  },
  plugins: [],
}