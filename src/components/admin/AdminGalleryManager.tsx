'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Plus, Trash2, Upload, Send, Check } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Modal from '@/components/ui/Modal';
import Toast from '@/components/ui/Toast';

interface GalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
  category: string;
}

interface AdminGalleryManagerProps {
  initialItems: GalleryItem[];
}

const galleryFormSchema = z.object({
  caption: z.string().min(3, 'Caption is required'),
  category: z.string().min(1, 'Category is required'),
  imageUrl: z.string().min(1, 'Image path is required'),
});

type GalleryFormData = z.infer<typeof galleryFormSchema>;

export const AdminGalleryManager: React.FC<AdminGalleryManagerProps> = ({ initialItems }) => {
  const [items, setItems] = useState<GalleryItem[]>(initialItems);
  const [searchTerm, setSearchTerm] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<GalleryFormData>({
    resolver: zodResolver(galleryFormSchema),
  });

  const imageUrlValue = watch('imageUrl');

  const handleOpenCreate = () => {
    setFormError(null);
    reset({
      caption: '',
      category: 'factory',
      imageUrl: '',
    });
    setFormOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadLoading(true);
    setFormError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (res.ok && data.url) {
        setValue('imageUrl', data.url);
      } else {
        setFormError(data.error || 'Failed to upload image.');
      }
    } catch (error) {
      setFormError('Upload connection error.');
    } finally {
      setUploadLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this gallery photo?')) return;

    try {
      const res = await fetch(`/api/gallery?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setItems(items.filter(item => item.id !== id));
        setToastMsg('Photo deleted from gallery.');
        setToastType('success');
      } else {
        setToastMsg('Failed to delete photo.');
        setToastType('error');
      }
    } catch (e) {
      setToastMsg('Network connection error.');
      setToastType('error');
    }
  };

  const onSubmit = async (data: GalleryFormData) => {
    setSubmitLoading(true);
    setFormError(null);

    try {
      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        setItems([result, ...items]);
        setToastMsg('Photo added to gallery.');
        setToastType('success');
        setFormOpen(false);
      } else {
        setFormError(result.error || 'Failed to save photo.');
      }
    } catch (err) {
      setFormError('Network connection error.');
    } finally {
      setSubmitLoading(false);
    }
  };

  const categoriesList = [
    { label: 'Processing Factory', value: 'factory' },
    { label: 'Farmers &amp; Fields', value: 'farmers' },
    { label: 'Warehouse &amp; Stocks', value: 'warehouse' },
    { label: 'Automated Packaging', value: 'packaging' },
    { label: 'Logistics Fleet', value: 'vehicles' }
  ];

  const filteredItems = items.filter(item =>
    item.caption.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />

      {/* Toolbar header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        
        {/* Search */}
        <input
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Search photo captions..."
          className="text-xs bg-white border border-gray-200 rounded-xl px-4 py-2.5 max-w-xs w-full focus:outline-none focus:border-amber-500 shadow-xs"
        />

        {/* Add photo trigger */}
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-950/15 cursor-pointer focus:outline-none"
        >
          <Plus className="h-4 w-4" />
          <span>Upload Gallery Photo</span>
        </button>
      </div>

      {/* Photo Cards Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-xs premium-shadow group flex flex-col justify-between"
            >
              <div className="relative aspect-video bg-gray-50 overflow-hidden">
                <Image src={item.imageUrl} alt={item.caption} fill className="object-cover" unoptimized />
                <button
                  onClick={() => handleDelete(item.id)}
                  className="absolute top-3 right-3 p-2 bg-white hover:bg-red-50 text-gray-400 hover:text-red-600 rounded-full border border-gray-100 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer focus:outline-none"
                  title="Delete photo"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="p-4 space-y-2">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-emerald-850 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-750/10 inline-block">
                  {item.category}
                </span>
                <p className="text-xs font-semibold text-gray-800 line-clamp-2 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white border border-gray-100 rounded-3xl text-gray-400 font-semibold uppercase text-xs">
          No gallery photos found.
        </div>
      )}

      {/* Upload Modal */}
      <Modal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        title="Upload Photo to Gallery"
      >
        {formError && (
          <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs font-semibold mb-4">
            Error: {formError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700">Photo Caption</label>
            <input
              type="text"
              {...register('caption')}
              placeholder="e.g. Workers checking paddy grains size"
              className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
            />
            {errors.caption && (
              <span className="text-[10px] text-red-500 font-semibold">{errors.caption.message}</span>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700">Gallery Category</label>
            <select
              {...register('category')}
              className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors cursor-pointer"
            >
              {categoriesList.map(cat => (
                <option key={cat.value} value={cat.value}>
                  {cat.label.replace('&amp;', '&')}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
            <div className="sm:col-span-8 space-y-1">
              <label className="text-xs font-bold text-gray-700">Image Sourcing URL</label>
              <input
                type="text"
                {...register('imageUrl')}
                placeholder="Upload file or enter path..."
                className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
              />
              {errors.imageUrl && (
                <span className="text-[10px] text-red-500 font-semibold">{errors.imageUrl.message}</span>
              )}
            </div>
            <div className="sm:col-span-4">
              <label className="w-full py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center justify-center space-x-1.5 cursor-pointer text-xs font-bold text-gray-700 select-none">
                <Upload className="h-4.5 w-4.5 text-amber-500" />
                <span>{uploadLoading ? 'Uploading...' : 'Choose File'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  disabled={uploadLoading}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {imageUrlValue && (
            <div className="h-24 w-full rounded-xl border border-gray-100 bg-gray-50 relative overflow-hidden">
              <img src={imageUrlValue} alt="Gallery upload preview" className="object-cover h-full w-full" />
            </div>
          )}

          <button
            type="submit"
            disabled={submitLoading}
            className="w-full py-3.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer focus:outline-none shadow-md shadow-emerald-950/15"
          >
            <Check className="h-4.5 w-4.5" />
            <span>{submitLoading ? 'Saving photo...' : 'Save to Gallery'}</span>
          </button>
        </form>
      </Modal>
    </div>
  );
};
export default AdminGalleryManager;
