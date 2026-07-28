import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Scale } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-6 max-w-lg mx-auto">
      {/* Visual Indicator */}
      <div className="relative">
        <span className="font-serif text-8xl font-black text-gray-100 select-none">404</span>
        <div className="absolute inset-0 flex items-center justify-center pt-8">
          <Scale className="h-10 w-10 text-amber-500 animate-bounce" />
        </div>
      </div>

      <div className="space-y-2.5">
        <h2 className="font-serif text-2xl font-extrabold text-gray-900 leading-tight">
          Purity in Sourcing, Not in Routing!
        </h2>
        <p className="text-sm text-gray-500 leading-relaxed font-medium">
          The crop page or digital pathway you are trying to open is not available in our records. Let us get you back to our harvest catalogue.
        </p>
      </div>

      <Link
        href="/"
        className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs shadow-lg shadow-emerald-900/10 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return to Homepage</span>
      </Link>
    </div>
  );
}
