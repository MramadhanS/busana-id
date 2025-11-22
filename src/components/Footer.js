import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* BRANDING */}
        <div className="col-span-1 md:col-span-2 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-terracotta rounded flex items-center justify-center text-white font-playfair font-bold text-xl">
              B
            </div>
            <div>
              <h2 className="text-2xl font-playfair font-bold leading-none">BUSANA.ID</h2>
              <p className="text-[10px] tracking-widest uppercase text-gold mt-1">Heritage Platform</p>
            </div>
          </div>
          <p className="text-gray-400 leading-relaxed max-w-sm font-light">
            Platform resmi pelestarian budaya Indonesia yang menggabungkan teknologi AI dengan pemberdayaan ekonomi komunitas adat.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-terracotta transition-colors"><Instagram size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-terracotta transition-colors"><Twitter size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-terracotta transition-colors"><Facebook size={18} /></a>
          </div>
        </div>

        {/* LINK CEPAT */}
        <div>
          <h3 className="font-playfair font-bold text-lg mb-6 text-gold">Jelajah</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><Link href="/" className="hover:text-white transition-colors">Beranda</Link></li>
            <li><Link href="/marketplace" className="hover:text-white transition-colors">Katalog Budaya</Link></li>
            <li><Link href="/masuk" className="hover:text-white transition-colors">Login Komunitas</Link></li>
            <li><Link href="/tentang" className="hover:text-white transition-colors">Tentang Kami</Link></li>
          </ul>
        </div>

        {/* KONTAK */}
        <div>
          <h3 className="font-playfair font-bold text-lg mb-6 text-gold">Hubungi Kami</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-terracotta mt-0.5" />
              <span>Jl. Jendral Sudirman No. 12,<br/>Palembang, Sumatera Selatan</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-terracotta" />
              <span>halo@busana.id</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-terracotta" />
              <span>+62 812 7130 0415</span>
            </li>
          </ul>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>© 2025 BUSANA.ID - Tim Inovasi Digital Kemendikbudristek.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white">Kebijakan Privasi</a>
          <a href="#" className="hover:text-white">Syarat & Ketentuan</a>
        </div>
      </div>
    </footer>
  );
}