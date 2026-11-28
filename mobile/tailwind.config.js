/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        lexend_400: ["Lexend_400Regular"],
        lexend_500: ["Lexend_500Medium"],
        lexend_600: ["Lexend_600SemiBold"],
        lexend_700: ["Lexend_700Bold"],
      },
    },
  },
  plugins: [],
};
