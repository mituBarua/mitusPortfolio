import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#100d0a",
        panel: "#17130f",
        panelBorder: "#2b241c",
        row: "#211b14",
        rowHover: "#2a2219",
        amber: "#f0a44c",
        amberBright: "#ffc46b",
        rust: "#c1622f",
        text: "#f0ece4",
        textDim: "#7d7263",
        textMid: "#b3a795",
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "'Fira Code'", "ui-monospace", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
