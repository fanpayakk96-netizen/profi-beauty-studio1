import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#24221F",
        cream: "#F3EEE7",
        sand: "#D8C9B8",
        blush: "#C6A994",
        olive: "#747568"
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        display: ["var(--font-cormorant)"]
      },
      boxShadow: {
        soft: "0 24px 80px rgba(36,34,31,.10)"
      }
    }
  },
  plugins: []
};

export default config;