'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Globe, Sparkles, ShieldCheck, Compass, Award, ExternalLink } from 'lucide-react';

interface SourcingRegion {
  id: string;
  name: string;
  crop: string;
  location: string;
  soil: string;
  altitude: string;
  purityScore: number;
  description: string;
  coordinates: { x: number; y: number }; // percentage on map
  color: string;
}

const REGIONS: SourcingRegion[] = [
  {
    id: 'himalayan',
    name: 'Himalayan Terai Basin',
    crop: 'Premium Basmati Rice',
    location: 'Northern Mineral Belt',
    soil: 'Glacial Silt Clay',
    altitude: '650m ASL',
    purityScore: 99.9,
    description: 'Fed by pure melted snow water from glacial rivers. Natural aging in dry silos concentrates the authentic acetyl-pyrroline aroma.',
    coordinates: { x: 38, y: 25 },
    color: '#F59E0B' // Amber
  },
  {
    id: 'krishna',
    name: 'Krishna-Godavari River Plains',
    crop: 'Sona Masoori Rice',
    location: 'Andhra Delta Region',
    soil: 'Alluvial Loam',
    altitude: '120m ASL',
    purityScore: 99.8,
    description: 'Sun-drenched river basins providing lightweight medium-grain kernels with exceptional expansion yield and low starch ratio.',
    coordinates: { x: 52, y: 62 },
    color: '#10B981' // Emerald
  },
  {
    id: 'deccan',
    name: 'Central Deccan Plateau',
    crop: 'Unpolished Toor Dal',
    location: 'Latur & Gulbarga Belt',
    soil: 'Black Regur Soil',
    altitude: '480m ASL',
    purityScore: 99.9,
    description: 'Volcanic black soil rich in nitrogen and minerals. Crops are harvested 100% dry with zero artificial oil or talc polishing.',
    coordinates: { x: 42, y: 52 },
    color: '#8B5CF6' // Purple
  },
  {
    id: 'karnataka',
    name: 'Southern Karnataka Foothills',
    crop: 'Finger Millet (Ragi)',
    location: 'Dry Deccan Uplands',
    soil: 'Red Sandy Loam',
    altitude: '780m ASL',
    purityScore: 99.9,
    description: 'High-altitude organic millet cultivation preserving maximum natural calcium, polyphenols, and dietary fiber bran.',
    coordinates: { x: 44, y: 75 },
    color: '#EF4444' // Red
  }
];

