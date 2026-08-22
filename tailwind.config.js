/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-bg': '#FFFDF9',
        'brand-cream': '#F8F2E8',
        'brand-beige': '#EFE4D4',
        'brand-gold': '#C58A25',
        'brand-darkgold': '#9C6419',
        'brand-lightgold': '#E6BA64',
        'brand-text': '#151515',
        'brand-muted': '#68625B',
        'brand-border': '#E9DDCE',
        'brand-mystic': '#171126',
        'brand-purple': '#3A2455',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        display: ['"Lobster Two"', '"Playfair Display"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 10px 30px -10px rgba(197, 138, 37, 0.08), 0 4px 15px -3px rgba(0, 0, 0, 0.03)',
        'luxury-hover': '0 20px 40px -15px rgba(197, 138, 37, 0.15), 0 8px 25px -5px rgba(0, 0, 0, 0.06)',
        'mystic': '0 20px 50px -10px rgba(23, 17, 38, 0.25)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
