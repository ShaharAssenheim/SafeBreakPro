/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        sans: ['Barlow', 'Rubik', 'sans-serif'],
      },
      colors: {
        brand: {
          red: '#FF2020',
          'red-dark': '#CC0000',
          'red-light': '#FF5555',
          orange: '#FF6500',
          'orange-dark': '#E05500',
          dark: '#060606',
          surface: '#0E0E0E',
          'surface-2': '#161616',
          'surface-3': '#1E1E1E',
          border: '#232323',
          cream: '#EDE8DF',
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'bounce-slow': 'bounce 2s infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(ellipse at center, rgba(255,32,32,0.18) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
}
