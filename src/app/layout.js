import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import ConditionalFooter from '@/components/ConditionalFooter'; // <-- GANTI INI

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata = {
  title: 'BUSANA.ID - Warisan Budaya Nusantara',
  description: 'Platform Inovasi Digital Pelestarian Budaya Indonesia',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${playfair.variable} ${jakarta.variable} antialiased flex flex-col min-h-screen`}>
        <div className="flex-grow">
          {children}
        </div>
        
        {/* Gunakan Conditional Footer agar tidak muncul di Dashboard */}
        <ConditionalFooter /> 
      </body>
    </html>
  )
}