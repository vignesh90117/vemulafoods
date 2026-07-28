'use client';

import React, { useState, useEffect, useRef } from 'react';
import { signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Lock, Mail, Send, AlertCircle, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function AdminLoginPage() {
  const router = useRouter();
  const { status } = useSession();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Intro Cinematic States
  const [showIntro, setShowIntro] = useState(true);
  const [introTransition, setIntroTransition] = useState(false);

  // 3D Parallax Tilt Effect States
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // If already authenticated, redirect to admin home page
  useEffect(() => {
    if (status === 'authenticated') {
      router.push('/admin');
    }
  }, [status, router]);

  // Handle Mouse Move for 3D Tilt Effect on the glass card
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Calculate mouse position relative to card center
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Normalize coordinates (-1 to 1) and scale down for rotation degrees (max 10deg)
    const rotateX = -(y / (rect.height / 2)) * 10;
    const rotateY = (x / (rect.width / 2)) * 10;
    
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    // Smooth reset tilt to center
    setTilt({ x: 0, y: 0 });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('Invalid administrative email or password.');
      } else {
        router.push('/admin');
      }
    } catch (err) {
      setError('An unexpected error occurred during login. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEnterPortal = () => {
    setIntroTransition(true);
    setTimeout(() => {
      setShowIntro(false);
    }, 800); // Wait for transition fade
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-radial from-emerald-950 via-emerald-950 to-neutral-950 py-12 px-4 select-none">
      
      {/* 3D Floating Particle/Grain Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-amber-400/20 blur-xs rounded-full animate-bounce duration-[4s]" />
        <div className="absolute top-1/3 right-1/4 w-3 h-6 bg-emerald-500/30 rounded-full rotate-45 animate-pulse duration-[6s]" />
        <div className="absolute bottom-1/4 left-1/3 w-2 h-5 bg-amber-300/40 rounded-full -rotate-12 animate-pulse duration-[8s]" />
        <div className="absolute bottom-1/3 right-1/3 w-5 h-5 bg-white/20 blur-xs rounded-full animate-bounce duration-[5s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-800/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      <AnimatePresence mode="wait">
        {showIntro ? (
          /* ====================================================
             3D INTRO SCREEN
             ==================================================== */
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            animate={introTransition ? { opacity: 0, scale: 0.9, y: -20 } : { opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="relative z-10 w-full max-w-xl text-center space-y-10 px-6"
          >
            {/* 3D Rotating Logo Container */}
            <motion.div
              initial={{ rotateY: 180, scale: 0.7, opacity: 0 }}
              animate={{ rotateY: 0, scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 20, stiffness: 80, delay: 0.2 }}
              className="relative w-40 h-40 mx-auto"
              style={{ perspective: 1000 }}
            >
              <motion.div
                animate={{ rotateY: [0, 15, -15, 0], rotateX: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
                className="w-full h-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center p-6 shadow-2xl shadow-amber-950/20 hover:border-amber-400/30 transition-colors duration-300"
              >
                <div className="relative w-28 h-28">
                  <Image
                    src="/images/logo.png"
                    alt="Vemula Foods Logo"
                    fill
                    className="object-contain"
                    priority
                    unoptimized
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Intro Text */}
            <div className="space-y-4">
              <motion.span
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-extrabold uppercase tracking-widest"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span>Secure Administration Gate</span>
              </motion.span>

              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight"
              >
                Vemula<span className="text-amber-400 font-sans font-light">Foods</span>
              </motion.h1>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-emerald-100/70 text-xs sm:text-sm font-medium uppercase tracking-[0.3em] max-w-md mx-auto"
              >
                Pure Grains. Pure Trust.
              </motion.p>
            </div>

            {/* Launch Button */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <button
                onClick={handleEnterPortal}
                className="group relative inline-flex items-center space-x-2.5 px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-450 hover:to-amber-550 text-emerald-950 font-extrabold text-xs uppercase tracking-widest rounded-full shadow-lg shadow-amber-950/20 active:scale-95 transition-all duration-150 cursor-pointer overflow-hidden"
              >
                {/* Gloss Effect */}
                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-[1.2s] skew-x-12" />
                <span>Enter Admin Console</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          </motion.div>
        ) : (
          /* ====================================================
             3D INTERACTIVE LOGIN FORM CARD
             ==================================================== */
          <motion.div
            key="login-form"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="relative z-10 w-full max-w-md px-4"
          >
            {/* Back to Intro Indicator */}
            <button
              onClick={() => setShowIntro(true)}
              className="absolute -top-12 left-4 text-xs font-semibold text-emerald-300/75 hover:text-amber-400 cursor-pointer flex items-center space-x-1 bg-white/5 border border-white/10 px-3 py-1 rounded-full backdrop-blur-md transition-colors"
            >
              <span>← Back to Intro</span>
            </button>

            {/* Glassmorphic 3D Card Container */}
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.01, 1.01, 1.01)`,
                transition: 'transform 0.15s cubic-bezier(0.25, 1, 0.5, 1)',
              }}
              className="w-full bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-8 shadow-2xl shadow-emerald-950/50 space-y-6 relative overflow-hidden"
            >
              {/* Internal subtle glow reflection */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

              {/* Header Title */}
              <div className="text-center space-y-2">
                <div className="h-12 w-12 rounded-2xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center mx-auto text-amber-400 shadow-xs">
                  <Lock className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-2xl font-extrabold text-white leading-tight">Admin Portal Access</h2>
                <p className="text-[10px] text-emerald-300 font-extrabold uppercase tracking-widest">
                  Authentication Required
                </p>
              </div>

              {error && (
                <div className="flex items-center space-x-2.5 p-3.5 bg-red-500/15 border border-red-500/30 text-red-200 rounded-2xl text-xs font-semibold">
                  <AlertCircle className="h-4.5 w-4.5 shrink-0 text-red-400" />
                  <span>{error}</span>
                </div>
              )}

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Email Input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-250">
                    Administrative Email
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="admin@vemulafoods.com"
                      className="w-full text-xs text-white bg-white/5 border border-white/10 placeholder-white/30 rounded-2xl pl-11 pr-4 py-3.5 focus:outline-none focus:bg-white/10 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/20 transition-all font-medium"
                    />
                    <Mail className="absolute left-4 top-4 h-4 w-4 text-emerald-300/60" />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-250">
                    Access Key Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full text-xs text-white bg-white/5 border border-white/10 placeholder-white/30 rounded-2xl pl-11 pr-4 py-3.5 focus:outline-none focus:bg-white/10 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/20 transition-all font-medium"
                    />
                    <Lock className="absolute left-4 top-4 h-4 w-4 text-emerald-300/60" />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-450 hover:to-amber-550 text-emerald-950 font-black text-xs uppercase tracking-widest transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer focus:outline-none shadow-lg shadow-amber-950/20 active:scale-98"
                >
                  <Send className="h-4 w-4 shrink-0" />
                  <span>{loading ? 'Authorizing Access...' : 'Verify Access Credentials'}</span>
                </button>
              </form>

              {/* Warning Notice */}
              <div className="flex items-start space-x-2 border-t border-white/10 pt-4 text-center justify-center">
                <ShieldAlert className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />
                <span className="text-[9px] text-emerald-200/65 font-bold uppercase tracking-wider leading-relaxed">
                  Restricted Staff Gate. Access log tracked.
                </span>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
