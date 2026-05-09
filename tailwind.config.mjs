/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Legacy aliases — remapped to the new Neapolitan palette so existing markup stays valid
        'charred-black': '#2a221c',   // --char
        'smoke-brown': '#3a2d23',
        'warm-paper': '#f3e8d2',      // --semolina
        'flour-cream': '#f3e8d2',
        'ember-orange': '#c14d2c',    // --terracotta
        'tomato-red': '#a83423',      // --tomato
        'olive-green': '#87967a',     // --basil
        'stone-grey': '#6b5d4f',
        // New canonical names
        terracotta: {
          DEFAULT: '#c14d2c',
          deep: '#9c3a1f',
        },
        char: {
          DEFAULT: '#2a221c',
          deep: '#1a140f',
        },
        semolina: {
          DEFAULT: '#f3e8d2',
          warm: '#ead8b3',
        },
        basil: {
          DEFAULT: '#87967a',
          deep: '#5d6c52',
        },
        tomato: '#a83423',
        gold: '#c9a256',
      },
      fontFamily: {
        display: ['"Playfair Display"', '"DM Serif Display"', 'Georgia', 'serif'],
        cinzel: ['Cinzel', '"Playfair Display"', 'serif'],
        body: ['Lora', '"EB Garamond"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'IBM Plex Mono', 'monospace'],
        accent: ['"Caveat"', 'cursive'],
        italic: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      animation: {
        'flame-flicker': 'flame-flicker 4s ease-in-out infinite',
        marquee: 'marquee 60s linear infinite',
        'slide-up': 'slide-up 0.6s ease-out forwards',
        'spin-slow': 'spin-slow 38s linear infinite',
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
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};
