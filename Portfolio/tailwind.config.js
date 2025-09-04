/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#F35034",
        primaryHover: "#1ED760",
        accent: "#E63E21",
        background: "#161616",
        cardbg: "#1B1B1B",
        text: {
          primary: "#FFFFFF",
          secondary: "#C0C0C0",
        },
        error: "#E0245E",
      },
    },
  },
  plugins: [],
}