export const Interactive3DSourcingMap: React.FC = () => {
  const [activeRegion, setActiveRegion] = useState<SourcingRegion>(REGIONS[0]);

  return (
    <div className="bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl p-6 sm:p-10 shadow-xl max-w-7xl mx-auto space-y-8">
      
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-500/20 inline-block shadow-xs">
          Interactive 3D Origin Hub
        </span>
        <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
          Explore Our Indian Farm Sourcing Map
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">
          Click any regional sourcing node below to inspect soil composition, harvest altitude, and optical sortex purity scores.
        </p>
      </div>

      {/* Main 3D Sourcing Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
        
        {/* Left Column: Interactive 3D Orbiting Map Globe Canvas */}
        <div className="lg:col-span-7 bg-emerald-950 rounded-3xl p-6 sm:p-8 relative min-h-[380px] sm:min-h-[420px] overflow-hidden border border-emerald-900 shadow-2xl flex flex-col justify-between">
          
          {/* Animated Background Orbits & Particle Nodes */}
          <div className="absolute inset-0 pointer-events-none opacity-25">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-emerald-500/30 rounded-full animate-spin-slow" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 border border-amber-500/20 rounded-full animate-spin-reverse" />
            <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
          </div>

          {/* Map Top Legend Badge */}
          <div className="relative z-10 flex justify-between items-center text-white">
            <div className="flex items-center space-x-2">
              <Compass className="h-4 w-4 text-amber-400 animate-spin-slow" />
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-300">
                India Sourcing Network
              </span>
            </div>
            <span className="text-[9px] font-bold text-amber-400 bg-emerald-900/80 px-2.5 py-1 rounded-full border border-emerald-700">
              100% Direct Farmer Unions
            </span>
          </div>

          {/* Interactive Region Hotspot Pins */}
          <div className="relative z-10 w-full h-64 sm:h-72 my-4">
            {REGIONS.map((region) => {
              const isActive = activeRegion.id === region.id;
              return (
                <button
                  key={region.id}
                  onClick={() => setActiveRegion(region)}
                  style={{
                    left: `${region.coordinates.x}%`,
                    top: `${region.coordinates.y}%`,
                  }}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 group transition-all duration-300 cursor-pointer focus:outline-none z-20`}
                >
                  {/* Pulsing ring indicator */}
                  <span
                    className={`absolute inset-0 rounded-full animate-ping opacity-75`}
                    style={{ backgroundColor: region.color }}
                  />

                  {/* Pin Node Icon */}
                  <div
                    className={`relative p-2.5 rounded-full border-2 transition-all duration-300 flex items-center justify-center shadow-lg ${
                      isActive
                        ? 'scale-125 bg-white border-amber-400 text-emerald-950 shadow-amber-500/50'
                        : 'bg-emerald-900/90 border-emerald-500 text-white hover:scale-110'
                    }`}
                  >
                    <MapPin className="h-4 w-4" style={{ color: isActive ? '#D97706' : region.color }} />
                  </div>

                  {/* Tooltip Label */}
                  <div
                    className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-1 px-2.5 py-0.5 rounded-md text-[9px] font-extrabold whitespace-nowrap shadow-md transition-all ${
                      isActive
                        ? 'bg-amber-400 text-emerald-950 opacity-100'
                        : 'bg-emerald-900/80 text-emerald-200 opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {region.crop}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom Interactive Selector Pills */}
          <div className="relative z-10 flex flex-wrap gap-2 pt-2 border-t border-emerald-900">
            {REGIONS.map((r) => (
              <button
                key={r.id}
                onClick={() => setActiveRegion(r)}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-extrabold transition-all cursor-pointer ${
                  activeRegion.id === r.id
                    ? 'bg-amber-500 text-emerald-950 shadow-md'
                    : 'bg-emerald-900/60 text-emerald-200 hover:bg-emerald-800/80'
                }`}
              >
                {r.crop}
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: 3D Region Audit Card */}
        <div className="lg:col-span-5 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRegion.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl border border-gray-150 p-6 sm:p-8 space-y-6 shadow-lg relative overflow-hidden"
            >
              {/* Header Info */}
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: activeRegion.color }} />
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">
                    {activeRegion.location}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-extrabold text-gray-900">
                  {activeRegion.name}
                </h3>
                <span className="text-xs font-bold text-emerald-800 block">
                  Primary Crop: {activeRegion.crop}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-gray-600 font-medium leading-relaxed">
                {activeRegion.description}
              </p>

              {/* Specifications Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-gray-50 rounded-2xl border space-y-0.5">
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Soil Profile</span>
                  <span className="text-xs font-extrabold text-gray-800 block">{activeRegion.soil}</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-2xl border space-y-0.5">
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Harvest Altitude</span>
                  <span className="text-xs font-extrabold text-gray-800 block">{activeRegion.altitude}</span>
                </div>
              </div>

              {/* Sortex Score */}
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-bold text-emerald-800 uppercase tracking-wider block">
                    Optical Cleanliness Rating
                  </span>
                  <span className="text-xs font-semibold text-emerald-900">Lab Grade Sortex Cleaned</span>
                </div>
                <span className="font-mono text-xl font-extrabold text-emerald-800 bg-white px-3 py-1 rounded-xl border border-emerald-200 shadow-2xs">
                  {activeRegion.purityScore}%
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default Interactive3DSourcingMap;
