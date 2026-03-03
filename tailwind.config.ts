import type { Config } from 'tailwindcss';

const config: Config = {
  // Tailwind sınıfları kullanılan dosyaları tarar
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  // Koyu tema için class stratejisi
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Turuncu vurgu rengi
        accent: {
          DEFAULT: '#ff7a3d',
          hover: '#ff6020',
          light: '#ff9a6c',
        },
        // Arka plan renkleri
        dark: {
          DEFAULT: '#0f0f0f',
          card: '#1a1a1a',
          border: '#2a2a2a',
          muted: '#3a3a3a',
        },
        // Metin renkleri
        light: {
          DEFAULT: '#ffffff',
          muted: '#a0a0a0',
          subtle: '#6b7280',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
        display: ['var(--font-poppins)', 'Poppins', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow':
          'radial-gradient(ellipse at center, rgba(255,122,61,0.15) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
};

export default config;
