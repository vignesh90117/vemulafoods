'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, ArrowLeft, Send, Check } from 'lucide-react';
import Link from 'next/link';

interface Category {
  slug: string;
  name: string;
}

interface ProductFormProps {
  initialData?: any;
  categories: Category[];
  isEdit?: boolean;
}

const productFormSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  categorySlug: z.string().min(1, 'Category is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  nutrition: z.object({
    servingSize: z.string().min(1, 'Serving size is required'),
    calories: z.string().min(1, 'Calories are required'),
    protein: z.string().min(1, 'Protein count is required'),
    carbs: z.string().min(1, 'Carbohydrates count is required'),
    fat: z.string().min(1, 'Fat count is required'),
    fiber: z.string().min(1, 'Dietary fiber count is required'),
    sodium: z.string().min(1, 'Sodium count is required'),
  }),
  benefits: z.string().min(3, 'At least one benefit statement is required'),
  sizes: z.string().min(1, 'Sizes description is required'),
  images: z.string().min(1, 'Image path is required'),
  availability: z.boolean(),
  brochureUrl: z.string().optional(),
});

type ProductFormData = z.infer<typeof productFormSchema>;

export const ProductForm: React.FC<ProductFormProps> = ({
  initialData,
  categories,
  isEdit = false,
}) => {
  const router = useRouter();
  const [submitLoading, setSubmitLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Parse initial data nutrition
  let defaultNutrition = {
    servingSize: '100g',
    calories: '350 kcal',
    protein: '8g',
    carbs: '75g',
    fat: '1g',
    fiber: '2g',
    sodium: '0mg',
  };

  if (initialData?.nutrition) {
    try {
      defaultNutrition = { ...defaultNutrition, ...JSON.parse(initialData.nutrition) };
    } catch (e) {}
  }

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: initialData?.name || '',
      categorySlug: initialData?.categorySlug || '',
      description: initialData?.description || '',
      nutrition: defaultNutrition,
      benefits: initialData?.benefits || '',
      sizes: initialData?.sizes || '',
      images: initialData?.images || '',
      availability: initialData?.availability !== undefined ? initialData.availability : true,
      brochureUrl: initialData?.brochureUrl || '',
    },
  });

  const imagesValue = watch('images');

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
        setValue('images', data.url);
      } else {
        setFormError(data.error || 'Failed to upload image.');
      }
    } catch (error) {
      setFormError('Upload network connection error.');
    } finally {
      setUploadLoading(false);
    }
  };

  const onSubmit = async (data: ProductFormData) => {
    setSubmitLoading(true);
    setFormError(null);

    const endpoint = isEdit ? `/api/products/${initialData.id}` : '/api/products';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        router.push('/admin/products');
        router.refresh();
      } else {
        // Parse validation errors
        if (typeof result.error === 'object') {
          const errorsList = Object.values(result.error).flat().join(', ');
          setFormError(errorsList);
        } else {
          setFormError(result.error || 'Action failed. Please try again.');
        }
      }
    } catch (err) {
      setFormError('Network connection error. Try again.');
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="max-w-4xl bg-white border border-gray-100 p-8 rounded-3xl shadow-xs premium-shadow space-y-6">
      
      {/* Header bar */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-50 mb-4">
        <h2 className="font-serif text-lg font-bold text-gray-900">
          {isEdit ? 'Modify Product Details' : 'Register New Product'}
        </h2>
        <Link
          href="/admin/products"
          className="inline-flex items-center space-x-1.5 text-xs text-gray-500 hover:text-emerald-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Catalogue</span>
        </Link>
      </div>

      {formError && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs font-semibold">
          Error: {formError}
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        {/* Core details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700">Product Name</label>
            <input
              type="text"
              {...register('name')}
              placeholder="e.g. Premium White Sona Masoori"
              className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
            />
            {errors.name && (
              <span className="text-[10px] text-red-500 font-semibold">{errors.name.message}</span>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700">Category</label>
            <select
              {...register('categorySlug')}
              className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors cursor-pointer"
            >
              <option value="">-- Choose Category --</option>
              {categories.map(c => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
            {errors.categorySlug && (
              <span className="text-[10px] text-red-500 font-semibold">{errors.categorySlug.message}</span>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-700">Editorial Description</label>
          <textarea
            rows={4}
            {...register('description')}
            placeholder="Describe the grain characteristics, geographical origin, and aroma profiles."
            className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors resize-none"
          />
          {errors.description && (
            <span className="text-[10px] text-red-500 font-semibold">{errors.description.message}</span>
          )}
        </div>

        {/* Sizes, Benefits & brochure */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700">Packaging Sizes (Comma-separated)</label>
            <input
              type="text"
              {...register('sizes')}
              placeholder="e.g. 1kg, 5kg, 10kg, 25kg"
              className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
            />
            {errors.sizes && (
              <span className="text-[10px] text-red-500 font-semibold">{errors.sizes.message}</span>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700">Brochure PDF Sourcing URL (Optional)</label>
            <input
              type="text"
              {...register('brochureUrl')}
              placeholder="e.g. /docs/my-brochure.pdf"
              className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-700">Sourcing Highlights &amp; Benefits (Semicolon-separated)</label>
          <input
            type="text"
            {...register('benefits')}
            placeholder="e.g. Naturally Aged 12+ Months;Sortex cleaned;Zero chemical polishing"
            className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
          />
          {errors.benefits && (
            <span className="text-[10px] text-red-500 font-semibold">{errors.benefits.message}</span>
          )}
        </div>

        {/* Image Uploader & URL Input */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
          <div className="sm:col-span-8 space-y-1">
            <label className="text-xs font-bold text-gray-700">Product Image URL / Sourcing Path</label>
            <input
              type="text"
              {...register('images')}
              placeholder="Select file to upload or enter image path directly"
              className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
            />
            {errors.images && (
              <span className="text-[10px] text-red-500 font-semibold">{errors.images.message}</span>
            )}
          </div>

          {/* Interactive File Input */}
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

        {/* Preview image if set */}
        {imagesValue && (
          <div className="h-28 w-28 rounded-xl border border-gray-100 bg-gray-50 relative overflow-hidden">
            <img src={imagesValue} alt="Product preview" className="object-cover h-full w-full" />
          </div>
        )}

        {/* Nutrition Block Section */}
        <div className="border border-gray-100 rounded-2xl p-6 bg-gray-50/50 space-y-4">
          <h3 className="text-xs font-extrabold uppercase text-amber-600 tracking-wider border-b border-gray-100 pb-2">
            Nutrition Specifications (per serving)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-600 uppercase">Serving Size</label>
              <input
                type="text"
                {...register('nutrition.servingSize')}
                className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-600 uppercase">Calories</label>
              <input
                type="text"
                {...register('nutrition.calories')}
                className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-600 uppercase">Protein</label>
              <input
                type="text"
                {...register('nutrition.protein')}
                className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-600 uppercase">Carbohydrates</label>
              <input
                type="text"
                {...register('nutrition.carbs')}
                className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-600 uppercase">Fat</label>
              <input
                type="text"
                {...register('nutrition.fat')}
                className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-600 uppercase">Fiber</label>
              <input
                type="text"
                {...register('nutrition.fiber')}
                className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-600 uppercase">Sodium</label>
              <input
                type="text"
                {...register('nutrition.sodium')}
                className="w-full text-xs bg-white border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Stock availability */}
        <div className="flex items-center justify-between py-2 border-t border-gray-50">
          <label className="text-xs font-bold text-gray-700 cursor-pointer">
            Mark Product as In-Stock / Available
          </label>
          <input
            type="checkbox"
            {...register('availability')}
            className="h-5 w-5 rounded border-gray-300 text-emerald-800 focus:ring-emerald-700 cursor-pointer"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitLoading}
          className="w-full py-4 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer focus:outline-none shadow-md shadow-emerald-950/15"
        >
          <Check className="h-4.5 w-4.5" />
          <span>{submitLoading ? 'Registering product...' : isEdit ? 'Save Changes' : 'Register Product'}</span>
        </button>

      </form>
    </div>
  );
};
export default ProductForm;
