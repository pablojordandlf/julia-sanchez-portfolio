import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./pages/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "bg-primary": "#0A0A0F",
        "bg-secondary": "#12121A",
        "bg-tertiary": "#1A1A25",
        "accent-gold": "#D4A853",
        "accent-gold-light": "#E8C87A",
        "accent-gold-dark": "#B8943F",
        "text-primary": "#FAFAF9",
        "text-secondary": "#A1A1AA",
        "text-tertiary": "#71717A",
        "border-subtle": "#27272A",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-up": "slideUp 0.5s ease-out forwards",
        "count-up": "countUp 2s ease-out forwards",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp: { "0%": { opacity: "0", transform: "translateY(20px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        pulseGlow: { "0%, 100%": { opacity: "0.3" }, "50%": { opacity: "0.6" } },
      },
      backgroundImage: {
        "gradient-radial-gold": "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(212, 168, 83, 0.15), transparent)",
      },
    },
  },
  plugins: [],
};

export default config;
