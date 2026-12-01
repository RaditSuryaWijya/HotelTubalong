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
        emerald: {
          deep: "#1E5B45",
          dark: "#154232",
          soft: "#EBF3EF",
        },
        gold: {
          warm: "#C59B5F",
          light: "#DFC398",
          muted: "#F7F1E6",
        },
        ivory: "#FAF9F6",
        charcoal: "#1C2420",
        slate: {
          soft: "#5E6A64",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
