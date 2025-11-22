'use client'; // Tambahkan ini karena kita pakai usePathname (opsional buat styling aktif nanti)

import Link from 'next/link';
import { User } from 'lucide-react'; // Kita tambah ikon user biar manis

export default function Navbar() {
  return (
    // Container luar untuk posisi fixed
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
      
      {/* Navbar Kapsul Melayang */}
      <nav className="w-full max-w-7xl bg-white/90 backdrop-blur-xl border border-white/40 rounded-full shadow-2xl transition-all duration-300">
        <div className="px-6 md:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* --- LOGO --- */}
            <Link href="/" className="flex items-center gap-3 group">
              {/* Icon Logo Kotak */}
              <div className="w-9 h-9 bg-terracotta rounded-lg flex items-center justify-center text-white shadow-md transform group-hover:rotate-6 transition-transform">
                <span className="font-playfair font-bold text-lg">B</span>
              </div>
              {/* Teks Logo */}
              <div className="flex flex-col">
                <span className="text-lg font-bold text-navy font-playfair leading-none group-hover:text-terracotta transition-colors">
                  BUSANA.ID
                </span>
                <span className="text-[8px] uppercase tracking-[0.2em] text-gold font-bold mt-0.5">
                  Platform Budaya
                </span>
              </div>
            </Link>

            {/* --- MENU TENGAH (Desktop) --- */}
            <div className="hidden md:flex items-center space-x-1">
              {['Beranda', 'Jelajah Budaya', 'Pasar Budaya'].map((item, index) => {
                const path = item === 'Beranda' ? '/' : item === 'Pasar Budaya' ? '/marketplace' : '/#katalog';
                return (
                  <Link key={index} href={path}>
                    <button className="px-5 py-2 rounded-full text-sm font-semibold text-navy hover:bg-gray-100 hover:text-terracotta transition-all duration-200">
                      {item}
                    </button>
                  </Link>
                );
              })}
            </div>

            {/* --- TOMBOL KANAN --- */}
            <div className="flex items-center gap-3">
              <Link href="/masuk" className="hidden md:flex text-sm font-bold text-navy hover:text-terracotta transition px-4">
                Masuk
              </Link>
              <Link href="/daftar">
                <button className="bg-navy text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg hover:bg-terracotta hover:shadow-terracotta/30 transition-all duration-300 flex items-center gap-2">
                  <User size={16} />
                  <span>Gabung</span>
                </button>
              </Link>
            </div>

          </div>
        </div>
      </nav>
    </div>
  );
}