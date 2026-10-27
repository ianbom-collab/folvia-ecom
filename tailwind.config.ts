import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#FFFFFF",
          surface: "#FAFAFA",
          subtle: "#F5F5F5",
          border: "#E5E5E5",
          borderDark: "#D1D5DB",
          text: "#1F1F1F",
          muted: "#6D7175",
          accent: "#111111",
          gold: "#B59E5D",
          cream: "#F9F8F6",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.02em",
        wide: "0.08em",
        wider: "0.14em",
        widest: "0.22em",
      },
      screens: {
        xs: "375px",
      },
    },
  },
  plugins: [],
};

export default config;
