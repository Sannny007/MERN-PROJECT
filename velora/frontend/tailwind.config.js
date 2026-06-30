/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: "#0F0B22",
          50: "#EFEDF7",
          100: "#D8D2EC",
          200: "#B2A6D9",
          300: "#8C79C6",
          400: "#6750A3",
          500: "#1B1035",
          600: "#170D2D",
          700: "#130A24",
          800: "#0F0B22",
          900: "#0A0717",
        },
        coral: {
          DEFAULT: "#FF5470",
          light: "#FF8093",
          dark: "#E63A57",
        },
        gold: {
          DEFAULT: "#FFC857",
          light: "#FFDA8C",
        },
        cream: "#FFF8F0",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(255, 84, 112, 0.35)",
        goldGlow: "0 0 30px rgba(255, 200, 87, 0.35)",
        card: "0 10px 30px -10px rgba(15, 11, 34, 0.15)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "spin-slow": "spin 12s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
        marquee: "marquee 25s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
