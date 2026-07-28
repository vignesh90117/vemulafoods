'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const shippingFee = cartTotal >= 1000 || cartTotal === 0 ? 0 : 99;
  const finalTotal = cartTotal + shippingFee;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 pointer-events-auto"
          />

          {/* Drawer Container */}
          <motion.div
            ref={drawerRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#FAF8F5] shadow-2xl z-50 flex flex-col h-full border-l border-emerald-900/10"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-150 flex items-center justify-between bg-white">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-800">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-gray-900 leading-tight">Your Cart</h2>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{cartCount} {cartCount === 1 ? 'item' : 'items'}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-all cursor-pointer"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="p-4 rounded-full bg-emerald-50 text-emerald-700/60">
                    <ShoppingBag className="h-12 w-12" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-gray-800">Your cart is empty</h3>
                    <p className="text-xs text-gray-400 font-medium max-w-[240px] mx-auto mt-1 leading-relaxed">
                      Add delicious premium grains, pulses, and flours to start your order.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-950 text-white text-xs font-bold transition-all shadow-md shadow-emerald-900/10 cursor-pointer"
                  >
                    Browse Products
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div
                    key={`${item.slug}-${item.size}`}
                    className="p-4 bg-white rounded-2xl border border-gray-100 flex space-x-3 hover:shadow-md transition-shadow"
                  >
                    {/* Item Image */}
                    <div className="relative h-16 w-16 bg-gray-50 rounded-xl overflow-hidden shrink-0 border border-gray-100/50">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-grow flex flex-col justify-between min-w-0">
                      <div className="flex justify-between items-start space-x-2">
                        <div>
                          <h4 className="text-sm font-bold text-gray-900 truncate leading-tight">{item.name}</h4>
                          <span className="inline-block px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 text-[10px] font-bold mt-1 uppercase tracking-wider">
                            Size: {item.size}
                          </span>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.slug, item.size)}
                          className="text-gray-300 hover:text-red-500 p-1 rounded-lg transition-colors cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Quantity & Price */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-gray-100 rounded-lg bg-gray-50">
                          <button
                            onClick={() => updateQuantity(item.slug, item.size, item.quantity - 1)}
                            className="p-1 px-2 text-gray-500 hover:text-emerald-800 transition-colors cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-gray-800 min-w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.slug, item.size, item.quantity + 1)}
                            className="p-1 px-2 text-gray-500 hover:text-emerald-800 transition-colors cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-xs font-extrabold text-emerald-800">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-gray-150 bg-white space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-500 font-medium">
                    <span>Subtotal</span>
                    <span className="font-bold text-gray-800">₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500 font-medium">
                    <span>Shipping Fee</span>
                    {shippingFee === 0 ? (
                      <span className="font-bold text-emerald-600">FREE</span>
                    ) : (
                      <span className="font-bold text-gray-800">₹{shippingFee}</span>
                    )}
                  </div>
                  {shippingFee > 0 && (
                    <p className="text-[10px] text-amber-600 font-semibold bg-amber-50 p-2 rounded-lg text-center">
                      💡 Add ₹{1000 - cartTotal} more for FREE shipping!
                    </p>
                  )}
                  <div className="pt-2 border-t border-gray-100 flex justify-between text-base font-extrabold text-gray-900">
                    <span>Total Amount</span>
                    <span className="text-emerald-800 text-lg">₹{finalTotal}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="w-full flex items-center justify-center space-x-2 py-3.5 bg-emerald-800 hover:bg-emerald-950 text-white rounded-2xl text-sm font-bold transition-all shadow-lg shadow-emerald-900/10 cursor-pointer group"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
export default CartDrawer;
