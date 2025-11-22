'use client';

import { useState } from 'react'; // Import useState
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Search, MoreVertical, Edit3, Trash2, Eye, AlertCircle } from 'lucide-react';

export default function MyCatalogPage() {
  // Data dijadikan STATE agar bisa dihapus/diedit
  const [products, setProducts] = useState([
    { id: 1, title: "Songket Palembang Nanas", category: "Wastra", price: "Rp 4.500.000", status: "Tayang", image: "/images/cultural/songket-palembang.jpg", views: 1205 },
    { id: 2, title: "Lisensi Tari Gending", category: "Arsip Digital", price: "Rp 350.000", status: "Tayang", image: "/images/cultural/tar-saman.jpg", views: 850 },
    { id: 3, title: "Wayang Arjuna (Draft)", category: "Seni Kriya", price: "-", status: "Draft", image: "/images/cultural/wayang-kulit.jpg", views: 0 },
    { id: 4, title: "Batik Parang (Pending)", category: "Wastra", price: "Rp 2.850.000", status: "Review", image: "/images/cultural/batik-parang.jpg", views: 12 },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  // Fungsi HAPUS
  const handleDelete = (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus karya ini? Data yang dihapus tidak bisa dikembalikan.')) {
      const updatedProducts = products.filter(item => item.id !== id);
      setProducts(updatedProducts);
    }
  };

  // Fungsi EDIT (Simulasi)
  const handleEdit = (title) => {
    alert(`Masuk ke mode edit untuk karya: ${title}`);
    // Di aplikasi nyata, ini akan redirect ke halaman: /dashboard/edit/[id]
  };

  // Filter Pencarian
  const filteredProducts = products.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-navy">Katalog Karya</h1>
          <p className="text-gray-500 mt-1">Kelola koleksi budaya yang Anda pamerkan ke dunia.</p>
        </div>
        <Link href="/dashboard/upload">
          <button className="bg-terracotta text-white px-6 py-3 rounded-lg font-bold shadow-lg hover:bg-terracotta-dark hover:shadow-terracotta/30 transition-all flex items-center gap-2">
            <Plus size={20} />
            Tambah Karya Baru
          </button>
        </Link>
      </div>

      {/* SEARCH BAR */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Cari judul karya..." 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:border-terracotta outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="text-sm text-gray-500">
          Total: <b>{filteredProducts.length}</b> Karya
        </div>
      </div>

      {/* TABEL PRODUK */}
      <div className="space-y-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row items-center gap-6 group">
              
              {/* Thumbnail */}
              <div className="relative w-full md:w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-110 transition-transform" />
              </div>

              {/* Info */}
              <div className="flex-1 text-center md:text-left w-full">
                <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
                  <h3 className="font-bold text-lg text-navy">{item.title}</h3>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold w-fit mx-auto md:mx-0 ${
                    item.status === 'Tayang' ? 'bg-green-100 text-green-700' :
                    item.status === 'Review' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-500'
                  }`}>
                    {item.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{item.category} • {item.price}</p>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6 px-6 border-l border-r border-gray-50 hidden md:flex">
                <div className="text-center">
                  <p className="text-xs text-gray-400 uppercase font-bold">Dilihat</p>
                  <p className="text-lg font-bold text-navy flex items-center gap-1">
                    <Eye size={14} className="text-terracotta"/> {item.views}
                  </p>
                </div>
              </div>

              {/* Tombol Aksi (AKTIF) */}
              <div className="flex gap-2">
                <button 
                  onClick={() => handleEdit(item.title)} 
                  className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors border border-transparent hover:border-blue-200" 
                  title="Edit Karya"
                >
                  <Edit3 size={18} />
                </button>
                <button 
                  onClick={() => handleDelete(item.id)} 
                  className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors border border-transparent hover:border-red-200" 
                  title="Hapus Karya"
                >
                  <Trash2 size={18} />
                </button>
              </div>

            </div>
          ))
        ) : (
          // Empty State (Kalau data dihapus semua)
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <AlertCircle size={32} />
            </div>
            <h3 className="text-lg font-bold text-navy">Belum ada karya</h3>
            <p className="text-gray-500 mb-4">Silakan upload karya baru atau ubah kata kunci pencarian.</p>
            <button onClick={() => setSearchTerm('')} className="text-terracotta font-bold hover:underline">Reset Pencarian</button>
          </div>
        )}
      </div>

    </div>
  );
}