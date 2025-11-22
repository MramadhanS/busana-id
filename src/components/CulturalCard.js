import Image from 'next/image';
import Link from 'next/link';
import { MapPin, ArrowRight } from 'lucide-react'; // Pastikan sudah install lucide-react

export default function CulturalCard({ item }) {
  return (
    <Link href={`/budaya/${item.id}`} className="group block h-full">
      <div className="relative h-full bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gold/20 transition-all duration-500 hover:-translate-y-2 flex flex-col">
        
        {/* 1. IMAGE SECTION */}
        <div className="relative h-64 overflow-hidden">
          {/* Badge Tipe Produk (Pojok Kiri Atas) */}
          <div className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm ${
            item.type === 'fisik' 
            ? 'bg-white/90 text-green-700 backdrop-blur-sm' 
            : 'bg-navy/90 text-white backdrop-blur-sm'
          }`}>
            {item.type === 'fisik' ? '📦 Karya Fisik' : '💾 Aset Digital'}
          </div>

          {/* Gambar Utama dengan Efek Zoom */}
          <Image 
            src={item.image} 
            alt={item.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          
          {/* Overlay Gradient (Supaya tulisan di atas gambar terbaca jika ada) */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* 2. CONTENT SECTION */}
        <div className="p-6 flex flex-col flex-grow">
          {/* Kategori & Lokasi */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-terracotta uppercase tracking-wide">{item.category}</span>
            <div className="flex items-center gap-1 text-gray-400 text-xs">
              <MapPin size={12} />
              <span>{item.region}</span>
            </div>
          </div>

          {/* Judul */}
          <h3 className="text-xl font-playfair font-bold text-navy mb-2 leading-tight group-hover:text-terracotta transition-colors">
            {item.title}
          </h3>

          {/* Deskripsi Pendek (Truncated) */}
          <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-grow">
            {item.desc}
          </p>

          {/* Garis Pemisah */}
          <div className="h-px w-full bg-gray-100 mb-4 group-hover:bg-gold/30 transition-colors"></div>

          {/* Harga & CTA */}
          <div className="flex items-center justify-between mt-auto">
            <div>
              <p className="text-[10px] text-gray-400 uppercase">Mulai Dari</p>
              <p className="text-lg font-bold text-navy group-hover:text-gold transition-colors">{item.price}</p>
            </div>
            <button className="w-10 h-10 rounded-full bg-gray-50 text-navy flex items-center justify-center group-hover:bg-terracotta group-hover:text-white transition-all duration-300">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}