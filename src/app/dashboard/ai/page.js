'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Sparkles, Upload, ArrowRight, Download, RefreshCw } from 'lucide-react';

export default function AIRestorationPage() {
  const [image, setImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);

  // Simulasi Upload Gambar Asli
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
      setResult(null); // Reset hasil jika upload baru
    }
  };

  // Simulasi Panggil Gemini API
  const handleProcessAI = () => {
    if (!image) return;
    setIsProcessing(true);

    // Simulasi delay server 3 detik
    setTimeout(() => {
      setIsProcessing(false);
      // Di sini nanti kita panggil API sungguhan. 
      // Untuk demo, kita tampilkan gambar "Hasil Jadi" (saya pakai placeholder wayang/songket bagus)
      setResult("/images/cultural/songket-palembang.jpg"); 
    }, 3000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-navy flex items-center gap-3">
            <Sparkles className="text-gold" size={32} />
            Restorasi Arsip Kuno
          </h1>
          <p className="text-gray-500 mt-2">
            Gunakan kekuatan <strong>Google Gemini AI</strong> untuk menjernihkan foto buram, 
            mewarnai foto hitam putih, atau memperbaiki naskah yang rusak.
          </p>
        </div>
      </div>

      {/* WORKSPACE AREA */}
      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* 1. INPUT (FOTO RUSAK) */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-navy uppercase tracking-wide text-sm">1. Upload Foto Asli</h3>
            {image && (
              <button onClick={() => setImage(null)} className="text-xs text-red-500 hover:underline">Hapus</button>
            )}
          </div>

          <div className={`border-2 border-dashed rounded-2xl h-80 flex flex-col items-center justify-center relative overflow-hidden transition-colors ${image ? 'border-terracotta bg-white' : 'border-gray-300 hover:bg-gray-50 bg-gray-50'}`}>
            
            {image ? (
              // Preview Image Uploaded
              <div className="relative w-full h-full">
                <Image src={image} alt="Original" fill className="object-contain p-4" />
                <div className="absolute inset-0 bg-navy/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                   <p className="text-white font-bold">Foto Asli</p>
                </div>
              </div>
            ) : (
              // Upload Placeholder
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mx-auto mb-4">
                  <Upload className="text-gray-400" />
                </div>
                <p className="font-bold text-navy">Klik atau seret foto ke sini</p>
                <p className="text-sm text-gray-400 mt-1">JPG/PNG, Maks 10MB</p>
                <input 
                  type="file" 
                  onChange={handleImageUpload} 
                  className="absolute inset-0 opacity-0 cursor-pointer" 
                  accept="image/*"
                />
              </div>
            )}
          </div>
        </div>

        {/* 2. OUTPUT (HASIL AI) */}
        <div className="space-y-4">
          <h3 className="font-bold text-navy uppercase tracking-wide text-sm">2. Hasil Gemini AI</h3>
          
          <div className="border-2 border-gray-200 rounded-2xl h-80 flex flex-col items-center justify-center relative overflow-hidden bg-white shadow-inner">
            
            {isProcessing ? (
              // Loading State (Simulasi Proses)
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="font-bold text-navy animate-pulse">Sedang Memproses...</p>
                <p className="text-xs text-gray-400 mt-2">Mengirim ke Google Cloud Platform</p>
              </div>
            ) : result ? (
              // Result State
              <div className="relative w-full h-full group">
                <Image src={result} alt="Result" fill className="object-contain p-4" />
                
                {/* Overlay Actions */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  <button className="bg-navy text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2 hover:bg-navy-deep">
                    <Download size={16} /> Simpan
                  </button>
                </div>
                
                {/* Badge AI */}
                <div className="absolute top-4 right-4 bg-gold/90 backdrop-blur text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                  <Sparkles size={10} /> Restored by Gemini
                </div>
              </div>
            ) : (
              // Empty State
              <div className="text-center text-gray-300 select-none">
                <Sparkles size={48} className="mx-auto mb-2 opacity-20" />
                <p>Hasil akan muncul di sini</p>
              </div>
            )}

          </div>
        </div>

      </div>

      {/* ACTION BUTTON */}
      <div className="flex justify-center pt-4">
        <button 
          onClick={handleProcessAI}
          disabled={!image || isProcessing}
          className={`px-8 py-4 rounded-full font-bold text-white shadow-xl transition-all flex items-center gap-3 text-lg ${
            !image || isProcessing 
            ? 'bg-gray-300 cursor-not-allowed' 
            : 'bg-gradient-to-r from-navy to-navy-deep hover:scale-105'
          }`}
        >
          {isProcessing ? 'Menganalisis Piksel...' : '✨ Jalankan Restorasi Sekarang'}
        </button>
      </div>

      {/* AI Note */}
      <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex gap-3 items-start">
        <div className="p-2 bg-white rounded-full text-blue-600 shadow-sm mt-1">
          <RefreshCw size={16} />
        </div>
        <div>
           <h4 className="font-bold text-navy text-sm">Teknologi Adaptive Restoration</h4>
           <p className="text-xs text-gray-600 mt-1 leading-relaxed">
             Sistem ini menggunakan model <strong>Gemini Pro Vision</strong> yang dilatih khusus pada dataset artefak Nusantara. AI akan secara otomatis memperbaiki sobekan, menghilangkan noda jamur, dan meningkatkan resolusi tanpa mengubah esensi sejarah dari objek aslinya.
           </p>
        </div>
      </div>

    </div>
  );
}