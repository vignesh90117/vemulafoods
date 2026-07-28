'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, Settings, Award, AlertTriangle, ShieldCheck, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
  id: number;
  type: 'good' | 'bad';
  x: number; // percentage left (0 to 100)
  y: number; // percentage top (0 to 100)
  speed: number;
  zapped: boolean;
  color: string;
}

export const SortexSimulator: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [grainType, setGrainType] = useState<'rice' | 'dal' | 'jowar'>('rice');
  const [speedSetting, setSpeedSetting] = useState<number>(3); // 1 to 5
  const [cleanedCount, setCleanedCount] = useState(0);
  const [impurityCount, setImpurityCount] = useState(0);
  const [laserPulse, setLaserPulse] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const nextParticleId = useRef(0);
  const animationRef = useRef<number | null>(null);

  const getColors = () => {
    switch (grainType) {
      case 'rice':
        return { good: '#FFFFFF', bad: '#4A3E3D', bg: 'bg-emerald-950' };
      case 'dal':
        return { good: '#FBBF24', bad: '#78350F', bg: 'bg-emerald-950' };
      case 'jowar':
        return { good: '#E2E8F0', bad: '#1E293B', bg: 'bg-emerald-950' };
    }
  };

  const colors = getColors();

  // Reset stats helper
  const handleReset = () => {
    setCleanedCount(0);
    setImpurityCount(0);
    setParticles([]);
  };

  // Particle simulator loop
  useEffect(() => {
    if (!isRunning) {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      return;
    }

    let lastSpawnTime = 0;
    const spawnInterval = 400 - speedSetting * 50; // ms between spawns

    const updateLoop = (time: number) => {
      // Spawn new particles
      if (time - lastSpawnTime > spawnInterval) {
        lastSpawnTime = time;
        const isBad = Math.random() < 0.25; // 25% impurities
        const newParticle: Particle = {
          id: nextParticleId.current++,
          type: isBad ? 'bad' : 'good',
          x: 15 + Math.random() * 70, // Random lane position
          y: 0,
          speed: (1.5 + Math.random() * 1.5) * (speedSetting / 3),
          zapped: false,
          color: isBad ? colors.bad : colors.good,
        };
        setParticles(prev => [...prev, newParticle]);
      }

      // Move particles downwards
      setParticles(prev => {
        const laserLineY = 55; // Laser zapping barrier y position
        let laserFired = false;

        const updated = prev.map(p => {
          if (p.y >= 100) return p;

          const nextY = p.y + p.speed;

          // Check laser barrier hit
          let zapped = p.zapped;
          if (!p.zapped && p.type === 'bad' && p.y < laserLineY && nextY >= laserLineY) {
            zapped = true;
            laserFired = true;
            setImpurityCount(prevCount => prevCount + 1);
          } else if (p.y < laserLineY && nextY >= laserLineY && p.type === 'good') {
            setCleanedCount(prevCount => prevCount + 1);
          }

          // If zapped, deflect particle to the side bin
          let nextX = p.x;
          if (zapped) {
            nextX = p.x + (p.x > 50 ? 5 : -5) * ((nextY - laserLineY) * 0.2);
          }

          return {
            ...p,
            y: nextY,
            x: nextX,
            zapped,
          };
        }).filter(p => p.y < 100); // Filter out off-screen particles

        if (laserFired) {
          setLaserPulse(true);
          setTimeout(() => setLaserPulse(false), 80);
        }

        return updated;
      });

      animationRef.current = requestAnimationFrame(updateLoop);
    };

    animationRef.current = requestAnimationFrame(updateLoop);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isRunning, grainType, speedSetting, colors.good, colors.bad]);

  const totalProcessed = cleanedCount + impurityCount;
  const accuracy = totalProcessed > 0 ? ((cleanedCount / totalProcessed) * 100).toFixed(1) : '100.0';

  return (
    <div className="bg-white rounded-3xl border border-emerald-900/10 p-6 sm:p-8 shadow-lg max-w-4xl mx-auto space-y-6">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b pb-4">
        <div className="space-y-1">
          <span className="text-[10px] font-extrabold text-amber-600 uppercase tracking-widest block">Quality Education</span>
          <h3 className="font-serif text-lg font-bold text-gray-900 flex items-center space-x-1.5">
            <Zap className="h-4.5 w-4.5 text-amber-500" />
            <span>Interactive Optical Sortex Simulator</span>
          </h3>
          <p className="text-xs text-gray-400 font-medium">Demonstrating how high-speed camera sensors blow discolored seeds away with air-jets.</p>
        </div>

        <div className="flex items-center gap-2">
          {['rice', 'dal', 'jowar'].map(type => (
            <button
              key={type}
              onClick={() => {
                setGrainType(type as any);
                handleReset();
              }}
              className={`px-3 py-1.5 rounded-xl border text-[10px] font-extrabold capitalize transition-all cursor-pointer ${
                grainType === type
                  ? 'bg-emerald-800 border-emerald-800 text-white shadow-sm'
                  : 'bg-white border-gray-200 text-gray-600 hover:border-emerald-800'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Simulator Chamber Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* LEFT: Chamber View */}
        <div className="md:col-span-7 bg-emerald-950 h-96 rounded-3xl relative overflow-hidden shadow-inner border border-emerald-900/60 flex justify-center">
          
          {/* Hopper Feed chute */}
          <div className="absolute top-0 w-32 h-10 bg-emerald-900 border-b border-white/10 rounded-b-xl flex items-center justify-center text-[9px] font-extrabold tracking-widest text-emerald-300">
            GRAIN HOPPER
          </div>

          {/* Laser zapper emitter bar */}
          <div className={`absolute top-[55%] left-0 right-0 h-1 transition-all duration-75 flex items-center justify-between px-3 ${
            laserPulse 
              ? 'bg-red-500 shadow-[0_0_15px_#f43f5e,0_0_30px_#f43f5e]' 
              : 'bg-emerald-800/40'
          }`}>
            <span className="text-[7px] font-extrabold text-emerald-400">CAMERA SENSORS</span>
            <span className="text-[7px] font-extrabold text-emerald-400">AIR-JETS</span>
          </div>

          {/* Separation bins dividers */}
          <div className="absolute bottom-0 left-0 right-0 h-16 flex justify-between px-6 pointer-events-none">
            <div className="w-16 h-full border-r border-t border-dashed border-emerald-800/50 rounded-tr-lg flex items-center justify-center text-[7px] font-extrabold text-red-400 text-center">
              IMPURITY BIN
            </div>
            <div className="w-28 h-full border-t border-dashed border-emerald-800/50 flex items-center justify-center text-[7px] font-extrabold text-emerald-400 text-center">
              PURE GRAINS BAGGING
            </div>
            <div className="w-16 h-full border-l border-t border-dashed border-emerald-800/50 rounded-tl-lg flex items-center justify-center text-[7px] font-extrabold text-red-400 text-center">
              IMPURITY BIN
            </div>
          </div>

          {/* Particle dots */}
          {particles.map(p => (
            <div
              key={p.id}
              className="absolute w-2 h-2 rounded-full transition-transform"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                backgroundColor: p.color,
                boxShadow: p.type === 'good' ? `0 0 4px ${p.color}aa` : 'none',
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}

          {/* Laser beams flashes */}
          {laserPulse && particles.filter(p => p.zapped && Math.abs(p.y - 55) < 3).map(p => (
            <div
              key={`laser-${p.id}`}
              className="absolute left-0 right-0 h-0.5 bg-red-500 shadow-[0_0_10px_rgba(239,68,68,1)]"
              style={{ top: `${p.y}%`, opacity: 0.8 }}
            />
          ))}

          {/* Inactive overlay state */}
          {!isRunning && particles.length === 0 && (
            <div className="absolute inset-0 bg-black/40 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6 space-y-3 z-20">
              <span className="p-3 bg-emerald-900/60 rounded-full border border-emerald-800 text-amber-400 animate-bounce">
                <Play className="h-6 w-6" />
              </span>
              <div>
                <h4 className="text-white text-sm font-bold">Simulator Paused</h4>
                <p className="text-[10px] text-emerald-100/50 max-w-[200px] mt-1 leading-relaxed">
                  Start the simulator to view optical color sorting in action.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: Stats panel & Controls */}
        <div className="md:col-span-5 space-y-6">
          
          {/* Stats Box */}
          <div className="p-5 bg-gray-50 border rounded-2xl grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Cleaned Grains</span>
              <span className="text-2xl font-extrabold text-emerald-800 block font-mono">
                {cleanedCount.toLocaleString()}
              </span>
            </div>

            <div className="space-y-1 border-l pl-4">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Bad Grains Zapped</span>
              <span className="text-2xl font-extrabold text-red-600 block font-mono">
                {impurityCount.toLocaleString()}
              </span>
            </div>

            <div className="col-span-2 pt-3 border-t border-gray-200 flex items-center justify-between">
              <div>
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Cleaning Accuracy</span>
                <span className="text-lg font-extrabold text-gray-900 block font-mono">
                  {accuracy}%
                </span>
              </div>
              <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-[10px] font-extrabold text-emerald-800 uppercase tracking-wide">
                <ShieldCheck className="h-3 w-3" />
                <span>Sortex Certified</span>
              </span>
            </div>
          </div>

          {/* Controls slider & buttons */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-gray-700">
                <span>Chamber Feeding Speed</span>
                <span className="text-emerald-800 font-extrabold">{speedSetting}x</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="5"
                value={speedSetting}
                onChange={e => setSpeedSetting(Number(e.target.value))}
                className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-800"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className={`flex-grow flex items-center justify-center space-x-2 py-3 text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer focus:outline-none ${
                  isRunning 
                    ? 'bg-red-600 hover:bg-red-700 shadow-red-500/10'
                    : 'bg-emerald-800 hover:bg-emerald-950 shadow-emerald-900/10'
                }`}
              >
                {isRunning ? (
                  <>
                    <Square className="h-4 w-4 fill-white" />
                    <span>Stop Simulator</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-white" />
                    <span>Start Sorting Process</span>
                  </>
                )}
              </button>

              <button
                onClick={handleReset}
                className="px-4 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl text-xs font-bold transition-all cursor-pointer focus:outline-none"
              >
                Reset Stats
              </button>
            </div>
          </div>

          {/* Detail Policy Banner */}
          <div className="p-4 bg-amber-50/50 border border-amber-200/40 rounded-2xl flex items-start space-x-3 text-[10px] font-semibold text-amber-800 leading-relaxed">
            <Award className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
            <span>
              <strong>Note:</strong> Optical sorting runs 100% dry and chemical-free. Discolored grains and husk remnants are detected by camera sensors and blown out by pneumatic micro air-jets in milliseconds!
            </span>
          </div>

        </div>

      </div>

    </div>
  );
};
export default SortexSimulator;
