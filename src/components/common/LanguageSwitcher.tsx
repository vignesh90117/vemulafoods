'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Globe, Check } from 'lucide-react';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'te', name: 'తెలుగు (Telugu)' },
    { code: 'hi', name: 'हिन्दी (Hindi)' },
  ];

  const currentLangName = languages.find(l => l.code === language)?.name || 'English';

  return (
    <div className="relative">
      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-gray-200 bg-white/80 backdrop-blur-sm text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-amber-500 transition-all duration-200 cursor-pointer focus:outline-none"
        aria-label="Switch Language"
      >
        <Globe className="h-4 w-4 text-emerald-700" />
        <span className="hidden sm:inline">{currentLangName}</span>
        <span className="sm:hidden">{language.toUpperCase()}</span>
      </button>

      {dropdownOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setDropdownOpen(false)}
          />
          <ul className="absolute right-0 mt-2 w-48 rounded-xl border border-gray-100 bg-white p-1.5 shadow-xl ring-1 ring-black/5 z-50 animate-in fade-in-50 slide-in-from-top-1">
            {languages.map(lang => (
              <li key={lang.code}>
                <button
                  onClick={() => {
                    setLanguage(lang.code as any);
                    setDropdownOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-left text-sm rounded-lg cursor-pointer transition-colors duration-150 ${
                    language === lang.code
                      ? 'bg-amber-50 text-amber-900 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span>{lang.name}</span>
                  {language === lang.code && (
                    <Check className="h-4 w-4 text-amber-600" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};
export default LanguageSwitcher;
