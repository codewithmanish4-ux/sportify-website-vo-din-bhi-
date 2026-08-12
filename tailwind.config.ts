import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#EFE3C8",
        paper: "#E7D8B4",
        dustyorange: "#C97B4A",
        mutedyellow: "#D8A85B",
        woodbrown: "#5A3A26",
        darkwood: "#3B2417",
        charcoal: "#1C1712",
        redaccent: "#8C3A2B",
        bulb: "#FFC978",
        /* teal room-wall palette, matched to the reference room */
        tealwall: "#3E6E5E",
        tealwalldark: "#274A3F",
        tealwalldeep: "#1A342C",
        stonefloor: "#8A9490",
        stonefloordark: "#5C6663",
        rope: "#C9A876",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
        devanagari: ["var(--font-devanagari)", "sans-serif"],
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "8%": { opacity: "0.4" },
          "10%": { opacity: "1" },
          "23%": { opacity: "0.85" },
          "24%": { opacity: "1" },
          "60%": { opacity: "1" },
          "62%": { opacity: "0.5" },
          "63%": { opacity: "1" },
        },
        drift: {
          "0%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(6px,-10px)" },
          "100%": { transform: "translate(0,0)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0,0)" },
          "10%": { transform: "translate(-2%,-3%)" },
          "20%": { transform: "translate(-4%,2%)" },
          "30%": { transform: "translate(2%,-4%)" },
          "40%": { transform: "translate(-2%,5%)" },
          "50%": { transform: "translate(-4%,2%)" },
          "60%": { transform: "translate(3%,0)" },
          "70%": { transform: "translate(0,3%)" },
          "80%": { transform: "translate(-3%,0)" },
          "90%": { transform: "translate(2%,2%)" },
        },
        breathe: {
          "0%, 100%": { transform: "scaleY(1) translateY(0)" },
          "50%": { transform: "scaleY(1.008) translateY(-1px)" },
        },
      },
      animation: {
        flicker: "flicker 6s ease-in-out infinite",
        drift: "drift 14s ease-in-out infinite",
        scanline: "scanline 6s linear infinite",
        grain: "grain 1s steps(6) infinite",
        breathe: "breathe 4.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
