/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        evergreen: {
          DEFAULT: '#2D4A3E',
          light: '#3D6355',
          dark: '#1A2E26',
        },
        birch: {
          DEFAULT: '#F5F0E8',
          dark: '#EDE6D6',
        },
        moss: {
          DEFAULT: '#8FA98C',
          dark: '#6B8A68',
        },
        berry: {
          DEFAULT: '#C2565A',
          dark: '#A8474B',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
    },
  },
  plugins: [],
};