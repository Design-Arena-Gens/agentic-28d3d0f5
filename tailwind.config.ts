import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Rajdhani", "ui-sans-serif", "system-ui"],
        body: ["Inter", "ui-sans-serif", "system-ui"]
      },
      colors: {
        dark: "#0e1014",
        accent: {
          DEFAULT: "#ff4655",
          muted: "#f7b6bc"
        }
      },
      boxShadow: {
        glow: "0 0 30px rgba(255, 70, 85, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
