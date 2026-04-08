import type { Config } from "tailwindcss"

export default {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#2b4a34",
          light: "#3d6b4a",
          dark: "#1a2e20",
        },
        secondary: {
          DEFAULT: "#c9a96e",
          light: "#dfc28f",
          dark: "#a8844a",
        },
      },
    },
  },
} satisfies Config