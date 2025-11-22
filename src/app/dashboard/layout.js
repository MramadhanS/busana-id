import Link from 'next/link';
import { LayoutDashboard, Upload, ShoppingBag, Image as ImageIcon, LogOut } from 'lucide-react';

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-gray-50">
      
      {/* --- SIDEBAR (KIRI) --- */}
      <aside className="w-64 bg-white border-r border-gray-200 fixed h-full hidden md:flex flex-col z-10">
        
        {/* Logo Area */}
        <div className="h-20 flex items-center px-8 border-b border-gray-100">
          <div className="w-8 h-8 bg-terracotta rounded flex items-center justify-center text-white font-playfair font-bold text-lg mr-3">B</div>
          <span className="font-playfair font-bold text-navy text-lg">Komunitas</span>
        </div>

        {/* Menu Items (SUDAH DIPERBAIKI: Penjualan Dihapus) */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          <p className="px-4 text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-2">Menu Utama</p>
          
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-terracotta rounded-lg transition-colors font-medium">
            <LayoutDashboard size={20} />
            Ringkasan
          </Link>
          
          <Link href="/dashboard/ai" className="flex items-center gap-3 px-4 py-3 text-navy font-bold bg-gradient-to-r from-gold/10 to-transparent border border-gold/20 rounded-lg transition-colors">
            <div className="p-1 bg-gold rounded text-white"><ImageIcon size={14} /></div>
            Restorasi AI (Gemini)
          </Link>
          
          <Link href="/dashboard/upload" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-terracotta rounded-lg transition-colors font-medium">
            <Upload size={20} />
            Upload Karya
          </Link>

          <Link href="/dashboard/katalog" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-terracotta rounded-lg transition-colors font-medium">
            <ShoppingBag size={20} />
            Katalog Saya
          </Link>
        </nav>

        {/* User Profile & Logout */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 mb-4 px-4">
            <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white font-bold">S</div>
            <div>
              <p className="text-sm font-bold text-navy">Sanggar Seni</p>
              <p className="text-xs text-green-600">● Online</p>
            </div>
          </div>
          <Link href="/">
            <button className="w-full flex items-center justify-center gap-2 text-red-500 bg-red-50 py-2 rounded-lg text-sm font-bold hover:bg-red-100 transition-colors">
              <LogOut size={16} />
              Keluar
            </button>
          </Link>
        </div>
      </aside>

      {/* --- MAIN CONTENT (KANAN) --- */}
      <div className="flex-1 md:ml-64">
        <main className="p-8">
          {children}
        </main>
      </div>

    </div>
  );
}