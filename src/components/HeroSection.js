import Link from 'next/link';
import Image from 'next/image';
import { Users, BookOpen, Map } from 'lucide-react'; // Import Ikon

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[800px] w-full flex flex-col justify-center items-center overflow-hidden bg-navy-deep">
      
      {/* 1. BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/cultural/songket-palembang.jpg" 
          alt="Latar Belakang Budaya"
          fill
          className="object-cover opacity-100"
          priority
        />
        {/* Overlay Hitam Transparan agar teks 'pop' */}
        <div className="absolute inset-0 bg-black/60"></div>
        {/* Gradasi halus bawah */}
        <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-paper to-transparent"></div>
      </div>

      {/* 2. KONTEN UTAMA */}
      <div className="relative z-10 container mx-auto px-4 text-center flex flex-col items-center gap-8 pt-16">
        
        {/* Badge */}
        <div className="inline-block px-5 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md shadow-lg">
          <p className="text-gold text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase">
            Inovasi Digital Pelestarian Budaya
          </p>
        </div>

        {/* Judul */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-white leading-[1.1] drop-shadow-2xl">
            Bumi Saksi Narasi <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-200 to-gold italic">
              Budaya Indonesia
            </span>
          </h1>
          <p className="text-gray-200 font-light text-lg md:text-xl max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Wadah arsip digital dan pasar budaya resmi untuk melestarikan kekayaan nusantara melalui teknologi masa depan.
          </p>
        </div>

        {/* Tombol */}
        <div className="flex flex-col md:flex-row gap-5 mt-2">
          <button className="btn-gold min-w-[180px] py-3.5 text-sm font-bold uppercase tracking-wide shadow-[0_0_20px_rgba(197,160,89,0.4)] hover:scale-105 transition-transform">
            Jelajahi Sekarang
          </button>
          
          <Link href="/marketplace">
            <button className="min-w-[180px] py-3.5 rounded-full border border-white/30 text-white text-sm font-bold uppercase tracking-wide hover:bg-white hover:text-navy transition-all backdrop-blur-sm">
              Pasar Budaya
            </button>
          </Link>
        </div>

      </div>

    </section>
  );
}