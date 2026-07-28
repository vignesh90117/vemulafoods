import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProductComparison from '@/components/products/ProductComparison';
import BackToTop from '@/components/common/BackToTop';
import FloatingWhatsApp from '@/components/common/FloatingWhatsApp';
import Premium3DBackground from '@/components/common/Premium3DBackground';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
  display: 'swap',
});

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
  description: 'Vemula Foods is a premium FMCG brand packaging unpolished, sortex-cleaned, and natural grains, pulses, millets, and flours sourced directly from farmers.',
  keywords: ['Vemula Foods', 'Unpolished Dal', 'Sortex Cleaned Rice', 'Premium Basmati', 'Organic Millets', 'Farmer Sourced Grains', 'Healthy Grains India'],
  metadataBase: new URL('https://vemulafoods.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Vemula Foods | Pure Grains. Pure Trust.',
    description: 'Premium unpolished rice, pulses, millets, and flours directly from Indian fields.',
    url: 'https://vemulafoods.com',
    siteName: 'Vemula Foods',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-transparent text-gray-800">
        <Providers>
          <Premium3DBackground />
          <Navbar />
          <div className="flex-grow flex flex-col pt-20 z-10 relative">
            {children}
          </div>
          <Footer />
          <ProductComparison />
          <BackToTop />
          <FloatingWhatsApp />
        </Providers>
      </body>
    </html>
  );
}
