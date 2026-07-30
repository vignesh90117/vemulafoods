'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
      <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-8 max-w-md w-full text-center space-y-6 shadow-2xl backdrop-blur-md">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center justify-center mx-auto">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-white font-serif">Vemula Foods Admin Access</h2>
          <p className="text-xs text-emerald-200">
            Access the Vemula Foods Operations Dashboard to manage products, view e-commerce customer orders, and track B2B inquiries.
          </p>
        </div>
        <Link
          href="/admin"
          className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
        >
          Open Admin Control Panel <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
