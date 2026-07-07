import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#111844",
        secondary: "#4B5694",
        accent: "#7288AE",
        highlight: "#EAE0CF",
        ink: "#050816",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        glow: "0 0 80px rgba(114, 136, 174, 0.2)",
      },
    },
  },
};

export default config;
