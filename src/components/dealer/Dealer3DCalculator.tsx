'use client';

import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Calculator, TrendingUp, Award, ShieldCheck, Zap, DollarSign, ArrowUpRight } from 'lucide-react';

export const Dealer3DCalculator: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [monthlyVolume, setMonthlyVolume] = useState<number>(100); // 100 bags (50kg each = 5 tons)
  const [businessType, setBusinessType] = useState<'retailer' | 'supermarket' | 'distributor'>('supermarket');
  const [isHovered, setIsHovered] = useState(false);

  // Mouse 3D tilt tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  // Pricing & ROI calculations
  const avgBagCost = 1450; // ₹1,450 per 50kg bag wholesale
  const marginPercentage = businessType === 'retailer' ? 14 : businessType === 'supermarket' ? 18 : 22;
  const cashbackBonusPct = monthlyVolume > 300 ? 3 : monthlyVolume > 150 ? 2 : 1;

  const monthlyTurnover = monthlyVolume * avgBagCost;
  const monthlyProfit = (monthlyTurnover * marginPercentage) / 100;
  const monthlyCashback = (monthlyTurnover * cashbackBonusPct) / 100;
  const totalMonthlyEarnings = monthlyProfit + monthlyCashback;
  const annualEarnings = totalMonthlyEarnings * 12;

  // Tier designation
  const tierName = monthlyVolume >= 300 ? 'Diamond Partner' : monthlyVolume >= 150 ? 'Gold Partner' : 'Silver Partner';
  const tierColor = monthlyVolume >= 300 ? 'from-amber-400 to-yellow-600' : monthlyVolume >= 150 ? 'from-emerald-400 to-teal-600' : 'from-slate-300 to-slate-500';

  return (
    <div className="w-full space-y-6">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-500/20 inline-block shadow-xs">
          Interactive B2B Partner Portal
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
          Dealer &amp; Distributor ROI Estimator
        </h2>
        <p className="text-xs text-gray-500 font-medium">
          Calculate your monthly profit margins, annual revenue, and volume rebate tiers in real-time.
        </p>
      </div>

      {/* 3D Glass Calculator Card */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="perspective-3d w-full"
      >
        <motion.div
          style={{
            rotateX: isHovered ? rotateX : 0,
            rotateY: isHovered ? rotateY : 0,
            transformStyle: 'preserve-3d',
          }}
          transition={{ type: 'spring', stiffness: 100, damping: 18 }}
          className="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-emerald-800/60 overflow-hidden transform-style-3d grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Ambient Lighting FX */}
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

          {/* Left Column: Interactive Inputs */}
          <div className="lg:col-span-6 space-y-6 z-10">
            {/* Business Category Buttons */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300/80 block">
                1. Select Partner Profile
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'retailer', label: 'Retail Shop', margin: '14%' },
                  { id: 'supermarket', label: 'Supermarket', margin: '18%' },
                  { id: 'distributor', label: 'Wholesaler', margin: '22%' },
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setBusinessType(type.id as any)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      businessType === type.id
                        ? 'bg-amber-500 border-amber-400 text-emerald-950 shadow-lg font-bold'
                        : 'bg-emerald-900/40 border-emerald-800/60 text-emerald-100/70 hover:bg-emerald-800/40'
                    }`}
                  >
                    <span className="text-xs font-extrabold block">{type.label}</span>
                    <span className="text-[9px] opacity-80 block font-mono">{type.margin} Margin</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Volume Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-bold text-emerald-100">
                <span className="text-[10px] uppercase tracking-widest text-emerald-300/80">
                  2. Expected Order Volume
                </span>
                <span className="font-mono text-sm text-amber-400 bg-emerald-900/80 px-2.5 py-0.5 rounded-lg border border-emerald-700/50">
                  {monthlyVolume} Bags ({monthlyVolume * 50} kg)
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="500"
                step="10"
                value={monthlyVolume}
                onChange={(e) => setMonthlyVolume(Number(e.target.value))}
                className="w-full h-2 bg-emerald-900 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
              <div className="flex justify-between text-[9px] font-bold text-emerald-400/60 font-mono">
                <span>20 Bags (1 Ton)</span>
                <span>250 Bags (12.5 Tons)</span>
                <span>500 Bags (25 Tons)</span>
              </div>
            </div>

            {/* Key Advantages Checklist */}
            <div className="pt-2 border-t border-emerald-800/60 space-y-2 text-xs text-emerald-100/80">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Zero Storage Risk: 12-Month Nitrogen Freshness Guarantee</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Free Store Marketing Collaterals &amp; POS Display Units</span>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Exclusive Regional Supply Rights Protection</span>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Rendered ROI Display Dial */}
          <div className="lg:col-span-6 z-10 space-y-5 bg-emerald-900/50 border border-emerald-700/40 rounded-2xl p-6 backdrop-blur-md">
            {/* Tier Badge Indicator */}
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-300/80">
                Partner Earnings Breakdown
              </span>
              <div className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-emerald-950 bg-gradient-to-r ${tierColor} shadow-md flex items-center space-x-1`}>
                <Award className="h-3.5 w-3.5" />
                <span>{tierName}</span>
              </div>
            </div>

            {/* Monthly Profit Highlight Box */}
            <div className="p-4 bg-emerald-950/80 rounded-xl border border-emerald-800/80 space-y-1">
              <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-400/80 block">
                Projected Monthly Net Income
              </span>
              <div className="font-mono text-3xl sm:text-4xl font-extrabold text-amber-400 flex items-center">
                <span>₹{totalMonthlyEarnings.toLocaleString('en-IN')}</span>
                <span className="text-xs text-emerald-300 font-sans font-semibold ml-2">/ month</span>
              </div>
              <p className="text-[9px] text-emerald-300/60">
                Base Margin: ₹{monthlyProfit.toLocaleString('en-IN')} + Volume Cashback: ₹{monthlyCashback.toLocaleString('en-IN')}
              </p>
            </div>

            {/* Annual Potential */}
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-3 bg-emerald-950/50 rounded-xl border border-emerald-800/40">
                <span className="text-[8px] font-bold uppercase tracking-wider text-emerald-300/70 block">
                  Annual Profit Potential
                </span>
                <span className="font-mono text-lg font-bold text-white block mt-0.5">
                  ₹{annualEarnings.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="p-3 bg-emerald-950/50 rounded-xl border border-emerald-800/40">
                <span className="text-[8px] font-bold uppercase tracking-wider text-emerald-300/70 block">
                  Estimated Stock Turnover
                </span>
                <span className="font-mono text-lg font-bold text-white block mt-0.5">
                  ₹{monthlyTurnover.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Call to Action button */}
            <a
              href="#apply-form"
              className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-extrabold text-xs rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Apply for Authorized Dealership</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dealer3DCalculator;
