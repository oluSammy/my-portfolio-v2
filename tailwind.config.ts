import type { Config } from "tailwindcss";

export default {
  content: ["./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Portfolio design tokens
        v3: {
          bg: "#0D0D0C",
          bg2: "#151514",
          bg3: "#1C1C1A",
          fg: "#ECE8E1",
          muted: "#8A867F",
          dim: "#55524D",
          // driven by --v3-accent ("R G B") in src/app/v3.css so it can be themed
          accent: "rgb(var(--v3-accent) / <alpha-value>)",
          danger: "#FF5470",
        },
      },
      fontFamily: {
        v3sans: ["var(--font-v3-sans)", "system-ui", "sans-serif"],
        v3serif: ["var(--font-v3-serif)", "Georgia", "serif"],
        v3mono: ["var(--font-v3-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
