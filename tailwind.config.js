
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to:   { transform: "translateX(-100%)" },
        },
        scrollTrack: {
          "0%":   { left: "-50%" },
          "100%": { left: "150%" },
        },
      },
      // ── sab ek jagah ──
      animation: {
        marquee:          "marquee 16s linear infinite",
        "marquee-slow":   "marquee 24s linear infinite",
        "marquee-fast":   "marquee 8s linear infinite",
        "scroll-track":   "scrollTrack 3s linear infinite",
      },
      transitionDuration: {
        3000:  "3000s",
        5000:  "5000s",
        10000: "10000s",
      },
      
    },
  },
  plugins: [],
}