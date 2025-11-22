'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, UserPlus, Building2, Mail, Lock } from 'lucide-react';

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex bg-paper">
      
      {/* --- BAGIAN KIRI: FORMULIR DAFTAR --- */}
      {/* Kita taruh form di KIRI (Login tadi di Kanan) untuk variasi visual, atau tetap di Kanan juga boleh. 
          Di sini saya taruh di Kanan agar konsisten UX-nya, tapi gambarnya beda. */}
      
      <div className="hidden lg:flex lg:w-1/2 relative bg-navy-deep overflow-hidden">
        {/* Gambar Background: Tari Saman (Simbol Kebersamaan Komunitas) */}
        <Image 
          src="/images/cultural/tar-saman.jpg" 
          alt="Register Art"
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/20 via-navy-deep/60 to-navy-deep/90 mix-blend-multiply"></div>
        
        {/* Quote/Branding */}
        <div className="absolute bottom-0 left-0 w-full p-16 text-white z-10">
          <div className="mb-6">
            <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase border border-gold/50 px-4 py-2 rounded-full backdrop-blur-md">
              Bergabung Sekarang
            </span>
          </div>
          <h2 className="text-5xl font-playfair font-bold mb-6 leading-tight drop-shadow-lg">
            "Jadilah bagian dari <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-200">
              Revolusi Budaya
            </span>."
          </h2>
          <p className="text-gray-300 font-light text-lg max-w-md leading-relaxed">
            Daftarkan komunitas atau sanggar Anda. Dapatkan akses ke pasar global dan teknologi arsip digital tercanggih.
          </p>
        </div>
      </div>

      {/* --- BAGIAN KANAN: FORM DAFTAR --- */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 relative bg-white">
        
        {/* Tombol Kembali */}
        <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-gray-400 hover:text-navy transition-colors text-sm font-bold group">
          <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-terracotta group-hover:text-white transition-all">
            <ArrowLeft size={16} />
          </div>
          <span className="group-hover:translate-x-1 transition-transform">Kembali ke Beranda</span>
        </Link>

        <div className="w-full max-w-md space-y-8 mt-10 lg:mt-0">
          <div className="text-center lg:text-left space-y-2">
            <h1 className="text-4xl font-playfair font-bold text-navy">Buat Akun Baru</h1>
            <p className="text-gray-500">Lengkapi data untuk mendaftarkan komunitas Anda.</p>
          </div>

          <form className="space-y-5">
            
            {/* Input Nama Komunitas */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-navy uppercase tracking-wide flex items-center gap-2">
                <Building2 size={14} className="text-terracotta"/> Nama Komunitas / Sanggar
              </label>
              <input 
                type="text" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-terracotta focus:border-terracotta outline-none transition-all bg-gray-50 focus:bg-white"
                placeholder="Contoh: Sanggar Tari Cendrawasih"
              />
            </div>

            {/* Input Email */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-navy uppercase tracking-wide flex items-center gap-2">
                <Mail size={14} className="text-terracotta"/> Email Resmi
              </label>
              <input 
                type="email" 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-terracotta focus:border-terracotta outline-none transition-all bg-gray-50 focus:bg-white"
                placeholder="admin@sanggar.id"
              />
            </div>
            
            {/* Input Password & Confirm */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-navy uppercase tracking-wide flex items-center gap-2">
                  <Lock size={14} className="text-terracotta"/> Kata Sandi
                </label>
                <input 
                  type="password" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-terracotta focus:border-terracotta outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="••••••••"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-navy uppercase tracking-wide">Konfirmasi</label>
                <input 
                  type="password" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-terracotta focus:border-terracotta outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-start gap-3 pt-2">
              <input type="checkbox" className="mt-1 w-4 h-4 accent-terracotta cursor-pointer" id="terms" />
              <label htmlFor="terms" className="text-xs text-gray-500 cursor-pointer leading-relaxed">
                Saya menyetujui <span className="text-navy font-bold hover:underline">Syarat & Ketentuan</span> serta <span className="text-navy font-bold hover:underline">Kebijakan Privasi</span> BUSANA.ID.
              </label>
            </div>

            <Link href="/dashboard" className="block pt-2">
              <button type="button" className="w-full bg-gradient-to-r from-terracotta to-terracotta-dark text-white py-4 rounded-lg font-bold shadow-lg hover:shadow-terracotta/30 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
                <UserPlus size={20} />
                Daftarkan Komunitas
              </button>
            </Link>
          </form>

          <div className="text-center pt-6 border-t border-gray-100">
            <p className="text-gray-500 text-sm">
              Sudah punya akun? <Link href="/masuk" className="text-navy font-bold cursor-pointer hover:text-terracotta hover:underline transition-colors">Masuk di sini</Link>
            </p>
          </div>
        </div>
      </div>

    </main>
  );
}