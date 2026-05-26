import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      boxShadow: {
        "soft": "0 24px 80px rgba(15, 23, 42, 0.08)",
        "line": "0 1px 0 rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
