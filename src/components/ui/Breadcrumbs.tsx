'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';
import { BreadcrumbJsonLd } from '../common/JsonLd';

interface BreadcrumbsProps {
  customItems?: { name: string; href: string }[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ customItems }) => {
  const pathname = usePathname();

  // Generate breadcrumb links based on path segments
  const pathSegments = pathname.split('/').filter(x => x);
  
  const defaultItems = pathSegments.map((segment, index) => {
    const href = '/' + pathSegments.slice(0, index + 1).join('/');
    
    // Capitalize and format name (e.g., "about-us" to "About Us")
    const name = segment
      .replace(/-/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase());
      
    return { name, href };
  });

  const items = customItems || defaultItems;

  const schemaItems = [
    { name: 'Home', item: '/' },
    ...items.map(item => ({ name: item.name, item: item.href }))
  ];

  return (
    <>
      <BreadcrumbJsonLd items={schemaItems} />
      <nav aria-label="Breadcrumb" className="py-3 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-xs font-medium text-gray-500 bg-gray-50/50 rounded-2xl flex items-center space-x-2 my-4">
        <Link href="/" className="flex items-center hover:text-emerald-800 transition-colors">
          <Home className="h-3.5 w-3.5 mr-1 text-gray-400" />
          <span>Home</span>
        </Link>
        
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          
          return (
            <React.Fragment key={item.href}>
              <ChevronRight className="h-3 w-3 text-gray-300 shrink-0" />
              {isLast ? (
                <span className="text-gray-900 font-semibold truncate" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-emerald-800 transition-colors truncate"
                >
                  {item.name}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </nav>
    </>
  );
};
export default Breadcrumbs;
