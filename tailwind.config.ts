import type { Config } from 'tailwindcss';
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0E0B0B', ink2: '#171717', ink3: '#1F1F1F', ink4: '#262626',
        paper: '#F5F5F5', sand: '#EEECDD', sky: '#DEEFFF',
        brand: { 50:'#F4F6FF',100:'#E0E6FF',200:'#C1D0FF',300:'#A0B6FF',400:'#829BF0',500:'#465BFF',600:'#3043E0',700:'#2534B3',800:'#1B2786',900:'#121B59' },
        navy: '#1A2540', logo: '#2F4FA0',
      },
      fontFamily: {
        sans: ['"Instrument Sans Variable"','Inter','Helvetica Neue','Arial','sans-serif'],
        serif: ['"Cormorant Garamond"','"Iowan Old Style"','"Palatino Linotype"','serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
