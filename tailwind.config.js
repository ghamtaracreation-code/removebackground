/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rmbg: {
          blue: "#2563EB",
          blueHover: "#1D4ED8",
          pink: "#D63864",
          typo: "#0B1922",
          body: "#4B5563",
          lightBg: "#F9FAFB",
          cardBg: "#FFFFFF",
          border: "#E5E7EB"
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

