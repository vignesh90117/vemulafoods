'use client';

import React from 'react';
import { SessionProvider } from 'next-auth/react';
import { LanguageProvider } from '@/context/LanguageContext';
import { CompareProvider } from '@/context/CompareContext';
import { CartProvider } from '@/context/CartContext';

interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers: React.FC<ProvidersProps> = ({ children }) => {
  return (
    <SessionProvider>
      <LanguageProvider>
        <CompareProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </CompareProvider>
      </LanguageProvider>
    </SessionProvider>
  );
};
export default Providers;
