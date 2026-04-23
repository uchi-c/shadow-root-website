import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#070B0F",
        panel: "#0E151C",
        line: "#24313C",
        steel: "#9BA8B5",
        trust: "#65D6AD",
        copper: "#C8874B",
        ivory: "#F2EFE7"
      },
      boxShadow: {
        "soft-ring": "0 0 0 1px rgba(101, 214, 173, 0.12), 0 24px 80px rgba(0, 0, 0, 0.28)"
      }
    }
  },
  plugins: []
};

export default config;
