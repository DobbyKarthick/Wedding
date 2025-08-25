import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Custom colors from design tokens
        mahal: {
          'bg-start': '#667eea',
          'bg-end': '#764ba2',
          'accent-pink': '#ff6b6b',
          'accent-teal': '#4edcc4',
          'whatsapp': '#25d366',
          'text': '#0f1020',
          'text-on-dark': '#ffffff',
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        // Custom border radius
        'card': '18px',
        'button': '999px',
        'image': '16px',
        'modal': '20px',
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Cormorant Garamond", "serif"],
      },
      fontSize: {
        'display': ['clamp(2.4rem, 3.6vw + 1rem, 4rem)', { lineHeight: '1.08' }],
        'h1': ['clamp(1.8rem, 2.4vw + 1rem, 3rem)', { lineHeight: '1.2' }],
        'h2': ['clamp(1.6rem, 1.6vw + 1rem, 2.4rem)', { lineHeight: '1.3' }],
        'h3': ['clamp(1.4rem, 1.2vw + 1rem, 2rem)', { lineHeight: '1.4' }],
        'body': ['1.15rem', { lineHeight: '1.6' }],
        'small': ['0.9rem', { lineHeight: '1.5' }],
      },
      spacing: {
        'section-y': '56px',
        'card-padding': '18px',
        'gap-xs': '8px',
        'gap-sm': '14px',
        'gap-md': '18px',
        'gap-lg': '22px',
        'gap-xl': '28px',
        'gap-2xl': '32px',
      },
      boxShadow: {
        'light': '0 10px 30px rgba(0, 0, 0, 0.15)',
        'heavy': '0 20px 60px rgba(0, 0, 0, 0.25)',
        'floating': '0 20px 40px rgba(37, 211, 102, 0.45)',
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "float": "float 18s ease-in-out infinite alternate",
        "pulse-custom": "pulse-custom 2.4s infinite",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "float": {
          to: { transform: "translate3d(2vmax, -2vmax, 0) scale(1.02)" },
        },
        "pulse-custom": {
          "0%": { 
            boxShadow: "0 0 0 0 rgba(37, 211, 102, 0.4), 0 20px 40px rgba(37, 211, 102, 0.45), inset 0 3px 0 rgba(255,255,255,0.6)" 
          },
          "70%": { 
            boxShadow: "0 0 0 18px rgba(37, 211, 102, 0), 0 20px 40px rgba(37, 211, 102, 0.45), inset 0 3px 0 rgba(255,255,255,0.6)" 
          },
          "100%": { 
            boxShadow: "0 0 0 0 rgba(37, 211, 102, 0), 0 20px 40px rgba(37, 211, 102, 0.45), inset 0 3px 0 rgba(255,255,255,0.6)" 
          },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
