import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./sections/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#004aad",   // dark blue
        secondary: "#00bfa6", // teal
        accent: "#fbbf24",    // amber
        background: "#f9fafb",
        text: "#111827",
      },
    },
  },
  plugins: [],
}

export default config
