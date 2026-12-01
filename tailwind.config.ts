
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090b12",
        panel: "#111522",
        violet: "#8b5cf6"
      }
    }
  },
  plugins: []
};

export default config;

