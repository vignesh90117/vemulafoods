import React from 'react';
import db from '@/lib/db/dbClient';
import AdminBlogsManager from '@/components/admin/AdminBlogsManager';

export const revalidate = 0; // Fresh list on creations/deletions

export default async function AdminBlogsPage() {
  const blogs = await db.blog.findMany({
    orderBy: { publishedAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-serif text-2xl font-extrabold text-gray-900 leading-tight">
          Food Journals Manager
        </h1>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
          Blogs Editorial Database CRUD
        </p>
      </div>

      <AdminBlogsManager initialBlogs={blogs} />
    </div>
  );
}
