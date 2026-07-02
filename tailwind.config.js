/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          1: '#111111',
          2: '#1a1a1a',
          3: '#222222',
          4: '#888888',
          5: '#333333'
        },
      },
      fontFamily: {
        spaceGrotesk: ['Space Grotesk', 'sans-serif'],
        mono: ['monospace'],
        glancyr: ['Glancyr', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'ripple': 'ripple 2s linear infinite',
      },
      keyframes: {
        ripple: {
          '0%': { transform: 'translate(-50%, -50%) scale(1)' },
          '100%': { transform: 'translate(-50%, -50%) scale(1.5)', opacity: '0' },
        }
      }
    },
  },
  plugins: [],
}
