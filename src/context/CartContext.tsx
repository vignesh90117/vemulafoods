'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { getProductPrice } from '@/lib/prices';

export interface CartItem {
  id: string;
  name: string;
  slug: string;
  image: string;
  size: string;
  price: number;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: { id: string; name: string; slug: string; image: string }, size: string, quantity: number) => void;
  removeFromCart: (slug: string, size: string) => void;
  updateQuantity: (slug: string, size: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('vemula_foods_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart storage:', e);
      }
    }
  }, []);

  // Save cart to localStorage on change
  useEffect(() => {
    localStorage.setItem('vemula_foods_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: { id: string; name: string; slug: string; image: string }, size: string, quantity: number) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.slug === product.slug && item.size === size);
      
      if (existingIndex > -1) {
        // Increment quantity of existing item
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        // Append new item
        const price = getProductPrice(product.slug, size);
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            slug: product.slug,
            image: product.image,
            size,
            price,
            quantity
          }
        ];
      }
    });
  };

  const removeFromCart = (slug: string, size: string) => {
    setCart(prev => prev.filter(item => !(item.slug === slug && item.size === size)));
  };

  const updateQuantity = (slug: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(slug, size);
      return;
    }
    setCart(prev => prev.map(item => 
      (item.slug === slug && item.size === size) ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartTotal
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
