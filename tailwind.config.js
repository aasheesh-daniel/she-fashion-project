/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        crimson: {
          DEFAULT: '#8B0D1D',
          bright: '#A91024',
          dark: '#6E0916',
          deep: '#5A0712',
          rich: '#47050E',
          soft: '#C81E34'
        },
        ivory: {
          DEFAULT: '#FAF5EE',
          warm: '#F3E9DC',
          silk: '#FCF9F4',
          pure: '#FFFFFF'
        },
        zari: {
          DEFAULT: '#C9973E',
          light: '#E6C27A',
          pale: '#F6E7C8',
          deep: '#9A6F22'
        },
        obsidian: '#0A0708'
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif']
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'marquee-slow': 'marquee 42s linear infinite'
      }
    }
  },
  plugins: []
};
