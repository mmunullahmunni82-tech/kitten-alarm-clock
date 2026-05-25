import type { Config } from 'tailwindcss'

export default {
  content: ['./src/renderer/**/*.{html,tsx,ts}'],
  theme: {
    extend: {
      colors: {
        kitty: {
          pink: '#FFB5C2',
          rose: '#F8A4B8',
          peach: '#FFD4B8',
          cream: '#FFF5EE',
          lavender: '#E8D5F5',
          mint: '#B8E8D0',
          sky: '#B8D8F0',
          cocoa: '#8B6914',
          charcoal: '#4A4A4A',
        }
      },
      fontFamily: {
        kitty: ['"Comic Sans MS"', '"Microsoft YaHei"', 'cursive', 'sans-serif'],
      },
      animation: {
        'bounce-slow': 'bounce 2s ease-in-out infinite',
        'wiggle': 'wiggle 0.5s ease-in-out infinite',
        'blink': 'blink 3s ease-in-out infinite',
        'tail-wag': 'tailWag 1.5s ease-in-out infinite',
        'ear-twitch': 'earTwitch 4s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        blink: {
          '0%, 90%, 100%': { transform: 'scaleY(1)' },
          '95%': { transform: 'scaleY(0.1)' },
        },
        tailWag: {
          '0%, 100%': { transform: 'rotate(-10deg)' },
          '50%': { transform: 'rotate(10deg)' },
        },
        earTwitch: {
          '0%, 90%, 100%': { transform: 'rotate(0deg)' },
          '95%': { transform: 'rotate(-15deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      }
    }
  },
  plugins: []
} satisfies Config
