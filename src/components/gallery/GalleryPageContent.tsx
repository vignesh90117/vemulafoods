'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface GalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
  category: string;
}

interface GalleryPageContentProps {
  initialItems: GalleryItem[];
}

export const GalleryPageContent: React.FC<GalleryPageContentProps> = ({ initialItems }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { name: 'All Photos', slug: 'all' },
    { name: 'Processing Factory', slug: 'factory' },
    { name: 'Farmers &amp; Harvesting', slug: 'farmers' },
    { name: 'Warehouse Storage', slug: 'warehouse' },
    { name: 'Packaging Line', slug: 'packaging' },
    { name: 'Logistics Fleet', slug: 'vehicles' },
  ];

  // Filter items based on category selection
  const filteredItems = initialItems.filter(
    item => selectedCategory === 'all' || item.category === selectedCategory
  );

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const navigateLightbox = (direction: 'next' | 'prev') => {
    if (lightboxIndex === null) return;
    
    let newIndex = lightboxIndex;
    if (direction === 'next') {
      newIndex = (lightboxIndex + 1) % filteredItems.length;
    } else {
      newIndex = (lightboxIndex - 1 + filteredItems.length) % filteredItems.length;
    }
    setLightboxIndex(newIndex);
  };

  return (
    <div className="space-y-10">
      
      {/* Category Pills Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map(cat => (
          <button
            key={cat.slug}
            onClick={() => setSelectedCategory(cat.slug)}
            className={`text-xs font-semibold px-4 py-2.5 rounded-full border transition-all cursor-pointer focus:outline-none ${
              selectedCategory === cat.slug
                ? 'bg-emerald-800 border-emerald-800 text-white font-bold shadow-md shadow-emerald-900/10'
                : 'bg-white border-gray-200 text-gray-600 hover:border-emerald-800 hover:text-emerald-800'
            }`}
          >
            {cat.name.replace('&amp;', '&')}
          </button>
        ))}
      </div>

      {/* Media Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              key={item.id}
              onClick={() => openLightbox(index)}
              className="group relative aspect-video sm:aspect-square bg-gray-50 border border-gray-100 rounded-3xl overflow-hidden shadow-xs cursor-pointer hover:shadow-lg transition-all duration-300"
            >
              <Image
                src={item.imageUrl}
                alt={item.caption}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                unoptimized
              />
              
              {/* Overlay description on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-emerald-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 z-10 text-white space-y-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
                  {item.category}
                </span>
                <p className="text-xs font-bold leading-relaxed line-clamp-2">
                  {item.caption}
                </p>
                <div className="pt-2 flex items-center space-x-1 text-[10px] font-bold text-white/85">
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Enlarge Photo</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-100">
          <p className="text-sm text-gray-500 font-medium">
            No media files available in this category.
          </p>
        </div>
      )}

      {/* Lightbox Modal Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-10 select-none">
            {/* Close trigger backdrop */}
            <div className="absolute inset-0" onClick={closeLightbox} />

            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10 cursor-pointer z-50 focus:outline-none"
              aria-label="Close Lightbox"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous navigation */}
            <button
              onClick={() => navigateLightbox('prev')}
              className="absolute left-4 sm:left-6 p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10 cursor-pointer z-50 focus:outline-none active:scale-95 transition-all"
              aria-label="Previous Image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Next navigation */}
            <button
              onClick={() => navigateLightbox('next')}
              className="absolute right-4 sm:right-6 p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10 cursor-pointer z-50 focus:outline-none active:scale-95 transition-all"
              aria-label="Next Image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Photo & Caption details */}
            <div className="relative max-w-4xl w-full h-[70vh] flex flex-col justify-center items-center z-10 space-y-4">
              <div className="relative w-full h-full max-h-[60vh] overflow-hidden rounded-2xl">
                <Image
                  src={filteredItems[lightboxIndex].imageUrl}
                  alt={filteredItems[lightboxIndex].caption}
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
              <div className="text-center text-white space-y-1 max-w-xl">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
                  {filteredItems[lightboxIndex].category}
                </span>
                <p className="text-sm font-bold leading-relaxed">
                  {filteredItems[lightboxIndex].caption}
                </p>
                <span className="text-[10px] text-white/40 block pt-1 font-semibold">
                  (Photo {lightboxIndex + 1} of {filteredItems.length})
                </span>
              </div>
            </div>

          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default GalleryPageContent;
