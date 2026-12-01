import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    screens: {
      xs: "375px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        neon: {
          cyan: "#00f0ff",
          "cyan-glow": "rgba(0, 240, 255, 0.4)",
          purple: "#d946ef",
          "purple-glow": "rgba(217, 70, 239, 0.4)",
          blue: "#3b82f6",
          emerald: "#10b981",
          amber: "#f59e0b",
        },
        surface: {
          DEFAULT: "var(--surface)",
          card: "var(--surface-card)",
          muted: "var(--surface-muted)",
          border: "var(--surface-border)",
          glow: "var(--surface-glow)",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      boxShadow: {
        "neon-cyan": "0 0 20px -3px rgba(0, 240, 255, 0.45), 0 0 8px -2px rgba(0, 240, 255, 0.35)",
        "neon-purple": "0 0 20px -3px rgba(217, 70, 239, 0.45), 0 0 8px -2px rgba(217, 70, 239, 0.35)",
        "neon-glow": "0 0 25px -4px rgba(0, 240, 255, 0.25), 0 0 50px -10px rgba(217, 70, 239, 0.2)",
        "glass": "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow": "glow 3s ease-in-out infinite alternate",
      },
      keyframes: {
        glow: {
          "0%": { opacity: "0.4", filter: "drop-shadow(0 0 15px rgba(0, 240, 255, 0.4))" },
          "100%": { opacity: "0.8", filter: "drop-shadow(0 0 25px rgba(217, 70, 239, 0.6))" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

