'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Plus, Edit2, Trash2, Calendar, User, Clock, Upload, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Modal from '@/components/ui/Modal';
import Toast from '@/components/ui/Toast';
import { formatDate } from '@/lib/utils';

interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  readTime: string;
  publishedAt: string;
}

interface AdminBlogsManagerProps {
  initialBlogs: Blog[];
}

const blogFormSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  category: z.string().min(1, 'Category is required'),
  excerpt: z.string().min(5, 'Excerpt must be at least 5 characters'),
  content: z.string().min(20, 'Content must be at least 20 characters'),
  author: z.string().min(2, 'Author is required'),
  readTime: z.string().min(1, 'Read time is required'),
  image: z.string().min(1, 'Image path is required'),
});

type BlogFormData = z.infer<typeof blogFormSchema>;

export const AdminBlogsManager: React.FC<AdminBlogsManagerProps> = ({ initialBlogs }) => {
  const [blogs, setBlogs] = useState<Blog[]>(initialBlogs);
  const [searchTerm, setSearchTerm] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  
  // Feedback states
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
  } = useForm<BlogFormData>({
    resolver: zodResolver(blogFormSchema),
  });

  const imageValue = watch('image');

  const handleOpenCreate = () => {
    setEditingBlog(null);
    setFormError(null);
    reset({
      title: '',
      category: 'Health & Nutrition',
      excerpt: '',
      content: '',
      author: 'Vemula Nutrition Desk',
      readTime: '4 min read',
      image: '',
    });
    setFormOpen(true);
  };

  const handleOpenEdit = (blog: Blog) => {
    setEditingBlog(blog);
    setFormError(null);
    reset({
      title: blog.title,
      category: blog.category,
      excerpt: blog.excerpt,
      content: blog.content,
      author: blog.author,
      readTime: blog.readTime,
      image: blog.image,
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
        setValue('image', data.url);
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
    if (!confirm('Delete this article? This cannot be undone.')) return;

    try {
      const res = await fetch(`/api/blogs/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setBlogs(blogs.filter(b => b.id !== id));
        setToastMsg('Blog post deleted.');
        setToastType('success');
      } else {
        setToastMsg('Failed to delete blog.');
        setToastType('error');
      }
    } catch (e) {
      setToastMsg('Network connection error.');
      setToastType('error');
    }
  };

  const onSubmit = async (data: BlogFormData) => {
    setSubmitLoading(true);
    setFormError(null);

    const endpoint = editingBlog ? `/api/blogs/${editingBlog.id}` : '/api/blogs';
    const method = editingBlog ? 'PUT' : 'POST';

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        if (editingBlog) {
          setBlogs(blogs.map(b => (b.id === editingBlog.id ? result : b)));
          setToastMsg('Blog updated successfully.');
        } else {
          setBlogs([result, ...blogs]);
          setToastMsg('Blog created successfully.');
        }
        setToastType('success');
        setFormOpen(false);
      } else {
        if (typeof result.error === 'object') {
          setFormError(Object.values(result.error).flat().join(', '));
        } else {
          setFormError(result.error || 'Failed to save blog post.');
        }
      }
    } catch (err) {
      setFormError('Network connection error.');
    } finally {
      setSubmitLoading(false);
    }
  };

  const filteredBlogs = blogs.filter(b =>
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.category.toLowerCase().includes(searchTerm.toLowerCase())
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
          placeholder="Search articles..."
          className="text-xs bg-white border border-gray-200 rounded-xl px-4 py-2.5 max-w-xs w-full focus:outline-none focus:border-amber-500 shadow-xs"
        />

        {/* Add Blog trigger */}
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-950/15 cursor-pointer focus:outline-none"
        >
          <Plus className="h-4 w-4" />
          <span>Write New Article</span>
        </button>
      </div>

      {/* Articles Grid */}
      <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-xs premium-shadow">
        {filteredBlogs.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-extrabold text-gray-400 uppercase tracking-wider">
                  <th className="px-6 py-4">Cover</th>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Author Details</th>
                  <th className="px-6 py-4">Publish Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
                {filteredBlogs.map(b => (
                  <tr key={b.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-6 py-4 shrink-0">
                      <div className="relative h-12 w-20 rounded-lg border border-gray-100 overflow-hidden bg-gray-50">
                        <Image src={b.image} alt={b.title} fill className="object-cover" unoptimized />
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-xs">
                      <span className="font-bold text-gray-900 line-clamp-1">{b.title}</span>
                      <span className="text-[10px] text-gray-400 font-bold block truncate mt-0.5">/{b.slug}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs uppercase font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/50">
                        {b.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-semibold">
                      <span className="block text-gray-900">{b.author}</span>
                      <span className="text-[10px] text-gray-400 block mt-0.5">{b.readTime}</span>
                    </td>
                    <td className="px-6 py-4 text-xs font-semibold">{formatDate(b.publishedAt)}</td>
                    <td className="px-6 py-4 text-right space-x-2 shrink-0">
                      <button
                        onClick={() => handleOpenEdit(b)}
                        className="inline-flex p-2 rounded-lg border border-gray-200 text-gray-500 hover:text-amber-600 hover:border-amber-500 transition-colors bg-white cursor-pointer focus:outline-none"
                        title="Edit article"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(b.id)}
                        className="inline-flex p-2 rounded-lg border border-gray-200 text-gray-400 hover:text-red-600 hover:border-red-200 transition-colors bg-white cursor-pointer focus:outline-none"
                        title="Delete article"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400 font-semibold uppercase text-xs">
            No articles listed matching search filters.
          </div>
        )}
      </div>

      {/* Editor Modal */}
      <Modal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingBlog ? 'Edit Blog Article' : 'Write Blog Article'}
        size="lg"
      >
        {formError && (
          <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs font-semibold mb-4">
            Error: {formError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700">Article Title</label>
              <input
                type="text"
                {...register('title')}
                placeholder="e.g. Health benefits of Ragi Millet"
                className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
              />
              {errors.title && (
                <span className="text-[10px] text-red-500 font-semibold">{errors.title.message}</span>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700">Category</label>
              <select
                {...register('category')}
                className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors cursor-pointer"
              >
                <option value="Health &amp; Nutrition">Health &amp; Nutrition</option>
                <option value="Culinary Secrets">Culinary Secrets</option>
                <option value="Agricultural Sourcing">Agricultural Sourcing</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700">Author Name</label>
              <input
                type="text"
                {...register('author')}
                className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700">Est. Reading Time</label>
              <input
                type="text"
                {...register('readTime')}
                className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700">Excerpt / Brief Summary</label>
            <input
              type="text"
              {...register('excerpt')}
              placeholder="Enter a brief one-line summary for grids..."
              className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
            />
            {errors.excerpt && (
              <span className="text-[10px] text-red-500 font-semibold">{errors.excerpt.message}</span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
            <div className="sm:col-span-8 space-y-1">
              <label className="text-xs font-bold text-gray-700">Cover Image URL</label>
              <input
                type="text"
                {...register('image')}
                placeholder="Upload or type image path..."
                className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors"
              />
              {errors.image && (
                <span className="text-[10px] text-red-500 font-semibold">{errors.image.message}</span>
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

          {imageValue && (
            <div className="h-20 w-32 rounded-lg border border-gray-100 overflow-hidden relative shrink-0">
              <img src={imageValue} alt="Blog cover preview" className="object-cover h-full w-full" />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700">Article Content (Markdown supported)</label>
            <textarea
              rows={8}
              {...register('content')}
              placeholder="Write the full body content here. Separate paragraphs with double newlines."
              className="w-full text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus:outline-none focus:bg-white focus:border-amber-500 transition-colors resize-none"
            />
            {errors.content && (
              <span className="text-[10px] text-red-500 font-semibold">{errors.content.message}</span>
            )}
          </div>

          <button
            type="submit"
            disabled={submitLoading}
            className="w-full py-3.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center space-x-2 cursor-pointer focus:outline-none shadow-md shadow-emerald-950/15"
          >
            <Send className="h-4 w-4" />
            <span>{submitLoading ? 'Saving article...' : editingBlog ? 'Save Changes' : 'Publish Article'}</span>
          </button>
        </form>
      </Modal>
    </div>
  );
};
export default AdminBlogsManager;
