import type { Config } from 'tailwindcss';
import tailwindScrollbar from 'tailwind-scrollbar';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      padding: {
        DEFAULT: '15px',
      },
    },
    screens: {
      sm: '640px',
      md: '768px',
      lg: '960px',
      xl: '1200px',
    },
    extend: {
      colors: {
        primary: '#131424',
        secondary: '#393A47',
        accent: '#F13024',
        brand: {
          DEFAULT: '#4F46E5',
          hover: '#4338CA',
        },
        surface: {
          DEFAULT: 'rgb(var(--ds-surface) / <alpha-value>)',
          muted: 'rgb(var(--ds-surface-muted) / <alpha-value>)',
        },
        borderSubtle: 'rgb(var(--ds-border) / <alpha-value>)',
        status: {
          available: '#10B981',
          highlight: '#F59E0B',
        },
      },
      backgroundImage: {
        explosion: 'url("/bg-explosion.png")',
        circles: 'url("/bg-circles.png")',
        circleStar: 'url("/circle-star.svg")',
        site: 'url("/site-bg.svg")',
      },
      animation: {
        'spin-slow': 'spin 6s linear infinite',
      },
      fontFamily: {
        sans: [`var(--font-inter)`, 'sans-serif'],
        mono: [`var(--font-jetbrains-mono)`, 'monospace'],
        poppins: [`var(--font-poppins)`, 'sans-serif'],
        sora: [`var(--font-sora)`, 'sans-serif'],
      },
    },
  },
  plugins: [tailwindScrollbar],
};

export default config;
