'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Lock } from 'lucide-react';

export default function LoginPage() {
  return (
    <main className="min-h-screen flex bg-white">
      
      {/* --- BAGIAN KIRI: ARTWORK (Hanya muncul di Desktop) --- */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-navy-deep overflow-hidden">
        {/* Gambar Background */}
        <Image 
          src="/images/cultural/wayang-kulit.jpg" // Pastikan gambar ini ada
          alt="Login Art"
          fill
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-transparent"></div>
        
        {/* Quote/Branding */}
        <div className="absolute bottom-12 left-12 right-12 text-white z-10">
          <div className="w-12 h-12 bg-terracotta rounded-lg flex items-center justify-center mb-6 shadow-lg">
            <span className="font-playfair font-bold text-2xl">B</span>
          </div>
          <h2 className="text-4xl font-playfair font-bold mb-4 leading-tight">
            "Lestarikan budaya, <br/>hidupkan ekonomi bangsa."
          </h2>
          <p className="text-gray-300 font-light">
            Bergabunglah dengan ribuan komunitas adat dan seniman lokal dalam ekosistem digital BUSANA.ID.
          </p>
        </div>
      </div>

      {/* --- BAGIAN KANAN: FORM LOGIN --- */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 relative bg-paper">
        
        {/* Tombol Kembali */}
        <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-gray-500 hover:text-terracotta transition-colors text-sm font-bold">
          <ArrowLeft size={18} />
          Kembali ke Beranda
        </Link>

        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h1 className="text-3xl font-playfair font-bold text-navy mb-2">Selamat Datang Kembali</h1>
            <p className="text-gray-500">Masuk ke dashboard komunitas Anda.</p>
          </div>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-navy uppercase tracking-wide">Email Komunitas</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-terracotta focus:border-terracotta outline-none transition-all bg-white"
                placeholder="contoh: sanggar@seni.id"
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-navy uppercase tracking-wide">Kata Sandi</label>
                <a href="#" className="text-xs text-terracotta font-bold hover:underline">Lupa sandi?</a>
              </div>
              <input 
                type="password" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-terracotta focus:border-terracotta outline-none transition-all bg-white"
                placeholder="••••••••"
              />
            </div>

            <Link href="/dashboard" className="block">
              <button type="button" className="w-full bg-navy text-white py-4 rounded-lg font-bold shadow-lg hover:bg-navy-deep hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
                <Lock size={18} />
                Masuk Dashboard
              </button>
            </Link>
          </form>

          <div className="text-center pt-4 border-t border-gray-200">
            <p className="text-gray-500 text-sm">
              Belum terdaftar? <span className="text-terracotta font-bold cursor-pointer hover:underline">Ajukan Verifikasi Komunitas</span>
            </p>
          </div>
        </div>
      </div>

    </main>
  );
}