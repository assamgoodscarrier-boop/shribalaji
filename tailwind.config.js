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
    },
  },
  plugins: [],
};
