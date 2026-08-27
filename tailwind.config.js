/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#141A12",
        "ink-soft": "#4B564A",
        paper: "#F7F7F3",
        line: "#E7E7E0",
        green: {
          50: "#F2F7EF",
          100: "#E7F1E4",
          600: "#2E7D3A",
          700: "#1F5C2E",
          900: "#16321B",
        },
        amber: {
          DEFAULT: "#C98A2C",
          100: "#FBF0DD",
        },
        red: {
          DEFAULT: "#C2503B",
          100: "#FBEAE6",
        },
        blue: {
          DEFAULT: "#3D6FB4",
          100: "#E9F1FB",
        },
      },
      fontFamily: {
        display: ["Manrope", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(20,26,18,0.04), 0 8px 24px -12px rgba(20,26,18,0.08)",
      },
      borderRadius: {
        card: "20px",
      },
    },
  },
  plugins: [],
};
