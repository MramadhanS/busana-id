/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // 1. CONFIG FONT
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'], // Gunakan class 'font-playfair'
        jakarta: ['var(--font-jakarta)', 'sans-serif'], // Gunakan class 'font-jakarta'
      },
      // 2. CONFIG WARNA PREMIUM
      colors: {
        // Warna Utama (Identitas)
        terracotta: {
          DEFAULT: '#8B3A3A', // Merah Bata (Budaya)
          dark: '#6D2E2E',    // Untuk Hover
          light: '#D6BCBC',   // Untuk Background tipis
        },
        gold: {
          DEFAULT: '#C5A059', // Emas Muted (Tidak norak, tapi elegan)
          glow: '#EAD89E',    // Emas Terang
        },
        navy: {
          DEFAULT: '#1A365D', // Biru Gelap (Pengganti Hitam agar tidak keras)
          deep: '#0F2442',
        },
        paper: {
          DEFAULT: '#F9F7F2', // Putih Gading (Nyaman di mata/Friendly)
        },
      },
      // 3. CONFIG BACKGROUND IMAGE (Tekstur)
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}