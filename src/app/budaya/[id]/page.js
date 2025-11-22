'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, ShieldCheck, BookOpen, Clock, ArrowLeft, Share2, Download, MessageCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { culturalData } from '@/data/culturalData';

export default function DetailPage() {
  const params = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    if (params.id) {
      const found = culturalData.find(item => item.id === parseInt(params.id));
      setData(found);
    }
  }, [params.id]);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-paper">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-12 w-12 bg-terracotta rounded-full mb-4"></div>
          <p className="text-terracotta font-bold">Memuat Warisan Budaya...</p>
        </div>
      </div>
    );
  }

  return (
    // PERBAIKAN 1: Menambahkan 'pt-28' (Padding Top) agar konten turun ke bawah navbar
    <main className="min-h-screen bg-paper pb-20 pt-28">
      <Navbar />

      {/* PERBAIKAN 2: Breadcrumb dibuat Solid (bg-paper) agar tidak transparan menutupi foto */}
      {/* 'top-20' disesuaikan dengan tinggi Navbar (80px) */}
      <div className="bg-paper/95 backdrop-blur-sm border-b border-gray-200 sticky top-20 z-30 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/marketplace" className="flex items-center gap-2 text-sm font-bold text-navy hover:text-terracotta transition-colors">
            <ArrowLeft size={16} />
            Kembali ke Katalog
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider hidden sm:block">
              {data.category}
            </span>
            <button className="text-gray-400 hover:text-navy transition-colors p-2 rounded-full hover:bg-gray-100">
              <Share2 size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* --- KOLOM KIRI: VISUAL & NARASI (8 Kolom) --- */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* A. GAMBAR UTAMA */}
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-lg border border-white/50 group bg-gray-100">
            <Image 
              src={data.image} 
              alt={data.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-1000"
              priority // Prioritaskan loading gambar ini
            />
            
            {/* Badge Tipe */}
            <div className="absolute top-4 left-4 flex gap-2">
              <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-sm ${
                data.type === 'fisik' ? 'bg-white/90 text-green-800' : 'bg-navy/90 text-white'
              }`}>
                {data.type === 'fisik' ? '📦 Karya Fisik' : '💾 Aset Digital'}
              </span>
            </div>
          </div>

          {/* B. JUDUL & INTRO */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1 text-terracotta font-bold text-sm uppercase tracking-widest">
                <MapPin size={14} />
                {data.region}
              </div>
            </div>
            <h1 className="text-3xl md:text-5xl font-playfair font-bold text-navy mb-6 leading-tight">
              {data.title}
            </h1>
            <div className="border-l-4 border-gold pl-6 py-2 bg-gold/5 rounded-r-lg">
              <p className="text-xl text-gray-700 font-light leading-relaxed italic">
                "{data.desc}"
              </p>
            </div>
          </div>

          {/* C. KONTEN EDUKASI (History & Philosophy) */}
          <div className="grid grid-cols-1 gap-8">
            
            {/* Card Sejarah */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center text-terracotta">
                  <Clock size={20} />
                </div>
                <h3 className="text-2xl font-playfair font-bold text-navy">Jejak Sejarah</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-justify">
                {data.history}
              </p>
            </div>

            {/* Card Filosofi */}
            <div className="bg-navy p-8 rounded-2xl border border-navy/10 relative overflow-hidden text-white shadow-lg">
              {/* Dekorasi Background */}
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-gold/20 rounded-full blur-3xl"></div>
              
              <div className="flex items-center gap-3 mb-4 relative z-10">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gold shadow-sm backdrop-blur-sm">
                  <BookOpen size={20} />
                </div>
                <h3 className="text-2xl font-playfair font-bold text-white">Makna Filosofis</h3>
              </div>
              <p className="text-gray-200 leading-relaxed text-justify relative z-10 font-light opacity-90">
                {data.philosophy}
              </p>
            </div>

            {/* Spesifikasi Teknis */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-400 mb-4 uppercase tracking-widest">Spesifikasi Karya</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-8">
                {data.specs && data.specs.map((spec, index) => (
                  <li key={index} className="flex items-center gap-3 text-navy font-medium text-sm border-b border-gray-50 pb-2 last:border-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* --- KOLOM KANAN: STICKY BUY BOX (4 Kolom) --- */}
        <div className="lg:col-span-4">
          {/* 'top-40' agar tidak tertutup breadcrumb saat scroll */}
          <div className="sticky top-40 space-y-6">
            
            {/* Card Transaksi Utama */}
            <div className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-terracotta relative overflow-hidden">
              <div className="mb-6">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Harga Resmi</p>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-3xl font-bold text-navy">{data.price}</h2>
                </div>
              </div>

              {/* Tombol Aksi Berdasarkan Tipe */}
              {data.type === 'fisik' ? (
                <div className="space-y-4">
                  <div className="bg-green-50 p-3 rounded-lg flex gap-3 items-start border border-green-100">
                    <div className="mt-0.5 text-green-600"><ShieldCheck size={16} /></div>
                    <p className="text-xs text-green-800 leading-relaxed">
                      <strong>Jaminan Autentik.</strong> Karya dikirim langsung oleh pengrajin dengan asuransi pengiriman.
                    </p>
                  </div>
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
                    <MessageCircle size={20} />
                    Beli via WhatsApp
                  </button>
                  <p className="text-[10px] text-center text-gray-400">
                    Terhubung langsung ke {data.seller}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-blue-50 p-3 rounded-lg flex gap-3 items-start border border-blue-100">
                    <div className="mt-0.5 text-blue-600"><ShieldCheck size={16} /></div>
                    <p className="text-xs text-blue-800 leading-relaxed">
                      <strong>Lisensi Resmi.</strong> File High-Res bebas royalti untuk penggunaan komersial & edukasi.
                    </p>
                  </div>
                  <button className="w-full bg-navy hover:bg-navy-deep text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
                    <Download size={20} />
                    Beli Lisensi & Download
                  </button>
                  <p className="text-[10px] text-center text-gray-400">
                    Pembayaran aman & link download instan
                  </p>
                </div>
              )}
            </div>

            {/* Info Penjual */}
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-2xl border border-gray-100">
                🏛️
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Dikurasi Oleh</p>
                <p className="text-sm font-bold text-navy">{data.seller}</p>
                <div className="flex items-center gap-1 mt-1">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[10px] text-green-600 font-bold">Terverifikasi Resmi</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}