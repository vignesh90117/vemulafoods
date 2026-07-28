'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { RotateCw, ShieldCheck, HelpCircle, Award } from 'lucide-react';

interface ProductViewer3DProps {
  productName: string;
  imageSrc: string;
  slug: string;
  category: string;
}

export const ProductViewer3D: React.FC<ProductViewer3DProps> = ({
  productName,
  imageSrc,
  slug,
  category,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for tracking cursor relative positions
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Map cursor positions to degree rotations (max tilt is 25 degrees)
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [20, -20]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-20, 20]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || isFlipped) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const clientX = event.clientX - rect.left;
    const clientY = event.clientY - rect.top;

    // Center values around 0 (-0.5 to 0.5)
    mouseX.set((clientX / width) - 0.5);
    mouseY.set((clientY / height) - 0.5);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Reset rotations smoothly
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    // Reset rotations when flipped
    mouseX.set(0);
    mouseY.set(0);
  };

  // Mock nutritional details based on grain type
  const getNutrition = () => {
    if (slug.includes('rice')) {
      return [
        { label: 'Energy', val: '358 kcal' },
        { label: 'Carbohydrates', val: '78.2g' },
        { label: 'Protein', val: '8.6g' },
        { label: 'Dietary Fiber', val: '2.4g' },
        { label: 'Fat', val: '0.4g' }
      ];
    } else if (slug.includes('dal')) {
      return [
        { label: 'Energy', val: '343 kcal' },
        { label: 'Carbohydrates', val: '58.9g' },
        { label: 'Protein', val: '22.3g' },
        { label: 'Dietary Fiber', val: '8.2g' },
        { label: 'Fat', val: '1.2g' }
      ];
    } else {
      return [
        { label: 'Energy', val: '339 kcal' },
        { label: 'Carbohydrates', val: '72.1g' },
        { label: 'Protein', val: '11.4g' },
        { label: 'Dietary Fiber', val: '10.5g' },
        { label: 'Fat', val: '1.8g' }
      ];
    }
  };

  return (
    <div className="w-full flex flex-col items-center space-y-5">
      
      {/* 3D Interaction Wrapper */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative w-full aspect-square bg-gray-50 border border-gray-150 rounded-3xl overflow-hidden shadow-sm flex items-center justify-center cursor-grab active:cursor-grabbing perspective-3d"
      >
        
        {/* Interactive glow ring backdrop */}
        <div className={`absolute h-64 w-64 rounded-full bg-emerald-700/5 blur-3xl transition-opacity duration-500 pointer-events-none ${
          isHovered ? 'opacity-100 scale-110' : 'opacity-40'
        }`} />

        {/* Floating instruction badge */}
        <div className="absolute top-4 left-4 inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-gray-150 text-[9px] font-extrabold text-gray-500 uppercase tracking-widest pointer-events-none shadow-2xs z-20">
          <RotateCw className="h-3 w-3 animate-spin-slow text-amber-500" />
          <span>Interactive 3D View</span>
        </div>

        {/* 3D Rotating Card Container */}
        <motion.div
          style={{
            rotateX: isFlipped ? 0 : (isHovered ? rotateX : 0),
            rotateY: isFlipped ? 180 : (isHovered ? rotateY : 0),
            transformStyle: 'preserve-3d',
          }}
          animate={
            isFlipped
              ? { rotateY: 180, rotateX: 0 }
              : isHovered
                ? {}
                : {
                    rotateY: [0, 10, -10, 0],
                    rotateX: [0, 5, -5, 0],
                  }
          }
          transition={
            isFlipped
              ? { type: 'spring', stiffness: 70, damping: 15 }
              : isHovered
                ? { type: 'spring', stiffness: 100, damping: 20 }
                : {
                    rotateY: { repeat: Infinity, duration: 8, ease: "easeInOut" },
                    rotateX: { repeat: Infinity, duration: 8, ease: "easeInOut" },
                  }
          }
          className="relative w-[75%] h-[80%] transform-style-3d shadow-xl rounded-2xl"
        >
          
          {/* FRONT SIDE (Package Mockup Face) */}
          <div className="absolute inset-0 w-full h-full backface-hidden bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between p-5 border-t-8 border-t-emerald-800">
            {/* Header info */}
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[8px] font-extrabold text-emerald-800 uppercase tracking-wider">{category}</span>
                <h4 className="font-serif text-sm font-extrabold text-gray-900 mt-0.5 leading-tight">{productName}</h4>
              </div>
              <span className="h-6 w-6 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-800" />
              </span>
            </div>

            {/* Central Graphic */}
            <div className="relative w-full h-[55%] my-2 rounded-xl bg-gray-50/50 border border-gray-100/60 overflow-hidden flex items-center justify-center">
              <Image 
                src={imageSrc} 
                alt={productName} 
                fill 
                className="object-contain p-2 hover:scale-105 transition-transform duration-300"
                unoptimized
              />
            </div>

            {/* Footer weight and brand stamp */}
            <div className="flex justify-between items-end border-t pt-3">
              <div className="space-y-0.5">
                <span className="text-[8px] text-gray-400 font-bold block uppercase">Unpolished Promise</span>
                <span className="text-[10px] text-gray-800 font-extrabold block">100% Sortex Clean</span>
              </div>
              <span className="text-[9px] font-extrabold text-emerald-800 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                Premium Sack
              </span>
            </div>
          </div>

          {/* BACK SIDE (Nutrition & Ingredients Panel) */}
          <div className="absolute inset-0 w-full h-full rotate-y-180 backface-hidden bg-emerald-950 text-white rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between p-5 border-t-8 border-t-amber-500">
            {/* Header details */}
            <div className="flex justify-between items-start border-b border-emerald-900 pb-2">
              <div>
                <span className="text-[8px] font-extrabold text-amber-400 uppercase tracking-wider">Specifications Audit</span>
                <h4 className="font-serif text-xs font-bold text-white leading-tight">Nutritional Values</h4>
              </div>
              <span className="h-5 w-5 rounded bg-emerald-900 border border-emerald-800 flex items-center justify-center">
                <Award className="h-3 w-3 text-amber-400" />
              </span>
            </div>

            {/* Nutrients table */}
            <div className="space-y-1.5 my-3 flex-grow justify-center flex flex-col">
              <span className="text-[8px] font-bold text-emerald-300 uppercase tracking-wider block mb-1">Per 100g (Approx)</span>
              {getNutrition().map((n, i) => (
                <div key={i} className="flex justify-between items-center text-[10px] font-medium border-b border-emerald-900/60 pb-1">
                  <span className="text-emerald-200/80">{n.label}</span>
                  <span className="text-white font-bold font-mono">{n.val}</span>
                </div>
              ))}
            </div>

            {/* Quality Stamp */}
            <div className="border-t border-emerald-900 pt-3 flex justify-between items-center text-[8px] font-semibold text-emerald-300/60 leading-tight">
              <span>Milled &amp; Cleaned by Vemula Foods.</span>
              <span className="text-amber-400 font-bold uppercase">ISO 22000</span>
            </div>
          </div>

        </motion.div>
      </div>

      {/* Control Buttons */}
      <div className="flex gap-3 w-full">
        <button
          onClick={handleFlip}
          className="flex-grow flex items-center justify-center space-x-2 py-2.5 bg-white border border-gray-200 hover:border-emerald-800 text-gray-700 hover:text-emerald-800 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer focus:outline-none"
        >
          <RotateCw className="h-3.5 w-3.5 text-amber-500" />
          <span>{isFlipped ? 'Show Product Front' : 'Flip to Nutrition Back'}</span>
        </button>
      </div>

    </div>
  );
};
export default ProductViewer3D;
