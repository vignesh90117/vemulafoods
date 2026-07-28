'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, FileText } from 'lucide-react';

interface HeroProps {
  title?: string;
  subtitle?: string;
  bgImage?: string;
}

export const Hero: React.FC<HeroProps> = ({ title, subtitle, bgImage }) => {
  const { t } = useLanguage();

  const heroTitle = title || t('hero.title');
  const heroSubtitle = subtitle || t('hero.subtitle');
  
  // High quality fallback background
  const bgUrl = bgImage || '/images/hero/hero_bg.jpg';

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gray-50/50">
      
      {/* Decorative background grid and gradients */}
      <div className="absolute inset-0 z-0">
        {/* Soft, beautiful green-gold modern gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10 hidden md:block" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent z-10 md:hidden" />
        
        {/* Abstract pattern background placeholder that fits high-end fmcg */}
        <div 
          className="w-full h-full bg-cover bg-center opacity-85 transition-all duration-700 select-none scale-105"
          style={{ 
            backgroundImage: `url('${bgUrl}')`,
            // Fallback premium solid color background if image path is not found locally
            backgroundColor: '#f5f7f5' 
          }}
        />
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 text-left space-y-6 sm:space-y-8">
          
          {/* Brand Premium Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-xs"
          >
            <span>✨ Premium Sourcing Standard</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-emerald-950 leading-tight tracking-tight"
          >
            {heroTitle}
          </motion.h1>

          {/* Subheading Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl font-medium"
          >
            {heroSubtitle}
          </motion.p>

          {/* Interactive CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
          >
            <Link
              href="/products"
              className="px-6 py-4 rounded-full bg-emerald-800 text-white font-bold text-sm text-center shadow-lg shadow-emerald-900/10 hover:bg-emerald-700 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>{t('hero.explore')}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/distributor"
              className="px-6 py-4 rounded-full bg-white text-gray-800 border border-gray-200 font-bold text-sm text-center hover:bg-gray-50 hover:border-amber-500 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2"
            >
              <FileText className="h-4 w-4 text-amber-600" />
              <span>{t('hero.partner')}</span>
            </Link>
          </motion.div>
        </div>

        {/* 3D Showcase Logo on the Right */}
        <div className="hidden lg:block lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="w-full aspect-square max-w-[400px] mx-auto bg-gradient-to-br from-white/40 to-white/10 backdrop-blur-md rounded-[40px] border border-white/20 p-8 shadow-2xl shadow-emerald-950/10 flex items-center justify-center relative group"
            style={{ perspective: 1000 }}
          >
            {/* Ambient gold glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 to-emerald-500/10 rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            {/* Floating 3D image showcase container */}
            <motion.div
              animate={{ 
                rotateY: [0, 15, -15, 0],
                rotateX: [0, 10, -10, 0],
                y: [0, -12, 12, 0]
              }}
              transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
              className="relative w-72 h-72 transform-style-3d"
            >
              <img
                src="/images/logo.png"
                alt="Vemula Foods Premium Logo"
                className="w-full h-full object-contain filter drop-shadow-[0_20px_30px_rgba(19,60,36,0.15)] select-none transition-transform duration-500 group-hover:scale-105"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
