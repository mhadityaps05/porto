/** @type {import('tailwindcss').Config} */
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      animation: {
        twinkle: "twinkle 3s ease-in-out infinite",
        "twinkle-slow": "twinkle-slow 5s ease-in-out infinite",
        "twinkle-fast": "twinkle-fast 1.5s ease-in-out infinite",
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.2", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.1)" },
        },
        "twinkle-slow": {
          "0%, 100%": { opacity: "0.3", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.05)" },
        },
        "twinkle-fast": {
          "0%, 100%": { opacity: "0.1", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.2)" },
        },
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      const newUtilities = {
        // Glow putih radius blur 45px
        ".text-glow-white": {
          textShadow: "0 0 45px rgba(255,255,255,1)",
        },
      }
      addUtilities(newUtilities, ["responsive", "hover"])
    },
  ],
}
