'use client';

import { usePathname } from 'next/navigation';
import Footer from './Footer';

export default function ConditionalFooter() {
  const pathname = usePathname();

  // Jika URL mengandung '/dashboard', jangan tampilkan Footer
  if (pathname.startsWith('/dashboard')) {
    return null;
  }

  // Selain itu, tampilkan Footer
  return <Footer />;
}