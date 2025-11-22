'use client';

import { useState } from 'react';
import Image from 'next/image';
import { UploadCloud, X } from 'lucide-react';

export default function UploadPage() {
  const [preview, setPreview] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulasi simpan
    setTimeout(() => {
      setIsSaving(false);
      alert("Karya berhasil diterbitkan ke Katalog!");
      setPreview(null); // Reset
    }, 2000);
  };

  return (
    <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="mb-8">
        <h1 className="text-3xl font-playfair font-bold text-navy">Publikasi Karya Baru</h1>
        <p className="text-gray-500">Isi detail karya budaya untuk ditampilkan di marketplace.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-8">
        
        {/* 1. MEDIA UPLOAD */}
        <div>
          <label className="block text-sm font-bold text-navy uppercase tracking-wide mb-4">Foto / Dokumentasi</label>
          <div className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors relative ${preview ? 'border-terracotta bg-white' : 'border-gray-300 hover:bg-gray-50'}`}>
            
            {preview ? (
              <div className="relative h-64 w-full">
                <Image src={preview} alt="Preview" fill className="object-contain" />
                <button 
                  type="button"
                  onClick={() => setPreview(null)}
                  className="absolute top-0 right-0 bg-red-500 text-white p-2 rounded-full shadow-lg hover:bg-red-600"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <div className="space-y-2 cursor-pointer">
                <div className="w-12 h-12 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto">
                  <UploadCloud size={24} />
                </div>
                <p className="text-gray-600 font-medium">Klik untuk upload foto</p>
                <p className="text-xs text-gray-400">Disarankan: Hasil dari Restorasi AI</p>
                <input type="file" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
            )}
          </div>
        </div>

        {/* 2. DETAIL INFORMASI */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-navy">Judul Karya</label>
            <input required type="text" className="w-full border p-3 rounded-lg outline-terracotta" placeholder="Contoh: Songket Nanas" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-navy">Kategori</label>
            <select className="w-full border p-3 rounded-lg outline-terracotta bg-white">
              <option>Wastra Nusantara (Kain)</option>
              <option>Seni Pertunjukan</option>
              <option>Seni Kriya / Kerajinan</option>
              <option>Naskah Kuno</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
           <label className="text-sm font-bold text-navy">Narasi Edukatif (Sejarah & Filosofi)</label>
           <textarea required rows={5} className="w-full border p-3 rounded-lg outline-terracotta" placeholder="Ceritakan sejarah, makna filosofis, dan asal usul karya ini secara mendalam..."></textarea>
           <p className="text-xs text-gray-400 text-right">Min. 100 karakter agar lolos kurasi.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
           <div className="space-y-2">
             <label className="text-sm font-bold text-navy">Tipe Penjualan</label>
             <div className="flex gap-4">
               <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 w-full">
                 <input type="radio" name="type" className="accent-terracotta" />
                 <span className="text-sm font-medium">📦 Fisik</span>
               </label>
               <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 w-full">
                 <input type="radio" name="type" className="accent-terracotta" />
                 <span className="text-sm font-medium">💾 Digital</span>
               </label>
             </div>
           </div>
           <div className="space-y-2">
             <label className="text-sm font-bold text-navy">Harga (Rp)</label>
             <input required type="number" className="w-full border p-3 rounded-lg outline-terracotta" placeholder="0" />
           </div>
        </div>

        {/* SUBMIT */}
        <div className="pt-4 border-t">
          <button disabled={isSaving} type="submit" className="w-full bg-terracotta text-white py-4 rounded-lg font-bold shadow-md hover:bg-terracotta-dark transition flex items-center justify-center gap-2">
            {isSaving ? 'Menyimpan ke Blockchain...' : 'Terbitkan Karya'}
          </button>
        </div>

      </form>
    </div>
  );
}