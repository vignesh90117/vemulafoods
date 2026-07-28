'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Edit2, Trash2, CheckCircle2, AlertTriangle, Search } from 'lucide-react';
import Toast from '@/components/ui/Toast';

interface Product {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  sizes: string;
  images: string;
  availability: boolean;
}

interface AdminProductsListProps {
  initialProducts: Product[];
}

export const AdminProductsList: React.FC<AdminProductsListProps> = ({ initialProducts }) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
      return;
    }
    
    setDeletingId(id);

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setProducts(products.filter(p => p.id !== id));
        setToastMsg('Product deleted successfully.');
        setToastType('success');
      } else {
        const result = await res.json();
        setToastMsg(result.error || 'Failed to delete product.');
        setToastType('error');
      }
    } catch (error) {
      setToastMsg('Network connection error. Try again.');
      setToastType('error');
    } finally {
      setDeletingId(null);
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.categorySlug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />

      {/* Toolbar header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative max-w-xs w-full">
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search products..."
            className="w-full text-xs bg-white border border-gray-200 rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:border-amber-500 transition-colors shadow-xs"
          />
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        </div>

        {/* Add Product Button */}
        <Link
          href="/admin/products/new"
          className="inline-flex items-center space-x-1 px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-950/15 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Product</span>
        </Link>
      </div>

      {/* Tabular List */}
      <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-xs premium-shadow">
        {filteredProducts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">
                  <th className="px-6 py-4">Image</th>
                  <th className="px-6 py-4">Product Name</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Packaging Sizes</th>
                  <th className="px-6 py-4">Availability</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
                {filteredProducts.map(p => {
                  const mainImg = p.images.split(',')[0].trim() || '/images/products/placeholder.jpg';
                  
                  return (
                    <tr key={p.id} className="hover:bg-gray-50/30 transition-colors">
                      <td className="px-6 py-4 shrink-0">
                        <div className="relative h-12 w-12 rounded-lg border border-gray-100 overflow-hidden bg-gray-50">
                          <Image src={mainImg} alt={p.name} fill className="object-cover" unoptimized />
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-gray-900 block">{p.name}</span>
                        <span className="text-[10px] text-gray-400 font-bold font-mono uppercase block mt-0.5">{p.id}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs uppercase font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-700/10">
                          {p.categorySlug}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs font-semibold">{p.sizes}</td>
                      <td className="px-6 py-4">
                        {p.availability ? (
                          <span className="inline-flex items-center space-x-1 text-xs text-emerald-700 font-semibold">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            <span>In Stock</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center space-x-1 text-xs text-red-500 font-semibold">
                            <AlertTriangle className="h-4 w-4 text-red-400" />
                            <span>Out of Stock</span>
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right space-x-2 shrink-0">
                        <Link
                          href={`/admin/products/${p.id}`}
                          className="inline-flex p-2 rounded-lg border border-gray-200 text-gray-500 hover:text-amber-600 hover:border-amber-500 transition-colors bg-white cursor-pointer"
                          title="Edit product"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          onClick={() => handleDelete(p.id)}
                          disabled={deletingId === p.id}
                          className="inline-flex p-2 rounded-lg border border-gray-200 text-gray-400 hover:text-red-600 hover:border-red-200 transition-colors bg-white cursor-pointer focus:outline-none"
                          title="Delete product"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400 font-semibold uppercase text-xs">
            No crop products listed matching search criteria.
          </div>
        )}
      </div>

    </div>
  );
};
export default AdminProductsList;
