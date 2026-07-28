'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Scale, CheckCircle2, MessageSquare } from 'lucide-react';
import { useCompare } from '@/context/CompareContext';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';

interface Product {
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

interface ProductCardProps {
  product: Product;
  onEnquire?: (productName: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onEnquire }) => {
  const { t } = useLanguage();
  const { compareItems, addToCompare, removeFromCompare } = useCompare();

  const isCompared = compareItems.some(item => item.id === product.id);

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isCompared) {
      removeFromCompare(product.id);
    } else {
      addToCompare(product);
    }
  };

  const handleEnquireClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onEnquire) {
      onEnquire(product.name);
    } else {
      // Fallback: scroll to enquiry or redirect to contact
      window.location.href = `/contact?subject=Product Enquiry: ${encodeURIComponent(product.name)}`;
    }
  };

  // Split benefits to show a couple of highlights
  const highlights = product.benefits.split(';').slice(0, 2);

  // Extract first image from comma-separated list
  const mainImage = product.images.split(',')[0].trim() || '/images/products/placeholder.jpg';

  return (
    <motion.div
      whileHover={{ 
        y: -6,
        rotateY: 2,
        rotateX: -2,
        scale: 1.01
      }}
      transition={{ type: "spring", stiffness: 350, damping: 22 }}
      className="group bg-white/60 backdrop-blur-md rounded-3xl border border-white/40 hover:border-amber-500/40 hover:shadow-2xl hover:shadow-emerald-950/5 transition-all duration-300 overflow-hidden flex flex-col h-full premium-shadow"
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
    >
      
      {/* Product Image Section */}
      <div className="relative aspect-square w-full bg-gray-50/50 overflow-hidden">
        <Image
          src={mainImage}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          unoptimized // Sourcing mock URLs
        />

        {/* Category Badge & Quality Indicator */}
        <div className="absolute top-4 left-4 flex flex-col space-y-1.5 z-10">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50/95 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-emerald-700/10 shadow-xs">
            {product.categorySlug}
          </span>
          <span className="text-[9px] font-bold uppercase tracking-wider text-amber-900 bg-amber-50/95 backdrop-blur-xs px-2 py-0.5 rounded border border-amber-600/10 shadow-xs flex items-center space-x-0.5">
            <CheckCircle2 className="h-2.5 w-2.5 text-amber-600" />
            <span>Unpolished</span>
          </span>
        </div>

        {/* Compare floating badge */}
        <button
          onClick={handleCompareClick}
          className={`absolute top-4 right-4 p-2 rounded-full border shadow-sm backdrop-blur-xs transition-colors cursor-pointer z-10 focus:outline-none ${
            isCompared
              ? 'bg-amber-500 border-amber-500 text-white'
              : 'bg-white/95 border-gray-200 text-gray-500 hover:text-amber-600 hover:border-amber-500'
          }`}
          title={isCompared ? 'Remove from comparison' : 'Add to comparison'}
        >
          <Scale className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Product Information */}
      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <Link href={`/products/${product.slug}`} className="block">
            <h3 className="font-serif text-lg font-bold text-gray-900 group-hover:text-emerald-800 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Sourcing Highlights */}
          <ul className="flex flex-wrap gap-1.5 pt-1">
            {highlights.map((highlight, i) => (
              <li
                key={i}
                className="text-[10px] text-gray-600 bg-gray-50 px-2 py-0.5 rounded border border-gray-100 font-medium"
              >
                ✓ {highlight}
              </li>
            ))}
          </ul>
        </div>

        {/* Action Triggers */}
        <div className="pt-2 flex items-center space-x-2">
          <Link
            href={`/products/${product.slug}`}
            className="flex-grow text-center text-xs font-bold py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 hover:text-emerald-800 transition-colors cursor-pointer text-gray-700"
          >
            {t('common.readMore')}
          </Link>
          <button
            onClick={handleEnquireClick}
            className="px-3.5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white transition-colors cursor-pointer flex items-center justify-center focus:outline-none"
            title="Send enquiry message"
          >
            <MessageSquare className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
export default ProductCard;
