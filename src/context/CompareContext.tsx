'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface ProductCompare {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  description: string;
  nutrition: string; // JSON string
  benefits: string; // Semicolon-separated string
  sizes: string; // Comma-separated string
  images: string; // Comma-separated string
  availability: boolean;
}

interface CompareContextType {
  compareItems: ProductCompare[];
  addToCompare: (product: ProductCompare) => boolean; // returns true if added, false otherwise
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export const CompareProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [compareItems, setCompareItems] = useState<ProductCompare[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const savedCompare = localStorage.getItem('compare_items');
    if (savedCompare) {
      try {
        setCompareItems(JSON.parse(savedCompare));
      } catch (error) {
        console.error('Failed to parse compare items:', error);
      }
    }
  }, []);

  const saveToStorage = (items: ProductCompare[]) => {
    setCompareItems(items);
    localStorage.setItem('compare_items', JSON.stringify(items));
  };

  const addToCompare = (product: ProductCompare): boolean => {
    // Check if already in list
    if (compareItems.some(item => item.id === product.id)) {
      return false;
    }
    // Limit to 3 items
    if (compareItems.length >= 3) {
      return false;
    }
    const updated = [...compareItems, product];
    saveToStorage(updated);
    setIsOpen(true); // Open drawer automatically when adding a product
    return true;
  };

  const removeFromCompare = (id: string) => {
    const updated = compareItems.filter(item => item.id !== id);
    saveToStorage(updated);
  };

  const clearCompare = () => {
    saveToStorage([]);
    setIsOpen(false);
  };

  return (
    <CompareContext.Provider
      value={{
        compareItems,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (context === undefined) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
};
