'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Scale, Lock, ShieldCheck, Truck, Sparkles, ShoppingBag, ArrowRight, Phone } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useCompare } from '@/context/CompareContext';
import { useCart } from '@/context/CartContext';
import LanguageSwitcher from '../common/LanguageSwitcher';
import CartDrawer from '../cart/CartDrawer';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { compareItems, setIsOpen: setCompareOpen } = useCompare();
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsHovered, setProductsHovered] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  const { cartCount } = useCart();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: t('nav.home') || 'Home' },
    { href: '/customer', label: '🛒 Customer Shop' },
    { href: '/about', label: t('nav.about') || 'About Us' },
    { href: '/products', label: t('nav.products') || 'Products', isProducts: true },
    { href: '/quality', label: t('nav.quality') || 'Sortex Quality' },
    { href: '/gallery', label: t('nav.gallery') || 'Gallery' },
    { href: '/blog', label: t('nav.blog') || 'Blog' },
    { href: '/contact', label: t('nav.contact') || 'Contact' },
  ];

  const categories = [
    { name: 'Rice', slug: 'rice', desc: 'Aged Basmati & Sona Masoori' },
    { name: 'Pulses', slug: 'pulses', desc: 'Organic Unpolished Dals' },
    { name: 'Grains', slug: 'grains', desc: 'Wheat & Barley Grains' },
    { name: 'Millets', slug: 'millets', desc: 'Superfood Gluten-Free Grains' },
    { name: 'Flour', slug: 'flour', desc: 'Chakki-Fresh Stone Ground Atta' },
    { name: 'Future Products', slug: 'future-products', desc: 'Spices & Cold Pressed Oils' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      
      {/* 1. Top Announcement Bar */}
      <div className="bg-emerald-950 text-emerald-100 text-[11px] font-medium py-1.5 px-4 hidden sm:block border-b border-emerald-900/60">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>100% Unpolished &amp; Sortex Cleaned Staple Grains</span>
            </span>
            <span className="flex items-center space-x-1 text-emerald-300">
              <Truck className="h-3.5 w-3.5 text-amber-400" />
              <span>Free Shipping &gt; ₹999</span>
            </span>
          </div>

          <div className="flex items-center space-x-5 text-emerald-200">
            <a href="tel:+916301870343" className="hover:text-amber-400 flex items-center space-x-1 transition-colors">
              <Phone className="h-3 w-3 text-amber-400" />
              <span>+91 63018 70343</span>
            </a>
            <span className="text-emerald-800">|</span>
            <Link href="/dealer" className="hover:text-amber-400 font-bold transition-colors">
              Become a Dealer
            </Link>
            <span className="text-emerald-800">|</span>
            <Link href="/customer" className="hover:text-amber-400 font-bold transition-colors">
              Track Order
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md shadow-emerald-950/5 py-3 border-b border-gray-150'
            : 'bg-white/90 backdrop-blur-sm py-4 border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo Brand */}
            <Link href="/" className="flex items-center space-x-3 cursor-pointer group">
              <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-emerald-50 p-1 border border-emerald-100 group-hover:scale-105 transition-transform duration-300">
                <Image
                  src="/images/logo.png"
                  alt="Vemula Foods Logo"
                  fill
                  className="object-contain p-0.5"
                  unoptimized
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-extrabold tracking-tight text-emerald-800 transition-colors group-hover:text-emerald-700 leading-none">
                  Vemula<span className="text-amber-500 font-sans font-light">Foods</span>
                </span>
                <span className="text-[8px] uppercase tracking-[0.25em] font-bold text-gray-500 font-sans mt-1 group-hover:text-amber-600 transition-colors">
                  Pure Grains. Pure Trust.
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6">
              {navLinks.map(link => {
                if (link.isProducts) {
                  return (
                    <div
                      key={link.href}
                      className="relative"
                      onMouseEnter={() => setProductsHovered(true)}
                      onMouseLeave={() => setProductsHovered(false)}
                    >
                      <Link
                        href={link.href}
                        className={`flex items-center space-x-1 py-2 text-sm font-bold transition-colors cursor-pointer hover:text-amber-600 ${
                          pathname.startsWith('/products') ? 'text-amber-600 font-bold' : 'text-gray-700'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown className="h-3.5 w-3.5 text-gray-400 group-hover:text-amber-600" />
                      </Link>

                      {/* Mega Menu Dropdown */}
                      <AnimatePresence>
                        {productsHovered && (
                          <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 15 }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-1/2 -translate-x-1/2 mt-1 w-[480px] bg-white border border-gray-150 rounded-3xl shadow-2xl p-6 z-50 grid grid-cols-2 gap-4"
                          >
                            <div className="col-span-2 pb-2 border-b border-gray-100 flex justify-between items-center">
                              <span className="text-xs uppercase font-extrabold text-amber-600 tracking-wider">
                                Product Categories
                              </span>
                              <span className="text-[10px] text-gray-400 font-medium">100% Sortex Cleaned</span>
                            </div>
                            {categories.map(cat => (
                              <Link
                                key={cat.slug}
                                href={`/products?category=${cat.slug}`}
                                className="group p-3 rounded-2xl hover:bg-emerald-50/60 transition-colors block cursor-pointer border border-transparent hover:border-emerald-100"
                              >
                                <span className="block text-xs font-bold text-emerald-950 group-hover:text-amber-600 transition-colors">
                                  {cat.name}
                                </span>
                                <span className="block text-[10px] text-gray-400 mt-0.5 font-medium">
                                  {cat.desc}
                                </span>
                              </Link>
                            ))}
                            <div className="col-span-2 pt-3 border-t border-gray-100 flex justify-between items-center text-xs text-emerald-800 font-bold">
                              <Link href="/products" className="hover:underline flex items-center space-x-1">
                                <span>Browse All Categories</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                              <Link href="/customer" className="text-amber-600 hover:underline flex items-center space-x-1">
                                <span>Customer Shopping Hub</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm font-bold transition-colors cursor-pointer hover:text-amber-600 ${
                      pathname === link.href ? 'text-amber-600 font-extrabold' : 'text-gray-700'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden lg:flex items-center space-x-3.5">
              
              {/* Compare Button */}
              {compareItems.length > 0 && (
                <button
                  onClick={() => setCompareOpen(true)}
                  className="flex items-center space-x-1 px-3.5 py-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200/50 text-xs font-bold hover:bg-amber-100 transition-colors cursor-pointer"
                >
                  <Scale className="h-3.5 w-3.5" />
                  <span>Compare ({compareItems.length})</span>
                </button>
              )}

              {/* Shopping Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/60 text-xs font-bold transition-all cursor-pointer shadow-2xs"
                title="View Shopping Cart"
              >
                <ShoppingBag className="h-4 w-4 text-emerald-800" />
                <span>Cart</span>
                <span className="bg-amber-500 text-emerald-950 text-[10px] font-extrabold rounded-full px-2 py-0.5 border border-white">
                  {cartCount}
                </span>
              </button>

              {/* Language Switcher */}
              <LanguageSwitcher />

              {/* Admin Key */}
              <Link
                href="/admin"
                className="p-2 rounded-xl border border-gray-200 text-gray-400 hover:text-emerald-800 hover:border-emerald-700/20 transition-all duration-200 cursor-pointer"
                title="Admin Dashboard"
              >
                <Lock className="h-4 w-4" />
              </Link>
            </div>

            {/* Mobile Menu Action Triggers */}
            <div className="flex items-center space-x-2 lg:hidden">
              {compareItems.length > 0 && (
                <button
                  onClick={() => setCompareOpen(true)}
                  className="flex items-center justify-center p-2 rounded-xl bg-amber-50 text-amber-700 border border-amber-200/50 cursor-pointer"
                >
                  <Scale className="h-4 w-4" />
                </button>
              )}
              
              <LanguageSwitcher />
              
              {/* Mobile Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 rounded-xl bg-emerald-50 border border-emerald-200/60 text-emerald-800 cursor-pointer"
                aria-label="View Cart"
              >
                <ShoppingBag className="h-4.5 w-4.5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-500 text-emerald-950 text-[9px] font-extrabold rounded-full h-4 w-4 flex items-center justify-center border border-white">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-emerald-800 hover:bg-emerald-50 rounded-xl transition-all cursor-pointer focus:outline-none"
                aria-label="Toggle Mobile Menu"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Slide Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-80 h-full bg-white shadow-2xl z-50 p-6 overflow-y-auto flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 relative">
                      <Image src="/images/logo.png" alt="Logo" fill className="object-contain" unoptimized />
                    </div>
                    <span className="font-serif text-lg font-extrabold text-emerald-800">
                      Vemula Foods
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-xl"
                  >
                    <X className="h-5 w-5 text-gray-500" />
                  </button>
                </div>

                <nav className="flex flex-col space-y-3 mt-6">
                  {navLinks.map(link => {
                    if (link.isProducts) {
                      return (
                        <div key={link.href} className="flex flex-col">
                          <Link
                            href={link.href}
                            className={`text-[15px] font-bold py-2 text-gray-800 hover:text-amber-600`}
                          >
                            {link.label}
                          </Link>
                          <div className="pl-4 border-l border-amber-200 flex flex-col space-y-2 mt-1 pb-2">
                            {categories.map(cat => (
                              <Link
                                key={cat.slug}
                                href={`/products?category=${cat.slug}`}
                                className="text-xs font-semibold text-gray-600 hover:text-amber-600"
                              >
                                {cat.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={`text-[15px] font-bold py-2 hover:text-amber-600 ${
                          pathname === link.href ? 'text-amber-600 font-extrabold' : 'text-gray-800'
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 border-t border-gray-100 mt-6 space-y-3">
                <Link
                  href="/dealer"
                  className="flex items-center space-x-2 text-xs font-bold text-gray-700 hover:text-amber-600 bg-gray-50 p-3 rounded-xl border"
                >
                  <ShieldCheck className="h-4 w-4 text-amber-500" />
                  <span>Authorized Dealer Portal</span>
                </Link>
                <Link
                  href="/admin"
                  className="flex items-center space-x-2 text-xs font-semibold text-gray-500 hover:text-gray-900 pt-2"
                >
                  <Lock className="h-3.5 w-3.5 text-gray-400" />
                  <span>Admin Panel Login</span>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Slide-over Shopping Cart Overlay */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </header>
  );
};

export default Navbar;
