import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:           "var(--bg)",
        "bg-pure":    "var(--bg-pure)",
        surface:      "var(--surface)",
        border:       "var(--border)",
        "border-dark":"var(--border-dark)",
        text:         "var(--text)",
        "text-muted": "var(--text-muted)",
        "text-faint": "var(--text-faint)",
        accent:       "var(--accent)",
        "accent-warm":"var(--accent-warm)",
      },
      fontFamily: {
        display: ["Futura PT", "Futura", "Century Gothic", "Trebuchet MS", "sans-serif"],
        mono:    ["Courier Prime", "Courier New", "monospace"],
      },
      animation: {
        "fade-up":  "fade-up 1.2s cubic-bezier(0.16,1,0.3,1) forwards",
        "fade-in":  "fade-in 1.2s ease forwards",
        "scanline": "scanline 9s linear infinite",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        "scanline": {
          "0%":   { top: "-2px" },
          "100%": { top: "100%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
