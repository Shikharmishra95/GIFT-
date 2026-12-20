/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', '"Dancing Script"', 'cursive'],
        hand: ['"Caveat"', 'cursive'],
        mono: ['"Space Mono"', 'monospace'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: '#FAF3EB',
        paper: '#FDF9F3',
        roseDeep: '#B32146',
        roseBright: '#F02D6C',
        roseSoft: '#FCE3EC',
        goldWarm: '#D6A456',
      },
    },
  },
  plugins: [],
}
