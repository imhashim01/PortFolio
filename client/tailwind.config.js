/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#F6C453",
          50: "#FFFBEF",
          100: "#FEF3D2",
          200: "#FCE6A5",
          300: "#FAD978",
          400: "#F8CC66",
          500: "#F6C453",
          600: "#E0A82C",
          700: "#B3841E",
          800: "#856112",
          900: "#573F09",
        },
        ink: {
          DEFAULT: "#0A0B0F",
          50: "#F5F5F7",
          100: "#E4E4E8",
          200: "#C2C3CC",
          300: "#8E8FA0",
          400: "#5B5C70",
          500: "#3A3B4A",
          700: "#1B1C26",
          800: "#131319",
          900: "#0A0B0F",
          950: "#050508",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        sans: ["'Manrope'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "gold-radial":
          "radial-gradient(circle at 30% 20%, rgba(246,196,83,0.14), transparent 55%)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0,0,0,0.45)",
        goldGlow: "0 0 40px -8px rgba(246,196,83,0.35)",
      },
      keyframes: {
        floatSlow: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        floatSlow: "floatSlow 6s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};
