/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0B1F3A",
        secondary: "#DC2626",
        agc: {
          navy: "#0B1F3A",
          dark: "#0B1F3A",
          orange: "#DC2626",
          bg: "#F5F7FA",
          card: "#FFFFFF",
          border: "#E5E7EB",
          text: "#1F2937",
        },
        navy: {
          50: "#F8FAFC",
          100: "#E5E7EB",
          300: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          800: "#0B1F3A",
          900: "#0B1F3A",
        },
      },
      boxShadow: {
        card: "0 8px 24px rgba(11, 31, 58, 0.06)",
        "card-lg": "0 16px 40px rgba(11, 31, 58, 0.10)",
      },
      borderRadius: {
        agc: "18px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translate3d(0, 24px, 0)" },
          "100%": { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in-left": {
          "0%": { opacity: "0", transform: "translate3d(-32px, 0, 0)" },
          "100%": { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translate3d(32px, 0, 0)" },
          "100%": { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -12px, 0)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.9" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-50%, 0, 0)" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "truck-move": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(10px, -4px, 0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fade-in 0.7s ease-out both",
        "slide-in-left": "slide-in-left 0.8s cubic-bezier(0.16, 1, 0.3, 1) both",
        "slide-in-right": "slide-in-right 0.8s cubic-bezier(0.16, 1, 0.3, 1) both",
        float: "float 7s ease-in-out infinite",
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
        shimmer: "shimmer 1.8s linear infinite",
        marquee: "marquee 28s linear infinite",
        "gradient-x": "gradient-x 8s ease-in-out infinite",
        "truck-move": "truck-move 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
