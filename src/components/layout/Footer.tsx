'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, ShieldCheck, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-emerald-200 border-t border-emerald-900 pt-16 pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-emerald-900/80">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl bg-white p-1 overflow-hidden">
                <Image src="/images/logo.png" alt="Vemula Foods Logo" fill className="object-contain p-0.5" unoptimized />
              </div>
              <span className="font-serif font-extrabold text-2xl text-white">
                Vemula<span className="text-amber-400 font-sans font-light">Foods</span>
              </span>
            </Link>
            <p className="text-xs text-emerald-300 leading-relaxed max-w-sm">
              Direct-from-farm unpolished &amp; 100% Sortex cleaned grains, pulses, millets, and stone-ground flours. Delivered fresh across India.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                <ShieldCheck className="w-3.5 h-3.5" /> 100% Sortex Cleaned &amp; Unpolished
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-extrabold tracking-widest uppercase font-sans">Navigation</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li><Link href="/" className="hover:text-amber-400 transition-colors">Home</Link></li>
              <li><Link href="/customer" className="hover:text-amber-400 transition-colors text-amber-300 font-bold">🛒 Customer Shop</Link></li>
              <li><Link href="/about" className="hover:text-amber-400 transition-colors">About Us</Link></li>
              <li><Link href="/products" className="hover:text-amber-400 transition-colors">All Products</Link></li>
              <li><Link href="/quality" className="hover:text-amber-400 transition-colors">Sortex Quality</Link></li>
              <li><Link href="/gallery" className="hover:text-amber-400 transition-colors">Gallery</Link></li>
              <li><Link href="/blog" className="hover:text-amber-400 transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-amber-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-extrabold tracking-widest uppercase font-sans">Categories</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li><Link href="/products?category=rice" className="hover:text-amber-400 transition-colors">Basmati &amp; Sona Masoori</Link></li>
              <li><Link href="/products?category=pulses" className="hover:text-amber-400 transition-colors">Unpolished Dals</Link></li>
              <li><Link href="/products?category=grains" className="hover:text-amber-400 transition-colors">Whole Wheat Grains</Link></li>
              <li><Link href="/products?category=millets" className="hover:text-amber-400 transition-colors">Superfood Millets</Link></li>
              <li><Link href="/products?category=flour" className="hover:text-amber-400 transition-colors">Chakki Fresh Atta</Link></li>
              <li><Link href="/dealer" className="hover:text-amber-400 transition-colors text-amber-300">B2B Dealer Portal</Link></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-extrabold tracking-widest uppercase font-sans">Direct Sourcing</h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Nizam Patanam Vari Street, Repalle, Andhra Pradesh - 522265</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:+916301870343" className="hover:text-amber-400 transition-colors">+91 63018 70343</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="mailto:vigneshvemula93@gmail.com" className="hover:text-amber-400 transition-colors">vigneshvemula93@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-400">
          <p>© 2026 Vemula Foods. Pure Grains. Pure Trust. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-amber-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-amber-400 transition-colors">Terms of Service</Link>
            <Link href="/shipping-policy" className="hover:text-amber-400 transition-colors">Shipping Policy</Link>
            <Link href="/admin" className="hover:text-amber-400 transition-colors flex items-center space-x-1">
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
