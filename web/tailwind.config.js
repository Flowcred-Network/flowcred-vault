/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0f",
      },
      borderOpacity: {
        8: "0.08",
      },
    },
  },
  plugins: [],
};
