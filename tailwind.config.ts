import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#FF6B35",
          "orange-dark": "#E55A2B",
        },
        gray: {
          850: "#1a1d24",
          900: "#0f1115",
          950: "#0a0b0e",
        },
      },
      fontFamily: {
        sans: ['var(--font-opensans)', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['var(--font-inter)', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px #FF6B35, 0 0 10px #FF6B35" },
          "100%": { boxShadow: "0 0 10px #FF6B35, 0 0 20px #FF6B35, 0 0 30px #FF6B35" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
