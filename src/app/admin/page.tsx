import React from 'react';
import db from '@/lib/db/dbClient';
import { ShoppingBag, BookOpen, Users, MessageSquare, TrendingUp, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';

export const revalidate = 0; // Dynamic rendering for live updates

export default async function AdminDashboardPage() {
  // Query all counts asynchronously
  const productsCount = await db.product.count();
  const blogsCount = await db.blog.count();
  const galleryCount = await db.gallery.count();
  const dealersCount = await db.dealerRequest.count();
  const distributorsCount = await db.distributorRequest.count();
  const contactsCount = await db.contactMessage.count();
  const ordersCount = await db.order.count();

  // Retrieve recent dealer requests (take 3)
  const recentDealers = await db.dealerRequest.findMany({
    take: 3,
    orderBy: { createdAt: 'desc' },
  });

  // Retrieve recent distributor requests (take 3)
  const recentDistributors = await db.distributorRequest.findMany({
    take: 3,
    orderBy: { createdAt: 'desc' },
  });

  const statCards = [
    { label: 'Products', count: productsCount, link: '/admin/products', icon: <ShoppingBag className="h-5 w-5 text-emerald-800" />, bg: 'bg-emerald-50 border-emerald-100' },
    { label: 'Blogs Published', count: blogsCount, link: '/admin/blogs', icon: <BookOpen className="h-5 w-5 text-amber-600" />, bg: 'bg-amber-50 border-amber-100' },
    { label: 'Dealers Applied', count: dealersCount, link: '/admin/inquiries', icon: <Users className="h-5 w-5 text-blue-600" />, bg: 'bg-blue-50 border-blue-100' },
    { label: 'Distributors Applied', count: distributorsCount, link: '/admin/inquiries', icon: <TrendingUp className="h-5 w-5 text-indigo-600" />, bg: 'bg-indigo-50 border-indigo-100' },
    { label: 'Contact Messages', count: contactsCount, link: '/admin/inquiries', icon: <MessageSquare className="h-5 w-5 text-purple-600" />, bg: 'bg-purple-50 border-purple-100' },
    { label: 'Customer Orders', count: ordersCount, link: '/admin/orders', icon: <ShoppingBag className="h-5 w-5 text-orange-600" />, bg: 'bg-orange-50 border-orange-100' },
  ];

  return (
    <div className="space-y-10">
      
      {/* Welcome Banner */}
      <div className="space-y-2">
        <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
          System Overview Dashboard
        </h1>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
          Real-time FMCG Database Analytics
        </p>
      </div>

      {/* Analytics Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-5">
        {statCards.map((c, i) => (
          <Link
            key={i}
            href={c.link}
            className={`border rounded-2xl p-5 space-y-4 hover:shadow-lg transition-all duration-200 block bg-white cursor-pointer`}
          >
            <div className={`h-10 w-10 rounded-xl flex items-center justify-center border ${c.bg}`}>
              {c.icon}
            </div>
            <div>
              <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">{c.label}</span>
              <span className="block text-2xl font-black text-gray-900 mt-1">{c.count}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Inquiries Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        
        {/* Recent Dealers Card */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-xs premium-shadow space-y-6">
          <div className="flex items-center justify-between border-b border-gray-50 pb-4">
            <h3 className="font-serif text-base font-bold text-gray-900">Recent Dealer Requests</h3>
            <Link
              href="/admin/inquiries?tab=dealers"
              className="text-xs text-amber-600 font-bold hover:underline flex items-center space-x-0.5"
            >
              <span>View All</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentDealers.length > 0 ? (
            <div className="divide-y divide-gray-100 text-xs">
              {recentDealers.map((d: any) => (
                <div key={d.id} className="py-4 first:pt-0 last:pb-0 flex justify-between items-center gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-gray-900">{d.name}</span>
                    <span className="block text-gray-500 font-medium">
                      {d.companyName} • {d.city}, {d.state}
                    </span>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="block text-[10px] text-gray-400 font-semibold uppercase">{formatDate(d.createdAt)}</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                      d.status === 'PENDING'
                        ? 'bg-amber-50 text-amber-700'
                        : d.status === 'APPROVED'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-red-50 text-red-700'
                    }`}>
                      {d.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center py-10 text-xs text-gray-400 font-semibold uppercase">No dealer records registered.</p>
          )}
        </div>

        {/* Recent Distributors Card */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-xs premium-shadow space-y-6">
          <div className="flex items-center justify-between border-b border-gray-50 pb-4">
            <h3 className="font-serif text-base font-bold text-gray-900">Recent Distributor Requests</h3>
            <Link
              href="/admin/inquiries?tab=distributors"
              className="text-xs text-amber-600 font-bold hover:underline flex items-center space-x-0.5"
            >
              <span>View All</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentDistributors.length > 0 ? (
            <div className="divide-y divide-gray-100 text-xs">
              {recentDistributors.map((d: any) => (
                <div key={d.id} className="py-4 first:pt-0 last:pb-0 flex justify-between items-center gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-gray-900">{d.name}</span>
                    <span className="block text-gray-500 font-medium">
                      {d.companyName} • {d.city}, {d.state}
                    </span>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="block text-[10px] text-gray-400 font-semibold uppercase">{formatDate(d.createdAt)}</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                      d.status === 'PENDING'
                        ? 'bg-amber-50 text-amber-700'
                        : d.status === 'APPROVED'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-red-50 text-red-700'
                    }`}>
                      {d.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center py-10 text-xs text-gray-400 font-semibold uppercase">No distributor records registered.</p>
          )}
        </div>

      </div>
    </div>
  );
}
