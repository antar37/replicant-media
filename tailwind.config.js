const { fontFamily } = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./pages/**/*.js", "./components/**/*.js"],
  theme: {
    extend: {
      colors: {
        bone: {
          DEFAULT: "#030303",
          soft: "#0B0D0C",
          deep: "#121715",
        },
        ink: {
          DEFAULT: "#F2F2E8",
          soft: "#C9D0C8",
          muted: "#8A928C",
          faint: "#565E58",
        },
        acid: {
          DEFAULT: "#7CFF9B",
          deep: "#37D46B",
        },
      },
      fontFamily: {
        display: [
          "var(--font-display)",
          '"Big Shoulders Display"',
          "Impact",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          '"Space Mono"',
          "ui-monospace",
          "monospace",
        ],
        sans: ["var(--font-mono)", '"Space Mono"', ...fontFamily.sans],
      },
      letterSpacing: {
        ultratight: "-0.06em",
        brutal: "-0.04em",
      },
      animation: {
        rise: "rise 0.95s cubic-bezier(0.2, 0.8, 0.2, 1) backwards",
        fade: "fade 1.4s ease-out backwards",
        marquee: "marquee 38s linear infinite",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(34px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fade: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
