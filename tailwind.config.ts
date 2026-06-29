import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#070b12",
        ink: "#ecf6ff",
        mist: "#0f1624",
        accent: "#00e5ff",
        steel: "#7c3aed",
      },
      boxShadow: {
        editorial: "0 24px 70px rgba(0, 0, 0, 0.32)",
      },
      maxWidth: {
        proseWide: "72rem",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -12px, 0)" },
        },
      },
      animation: {
        drift: "drift 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
