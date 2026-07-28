'use client';

import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, Upload, Plus, Trash2, Check, ArrowRight } from 'lucide-react';
import Toast from '@/components/ui/Toast';

const settingsSchema = z.object({
  heroTitle: z.string().min(5, 'Hero title must be at least 5 characters'),
  heroSubtitle: z.string().min(10, 'Hero subtitle must be at least 10 characters'),
  heroBgImage: z.string().min(1, 'Hero background image is required'),
  whyChooseUs: z.array(z.object({
    title: z.string().min(2, 'Title is required'),
    description: z.string().min(5, 'Description is required')
  })).min(3, 'At least 3 value props are required'),
  process: z.array(z.object({
    step: z.string().min(1),
    title: z.string().min(2),
    description: z.string().min(5)
  })).min(4, 'Exactly 4 steps are required')
});

type SettingsFormData = z.infer<typeof settingsSchema>;

interface AdminSettingsManagerProps {
  initialSettings: any;
}

export const AdminSettingsManager: React.FC<AdminSettingsManagerProps> = ({ initialSettings }) => {
  const [submitLoading, setSubmitLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: initialSettings,
  });

  const heroBgImageValue = watch('heroBgImage');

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
        setValue('heroBgImage', data.url);
      } else {
        setFormError(data.error || 'Failed to upload image.');
      }
    } catch (error) {
      setFormError('Upload connection error.');
    } finally {
      setUploadLoading(false);
    }
  };

  const onSubmit = async (data: SettingsFormData) => {
    setSubmitLoading(true);
    setFormError(null);

    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setToastMsg('Homepage CMS configurations saved successfully.');
        setToastType('success');
      } else {
        const result = await res.json();
        setFormError(result.error || 'Failed to save settings.');
      }
    } catch (err) {
      setFormError('Network connection error.');
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="max-w-4xl bg-white border border-gray-100 p-8 rounded-3xl shadow-xs premium-shadow space-y-6">
      <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg('')} />

      <div className="flex items-center justify-between pb-4 border-b border-gray-50 mb-4">
        <h2 className="font-serif text-lg font-bold text-gray-900">Homepage Content CMS Settings</h2>
        <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
          Dynamic Layout Controls
        </span>
      </div>

      {formError && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs font-semibold mb-4">
          Error: {formError}
        </div>
      )}

      {/* Settings Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        
        {/* Section 1: Hero Settings */}
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold uppercase text-amber-600 tracking-wider border-b border-gray-100 pb-2">
            1. Hero Banner Configurations
          </h3>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700">Hero Main Title (Tagline)</label>
            <input
              type="text"
              {...register('heroTitle')}
              className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
            />
            {errors.heroTitle && (
              <span className="text-[10px] text-red-500 font-semibold">{errors.heroTitle.message}</span>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700">Hero Subtitle</label>
            <textarea
              rows={3}
              {...register('heroSubtitle')}
              className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors resize-none"
            />
            {errors.heroSubtitle && (
              <span className="text-[10px] text-red-500 font-semibold">{errors.heroSubtitle.message}</span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
            <div className="sm:col-span-8 space-y-1">
              <label className="text-xs font-bold text-gray-700">Hero Background Sourcing URL</label>
              <input
                type="text"
                {...register('heroBgImage')}
                className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
              />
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

          {heroBgImageValue && (
            <div className="h-28 w-full rounded-xl border border-gray-100 bg-gray-50 relative overflow-hidden">
              <img src={heroBgImageValue} alt="Hero bg preview" className="object-cover h-full w-full" />
            </div>
          )}
        </div>

        {/* Section 2: Value Propositions */}
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold uppercase text-amber-600 tracking-wider border-b border-gray-100 pb-2">
            2. Brand Value Statements (Exactly 3)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map(idx => (
              <div key={idx} className="bg-gray-50/50 border border-gray-100 rounded-2xl p-5 space-y-3">
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/50">
                  Card 0{idx + 1}
                </span>
                
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-655 uppercase">Headline Title</label>
                  <input
                    type="text"
                    {...register(`whyChooseUs.${idx}.title` as any)}
                    className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-655 uppercase">Description Statement</label>
                  <textarea
                    rows={4}
                    {...register(`whyChooseUs.${idx}.description` as any)}
                    className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-amber-500 resize-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Sourcing Process Timeline */}
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold uppercase text-amber-600 tracking-wider border-b border-gray-100 pb-2">
            3. Crop Sourcing Process Timeline (Exactly 4 Steps)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[0, 1, 2, 3].map(idx => (
              <div key={idx} className="bg-gray-50/50 border border-gray-100 rounded-2xl p-5 space-y-3">
                <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/50">
                  Step 0{idx + 1}
                </span>

                {/* Hide step value in input, set it dynamically */}
                <input type="hidden" {...register(`process.${idx}.step` as any)} value={(idx + 1).toString()} />

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-655 uppercase">Timeline Header</label>
                  <input
                    type="text"
                    {...register(`process.${idx}.title` as any)}
                    className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-655 uppercase">Step description</label>
                  <textarea
                    rows={4}
                    {...register(`process.${idx}.description` as any)}
                    className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-amber-500 resize-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitLoading}
          className="w-full py-4 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer focus:outline-none shadow-md shadow-emerald-950/15"
        >
          <Check className="h-4.5 w-4.5" />
          <span>{submitLoading ? 'Saving CMS settings...' : 'Save Dynamic Configurations'}</span>
        </button>

      </form>
    </div>
  );
};
export default AdminSettingsManager;
