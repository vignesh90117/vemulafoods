import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Vemula Foods | Pure Grains. Pure Trust.',
    template: '%s | Vemula Foods',
  },
  description: 'Direct-from-farm unpolished & 100% Sortex cleaned grains, pulses, millets, and stone-ground flours. Order fresh Basmati, Toor Dal, Sona Masoori, and Atta with free doorstep delivery.',
  keywords: ['Vemula Foods', 'Sortex Cleaned Rice', 'Unpolished Dals', 'Organic Pulses', 'Basmati Rice', 'Sona Masoori', 'Millets', 'Chakki Fresh Atta', 'Grain Supplier India'],
  metadataBase: new URL('https://vemulafoods.com'),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full scroll-smooth antialiased bg-slate-50 text-gray-900`}
    >
      <body className="min-h-full flex flex-col font-sans bg-slate-50 text-gray-900">
        <Providers>
          <Navbar />
          <main className="flex-grow pt-24 flex flex-col z-10 relative">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
