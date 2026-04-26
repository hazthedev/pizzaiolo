/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'charred-black': '#161210',
        'smoke-brown': '#241B16',
        'warm-paper': '#F2EBDA',
        'flour-cream': '#EFE6D2',
        'ember-orange': '#E55B1E',
        'tomato-red': '#A8261A',
        'olive-green': '#5C6B3E',
        'stone-grey': '#594E47',
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
        accent: ['Caveat', 'cursive'],
        italic: ['Playfair Display', 'serif'],
      },
      animation: {
        'flame-flicker': 'flame-flicker 4s ease-in-out infinite',
        marquee: 'marquee 60s linear infinite',
        'slide-up': 'slide-up 0.6s ease-out forwards',
      },
      keyframes: {
        'flame-flicker': {
          '0%, 100%': { opacity: '0.85' },
          '50%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
