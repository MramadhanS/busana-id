import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import CulturalFeed from '@/components/CulturalFeed';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      
      {/* Katalog Budaya */}
      <CulturalFeed />
    </main>
  );
}