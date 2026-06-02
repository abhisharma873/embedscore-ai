/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#060c1a",
          900: "#0a1228",
          800: "#0f1b3d",
          700: "#16264f",
          600: "#1d3266",
        },
        electric: {
          400: "#4d8cff",
          500: "#2563eb",
          600: "#1d4ed8",
        },
        signal: {
          300: "#ffd23f",
          400: "#ffb800",
          500: "#f59e0b",
        },
        mist: "#eef2fb",
      },
      fontFamily: {
        display: ['"Clash Display"', '"Space Grotesk"', "sans-serif"],
        sans: ['"Geist"', "system-ui", "sans-serif"],
        mono: ['"Geist Mono"', "monospace"],
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite",
      },
    },
  },
  plugins: [],
};
