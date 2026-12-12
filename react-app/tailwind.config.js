/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B1220",
          soft: "#1E293B",
          muted: "#475569",
          subtle: "#64748B"
        },
        cyanAccent: {
          DEFAULT: "#06B6D4",
          dark: "#0891B2",
          light: "#22D3EE",
          tint: "#ECFEFF"
        }
      },
      fontFamily: {
        display: ['"Barlow Condensed"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"]
      },
      boxShadow: {
        editorial: "0 20px 50px -24px rgba(11, 18, 32, 0.14)",
        cyanGlow: "0 14px 34px -12px rgba(6, 182, 212, 0.35)"
      }
    }
  },
  plugins: []
};
