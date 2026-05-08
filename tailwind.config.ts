import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0A1A3C",
        slate: "#F4F6FA",
        accent: "#31B5C9",
        gold: "#C8A56A"
      },
      boxShadow: {
        soft: "0 10px 35px rgba(10, 26, 60, 0.10)",
      }
    },
  },
  plugins: [],
};

export default config;
