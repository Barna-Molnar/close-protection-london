import type { Config } from "tailwindcss";

// Single theme. Tokens mirror the CSS variables in client/src/index.css.
export default {
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        green: { DEFAULT: "var(--green)", 2: "var(--green-2)", line: "var(--green-line)" },
        stone: { DEFAULT: "var(--stone)", 2: "var(--stone-2)" },
        white: "var(--white)",
        ink: "var(--ink)",
        mist: "var(--mist)",
        brass: { DEFAULT: "var(--brass)", soft: "var(--brass-soft)" },
      },
      fontFamily: {
        display: ["Caslon Display", "Georgia", "serif"],
        serif: ["Caslon Text", "Georgia", "serif"],
        sans: ["Hanken", "system-ui", "sans-serif"],
      },
      borderRadius: { none: "0" },
    },
  },
  plugins: [],
} satisfies Config;
