import { Eye, MousePointerClick, TrendingUp } from 'lucide-react';

export default function DashboardOverview() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header Welcome */}
      <div>
        <h1 className="text-3xl font-playfair font-bold text-navy">Ringkasan Aktivitas</h1>
        <p className="text-gray-500 mt-1">Pantau performa karya budaya Anda di mata publik.</p>
      </div>

      {/* Statistik Cards (Fokus Performa) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Total Karya */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all border-l-4 border-terracotta">
          <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Total Karya Tayang</p>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-bold text-navy">24</h3>
            <span className="text-green-600 text-sm font-bold bg-green-50 px-2 py-1 rounded">+2 bulan ini</span>
          </div>
        </div>

        {/* Card 2: Total Views (Pengganti Pendapatan) */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all border-l-4 border-navy">
          <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Total Dilihat (Views)</p>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-bold text-navy">1,205</h3>
            <span className="text-blue-600 text-sm font-bold bg-blue-50 px-2 py-1 rounded flex items-center gap-1">
              <TrendingUp size={14} /> Trending
            </span>
          </div>
        </div>

        {/* Card 3: Total Interaksi (Klik WA/Download) */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all border-l-4 border-gold">
          <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Peminat (Klik Kontak)</p>
          <div className="flex items-end justify-between">
            <h3 className="text-4xl font-bold text-navy">86</h3>
            <span className="text-gray-400 text-xs">Calon Pembeli</span>
          </div>
        </div>
      </div>

      {/* Tabel Karya Terpopuler (Pengganti Tabel Transaksi) */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-bold text-navy text-lg">Karya Paling Banyak Dilihat</h3>
          <button className="text-terracotta text-sm font-bold hover:underline">Lihat Analitik Lengkap</button>
        </div>
        <div className="p-6">
          <div className="space-y-6">
            {/* Item 1 */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-50 last:border-0 last:pb-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold">1</div>
                <div>
                  <p className="font-bold text-navy text-sm">Songket Palembang Nanas</p>
                  <p className="text-xs text-gray-400">Wastra Nusantara • Fisik</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-navy flex items-center justify-end gap-2">
                  <Eye size={14} className="text-gray-400"/> 850
                </p>
                <p className="text-xs text-green-600 font-bold">42 Klik Kontak</p>
              </div>
            </div>
            
            {/* Item 2 */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-50 last:border-0 last:pb-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold">2</div>
                <div>
                  <p className="font-bold text-navy text-sm">Lisensi Foto Tari Gending</p>
                  <p className="text-xs text-gray-400">Arsip Digital</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-navy flex items-center justify-end gap-2">
                  <Eye size={14} className="text-gray-400"/> 320
                </p>
                <p className="text-xs text-blue-600 font-bold">18 Download</p>
              </div>
            </div>

             {/* Item 3 */}
             <div className="flex items-center justify-between pb-4 border-b border-gray-50 last:border-0 last:pb-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold">3</div>
                <div>
                  <p className="font-bold text-navy text-sm">Wayang Kulit Arjuna</p>
                  <p className="text-xs text-gray-400">Seni Kriya • Fisik</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-navy flex items-center justify-end gap-2">
                  <Eye size={14} className="text-gray-400"/> 105
                </p>
                <p className="text-xs text-green-600 font-bold">5 Klik Kontak</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}