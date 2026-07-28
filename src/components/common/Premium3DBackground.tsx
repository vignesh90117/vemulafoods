'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Premium3DBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const { scrollY } = useScroll();
  const yParallax1 = useTransform(scrollY, [0, 2000], [0, -150]);
  const yParallax2 = useTransform(scrollY, [0, 2000], [0, -300]);
  const yParallax3 = useTransform(scrollY, [0, 2000], [0, -100]);

  if (!isClient) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#fcfbf9]">
      {/* 1. Shifting Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#faf8f5] via-[#f5faf2] to-[#faf8f0] animate-gradient-shift" />

      {/* 2. Interactive Cursor Glow Sphere */}
      <div
        className="absolute w-[450px] h-[450px] rounded-full bg-radial from-emerald-500/8 to-transparent pointer-events-none blur-3xl transition-transform duration-1000 ease-out -translate-x-1/2 -translate-y-1/2"
        style={{
          left: mousePos.x,
          top: mousePos.y,
        }}
      />

      {/* Additional Gold Glow */}
      <div
        className="absolute w-[350px] h-[350px] rounded-full bg-radial from-amber-400/5 to-transparent pointer-events-none blur-3xl transition-transform duration-[1.5s] ease-out -translate-x-1/2 -translate-y-1/2"
        style={{
          left: mousePos.x + 100,
          top: mousePos.y - 100,
        }}
      />

      {/* 3. Static Glowing Aura spheres in background */}
      <div className="absolute top-[15%] left-[-150px] w-[600px] h-[600px] bg-emerald-800/5 rounded-full blur-3xl animate-glow" style={{ animationDelay: '0s' }} />
      <div className="absolute top-[50%] right-[-200px] w-[700px] h-[700px] bg-amber-500/5 rounded-full blur-3xl animate-glow" style={{ animationDelay: '2.5s' }} />
      <div className="absolute bottom-[-150px] left-[20%] w-[600px] h-[600px] bg-emerald-700/5 rounded-full blur-3xl animate-glow" style={{ animationDelay: '1.2s' }} />

      {/* 4. 3D Floating Grains / Particles with Parallax */}
      <motion.div style={{ y: yParallax1 }} className="absolute inset-0 z-0">
        {/* Grain 1 - Top Left */}
        <div className="absolute top-[12%] left-[6%] w-12 h-12 opacity-35 animate-float">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-amber-500/40 drop-shadow-[0_10px_10px_rgba(212,160,23,0.15)]">
            <path d="M50 10 C 65 35, 65 65, 50 90 C 35 65, 35 35, 50 10 Z" />
          </svg>
        </div>

        {/* Grain 2 - Middle Right */}
        <div className="absolute top-[38%] right-[8%] w-16 h-16 opacity-30 animate-float-delayed">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-emerald-700/30 drop-shadow-[0_10px_15px_rgba(46,125,50,0.15)] rotate-45">
            <path d="M50 10 C 65 35, 65 65, 50 90 C 35 65, 35 35, 50 10 Z" />
          </svg>
        </div>
      </motion.div>

      <motion.div style={{ y: yParallax2 }} className="absolute inset-0 z-0">
        {/* Grain 3 - Bottom Left */}
        <div className="absolute bottom-[25%] left-[10%] w-14 h-14 opacity-25 animate-float-delayed">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-amber-600/35 drop-shadow-[0_10px_10px_rgba(212,160,23,0.15)] -rotate-12">
            <path d="M50 10 C 65 35, 65 65, 50 90 C 35 65, 35 35, 50 10 Z" />
          </svg>
        </div>

        {/* Leaf 1 - Top Right */}
        <div className="absolute top-[22%] right-[12%] w-10 h-10 opacity-30 animate-float">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-emerald-800/25 rotate-12">
            <path d="M10 90 Q 50 50 90 10 Q 50 80 10 90 Z" />
          </svg>
        </div>
      </motion.div>

      <motion.div style={{ y: yParallax3 }} className="absolute inset-0 z-0">
        {/* Small drifting dust particles */}
        <div className="absolute top-[25%] left-[45%] w-2 h-2 rounded-full bg-amber-400/25 blur-xxs animate-pulse" />
        <div className="absolute top-[68%] left-[28%] w-3 h-3 rounded-full bg-emerald-500/20 blur-xxs animate-ping duration-[3s]" />
        <div className="absolute bottom-[18%] right-[32%] w-2.5 h-2.5 rounded-full bg-amber-500/30 blur-xxs animate-pulse duration-[4s]" />
      </motion.div>
    </div>
  );
};

export default Premium3DBackground;
