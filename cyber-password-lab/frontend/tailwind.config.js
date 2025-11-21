/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Space Grotesk", "Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        "ds-night": "#040410",
        "ds-panel": "#0d0f24",
        "ds-panel-light": "#151835",
        "ds-accent": "#7cf9c5",
        "ds-accent-2": "#6ea8ff",
        "ds-warning": "#ffba6b",
        "ds-danger": "#ff6f91",
      },
      boxShadow: {
        glow: "0 10px 40px rgba(108, 240, 188, 0.35)",
      },
    },
  },
  plugins: [],
};

