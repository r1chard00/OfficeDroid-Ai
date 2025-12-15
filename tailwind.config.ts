import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // OfficeDroid brand colors
        'electric-blue': '#00D9FF',
        'neon-cyan': '#00FFF7',
        'brass': '#B8860B',
        'dark-brass': '#6B5A3D',
        'bright-brass': '#DAA520',
        'dark-navy': '#0A0F1E',
        'deep-navy': '#1A1F35',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(0, 217, 255, 0.5)',
        'neon-cyan': '0 0 30px rgba(0, 255, 247, 0.6)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 217, 255, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(0, 217, 255, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
