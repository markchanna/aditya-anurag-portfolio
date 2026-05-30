import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./constants/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "3rem",
        "2xl": "4rem",
      },
      screens: {
        "2xl": "1440px",
      },
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: "#050505",
          900: "#0B0B0B",
          800: "#101010",
          700: "#161616",
          600: "#1C1C1C",
        },
        bone: {
          DEFAULT: "#F7F7F5",
          200: "#EFEFEC",
          300: "#E4E4DF",
        },
        gold: {
          DEFAULT: "#C8A66B",
          400: "#D4B98A",
          500: "#C8A66B",
          600: "#A8884F",
        },
        muted: {
          DEFAULT: "#A1A1AA",
          fg: "#71717A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "SF Pro Display", "system-ui", "sans-serif"],
        display: ["var(--font-inter)", "SF Pro Display", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xs": ["clamp(2.5rem, 5vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.03em", fontWeight: "700" }],
        "display-sm": ["clamp(3rem, 6vw, 4.5rem)", { lineHeight: "1.02", letterSpacing: "-0.03em", fontWeight: "700" }],
        "display-md": ["clamp(3.75rem, 8vw, 6rem)", { lineHeight: "0.98", letterSpacing: "-0.035em", fontWeight: "700" }],
        "display-lg": ["clamp(4.5rem, 10vw, 7.5rem)", { lineHeight: "0.96", letterSpacing: "-0.04em", fontWeight: "800" }],
        "display-xl": ["clamp(5rem, 12vw, 9rem)", { lineHeight: "0.94", letterSpacing: "-0.045em", fontWeight: "800" }],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        "radial-fade": "radial-gradient(ellipse at center, rgba(200,166,107,0.18) 0%, rgba(5,5,5,0) 60%)",
      },
      keyframes: {
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(1.6)" },
        },
        "float-y": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        shimmer: "shimmer 3s linear infinite",
        "pulse-dot": "pulse-dot 2.4s ease-in-out infinite",
        "float-y": "float-y 6s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
