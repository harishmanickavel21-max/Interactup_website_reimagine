import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          saffron: "#FF5A1F",
          "saffron-dark": "#E0440C",
          indigo: "#4F46E5",
          emerald: "#10B981",
          amber: "#F59E0B",
        },
        surface: {
          light: "#FAF8F5",
          "light-card": "#FFFFFF",
          dark: "#0B0F19",
          "dark-card": "#13192B",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
