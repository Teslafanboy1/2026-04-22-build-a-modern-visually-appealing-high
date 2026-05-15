import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#f4f4f5",
        ivory: "#ffffff",
        sand: "#d4d4d8",
        mist: "#e4e4e7",
        ink: "#18181b",
        slate: "#52525b",
        teal: {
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
        sky: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-oswald)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 16px 50px -28px rgba(36, 51, 64, 0.18)",
        lift: "0 20px 60px -30px rgba(27, 63, 67, 0.28)",
        insetGlow: "inset 0 1px 0 rgba(255, 255, 255, 0.55)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top left, rgba(88,170,174,0.18), transparent 42%), radial-gradient(circle at 85% 15%, rgba(128,173,198,0.18), transparent 30%), linear-gradient(180deg, rgba(253,250,247,0.92), rgba(247,243,238,0.98))",
        "soft-grid":
          "linear-gradient(rgba(67,139,144,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(67,139,144,0.08) 1px, transparent 1px)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
