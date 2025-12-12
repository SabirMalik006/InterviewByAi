import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        border: "#e2e8f0",
        input: "#e2e8f0",
        ring: "hsl(var(--ring))",
        background: "#f8fafc",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#1e40af",
          foreground: "#ffffff",
          hover: "#1e3a8a",
          light: "#3b82f6",
        },
        secondary: {
          DEFAULT: "#475569",
          foreground: "#ffffff",
          hover: "#334155",
        },
        accent: {
          DEFAULT: "#059669",
          foreground: "#ffffff",
          hover: "#047857",
        },
        success: {
          DEFAULT: "#10b981",
          foreground: "#ffffff",
          hover: "#059669",
        },
        warning: {
          DEFAULT: "#f59e0b",
          foreground: "#ffffff",
          hover: "#d97706",
        },
        error: {
          DEFAULT: "#dc2626",
          foreground: "#ffffff",
          hover: "#b91c1c",
        },
        info: {
          DEFAULT: "#3b82f6",
          foreground: "#ffffff",
          hover: "#2563eb",
        },
        surface: {
          DEFAULT: "#ffffff",
          elevated: "#f1f5f9",
          foreground: "hsl(var(--foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "12px",
        md: "8px",
        sm: "4px",
        full: "24px",
      },
    },
  },
  plugins: [],
}

export default config

