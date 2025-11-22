import CulturalCard from './CulturalCard';
import { culturalData } from '@/data/culturalData'; // Mengambil data manual kita

export default function CulturalFeed() {
  return (
    <section id="katalog" className="pt-32 pb-24 px-4 relative bg-paper">
      {/* Dekorasi Background (Opsional: Pola Batik Samar) */}
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-navy-deep to-transparent opacity-5"></div>

      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-terracotta font-bold tracking-[0.2em] uppercase text-sm">Koleksi Terpilih</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-navy">
            Jelajahi Kekayaan <span className="text-gold">Nusantara</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Temukan karya fisik autentik dan aset digital berkualitas tinggi yang telah dikurasi dari komunitas adat seluruh Indonesia.
          </p>
        </div>

        {/* Grid System */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {culturalData.map((item) => (
            <CulturalCard key={item.id} item={item} />
          ))}
        </div>

        {/* Tombol "Lihat Semua" */}
        <div className="text-center mt-16">
          <a href="/marketplace">
            <button className="px-8 py-3 rounded-full border-2 border-navy text-navy font-bold hover:bg-navy hover:text-white transition-all duration-300 uppercase tracking-wide text-sm">
              Lihat Semua Koleksi
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}