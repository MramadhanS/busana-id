'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import CulturalCard from '@/components/CulturalCard'; // Pastikan file ini ada dari Tahap 4
import { culturalData } from '@/data/culturalData';
import { Search, Filter, ShoppingBag } from 'lucide-react';

export default function Marketplace() {
  const [filterType, setFilterType] = useState('all'); // 'all', 'fisik', 'digital'
  const [searchQuery, setSearchQuery] = useState('');

  // Logika Filter & Search
  const filteredProducts = culturalData.filter((item) => {
    const matchesType = filterType === 'all' ? true : item.type === filterType;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.region.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-paper pb-20">
      <Navbar />

      {/* 1. HEADER MARKETPLACE (Background Navy) */}
      <div className="bg-navy pt-32 pb-20 px-4 text-center relative overflow-hidden">
        {/* Dekorasi Background */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/cultural/batik-parang.jpg')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs">Official Store</span>
          <h1 className="text-4xl md:text-6xl font-playfair font-bold text-white">
            Pasar Seni & <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-200">Arsip Digital</span>
          </h1>
          <p className="text-gray-300 text-lg font-light max-w-2xl mx-auto">
            Setiap Rupiah yang Anda belanjakan langsung mendukung kehidupan pengrajin lokal dan biaya perawatan server arsip budaya.
          </p>
        </div>
      </div>

      {/* 2. TOOLBAR (SEARCH & FILTER) */}
      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20">
        <div className="bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Cari songket, wayang, atau arsip..." 
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-terracotta focus:ring-1 focus:ring-terracotta outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex p-1 bg-gray-100 rounded-xl w-full md:w-auto">
            <button 
              onClick={() => setFilterType('all')}
              className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all ${filterType === 'all' ? 'bg-white text-navy shadow-sm' : 'text-gray-500 hover:text-navy'}`}
            >
              Semua
            </button>
            <button 
              onClick={() => setFilterType('fisik')}
              className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all ${filterType === 'fisik' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500 hover:text-navy'}`}
            >
              📦 Karya Fisik
            </button>
            <button 
              onClick={() => setFilterType('digital')}
              className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all ${filterType === 'digital' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-navy'}`}
            >
              💾 Digital
            </button>
          </div>
        </div>
      </div>

      {/* 3. GRID PRODUK */}
      <div className="max-w-7xl mx-auto px-4 mt-12">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {filteredProducts.map((item) => (
              <div key={item.id} className="h-[450px]"> {/* Wrapper tinggi tetap agar rapi */}
                <CulturalCard item={item} />
              </div>
            ))}
          </div>
        ) : (
          // Empty State (Jika tidak ditemukan)
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <ShoppingBag size={32} />
            </div>
            <h3 className="text-xl font-bold text-navy">Produk tidak ditemukan</h3>
            <p className="text-gray-500">Coba kata kunci lain atau ganti filter kategori.</p>
            <button 
              onClick={() => {setFilterType('all'); setSearchQuery('');}}
              className="mt-4 text-terracotta font-bold hover:underline"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>

    </main>
  );
}