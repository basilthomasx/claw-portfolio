/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        claw: {
          offwhite: '#FBF8F3',
          offwhiteDark: '#F2EDE4',
          cream: '#F4ECE1',
          creamLight: '#FAF6EE',
          creamDark: '#E5DAC8',
          orange: '#FF5400',
          orangeHover: '#E04800',
          orangeLight: '#FFF2EB',
          mustard: '#CCA43B',
          mustardLight: '#E5BC48',
          mustardDark: '#9E7E24',
          tan: '#C5A880',
          tanLight: '#DFCDAF',
          tanDark: '#9E7E55',
          black: '#121214',
          darkCharcoal: '#1E1E24',
          slateMetal: '#2E3239',
          steel: '#4A505B',
          steelLight: '#8D94A0',
          bronze: '#795548',
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        'claw-card': '0 10px 25px -5px rgba(18, 18, 20, 0.08), 0 8px 10px -6px rgba(18, 18, 20, 0.05)',
        'claw-lift': '0 25px 50px -12px rgba(18, 18, 20, 0.25), 0 0 0 2px rgba(255, 84, 0, 0.2)',
        'claw-machine': 'inset 0 2px 10px rgba(0,0,0,0.06), 0 20px 40px -15px rgba(0,0,0,0.1)',
        'claw-metal': 'inset 0 1px 1px rgba(255,255,255,0.4), inset 0 -2px 4px rgba(0,0,0,0.3)',
      },
      keyframes: {
        cableSway: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(1.5deg)' },
          '75%': { transform: 'rotate(-1.5deg)' },
        },
        boxFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-3px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.6 },
        }
      },
      animation: {
        'cable-sway': 'cableSway 3s ease-in-out infinite',
        'box-float': 'boxFloat 4s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
