'use client';

import React from 'react';
import { MessageSquare } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export const FloatingWhatsApp: React.FC = () => {
  const { t } = useLanguage();
  
  // Realistic support phone number
  const phoneNumber = '916301870343';
  const greetingText = t('whatsapp.greeting');
  
  const encodedText = encodeURIComponent(greetingText);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-40 flex items-center space-x-2 px-4 py-3 rounded-full bg-[#25D366] text-white shadow-lg shadow-green-900/10 hover:bg-[#128C7E] active:scale-95 transition-all duration-200 cursor-pointer border border-green-500/20 font-medium text-sm group"
      aria-label="Contact us on WhatsApp"
    >
      <svg
        className="h-5 w-5 fill-current"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.73-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.792 1.451 5.474 0 9.924-4.43 9.927-9.884.002-2.643-1.018-5.127-2.87-6.983C16.59 1.88 14.116.86 11.48.857c-5.483 0-9.933 4.43-9.938 9.886-.002 1.932.501 3.82 1.458 5.484L1.97 21.54l5.502-1.442-.825-.944z" />
      </svg>
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out whitespace-nowrap hidden md:inline-block font-semibold">
        WhatsApp Helpdesk
      </span>
    </a>
  );
};
export default FloatingWhatsApp;
