import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        clay: {
          DEFAULT: "#C0522F",
          dark: "#9E3E20",
          light: "#D9764F",
        },
        green: {
          DEFAULT: "#1F4D3A",
          deep: "#16382A",
          soft: "#2C6350",
        },
        sand: "#F6EFE3",
        brass: {
          DEFAULT: "#B98A46",
          light: "#D8B274",
        },
        ink: "#2A211B",
      },
      fontFamily: {
        serif: ['"Playfair Display"', "Georgia", "Cambria", "serif"],
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        brand: "0.18em",
      },
      boxShadow: {
        card: "0 1px 2px rgba(42,33,27,0.04), 0 12px 32px -18px rgba(42,33,27,0.25)",
        float: "0 10px 26px -8px rgba(31,77,58,0.55)",
      },
    },
  },
  plugins: [],
};

export default config;
