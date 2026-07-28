'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { LayoutDashboard, ShoppingBag, BookOpen, Image as ImageIcon, MessageSquare, Settings, LogOut, Lock, Loader2 } from 'lucide-react';
import Loader from '@/components/ui/Loader';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const router = useRouter();

  const isLoginPage = pathname === '/admin/login';

  // Secure admin check
  useEffect(() => {
    if (status === 'unauthenticated' && !isLoginPage) {
      router.push('/admin/login');
    }
  }, [status, isLoginPage, router]);

  // Real-time server data refresh in background (polls every 5s)
  useEffect(() => {
    if (status === 'authenticated' && !isLoginPage) {
      const interval = setInterval(() => {
        router.refresh();
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [status, isLoginPage, router]);

  // Loading Session State
  if (status === 'loading') {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-gray-50 space-y-4">
        <Loader size="lg" />
        <span className="text-xs text-gray-400 font-bold uppercase tracking-wider animate-pulse">
          Verifying security clearance...
        </span>
      </div>
    );
  }

  // Allow Login Page to render without Sidebar wrapping
  if (isLoginPage) {
    return <>{children}</>;
  }

  // If session is unauthenticated and not login page, block rendering during redirect
  if (status === 'unauthenticated') {
    return null;
  }

  const menuItems = [
    { href: '/admin', label: 'Overview', icon: <LayoutDashboard className="h-4.5 w-4.5" /> },
    { href: '/admin/products', label: 'Manage Products', icon: <ShoppingBag className="h-4.5 w-4.5" /> },
    { href: '/admin/blogs', label: 'Manage Blogs', icon: <BookOpen className="h-4.5 w-4.5" /> },
    { href: '/admin/gallery', label: 'Manage Gallery', icon: <ImageIcon className="h-4.5 w-4.5" /> },
    { href: '/admin/inquiries', label: 'Partner Inquiries', icon: <MessageSquare className="h-4.5 w-4.5" /> },
    { href: '/admin/orders', label: 'Customer Orders', icon: <ShoppingBag className="h-4.5 w-4.5" /> },
    { href: '/admin/settings', label: 'Homepage Settings', icon: <Settings className="h-4.5 w-4.5" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-64 bg-emerald-950 text-gray-300 flex flex-col shrink-0 border-r border-emerald-900/40">
        
        {/* Sidebar Header Logo */}
        <div className="p-6 border-b border-emerald-900/60 flex items-center justify-between">
          <Link href="/admin" className="flex flex-col">
            <span className="font-serif text-xl font-extrabold text-white">
              Vemula<span className="text-amber-400 font-sans font-light">Admin</span>
            </span>
            <span className="text-[8px] uppercase tracking-widest text-emerald-400/80 mt-0.5">
              Corporate CMS Panel
            </span>
          </Link>
          <div className="h-6 w-6 rounded-md bg-emerald-900/60 flex items-center justify-center text-amber-400 border border-emerald-800">
            <Lock className="h-3 w-3" />
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-grow p-4 space-y-1">
          {menuItems.map(item => {
            const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-amber-500 text-emerald-950 font-bold shadow-md shadow-amber-500/10'
                    : 'hover:bg-emerald-900/50 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer Account / Logout */}
        <div className="p-4 border-t border-emerald-900/60 space-y-3">
          <div className="px-3 py-2 rounded-xl bg-emerald-900/30 border border-emerald-900/20 text-xs">
            <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider block">Logged in as</span>
            <span className="font-bold text-white block mt-0.5 truncate">{session?.user?.email}</span>
          </div>
          
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-semibold text-red-400 hover:bg-red-950/20 hover:text-red-300 transition-colors cursor-pointer text-left focus:outline-none"
          >
            <LogOut className="h-4.5 w-4.5" />
            <span>Sign Out Session</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col overflow-hidden">
        
        {/* Top Header Admin Bar */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">
              Vemula Foods Server Online
            </span>
          </div>
          
          <Link
            href="/"
            target="_blank"
            className="text-xs text-amber-600 font-bold hover:underline flex items-center space-x-1"
          >
            <span>Preview Public Website</span>
            <span>→</span>
          </Link>
        </header>

        {/* Active Panel Viewport */}
        <main className="flex-grow p-6 sm:p-8 overflow-y-auto max-h-[calc(100vh-60px)]">
          {children}
        </main>
      </div>

    </div>
  );
}
