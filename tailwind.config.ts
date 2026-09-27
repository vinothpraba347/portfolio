import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        coal: "#0B0B0A",
        panel: "#141412",
        sunken: "#080807",
        line: "#26251F",
        paper: {
          DEFAULT: "#F0EDE4",
          muted: "#9A937F",
          subtle: "#6E6859",
        },
        accent: {
          DEFAULT: "#E0963C",
          hover: "#F0B25E",
          soft: "#2A2115",
        },
        success: "#7FA886",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        "display-2xl": [
          "clamp(3.5rem, 11vw, 10rem)",
          { lineHeight: "0.92", letterSpacing: "-0.03em" },
        ],
        "display-xl": [
          "clamp(3rem, 8.5vw, 7rem)",
          { lineHeight: "0.96", letterSpacing: "-0.02em" },
        ],
        display: [
          "clamp(2.5rem, 6vw, 4.25rem)",
          { lineHeight: "1.02", letterSpacing: "-0.02em" },
        ],
        h1: [
          "clamp(1.9rem, 4vw, 3rem)",
          { lineHeight: "1.08", letterSpacing: "-0.015em" },
        ],
        h2: [
          "clamp(1.45rem, 3vw, 2.1rem)",
          { lineHeight: "1.15", letterSpacing: "-0.01em" },
        ],
        h3: ["1.25rem", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
        "body-lg": ["1.125rem", { lineHeight: "1.75" }],
        body: ["1rem", { lineHeight: "1.75" }],
        small: ["0.875rem", { lineHeight: "1.65" }],
        caption: ["0.75rem", { lineHeight: "1.5" }],
        "mono-label": [
          "0.6875rem",
          { lineHeight: "1.4", letterSpacing: "0.18em", fontWeight: "500" },
        ],
      },
      maxWidth: {
        site: "1240px",
        prose: "38rem",
      },
      transitionTimingFunction: {
        cine: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
