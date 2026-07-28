'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { Facebook, Twitter, Instagram } from '@/components/common/SocialIcons';
import { useLanguage } from '@/context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    
    setLoading(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (res.ok) {
        setSubscribed(true);
        setEmail('');
      } else {
        setErrorMessage(data.error || 'Subscription failed. Try again.');
      }
    } catch (error) {
      setErrorMessage('Could not connect. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const exploreLinks = [
    { href: '/', label: t('nav.home') || 'Home' },
    { href: '/about', label: t('nav.about') || 'About Us' },
    { href: '/quality', label: t('nav.quality') || 'Quality Promise' },
    { href: '/products', label: t('nav.products') || 'Our Products' },
    { href: '/gallery', label: t('nav.gallery') || 'Media Gallery' },
    { href: '/blog', label: t('nav.blog') || 'Culinary Journal' },
    { href: '/careers', label: t('nav.careers') || 'Careers' },
    { href: '/faq', label: 'FAQs' },
  ];

  const businessLinks = [
    { href: '/dealer', label: t('nav.dealer') || 'Retailer / Dealer' },
    { href: '/distributor', label: t('nav.distributor') || 'Area Distributor' },
    { href: '/contact', label: 'Contact Us' },
    { href: '/admin/login', label: 'Admin Access' },
  ];

  const legalLinks = [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
    { href: '/cookie-policy', label: 'Cookie Policy' },
    { href: '/shipping-policy', label: 'Shipping Policy' },
    { href: '/return-policy', label: 'Return Policy' },
  ];

  return (
    <footer className="bg-emerald-950 text-gray-300 pt-16 pb-8 border-t border-emerald-900/40 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
          
          {/* Column 1: Brand details & Socials */}
          <div className="space-y-4 lg:col-span-1 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-white/15 p-1 transition-transform group-hover:scale-105">
                <Image
                  src="/images/logo.png"
                  alt="Vemula Foods Logo"
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-extrabold tracking-tight text-white leading-none">
                  Vemula<span className="text-amber-400 font-sans font-light">Foods</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] font-semibold text-emerald-400/80 mt-1">
                  Pure Grains. Pure Trust.
                </span>
              </div>
            </Link>
            <p className="text-sm text-emerald-100/70 leading-relaxed font-sans pt-2">
              {t('footer.description') || 'Supplying top-grade agricultural grains, chakki flours, premium spices, and traditional dals to kitchens globally with state-of-the-art sorting technology.'}
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="#" className="p-2 rounded-full bg-emerald-900/60 text-emerald-100/80 hover:bg-amber-500 hover:text-white transition-all duration-200" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-emerald-900/60 text-emerald-100/80 hover:bg-amber-500 hover:text-white transition-all duration-200" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-emerald-900/60 text-emerald-100/80 hover:bg-amber-500 hover:text-white transition-all duration-200" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Explore links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase border-b border-emerald-900/60 pb-3 font-sans">
              Explore Pages
            </h3>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-emerald-100/70 hover:text-amber-400 hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Partnerships */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase border-b border-emerald-900/60 pb-3 font-sans">
              Partnerships
            </h3>
            <ul className="mt-4 space-y-2.5">
              {businessLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-emerald-100/70 hover:text-amber-400 hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Legal & Policies */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase border-b border-emerald-900/60 pb-3 font-sans">
              Legal Info
            </h3>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-emerald-100/70 hover:text-amber-400 hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Details & Newsletter */}
          <div className="space-y-6">
            <div>
              <h3 className="text-white font-bold text-sm tracking-wider uppercase border-b border-emerald-900/60 pb-3 font-sans">
                Contact Info
              </h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <a 
                    href="https://maps.google.com/?q=Vemula+Foods+Plant+Guntur+Andhra+Pradesh" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-start space-x-3 text-sm text-emerald-100/70 hover:text-amber-400 transition-colors duration-200"
                  >
                    <MapPin className="h-4.5 w-4.5 mt-0.5 text-amber-400 shrink-0" />
                    <span>Vemula Foods Plant Road, Guntur District, Andhra Pradesh, India - 522001</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="tel:+916301870343" 
                    className="flex items-center space-x-3 text-sm text-emerald-100/70 hover:text-amber-400 transition-colors duration-200"
                  >
                    <Phone className="h-4.5 w-4.5 text-amber-400 shrink-0" />
                    <span>+91 63018 70343</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="mailto:info@vemulafoods.com" 
                    className="flex items-center space-x-3 text-sm text-emerald-100/70 hover:text-amber-400 transition-colors duration-200"
                  >
                    <Mail className="h-4.5 w-4.5 text-amber-400 shrink-0" />
                    <span>info@vemulafoods.com</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="https://wa.me/916301870343" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-sm text-emerald-100/70 hover:text-amber-400 transition-colors duration-200"
                  >
                    <MessageSquare className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                    <span>WhatsApp: +91 63018 70343</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Inline Newsletter Signup */}
            <div className="bg-emerald-900/30 border border-emerald-800/40 p-4 rounded-2xl">
              <h4 className="text-xs font-semibold text-white mb-1">
                {t('newsletter.title') || 'Stay Updated'}
              </h4>
              <p className="text-[10px] text-emerald-100/50 mb-3">
                {t('newsletter.subtitle') || 'Subscribe to receive news, price sheets, and crop updates.'}
              </p>
              {subscribed ? (
                <div className="flex items-center space-x-2 text-xs text-amber-400 font-semibold bg-emerald-900/50 p-2.5 rounded-xl">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Subscribed Successfully!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder={t('newsletter.placeholder') || 'Enter your email'}
                      className="w-full text-xs bg-emerald-950 border border-emerald-800/60 rounded-xl px-3 py-2.5 text-white placeholder-emerald-100/30 focus:outline-none focus:border-amber-500 transition-colors"
                      required
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="absolute right-1.5 top-1.5 p-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white transition-colors cursor-pointer"
                      aria-label="Subscribe"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {errorMessage && (
                    <p className="text-[10px] text-red-400 font-medium">{errorMessage}</p>
                  )}
                </form>
              )}
            </div>

          </div>

        </div>

        {/* Bottom Rights */}
        <div className="mt-16 pt-8 border-t border-emerald-900/50 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-100/40 font-medium">
          <p>© {new Date().getFullYear()} Vemula Foods. {t('footer.rights') || 'All Rights Reserved.'}</p>
          <p className="mt-2 sm:mt-0">
            Designed with Premium Traditional Values & Modern Aesthetics.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
