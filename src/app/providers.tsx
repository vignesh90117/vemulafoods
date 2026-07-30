'use client';

import React from 'react';
import { LanguageProvider } from '@/context/LanguageContext';
import { CompareProvider } from '@/context/CompareContext';
import { CartProvider } from '@/context/CartContext';
import { CourseProvider } from '@/context/CourseContext';

interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers: React.FC<ProvidersProps> = ({ children }) => {
  return (
    <LanguageProvider>
      <CompareProvider>
        <CartProvider>
          <CourseProvider>
            {children}
          </CourseProvider>
        </CartProvider>
      </CompareProvider>
    </LanguageProvider>
  );
};
export default Providers;
