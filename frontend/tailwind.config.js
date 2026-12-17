/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
const v = (n) => `rgb(var(--${n}) / <alpha-value>)`;

const config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: v("ink-950"),
          900: v("ink-900"),
          800: v("ink-800"),
          700: v("ink-700"),
          600: v("ink-600"),
        },
        mist: { 100: v("mist-100"), 200: v("mist-200"), 400: v("mist-400") },
        copy: {
          heading: "#0F172A",
          body: "#475569",
          secondary: "#64748B",
          accent: "#0369A1",
          action: "#075985",
          "hero-description": "#E2F6FF",
          "hero-highlight": "#67E8F9",
        },
        brand: {
          DEFAULT: v("brand-600"),
          soft: v("brand-soft"),
          dark: v("brand-800"),
          50: "#EAF7FC",
          100: "#DAF0FA",
          200: "#C1E8F8",
          300: "#8EDAF2",
          400: v("brand-400"),
          500: v("brand-500"),
          600: v("brand-600"),
          700: "#0B5D87",
          800: v("brand-800"),
          900: "#102E50",
          950: "#0D1728",
          ocean: "#087BB9",
          "ocean-strong": "#0875A9",
        },
      },
      fontFamily: {
        sans: ["'Outfit Variable'", "system-ui", "sans-serif"],
        display: ["'Outfit Variable'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono Variable'", "ui-monospace", "monospace"],
      },
      keyframes: {
        orbit: { to: { transform: "rotate(360deg)" } },
        glow: { "0%,100%": { boxShadow: "0 0 0 0 rgb(var(--brand-400) / 0.36)" }, "50%": { boxShadow: "0 0 0 14px rgb(var(--brand-400) / 0)" } },
        "marquee-rev": { "0%": { transform: "translateX(-50%)" }, "100%": { transform: "translateX(0)" } },
        "orbit-rev": { to: { transform: "rotate(-360deg)" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        orb: {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(40px,-30px,0) scale(1.12)" },
        },
        shimmer: { "0%": { backgroundPosition: "0% 50%" }, "100%": { backgroundPosition: "200% 50%" } },
      },
      animation: {
        orbit: "orbit 45s linear infinite",
        glow: "glow 2.2s ease-out infinite",
        "marquee-rev": "marquee-rev 30s linear infinite",
        "orbit-rev": "orbit-rev 45s linear infinite",
        marquee: "marquee 28s linear infinite",
        float: "float 6s ease-in-out infinite",
        orb: "orb 14s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
