import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#F3F0E7',
        'paper-light': '#FAF8F2',
        'paper-deep': '#E8E3D7',
        ink: '#1C1C19',
        muted: '#65635C',
        line: '#D2CDC1',
        accent: '#166534',
        'accent-light': '#86C99D',
      },
      fontFamily: {
        sans: ['var(--font-inter-sans)', 'Arial', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}
export default config
