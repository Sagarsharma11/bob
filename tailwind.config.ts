import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Impact", "sans-serif"],
      },
      colors: {
        primary: "#10b981",
        secondary: "#059669",
        dark: "#0f172a",
        light: "#f8fafc",
        // Team saffron: main accent for CTAs, highlights and active states
        brand: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
        },
        // Outfield green
        turf: {
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
        },
        // Deep navy: hero bands, footer and dark surfaces
        ink: {
          50: "#f4f6fb",
          100: "#e6eaf4",
          200: "#c9d1e6",
          300: "#9eabcf",
          400: "#6c7cae",
          500: "#4a5a8f",
          600: "#364474",
          700: "#283459",
          800: "#18213d",
          900: "#0e1529",
          950: "#080d1b",
        },
        accent: {
          DEFAULT: "#f97316",
          50: "#fff8f0",
          100: "#ffeee0",
          200: "#ffd4b3",
          300: "#ffbb86",
          400: "#ffa359",
          500: "#ff8c42",
          600: "#e67e38",
          700: "#c66d2e",
          800: "#a65c24",
          900: "#7d461a",
        },
        royal: {
          50: "#f0f3ff",
          100: "#e0e6ff",
          200: "#c1ceff",
          300: "#a1b5ff",
          400: "#819dff",
          500: "#4169E1",
          600: "#3c5cc9",
          700: "#354fb1",
          800: "#2e4299",
          900: "#273581",
        },
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "ball-orbit": {
          from: { transform: "rotate(0deg) translateX(var(--orbit)) rotate(0deg)" },
          to: { transform: "rotate(360deg) translateX(var(--orbit)) rotate(-720deg)" },
        },
        "pop-in": {
          from: { opacity: "0", transform: "translateY(-6px) scale(0.97)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fade-in 0.3s ease-out both",
        "pop-in": "pop-in 0.18s ease-out both",
        "ball-orbit": "ball-orbit 14s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
