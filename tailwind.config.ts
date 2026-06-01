import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-quicksand)', 'sans-serif'],
        display: ['Anton', 'sans-serif'],
      },
      colors: {
        brand: {
          blue: '#1A3280',
          'blue-dark': '#0D1A3E',
          'blue-light': '#DBEAFE',
          red: '#CC1111',
          'red-hover': '#B91C1C',
          'red-light': '#FEE2E2',
        },
        surface: '#FFFFFF',
        'text-primary': '#1E293B',
        'text-muted': '#64748B',
        border: '#E2E8F0',
        success: '#10B981',
        danger: '#EF4444',
        bg: '#F8FAFC',
      },
    },
  },
  plugins: [],
};

export default config;
